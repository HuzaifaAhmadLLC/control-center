import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { getMongoDb } from '@/lib/mongodb';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const queueFile = path.join(process.cwd(), 'data', 'work-queue.json');

// Serverless hosts (e.g. Vercel) expose a read-only project directory. The
// memory fallback is useful for the current request instance, but is not durable.
let localWritesAvailable = true;
const memoryQueue: unknown[] = [];

function isLoopbackRequest(request: Request) {
  const isLoopback = (hostname: string) => {
    const value = hostname.toLowerCase().replace(/^\[|\]$/g, '');
    return value === 'localhost' || value === '127.0.0.1' || value === '::1';
  };
  const host = request.headers.get('host');
  if (!host) return false;
  try {
    const hostName = new URL(`http://${host}`).hostname;
    if (!isLoopback(hostName)) return false;
    const origin = request.headers.get('origin');
    return !origin || isLoopback(new URL(origin).hostname);
  } catch {
    return false;
  }
}

async function readLocalQueue() {
  if (!localWritesAvailable) return memoryQueue;
  try {
    return JSON.parse(await readFile(queueFile, 'utf8')) as unknown[];
  } catch {
    return memoryQueue;
  }
}

async function saveLocalQueue(items: unknown[]) {
  try {
    await mkdir(path.dirname(queueFile), { recursive: true });
    await writeFile(queueFile, JSON.stringify(items, null, 2), 'utf8');
    return true;
  } catch (error) {
    localWritesAvailable = false;
    memoryQueue.splice(0, memoryQueue.length, ...items);
    console.warn('[api/work] Local queue is read-only; item is not durably stored. Configure MONGODB_URI.', error);
    return false;
  }
}

async function readQueue() {
  const db = await getMongoDb();
  const databaseItems = db
    ? await db.collection('work_items').find({}, { projection: { _id: 0 } }).toArray()
    : [];
  const localItems = await readLocalQueue();
  const merged = new Map<string, Record<string, unknown>>();
  for (const item of databaseItems) {
    if (item && typeof item.id === 'string') merged.set(item.id, item as Record<string, unknown>);
  }
  for (const item of localItems) {
    if (item && typeof (item as { id?: unknown }).id === 'string') {
      merged.set((item as { id: string }).id, item as Record<string, unknown>);
    }
  }
  return [...merged.values()].sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
}

export async function GET(request: Request) {
  if (!isLoopbackRequest(request)) {
    return NextResponse.json({ error: 'Work queue is available only from the local Control Center.' }, { status: 403 });
  }
  return NextResponse.json(await readQueue(), { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: Request) {
  let parsed: unknown;
  try {
    parsed = await request.json();
  } catch {
    return NextResponse.json({ error: 'Request body must be valid JSON' }, { status: 400 });
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return NextResponse.json({ error: 'Request body must be a JSON object' }, { status: 400 });
  }
  const body = parsed as Record<string, unknown>;
  if (
    typeof body.id !== 'string' || !body.id ||
    typeof body.projectId !== 'string' || !body.projectId ||
    typeof body.prompt !== 'string' || !body.prompt.trim() ||
    body.id.length > 160 || body.projectId.length > 160 || body.prompt.length > 12000
  ) {
    return NextResponse.json({ error: 'id, projectId and prompt are required' }, { status: 400 });
  }
  if (body.type !== 'growthforge-enquiry' && body.type !== 'project-task') {
    return NextResponse.json({ error: 'Unsupported work item type' }, { status: 400 });
  }
  if (body.type === 'project-task' && !isLoopbackRequest(request)) {
    return NextResponse.json({ error: 'Coding tasks must be queued from the local Control Center where the worker runs.' }, { status: 403 });
  }

  const db = await getMongoDb();
  if (body.type === 'growthforge-enquiry' && !db && process.env.VERCEL) {
    return NextResponse.json({ error: 'Lead storage is not configured. Add MongoDB credentials before accepting production enquiries.' }, { status: 503 });
  }
  // Coding tasks must use the local JSON queue shared with the local worker.
  // Website enquiries may use MongoDB so the deployed form can persist them.
  if (db && body.type === 'growthforge-enquiry') {
    await db.collection('work_items').replaceOne({ id: body.id }, body, { upsert: true });
  } else {
    const queue = await readLocalQueue();
    const index = queue.findIndex(item => (item as { id?: string }).id === body.id);
    if (index >= 0) queue[index] = body;
    else queue.unshift(body);
    const saved = await saveLocalQueue(queue);
    if (!saved) {
      return NextResponse.json({ error: 'Could not durably save this item. Configure MongoDB or submit it from the local Control Center.' }, { status: 503 });
    }
  }

  return NextResponse.json(body, { status: 201 });
}
