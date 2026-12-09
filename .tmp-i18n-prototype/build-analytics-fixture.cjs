// Build only this ignored prototype with fake measurement IDs for browser tests.
const { spawnSync } = require('node:child_process');
const result = spawnSync('cmd.exe', ['/d', '/s', '/c', 'npm.cmd run build'], {
  stdio:'inherit',
  env:{ ...process.env, NEXT_PUBLIC_GA_MEASUREMENT_ID:'G-LOCALTEST', NEXT_PUBLIC_META_PIXEL_ID:'123456789012345' },
});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
