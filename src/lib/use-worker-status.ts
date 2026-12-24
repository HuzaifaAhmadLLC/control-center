'use client';

import { useEffect, useState } from 'react';

export type WorkerStatus = {
  online: boolean;
  state: 'starting' | 'idle' | 'busy' | 'error' | 'offline';
  heartbeatAt: string | null;
  currentWorkId: string | null;
  currentStep: string;
  error: string | null;
  scope: 'local-machine';
};

const offlineStatus: WorkerStatus = {
  online: false,
  state: 'offline',
  heartbeatAt: null,
  currentWorkId: null,
  currentStep: 'Checking for a local OpenCode worker',
  error: null,
  scope: 'local-machine',
};

export function useWorkerStatus() {
  const [worker, setWorker] = useState<WorkerStatus>(offlineStatus);

  useEffect(() => {
    let alive = true;
    const sync = async () => {
      try {
        const response = await fetch('/api/worker', { cache: 'no-store' });
        if (!response.ok) throw new Error('Worker status unavailable');
        const status = await response.json() as WorkerStatus;
        if (alive) setWorker(status);
      } catch {
        if (alive) setWorker({ ...offlineStatus, currentStep: 'Worker status endpoint unavailable' });
      }
    };
    void sync();
    const timer = window.setInterval(sync, 3000);
    return () => { alive = false; window.clearInterval(timer); };
  }, []);

  return worker;
}
