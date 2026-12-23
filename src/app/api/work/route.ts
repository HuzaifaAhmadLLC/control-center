import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { getMongoDb } from '@/lib/mongodb';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const queueFile = path.join(process.cwd(), 'data', 'work-queue.json');

async function readLocalQueue() {
  try {
    return JSON.parse(await readFile(queueFile, 'utf8')) as unknown[];
  } catch {
    return [];
  }
}

async function saveLocalQueue(items: unknown[]) {
  await mkdir(path.dirname(queueFile), { recursive: true });
  await writeFile(queueFile, JSON.stringify(items, null, 2), 'utf8');
}

async function readQueue() {
  const db = await getMongoDb();
  if (db) {
    return db.collection('work_items').find({}, { projection: { _id: 0 } }).sort({ updatedAt: -1 }).toArray();
  }
  return readLocalQueue();
}

export async function GET() {
  return NextResponse.json(await readQueue(), { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(request: Request) {
  const body = await request.json() as Record<string, unknown>;
  if (!body.id || !body.projectId || !body.prompt) {
    return NextResponse.json({ error: 'id, projectId and prompt are required' }, { status: 400 });
  }

  const db = await getMongoDb();
  if (db) {
    await db.collection('work_items').replaceOne({ id: body.id }, body, { upsert: true });
  } else {
    const queue = await readLocalQueue();
    const index = queue.findIndex(item => (item as { id?: string }).id === body.id);
    if (index >= 0) queue[index] = body;
    else queue.unshift(body);
    await saveLocalQueue(queue);
  }

  return NextResponse.json(body, { status: 201 });
}
