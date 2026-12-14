import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BASE_URL = (process.env.BASE_URL || 'http://localhost:4000').replace(/\/+$/, '');
const TARGET_ENDPOINT = process.env.LOAD_TARGET || `${BASE_URL}/api/health`;
const VIRTUAL_USERS = Number(process.env.LOAD_VUS || 10);
const TOTAL_REQUESTS = Number(process.env.LOAD_REQUESTS || 100);
const MAX_ERROR_RATE_PCT = Number(process.env.LOAD_MAX_ERROR_PCT || 1);
const MAX_P95_MS = Number(process.env.LOAD_MAX_P95_MS || 1000);
const REPORT_DIR = path.resolve(__dirname, '..', 'reports');
const OUT_JSON = path.join(REPORT_DIR, 'load-results.json');

function percentile(sorted, p) {
  if (!sorted.length) return 0;
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return sorted[idx];
}

async function main() {
  const latencies = [];
  const requestLogs = [];
  let completed = 0;
  let success = 0;
  let failed = 0;

  const startedAt = Date.now();

  async function worker(workerId) {
    while (true) {
      const reqNum = completed;
      if (reqNum >= TOTAL_REQUESTS) break;
      completed += 1;

      const t0 = performance.now();
      let statusCode = 0;
      let ok = false;
      let errMsg = '';
      try {
        const res = await fetch(TARGET_ENDPOINT);
        statusCode = res.status;
        await res.arrayBuffer();
        ok = res.status >= 200 && res.status < 400;
      } catch (err) {
        errMsg = err?.message || String(err);
      }
      const ms = Math.round(performance.now() - t0);
      latencies.push(ms);
      if (ok) success += 1;
      else failed += 1;
      requestLogs.push({
        requestNo: reqNum + 1,
        workerId,
        endpoint: TARGET_ENDPOINT,
        statusCode,
        latencyMs: ms,
        status: ok ? 'PASS' : 'FAIL',
        error: errMsg,
      });
    }
  }

  await Promise.all(Array.from({ length: VIRTUAL_USERS }, (_, i) => worker(i + 1)));

  const totalDurationMs = Math.max(1, Date.now() - startedAt);
  const sorted = [...latencies].sort((a, b) => a - b);
  const sum = sorted.reduce((a, b) => a + b, 0);
  const avgMs = sorted.length ? Number((sum / sorted.length).toFixed(2)) : 0;
  const minMs = sorted[0] ?? 0;
  const maxMs = sorted[sorted.length - 1] ?? 0;
  const p50Ms = percentile(sorted, 50);
  const p90Ms = percentile(sorted, 90);
  const p99Ms = percentile(sorted, 99);
  const errorRatePct = TOTAL_REQUESTS ? Number(((failed / TOTAL_REQUESTS) * 100).toFixed(2)) : 0;
  const successRatePct = TOTAL_REQUESTS ? Number(((success / TOTAL_REQUESTS) * 100).toFixed(2)) : 0;
  const throughputRps = Number(((TOTAL_REQUESTS / totalDurationMs) * 1000).toFixed(2));
  const passedThreshold = errorRatePct <= MAX_ERROR_RATE_PCT && p90Ms <= MAX_P95_MS;

  const output = {
    targetEndpoint: TARGET_ENDPOINT,
    virtualUsers: VIRTUAL_USERS,
    totalRequests: TOTAL_REQUESTS,
    successfulRequests: success,
    failedRequests: failed,
    successRatePct,
    errorRatePct,
    throughputRps,
    avgLatencyMs: avgMs,
    minLatencyMs: minMs,
    maxLatencyMs: maxMs,
    p50LatencyMs: p50Ms,
    p90LatencyMs: p90Ms,
    p99LatencyMs: p99Ms,
    durationMs: totalDurationMs,
    thresholds: { maxErrorRatePct: MAX_ERROR_RATE_PCT, maxP95Ms: MAX_P95_MS },
    status: passedThreshold ? 'PASSED' : 'FAILED',
    requestLogs,
  };

  fs.mkdirSync(REPORT_DIR, { recursive: true });
  fs.writeFileSync(OUT_JSON, JSON.stringify(output, null, 2));

  console.log('\n=== LOAD & PERFORMANCE SUMMARY ===');
  console.log(`Target Endpoint     : ${TARGET_ENDPOINT}`);
  console.log(`Virtual Users       : ${VIRTUAL_USERS}`);
  console.log(`Total Requests      : ${TOTAL_REQUESTS}`);
  console.log(`Successful Requests : ${success} (${successRatePct}%)`);
  console.log(`Error Rate          : ${errorRatePct}%`);
  console.log(`Throughput          : ${throughputRps} req/s`);
  console.log(`Avg / Min / Max     : ${avgMs} ms / ${minMs} ms / ${maxMs} ms`);
  console.log(`P50 / P90 / P99     : ${p50Ms} ms / ${p90Ms} ms / ${p99Ms} ms`);
  console.log(`Status              : ${output.status}`);
  console.log(`Saved JSON          : ${OUT_JSON}`);

  if (!passedThreshold) process.exitCode = 1;
}

main().catch(err => {
  console.error('Fatal load test error:', err);
  process.exit(1);
});
