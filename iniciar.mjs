import { spawn } from 'node:child_process';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const root = dirname(fileURLToPath(import.meta.url));
const api = spawn(process.execPath, [join(root,'server','api.mjs')], { cwd:root, stdio:'inherit' });
const viteExecutable = join(root,'node_modules','vite','bin','vite.js');
const web = spawn(process.execPath, [viteExecutable, '--host', '127.0.0.1'], { cwd:root, stdio:'inherit' });
let quitting = false;
function close(){ if(quitting)return; quitting=true; api.kill();web.kill(); }
process.on('SIGINT',()=>{ close();setTimeout(()=>process.exit(0),120); });
process.on('SIGTERM',close);
for(const child of [api,web])child.on('exit',(code)=>{ if(!quitting && code!==0){close();process.exitCode=1;} });
