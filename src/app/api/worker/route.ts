import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const statusFile = path.join(process.cwd(), 'data', 'worker-status.json');
const staleAfterMs = 20_000;

type WorkerRecord = {
  state?: 'starting' | 'idle' | 'busy' | 'error' | 'offline';
  heartbeatAt?: string;
  currentWorkId?: string | null;
  currentStep?: string;
  error?: string | null;
};

export async function GET() {
  if (process.env.VERCEL) {
    return NextResponse.json({
      online: false,
      state: 'offline',
      heartbeatAt: null,
      currentWorkId: null,
      currentStep: 'Vercel cannot reach a worker running on your PC',
      error: null,
      scope: 'local-machine',
    }, { headers: { 'Cache-Control': 'no-store' } });
  }
  try {
    const record = JSON.parse(await readFile(statusFile, 'utf8')) as WorkerRecord;
    const heartbeat = record.heartbeatAt ? Date.parse(record.heartbeatAt) : 0;
    const online = record.state !== 'offline' && Number.isFinite(heartbeat) && Date.now() - heartbeat < staleAfterMs;

    return NextResponse.json({
      online,
      state: online ? record.state || 'starting' : 'offline',
      heartbeatAt: record.heartbeatAt || null,
      currentWorkId: online ? record.currentWorkId || null : null,
      currentStep: online ? record.currentStep || 'Worker is starting' : 'No local worker heartbeat received',
      error: online && record.state === 'error' ? record.error || 'Worker needs attention' : null,
      scope: 'local-machine',
    }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({
      online: false,
      state: 'offline',
      heartbeatAt: null,
      currentWorkId: null,
      currentStep: 'This app instance has no connected local OpenCode worker',
      error: null,
      scope: 'local-machine',
    }, { headers: { 'Cache-Control': 'no-store' } });
  }
}
