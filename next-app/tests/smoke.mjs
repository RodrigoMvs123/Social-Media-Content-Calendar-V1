// Smoke test: screens load. Usage: SMOKE_BASE_URL=http://localhost:3000 npm run smoke
const base = process.env.SMOKE_BASE_URL || 'http://localhost:3000';
const checks = [
  ['/', 'Social Media Content Calendar'],
  ['/auth', 'Login'],
  ['/calendar', 'Calendar'],
];
let failed = false;
for (const [path, needle] of checks) {
  const res = await fetch(base + path);
  const text = await res.text();
  const ok = res.ok && text.includes(needle);
  console.log(`${ok ? 'PASS' : 'FAIL'} ${path} (${res.status}) contains "${needle}"`);
  if (!ok) failed = true;
}
const health = await fetch(base + '/api/health');
const body = await health.json().catch(() => ({}));
const hok = health.ok && body.ok === true;
console.log(`${hok ? 'PASS' : 'FAIL'} /api/health (${health.status}) ${JSON.stringify(body)}`);
if (!hok) failed = true;
// NOTE: test-login step joins in Phase 2 when real auth exists; Phase 1 auth is a shell.
process.exit(failed ? 1 : 0);
