import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { spawn } from 'node:child_process';

const root = process.cwd();
const queueFile = path.join(root, 'data', 'work-queue.json');
const opencodeCommand = process.env.OPENCODE_BIN || 'opencode';

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

async function readQueue() {
  try {
    return JSON.parse(await readFile(queueFile, 'utf8'));
  } catch {
    return [];
  }
}

async function saveQueue(queue) {
  await writeFile(queueFile, JSON.stringify(queue, null, 2), 'utf8');
}

function runOpenCode(item) {
  return new Promise(resolve => {
    const workspace = path.resolve(root, item.workspacePath || '.');
    const prompt = [
      `Project work item for ${item.projectId}.`,
      'Follow the project brief carefully. Inspect the workspace before changing files.',
      'Work as the coordinated agency pipeline: understand requirements, plan, implement, test and report evidence.',
      item.prompt,
    ].join('\n\n');
    const child = spawn(opencodeCommand, ['run', prompt], { cwd: workspace, shell: process.platform === 'win32' });
    let output = '';
    child.stdout?.on('data', chunk => { output += chunk.toString(); process.stdout.write(chunk); });
    child.stderr?.on('data', chunk => { output += chunk.toString(); process.stderr.write(chunk); });
    child.on('error', error => resolve({ ok: false, output: `${error.message}\nInstall OpenCode or set OPENCODE_BIN before starting the worker.` }));
    child.on('close', code => resolve({ ok: code === 0, output: output.slice(-12000) || `OpenCode exited with code ${code}.` }));
  });
}

console.log(`Local OpenCode worker started. Queue: ${queueFile}`);
console.log(`OpenCode command: ${opencodeCommand}`);

while (true) {
  const queue = await readQueue();
  const item = queue.find(work => work.status === 'Queued');
  if (!item) {
    await pause(2000);
    continue;
  }

  item.status = 'In Progress';
  item.progress = 10;
  item.currentStep = 'OpenCode worker started';
  item.updatedAt = new Date().toISOString();
  await saveQueue(queue);

  if (!existsSync(path.resolve(root, item.workspacePath || '.'))) {
    item.status = 'Blocked';
    item.currentStep = 'Workspace folder missing';
    item.output = `Create the project workspace first: ${item.workspacePath}`;
    item.updatedAt = new Date().toISOString();
    await saveQueue(queue);
    continue;
  }

  item.progress = 25;
  item.currentStep = 'Understanding brief and inspecting project files';
  item.updatedAt = new Date().toISOString();
  await saveQueue(queue);
  const result = await runOpenCode(item);
  item.status = result.ok ? 'Completed' : 'Blocked';
  item.progress = result.ok ? 100 : 25;
  item.currentStep = result.ok ? 'OpenCode task completed; review changes' : 'OpenCode worker needs attention';
  item.output = result.output;
  item.updatedAt = new Date().toISOString();
  await saveQueue(queue);
}
