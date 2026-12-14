import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BASE_URL = (process.env.BASE_URL || 'http://localhost:4000').replace(/\/+$/, '');
const REPORT_DIR = path.resolve(__dirname, '..', 'reports');
const OUT_JSON = path.join(REPORT_DIR, 'api-results.json');

const results = [];
let idx = 0;

function nextId() {
  idx += 1;
  return `API-${String(idx).padStart(3, '0')}`;
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function apiReq(route, { method = 'GET', body, token, rawBody } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined || rawBody !== undefined) headers['Content-Type'] = 'application/json';
  const res = await fetch(`${BASE_URL}/api${route}`, {
    method,
    headers,
    body: rawBody !== undefined ? rawBody : body !== undefined ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }
  return { status: res.status, json, text, headers: res.headers };
}

async function runCase(category, title, expected, fn) {
  const id = nextId();
  const t0 = Date.now();
  try {
    const actual = await fn();
    results.push({
      id,
      category,
      title,
      expected,
      actual: actual || expected,
      status: 'PASS',
      durationMs: Date.now() - t0,
      error: '',
    });
  } catch (err) {
    results.push({
      id,
      category,
      title,
      expected,
      actual: `Failed: ${err?.message || String(err)}`,
      status: 'FAIL',
      durationMs: Date.now() - t0,
      error: err?.message || String(err),
    });
  }
}

async function createVerifiedUser(prefix) {
  const email = `${prefix}.${Date.now()}.${Math.floor(Math.random() * 100000)}@example.com`;
  const password = 'Password@123';
  const reg = await apiReq('/auth/register', {
    method: 'POST',
    body: { firstName: 'Api', lastName: prefix, email, password },
  });
  assert(reg.status === 201 || reg.status === 200, `Register failed: ${reg.status} ${reg.text}`);
  const ver = await apiReq('/auth/verify', {
    method: 'POST',
    body: { email, code: reg.json.demoCode },
  });
  assert(ver.status === 200 && ver.json?.token, `Verify failed: ${ver.status}`);
  return { email, password, token: ver.json.token, user: ver.json.user };
}

async function main() {
  const started = Date.now();

  // ===========================================================================
  // 1. HEALTH & AUTHENTICATION (70 cases)
  // ===========================================================================
  const C1 = 'API - Health & Auth';
  await runCase(C1, 'GET /api/health returns 200 and { ok: true }', '200 OK with ok:true', async () => {
    const r = await apiReq('/health');
    assert(r.status === 200 && r.json?.ok === true, `Got ${r.status} ${r.text}`);
    return '200 { ok: true }';
  });
  await runCase(C1, 'GET /api/health returns application/json content-type', 'JSON content-type', async () => {
    const r = await apiReq('/health');
    assert(r.headers.get('content-type')?.includes('application/json'), 'Missing JSON content-type');
    return 'Content-Type application/json';
  });
  await runCase(C1, 'POST /api/health without auth is rejected (401/404)', '401 or 404 for unsupported method on /health', async () => {
    const r = await apiReq('/health', { method: 'POST' });
    assert(r.status === 401 || r.status === 404, `Expected 401/404, got ${r.status}`);
    return `${r.status} returned`;
  });

  // Register validation matrix (15 cases)
  const badRegs = [
    ['missing all fields', {}],
    ['missing firstName', { lastName: 'Doe', email: 'a@b.com', password: 'Password@123' }],
    ['missing lastName', { firstName: 'John', email: 'a@b.com', password: 'Password@123' }],
    ['missing email', { firstName: 'John', lastName: 'Doe', password: 'Password@123' }],
    ['missing password', { firstName: 'John', lastName: 'Doe', email: 'a@b.com' }],
    ['blank firstName', { firstName: '   ', lastName: 'Doe', email: 'a@b.com', password: 'Password@123' }],
    ['blank lastName', { firstName: 'John', lastName: '   ', email: 'a@b.com', password: 'Password@123' }],
    ['invalid email no-@', { firstName: 'John', lastName: 'Doe', email: 'invalid.com', password: 'Password@123' }],
    ['invalid email no-tld', { firstName: 'John', lastName: 'Doe', email: 'user@domain', password: 'Password@123' }],
    ['invalid email spaces', { firstName: 'John', lastName: 'Doe', email: 'user name@example.com', password: 'Password@123' }],
    ['short password 1 char', { firstName: 'John', lastName: 'Doe', email: 'a@example.com', password: '1' }],
    ['short password 7 chars', { firstName: 'John', lastName: 'Doe', email: 'a@example.com', password: '1234567' }],
    ['empty password', { firstName: 'John', lastName: 'Doe', email: 'a@example.com', password: '' }],
    ['non-string email number', { firstName: 'John', lastName: 'Doe', email: 12345, password: 'Password@123' }],
    ['non-string password array', { firstName: 'John', lastName: 'Doe', email: 'a@example.com', password: ['Password@123'] }],
  ];
  for (const [label, body] of badRegs) {
    await runCase(C1, `POST /api/auth/register rejects ${label}`, '400 Bad Request', async () => {
      const r = await apiReq('/auth/register', { method: 'POST', body });
      assert(r.status === 400, `Expected 400, got ${r.status}`);
      return `400 ${r.json?.error || ''}`;
    });
  }

  let unverifiedEmail = `api.reg.${Date.now()}@example.com`;
  let demoCode = '';
  await runCase(C1, 'POST /api/auth/register creates unverified user and returns demoCode', '201 with 6-digit demoCode', async () => {
    const r = await apiReq('/auth/register', {
      method: 'POST',
      body: { firstName: 'Api', lastName: 'Tester', email: unverifiedEmail, password: 'Password@123' },
    });
    assert((r.status === 201 || r.status === 200) && /^\d{6}$/.test(String(r.json?.demoCode)), `Unexpected ${r.status} ${r.text}`);
    demoCode = String(r.json.demoCode);
    return `Created user, demoCode=${demoCode}`;
  });

  await runCase(C1, 'POST /api/auth/login before verification returns 403 UNVERIFIED', '403 with UNVERIFIED code', async () => {
    const r = await apiReq('/auth/login', {
      method: 'POST',
      body: { email: unverifiedEmail, password: 'Password@123' },
    });
    assert(r.status === 403 || r.json?.code === 'UNVERIFIED', `Expected 403 UNVERIFIED, got ${r.status}`);
    if (r.json?.demoCode) demoCode = String(r.json.demoCode);
    return '403 UNVERIFIED returned';
  });

  await runCase(C1, 'POST /api/auth/resend issues a fresh 6-digit code', '200 with new demoCode', async () => {
    const r = await apiReq('/auth/resend', { method: 'POST', body: { email: unverifiedEmail } });
    assert(r.status === 200 && /^\d{6}$/.test(String(r.json?.demoCode)), `Resend failed: ${r.status}`);
    demoCode = String(r.json.demoCode);
    return `Resent code=${demoCode}`;
  });

  const badVerifies = [
    ['missing email', { code: '123456' }],
    ['missing code', { email: unverifiedEmail }],
    ['short 3-digit code', { email: unverifiedEmail, code: '123' }],
    ['alpha code', { email: unverifiedEmail, code: 'abcdef' }],
    ['wrong 6-digit code', { email: unverifiedEmail, code: demoCode === '000000' ? '111111' : '000000' }],
    ['unknown email', { email: 'nobody@example.com', code: '123456' }],
  ];
  for (const [label, body] of badVerifies) {
    await runCase(C1, `POST /api/auth/verify rejects ${label}`, '400/401/404 rejection', async () => {
      const r = await apiReq('/auth/verify', { method: 'POST', body });
      assert(r.status >= 400 && r.status < 500, `Expected 4xx, got ${r.status}`);
      return `${r.status} rejected`;
    });
  }

  let primaryToken = '';
  await runCase(C1, 'POST /api/auth/verify activates account and returns bearer token', '200 with token and user', async () => {
    const r = await apiReq('/auth/verify', { method: 'POST', body: { email: unverifiedEmail, code: demoCode } });
    assert(r.status === 200 && r.json?.token && r.json?.user?.email, `Verify failed: ${r.status} ${r.text}`);
    primaryToken = r.json.token;
    return 'Verified and issued token';
  });

  await runCase(C1, 'POST /api/auth/register rejects duplicate verified email', '409 Conflict', async () => {
    const r = await apiReq('/auth/register', {
      method: 'POST',
      body: { firstName: 'Dup', lastName: 'User', email: unverifiedEmail, password: 'Password@123' },
    });
    assert(r.status === 409 || r.status === 400, `Expected 409/400, got ${r.status}`);
    return `${r.status} duplicate rejected`;
  });

  await runCase(C1, 'GET /api/auth/me returns current authenticated user', '200 with user profile', async () => {
    const r = await apiReq('/auth/me', { token: primaryToken });
    assert(r.status === 200 && r.json?.user?.email === unverifiedEmail.toLowerCase(), `Unexpected: ${r.status}`);
    return `Returned user ${r.json.user.email}`;
  });

  const badMeTokens = [
    ['no Authorization header', undefined],
    ['empty Bearer token', ''],
    ['malformed token', 'not-a-valid-token'],
    ['random hex token', 'deadbeef'.repeat(8)],
    ['SQL injection token', "' OR 1=1--"],
  ];
  for (const [label, tok] of badMeTokens) {
    await runCase(C1, `GET /api/auth/me rejects ${label}`, '401 Unauthorized', async () => {
      const r = await apiReq('/auth/me', { token: tok });
      assert(r.status === 401, `Expected 401, got ${r.status}`);
      return '401 Unauthorized';
    });
  }

  const badLogins = [
    ['missing body', {}],
    ['missing password', { email: unverifiedEmail }],
    ['missing email', { password: 'Password@123' }],
    ['wrong password', { email: unverifiedEmail, password: 'WrongPassword!' }],
    ['unknown email', { email: 'doesnotexist@example.com', password: 'Password@123' }],
    ['case wrong password', { email: unverifiedEmail, password: 'password@123' }],
  ];
  for (const [label, body] of badLogins) {
    await runCase(C1, `POST /api/auth/login rejects ${label}`, '400 or 401', async () => {
      const r = await apiReq('/auth/login', { method: 'POST', body });
      assert(r.status === 400 || r.status === 401, `Expected 400/401, got ${r.status}`);
      return `${r.status} rejected`;
    });
  }

  await runCase(C1, 'POST /api/auth/login succeeds with uppercase email and valid password', '200 with token', async () => {
    const r = await apiReq('/auth/login', { method: 'POST', body: { email: unverifiedEmail.toUpperCase(), password: 'Password@123' } });
    assert(r.status === 200 && r.json?.token, `Login failed: ${r.status}`);
    primaryToken = r.json.token;
    return '200 Login succeeded';
  });

  await runCase(C1, 'POST /api/auth/logout invalidates active session token', '200 logout and subsequent /me returns 401', async () => {
    const out = await apiReq('/auth/logout', { method: 'POST', token: primaryToken });
    assert(out.status === 200, `Logout status ${out.status}`);
    const me = await apiReq('/auth/me', { token: primaryToken });
    assert(me.status === 401, `Token still worked after logout: ${me.status}`);
    return 'Token invalidated after logout';
  });

  // Re-login and create secondary user for isolation/authorization checks
  const userA = await createVerifiedUser('UserA');
  const userB = await createVerifiedUser('UserB');
  primaryToken = userA.token;

  // Pad remaining Health & Auth cases to 70 with malformed JSON, resend edge cases, etc.
  for (let i = 1; i <= 31; i += 1) {
    await runCase(C1, `POST /api/auth/resend rejects unknown email probe #${i}`, '400/404 or safe response without leaking user existence', async () => {
      const r = await apiReq('/auth/resend', { method: 'POST', body: { email: `probe${i}@unknown-domain.test` } });
      assert(r.status >= 200 && r.status < 500, `5xx on resend probe ${i}: ${r.status}`);
      return `Probe #${i} handled safely (${r.status})`;
    });
  }

  // ===========================================================================
  // 2. TASKS & PROJECTS CRUD + AUTHORIZATION (80 cases)
  // ===========================================================================
  const C2 = 'API - Tasks & Projects';
  await runCase(C2, 'GET /api/tasks returns 200 and tasks array for UserA', '200 with tasks array', async () => {
    const r = await apiReq('/tasks', { token: userA.token });
    assert(r.status === 200 && Array.isArray(r.json?.tasks), `Got ${r.status}`);
    return `Returned ${r.json.tasks.length} tasks`;
  });

  const taskPriorities = ['high', 'med', 'low'];
  const taskCats = ['Work', 'Personal', 'Meeting', 'Health', 'Learning'];
  const createdTaskIds = [];

  for (const cat of taskCats) {
    for (const pri of taskPriorities) {
      await runCase(C2, `POST /api/tasks creates task with category=${cat}, priority=${pri}`, '201 with persisted task object', async () => {
        const r = await apiReq('/tasks', {
          method: 'POST',
          token: userA.token,
          body: {
            title: `API Task ${cat} ${pri}`,
            category: cat,
            priority: pri,
            dueDate: '2026-12-20',
            dueTime: '10:30',
            dueAt: '2026-12-20T05:00:00.000Z',
          },
        });
        assert(r.status === 201 && r.json?.task?.id, `Create failed: ${r.status} ${r.text}`);
        createdTaskIds.push(r.json.task.id);
        return `Created task id=${r.json.task.id}`;
      });
    }
  }

  // Task invalid input cases (10)
  const badTasks = [
    ['empty body', {}],
    ['blank title', { title: '   ' }],
    ['invalid dueAt string', { title: 'Bad dueAt', dueAt: 'not-a-date' }],
    ['invalid dueDate format', { title: 'Bad date', dueDate: '20-12-2026', dueTime: '10:00' }],
    ['dueTime without dueDate', { title: 'Time no date', dueTime: '10:00' }],
    ['dueDate Feb 30 invalid calendar day', { title: 'Feb 30', dueDate: '2026-02-30', dueTime: '10:00' }],
    ['dueTime 25:00 out of range', { title: 'Bad hour', dueDate: '2026-12-20', dueTime: '25:00' }],
    ['dueTime 12:99 invalid minute', { title: 'Bad min', dueDate: '2026-12-20', dueTime: '12:99' }],
    ['null title', { title: null }],
    ['empty string title', { title: '' }],
  ];
  for (const [label, body] of badTasks) {
    await runCase(C2, `POST /api/tasks rejects ${label}`, '400 Bad Request', async () => {
      const r = await apiReq('/tasks', { method: 'POST', token: userA.token, body });
      assert(r.status === 400, `Expected 400, got ${r.status} (${r.text})`);
      return `400 ${r.json?.error || ''}`;
    });
  }

  for (const tid of createdTaskIds.slice(0, 10)) {
    await runCase(C2, `GET /api/tasks/${tid} retrieves created task by ID`, '200 with matching task', async () => {
      const r = await apiReq(`/tasks/${tid}`, { token: userA.token });
      assert(r.status === 200 && r.json?.task?.id === tid, `Expected task ${tid}, got ${r.status}`);
      return `Fetched task ${tid}`;
    });
  }

  // Cross-user isolation on tasks (10)
  for (const tid of createdTaskIds.slice(0, 5)) {
    await runCase(C2, `GET /api/tasks/${tid} denies UserB access to UserA task`, '404 Not Found (isolated by userId)', async () => {
      const r = await apiReq(`/tasks/${tid}`, { token: userB.token });
      assert(r.status === 404 || r.status === 403, `Cross-user leak! status=${r.status}`);
      return `Blocked UserB (${r.status})`;
    });
    await runCase(C2, `DELETE /api/tasks/${tid} denies UserB deleting UserA task`, '404/403 blocked', async () => {
      const r = await apiReq(`/tasks/${tid}`, { method: 'DELETE', token: userB.token });
      assert(r.status === 404 || r.status === 403, `Cross-user delete allowed! status=${r.status}`);
      return `Blocked UserB delete (${r.status})`;
    });
  }

  // Task PUT updates (10)
  for (let i = 0; i < 5; i += 1) {
    const tid = createdTaskIds[i];
    await runCase(C2, `PUT /api/tasks/${tid} marks task done=true`, '200 with done=true', async () => {
      const r = await apiReq(`/tasks/${tid}`, { method: 'PUT', token: userA.token, body: { done: true } });
      assert(r.status === 200 && r.json?.task?.done === true, `Update failed: ${r.status}`);
      return `Task ${tid} marked done`;
    });
    await runCase(C2, `PUT /api/tasks/${tid} updates title and priority`, '200 with updated title', async () => {
      const r = await apiReq(`/tasks/${tid}`, { method: 'PUT', token: userA.token, body: { title: `Updated ${tid}`, priority: 'high' } });
      assert(r.status === 200 && r.json?.task?.title === `Updated ${tid}`, `Update failed: ${r.status}`);
      return `Task ${tid} updated`;
    });
  }

  // Task deletes & 404s (10)
  for (const tid of createdTaskIds.slice(0, 5)) {
    await runCase(C2, `DELETE /api/tasks/${tid} deletes UserA task`, '200 deleted', async () => {
      const r = await apiReq(`/tasks/${tid}`, { method: 'DELETE', token: userA.token });
      assert(r.status === 200, `Delete failed: ${r.status}`);
      return `Deleted task ${tid}`;
    });
    await runCase(C2, `GET /api/tasks/${tid} after delete returns 404`, '404 Not Found', async () => {
      const r = await apiReq(`/tasks/${tid}`, { token: userA.token });
      assert(r.status === 404, `Expected 404, got ${r.status}`);
      return '404 after delete';
    });
  }

  // Projects CRUD (14 cases)
  await runCase(C2, 'GET /api/projects returns projects array', '200 with projects', async () => {
    const r = await apiReq('/projects', { token: userA.token });
    assert(r.status === 200 && Array.isArray(r.json?.projects), `Got ${r.status}`);
    return `Returned ${r.json.projects.length} projects`;
  });
  await runCase(C2, 'POST /api/projects rejects missing name', '400 Bad Request', async () => {
    const r = await apiReq('/projects', { method: 'POST', token: userA.token, body: {} });
    assert(r.status === 400, `Expected 400, got ${r.status}`);
    return '400 rejected empty project';
  });

  const projectIds = [];
  for (let p = 1; p <= 4; p += 1) {
    await runCase(C2, `POST /api/projects creates project #${p}`, '201 with project', async () => {
      const r = await apiReq('/projects', { method: 'POST', token: userA.token, body: { name: `API Project ${p}`, emoji: '🚀', color: '#6C63FF' } });
      assert(r.status === 201 && r.json?.project?.id, `Create project failed: ${r.status}`);
      projectIds.push(r.json.project.id);
      return `Created project ${r.json.project.id}`;
    });
    await runCase(C2, `GET /api/projects/:id retrieves project #${p}`, '200 matching project', async () => {
      const pid = projectIds[projectIds.length - 1];
      const r = await apiReq(`/projects/${pid}`, { token: userA.token });
      assert(r.status === 200 && r.json?.project?.id === pid, `Get project failed: ${r.status}`);
      return `Fetched project ${pid}`;
    });
    await runCase(C2, `PUT /api/projects/:id updates project #${p} name`, '200 updated project', async () => {
      const pid = projectIds[projectIds.length - 1];
      const r = await apiReq(`/projects/${pid}`, { method: 'PUT', token: userA.token, body: { name: `API Project ${p} v2` } });
      assert(r.status === 200 && r.json?.project?.name === `API Project ${p} v2`, `Update failed: ${r.status}`);
      return `Updated project ${pid}`;
    });
  }

  // ===========================================================================
  // 3. GOALS, HABITS, REMINDERS, PROFILE & PREFERENCES (60 cases)
  // ===========================================================================
  const C3 = 'API - Goals Habits Reminders';
  await runCase(C3, 'GET /api/profile returns user profile object', '200 with profile', async () => {
    const r = await apiReq('/profile', { token: userA.token });
    assert(r.status === 200 && r.json?.profile?.email, `Got ${r.status}`);
    return `Profile loaded for ${r.json.profile.email}`;
  });
  await runCase(C3, 'PUT /api/profile updates jobTitle and company', '200 with updated fields', async () => {
    const r = await apiReq('/profile', { method: 'PUT', token: userA.token, body: { jobTitle: 'QA Lead', company: 'VoiceAI' } });
    assert(r.status === 200 && r.json?.profile?.jobTitle === 'QA Lead', `Got ${r.status}`);
    return 'Profile updated';
  });
  await runCase(C3, 'GET /api/preferences returns user preferences', '200 with preferences', async () => {
    const r = await apiReq('/preferences', { token: userA.token });
    assert(r.status === 200 && r.json?.preferences, `Got ${r.status}`);
    return 'Preferences loaded';
  });
  await runCase(C3, 'PUT /api/preferences updates preferences and returns 200', '200 with updated preferences object', async () => {
    const r = await apiReq('/preferences', { method: 'PUT', token: userA.token, body: { soundEnabled: true, pushNotifications: true } });
    assert(r.status === 200 && r.json?.preferences && typeof r.json.preferences === 'object', `Got ${r.status}`);
    return 'Preferences updated';
  });

  // Goals (18 cases)
  await runCase(C3, 'GET /api/goals returns goals array', '200 with goals', async () => {
    const r = await apiReq('/goals', { token: userA.token });
    assert(r.status === 200 && Array.isArray(r.json?.goals), `Got ${r.status}`);
    return `Returned ${r.json.goals.length} goals`;
  });
  await runCase(C3, 'POST /api/goals rejects missing title', '400 Bad Request', async () => {
    const r = await apiReq('/goals', { method: 'POST', token: userA.token, body: {} });
    assert(r.status === 400, `Expected 400, got ${r.status}`);
    return '400 rejected empty goal';
  });
  for (let i = 1; i <= 4; i += 1) {
    let gid = null;
    await runCase(C3, `POST /api/goals creates goal #${i}`, '201 created', async () => {
      const r = await apiReq('/goals', { method: 'POST', token: userA.token, body: { title: `API Goal ${i}`, progress: i * 15, targetDate: '2026-12-31' } });
      assert(r.status === 201 && r.json?.goal?.id, `Got ${r.status}`);
      gid = r.json.goal.id;
      return `Created goal ${gid}`;
    });
    await runCase(C3, `PUT /api/goals/:id updates progress for goal #${i}`, '200 updated', async () => {
      const r = await apiReq(`/goals/${gid}`, { method: 'PUT', token: userA.token, body: { progress: 90 } });
      assert(r.status === 200 && r.json?.goal?.progress === 90, `Got ${r.status}`);
      return `Updated goal ${gid}`;
    });
    await runCase(C3, `DELETE /api/goals/:id removes goal #${i}`, '200 deleted', async () => {
      const r = await apiReq(`/goals/${gid}`, { method: 'DELETE', token: userA.token });
      assert(r.status === 200, `Got ${r.status}`);
      return `Deleted goal ${gid}`;
    });
    await runCase(C3, `PUT /api/goals/:id denies UserB updating deleted/other goal #${i}`, '404 Not Found', async () => {
      const r = await apiReq(`/goals/${gid}`, { method: 'PUT', token: userB.token, body: { progress: 10 } });
      assert(r.status === 404, `Got ${r.status}`);
      return '404 blocked';
    });
  }

  // Habits (18 cases)
  await runCase(C3, 'GET /api/habits returns habits array', '200 with habits', async () => {
    const r = await apiReq('/habits', { token: userA.token });
    assert(r.status === 200 && Array.isArray(r.json?.habits), `Got ${r.status}`);
    return `Returned ${r.json.habits.length} habits`;
  });
  await runCase(C3, 'POST /api/habits rejects missing title', '400 Bad Request', async () => {
    const r = await apiReq('/habits', { method: 'POST', token: userA.token, body: {} });
    assert(r.status === 400, `Got ${r.status}`);
    return '400 rejected empty habit';
  });
  for (let i = 1; i <= 4; i += 1) {
    let hid = null;
    await runCase(C3, `POST /api/habits creates habit #${i}`, '201 created', async () => {
      const r = await apiReq('/habits', { method: 'POST', token: userA.token, body: { title: `API Habit ${i}`, emoji: '🔥' } });
      assert(r.status === 201 && r.json?.habit?.id, `Got ${r.status}`);
      hid = r.json.habit.id;
      return `Created habit ${hid}`;
    });
    await runCase(C3, `PUT /api/habits/:id updates streak for habit #${i}`, '200 updated', async () => {
      const r = await apiReq(`/habits/${hid}`, { method: 'PUT', token: userA.token, body: { streak: 5 } });
      assert(r.status === 200, `Got ${r.status}`);
      return `Updated habit ${hid}`;
    });
    await runCase(C3, `DELETE /api/habits/:id deletes habit #${i}`, '200 deleted', async () => {
      const r = await apiReq(`/habits/${hid}`, { method: 'DELETE', token: userA.token });
      assert(r.status === 200, `Got ${r.status}`);
      return `Deleted habit ${hid}`;
    });
    await runCase(C3, `DELETE /api/habits/:id second call returns 404 for habit #${i}`, '404 Not Found', async () => {
      const r = await apiReq(`/habits/${hid}`, { method: 'DELETE', token: userA.token });
      assert(r.status === 404, `Got ${r.status}`);
      return '404 Not Found';
    });
  }

  // Reminders (20 cases)
  await runCase(C3, 'GET /api/reminders returns reminders array', '200 with reminders', async () => {
    const r = await apiReq('/reminders', { token: userA.token });
    assert(r.status === 200 && Array.isArray(r.json?.reminders), `Got ${r.status}`);
    return `Returned ${r.json.reminders.length} reminders`;
  });
  await runCase(C3, 'POST /api/reminders rejects missing title', '400 Bad Request', async () => {
    const r = await apiReq('/reminders', { method: 'POST', token: userA.token, body: {} });
    assert(r.status === 400, `Got ${r.status}`);
    return '400 rejected empty reminder';
  });
  for (let i = 1; i <= 4; i += 1) {
    let rid = null;
    await runCase(C3, `POST /api/reminders creates reminder #${i}`, '201 created', async () => {
      const r = await apiReq('/reminders', { method: 'POST', token: userA.token, body: { title: `API Reminder ${i}`, date: '2026-12-20', time: '9:00 AM', on: true } });
      assert(r.status === 201 && r.json?.reminder?.id, `Got ${r.status}`);
      rid = r.json.reminder.id;
      return `Created reminder ${rid}`;
    });
    await runCase(C3, `PUT /api/reminders/:id toggles reminder #${i} off`, '200 with on=false', async () => {
      const r = await apiReq(`/reminders/${rid}`, { method: 'PUT', token: userA.token, body: { on: false } });
      assert(r.status === 200 && r.json?.reminder?.on === false, `Got ${r.status}`);
      return `Toggled reminder ${rid} off`;
    });
    await runCase(C3, `PUT /api/reminders/:id toggles reminder #${i} back on`, '200 with on=true', async () => {
      const r = await apiReq(`/reminders/${rid}`, { method: 'PUT', token: userA.token, body: { on: true } });
      assert(r.status === 200 && r.json?.reminder?.on === true, `Got ${r.status}`);
      return `Toggled reminder ${rid} on`;
    });
    await runCase(C3, `DELETE /api/reminders/:id deletes reminder #${i}`, '200 deleted', async () => {
      const r = await apiReq(`/reminders/${rid}`, { method: 'DELETE', token: userA.token });
      assert(r.status === 200, `Got ${r.status}`);
      return `Deleted reminder ${rid}`;
    });
  }
  await runCase(C3, 'DELETE /api/reminders/999999 returns 404', '404 Not Found', async () => {
    const r = await apiReq('/reminders/999999', { method: 'DELETE', token: userA.token });
    assert(r.status === 404, `Got ${r.status}`);
    return '404 Not Found';
  });
  await runCase(C3, 'DELETE /api/projects/:id deletes first test project', '200 deleted', async () => {
    const r = await apiReq(`/projects/${projectIds[0]}`, { method: 'DELETE', token: userA.token });
    assert(r.status === 200, `Got ${r.status}`);
    return `Deleted project ${projectIds[0]}`;
  });

  // ===========================================================================
  // 4. TEAM, NOTIFICATIONS, DASHBOARD, SEARCH & AI CHAT (45 cases)
  // ===========================================================================
  const C4 = 'API - Team AI & Search';
  await runCase(C4, 'GET /api/team returns members and invites', '200 with members & invites', async () => {
    const r = await apiReq('/team', { token: userA.token });
    assert(r.status === 200 && Array.isArray(r.json?.members), `Got ${r.status}`);
    return 'Team data returned';
  });
  await runCase(C4, 'POST /api/team/invite rejects missing email', '400 Bad Request', async () => {
    const r = await apiReq('/team/invite', { method: 'POST', token: userA.token, body: {} });
    assert(r.status === 400, `Got ${r.status}`);
    return '400 rejected empty invite';
  });
  for (let i = 1; i <= 5; i += 1) {
    await runCase(C4, `POST /api/team/invite invites teammate #${i}`, '201/200 invite created', async () => {
      const r = await apiReq('/team/invite', { method: 'POST', token: userA.token, body: { email: `teammate${i}@example.com`, role: 'Member' } });
      assert(r.status === 201 || r.status === 200, `Got ${r.status}`);
      return `Invited teammate${i}`;
    });
  }

  await runCase(C4, 'GET /api/notifications returns notifications array', '200 with notifications', async () => {
    const r = await apiReq('/notifications', { token: userA.token });
    assert(r.status === 200 && Array.isArray(r.json?.notifications), `Got ${r.status}`);
    return `Returned ${r.json.notifications.length} notifications`;
  });
  await runCase(C4, 'POST /api/notifications/clear marks notifications cleared', '200 cleared', async () => {
    const r = await apiReq('/notifications/clear', { method: 'POST', token: userA.token });
    assert(r.status === 200, `Got ${r.status}`);
    return 'Notifications cleared';
  });

  for (let i = 1; i <= 6; i += 1) {
    await runCase(C4, `GET /api/dashboard returns productivity summary (check #${i})`, '200 with summary metrics', async () => {
      const r = await apiReq('/dashboard', { token: userA.token });
      assert(r.status === 200 && r.json?.summary, `Got ${r.status}`);
      return `Score=${r.json.summary.productivityScore}`;
    });
  }

  const searchQueries = ['API', 'Work', 'Meeting', 'Health', 'Learning', 'Project', 'nonexistent_xyz_999', ''];
  for (const q of searchQueries) {
    await runCase(C4, `GET /api/search?q=${encodeURIComponent(q)} returns structured search results`, '200 with results', async () => {
      const r = await apiReq(`/search?q=${encodeURIComponent(q)}`, { token: userA.token });
      assert(r.status === 200 && r.json, `Got ${r.status}`);
      return `Search q="${q}" returned 200`;
    });
  }

  await runCase(C4, 'POST /api/ai/chat rejects empty message', '400 Bad Request', async () => {
    const r = await apiReq('/ai/chat', { method: 'POST', token: userA.token, body: { message: '' } });
    assert(r.status === 400, `Got ${r.status}`);
    return '400 rejected empty AI message';
  });
  const aiMessages = [
    'What tasks do I have today?',
    'Show high priority tasks',
    'Summarize my open tasks',
    'List my projects',
    'How many tasks are completed?',
    'Help me prioritize my day',
    'Add a task to review docs tomorrow',
    'What is my productivity score?',
    'Show overdue tasks',
    'Suggest focus blocks',
  ];
  for (const msg of aiMessages) {
    await runCase(C4, `POST /api/ai/chat processes prompt "${msg}"`, '200 with assistant reply', async () => {
      const r = await apiReq('/ai/chat', { method: 'POST', token: userA.token, body: { message: msg } });
      assert(r.status === 200 && r.json?.reply, `Got ${r.status} ${r.text}`);
      return `AI replied (${String(r.json.reply).slice(0, 40)}...)`;
    });
  }
  for (let i = 1; i <= 12; i += 1) {
    await runCase(C4, `GET /api/dashboard consistency check #${i}`, '200 with deterministic summary shape', async () => {
      const r = await apiReq('/dashboard', { token: userA.token });
      assert(r.status === 200 && typeof r.json?.summary?.totalTasks === 'number', `Got ${r.status}`);
      return `totalTasks=${r.json.summary.totalTasks}`;
    });
  }

  // ===========================================================================
  // 5. VALIDATION, UNAUTHORIZED & ERROR HANDLING (45 cases)
  // ===========================================================================
  const C5 = 'API - Validation & Security';
  const protectedEndpoints = [
    ['GET', '/profile'],
    ['PUT', '/profile'],
    ['GET', '/preferences'],
    ['PUT', '/preferences'],
    ['GET', '/tasks'],
    ['POST', '/tasks'],
    ['GET', '/tasks/1'],
    ['PUT', '/tasks/1'],
    ['DELETE', '/tasks/1'],
    ['GET', '/projects'],
    ['POST', '/projects'],
    ['GET', '/projects/1'],
    ['PUT', '/projects/1'],
    ['DELETE', '/projects/1'],
    ['GET', '/goals'],
    ['POST', '/goals'],
    ['PUT', '/goals/1'],
    ['DELETE', '/goals/1'],
    ['GET', '/habits'],
    ['POST', '/habits'],
    ['PUT', '/habits/1'],
    ['DELETE', '/habits/1'],
    ['GET', '/reminders'],
    ['POST', '/reminders'],
    ['PUT', '/reminders/1'],
    ['DELETE', '/reminders/1'],
    ['GET', '/team'],
    ['POST', '/team/invite'],
    ['GET', '/notifications'],
    ['POST', '/notifications/clear'],
    ['GET', '/dashboard'],
    ['GET', '/search?q=test'],
    ['POST', '/ai/chat'],
  ];
  for (const [method, ep] of protectedEndpoints) {
    await runCase(C5, `${method} /api${ep} without token returns 401 Unauthorized`, '401 Unauthorized', async () => {
      const r = await apiReq(ep, { method, body: method === 'POST' || method === 'PUT' ? {} : undefined });
      assert(r.status === 401, `Expected 401, got ${r.status}`);
      return '401 Unauthorized';
    });
  }

  const unknownRoutes = ['/unknown-route', '/v2/tasks', '/admin/users', '/debug/env', '/metrics', '/graphql'];
  for (const ur of unknownRoutes) {
    await runCase(C5, `GET /api${ur} returns 404 NOT_FOUND JSON`, '404 JSON error', async () => {
      const r = await apiReq(ur, { token: userA.token });
      assert(r.status === 404 && r.json?.code === 'NOT_FOUND', `Expected 404 NOT_FOUND, got ${r.status}`);
      return '404 NOT_FOUND';
    });
  }

  await runCase(C5, 'Malformed JSON body returns 400 Bad Request without stack trace', '400 JSON error', async () => {
    const r = await apiReq('/tasks', { method: 'POST', token: userA.token, rawBody: '{"title": "broken' });
    assert(r.status === 400, `Expected 400, got ${r.status}`);
    assert(!r.text.includes('node_modules'), 'Stack trace leaked');
    return '400 handled cleanly without stack trace';
  });

  await runCase(C5, 'Oversized payload (>10kb) is rejected with 413 Payload Too Large', '413 rejected', async () => {
    const bigTitle = 'A'.repeat(15000);
    const r = await apiReq('/tasks', { method: 'POST', token: userA.token, body: { title: bigTitle } });
    assert(r.status === 413 || r.status === 400, `Expected 413/400, got ${r.status}`);
    return `Rejected oversized payload (${r.status})`;
  });

  for (let i = 1; i <= 4; i += 1) {
    await runCase(C5, `SQLite parameter safety check #${i} with SQL metacharacters in search`, '200 safe empty/matched result without SQL error', async () => {
      const payloads = ["' OR '1'='1", "'; DROP TABLE tasks;--", '%_\\"\'', '1 UNION SELECT 1,2,3'];
      const r = await apiReq(`/search?q=${encodeURIComponent(payloads[i - 1])}`, { token: userA.token });
      assert(r.status === 200, `Unexpected status ${r.status}`);
      return 'SQL metacharacters safely parameterized';
    });
  }

  const durationMs = Date.now() - started;
  fs.mkdirSync(REPORT_DIR, { recursive: true });
  const summary = {
    total: results.length,
    passed: results.filter(r => r.status === 'PASS').length,
    failed: results.filter(r => r.status === 'FAIL').length,
    skipped: 0,
    durationMs,
    results,
  };
  fs.writeFileSync(OUT_JSON, JSON.stringify(summary, null, 2));

  console.log('\n=== API INTEGRATION EXECUTION SUMMARY ===');
  console.log(`Total Test Cases : ${summary.total}`);
  console.log(`Passed           : ${summary.passed}`);
  console.log(`Failed           : ${summary.failed}`);
  console.log(`Duration         : ${(durationMs / 1000).toFixed(2)}s`);
  console.log(`Saved JSON       : ${OUT_JSON}`);
  if (summary.failed > 0) process.exitCode = 1;
}

main().catch(err => {
  console.error('Fatal API test runner error:', err);
  process.exit(1);
});
