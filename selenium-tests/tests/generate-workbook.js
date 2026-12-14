import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ExcelJS from 'exceljs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPORT_DIR = path.resolve(__dirname, '..', 'reports');
const OUT_XLSX = path.join(REPORT_DIR, 'voiceai-test-report.xlsx');

function readJsonSafe(filename, fallback) {
  const full = path.join(REPORT_DIR, filename);
  if (!fs.existsSync(full)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(full, 'utf8'));
  } catch {
    return fallback;
  }
}

function styleHeaderRow(row, argb = 'FF4F46E5') {
  row.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  row.eachCell(cell => {
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb } };
  });
}

function addTestRowsSheet(wb, sheetName, rows) {
  const safe = sheetName.replace(/[\\/*?:[\]]/g, '').slice(0, 31);
  const sheet = wb.addWorksheet(safe);
  sheet.columns = [
    { header: 'Test ID', key: 'id', width: 12 },
    { header: 'Category', key: 'category', width: 26 },
    { header: 'Test Case Title', key: 'title', width: 52 },
    { header: 'Expected Result', key: 'expected', width: 42 },
    { header: 'Actual Result', key: 'actual', width: 42 },
    { header: 'Status', key: 'status', width: 12 },
    { header: 'Duration (ms)', key: 'durationMs', width: 14 },
    { header: 'Error', key: 'error', width: 40 },
  ];
  sheet.views = [{ state: 'frozen', ySplit: 1 }];
  sheet.autoFilter = 'A1:H1';
  styleHeaderRow(sheet.getRow(1));

  for (const r of rows) {
    const row = sheet.addRow(r);
    const sc = row.getCell('status');
    const pass = r.status === 'PASS' || r.status === 'PASSED';
    sc.font = { bold: true, color: { argb: pass ? 'FF065F46' : 'FF991B1B' } };
    sc.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: pass ? 'FFD1FAE5' : 'FFFEE2E2' } };
  }
}

async function main() {
  const sel = readJsonSafe('selenium-results.json', { total: 0, passed: 0, failed: 0, skipped: 0, durationMs: 0, results: [] });
  const api = readJsonSafe('api-results.json', { total: 0, passed: 0, failed: 0, skipped: 0, durationMs: 0, results: [] });
  const load = readJsonSafe('load-results.json', {
    targetEndpoint: 'N/A', virtualUsers: 0, totalRequests: 0, successfulRequests: 0,
    failedRequests: 0, successRatePct: 0, errorRatePct: 0, throughputRps: 0,
    avgLatencyMs: 0, minLatencyMs: 0, maxLatencyMs: 0, p50LatencyMs: 0, p90LatencyMs: 0, p99LatencyMs: 0,
    status: 'MISSING', requestLogs: [],
  });
  const vuln = readJsonSafe('vulnerability-results.json', {
    totalChecks: 0, passed: 0, warnings: 0, failed: 0,
    countsBySeverity: { Critical: 0, High: 0, Medium: 0, Low: 0, Info: 0 },
    status: 'MISSING', findings: [],
  });

  const wb = new ExcelJS.Workbook();
  wb.creator = 'VoiceAI Automated Test & Security Suite';
  wb.created = new Date();

  // 1. Overview Sheet
  const overview = wb.addWorksheet('Overview');
  overview.columns = [
    { header: 'Test Suite', key: 'suite', width: 28 },
    { header: 'Total', key: 'total', width: 12 },
    { header: 'Passed', key: 'passed', width: 12 },
    { header: 'Failed / Warn', key: 'failed', width: 15 },
    { header: 'Success Rate', key: 'rate', width: 16 },
    { header: 'Duration (s)', key: 'duration', width: 15 },
    { header: 'Status', key: 'status', width: 14 },
  ];
  styleHeaderRow(overview.getRow(1));

  const selRate = sel.total ? `${((sel.passed / sel.total) * 100).toFixed(1)}%` : '0.0%';
  const apiRate = api.total ? `${((api.passed / api.total) * 100).toFixed(1)}%` : '0.0%';
  overview.addRow({
    suite: 'Selenium E2E',
    total: sel.total,
    passed: sel.passed,
    failed: sel.failed,
    rate: selRate,
    duration: ((sel.durationMs || 0) / 1000).toFixed(2),
    status: sel.total > 0 && sel.failed === 0 ? 'PASSED' : 'FAILED',
  });
  overview.addRow({
    suite: 'API Integration',
    total: api.total,
    passed: api.passed,
    failed: api.failed,
    rate: apiRate,
    duration: ((api.durationMs || 0) / 1000).toFixed(2),
    status: api.total > 0 && api.failed === 0 ? 'PASSED' : 'FAILED',
  });
  overview.addRow({
    suite: 'Load & Performance',
    total: load.totalRequests,
    passed: load.successfulRequests,
    failed: load.failedRequests,
    rate: `${load.successRatePct}%`,
    duration: ((load.durationMs || 0) / 1000).toFixed(2),
    status: load.status,
  });
  overview.addRow({
    suite: 'Vulnerability Testing',
    total: vuln.totalChecks,
    passed: vuln.passed,
    failed: `${vuln.failed} fail / ${vuln.warnings} warn`,
    rate: vuln.totalChecks ? `${(((vuln.passed + vuln.warnings) / vuln.totalChecks) * 100).toFixed(1)}%` : '0.0%',
    duration: ((vuln.durationMs || 0) / 1000).toFixed(2),
    status: vuln.status,
  });

  // 2. Selenium Category Tabs
  const selCats = [...new Set((sel.results || []).map(r => r.category))];
  for (const cat of selCats) {
    addTestRowsSheet(wb, `Sel - ${cat}`, sel.results.filter(r => r.category === cat));
  }

  // 3. API Category Tabs
  const apiCats = [...new Set((api.results || []).map(r => r.category))];
  for (const cat of apiCats) {
    addTestRowsSheet(wb, cat, api.results.filter(r => r.category === cat));
  }

  // 4. Load & Performance Tab
  const loadSheet = wb.addWorksheet('Load & Performance');
  loadSheet.columns = [
    { header: 'Performance Metric', key: 'metric', width: 30 },
    { header: 'Value', key: 'value', width: 46 },
    { header: 'Request #', key: 'reqNo', width: 12 },
    { header: 'Status Code', key: 'code', width: 14 },
    { header: 'Latency (ms)', key: 'ms', width: 14 },
  ];
  styleHeaderRow(loadSheet.getRow(1), 'FF0F172A');
  const loadRows = [
    ['Target Endpoint', load.targetEndpoint],
    ['Virtual Users', load.virtualUsers],
    ['Total Requests', load.totalRequests],
    ['Successful Requests', `${load.successfulRequests} (${load.successRatePct}%)`],
    ['Error Rate', `${load.errorRatePct}%`],
    ['Throughput (Req/Sec)', `${load.throughputRps} req/s`],
    ['Average Latency', `${load.avgLatencyMs} ms`],
    ['Min / Max Latency', `${load.minLatencyMs} ms / ${load.maxLatencyMs} ms`],
    ['P50 / P90 / P99 Latency', `${load.p50LatencyMs} ms / ${load.p90LatencyMs} ms / ${load.p99LatencyMs} ms`],
    ['Status', load.status],
  ];
  const logs = load.requestLogs || [];
  const maxLen = Math.max(loadRows.length, logs.length);
  for (let i = 0; i < maxLen; i += 1) {
    loadSheet.addRow({
      metric: loadRows[i]?.[0] || '',
      value: loadRows[i]?.[1] ?? '',
      reqNo: logs[i]?.requestNo || '',
      code: logs[i]?.statusCode || '',
      ms: logs[i]?.latencyMs ?? '',
    });
  }

  // 5. Vulnerability Findings Tab
  const vulnSheet = wb.addWorksheet('Vulnerability Findings');
  vulnSheet.columns = [
    { header: 'Finding ID', key: 'id', width: 12 },
    { header: 'Category', key: 'category', width: 20 },
    { header: 'Title', key: 'title', width: 42 },
    { header: 'Severity', key: 'severity', width: 12 },
    { header: 'Affected Component', key: 'component', width: 28 },
    { header: 'Status', key: 'status', width: 10 },
    { header: 'Details', key: 'details', width: 40 },
    { header: 'Recommended Fix', key: 'recommendation', width: 44 },
  ];
  vulnSheet.views = [{ state: 'frozen', ySplit: 1 }];
  styleHeaderRow(vulnSheet.getRow(1), 'FF7C2D12');
  for (const f of vuln.findings || []) {
    vulnSheet.addRow(f);
  }

  fs.mkdirSync(REPORT_DIR, { recursive: true });
  await wb.xlsx.writeFile(OUT_XLSX);
  console.log(`Generated unified Excel workbook: ${OUT_XLSX}`);
}

main().catch(err => {
  console.error('Workbook generation failed:', err);
  process.exit(1);
});
