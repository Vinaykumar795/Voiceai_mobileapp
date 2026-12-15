import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ExcelJS from 'exceljs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BASE_URL = (process.env.BASE_URL || 'http://localhost:4000').replace(/\/+$/, '');
const TARGET_ENDPOINT = process.env.LOAD_TARGET || `${BASE_URL}/api/health`;
const VIRTUAL_USERS = Number(process.env.LOAD_VUS || 100);
const DURATION_SEC = Number(process.env.LOAD_DURATION_SEC || 60);
const MAX_ERROR_RATE_PCT = Number(process.env.LOAD_MAX_ERROR_PCT || 1);
const MAX_P95_MS = Number(process.env.LOAD_MAX_P95_MS || 1500);
const REPORT_DIR = path.resolve(__dirname, '..', 'reports');
const OUT_JSON = path.join(REPORT_DIR, 'load-results.json');
const OUT_XLSX = path.join(REPORT_DIR, 'load-test-report.xlsx');

function percentile(sorted, p) {
  if (!sorted.length) return 0;
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return sorted[idx];
}

async function generateLoadExcel(output) {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'VoiceAI Baseline Load Testing';
  wb.created = new Date();

  const summary = wb.addWorksheet('Load Summary');
  summary.columns = [
    { header: 'Performance Metric', key: 'metric', width: 32 },
    { header: 'Value', key: 'value', width: 46 },
  ];
  summary.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
  summary.getRow(1).eachCell(c => { c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0F172A' } }; });

  [
    { metric: 'Target Endpoint', value: output.targetEndpoint },
    { metric: 'Virtual Users', value: output.virtualUsers },
    { metric: 'Configured Duration (s)', value: DURATION_SEC },
    { metric: 'Total Requests', value: output.totalRequests },
    { metric: 'Successful Requests', value: `${output.successfulRequests} (${output.successRatePct}%)` },
    { metric: 'Failed Requests', value: output.failedRequests },
    { metric: 'Error Rate', value: `${output.errorRatePct}%` },
    { metric: 'Throughput (Req/Sec)', value: `${output.throughputRps} req/s` },
    { metric: 'Average Latency', value: `${output.avgLatencyMs} ms` },
    { metric: 'Min / Max Latency', value: `${output.minLatencyMs} ms / ${output.maxLatencyMs} ms` },
    { metric: 'P50 / P90 / P99 Latency', value: `${output.p50LatencyMs} ms / ${output.p90LatencyMs} ms / ${output.p99LatencyMs} ms` },
    { metric: 'Status', value: output.status },
  ].forEach(r => summary.addRow(r));

  const details = wb.addWorksheet('Sampled Request Logs');
  details.columns = [
    { header: 'Request #', key: 'requestNo', width: 12 },
    { header: 'Worker VU', key: 'workerId', width: 12 },
    { header: 'Endpoint', key: 'endpoint', width: 42 },
    { header: 'Status Code', key: 'statusCode', width: 14 },
    { header: 'Latency (ms)', key: 'latencyMs', width: 14 },
    { header: 'Status', key: 'status', width: 10 },
  ];
  details.views = [{ state: 'frozen', ySplit: 1 }];
  details.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
  details.getRow(1).eachCell(c => { c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF4F46E5' } }; });
  for (const log of output.requestLogs) {
    details.addRow(log);
  }

  await wb.xlsx.writeFile(OUT_XLSX);
}

async function main() {
  const latencies = [];
  const requestLogs = [];
  let seq = 0;
  let success = 0;
  let failed = 0;

  const startedAt = Date.now();
  const stopAt = startedAt + DURATION_SEC * 1000;

  async function worker(workerId) {
    while (Date.now() < stopAt) {
      seq += 1;
      const reqNo = seq;
      const t0 = performance.now();
      let statusCode = 0;
      let ok = false;
      try {
        const res = await fetch(TARGET_ENDPOINT);
        statusCode = res.status;
        await res.arrayBuffer();
        ok = res.status >= 200 && res.status < 400;
      } catch {
        ok = false;
      }
      const ms = Math.round(performance.now() - t0);
      latencies.push(ms);
      if (ok) success += 1;
      else failed += 1;
      if (requestLogs.length < 1000) {
        requestLogs.push({
          requestNo: reqNo,
          workerId,
          endpoint: TARGET_ENDPOINT,
          statusCode,
          latencyMs: ms,
          status: ok ? 'PASS' : 'FAIL',
        });
      }
      // Small yield so 100 VUs don't starve the Node event loop
      await new Promise(r => setTimeout(r, 15));
    }
  }

  await Promise.all(Array.from({ length: VIRTUAL_USERS }, (_, i) => worker(i + 1)));

  const totalRequests = success + failed;
  const totalDurationMs = Math.max(1, Date.now() - startedAt);
  const sorted = [...latencies].sort((a, b) => a - b);
  const sum = sorted.reduce((a, b) => a + b, 0);
  const avgMs = sorted.length ? Number((sum / sorted.length).toFixed(2)) : 0;
  const minMs = sorted[0] ?? 0;
  const maxMs = sorted[sorted.length - 1] ?? 0;
  const p50Ms = percentile(sorted, 50);
  const p90Ms = percentile(sorted, 90);
  const p99Ms = percentile(sorted, 99);
  const errorRatePct = totalRequests ? Number(((failed / totalRequests) * 100).toFixed(2)) : 0;
  const successRatePct = totalRequests ? Number(((success / totalRequests) * 100).toFixed(2)) : 0;
  const throughputRps = Number(((totalRequests / totalDurationMs) * 1000).toFixed(2));
  const passedThreshold = totalRequests > 0 && errorRatePct <= MAX_ERROR_RATE_PCT && p90Ms <= MAX_P95_MS;

  const output = {
    targetEndpoint: TARGET_ENDPOINT,
    virtualUsers: VIRTUAL_USERS,
    durationSec: DURATION_SEC,
    totalRequests,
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
  await generateLoadExcel(output);

  console.log('\n=== BASELINE LOAD & PERFORMANCE SUMMARY ===');
  console.log(`Target Endpoint     : ${TARGET_ENDPOINT}`);
  console.log(`Virtual Users       : ${VIRTUAL_USERS}`);
  console.log(`Duration            : ${(totalDurationMs / 1000).toFixed(2)}s`);
  console.log(`Total Requests      : ${totalRequests}`);
  console.log(`Successful Requests : ${success} (${successRatePct}%)`);
  console.log(`Error Rate          : ${errorRatePct}%`);
  console.log(`Throughput          : ${throughputRps} req/s`);
  console.log(`Avg / Min / Max     : ${avgMs} ms / ${minMs} ms / ${maxMs} ms`);
  console.log(`P50 / P90 / P99     : ${p50Ms} ms / ${p90Ms} ms / ${p99Ms} ms`);
  console.log(`Status              : ${output.status}`);
  console.log(`Excel Report        : ${OUT_XLSX}`);

  if (!passedThreshold) process.exitCode = 1;
}

main().catch(err => {
  console.error('Fatal load test error:', err);
  process.exit(1);
});
