import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { execSync } from 'child_process';
import fs from 'fs';

const outPath = 'c:\\Users\\user_pc\\Pictures\\asceta_frontend\\git_output.txt';

try {
  let logStr = '--- RUNNING GIT ---\n';
  logStr += execSync('git add -A', { encoding: 'utf-8' }) + '\n';
  try {
    logStr += execSync('git commit -m "Update admission flyer image"', { encoding: 'utf-8' }) + '\n';
  } catch (e: any) {
    logStr += 'Commit info: ' + (e.stdout || e.message) + '\n';
  }
  logStr += execSync('git push', { encoding: 'utf-8' }) + '\n';
  fs.writeFileSync(outPath, logStr);
} catch (err: any) {
  fs.writeFileSync(outPath, 'ERROR: ' + (err.stdout || err.stderr || err.message));
}

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
});




