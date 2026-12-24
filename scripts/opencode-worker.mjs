import { existsSync } from 'node:fs';
import { mkdir, open, readFile, readdir, stat, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';

const root = process.cwd();
const queueFile = path.join(root, 'data', 'work-queue.json');
const statusFile = path.join(root, 'data', 'worker-status.json');
const lockFile = path.join(root, 'data', 'worker.lock');
const windowsNpmCommand = process.platform === 'win32' && process.env.APPDATA
  ? path.join(process.env.APPDATA, 'npm', 'opencode.cmd')
  : '';
const windowsNativeCommand = process.platform === 'win32' && process.env.APPDATA
  ? path.join(process.env.APPDATA, 'npm', 'node_modules', '@opencode', 'cli', 'bin', 'opencode.exe')
  : '';
const opencodeCommand = process.env.OPENCODE_BIN
  || (windowsNativeCommand && existsSync(windowsNativeCommand) ? windowsNativeCommand : '')
  || (windowsNpmCommand && existsSync(windowsNpmCommand) ? windowsNpmCommand : 'opencode');
const heartbeatMs = 5000;
const once = process.argv.includes('--once');

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
const worker = {
  state: 'starting',
  heartbeatAt: new Date().toISOString(),
  currentWorkId: null,
  currentStep: 'Checking OpenCode CLI',
  error: null,
};
let ownsLock = false;

async function acquireWorkerLock() {
  await mkdir(path.dirname(lockFile), { recursive: true });
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const handle = await open(lockFile, 'wx');
      await handle.writeFile(JSON.stringify({ pid: process.pid, startedAt: new Date().toISOString() }));
      await handle.close();
      ownsLock = true;
      return true;
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
      let existingPid;
      try {
        existingPid = JSON.parse(await readFile(lockFile, 'utf8')).pid;
      } catch {
        return false;
      }
      if (Number.isInteger(existingPid)) {
        try {
          process.kill(existingPid, 0);
          return false;
        } catch (checkError) {
          if (checkError.code === 'EPERM') return false;
        }
      } else {
        return false;
      }
      await unlink(lockFile).catch(() => undefined);
    }
  }
  return false;
}

async function releaseWorkerLock() {
  if (!ownsLock) return;
  ownsLock = false;
  try {
    const state = JSON.parse(await readFile(lockFile, 'utf8'));
    if (state.pid === process.pid) await unlink(lockFile);
  } catch {
    // Lock may already have been removed during a forced shutdown.
  }
}

async function readQueue() {
  try {
    return JSON.parse(await readFile(queueFile, 'utf8'));
  } catch {
    return [];
  }
}

async function saveQueue(queue) {
  await mkdir(path.dirname(queueFile), { recursive: true });
  await writeFile(queueFile, JSON.stringify(queue, null, 2), 'utf8');
}

async function saveWorkerStatus() {
  worker.heartbeatAt = new Date().toISOString();
  try {
    await mkdir(path.dirname(statusFile), { recursive: true });
    await writeFile(statusFile, JSON.stringify(worker, null, 2), 'utf8');
  } catch (error) {
    console.error(`Could not write worker heartbeat: ${error.message}`);
  }
}

async function snapshotFiles(directory, relative = '', snapshot = new Map()) {
  const ignoredDirectories = new Set(['.git', '.next', '.vercel', 'node_modules', 'coverage', 'dist', 'data']);
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch {
    return snapshot;
  }

  for (const entry of entries) {
    if (entry.isSymbolicLink()) continue;
    const childRelative = path.join(relative, entry.name);
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) {
        await snapshotFiles(path.join(directory, entry.name), childRelative, snapshot);
      }
      continue;
    }
    if (!entry.isFile()) continue;
    try {
      const details = await stat(path.join(directory, entry.name));
      snapshot.set(childRelative, `${details.size}:${details.mtimeMs}`);
    } catch {
      // Skip files that disappear while the snapshot is being collected.
    }
  }
  return snapshot;
}

function changedFiles(before, after) {
  const changed = [];
  for (const [file, stamp] of after) {
    if (before.get(file) !== stamp) changed.push(file);
  }
  for (const file of before.keys()) {
    if (!after.has(file)) changed.push(`${file} (deleted)`);
  }
  return changed.sort();
}

function runOpenCode(args, { timeoutMs = 0, onOutput, cwd = root } = {}) {
  return new Promise(resolve => {
    let settled = false;
    let output = '';
    let timer;
    const finish = result => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      resolve(result);
    };

    let child;
    try {
      const shell = process.platform === 'win32' && !opencodeCommand.toLowerCase().endsWith('.exe');
      const command = shell && opencodeCommand.includes(' ') ? `"${opencodeCommand}"` : opencodeCommand;
      child = spawn(command, args, {
        cwd,
        shell,
        windowsHide: true,
      });
    } catch (error) {
      finish({ ok: false, output: error.message });
      return;
    }

    const collect = chunk => {
      const text = chunk.toString();
      output = `${output}${text}`.slice(-12000);
      onOutput?.(text);
      process.stdout.write(text);
    };
    child.stdout?.on('data', collect);
    child.stderr?.on('data', collect);
    child.on('error', error => finish({
      ok: false,
      output: `${error.message}\nInstall OpenCode CLI or set OPENCODE_BIN before starting the worker.`,
    }));
    child.on('close', code => finish({
      ok: code === 0,
      output: output || `OpenCode exited with code ${code}.`,
    }));
    if (timeoutMs) {
      timer = setTimeout(() => {
        child.kill();
        finish({ ok: false, output: `OpenCode CLI did not respond within ${timeoutMs / 1000} seconds.` });
      }, timeoutMs);
    }
  });
}

function getWorkspace(item) {
  const requested = typeof item.workspacePath === 'string' && item.workspacePath ? item.workspacePath : '.';
  const workspacePath = item.projectId === 'p1' && requested.replaceAll('\\', '/') === 'projects/growthforge-marketing-agency'
    ? '.'
    : requested;
  const workspace = path.resolve(root, workspacePath);
  const relative = path.relative(root, workspace);
  if (relative === '..' || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)) {
    throw new Error('Workspace path must stay inside the Control Center folder.');
  }
  return workspace;
}

function makePrompt(item) {
  const roles = Array.isArray(item.assignedAgentProfiles)
    ? item.assignedAgentProfiles.filter(role => role && typeof role.systemPrompt === 'string').map(role => [
      `### ${String(role.name || 'Agent role')} — ${String(role.specialty || 'Project support')}`,
      role.systemPrompt,
      ...(Array.isArray(role.qualityStandards) ? [`Quality checks: ${role.qualityStandards.join('; ')}`] : []),
      ...(Array.isArray(role.expectedOutputs) ? [`Expected outputs: ${role.expectedOutputs.join('; ')}`] : []),
      ...(Array.isArray(role.handoffRules) ? [`Handoff: ${role.handoffRules.join('; ')}`] : []),
    ].join('\n')).join('\n\n')
    : '';
  return [
    `Control Center project work item ${item.id} for project ${item.projectId}.`,
    'You are one local OpenCode coding worker. The assigned role profiles below are instruction perspectives for this task, not separate concurrent model processes.',
    'Inspect the existing files before making changes; do not replace the project with a generic theme or superficial animation.',
    'Implement the owner request in the existing project, run the most relevant checks, and report the exact files changed and any remaining blockers.',
    'Do not publish or deploy anything unless the prompt explicitly asks for that and the owner has approved it.',
    ...(roles ? [`Assigned role instructions:\n\n${roles}`] : []),
    item.prompt,
  ].join('\n\n');
}

async function finishItem(queue, item, result) {
  item.status = result.ok ? 'Completed' : 'Blocked';
  item.progress = result.ok ? 100 : 25;
  item.currentStep = result.ok ? 'OpenCode task completed; review changes' : 'OpenCode worker needs attention';
  item.output = result.output;
  item.filesChanged = result.filesChanged || [];
  item.updatedAt = new Date().toISOString();
  await saveQueue(queue);
  worker.state = result.ok ? 'idle' : 'error';
  worker.currentWorkId = null;
  worker.currentStep = result.ok ? 'Waiting for the next project task' : 'Last task needs attention';
  worker.error = result.ok ? null : result.output.slice(-1000);
}

async function main() {
  const locked = await acquireWorkerLock();
  if (!locked) {
    console.error('Another OpenCode worker already owns the local queue lock.');
    process.exitCode = 1;
    return;
  }
  console.log(`Local OpenCode worker starting. Queue: ${queueFile}`);
  console.log(`OpenCode command: ${opencodeCommand}`);
  await saveWorkerStatus();

  const probe = await runOpenCode(['--version'], { timeoutMs: 15000 });
  if (!probe.ok) {
    worker.state = 'error';
    worker.currentStep = 'OpenCode CLI could not start';
    worker.error = probe.output.slice(-1000);
    await saveWorkerStatus();
    await releaseWorkerLock();
    console.error(worker.error);
    process.exitCode = 1;
    return;
  }

  worker.state = 'idle';
  worker.currentStep = `OpenCode CLI ready (${probe.output.trim().split(/\r?\n/).at(-1)})`;
  worker.error = null;
  await saveWorkerStatus();
  console.log('OpenCode CLI is ready. Waiting for project tasks; website enquiries are left for owner triage.');

  const heartbeat = setInterval(() => { void saveWorkerStatus(); }, heartbeatMs);
  const stop = () => {
    clearInterval(heartbeat);
    worker.state = 'offline';
    worker.currentWorkId = null;
    worker.currentStep = 'Worker stopped';
    void saveWorkerStatus().finally(async () => {
      await releaseWorkerLock();
      process.exit(0);
    });
  };
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);

  while (true) {
    let queue;
    try {
      queue = await readQueue();
    } catch (error) {
      worker.state = 'error';
      worker.currentStep = 'Could not read the local work queue';
      worker.error = error.message;
      await pause(heartbeatMs);
      continue;
    }

    // GrowthForge contact enquiries are leads, not coding instructions. Keep
    // them queued for human triage; only Project Chat tasks invoke OpenCode.
    const item = queue.find(work => work.status === 'Queued' && work.type === 'project-task');
    if (!item) {
      worker.state = 'idle';
      worker.currentWorkId = null;
      worker.currentStep = 'Waiting for the next project task';
      worker.error = null;
      await saveWorkerStatus();
      if (once) {
        clearInterval(heartbeat);
        worker.state = 'offline';
        worker.currentStep = 'One-shot run finished; worker stopped';
        await saveWorkerStatus();
        await releaseWorkerLock();
        return;
      }
      await pause(2000);
      continue;
    }

    let workspace;
    try {
      workspace = getWorkspace(item);
      await mkdir(workspace, { recursive: true });
    } catch (error) {
      await finishItem(queue, item, { ok: false, output: error.message });
      continue;
    }

    item.status = 'In Progress';
    item.progress = 10;
    item.currentStep = 'OpenCode worker started';
    item.updatedAt = new Date().toISOString();
    await saveQueue(queue);
    worker.state = 'busy';
    worker.currentWorkId = item.id;
    worker.currentStep = `Working on project ${item.projectId}`;
    worker.error = null;
    await saveWorkerStatus();

    const prompt = makePrompt(item);
    const before = await snapshotFiles(workspace);
    const result = await runOpenCode(['run', prompt], { cwd: workspace });
    result.filesChanged = changedFiles(before, await snapshotFiles(workspace));
    await finishItem(queue, item, result);
    if (once) {
      clearInterval(heartbeat);
      worker.state = 'offline';
      worker.currentStep = 'One-shot run finished; worker stopped';
      await saveWorkerStatus();
      await releaseWorkerLock();
      return;
    }
  }
}

main().catch(async error => {
  worker.state = 'error';
  worker.currentStep = 'Worker stopped unexpectedly';
  worker.error = error.message;
  await saveWorkerStatus();
  await releaseWorkerLock();
  console.error(error);
  process.exitCode = 1;
});
