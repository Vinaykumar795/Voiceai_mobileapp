import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPORT_DIR = path.resolve(__dirname, '..', 'reports');
const SUMMARY_FILE = process.env.GITHUB_STEP_SUMMARY || path.join(REPORT_DIR, 'step-summary.md');

function readJsonSafe(filename, fallback) {
  const full = path.join(REPORT_DIR, filename);
  if (!fs.existsSync(full)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(full, 'utf8'));
  } catch {
    return fallback;
  }
}

function badge(ok) {
  return ok ? '🟢 PASSED' : '🔴 FAILED';
}

function renderRowsTable(rows) {
  const header = '| ID | Category | Test Case Title | Status | Duration |\n| --- | --- | --- | --- | --- |';
  const body = rows.map(r => `| ${r.id} | ${r.category} | ${String(r.title).replace(/\|/g, '\\|')} | ${r.status} | ${r.durationMs} ms |`).join('\n');
  return `${header}\n${body}`;
}

function main() {
  const sel = readJsonSafe('selenium-results.json', { total: 0, passed: 0, failed: 0, results: [] });
  const api = readJsonSafe('api-results.json', { total: 0, passed: 0, failed: 0, results: [] });
  const load = readJsonSafe('load-results.json', {
    targetEndpoint: 'N/A', totalRequests: 0, successfulRequests: 0, successRatePct: 0,
    errorRatePct: 0, throughputRps: 0, avgLatencyMs: 0, minLatencyMs: 0, maxLatencyMs: 0,
    p50LatencyMs: 0, p90LatencyMs: 0, p99LatencyMs: 0, status: 'FAILED',
  });
  const vuln = readJsonSafe('vulnerability-results.json', {
    totalChecks: 0, passed: 0, warnings: 0, failed: 0,
    countsBySeverity: { Critical: 0, High: 0, Medium: 0, Low: 0, Info: 0 },
    status: 'FAILED', findings: [],
  });

  const selRate = sel.total ? ((sel.passed / sel.total) * 100).toFixed(1) : '0.0';
  const apiRate = api.total ? ((api.passed / api.total) * 100).toFixed(1) : '0.0';
  const selOk = sel.total > 0 && sel.failed === 0;
  const apiOk = api.total > 0 && api.failed === 0;
  const loadOk = load.status === 'PASSED';
  const vulnOk = vuln.status === 'PASSED';

  const runUrl = process.env.GITHUB_SERVER_URL && process.env.GITHUB_REPOSITORY && process.env.GITHUB_RUN_ID
    ? `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`
    : 'Local Run';

  const md = [
    '# VoiceAI Test Execution Dashboard',
    '',
    '## 📈 Overall Metrics',
    '| Test Suite | Total | Passed | Failed | Success Rate | Status |',
    '| --- | --- | --- | --- | --- | --- |',
    `| Selenium E2E | ${sel.total} | ${sel.passed} | ${sel.failed} | ${selRate}% | ${badge(selOk)} |`,
    `| API Integration | ${api.total} | ${api.passed} | ${api.failed} | ${apiRate}% | ${badge(apiOk)} |`,
    `| Load & Performance | ${load.totalRequests} | ${load.successfulRequests} | ${load.failedRequests || 0} | ${load.successRatePct}% | ${badge(loadOk)} |`,
    `| Vulnerability Testing | ${vuln.totalChecks} | ${vuln.passed} | ${vuln.failed} (${vuln.warnings} warn) | ${vuln.totalChecks ? (((vuln.passed + vuln.warnings) / vuln.totalChecks) * 100).toFixed(1) : '0.0'}% | ${badge(vulnOk)} |`,
    '',
    '## ⚡ Load & Performance Testing',
    '| Performance Metric | Value |',
    '| --- | --- |',
    `| Target Endpoint | ${load.targetEndpoint} |`,
    `| Total Requests | ${load.totalRequests} |`,
    `| Successful Requests | ${load.successfulRequests} (${load.successRatePct}% success) |`,
    `| Error Rate | ${load.errorRatePct}% |`,
    `| Throughput (Req/Sec) | ${load.throughputRps} req/s |`,
    `| Average Latency | ${load.avgLatencyMs} ms |`,
    `| Min / Max Latency | ${load.minLatencyMs} ms / ${load.maxLatencyMs} ms |`,
    `| P50 / P90 / P99 Latency | ${load.p50LatencyMs} ms / ${load.p90LatencyMs} ms / ${load.p99LatencyMs} ms |`,
    `| Status | ${badge(loadOk)} |`,
    '',
    '## 🛡️ Vulnerability Findings by Severity',
    '| Severity | Count |',
    '| --- | --- |',
    `| Critical | ${vuln.countsBySeverity?.Critical || 0} |`,
    `| High | ${vuln.countsBySeverity?.High || 0} |`,
    `| Medium | ${vuln.countsBySeverity?.Medium || 0} |`,
    `| Low | ${vuln.countsBySeverity?.Low || 0} |`,
    `| Info | ${vuln.countsBySeverity?.Info || 0} |`,
    '',
    `<details><summary>🔍 View All ${sel.total} Selenium E2E Test Cases (${badge(selOk)})</summary>`,
    '',
    renderRowsTable(sel.results || []),
    '',
    '</details>',
    '',
    `<details><summary>🔍 View All ${api.total} API Integration Test Cases (${badge(apiOk)})</summary>`,
    '',
    renderRowsTable(api.results || []),
    '',
    '</details>',
    '',
    `📊 **Excel Report Artifact:** \`voiceai-test-report.xlsx\` — [View Workflow Run & Artifacts](${runUrl})`,
    '',
    `_Job summary generated at run-time (${new Date().toISOString()})_`,
    '',
  ].join('\n');

  fs.mkdirSync(path.dirname(SUMMARY_FILE), { recursive: true });
  fs.appendFileSync(SUMMARY_FILE, md);
  console.log(`Wrote GitHub step summary to: ${SUMMARY_FILE}`);
}

main();
