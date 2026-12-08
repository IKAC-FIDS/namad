const assert = require('node:assert/strict');
const base = process.env.NAMAD_URL || 'http://127.0.0.1:5000';
(async () => {
  for (const [path, status] of [['/health/live',200],['/health/ready',200],['/v1/evaluate/wallet',404],['/v1/submit/wallet',404],['/v1/submit/transfer',404]]) {
    const r = await fetch(base + path, {signal:AbortSignal.timeout(5000)});
    assert.equal(r.status, status, path); console.log(`PASS ${path} ${status}`);
  }
})().catch(e => { console.error(e.message); process.exitCode = 1; });
