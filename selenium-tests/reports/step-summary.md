# VoiceAI Test Execution Dashboard

## 📈 Overall Metrics
| Test Suite | Total | Passed | Failed | Success Rate | Status |
| --- | --- | --- | --- | --- | --- |
| Selenium E2E | 0 | 0 | 0 | 0.0% | 🔴 FAILED |
| API Integration | 305 | 304 | 1 | 99.7% | 🔴 FAILED |
| Load & Performance | 100 | 100 | 0 | 100% | 🟢 PASSED |
| Vulnerability Testing | 10 | 6 | 0 (4 warn) | 100.0% | 🟢 PASSED |

## ⚡ Load & Performance Testing
| Performance Metric | Value |
| --- | --- |
| Target Endpoint | http://localhost:4000/api/health |
| Total Requests | 100 |
| Successful Requests | 100 (100% success) |
| Error Rate | 0% |
| Throughput (Req/Sec) | 684.93 req/s |
| Average Latency | 9.4 ms |
| Min / Max Latency | 3 ms / 78 ms |
| P50 / P90 / P99 Latency | 6 ms / 20 ms / 33 ms |
| Status | 🟢 PASSED |

## 🛡️ Vulnerability Findings by Severity
| Severity | Count |
| --- | --- |
| Critical | 0 |
| High | 0 |
| Medium | 0 |
| Low | 4 |
| Info | 6 |

<details><summary>🔍 View All 0 Selenium E2E Test Cases (🔴 FAILED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |


</details>

<details><summary>🔍 View All 305 API Integration Test Cases (🔴 FAILED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| API-001 | API - Health & Auth | GET /api/health returns 200 and { ok: true } | PASS | 66 ms |
| API-002 | API - Health & Auth | GET /api/health returns application/json content-type | PASS | 3 ms |
| API-003 | API - Health & Auth | POST /api/health without auth is rejected (401/404) | PASS | 9 ms |
| API-004 | API - Health & Auth | POST /api/auth/register rejects missing all fields | PASS | 5 ms |
| API-005 | API - Health & Auth | POST /api/auth/register rejects missing firstName | PASS | 10 ms |
| API-006 | API - Health & Auth | POST /api/auth/register rejects missing lastName | PASS | 5 ms |
| API-007 | API - Health & Auth | POST /api/auth/register rejects missing email | PASS | 2 ms |
| API-008 | API - Health & Auth | POST /api/auth/register rejects missing password | PASS | 8 ms |
| API-009 | API - Health & Auth | POST /api/auth/register rejects blank firstName | PASS | 16 ms |
| API-010 | API - Health & Auth | POST /api/auth/register rejects blank lastName | PASS | 17 ms |
| API-011 | API - Health & Auth | POST /api/auth/register rejects invalid email no-@ | PASS | 16 ms |
| API-012 | API - Health & Auth | POST /api/auth/register rejects invalid email no-tld | PASS | 16 ms |
| API-013 | API - Health & Auth | POST /api/auth/register rejects invalid email spaces | PASS | 14 ms |
| API-014 | API - Health & Auth | POST /api/auth/register rejects short password 1 char | PASS | 16 ms |
| API-015 | API - Health & Auth | POST /api/auth/register rejects short password 7 chars | PASS | 3 ms |
| API-016 | API - Health & Auth | POST /api/auth/register rejects empty password | PASS | 12 ms |
| API-017 | API - Health & Auth | POST /api/auth/register rejects non-string email number | PASS | 17 ms |
| API-018 | API - Health & Auth | POST /api/auth/register rejects non-string password array | PASS | 16 ms |
| API-019 | API - Health & Auth | POST /api/auth/register creates unverified user and returns demoCode | PASS | 58 ms |
| API-020 | API - Health & Auth | POST /api/auth/login before verification returns 403 UNVERIFIED | PASS | 44 ms |
| API-021 | API - Health & Auth | POST /api/auth/resend issues a fresh 6-digit code | PASS | 6 ms |
| API-022 | API - Health & Auth | POST /api/auth/verify rejects missing email | PASS | 15 ms |
| API-023 | API - Health & Auth | POST /api/auth/verify rejects missing code | PASS | 17 ms |
| API-024 | API - Health & Auth | POST /api/auth/verify rejects short 3-digit code | PASS | 15 ms |
| API-025 | API - Health & Auth | POST /api/auth/verify rejects alpha code | PASS | 2 ms |
| API-026 | API - Health & Auth | POST /api/auth/verify rejects wrong 6-digit code | PASS | 14 ms |
| API-027 | API - Health & Auth | POST /api/auth/verify rejects unknown email | PASS | 2 ms |
| API-028 | API - Health & Auth | POST /api/auth/verify activates account and returns bearer token | PASS | 14 ms |
| API-029 | API - Health & Auth | POST /api/auth/register rejects duplicate verified email | PASS | 14 ms |
| API-030 | API - Health & Auth | GET /api/auth/me returns current authenticated user | PASS | 2 ms |
| API-031 | API - Health & Auth | GET /api/auth/me rejects no Authorization header | PASS | 13 ms |
| API-032 | API - Health & Auth | GET /api/auth/me rejects empty Bearer token | PASS | 2 ms |
| API-033 | API - Health & Auth | GET /api/auth/me rejects malformed token | PASS | 14 ms |
| API-034 | API - Health & Auth | GET /api/auth/me rejects random hex token | PASS | 16 ms |
| API-035 | API - Health & Auth | GET /api/auth/me rejects SQL injection token | PASS | 16 ms |
| API-036 | API - Health & Auth | POST /api/auth/login rejects missing body | PASS | 16 ms |
| API-037 | API - Health & Auth | POST /api/auth/login rejects missing password | PASS | 66 ms |
| API-038 | API - Health & Auth | POST /api/auth/login rejects missing email | PASS | 12 ms |
| API-039 | API - Health & Auth | POST /api/auth/login rejects wrong password | PASS | 66 ms |
| API-040 | API - Health & Auth | POST /api/auth/login rejects unknown email | PASS | 13 ms |
| API-041 | API - Health & Auth | POST /api/auth/login rejects case wrong password | PASS | 66 ms |
| API-042 | API - Health & Auth | POST /api/auth/login succeeds with uppercase email and valid password | PASS | 45 ms |
| API-043 | API - Health & Auth | POST /api/auth/logout invalidates active session token | PASS | 29 ms |
| API-044 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #1 | PASS | 16 ms |
| API-045 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #2 | PASS | 2 ms |
| API-046 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #3 | PASS | 14 ms |
| API-047 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #4 | PASS | 15 ms |
| API-048 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #5 | PASS | 16 ms |
| API-049 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #6 | PASS | 17 ms |
| API-050 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #7 | PASS | 16 ms |
| API-051 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #8 | PASS | 2 ms |
| API-052 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #9 | PASS | 2 ms |
| API-053 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #10 | PASS | 11 ms |
| API-054 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #11 | PASS | 16 ms |
| API-055 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #12 | PASS | 15 ms |
| API-056 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #13 | PASS | 16 ms |
| API-057 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #14 | PASS | 16 ms |
| API-058 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #15 | PASS | 16 ms |
| API-059 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #16 | PASS | 16 ms |
| API-060 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #17 | PASS | 15 ms |
| API-061 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #18 | PASS | 16 ms |
| API-062 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #19 | PASS | 15 ms |
| API-063 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #20 | PASS | 17 ms |
| API-064 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #21 | PASS | 5 ms |
| API-065 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #22 | PASS | 10 ms |
| API-066 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #23 | PASS | 16 ms |
| API-067 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #24 | PASS | 15 ms |
| API-068 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #25 | PASS | 15 ms |
| API-069 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #26 | PASS | 16 ms |
| API-070 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #27 | PASS | 16 ms |
| API-071 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #28 | PASS | 17 ms |
| API-072 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #29 | PASS | 2 ms |
| API-073 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #30 | PASS | 10 ms |
| API-074 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #31 | PASS | 16 ms |
| API-075 | API - Tasks & Projects | GET /api/tasks returns 200 and tasks array for UserA | PASS | 17 ms |
| API-076 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=high | PASS | 17 ms |
| API-077 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=med | PASS | 7 ms |
| API-078 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=low | PASS | 6 ms |
| API-079 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=high | PASS | 16 ms |
| API-080 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=med | PASS | 13 ms |
| API-081 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=low | PASS | 3 ms |
| API-082 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=high | PASS | 14 ms |
| API-083 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=med | PASS | 16 ms |
| API-084 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=low | PASS | 3 ms |
| API-085 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=high | PASS | 12 ms |
| API-086 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=med | PASS | 15 ms |
| API-087 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=low | PASS | 16 ms |
| API-088 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=high | PASS | 16 ms |
| API-089 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=med | PASS | 16 ms |
| API-090 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=low | PASS | 16 ms |
| API-091 | API - Tasks & Projects | POST /api/tasks rejects empty body | PASS | 3 ms |
| API-092 | API - Tasks & Projects | POST /api/tasks rejects blank title | PASS | 11 ms |
| API-093 | API - Tasks & Projects | POST /api/tasks rejects invalid dueAt string | PASS | 17 ms |
| API-094 | API - Tasks & Projects | POST /api/tasks rejects invalid dueDate format | PASS | 5 ms |
| API-095 | API - Tasks & Projects | POST /api/tasks rejects dueTime without dueDate | PASS | 10 ms |
| API-096 | API - Tasks & Projects | POST /api/tasks rejects dueDate Feb 30 invalid calendar day | PASS | 14 ms |
| API-097 | API - Tasks & Projects | POST /api/tasks rejects dueTime 25:00 out of range | PASS | 16 ms |
| API-098 | API - Tasks & Projects | POST /api/tasks rejects dueTime 12:99 invalid minute | PASS | 16 ms |
| API-099 | API - Tasks & Projects | POST /api/tasks rejects null title | PASS | 15 ms |
| API-100 | API - Tasks & Projects | POST /api/tasks rejects array title | FAIL | 15 ms |
| API-101 | API - Tasks & Projects | GET /api/tasks/65 retrieves created task by ID | PASS | 2 ms |
| API-102 | API - Tasks & Projects | GET /api/tasks/66 retrieves created task by ID | PASS | 13 ms |
| API-103 | API - Tasks & Projects | GET /api/tasks/67 retrieves created task by ID | PASS | 3 ms |
| API-104 | API - Tasks & Projects | GET /api/tasks/68 retrieves created task by ID | PASS | 12 ms |
| API-105 | API - Tasks & Projects | GET /api/tasks/69 retrieves created task by ID | PASS | 17 ms |
| API-106 | API - Tasks & Projects | GET /api/tasks/70 retrieves created task by ID | PASS | 15 ms |
| API-107 | API - Tasks & Projects | GET /api/tasks/71 retrieves created task by ID | PASS | 16 ms |
| API-108 | API - Tasks & Projects | GET /api/tasks/72 retrieves created task by ID | PASS | 15 ms |
| API-109 | API - Tasks & Projects | GET /api/tasks/73 retrieves created task by ID | PASS | 15 ms |
| API-110 | API - Tasks & Projects | GET /api/tasks/74 retrieves created task by ID | PASS | 16 ms |
| API-111 | API - Tasks & Projects | GET /api/tasks/65 denies UserB access to UserA task | PASS | 3 ms |
| API-112 | API - Tasks & Projects | DELETE /api/tasks/65 denies UserB deleting UserA task | PASS | 13 ms |
| API-113 | API - Tasks & Projects | GET /api/tasks/66 denies UserB access to UserA task | PASS | 16 ms |
| API-114 | API - Tasks & Projects | DELETE /api/tasks/66 denies UserB deleting UserA task | PASS | 16 ms |
| API-115 | API - Tasks & Projects | GET /api/tasks/67 denies UserB access to UserA task | PASS | 15 ms |
| API-116 | API - Tasks & Projects | DELETE /api/tasks/67 denies UserB deleting UserA task | PASS | 15 ms |
| API-117 | API - Tasks & Projects | GET /api/tasks/68 denies UserB access to UserA task | PASS | 16 ms |
| API-118 | API - Tasks & Projects | DELETE /api/tasks/68 denies UserB deleting UserA task | PASS | 16 ms |
| API-119 | API - Tasks & Projects | GET /api/tasks/69 denies UserB access to UserA task | PASS | 15 ms |
| API-120 | API - Tasks & Projects | DELETE /api/tasks/69 denies UserB deleting UserA task | PASS | 17 ms |
| API-121 | API - Tasks & Projects | PUT /api/tasks/65 marks task done=true | PASS | 15 ms |
| API-122 | API - Tasks & Projects | PUT /api/tasks/65 updates title and priority | PASS | 15 ms |
| API-123 | API - Tasks & Projects | PUT /api/tasks/66 marks task done=true | PASS | 16 ms |
| API-124 | API - Tasks & Projects | PUT /api/tasks/66 updates title and priority | PASS | 14 ms |
| API-125 | API - Tasks & Projects | PUT /api/tasks/67 marks task done=true | PASS | 15 ms |
| API-126 | API - Tasks & Projects | PUT /api/tasks/67 updates title and priority | PASS | 17 ms |
| API-127 | API - Tasks & Projects | PUT /api/tasks/68 marks task done=true | PASS | 16 ms |
| API-128 | API - Tasks & Projects | PUT /api/tasks/68 updates title and priority | PASS | 15 ms |
| API-129 | API - Tasks & Projects | PUT /api/tasks/69 marks task done=true | PASS | 17 ms |
| API-130 | API - Tasks & Projects | PUT /api/tasks/69 updates title and priority | PASS | 3 ms |
| API-131 | API - Tasks & Projects | DELETE /api/tasks/65 deletes UserA task | PASS | 4 ms |
| API-132 | API - Tasks & Projects | GET /api/tasks/65 after delete returns 404 | PASS | 7 ms |
| API-133 | API - Tasks & Projects | DELETE /api/tasks/66 deletes UserA task | PASS | 16 ms |
| API-134 | API - Tasks & Projects | GET /api/tasks/66 after delete returns 404 | PASS | 16 ms |
| API-135 | API - Tasks & Projects | DELETE /api/tasks/67 deletes UserA task | PASS | 16 ms |
| API-136 | API - Tasks & Projects | GET /api/tasks/67 after delete returns 404 | PASS | 15 ms |
| API-137 | API - Tasks & Projects | DELETE /api/tasks/68 deletes UserA task | PASS | 17 ms |
| API-138 | API - Tasks & Projects | GET /api/tasks/68 after delete returns 404 | PASS | 15 ms |
| API-139 | API - Tasks & Projects | DELETE /api/tasks/69 deletes UserA task | PASS | 15 ms |
| API-140 | API - Tasks & Projects | GET /api/tasks/69 after delete returns 404 | PASS | 15 ms |
| API-141 | API - Tasks & Projects | GET /api/projects returns projects array | PASS | 16 ms |
| API-142 | API - Tasks & Projects | POST /api/projects rejects missing name | PASS | 16 ms |
| API-143 | API - Tasks & Projects | POST /api/projects creates project #1 | PASS | 16 ms |
| API-144 | API - Tasks & Projects | GET /api/projects/:id retrieves project #1 | PASS | 15 ms |
| API-145 | API - Tasks & Projects | PUT /api/projects/:id updates project #1 name | PASS | 18 ms |
| API-146 | API - Tasks & Projects | POST /api/projects creates project #2 | PASS | 15 ms |
| API-147 | API - Tasks & Projects | GET /api/projects/:id retrieves project #2 | PASS | 14 ms |
| API-148 | API - Tasks & Projects | PUT /api/projects/:id updates project #2 name | PASS | 3 ms |
| API-149 | API - Tasks & Projects | POST /api/projects creates project #3 | PASS | 2 ms |
| API-150 | API - Tasks & Projects | GET /api/projects/:id retrieves project #3 | PASS | 11 ms |
| API-151 | API - Tasks & Projects | PUT /api/projects/:id updates project #3 name | PASS | 16 ms |
| API-152 | API - Tasks & Projects | POST /api/projects creates project #4 | PASS | 15 ms |
| API-153 | API - Tasks & Projects | GET /api/projects/:id retrieves project #4 | PASS | 15 ms |
| API-154 | API - Tasks & Projects | PUT /api/projects/:id updates project #4 name | PASS | 17 ms |
| API-155 | API - Goals Habits Reminders | GET /api/profile returns user profile object | PASS | 14 ms |
| API-156 | API - Goals Habits Reminders | PUT /api/profile updates jobTitle and company | PASS | 18 ms |
| API-157 | API - Goals Habits Reminders | GET /api/preferences returns user preferences | PASS | 14 ms |
| API-158 | API - Goals Habits Reminders | PUT /api/preferences updates preferences and returns 200 | PASS | 17 ms |
| API-159 | API - Goals Habits Reminders | GET /api/goals returns goals array | PASS | 14 ms |
| API-160 | API - Goals Habits Reminders | POST /api/goals rejects missing title | PASS | 16 ms |
| API-161 | API - Goals Habits Reminders | POST /api/goals creates goal #1 | PASS | 16 ms |
| API-162 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #1 | PASS | 17 ms |
| API-163 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #1 | PASS | 13 ms |
| API-164 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #1 | PASS | 16 ms |
| API-165 | API - Goals Habits Reminders | POST /api/goals creates goal #2 | PASS | 16 ms |
| API-166 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #2 | PASS | 4 ms |
| API-167 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #2 | PASS | 11 ms |
| API-168 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #2 | PASS | 3 ms |
| API-169 | API - Goals Habits Reminders | POST /api/goals creates goal #3 | PASS | 4 ms |
| API-170 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #3 | PASS | 4 ms |
| API-171 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #3 | PASS | 6 ms |
| API-172 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #3 | PASS | 15 ms |
| API-173 | API - Goals Habits Reminders | POST /api/goals creates goal #4 | PASS | 16 ms |
| API-174 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #4 | PASS | 15 ms |
| API-175 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #4 | PASS | 15 ms |
| API-176 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #4 | PASS | 17 ms |
| API-177 | API - Goals Habits Reminders | GET /api/habits returns habits array | PASS | 15 ms |
| API-178 | API - Goals Habits Reminders | POST /api/habits rejects missing title | PASS | 15 ms |
| API-179 | API - Goals Habits Reminders | POST /api/habits creates habit #1 | PASS | 4 ms |
| API-180 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #1 | PASS | 13 ms |
| API-181 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #1 | PASS | 15 ms |
| API-182 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #1 | PASS | 14 ms |
| API-183 | API - Goals Habits Reminders | POST /api/habits creates habit #2 | PASS | 17 ms |
| API-184 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #2 | PASS | 16 ms |
| API-185 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #2 | PASS | 2 ms |
| API-186 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #2 | PASS | 12 ms |
| API-187 | API - Goals Habits Reminders | POST /api/habits creates habit #3 | PASS | 17 ms |
| API-188 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #3 | PASS | 17 ms |
| API-189 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #3 | PASS | 14 ms |
| API-190 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #3 | PASS | 15 ms |
| API-191 | API - Goals Habits Reminders | POST /api/habits creates habit #4 | PASS | 17 ms |
| API-192 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #4 | PASS | 3 ms |
| API-193 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #4 | PASS | 2 ms |
| API-194 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #4 | PASS | 2 ms |
| API-195 | API - Goals Habits Reminders | GET /api/reminders returns reminders array | PASS | 7 ms |
| API-196 | API - Goals Habits Reminders | POST /api/reminders rejects missing title | PASS | 17 ms |
| API-197 | API - Goals Habits Reminders | POST /api/reminders creates reminder #1 | PASS | 2 ms |
| API-198 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 off | PASS | 12 ms |
| API-199 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 back on | PASS | 18 ms |
| API-200 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #1 | PASS | 14 ms |
| API-201 | API - Goals Habits Reminders | POST /api/reminders creates reminder #2 | PASS | 16 ms |
| API-202 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 off | PASS | 17 ms |
| API-203 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 back on | PASS | 15 ms |
| API-204 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #2 | PASS | 14 ms |
| API-205 | API - Goals Habits Reminders | POST /api/reminders creates reminder #3 | PASS | 16 ms |
| API-206 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 off | PASS | 16 ms |
| API-207 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 back on | PASS | 15 ms |
| API-208 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #3 | PASS | 17 ms |
| API-209 | API - Goals Habits Reminders | POST /api/reminders creates reminder #4 | PASS | 15 ms |
| API-210 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 off | PASS | 3 ms |
| API-211 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 back on | PASS | 13 ms |
| API-212 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #4 | PASS | 15 ms |
| API-213 | API - Goals Habits Reminders | DELETE /api/reminders/999999 returns 404 | PASS | 17 ms |
| API-214 | API - Goals Habits Reminders | DELETE /api/projects/:id deletes first test project | PASS | 15 ms |
| API-215 | API - Team AI & Search | GET /api/team returns members and invites | PASS | 16 ms |
| API-216 | API - Team AI & Search | POST /api/team/invite rejects missing email | PASS | 14 ms |
| API-217 | API - Team AI & Search | POST /api/team/invite invites teammate #1 | PASS | 16 ms |
| API-218 | API - Team AI & Search | POST /api/team/invite invites teammate #2 | PASS | 16 ms |
| API-219 | API - Team AI & Search | POST /api/team/invite invites teammate #3 | PASS | 17 ms |
| API-220 | API - Team AI & Search | POST /api/team/invite invites teammate #4 | PASS | 14 ms |
| API-221 | API - Team AI & Search | POST /api/team/invite invites teammate #5 | PASS | 2 ms |
| API-222 | API - Team AI & Search | GET /api/notifications returns notifications array | PASS | 13 ms |
| API-223 | API - Team AI & Search | POST /api/notifications/clear marks notifications cleared | PASS | 2 ms |
| API-224 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #1) | PASS | 14 ms |
| API-225 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #2) | PASS | 15 ms |
| API-226 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #3) | PASS | 18 ms |
| API-227 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #4) | PASS | 13 ms |
| API-228 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #5) | PASS | 16 ms |
| API-229 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #6) | PASS | 16 ms |
| API-230 | API - Team AI & Search | GET /api/search?q=API returns structured search results | PASS | 16 ms |
| API-231 | API - Team AI & Search | GET /api/search?q=Work returns structured search results | PASS | 14 ms |
| API-232 | API - Team AI & Search | GET /api/search?q=Meeting returns structured search results | PASS | 15 ms |
| API-233 | API - Team AI & Search | GET /api/search?q=Health returns structured search results | PASS | 16 ms |
| API-234 | API - Team AI & Search | GET /api/search?q=Learning returns structured search results | PASS | 16 ms |
| API-235 | API - Team AI & Search | GET /api/search?q=Project returns structured search results | PASS | 15 ms |
| API-236 | API - Team AI & Search | GET /api/search?q=nonexistent_xyz_999 returns structured search results | PASS | 16 ms |
| API-237 | API - Team AI & Search | GET /api/search?q= returns structured search results | PASS | 15 ms |
| API-238 | API - Team AI & Search | POST /api/ai/chat rejects empty message | PASS | 14 ms |
| API-239 | API - Team AI & Search | POST /api/ai/chat processes prompt "What tasks do I have today?" | PASS | 17 ms |
| API-240 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show high priority tasks" | PASS | 3 ms |
| API-241 | API - Team AI & Search | POST /api/ai/chat processes prompt "Summarize my open tasks" | PASS | 13 ms |
| API-242 | API - Team AI & Search | POST /api/ai/chat processes prompt "List my projects" | PASS | 15 ms |
| API-243 | API - Team AI & Search | POST /api/ai/chat processes prompt "How many tasks are completed?" | PASS | 17 ms |
| API-244 | API - Team AI & Search | POST /api/ai/chat processes prompt "Help me prioritize my day" | PASS | 4 ms |
| API-245 | API - Team AI & Search | POST /api/ai/chat processes prompt "Add a task to review docs tomorrow" | PASS | 10 ms |
| API-246 | API - Team AI & Search | POST /api/ai/chat processes prompt "What is my productivity score?" | PASS | 16 ms |
| API-247 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show overdue tasks" | PASS | 15 ms |
| API-248 | API - Team AI & Search | POST /api/ai/chat processes prompt "Suggest focus blocks" | PASS | 16 ms |
| API-249 | API - Team AI & Search | GET /api/dashboard consistency check #1 | PASS | 15 ms |
| API-250 | API - Team AI & Search | GET /api/dashboard consistency check #2 | PASS | 4 ms |
| API-251 | API - Team AI & Search | GET /api/dashboard consistency check #3 | PASS | 3 ms |
| API-252 | API - Team AI & Search | GET /api/dashboard consistency check #4 | PASS | 7 ms |
| API-253 | API - Team AI & Search | GET /api/dashboard consistency check #5 | PASS | 18 ms |
| API-254 | API - Team AI & Search | GET /api/dashboard consistency check #6 | PASS | 15 ms |
| API-255 | API - Team AI & Search | GET /api/dashboard consistency check #7 | PASS | 14 ms |
| API-256 | API - Team AI & Search | GET /api/dashboard consistency check #8 | PASS | 15 ms |
| API-257 | API - Team AI & Search | GET /api/dashboard consistency check #9 | PASS | 17 ms |
| API-258 | API - Team AI & Search | GET /api/dashboard consistency check #10 | PASS | 14 ms |
| API-259 | API - Team AI & Search | GET /api/dashboard consistency check #11 | PASS | 16 ms |
| API-260 | API - Team AI & Search | GET /api/dashboard consistency check #12 | PASS | 16 ms |
| API-261 | API - Validation & Security | GET /api/profile without token returns 401 Unauthorized | PASS | 16 ms |
| API-262 | API - Validation & Security | PUT /api/profile without token returns 401 Unauthorized | PASS | 15 ms |
| API-263 | API - Validation & Security | GET /api/preferences without token returns 401 Unauthorized | PASS | 16 ms |
| API-264 | API - Validation & Security | PUT /api/preferences without token returns 401 Unauthorized | PASS | 17 ms |
| API-265 | API - Validation & Security | GET /api/tasks without token returns 401 Unauthorized | PASS | 4 ms |
| API-266 | API - Validation & Security | POST /api/tasks without token returns 401 Unauthorized | PASS | 10 ms |
| API-267 | API - Validation & Security | GET /api/tasks/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-268 | API - Validation & Security | PUT /api/tasks/1 without token returns 401 Unauthorized | PASS | 17 ms |
| API-269 | API - Validation & Security | DELETE /api/tasks/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-270 | API - Validation & Security | GET /api/projects without token returns 401 Unauthorized | PASS | 14 ms |
| API-271 | API - Validation & Security | POST /api/projects without token returns 401 Unauthorized | PASS | 2 ms |
| API-272 | API - Validation & Security | GET /api/projects/1 without token returns 401 Unauthorized | PASS | 2 ms |
| API-273 | API - Validation & Security | PUT /api/projects/1 without token returns 401 Unauthorized | PASS | 13 ms |
| API-274 | API - Validation & Security | DELETE /api/projects/1 without token returns 401 Unauthorized | PASS | 2 ms |
| API-275 | API - Validation & Security | GET /api/goals without token returns 401 Unauthorized | PASS | 13 ms |
| API-276 | API - Validation & Security | POST /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-277 | API - Validation & Security | PUT /api/goals/1 without token returns 401 Unauthorized | PASS | 2 ms |
| API-278 | API - Validation & Security | DELETE /api/goals/1 without token returns 401 Unauthorized | PASS | 13 ms |
| API-279 | API - Validation & Security | GET /api/habits without token returns 401 Unauthorized | PASS | 17 ms |
| API-280 | API - Validation & Security | POST /api/habits without token returns 401 Unauthorized | PASS | 3 ms |
| API-281 | API - Validation & Security | PUT /api/habits/1 without token returns 401 Unauthorized | PASS | 13 ms |
| API-282 | API - Validation & Security | DELETE /api/habits/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-283 | API - Validation & Security | GET /api/reminders without token returns 401 Unauthorized | PASS | 15 ms |
| API-284 | API - Validation & Security | POST /api/reminders without token returns 401 Unauthorized | PASS | 17 ms |
| API-285 | API - Validation & Security | PUT /api/reminders/1 without token returns 401 Unauthorized | PASS | 2 ms |
| API-286 | API - Validation & Security | DELETE /api/reminders/1 without token returns 401 Unauthorized | PASS | 2 ms |
| API-287 | API - Validation & Security | GET /api/team without token returns 401 Unauthorized | PASS | 11 ms |
| API-288 | API - Validation & Security | POST /api/team/invite without token returns 401 Unauthorized | PASS | 17 ms |
| API-289 | API - Validation & Security | GET /api/notifications without token returns 401 Unauthorized | PASS | 15 ms |
| API-290 | API - Validation & Security | POST /api/notifications/clear without token returns 401 Unauthorized | PASS | 16 ms |
| API-291 | API - Validation & Security | GET /api/dashboard without token returns 401 Unauthorized | PASS | 16 ms |
| API-292 | API - Validation & Security | GET /api/search?q=test without token returns 401 Unauthorized | PASS | 15 ms |
| API-293 | API - Validation & Security | POST /api/ai/chat without token returns 401 Unauthorized | PASS | 2 ms |
| API-294 | API - Validation & Security | GET /api/unknown-route returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-295 | API - Validation & Security | GET /api/v2/tasks returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-296 | API - Validation & Security | GET /api/admin/users returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-297 | API - Validation & Security | GET /api/debug/env returns 404 NOT_FOUND JSON | PASS | 16 ms |
| API-298 | API - Validation & Security | GET /api/metrics returns 404 NOT_FOUND JSON | PASS | 15 ms |
| API-299 | API - Validation & Security | GET /api/graphql returns 404 NOT_FOUND JSON | PASS | 15 ms |
| API-300 | API - Validation & Security | Malformed JSON body returns 400 Bad Request without stack trace | PASS | 17 ms |
| API-301 | API - Validation & Security | Oversized payload (>10kb) is rejected with 413 Payload Too Large | PASS | 4 ms |
| API-302 | API - Validation & Security | SQLite parameter safety check #1 with SQL metacharacters in search | PASS | 10 ms |
| API-303 | API - Validation & Security | SQLite parameter safety check #2 with SQL metacharacters in search | PASS | 18 ms |
| API-304 | API - Validation & Security | SQLite parameter safety check #3 with SQL metacharacters in search | PASS | 14 ms |
| API-305 | API - Validation & Security | SQLite parameter safety check #4 with SQL metacharacters in search | PASS | 16 ms |

</details>

📊 **Excel Report Artifact:** `voiceai-test-report.xlsx` — [View Workflow Run & Artifacts](Local Run)

_Job summary generated at run-time (2026-12-14T17:10:54.343Z)_
# VoiceAI Test Execution Dashboard

## 📈 Overall Metrics
| Test Suite | Total | Passed | Failed | Success Rate | Status |
| --- | --- | --- | --- | --- | --- |
| Selenium E2E | 330 | 227 | 103 | 68.8% | 🔴 FAILED |
| API Integration | 305 | 305 | 0 | 100.0% | 🟢 PASSED |
| Load & Performance | 100 | 100 | 0 | 100% | 🟢 PASSED |
| Vulnerability Testing | 10 | 6 | 0 (4 warn) | 100.0% | 🟢 PASSED |

## ⚡ Load & Performance Testing
| Performance Metric | Value |
| --- | --- |
| Target Endpoint | http://localhost:4000/api/health |
| Total Requests | 100 |
| Successful Requests | 100 (100% success) |
| Error Rate | 0% |
| Throughput (Req/Sec) | 684.93 req/s |
| Average Latency | 9.4 ms |
| Min / Max Latency | 3 ms / 78 ms |
| P50 / P90 / P99 Latency | 6 ms / 20 ms / 33 ms |
| Status | 🟢 PASSED |

## 🛡️ Vulnerability Findings by Severity
| Severity | Count |
| --- | --- |
| Critical | 0 |
| High | 0 |
| Medium | 0 |
| Low | 4 |
| Info | 6 |

<details><summary>🔍 View All 330 Selenium E2E Test Cases (🔴 FAILED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| TC-001 | Splash & Onboarding | Splash page loads with HTTP document readyState complete | PASS | 1149 ms |
| TC-002 | Splash & Onboarding | Splash page renders VoiceAI branding text | PASS | 165 ms |
| TC-003 | Splash & Onboarding | Document title is non-empty on splash screen | PASS | 12 ms |
| TC-004 | Splash & Onboarding | Onboarding 1 renders heading and Next/Get Started action | PASS | 152 ms |
| TC-005 | Splash & Onboarding | Onboarding 2 renders distinct content | PASS | 128 ms |
| TC-006 | Splash & Onboarding | Onboarding 3 renders distinct content | PASS | 125 ms |
| TC-007 | Splash & Onboarding | Onboarding 1 Next button advances to Onboarding 2 | PASS | 203 ms |
| TC-008 | Splash & Onboarding | Onboarding 2 Next button advances to Onboarding 3 | PASS | 190 ms |
| TC-009 | Splash & Onboarding | Onboarding 3 primary CTA navigates to /login or /register | PASS | 392 ms |
| TC-010 | Splash & Onboarding | Onboarding 1 Skip button navigates directly to /login | PASS | 206 ms |
| TC-011 | Splash & Onboarding | Route / renders with zero console errors | PASS | 109 ms |
| TC-012 | Splash & Onboarding | Route / has no horizontal overflow at 1440px | PASS | 128 ms |
| TC-013 | Splash & Onboarding | Route / has no horizontal overflow at 390px mobile | PASS | 495 ms |
| TC-014 | Splash & Onboarding | Route /onboarding-1 renders with zero console errors | PASS | 125 ms |
| TC-015 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 1440px | PASS | 187 ms |
| TC-016 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 390px mobile | PASS | 492 ms |
| TC-017 | Splash & Onboarding | Route /onboarding-2 renders with zero console errors | PASS | 149 ms |
| TC-018 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 1440px | PASS | 140 ms |
| TC-019 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 390px mobile | PASS | 494 ms |
| TC-020 | Splash & Onboarding | Route /onboarding-3 renders with zero console errors | PASS | 157 ms |
| TC-021 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 1440px | PASS | 171 ms |
| TC-022 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 390px mobile | PASS | 492 ms |
| TC-023 | Splash & Onboarding | Unknown route redirects to splash / | PASS | 282 ms |
| TC-024 | Splash & Onboarding | Splash auto-redirect or CTA moves user off / | PASS | 318 ms |
| TC-025 | Auth & Login | Login page renders Welcome back heading | PASS | 152 ms |
| TC-026 | Auth & Login | Login page renders Email input with placeholder you@example.com | PASS | 33 ms |
| TC-027 | Auth & Login | Login page renders Password input masked by default | PASS | 21 ms |
| TC-028 | Auth & Login | Password visibility toggle switches type to text and back | PASS | 122 ms |
| TC-029 | Auth & Login | Login rejects empty email and empty password | PASS | 287 ms |
| TC-030 | Auth & Login | Login rejects email-only submission without password | PASS | 546 ms |
| TC-031 | Auth & Login | Login rejects password-only submission without email | PASS | 441 ms |
| TC-032 | Auth & Login | Login rejects whitespace-only email | PASS | 566 ms |
| TC-033 | Auth & Login | Login rejects invalid/unknown credentials (nonexistent1@example.com) | PASS | 535 ms |
| TC-034 | Auth & Login | Login rejects invalid/unknown credentials (unknown.user@test.org) | PASS | 543 ms |
| TC-035 | Auth & Login | Login rejects invalid/unknown credentials (no-such-account@domain.com) | PASS | 612 ms |
| TC-036 | Auth & Login | Login rejects invalid/unknown credentials (invalidformat) | PASS | 573 ms |
| TC-037 | Auth & Login | Login rejects invalid/unknown credentials (test@) | PASS | 545 ms |
| TC-038 | Auth & Login | Login rejects invalid/unknown credentials (@example.com) | PASS | 487 ms |
| TC-039 | Auth & Login | Login rejects invalid/unknown credentials (sql" OR 1=1--@evil.com) | PASS | 820 ms |
| TC-040 | Auth & Login | Login rejects invalid/unknown credentials (xss<script>@evil.com) | PASS | 552 ms |
| TC-041 | Auth & Login | Pressing Enter in password input triggers login submission | PASS | 448 ms |
| TC-042 | Auth & Login | Forgot Password link navigates to /forgot-password | PASS | 243 ms |
| TC-043 | Auth & Login | Forgot Password page renders reset UI cleanly | PASS | 108 ms |
| TC-044 | Auth & Login | Sign Up link on login navigates to /register | PASS | 255 ms |
| TC-045 | Auth & Login | Register page renders Create Account heading | PASS | 158 ms |
| TC-046 | Auth & Login | Register rejects empty First and Last Name | PASS | 237 ms |
| TC-047 | Auth & Login | Register rejects missing Last Name | PASS | 364 ms |
| TC-048 | Auth & Login | Register rejects malformed email "plainaddress" | PASS | 665 ms |
| TC-049 | Auth & Login | Register rejects malformed email "a@b" | PASS | 648 ms |
| TC-050 | Auth & Login | Register rejects malformed email "a@b." | PASS | 606 ms |
| TC-051 | Auth & Login | Register rejects malformed email "@domain.com" | PASS | 584 ms |
| TC-052 | Auth & Login | Register rejects malformed email "user name@example.com" | PASS | 519 ms |
| TC-053 | Auth & Login | Register rejects malformed email "user@domain" | PASS | 586 ms |
| TC-054 | Auth & Login | Register rejects short password (1 chars < 8) | PASS | 657 ms |
| TC-055 | Auth & Login | Register rejects short password (3 chars < 8) | PASS | 661 ms |
| TC-056 | Auth & Login | Register rejects short password (6 chars < 8) | PASS | 704 ms |
| TC-057 | Auth & Login | Register rejects short password (7 chars < 8) | PASS | 803 ms |
| TC-058 | Auth & Login | Register rejects mismatched Confirm Password | PASS | 1670 ms |
| TC-059 | Auth & Login | Register Sign In link returns to /login | PASS | 338 ms |
| TC-060 | Auth & Login | Direct visit to /otp-verify without email state redirects to /register | PASS | 173 ms |
| TC-061 | Auth & Login | Valid registration submits to backend and routes to /otp-verify with 6-digit demo code | PASS | 920 ms |
| TC-062 | Auth & Login | OTP Verify rejects incomplete (< 6 digits) code | PASS | 217 ms |
| TC-063 | Auth & Login | OTP Verify rejects wrong 6-digit code | PASS | 2386 ms |
| TC-064 | Auth & Login | OTP Resend generates a new verification code | PASS | 592 ms |
| TC-065 | Auth & Login | Valid OTP verifies account and redirects to /profile-setup | FAIL | 7566 ms |
| TC-066 | Auth & Login | Duplicate email registration is rejected by backend | FAIL | 8636 ms |
| TC-067 | Auth & Login | Verified user can sign in with valid email and password | FAIL | 6053 ms |
| TC-068 | Auth & Login | Authenticated user visiting /login redirects to /home | FAIL | 5407 ms |
| TC-069 | Auth & Login | Authenticated user visiting /register redirects to /home | FAIL | 5278 ms |
| TC-070 | Auth & Login | Verified user wrong password is rejected | PASS | 2042 ms |
| TC-071 | Auth & Login | Login email input retains typed value before submit | PASS | 778 ms |
| TC-072 | Auth & Login | Login email trims or accepts uppercase email during sign in | FAIL | 6605 ms |
| TC-073 | Auth & Login | Auth token persists across page reload on /home | FAIL | 455 ms |
| TC-074 | Auth & Login | Auth token stored in localStorage after sign in | FAIL | 20 ms |
| TC-075 | Auth & Login | Sign Out from Settings clears session and redirects to /login | FAIL | 5493 ms |
| TC-076 | Auth & Login | After Sign Out, navigating back to /home redirects to /login | PASS | 664 ms |
| TC-077 | Auth & Login | Register password input masks characters with type="password" | PASS | 837 ms |
| TC-078 | Auth & Login | Register confirm password input masks characters with type="password" | PASS | 169 ms |
| TC-079 | Auth & Login | Register displays Terms of Service and Privacy Policy notice | PASS | 155 ms |
| TC-080 | Auth & Login | Login split layout displays brand headline on desktop | PASS | 351 ms |
| TC-081 | Auth & Login | Register split layout displays brand headline on desktop | PASS | 249 ms |
| TC-082 | Auth & Login | Sign In button is enabled initially on /login | PASS | 347 ms |
| TC-083 | Auth & Login | Create Account button is enabled initially on /register | PASS | 316 ms |
| TC-084 | Auth & Login | Login clears previous error message on next valid attempt | FAIL | 7212 ms |
| TC-085 | Auth & Login | Re-signing out cleanly returns to /login | FAIL | 5390 ms |
| TC-086 | Auth & Login | Login rejects malformed or unknown identifier "a@b.c" | PASS | 3148 ms |
| TC-087 | Auth & Login | Login rejects malformed or unknown identifier "no-at-symbol.com" | PASS | 1877 ms |
| TC-088 | Auth & Login | Login rejects malformed or unknown identifier "missing-tld@domain" | PASS | 3134 ms |
| TC-089 | Auth & Login | Login rejects malformed or unknown identifier "double..dot@example.com" | PASS | 2650 ms |
| TC-090 | Auth & Login | Login rejects malformed or unknown identifier "spaces in@example.com" | PASS | 1692 ms |
| TC-091 | Auth & Login | Login rejects malformed or unknown identifier "trailingdot@example.com." | PASS | 1976 ms |
| TC-092 | Auth & Login | Login rejects malformed or unknown identifier "leadingdot.@example.com" | PASS | 2146 ms |
| TC-093 | Auth & Login | Login rejects malformed or unknown identifier "bad!#char@domain" | PASS | 2782 ms |
| TC-094 | Auth & Login | Login rejects malformed or unknown identifier "12345" | PASS | 1616 ms |
| TC-095 | Auth & Login | Login rejects malformed or unknown identifier "onlynumbers999" | PASS | 2051 ms |
| TC-096 | Auth Guards | Unauthenticated access to /profile-setup redirects to /login | PASS | 309 ms |
| TC-097 | Auth Guards | Unauthenticated access to /permissions redirects to /login | PASS | 354 ms |
| TC-098 | Auth Guards | Unauthenticated access to /home redirects to /login | PASS | 409 ms |
| TC-099 | Auth Guards | Unauthenticated access to /voice redirects to /login | PASS | 411 ms |
| TC-100 | Auth Guards | Unauthenticated access to /tasks redirects to /login | PASS | 434 ms |
| TC-101 | Auth Guards | Unauthenticated access to /create-task redirects to /login | PASS | 379 ms |
| TC-102 | Auth Guards | Unauthenticated access to /task-detail redirects to /login | PASS | 279 ms |
| TC-103 | Auth Guards | Unauthenticated access to /edit-task redirects to /login | PASS | 261 ms |
| TC-104 | Auth Guards | Unauthenticated access to /calendar redirects to /login | PASS | 348 ms |
| TC-105 | Auth Guards | Unauthenticated access to /notifications redirects to /login | PASS | 395 ms |
| TC-106 | Auth Guards | Unauthenticated access to /search redirects to /login | PASS | 384 ms |
| TC-107 | Auth Guards | Unauthenticated access to /ai-insights redirects to /login | PASS | 347 ms |
| TC-108 | Auth Guards | Unauthenticated access to /focus-mode redirects to /login | PASS | 347 ms |
| TC-109 | Auth Guards | Unauthenticated access to /team redirects to /login | PASS | 410 ms |
| TC-110 | Auth Guards | Unauthenticated access to /invite-team redirects to /login | PASS | 283 ms |
| TC-111 | Auth Guards | Unauthenticated access to /team-member redirects to /login | PASS | 304 ms |
| TC-112 | Auth Guards | Unauthenticated access to /projects redirects to /login | PASS | 358 ms |
| TC-113 | Auth Guards | Unauthenticated access to /project-detail redirects to /login | PASS | 326 ms |
| TC-114 | Auth Guards | Unauthenticated access to /create-project redirects to /login | PASS | 345 ms |
| TC-115 | Auth Guards | Unauthenticated access to /analytics redirects to /login | PASS | 342 ms |
| TC-116 | Auth Guards | Unauthenticated access to /productivity-report redirects to /login | PASS | 351 ms |
| TC-117 | Auth Guards | Unauthenticated access to /goals redirects to /login | PASS | 297 ms |
| TC-118 | Auth Guards | Unauthenticated access to /create-goal redirects to /login | PASS | 245 ms |
| TC-119 | Auth Guards | Unauthenticated access to /habits redirects to /login | PASS | 283 ms |
| TC-120 | Auth Guards | Unauthenticated access to /reminders redirects to /login | PASS | 237 ms |
| TC-121 | Auth Guards | Unauthenticated access to /create-reminder redirects to /login | PASS | 237 ms |
| TC-122 | Auth Guards | Unauthenticated access to /voice-commands redirects to /login | PASS | 257 ms |
| TC-123 | Auth Guards | Unauthenticated access to /ai-chat redirects to /login | PASS | 266 ms |
| TC-124 | Auth Guards | Unauthenticated access to /settings redirects to /login | PASS | 297 ms |
| TC-125 | Auth Guards | Unauthenticated access to /profile redirects to /login | PASS | 268 ms |
| TC-126 | Auth Guards | Unauthenticated access to /edit-profile redirects to /login | PASS | 269 ms |
| TC-127 | Auth Guards | Unauthenticated access to /appearance redirects to /login | PASS | 306 ms |
| TC-128 | Auth Guards | Unauthenticated access to /notification-settings redirects to /login | PASS | 287 ms |
| TC-129 | Auth Guards | Unauthenticated access to /privacy redirects to /login | PASS | 277 ms |
| TC-130 | Auth Guards | Unauthenticated access to /security redirects to /login | PASS | 282 ms |
| TC-131 | Auth Guards | Unauthenticated access to /integrations redirects to /login | PASS | 289 ms |
| TC-132 | Auth Guards | Unauthenticated access to /premium redirects to /login | PASS | 310 ms |
| TC-133 | Auth Guards | Unauthenticated access to /task-complete redirects to /login | PASS | 287 ms |
| TC-134 | Auth Guards | Public route /help is accessible without authentication | PASS | 350 ms |
| TC-135 | Auth Guards | Public route /faq is accessible without authentication | PASS | 291 ms |
| TC-136 | Auth Guards | Public route /about is accessible without authentication | PASS | 332 ms |
| TC-137 | Auth Guards | Public route /offline is accessible without authentication | PASS | 403 ms |
| TC-138 | Auth Guards | Public route /forgot-password is accessible without authentication | PASS | 272 ms |
| TC-139 | Auth Guards | Public route /register is accessible without authentication | PASS | 302 ms |
| TC-140 | Navigation & Layout | Desktop shell renders Sidebar navigation on /home | PASS | 341 ms |
| TC-141 | Navigation & Layout | Desktop shell renders HeaderBar on /home | PASS | 61 ms |
| TC-142 | Navigation & Layout | Authenticated route /home renders "Total Tasks" | PASS | 275 ms |
| TC-143 | Navigation & Layout | Route /home has zero horizontal overflow at 1440x900 | PASS | 290 ms |
| TC-144 | Navigation & Layout | Authenticated route /tasks renders "My Tasks" | PASS | 297 ms |
| TC-145 | Navigation & Layout | Route /tasks has zero horizontal overflow at 1440x900 | PASS | 262 ms |
| TC-146 | Navigation & Layout | Authenticated route /voice renders "Voice" | PASS | 373 ms |
| TC-147 | Navigation & Layout | Route /voice has zero horizontal overflow at 1440x900 | PASS | 325 ms |
| TC-148 | Navigation & Layout | Authenticated route /calendar renders "Calendar" | PASS | 309 ms |
| TC-149 | Navigation & Layout | Route /calendar has zero horizontal overflow at 1440x900 | PASS | 267 ms |
| TC-150 | Navigation & Layout | Authenticated route /projects renders "Projects" | PASS | 331 ms |
| TC-151 | Navigation & Layout | Route /projects has zero horizontal overflow at 1440x900 | PASS | 245 ms |
| TC-152 | Navigation & Layout | Authenticated route /goals renders "Goals" | PASS | 320 ms |
| TC-153 | Navigation & Layout | Route /goals has zero horizontal overflow at 1440x900 | PASS | 269 ms |
| TC-154 | Navigation & Layout | Authenticated route /habits renders "Habits" | PASS | 337 ms |
| TC-155 | Navigation & Layout | Route /habits has zero horizontal overflow at 1440x900 | PASS | 283 ms |
| TC-156 | Navigation & Layout | Authenticated route /reminders renders "Reminders" | PASS | 300 ms |
| TC-157 | Navigation & Layout | Route /reminders has zero horizontal overflow at 1440x900 | PASS | 246 ms |
| TC-158 | Navigation & Layout | Authenticated route /focus-mode renders "Focus" | PASS | 312 ms |
| TC-159 | Navigation & Layout | Route /focus-mode has zero horizontal overflow at 1440x900 | PASS | 263 ms |
| TC-160 | Navigation & Layout | Authenticated route /analytics renders "Analytics" | PASS | 331 ms |
| TC-161 | Navigation & Layout | Route /analytics has zero horizontal overflow at 1440x900 | PASS | 286 ms |
| TC-162 | Navigation & Layout | Authenticated route /productivity-report renders "Productivity" | PASS | 332 ms |
| TC-163 | Navigation & Layout | Route /productivity-report has zero horizontal overflow at 1440x900 | PASS | 275 ms |
| TC-164 | Navigation & Layout | Authenticated route /ai-insights renders "Insights" | PASS | 330 ms |
| TC-165 | Navigation & Layout | Route /ai-insights has zero horizontal overflow at 1440x900 | PASS | 278 ms |
| TC-166 | Navigation & Layout | Authenticated route /ai-chat renders "AI" | PASS | 280 ms |
| TC-167 | Navigation & Layout | Route /ai-chat has zero horizontal overflow at 1440x900 | PASS | 491 ms |
| TC-168 | Navigation & Layout | Authenticated route /team renders "Team" | PASS | 299 ms |
| TC-169 | Navigation & Layout | Route /team has zero horizontal overflow at 1440x900 | PASS | 266 ms |
| TC-170 | Navigation & Layout | Authenticated route /settings renders "Settings" | PASS | 329 ms |
| TC-171 | Navigation & Layout | Route /settings has zero horizontal overflow at 1440x900 | PASS | 275 ms |
| TC-172 | Navigation & Layout | Mobile viewport (390x844) renders /home without horizontal overflow | PASS | 757 ms |
| TC-173 | Navigation & Layout | Tablet viewport (768x1024) renders /home without horizontal overflow | PASS | 307 ms |
| TC-174 | Navigation & Layout | Mobile viewport (390x844) renders /tasks without horizontal overflow | PASS | 666 ms |
| TC-175 | Navigation & Layout | Tablet viewport (768x1024) renders /settings without horizontal overflow | PASS | 339 ms |
| TC-176 | Tasks CRUD | Create Task screen renders Task Title, Date, Time, Priority, Category | PASS | 488 ms |
| TC-177 | Tasks CRUD | Create Task rejects empty Task Title | PASS | 580 ms |
| TC-178 | Tasks CRUD | Create Task rejects Time without Date | PASS | 1140 ms |
| TC-179 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=High | PASS | 1645 ms |
| TC-180 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Medium | PASS | 1596 ms |
| TC-181 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Low | PASS | 1548 ms |
| TC-182 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=High | PASS | 1630 ms |
| TC-183 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Medium | PASS | 1678 ms |
| TC-184 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Low | PASS | 1570 ms |
| TC-185 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=High | PASS | 1767 ms |
| TC-186 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Medium | PASS | 1451 ms |
| TC-187 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Low | PASS | 966 ms |
| TC-188 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=High | PASS | 963 ms |
| TC-189 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Medium | PASS | 901 ms |
| TC-190 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Low | PASS | 1195 ms |
| TC-191 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=High | PASS | 1253 ms |
| TC-192 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Medium | PASS | 1645 ms |
| TC-193 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Low | PASS | 1671 ms |
| TC-194 | Tasks CRUD | Create Task with explicit Date and Time stores timestamp and renders on Tasks | PASS | 1300 ms |
| TC-195 | Tasks CRUD | Create Task voice mic toggle shows listening banner | FAIL | 5686 ms |
| TC-196 | Tasks CRUD | Created task "Sel Work High 0809" appears in /tasks list | PASS | 323 ms |
| TC-197 | Tasks CRUD | Created task "Sel Work Medium 2454" appears in /tasks list | PASS | 253 ms |
| TC-198 | Tasks CRUD | Created task "Sel Work Low 4050" appears in /tasks list | PASS | 263 ms |
| TC-199 | Tasks CRUD | Created task "Sel Personal High 5599" appears in /tasks list | PASS | 264 ms |
| TC-200 | Tasks CRUD | Created task "Sel Personal Medium 7229" appears in /tasks list | PASS | 243 ms |
| TC-201 | Tasks CRUD | Created task "Sel Personal Low 8907" appears in /tasks list | PASS | 237 ms |
| TC-202 | Tasks CRUD | Created task "Sel Meeting High 0477" appears in /tasks list | PASS | 233 ms |
| TC-203 | Tasks CRUD | Created task "Sel Meeting Medium 2244" appears in /tasks list | PASS | 259 ms |
| TC-204 | Tasks CRUD | Created task "Sel Meeting Low 3695" appears in /tasks list | PASS | 281 ms |
| TC-205 | Tasks CRUD | Created task "Sel Health High 4661" appears in /tasks list | PASS | 244 ms |
| TC-206 | Tasks CRUD | Task Dashboard filter tab "all" switches active filter | PASS | 636 ms |
| TC-207 | Tasks CRUD | Task Dashboard filter tab "today" switches active filter | PASS | 525 ms |
| TC-208 | Tasks CRUD | Task Dashboard filter tab "upcoming" switches active filter | PASS | 528 ms |
| TC-209 | Tasks CRUD | Task Dashboard filter tab "overdue" switches active filter | PASS | 526 ms |
| TC-210 | Tasks CRUD | Task Dashboard filter tab "done" switches active filter | PASS | 511 ms |
| TC-211 | Tasks CRUD | Task Dashboard search box filters tasks by title | PASS | 757 ms |
| TC-212 | Tasks CRUD | Task Dashboard search box hides non-matching tasks | PASS | 882 ms |
| TC-213 | Tasks CRUD | Add Task button on /tasks navigates to /create-task | PASS | 687 ms |
| TC-214 | Tasks CRUD | Clicking a task opens /task-detail | PASS | 567 ms |
| TC-215 | Tasks CRUD | Edit Task updates task title and persists | FAIL | 6835 ms |
| TC-216 | Tasks CRUD | Task persistence check #1 after page reload on /tasks | PASS | 402 ms |
| TC-217 | Tasks CRUD | Task persistence check #2 after page reload on /tasks | PASS | 249 ms |
| TC-218 | Tasks CRUD | Task persistence check #3 after page reload on /tasks | PASS | 237 ms |
| TC-219 | Tasks CRUD | Task persistence check #4 after page reload on /tasks | PASS | 237 ms |
| TC-220 | Tasks CRUD | Task persistence check #5 after page reload on /tasks | PASS | 233 ms |
| TC-221 | Tasks CRUD | Task persistence check #6 after page reload on /tasks | PASS | 229 ms |
| TC-222 | Tasks CRUD | Task persistence check #7 after page reload on /tasks | PASS | 243 ms |
| TC-223 | Tasks CRUD | Task persistence check #8 after page reload on /tasks | PASS | 236 ms |
| TC-224 | Tasks CRUD | Task persistence check #9 after page reload on /tasks | PASS | 276 ms |
| TC-225 | Tasks CRUD | Task persistence check #10 after page reload on /tasks | PASS | 324 ms |
| TC-226 | Tasks CRUD | Task persistence check #11 after page reload on /tasks | PASS | 274 ms |
| TC-227 | Tasks CRUD | Task persistence check #12 after page reload on /tasks | PASS | 281 ms |
| TC-228 | Tasks CRUD | Task persistence check #13 after page reload on /tasks | PASS | 320 ms |
| TC-229 | Tasks CRUD | Task persistence check #14 after page reload on /tasks | PASS | 281 ms |
| TC-230 | Workspace Modules | Projects List renders heading and + New Project button | PASS | 313 ms |
| TC-231 | Workspace Modules | New Project button navigates to /create-project | PASS | 443 ms |
| TC-232 | Workspace Modules | Create Project #1 and verify it appears in Projects List | FAIL | 6531 ms |
| TC-233 | Workspace Modules | Create Project #2 and verify it appears in Projects List | FAIL | 6569 ms |
| TC-234 | Workspace Modules | Create Project #3 and verify it appears in Projects List | FAIL | 6730 ms |
| TC-235 | Workspace Modules | Create Project #4 and verify it appears in Projects List | FAIL | 6167 ms |
| TC-236 | Workspace Modules | Create Project #5 and verify it appears in Projects List | FAIL | 6580 ms |
| TC-237 | Workspace Modules | Clicking a project card opens /project-detail | FAIL | 252 ms |
| TC-238 | Workspace Modules | Goals Screen renders Active Goals summary cards | PASS | 245 ms |
| TC-239 | Workspace Modules | Add Goal button navigates to /create-goal | PASS | 333 ms |
| TC-240 | Workspace Modules | Create Goal #1 and verify it appears on /goals | FAIL | 810 ms |
| TC-241 | Workspace Modules | Create Goal #2 and verify it appears on /goals | FAIL | 708 ms |
| TC-242 | Workspace Modules | Create Goal #3 and verify it appears on /goals | FAIL | 699 ms |
| TC-243 | Workspace Modules | Create Goal #4 and verify it appears on /goals | FAIL | 682 ms |
| TC-244 | Workspace Modules | Create Goal #5 and verify it appears on /goals | FAIL | 661 ms |
| TC-245 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 1) | PASS | 280 ms |
| TC-246 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 2) | PASS | 235 ms |
| TC-247 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 3) | PASS | 235 ms |
| TC-248 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 4) | PASS | 220 ms |
| TC-249 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 5) | PASS | 233 ms |
| TC-250 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 6) | PASS | 232 ms |
| TC-251 | Workspace Modules | Reminders Screen renders heading and + Add button | PASS | 259 ms |
| TC-252 | Workspace Modules | Add Reminder button navigates to /create-reminder | FAIL | 5588 ms |
| TC-253 | Workspace Modules | Create Reminder #1 and verify it persists on /reminders | FAIL | 6600 ms |
| TC-254 | Workspace Modules | Create Reminder #2 and verify it persists on /reminders | FAIL | 6651 ms |
| TC-255 | Workspace Modules | Create Reminder #3 and verify it persists on /reminders | FAIL | 6447 ms |
| TC-256 | Workspace Modules | Create Reminder #4 and verify it persists on /reminders | FAIL | 6452 ms |
| TC-257 | Workspace Modules | Create Reminder #5 and verify it persists on /reminders | FAIL | 4892 ms |
| TC-258 | Workspace Modules | Create Reminder #6 and verify it persists on /reminders | FAIL | 1732 ms |
| TC-259 | Workspace Modules | Calendar view renders schedule grid and controls (check 1) | FAIL | 2 ms |
| TC-260 | Workspace Modules | Calendar view renders schedule grid and controls (check 2) | FAIL | 2 ms |
| TC-261 | Workspace Modules | Calendar view renders schedule grid and controls (check 3) | FAIL | 2 ms |
| TC-262 | Workspace Modules | Calendar view renders schedule grid and controls (check 4) | FAIL | 2 ms |
| TC-263 | Workspace Modules | Calendar view renders schedule grid and controls (check 5) | FAIL | 2 ms |
| TC-264 | Workspace Modules | Calendar view renders schedule grid and controls (check 6) | FAIL | 2 ms |
| TC-265 | Workspace Modules | Calendar view renders schedule grid and controls (check 7) | FAIL | 2 ms |
| TC-266 | Workspace Modules | Calendar view renders schedule grid and controls (check 8) | FAIL | 2 ms |
| TC-267 | Workspace Modules | Calendar view renders schedule grid and controls (check 9) | FAIL | 3 ms |
| TC-268 | Workspace Modules | Calendar view renders schedule grid and controls (check 10) | FAIL | 2 ms |
| TC-269 | Workspace Modules | Calendar view renders schedule grid and controls (check 11) | FAIL | 3 ms |
| TC-270 | Workspace Modules | Calendar view renders schedule grid and controls (check 12) | FAIL | 3 ms |
| TC-271 | AI & Analytics | AI Chat sends prompt "Show my open tasks" and receives response | FAIL | 3 ms |
| TC-272 | AI & Analytics | AI Chat sends prompt "What are my high priority items?" and receives response | FAIL | 2 ms |
| TC-273 | AI & Analytics | AI Chat sends prompt "Summarize my projects" and receives response | FAIL | 3 ms |
| TC-274 | AI & Analytics | AI Chat sends prompt "Plan my schedule for today" and receives response | FAIL | 2 ms |
| TC-275 | AI & Analytics | AI Chat sends prompt "List my goals" and receives response | FAIL | 2 ms |
| TC-276 | AI & Analytics | AI Chat sends prompt "Give me a productivity tip" and receives response | FAIL | 2 ms |
| TC-277 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 1) | FAIL | 2 ms |
| TC-278 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 2) | FAIL | 2 ms |
| TC-279 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 3) | FAIL | 2 ms |
| TC-280 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 1) | FAIL | 1 ms |
| TC-281 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 2) | FAIL | 1 ms |
| TC-282 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 3) | FAIL | 1 ms |
| TC-283 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 1) | FAIL | 2 ms |
| TC-284 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 2) | FAIL | 1 ms |
| TC-285 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 3) | FAIL | 2 ms |
| TC-286 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 1) | FAIL | 4 ms |
| TC-287 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 2) | FAIL | 2 ms |
| TC-288 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 3) | FAIL | 3 ms |
| TC-289 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 1) | FAIL | 1 ms |
| TC-290 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 2) | FAIL | 3 ms |
| TC-291 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 3) | FAIL | 2 ms |
| TC-292 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 1) | FAIL | 2 ms |
| TC-293 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 2) | FAIL | 2 ms |
| TC-294 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 3) | FAIL | 2 ms |
| TC-295 | Settings & Team | Settings/Support route /settings renders "Settings" | FAIL | 2 ms |
| TC-296 | Settings & Team | Settings/Support route /settings has non-empty interactive controls | FAIL | 2 ms |
| TC-297 | Settings & Team | Settings/Support route /profile renders "Profile" | FAIL | 1 ms |
| TC-298 | Settings & Team | Settings/Support route /profile has non-empty interactive controls | FAIL | 2 ms |
| TC-299 | Settings & Team | Settings/Support route /edit-profile renders "Edit Profile" | FAIL | 2 ms |
| TC-300 | Settings & Team | Settings/Support route /edit-profile has non-empty interactive controls | FAIL | 2 ms |
| TC-301 | Settings & Team | Settings/Support route /appearance renders "Appearance" | FAIL | 2 ms |
| TC-302 | Settings & Team | Settings/Support route /appearance has non-empty interactive controls | FAIL | 3 ms |
| TC-303 | Settings & Team | Settings/Support route /notification-settings renders "Notifications" | FAIL | 3 ms |
| TC-304 | Settings & Team | Settings/Support route /notification-settings has non-empty interactive controls | FAIL | 5 ms |
| TC-305 | Settings & Team | Settings/Support route /privacy renders "Privacy" | FAIL | 2 ms |
| TC-306 | Settings & Team | Settings/Support route /privacy has non-empty interactive controls | FAIL | 7 ms |
| TC-307 | Settings & Team | Settings/Support route /security renders "Security" | FAIL | 4 ms |
| TC-308 | Settings & Team | Settings/Support route /security has non-empty interactive controls | FAIL | 2 ms |
| TC-309 | Settings & Team | Settings/Support route /integrations renders "Integrations" | FAIL | 2 ms |
| TC-310 | Settings & Team | Settings/Support route /integrations has non-empty interactive controls | FAIL | 2 ms |
| TC-311 | Settings & Team | Settings/Support route /premium renders "Premium" | FAIL | 2 ms |
| TC-312 | Settings & Team | Settings/Support route /premium has non-empty interactive controls | FAIL | 4 ms |
| TC-313 | Settings & Team | Settings/Support route /help renders "Help" | FAIL | 2 ms |
| TC-314 | Settings & Team | Settings/Support route /help has non-empty interactive controls | FAIL | 2 ms |
| TC-315 | Settings & Team | Settings/Support route /faq renders "FAQ" | FAIL | 1 ms |
| TC-316 | Settings & Team | Settings/Support route /faq has non-empty interactive controls | FAIL | 2 ms |
| TC-317 | Settings & Team | Settings/Support route /about renders "About" | FAIL | 2 ms |
| TC-318 | Settings & Team | Settings/Support route /about has non-empty interactive controls | FAIL | 2 ms |
| TC-319 | Settings & Team | Settings/Support route /offline renders "Offline" | FAIL | 2 ms |
| TC-320 | Settings & Team | Settings/Support route /offline has non-empty interactive controls | FAIL | 2 ms |
| TC-321 | Settings & Team | Team screen renders team list and Invite action | FAIL | 2 ms |
| TC-322 | Settings & Team | Invite Team page loads form cleanly | FAIL | 3 ms |
| TC-323 | Settings & Team | Team Member Detail route renders cleanly | FAIL | 3 ms |
| TC-324 | Settings & Team | Notifications screen renders notifications list | FAIL | 2 ms |
| TC-325 | Settings & Team | Search screen renders search bar and matches created tasks | FAIL | 2 ms |
| TC-326 | Settings & Team | Home Dashboard KPI summary card check #1 | FAIL | 2 ms |
| TC-327 | Settings & Team | Home Dashboard KPI summary card check #2 | FAIL | 2 ms |
| TC-328 | Settings & Team | Home Dashboard KPI summary card check #3 | FAIL | 2 ms |
| TC-329 | Settings & Team | Home Dashboard KPI summary card check #4 | FAIL | 1 ms |
| TC-330 | Settings & Team | Home Dashboard KPI summary card check #5 | FAIL | 3 ms |

</details>

<details><summary>🔍 View All 305 API Integration Test Cases (🟢 PASSED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| API-001 | API - Health & Auth | GET /api/health returns 200 and { ok: true } | PASS | 91 ms |
| API-002 | API - Health & Auth | GET /api/health returns application/json content-type | PASS | 4 ms |
| API-003 | API - Health & Auth | POST /api/health without auth is rejected (401/404) | PASS | 9 ms |
| API-004 | API - Health & Auth | POST /api/auth/register rejects missing all fields | PASS | 7 ms |
| API-005 | API - Health & Auth | POST /api/auth/register rejects missing firstName | PASS | 9 ms |
| API-006 | API - Health & Auth | POST /api/auth/register rejects missing lastName | PASS | 15 ms |
| API-007 | API - Health & Auth | POST /api/auth/register rejects missing email | PASS | 15 ms |
| API-008 | API - Health & Auth | POST /api/auth/register rejects missing password | PASS | 17 ms |
| API-009 | API - Health & Auth | POST /api/auth/register rejects blank firstName | PASS | 16 ms |
| API-010 | API - Health & Auth | POST /api/auth/register rejects blank lastName | PASS | 17 ms |
| API-011 | API - Health & Auth | POST /api/auth/register rejects invalid email no-@ | PASS | 14 ms |
| API-012 | API - Health & Auth | POST /api/auth/register rejects invalid email no-tld | PASS | 16 ms |
| API-013 | API - Health & Auth | POST /api/auth/register rejects invalid email spaces | PASS | 3 ms |
| API-014 | API - Health & Auth | POST /api/auth/register rejects short password 1 char | PASS | 12 ms |
| API-015 | API - Health & Auth | POST /api/auth/register rejects short password 7 chars | PASS | 5 ms |
| API-016 | API - Health & Auth | POST /api/auth/register rejects empty password | PASS | 10 ms |
| API-017 | API - Health & Auth | POST /api/auth/register rejects non-string email number | PASS | 15 ms |
| API-018 | API - Health & Auth | POST /api/auth/register rejects non-string password array | PASS | 16 ms |
| API-019 | API - Health & Auth | POST /api/auth/register creates unverified user and returns demoCode | PASS | 82 ms |
| API-020 | API - Health & Auth | POST /api/auth/login before verification returns 403 UNVERIFIED | PASS | 70 ms |
| API-021 | API - Health & Auth | POST /api/auth/resend issues a fresh 6-digit code | PASS | 5 ms |
| API-022 | API - Health & Auth | POST /api/auth/verify rejects missing email | PASS | 17 ms |
| API-023 | API - Health & Auth | POST /api/auth/verify rejects missing code | PASS | 17 ms |
| API-024 | API - Health & Auth | POST /api/auth/verify rejects short 3-digit code | PASS | 3 ms |
| API-025 | API - Health & Auth | POST /api/auth/verify rejects alpha code | PASS | 10 ms |
| API-026 | API - Health & Auth | POST /api/auth/verify rejects wrong 6-digit code | PASS | 16 ms |
| API-027 | API - Health & Auth | POST /api/auth/verify rejects unknown email | PASS | 16 ms |
| API-028 | API - Health & Auth | POST /api/auth/verify activates account and returns bearer token | PASS | 15 ms |
| API-029 | API - Health & Auth | POST /api/auth/register rejects duplicate verified email | PASS | 16 ms |
| API-030 | API - Health & Auth | GET /api/auth/me returns current authenticated user | PASS | 3 ms |
| API-031 | API - Health & Auth | GET /api/auth/me rejects no Authorization header | PASS | 13 ms |
| API-032 | API - Health & Auth | GET /api/auth/me rejects empty Bearer token | PASS | 3 ms |
| API-033 | API - Health & Auth | GET /api/auth/me rejects malformed token | PASS | 13 ms |
| API-034 | API - Health & Auth | GET /api/auth/me rejects random hex token | PASS | 15 ms |
| API-035 | API - Health & Auth | GET /api/auth/me rejects SQL injection token | PASS | 15 ms |
| API-036 | API - Health & Auth | POST /api/auth/login rejects missing body | PASS | 16 ms |
| API-037 | API - Health & Auth | POST /api/auth/login rejects missing password | PASS | 89 ms |
| API-038 | API - Health & Auth | POST /api/auth/login rejects missing email | PASS | 3 ms |
| API-039 | API - Health & Auth | POST /api/auth/login rejects wrong password | PASS | 80 ms |
| API-040 | API - Health & Auth | POST /api/auth/login rejects unknown email | PASS | 14 ms |
| API-041 | API - Health & Auth | POST /api/auth/login rejects case wrong password | PASS | 78 ms |
| API-042 | API - Health & Auth | POST /api/auth/login succeeds with uppercase email and valid password | PASS | 70 ms |
| API-043 | API - Health & Auth | POST /api/auth/logout invalidates active session token | PASS | 7 ms |
| API-044 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #1 | PASS | 16 ms |
| API-045 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #2 | PASS | 16 ms |
| API-046 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #3 | PASS | 15 ms |
| API-047 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #4 | PASS | 14 ms |
| API-048 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #5 | PASS | 17 ms |
| API-049 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #6 | PASS | 16 ms |
| API-050 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #7 | PASS | 16 ms |
| API-051 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #8 | PASS | 14 ms |
| API-052 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #9 | PASS | 16 ms |
| API-053 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #10 | PASS | 16 ms |
| API-054 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #11 | PASS | 15 ms |
| API-055 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #12 | PASS | 16 ms |
| API-056 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #13 | PASS | 17 ms |
| API-057 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #14 | PASS | 15 ms |
| API-058 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #15 | PASS | 14 ms |
| API-059 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #16 | PASS | 16 ms |
| API-060 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #17 | PASS | 2 ms |
| API-061 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #18 | PASS | 11 ms |
| API-062 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #19 | PASS | 16 ms |
| API-063 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #20 | PASS | 16 ms |
| API-064 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #21 | PASS | 4 ms |
| API-065 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #22 | PASS | 13 ms |
| API-066 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #23 | PASS | 15 ms |
| API-067 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #24 | PASS | 15 ms |
| API-068 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #25 | PASS | 16 ms |
| API-069 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #26 | PASS | 2 ms |
| API-070 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #27 | PASS | 13 ms |
| API-071 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #28 | PASS | 15 ms |
| API-072 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #29 | PASS | 16 ms |
| API-073 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #30 | PASS | 2 ms |
| API-074 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #31 | PASS | 15 ms |
| API-075 | API - Tasks & Projects | GET /api/tasks returns 200 and tasks array for UserA | PASS | 18 ms |
| API-076 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=high | PASS | 13 ms |
| API-077 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=med | PASS | 15 ms |
| API-078 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=low | PASS | 17 ms |
| API-079 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=high | PASS | 16 ms |
| API-080 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=med | PASS | 3 ms |
| API-081 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=low | PASS | 3 ms |
| API-082 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=high | PASS | 9 ms |
| API-083 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=med | PASS | 3 ms |
| API-084 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=low | PASS | 13 ms |
| API-085 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=high | PASS | 15 ms |
| API-086 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=med | PASS | 17 ms |
| API-087 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=low | PASS | 16 ms |
| API-088 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=high | PASS | 16 ms |
| API-089 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=med | PASS | 16 ms |
| API-090 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=low | PASS | 3 ms |
| API-091 | API - Tasks & Projects | POST /api/tasks rejects empty body | PASS | 13 ms |
| API-092 | API - Tasks & Projects | POST /api/tasks rejects blank title | PASS | 15 ms |
| API-093 | API - Tasks & Projects | POST /api/tasks rejects invalid dueAt string | PASS | 15 ms |
| API-094 | API - Tasks & Projects | POST /api/tasks rejects invalid dueDate format | PASS | 6 ms |
| API-095 | API - Tasks & Projects | POST /api/tasks rejects dueTime without dueDate | PASS | 10 ms |
| API-096 | API - Tasks & Projects | POST /api/tasks rejects dueDate Feb 30 invalid calendar day | PASS | 16 ms |
| API-097 | API - Tasks & Projects | POST /api/tasks rejects dueTime 25:00 out of range | PASS | 15 ms |
| API-098 | API - Tasks & Projects | POST /api/tasks rejects dueTime 12:99 invalid minute | PASS | 14 ms |
| API-099 | API - Tasks & Projects | POST /api/tasks rejects null title | PASS | 16 ms |
| API-100 | API - Tasks & Projects | POST /api/tasks rejects empty string title | PASS | 16 ms |
| API-101 | API - Tasks & Projects | GET /api/tasks/99 retrieves created task by ID | PASS | 16 ms |
| API-102 | API - Tasks & Projects | GET /api/tasks/100 retrieves created task by ID | PASS | 14 ms |
| API-103 | API - Tasks & Projects | GET /api/tasks/101 retrieves created task by ID | PASS | 16 ms |
| API-104 | API - Tasks & Projects | GET /api/tasks/102 retrieves created task by ID | PASS | 16 ms |
| API-105 | API - Tasks & Projects | GET /api/tasks/103 retrieves created task by ID | PASS | 16 ms |
| API-106 | API - Tasks & Projects | GET /api/tasks/104 retrieves created task by ID | PASS | 14 ms |
| API-107 | API - Tasks & Projects | GET /api/tasks/105 retrieves created task by ID | PASS | 16 ms |
| API-108 | API - Tasks & Projects | GET /api/tasks/106 retrieves created task by ID | PASS | 16 ms |
| API-109 | API - Tasks & Projects | GET /api/tasks/107 retrieves created task by ID | PASS | 16 ms |
| API-110 | API - Tasks & Projects | GET /api/tasks/108 retrieves created task by ID | PASS | 16 ms |
| API-111 | API - Tasks & Projects | GET /api/tasks/99 denies UserB access to UserA task | PASS | 17 ms |
| API-112 | API - Tasks & Projects | DELETE /api/tasks/99 denies UserB deleting UserA task | PASS | 2 ms |
| API-113 | API - Tasks & Projects | GET /api/tasks/100 denies UserB access to UserA task | PASS | 12 ms |
| API-114 | API - Tasks & Projects | DELETE /api/tasks/100 denies UserB deleting UserA task | PASS | 17 ms |
| API-115 | API - Tasks & Projects | GET /api/tasks/101 denies UserB access to UserA task | PASS | 15 ms |
| API-116 | API - Tasks & Projects | DELETE /api/tasks/101 denies UserB deleting UserA task | PASS | 15 ms |
| API-117 | API - Tasks & Projects | GET /api/tasks/102 denies UserB access to UserA task | PASS | 15 ms |
| API-118 | API - Tasks & Projects | DELETE /api/tasks/102 denies UserB deleting UserA task | PASS | 15 ms |
| API-119 | API - Tasks & Projects | GET /api/tasks/103 denies UserB access to UserA task | PASS | 2 ms |
| API-120 | API - Tasks & Projects | DELETE /api/tasks/103 denies UserB deleting UserA task | PASS | 14 ms |
| API-121 | API - Tasks & Projects | PUT /api/tasks/99 marks task done=true | PASS | 16 ms |
| API-122 | API - Tasks & Projects | PUT /api/tasks/99 updates title and priority | PASS | 16 ms |
| API-123 | API - Tasks & Projects | PUT /api/tasks/100 marks task done=true | PASS | 16 ms |
| API-124 | API - Tasks & Projects | PUT /api/tasks/100 updates title and priority | PASS | 2 ms |
| API-125 | API - Tasks & Projects | PUT /api/tasks/101 marks task done=true | PASS | 2 ms |
| API-126 | API - Tasks & Projects | PUT /api/tasks/101 updates title and priority | PASS | 12 ms |
| API-127 | API - Tasks & Projects | PUT /api/tasks/102 marks task done=true | PASS | 16 ms |
| API-128 | API - Tasks & Projects | PUT /api/tasks/102 updates title and priority | PASS | 17 ms |
| API-129 | API - Tasks & Projects | PUT /api/tasks/103 marks task done=true | PASS | 15 ms |
| API-130 | API - Tasks & Projects | PUT /api/tasks/103 updates title and priority | PASS | 15 ms |
| API-131 | API - Tasks & Projects | DELETE /api/tasks/99 deletes UserA task | PASS | 5 ms |
| API-132 | API - Tasks & Projects | GET /api/tasks/99 after delete returns 404 | PASS | 11 ms |
| API-133 | API - Tasks & Projects | DELETE /api/tasks/100 deletes UserA task | PASS | 15 ms |
| API-134 | API - Tasks & Projects | GET /api/tasks/100 after delete returns 404 | PASS | 15 ms |
| API-135 | API - Tasks & Projects | DELETE /api/tasks/101 deletes UserA task | PASS | 17 ms |
| API-136 | API - Tasks & Projects | GET /api/tasks/101 after delete returns 404 | PASS | 15 ms |
| API-137 | API - Tasks & Projects | DELETE /api/tasks/102 deletes UserA task | PASS | 15 ms |
| API-138 | API - Tasks & Projects | GET /api/tasks/102 after delete returns 404 | PASS | 16 ms |
| API-139 | API - Tasks & Projects | DELETE /api/tasks/103 deletes UserA task | PASS | 16 ms |
| API-140 | API - Tasks & Projects | GET /api/tasks/103 after delete returns 404 | PASS | 16 ms |
| API-141 | API - Tasks & Projects | GET /api/projects returns projects array | PASS | 16 ms |
| API-142 | API - Tasks & Projects | POST /api/projects rejects missing name | PASS | 15 ms |
| API-143 | API - Tasks & Projects | POST /api/projects creates project #1 | PASS | 16 ms |
| API-144 | API - Tasks & Projects | GET /api/projects/:id retrieves project #1 | PASS | 2 ms |
| API-145 | API - Tasks & Projects | PUT /api/projects/:id updates project #1 name | PASS | 14 ms |
| API-146 | API - Tasks & Projects | POST /api/projects creates project #2 | PASS | 2 ms |
| API-147 | API - Tasks & Projects | GET /api/projects/:id retrieves project #2 | PASS | 14 ms |
| API-148 | API - Tasks & Projects | PUT /api/projects/:id updates project #2 name | PASS | 16 ms |
| API-149 | API - Tasks & Projects | POST /api/projects creates project #3 | PASS | 16 ms |
| API-150 | API - Tasks & Projects | GET /api/projects/:id retrieves project #3 | PASS | 15 ms |
| API-151 | API - Tasks & Projects | PUT /api/projects/:id updates project #3 name | PASS | 17 ms |
| API-152 | API - Tasks & Projects | POST /api/projects creates project #4 | PASS | 16 ms |
| API-153 | API - Tasks & Projects | GET /api/projects/:id retrieves project #4 | PASS | 15 ms |
| API-154 | API - Tasks & Projects | PUT /api/projects/:id updates project #4 name | PASS | 16 ms |
| API-155 | API - Goals Habits Reminders | GET /api/profile returns user profile object | PASS | 16 ms |
| API-156 | API - Goals Habits Reminders | PUT /api/profile updates jobTitle and company | PASS | 16 ms |
| API-157 | API - Goals Habits Reminders | GET /api/preferences returns user preferences | PASS | 15 ms |
| API-158 | API - Goals Habits Reminders | PUT /api/preferences updates preferences and returns 200 | PASS | 15 ms |
| API-159 | API - Goals Habits Reminders | GET /api/goals returns goals array | PASS | 16 ms |
| API-160 | API - Goals Habits Reminders | POST /api/goals rejects missing title | PASS | 15 ms |
| API-161 | API - Goals Habits Reminders | POST /api/goals creates goal #1 | PASS | 24 ms |
| API-162 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #1 | PASS | 8 ms |
| API-163 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #1 | PASS | 15 ms |
| API-164 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #1 | PASS | 16 ms |
| API-165 | API - Goals Habits Reminders | POST /api/goals creates goal #2 | PASS | 16 ms |
| API-166 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #2 | PASS | 16 ms |
| API-167 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #2 | PASS | 17 ms |
| API-168 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #2 | PASS | 4 ms |
| API-169 | API - Goals Habits Reminders | POST /api/goals creates goal #3 | PASS | 3 ms |
| API-170 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #3 | PASS | 6 ms |
| API-171 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #3 | PASS | 2 ms |
| API-172 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #3 | PASS | 15 ms |
| API-173 | API - Goals Habits Reminders | POST /api/goals creates goal #4 | PASS | 16 ms |
| API-174 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #4 | PASS | 15 ms |
| API-175 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #4 | PASS | 15 ms |
| API-176 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #4 | PASS | 16 ms |
| API-177 | API - Goals Habits Reminders | GET /api/habits returns habits array | PASS | 16 ms |
| API-178 | API - Goals Habits Reminders | POST /api/habits rejects missing title | PASS | 17 ms |
| API-179 | API - Goals Habits Reminders | POST /api/habits creates habit #1 | PASS | 16 ms |
| API-180 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #1 | PASS | 14 ms |
| API-181 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #1 | PASS | 14 ms |
| API-182 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #1 | PASS | 16 ms |
| API-183 | API - Goals Habits Reminders | POST /api/habits creates habit #2 | PASS | 16 ms |
| API-184 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #2 | PASS | 15 ms |
| API-185 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #2 | PASS | 15 ms |
| API-186 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #2 | PASS | 15 ms |
| API-187 | API - Goals Habits Reminders | POST /api/habits creates habit #3 | PASS | 17 ms |
| API-188 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #3 | PASS | 17 ms |
| API-189 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #3 | PASS | 14 ms |
| API-190 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #3 | PASS | 15 ms |
| API-191 | API - Goals Habits Reminders | POST /api/habits creates habit #4 | PASS | 16 ms |
| API-192 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #4 | PASS | 16 ms |
| API-193 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #4 | PASS | 15 ms |
| API-194 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #4 | PASS | 16 ms |
| API-195 | API - Goals Habits Reminders | GET /api/reminders returns reminders array | PASS | 16 ms |
| API-196 | API - Goals Habits Reminders | POST /api/reminders rejects missing title | PASS | 15 ms |
| API-197 | API - Goals Habits Reminders | POST /api/reminders creates reminder #1 | PASS | 16 ms |
| API-198 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 off | PASS | 15 ms |
| API-199 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 back on | PASS | 16 ms |
| API-200 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #1 | PASS | 15 ms |
| API-201 | API - Goals Habits Reminders | POST /api/reminders creates reminder #2 | PASS | 16 ms |
| API-202 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 off | PASS | 15 ms |
| API-203 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 back on | PASS | 16 ms |
| API-204 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #2 | PASS | 14 ms |
| API-205 | API - Goals Habits Reminders | POST /api/reminders creates reminder #3 | PASS | 16 ms |
| API-206 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 off | PASS | 15 ms |
| API-207 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 back on | PASS | 17 ms |
| API-208 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #3 | PASS | 14 ms |
| API-209 | API - Goals Habits Reminders | POST /api/reminders creates reminder #4 | PASS | 15 ms |
| API-210 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 off | PASS | 16 ms |
| API-211 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 back on | PASS | 19 ms |
| API-212 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #4 | PASS | 12 ms |
| API-213 | API - Goals Habits Reminders | DELETE /api/reminders/999999 returns 404 | PASS | 15 ms |
| API-214 | API - Goals Habits Reminders | DELETE /api/projects/:id deletes first test project | PASS | 16 ms |
| API-215 | API - Team AI & Search | GET /api/team returns members and invites | PASS | 17 ms |
| API-216 | API - Team AI & Search | POST /api/team/invite rejects missing email | PASS | 15 ms |
| API-217 | API - Team AI & Search | POST /api/team/invite invites teammate #1 | PASS | 16 ms |
| API-218 | API - Team AI & Search | POST /api/team/invite invites teammate #2 | PASS | 16 ms |
| API-219 | API - Team AI & Search | POST /api/team/invite invites teammate #3 | PASS | 15 ms |
| API-220 | API - Team AI & Search | POST /api/team/invite invites teammate #4 | PASS | 16 ms |
| API-221 | API - Team AI & Search | POST /api/team/invite invites teammate #5 | PASS | 15 ms |
| API-222 | API - Team AI & Search | GET /api/notifications returns notifications array | PASS | 2 ms |
| API-223 | API - Team AI & Search | POST /api/notifications/clear marks notifications cleared | PASS | 13 ms |
| API-224 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #1) | PASS | 3 ms |
| API-225 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #2) | PASS | 3 ms |
| API-226 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #3) | PASS | 11 ms |
| API-227 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #4) | PASS | 16 ms |
| API-228 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #5) | PASS | 15 ms |
| API-229 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #6) | PASS | 16 ms |
| API-230 | API - Team AI & Search | GET /api/search?q=API returns structured search results | PASS | 16 ms |
| API-231 | API - Team AI & Search | GET /api/search?q=Work returns structured search results | PASS | 14 ms |
| API-232 | API - Team AI & Search | GET /api/search?q=Meeting returns structured search results | PASS | 16 ms |
| API-233 | API - Team AI & Search | GET /api/search?q=Health returns structured search results | PASS | 16 ms |
| API-234 | API - Team AI & Search | GET /api/search?q=Learning returns structured search results | PASS | 16 ms |
| API-235 | API - Team AI & Search | GET /api/search?q=Project returns structured search results | PASS | 16 ms |
| API-236 | API - Team AI & Search | GET /api/search?q=nonexistent_xyz_999 returns structured search results | PASS | 15 ms |
| API-237 | API - Team AI & Search | GET /api/search?q= returns structured search results | PASS | 15 ms |
| API-238 | API - Team AI & Search | POST /api/ai/chat rejects empty message | PASS | 15 ms |
| API-239 | API - Team AI & Search | POST /api/ai/chat processes prompt "What tasks do I have today?" | PASS | 17 ms |
| API-240 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show high priority tasks" | PASS | 16 ms |
| API-241 | API - Team AI & Search | POST /api/ai/chat processes prompt "Summarize my open tasks" | PASS | 15 ms |
| API-242 | API - Team AI & Search | POST /api/ai/chat processes prompt "List my projects" | PASS | 15 ms |
| API-243 | API - Team AI & Search | POST /api/ai/chat processes prompt "How many tasks are completed?" | PASS | 15 ms |
| API-244 | API - Team AI & Search | POST /api/ai/chat processes prompt "Help me prioritize my day" | PASS | 16 ms |
| API-245 | API - Team AI & Search | POST /api/ai/chat processes prompt "Add a task to review docs tomorrow" | PASS | 15 ms |
| API-246 | API - Team AI & Search | POST /api/ai/chat processes prompt "What is my productivity score?" | PASS | 17 ms |
| API-247 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show overdue tasks" | PASS | 2 ms |
| API-248 | API - Team AI & Search | POST /api/ai/chat processes prompt "Suggest focus blocks" | PASS | 13 ms |
| API-249 | API - Team AI & Search | GET /api/dashboard consistency check #1 | PASS | 16 ms |
| API-250 | API - Team AI & Search | GET /api/dashboard consistency check #2 | PASS | 3 ms |
| API-251 | API - Team AI & Search | GET /api/dashboard consistency check #3 | PASS | 13 ms |
| API-252 | API - Team AI & Search | GET /api/dashboard consistency check #4 | PASS | 15 ms |
| API-253 | API - Team AI & Search | GET /api/dashboard consistency check #5 | PASS | 16 ms |
| API-254 | API - Team AI & Search | GET /api/dashboard consistency check #6 | PASS | 15 ms |
| API-255 | API - Team AI & Search | GET /api/dashboard consistency check #7 | PASS | 3 ms |
| API-256 | API - Team AI & Search | GET /api/dashboard consistency check #8 | PASS | 15 ms |
| API-257 | API - Team AI & Search | GET /api/dashboard consistency check #9 | PASS | 14 ms |
| API-258 | API - Team AI & Search | GET /api/dashboard consistency check #10 | PASS | 16 ms |
| API-259 | API - Team AI & Search | GET /api/dashboard consistency check #11 | PASS | 17 ms |
| API-260 | API - Team AI & Search | GET /api/dashboard consistency check #12 | PASS | 14 ms |
| API-261 | API - Validation & Security | GET /api/profile without token returns 401 Unauthorized | PASS | 16 ms |
| API-262 | API - Validation & Security | PUT /api/profile without token returns 401 Unauthorized | PASS | 15 ms |
| API-263 | API - Validation & Security | GET /api/preferences without token returns 401 Unauthorized | PASS | 16 ms |
| API-264 | API - Validation & Security | PUT /api/preferences without token returns 401 Unauthorized | PASS | 3 ms |
| API-265 | API - Validation & Security | GET /api/tasks without token returns 401 Unauthorized | PASS | 13 ms |
| API-266 | API - Validation & Security | POST /api/tasks without token returns 401 Unauthorized | PASS | 16 ms |
| API-267 | API - Validation & Security | GET /api/tasks/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-268 | API - Validation & Security | PUT /api/tasks/1 without token returns 401 Unauthorized | PASS | 18 ms |
| API-269 | API - Validation & Security | DELETE /api/tasks/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-270 | API - Validation & Security | GET /api/projects without token returns 401 Unauthorized | PASS | 16 ms |
| API-271 | API - Validation & Security | POST /api/projects without token returns 401 Unauthorized | PASS | 2 ms |
| API-272 | API - Validation & Security | GET /api/projects/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-273 | API - Validation & Security | PUT /api/projects/1 without token returns 401 Unauthorized | PASS | 2 ms |
| API-274 | API - Validation & Security | DELETE /api/projects/1 without token returns 401 Unauthorized | PASS | 13 ms |
| API-275 | API - Validation & Security | GET /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-276 | API - Validation & Security | POST /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-277 | API - Validation & Security | PUT /api/goals/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-278 | API - Validation & Security | DELETE /api/goals/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-279 | API - Validation & Security | GET /api/habits without token returns 401 Unauthorized | PASS | 15 ms |
| API-280 | API - Validation & Security | POST /api/habits without token returns 401 Unauthorized | PASS | 17 ms |
| API-281 | API - Validation & Security | PUT /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-282 | API - Validation & Security | DELETE /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-283 | API - Validation & Security | GET /api/reminders without token returns 401 Unauthorized | PASS | 15 ms |
| API-284 | API - Validation & Security | POST /api/reminders without token returns 401 Unauthorized | PASS | 2 ms |
| API-285 | API - Validation & Security | PUT /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-286 | API - Validation & Security | DELETE /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-287 | API - Validation & Security | GET /api/team without token returns 401 Unauthorized | PASS | 2 ms |
| API-288 | API - Validation & Security | POST /api/team/invite without token returns 401 Unauthorized | PASS | 15 ms |
| API-289 | API - Validation & Security | GET /api/notifications without token returns 401 Unauthorized | PASS | 15 ms |
| API-290 | API - Validation & Security | POST /api/notifications/clear without token returns 401 Unauthorized | PASS | 17 ms |
| API-291 | API - Validation & Security | GET /api/dashboard without token returns 401 Unauthorized | PASS | 14 ms |
| API-292 | API - Validation & Security | GET /api/search?q=test without token returns 401 Unauthorized | PASS | 16 ms |
| API-293 | API - Validation & Security | POST /api/ai/chat without token returns 401 Unauthorized | PASS | 2 ms |
| API-294 | API - Validation & Security | GET /api/unknown-route returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-295 | API - Validation & Security | GET /api/v2/tasks returns 404 NOT_FOUND JSON | PASS | 16 ms |
| API-296 | API - Validation & Security | GET /api/admin/users returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-297 | API - Validation & Security | GET /api/debug/env returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-298 | API - Validation & Security | GET /api/metrics returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-299 | API - Validation & Security | GET /api/graphql returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-300 | API - Validation & Security | Malformed JSON body returns 400 Bad Request without stack trace | PASS | 19 ms |
| API-301 | API - Validation & Security | Oversized payload (>10kb) is rejected with 413 Payload Too Large | PASS | 4 ms |
| API-302 | API - Validation & Security | SQLite parameter safety check #1 with SQL metacharacters in search | PASS | 10 ms |
| API-303 | API - Validation & Security | SQLite parameter safety check #2 with SQL metacharacters in search | PASS | 16 ms |
| API-304 | API - Validation & Security | SQLite parameter safety check #3 with SQL metacharacters in search | PASS | 15 ms |
| API-305 | API - Validation & Security | SQLite parameter safety check #4 with SQL metacharacters in search | PASS | 16 ms |

</details>

📊 **Excel Report Artifact:** `voiceai-test-report.xlsx` — [View Workflow Run & Artifacts](Local Run)

_Job summary generated at run-time (2026-12-14T18:00:08.701Z)_
# VoiceAI Test Execution Dashboard

## 📈 Overall Metrics
| Test Suite | Total | Passed | Failed | Success Rate | Status |
| --- | --- | --- | --- | --- | --- |
| Selenium E2E | 330 | 318 | 12 | 96.4% | 🔴 FAILED |
| API Integration | 305 | 305 | 0 | 100.0% | 🟢 PASSED |
| Load & Performance | 100 | 100 | 0 | 100% | 🟢 PASSED |
| Vulnerability Testing | 10 | 6 | 0 (4 warn) | 100.0% | 🟢 PASSED |

## ⚡ Load & Performance Testing
| Performance Metric | Value |
| --- | --- |
| Target Endpoint | http://localhost:4000/api/health |
| Total Requests | 100 |
| Successful Requests | 100 (100% success) |
| Error Rate | 0% |
| Throughput (Req/Sec) | 684.93 req/s |
| Average Latency | 9.4 ms |
| Min / Max Latency | 3 ms / 78 ms |
| P50 / P90 / P99 Latency | 6 ms / 20 ms / 33 ms |
| Status | 🟢 PASSED |

## 🛡️ Vulnerability Findings by Severity
| Severity | Count |
| --- | --- |
| Critical | 0 |
| High | 0 |
| Medium | 0 |
| Low | 4 |
| Info | 6 |

<details><summary>🔍 View All 330 Selenium E2E Test Cases (🔴 FAILED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| TC-001 | Splash & Onboarding | Splash page loads with HTTP document readyState complete | PASS | 776 ms |
| TC-002 | Splash & Onboarding | Splash page renders VoiceAI branding text | PASS | 110 ms |
| TC-003 | Splash & Onboarding | Document title is non-empty on splash screen | PASS | 4 ms |
| TC-004 | Splash & Onboarding | Onboarding 1 renders heading and Next/Get Started action | PASS | 119 ms |
| TC-005 | Splash & Onboarding | Onboarding 2 renders distinct content | PASS | 98 ms |
| TC-006 | Splash & Onboarding | Onboarding 3 renders distinct content | PASS | 107 ms |
| TC-007 | Splash & Onboarding | Onboarding 1 Next button advances to Onboarding 2 | PASS | 134 ms |
| TC-008 | Splash & Onboarding | Onboarding 2 Next button advances to Onboarding 3 | PASS | 130 ms |
| TC-009 | Splash & Onboarding | Onboarding 3 primary CTA navigates to /login or /register | PASS | 361 ms |
| TC-010 | Splash & Onboarding | Onboarding 1 Skip button navigates directly to /login | PASS | 142 ms |
| TC-011 | Splash & Onboarding | Route / renders with zero console errors | PASS | 91 ms |
| TC-012 | Splash & Onboarding | Route / has no horizontal overflow at 1440px | PASS | 92 ms |
| TC-013 | Splash & Onboarding | Route / has no horizontal overflow at 390px mobile | PASS | 469 ms |
| TC-014 | Splash & Onboarding | Route /onboarding-1 renders with zero console errors | PASS | 93 ms |
| TC-015 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 1440px | PASS | 126 ms |
| TC-016 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 390px mobile | PASS | 469 ms |
| TC-017 | Splash & Onboarding | Route /onboarding-2 renders with zero console errors | PASS | 93 ms |
| TC-018 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 1440px | PASS | 126 ms |
| TC-019 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 390px mobile | PASS | 470 ms |
| TC-020 | Splash & Onboarding | Route /onboarding-3 renders with zero console errors | PASS | 92 ms |
| TC-021 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 1440px | PASS | 127 ms |
| TC-022 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 390px mobile | PASS | 465 ms |
| TC-023 | Splash & Onboarding | Unknown route redirects to splash / | PASS | 160 ms |
| TC-024 | Splash & Onboarding | Splash auto-redirect or CTA moves user off / | PASS | 298 ms |
| TC-025 | Auth & Login | Login page renders Welcome back heading | PASS | 99 ms |
| TC-026 | Auth & Login | Login page renders Email input with placeholder you@example.com | PASS | 13 ms |
| TC-027 | Auth & Login | Login page renders Password input masked by default | PASS | 9 ms |
| TC-028 | Auth & Login | Password visibility toggle switches type to text and back | PASS | 62 ms |
| TC-029 | Auth & Login | Login rejects empty email and empty password | PASS | 186 ms |
| TC-030 | Auth & Login | Login rejects email-only submission without password | PASS | 264 ms |
| TC-031 | Auth & Login | Login rejects password-only submission without email | PASS | 251 ms |
| TC-032 | Auth & Login | Login rejects whitespace-only email | PASS | 315 ms |
| TC-033 | Auth & Login | Login rejects invalid/unknown credentials (nonexistent1@example.com) | PASS | 343 ms |
| TC-034 | Auth & Login | Login rejects invalid/unknown credentials (unknown.user@test.org) | PASS | 330 ms |
| TC-035 | Auth & Login | Login rejects invalid/unknown credentials (no-such-account@domain.com) | PASS | 338 ms |
| TC-036 | Auth & Login | Login rejects invalid/unknown credentials (invalidformat) | PASS | 338 ms |
| TC-037 | Auth & Login | Login rejects invalid/unknown credentials (test@) | PASS | 348 ms |
| TC-038 | Auth & Login | Login rejects invalid/unknown credentials (@example.com) | PASS | 313 ms |
| TC-039 | Auth & Login | Login rejects invalid/unknown credentials (sql" OR 1=1--@evil.com) | PASS | 314 ms |
| TC-040 | Auth & Login | Login rejects invalid/unknown credentials (xss<script>@evil.com) | PASS | 331 ms |
| TC-041 | Auth & Login | Pressing Enter in password input triggers login submission | PASS | 470 ms |
| TC-042 | Auth & Login | Forgot Password link navigates to /forgot-password | PASS | 173 ms |
| TC-043 | Auth & Login | Forgot Password page renders reset UI cleanly | PASS | 97 ms |
| TC-044 | Auth & Login | Sign Up link on login navigates to /register | PASS | 185 ms |
| TC-045 | Auth & Login | Register page renders Create Account heading | PASS | 79 ms |
| TC-046 | Auth & Login | Register rejects empty First and Last Name | PASS | 187 ms |
| TC-047 | Auth & Login | Register rejects missing Last Name | PASS | 250 ms |
| TC-048 | Auth & Login | Register rejects malformed email "plainaddress" | PASS | 359 ms |
| TC-049 | Auth & Login | Register rejects malformed email "a@b" | PASS | 359 ms |
| TC-050 | Auth & Login | Register rejects malformed email "a@b." | PASS | 410 ms |
| TC-051 | Auth & Login | Register rejects malformed email "@domain.com" | PASS | 489 ms |
| TC-052 | Auth & Login | Register rejects malformed email "user name@example.com" | PASS | 549 ms |
| TC-053 | Auth & Login | Register rejects malformed email "user@domain" | PASS | 571 ms |
| TC-054 | Auth & Login | Register rejects short password (1 chars < 8) | PASS | 718 ms |
| TC-055 | Auth & Login | Register rejects short password (3 chars < 8) | PASS | 715 ms |
| TC-056 | Auth & Login | Register rejects short password (6 chars < 8) | PASS | 710 ms |
| TC-057 | Auth & Login | Register rejects short password (7 chars < 8) | PASS | 725 ms |
| TC-058 | Auth & Login | Register rejects mismatched Confirm Password | PASS | 834 ms |
| TC-059 | Auth & Login | Register Sign In link returns to /login | PASS | 235 ms |
| TC-060 | Auth & Login | Direct visit to /otp-verify without email state redirects to /register | PASS | 112 ms |
| TC-061 | Auth & Login | Valid registration submits to backend and routes to /otp-verify with 6-digit demo code | PASS | 1054 ms |
| TC-062 | Auth & Login | OTP Verify rejects incomplete (< 6 digits) code | PASS | 155 ms |
| TC-063 | Auth & Login | OTP Verify rejects wrong 6-digit code | PASS | 755 ms |
| TC-064 | Auth & Login | OTP Resend generates a new verification code | PASS | 65 ms |
| TC-065 | Auth & Login | Valid OTP verifies account and redirects to /profile-setup | FAIL | 5983 ms |
| TC-066 | Auth & Login | Duplicate email registration is rejected by backend | FAIL | 5697 ms |
| TC-067 | Auth & Login | Verified user can sign in with valid email and password | FAIL | 5310 ms |
| TC-068 | Auth & Login | Authenticated user visiting /login redirects to /home | FAIL | 5125 ms |
| TC-069 | Auth & Login | Authenticated user visiting /register redirects to /home | FAIL | 5123 ms |
| TC-070 | Auth & Login | Verified user wrong password is rejected | PASS | 342 ms |
| TC-071 | Auth & Login | Login email input retains typed value before submit | PASS | 171 ms |
| TC-072 | Auth & Login | Login email trims or accepts uppercase email during sign in | FAIL | 5455 ms |
| TC-073 | Auth & Login | Auth token persists across page reload on /home | FAIL | 333 ms |
| TC-074 | Auth & Login | Auth token stored in localStorage after sign in | FAIL | 2 ms |
| TC-075 | Auth & Login | Sign Out from Settings clears session and redirects to /login | FAIL | 5291 ms |
| TC-076 | Auth & Login | After Sign Out, navigating back to /home redirects to /login | PASS | 120 ms |
| TC-077 | Auth & Login | Register password input masks characters with type="password" | PASS | 129 ms |
| TC-078 | Auth & Login | Register confirm password input masks characters with type="password" | PASS | 6 ms |
| TC-079 | Auth & Login | Register displays Terms of Service and Privacy Policy notice | PASS | 6 ms |
| TC-080 | Auth & Login | Login split layout displays brand headline on desktop | PASS | 93 ms |
| TC-081 | Auth & Login | Register split layout displays brand headline on desktop | PASS | 97 ms |
| TC-082 | Auth & Login | Sign In button is enabled initially on /login | PASS | 119 ms |
| TC-083 | Auth & Login | Create Account button is enabled initially on /register | PASS | 110 ms |
| TC-084 | Auth & Login | Login clears previous error message on next valid attempt | FAIL | 5632 ms |
| TC-085 | Auth & Login | Re-signing out cleanly returns to /login | FAIL | 5152 ms |
| TC-086 | Auth & Login | Login rejects malformed or unknown identifier "a@b.c" | PASS | 313 ms |
| TC-087 | Auth & Login | Login rejects malformed or unknown identifier "no-at-symbol.com" | PASS | 340 ms |
| TC-088 | Auth & Login | Login rejects malformed or unknown identifier "missing-tld@domain" | PASS | 325 ms |
| TC-089 | Auth & Login | Login rejects malformed or unknown identifier "double..dot@example.com" | PASS | 334 ms |
| TC-090 | Auth & Login | Login rejects malformed or unknown identifier "spaces in@example.com" | PASS | 346 ms |
| TC-091 | Auth & Login | Login rejects malformed or unknown identifier "trailingdot@example.com." | PASS | 328 ms |
| TC-092 | Auth & Login | Login rejects malformed or unknown identifier "leadingdot.@example.com" | PASS | 333 ms |
| TC-093 | Auth & Login | Login rejects malformed or unknown identifier "bad!#char@domain" | PASS | 309 ms |
| TC-094 | Auth & Login | Login rejects malformed or unknown identifier "12345" | PASS | 324 ms |
| TC-095 | Auth & Login | Login rejects malformed or unknown identifier "onlynumbers999" | PASS | 333 ms |
| TC-096 | Auth Guards | Unauthenticated access to /profile-setup redirects to /login | PASS | 92 ms |
| TC-097 | Auth Guards | Unauthenticated access to /permissions redirects to /login | PASS | 93 ms |
| TC-098 | Auth Guards | Unauthenticated access to /home redirects to /login | PASS | 112 ms |
| TC-099 | Auth Guards | Unauthenticated access to /voice redirects to /login | PASS | 114 ms |
| TC-100 | Auth Guards | Unauthenticated access to /tasks redirects to /login | PASS | 124 ms |
| TC-101 | Auth Guards | Unauthenticated access to /create-task redirects to /login | PASS | 104 ms |
| TC-102 | Auth Guards | Unauthenticated access to /task-detail redirects to /login | PASS | 98 ms |
| TC-103 | Auth Guards | Unauthenticated access to /edit-task redirects to /login | PASS | 110 ms |
| TC-104 | Auth Guards | Unauthenticated access to /calendar redirects to /login | PASS | 107 ms |
| TC-105 | Auth Guards | Unauthenticated access to /notifications redirects to /login | PASS | 127 ms |
| TC-106 | Auth Guards | Unauthenticated access to /search redirects to /login | PASS | 107 ms |
| TC-107 | Auth Guards | Unauthenticated access to /ai-insights redirects to /login | PASS | 111 ms |
| TC-108 | Auth Guards | Unauthenticated access to /focus-mode redirects to /login | PASS | 110 ms |
| TC-109 | Auth Guards | Unauthenticated access to /team redirects to /login | PASS | 108 ms |
| TC-110 | Auth Guards | Unauthenticated access to /invite-team redirects to /login | PASS | 109 ms |
| TC-111 | Auth Guards | Unauthenticated access to /team-member redirects to /login | PASS | 110 ms |
| TC-112 | Auth Guards | Unauthenticated access to /projects redirects to /login | PASS | 110 ms |
| TC-113 | Auth Guards | Unauthenticated access to /project-detail redirects to /login | PASS | 109 ms |
| TC-114 | Auth Guards | Unauthenticated access to /create-project redirects to /login | PASS | 111 ms |
| TC-115 | Auth Guards | Unauthenticated access to /analytics redirects to /login | PASS | 109 ms |
| TC-116 | Auth Guards | Unauthenticated access to /productivity-report redirects to /login | PASS | 108 ms |
| TC-117 | Auth Guards | Unauthenticated access to /goals redirects to /login | PASS | 106 ms |
| TC-118 | Auth Guards | Unauthenticated access to /create-goal redirects to /login | PASS | 99 ms |
| TC-119 | Auth Guards | Unauthenticated access to /habits redirects to /login | PASS | 109 ms |
| TC-120 | Auth Guards | Unauthenticated access to /reminders redirects to /login | PASS | 140 ms |
| TC-121 | Auth Guards | Unauthenticated access to /create-reminder redirects to /login | PASS | 105 ms |
| TC-122 | Auth Guards | Unauthenticated access to /voice-commands redirects to /login | PASS | 92 ms |
| TC-123 | Auth Guards | Unauthenticated access to /ai-chat redirects to /login | PASS | 114 ms |
| TC-124 | Auth Guards | Unauthenticated access to /settings redirects to /login | PASS | 106 ms |
| TC-125 | Auth Guards | Unauthenticated access to /profile redirects to /login | PASS | 94 ms |
| TC-126 | Auth Guards | Unauthenticated access to /edit-profile redirects to /login | PASS | 106 ms |
| TC-127 | Auth Guards | Unauthenticated access to /appearance redirects to /login | PASS | 129 ms |
| TC-128 | Auth Guards | Unauthenticated access to /notification-settings redirects to /login | PASS | 107 ms |
| TC-129 | Auth Guards | Unauthenticated access to /privacy redirects to /login | PASS | 91 ms |
| TC-130 | Auth Guards | Unauthenticated access to /security redirects to /login | PASS | 95 ms |
| TC-131 | Auth Guards | Unauthenticated access to /integrations redirects to /login | PASS | 110 ms |
| TC-132 | Auth Guards | Unauthenticated access to /premium redirects to /login | PASS | 93 ms |
| TC-133 | Auth Guards | Unauthenticated access to /task-complete redirects to /login | PASS | 93 ms |
| TC-134 | Auth Guards | Public route /help is accessible without authentication | PASS | 114 ms |
| TC-135 | Auth Guards | Public route /faq is accessible without authentication | PASS | 107 ms |
| TC-136 | Auth Guards | Public route /about is accessible without authentication | PASS | 112 ms |
| TC-137 | Auth Guards | Public route /offline is accessible without authentication | PASS | 109 ms |
| TC-138 | Auth Guards | Public route /forgot-password is accessible without authentication | PASS | 92 ms |
| TC-139 | Auth Guards | Public route /register is accessible without authentication | PASS | 97 ms |
| TC-140 | Navigation & Layout | Desktop shell renders Sidebar navigation on /home | PASS | 103 ms |
| TC-141 | Navigation & Layout | Desktop shell renders HeaderBar on /home | PASS | 9 ms |
| TC-142 | Navigation & Layout | Authenticated route /home renders "Total Tasks" | PASS | 92 ms |
| TC-143 | Navigation & Layout | Route /home has zero horizontal overflow at 1440x900 | PASS | 93 ms |
| TC-144 | Navigation & Layout | Authenticated route /tasks renders "My Tasks" | PASS | 94 ms |
| TC-145 | Navigation & Layout | Route /tasks has zero horizontal overflow at 1440x900 | PASS | 94 ms |
| TC-146 | Navigation & Layout | Authenticated route /voice renders "Voice" | PASS | 93 ms |
| TC-147 | Navigation & Layout | Route /voice has zero horizontal overflow at 1440x900 | PASS | 97 ms |
| TC-148 | Navigation & Layout | Authenticated route /calendar renders "Calendar" | PASS | 108 ms |
| TC-149 | Navigation & Layout | Route /calendar has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-150 | Navigation & Layout | Authenticated route /projects renders "Projects" | PASS | 108 ms |
| TC-151 | Navigation & Layout | Route /projects has zero horizontal overflow at 1440x900 | PASS | 95 ms |
| TC-152 | Navigation & Layout | Authenticated route /goals renders "Goals" | PASS | 94 ms |
| TC-153 | Navigation & Layout | Route /goals has zero horizontal overflow at 1440x900 | PASS | 95 ms |
| TC-154 | Navigation & Layout | Authenticated route /habits renders "Habits" | PASS | 92 ms |
| TC-155 | Navigation & Layout | Route /habits has zero horizontal overflow at 1440x900 | PASS | 98 ms |
| TC-156 | Navigation & Layout | Authenticated route /reminders renders "Reminders" | PASS | 91 ms |
| TC-157 | Navigation & Layout | Route /reminders has zero horizontal overflow at 1440x900 | PASS | 98 ms |
| TC-158 | Navigation & Layout | Authenticated route /focus-mode renders "Focus" | PASS | 93 ms |
| TC-159 | Navigation & Layout | Route /focus-mode has zero horizontal overflow at 1440x900 | PASS | 93 ms |
| TC-160 | Navigation & Layout | Authenticated route /analytics renders "Analytics" | PASS | 93 ms |
| TC-161 | Navigation & Layout | Route /analytics has zero horizontal overflow at 1440x900 | PASS | 94 ms |
| TC-162 | Navigation & Layout | Authenticated route /productivity-report renders "Productivity" | PASS | 96 ms |
| TC-163 | Navigation & Layout | Route /productivity-report has zero horizontal overflow at 1440x900 | PASS | 93 ms |
| TC-164 | Navigation & Layout | Authenticated route /ai-insights renders "Insights" | PASS | 94 ms |
| TC-165 | Navigation & Layout | Route /ai-insights has zero horizontal overflow at 1440x900 | PASS | 95 ms |
| TC-166 | Navigation & Layout | Authenticated route /ai-chat renders "AI" | PASS | 95 ms |
| TC-167 | Navigation & Layout | Route /ai-chat has zero horizontal overflow at 1440x900 | PASS | 112 ms |
| TC-168 | Navigation & Layout | Authenticated route /team renders "Team" | PASS | 108 ms |
| TC-169 | Navigation & Layout | Route /team has zero horizontal overflow at 1440x900 | PASS | 110 ms |
| TC-170 | Navigation & Layout | Authenticated route /settings renders "Settings" | PASS | 95 ms |
| TC-171 | Navigation & Layout | Route /settings has zero horizontal overflow at 1440x900 | PASS | 97 ms |
| TC-172 | Navigation & Layout | Mobile viewport (390x844) renders /home without horizontal overflow | PASS | 531 ms |
| TC-173 | Navigation & Layout | Tablet viewport (768x1024) renders /home without horizontal overflow | PASS | 127 ms |
| TC-174 | Navigation & Layout | Mobile viewport (390x844) renders /tasks without horizontal overflow | PASS | 485 ms |
| TC-175 | Navigation & Layout | Tablet viewport (768x1024) renders /settings without horizontal overflow | PASS | 125 ms |
| TC-176 | Tasks CRUD | Create Task screen renders Task Title, Date, Time, Priority, Category | PASS | 116 ms |
| TC-177 | Tasks CRUD | Create Task rejects empty Task Title | PASS | 219 ms |
| TC-178 | Tasks CRUD | Create Task rejects Time without Date | PASS | 303 ms |
| TC-179 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=High | PASS | 528 ms |
| TC-180 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Medium | PASS | 469 ms |
| TC-181 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Low | PASS | 487 ms |
| TC-182 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=High | PASS | 484 ms |
| TC-183 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Medium | PASS | 452 ms |
| TC-184 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Low | PASS | 472 ms |
| TC-185 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=High | PASS | 471 ms |
| TC-186 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Medium | PASS | 467 ms |
| TC-187 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Low | PASS | 484 ms |
| TC-188 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=High | PASS | 515 ms |
| TC-189 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Medium | PASS | 452 ms |
| TC-190 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Low | PASS | 468 ms |
| TC-191 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=High | PASS | 485 ms |
| TC-192 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Medium | PASS | 475 ms |
| TC-193 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Low | PASS | 472 ms |
| TC-194 | Tasks CRUD | Create Task with explicit Date and Time stores timestamp and renders on Tasks | PASS | 408 ms |
| TC-195 | Tasks CRUD | Create Task voice mic toggle shows listening banner | PASS | 151 ms |
| TC-196 | Tasks CRUD | Created task "Sel Work High 0248" appears in /tasks list | PASS | 101 ms |
| TC-197 | Tasks CRUD | Created task "Sel Work Medium 0776" appears in /tasks list | PASS | 92 ms |
| TC-198 | Tasks CRUD | Created task "Sel Work Low 1245" appears in /tasks list | PASS | 96 ms |
| TC-199 | Tasks CRUD | Created task "Sel Personal High 1732" appears in /tasks list | PASS | 112 ms |
| TC-200 | Tasks CRUD | Created task "Sel Personal Medium 2216" appears in /tasks list | PASS | 108 ms |
| TC-201 | Tasks CRUD | Created task "Sel Personal Low 2668" appears in /tasks list | PASS | 115 ms |
| TC-202 | Tasks CRUD | Created task "Sel Meeting High 3140" appears in /tasks list | PASS | 124 ms |
| TC-203 | Tasks CRUD | Created task "Sel Meeting Medium 3611" appears in /tasks list | PASS | 107 ms |
| TC-204 | Tasks CRUD | Created task "Sel Meeting Low 4078" appears in /tasks list | PASS | 107 ms |
| TC-205 | Tasks CRUD | Created task "Sel Health High 4562" appears in /tasks list | PASS | 94 ms |
| TC-206 | Tasks CRUD | Task Dashboard filter tab "all" switches active filter | PASS | 192 ms |
| TC-207 | Tasks CRUD | Task Dashboard filter tab "today" switches active filter | PASS | 203 ms |
| TC-208 | Tasks CRUD | Task Dashboard filter tab "upcoming" switches active filter | PASS | 218 ms |
| TC-209 | Tasks CRUD | Task Dashboard filter tab "overdue" switches active filter | PASS | 204 ms |
| TC-210 | Tasks CRUD | Task Dashboard filter tab "done" switches active filter | PASS | 206 ms |
| TC-211 | Tasks CRUD | Task Dashboard search box filters tasks by title | PASS | 198 ms |
| TC-212 | Tasks CRUD | Task Dashboard search box hides non-matching tasks | PASS | 281 ms |
| TC-213 | Tasks CRUD | Add Task button on /tasks navigates to /create-task | PASS | 240 ms |
| TC-214 | Tasks CRUD | Clicking a task opens /task-detail | PASS | 223 ms |
| TC-215 | Tasks CRUD | Edit Task updates task title and persists | PASS | 386 ms |
| TC-216 | Tasks CRUD | Task persistence check #1 after page reload on /tasks | PASS | 144 ms |
| TC-217 | Tasks CRUD | Task persistence check #2 after page reload on /tasks | PASS | 110 ms |
| TC-218 | Tasks CRUD | Task persistence check #3 after page reload on /tasks | PASS | 109 ms |
| TC-219 | Tasks CRUD | Task persistence check #4 after page reload on /tasks | PASS | 113 ms |
| TC-220 | Tasks CRUD | Task persistence check #5 after page reload on /tasks | PASS | 130 ms |
| TC-221 | Tasks CRUD | Task persistence check #6 after page reload on /tasks | PASS | 134 ms |
| TC-222 | Tasks CRUD | Task persistence check #7 after page reload on /tasks | PASS | 111 ms |
| TC-223 | Tasks CRUD | Task persistence check #8 after page reload on /tasks | PASS | 110 ms |
| TC-224 | Tasks CRUD | Task persistence check #9 after page reload on /tasks | PASS | 111 ms |
| TC-225 | Tasks CRUD | Task persistence check #10 after page reload on /tasks | PASS | 107 ms |
| TC-226 | Tasks CRUD | Task persistence check #11 after page reload on /tasks | PASS | 109 ms |
| TC-227 | Tasks CRUD | Task persistence check #12 after page reload on /tasks | PASS | 110 ms |
| TC-228 | Tasks CRUD | Task persistence check #13 after page reload on /tasks | PASS | 96 ms |
| TC-229 | Tasks CRUD | Task persistence check #14 after page reload on /tasks | PASS | 107 ms |
| TC-230 | Workspace Modules | Projects List renders heading and + New Project button | PASS | 115 ms |
| TC-231 | Workspace Modules | New Project button navigates to /create-project | PASS | 121 ms |
| TC-232 | Workspace Modules | Create Project #1 and verify it appears in Projects List | PASS | 470 ms |
| TC-233 | Workspace Modules | Create Project #2 and verify it appears in Projects List | PASS | 469 ms |
| TC-234 | Workspace Modules | Create Project #3 and verify it appears in Projects List | PASS | 241 ms |
| TC-235 | Workspace Modules | Create Project #4 and verify it appears in Projects List | PASS | 454 ms |
| TC-236 | Workspace Modules | Create Project #5 and verify it appears in Projects List | PASS | 234 ms |
| TC-237 | Workspace Modules | Clicking a project card opens /project-detail | PASS | 170 ms |
| TC-238 | Workspace Modules | Goals Screen renders Active Goals summary cards | PASS | 105 ms |
| TC-239 | Workspace Modules | Add Goal button navigates to /create-goal | PASS | 124 ms |
| TC-240 | Workspace Modules | Create Goal #1 and verify it appears on /goals | PASS | 464 ms |
| TC-241 | Workspace Modules | Create Goal #2 and verify it appears on /goals | PASS | 452 ms |
| TC-242 | Workspace Modules | Create Goal #3 and verify it appears on /goals | PASS | 437 ms |
| TC-243 | Workspace Modules | Create Goal #4 and verify it appears on /goals | PASS | 423 ms |
| TC-244 | Workspace Modules | Create Goal #5 and verify it appears on /goals | PASS | 227 ms |
| TC-245 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 1) | PASS | 113 ms |
| TC-246 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 2) | PASS | 93 ms |
| TC-247 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 3) | PASS | 94 ms |
| TC-248 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 4) | PASS | 112 ms |
| TC-249 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 5) | PASS | 108 ms |
| TC-250 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 6) | PASS | 108 ms |
| TC-251 | Workspace Modules | Reminders Screen renders heading and + Add button | PASS | 106 ms |
| TC-252 | Workspace Modules | Add Reminder button navigates to /create-reminder | FAIL | 5163 ms |
| TC-253 | Workspace Modules | Create Reminder #1 and verify it persists on /reminders | PASS | 210 ms |
| TC-254 | Workspace Modules | Create Reminder #2 and verify it persists on /reminders | PASS | 207 ms |
| TC-255 | Workspace Modules | Create Reminder #3 and verify it persists on /reminders | PASS | 204 ms |
| TC-256 | Workspace Modules | Create Reminder #4 and verify it persists on /reminders | PASS | 417 ms |
| TC-257 | Workspace Modules | Create Reminder #5 and verify it persists on /reminders | PASS | 209 ms |
| TC-258 | Workspace Modules | Create Reminder #6 and verify it persists on /reminders | PASS | 202 ms |
| TC-259 | Workspace Modules | Calendar view renders schedule grid and controls (check 1) | PASS | 117 ms |
| TC-260 | Workspace Modules | Calendar view renders schedule grid and controls (check 2) | PASS | 93 ms |
| TC-261 | Workspace Modules | Calendar view renders schedule grid and controls (check 3) | PASS | 95 ms |
| TC-262 | Workspace Modules | Calendar view renders schedule grid and controls (check 4) | PASS | 93 ms |
| TC-263 | Workspace Modules | Calendar view renders schedule grid and controls (check 5) | PASS | 94 ms |
| TC-264 | Workspace Modules | Calendar view renders schedule grid and controls (check 6) | PASS | 94 ms |
| TC-265 | Workspace Modules | Calendar view renders schedule grid and controls (check 7) | PASS | 93 ms |
| TC-266 | Workspace Modules | Calendar view renders schedule grid and controls (check 8) | PASS | 94 ms |
| TC-267 | Workspace Modules | Calendar view renders schedule grid and controls (check 9) | PASS | 92 ms |
| TC-268 | Workspace Modules | Calendar view renders schedule grid and controls (check 10) | PASS | 96 ms |
| TC-269 | Workspace Modules | Calendar view renders schedule grid and controls (check 11) | PASS | 93 ms |
| TC-270 | Workspace Modules | Calendar view renders schedule grid and controls (check 12) | PASS | 110 ms |
| TC-271 | AI & Analytics | AI Chat sends prompt "Show my open tasks" and receives response | PASS | 622 ms |
| TC-272 | AI & Analytics | AI Chat sends prompt "What are my high priority items?" and receives response | PASS | 590 ms |
| TC-273 | AI & Analytics | AI Chat sends prompt "Summarize my projects" and receives response | PASS | 578 ms |
| TC-274 | AI & Analytics | AI Chat sends prompt "Plan my schedule for today" and receives response | PASS | 598 ms |
| TC-275 | AI & Analytics | AI Chat sends prompt "List my goals" and receives response | PASS | 590 ms |
| TC-276 | AI & Analytics | AI Chat sends prompt "Give me a productivity tip" and receives response | PASS | 622 ms |
| TC-277 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 1) | PASS | 105 ms |
| TC-278 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 2) | PASS | 93 ms |
| TC-279 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 3) | PASS | 96 ms |
| TC-280 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 1) | PASS | 93 ms |
| TC-281 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 2) | PASS | 96 ms |
| TC-282 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 3) | PASS | 113 ms |
| TC-283 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 1) | PASS | 125 ms |
| TC-284 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 2) | PASS | 94 ms |
| TC-285 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 3) | PASS | 106 ms |
| TC-286 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 1) | PASS | 108 ms |
| TC-287 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 2) | PASS | 96 ms |
| TC-288 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 3) | PASS | 109 ms |
| TC-289 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 1) | PASS | 110 ms |
| TC-290 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 2) | PASS | 95 ms |
| TC-291 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 3) | PASS | 115 ms |
| TC-292 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 1) | PASS | 102 ms |
| TC-293 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 2) | PASS | 95 ms |
| TC-294 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 3) | PASS | 109 ms |
| TC-295 | Settings & Team | Settings/Support route /settings renders "Settings" | PASS | 123 ms |
| TC-296 | Settings & Team | Settings/Support route /settings has non-empty interactive controls | PASS | 94 ms |
| TC-297 | Settings & Team | Settings/Support route /profile renders "Profile" | PASS | 141 ms |
| TC-298 | Settings & Team | Settings/Support route /profile has non-empty interactive controls | PASS | 126 ms |
| TC-299 | Settings & Team | Settings/Support route /edit-profile renders "Edit Profile" | PASS | 109 ms |
| TC-300 | Settings & Team | Settings/Support route /edit-profile has non-empty interactive controls | PASS | 140 ms |
| TC-301 | Settings & Team | Settings/Support route /appearance renders "Appearance" | PASS | 153 ms |
| TC-302 | Settings & Team | Settings/Support route /appearance has non-empty interactive controls | PASS | 141 ms |
| TC-303 | Settings & Team | Settings/Support route /notification-settings renders "Notifications" | PASS | 156 ms |
| TC-304 | Settings & Team | Settings/Support route /notification-settings has non-empty interactive controls | PASS | 125 ms |
| TC-305 | Settings & Team | Settings/Support route /privacy renders "Privacy" | PASS | 125 ms |
| TC-306 | Settings & Team | Settings/Support route /privacy has non-empty interactive controls | PASS | 110 ms |
| TC-307 | Settings & Team | Settings/Support route /security renders "Security" | PASS | 160 ms |
| TC-308 | Settings & Team | Settings/Support route /security has non-empty interactive controls | PASS | 122 ms |
| TC-309 | Settings & Team | Settings/Support route /integrations renders "Integrations" | PASS | 125 ms |
| TC-310 | Settings & Team | Settings/Support route /integrations has non-empty interactive controls | PASS | 109 ms |
| TC-311 | Settings & Team | Settings/Support route /premium renders "Premium" | PASS | 126 ms |
| TC-312 | Settings & Team | Settings/Support route /premium has non-empty interactive controls | PASS | 129 ms |
| TC-313 | Settings & Team | Settings/Support route /help renders "Help" | PASS | 140 ms |
| TC-314 | Settings & Team | Settings/Support route /help has non-empty interactive controls | PASS | 110 ms |
| TC-315 | Settings & Team | Settings/Support route /faq renders "FAQ" | PASS | 110 ms |
| TC-316 | Settings & Team | Settings/Support route /faq has non-empty interactive controls | PASS | 129 ms |
| TC-317 | Settings & Team | Settings/Support route /about renders "About" | PASS | 122 ms |
| TC-318 | Settings & Team | Settings/Support route /about has non-empty interactive controls | PASS | 110 ms |
| TC-319 | Settings & Team | Settings/Support route /offline renders "Offline" | PASS | 142 ms |
| TC-320 | Settings & Team | Settings/Support route /offline has non-empty interactive controls | PASS | 106 ms |
| TC-321 | Settings & Team | Team screen renders team list and Invite action | PASS | 113 ms |
| TC-322 | Settings & Team | Invite Team page loads form cleanly | PASS | 111 ms |
| TC-323 | Settings & Team | Team Member Detail route renders cleanly | PASS | 125 ms |
| TC-324 | Settings & Team | Notifications screen renders notifications list | PASS | 111 ms |
| TC-325 | Settings & Team | Search screen renders search bar and matches created tasks | PASS | 530 ms |
| TC-326 | Settings & Team | Home Dashboard KPI summary card check #1 | PASS | 144 ms |
| TC-327 | Settings & Team | Home Dashboard KPI summary card check #2 | PASS | 93 ms |
| TC-328 | Settings & Team | Home Dashboard KPI summary card check #3 | PASS | 96 ms |
| TC-329 | Settings & Team | Home Dashboard KPI summary card check #4 | PASS | 108 ms |
| TC-330 | Settings & Team | Home Dashboard KPI summary card check #5 | PASS | 112 ms |

</details>

<details><summary>🔍 View All 305 API Integration Test Cases (🟢 PASSED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| API-001 | API - Health & Auth | GET /api/health returns 200 and { ok: true } | PASS | 91 ms |
| API-002 | API - Health & Auth | GET /api/health returns application/json content-type | PASS | 4 ms |
| API-003 | API - Health & Auth | POST /api/health without auth is rejected (401/404) | PASS | 9 ms |
| API-004 | API - Health & Auth | POST /api/auth/register rejects missing all fields | PASS | 7 ms |
| API-005 | API - Health & Auth | POST /api/auth/register rejects missing firstName | PASS | 9 ms |
| API-006 | API - Health & Auth | POST /api/auth/register rejects missing lastName | PASS | 15 ms |
| API-007 | API - Health & Auth | POST /api/auth/register rejects missing email | PASS | 15 ms |
| API-008 | API - Health & Auth | POST /api/auth/register rejects missing password | PASS | 17 ms |
| API-009 | API - Health & Auth | POST /api/auth/register rejects blank firstName | PASS | 16 ms |
| API-010 | API - Health & Auth | POST /api/auth/register rejects blank lastName | PASS | 17 ms |
| API-011 | API - Health & Auth | POST /api/auth/register rejects invalid email no-@ | PASS | 14 ms |
| API-012 | API - Health & Auth | POST /api/auth/register rejects invalid email no-tld | PASS | 16 ms |
| API-013 | API - Health & Auth | POST /api/auth/register rejects invalid email spaces | PASS | 3 ms |
| API-014 | API - Health & Auth | POST /api/auth/register rejects short password 1 char | PASS | 12 ms |
| API-015 | API - Health & Auth | POST /api/auth/register rejects short password 7 chars | PASS | 5 ms |
| API-016 | API - Health & Auth | POST /api/auth/register rejects empty password | PASS | 10 ms |
| API-017 | API - Health & Auth | POST /api/auth/register rejects non-string email number | PASS | 15 ms |
| API-018 | API - Health & Auth | POST /api/auth/register rejects non-string password array | PASS | 16 ms |
| API-019 | API - Health & Auth | POST /api/auth/register creates unverified user and returns demoCode | PASS | 82 ms |
| API-020 | API - Health & Auth | POST /api/auth/login before verification returns 403 UNVERIFIED | PASS | 70 ms |
| API-021 | API - Health & Auth | POST /api/auth/resend issues a fresh 6-digit code | PASS | 5 ms |
| API-022 | API - Health & Auth | POST /api/auth/verify rejects missing email | PASS | 17 ms |
| API-023 | API - Health & Auth | POST /api/auth/verify rejects missing code | PASS | 17 ms |
| API-024 | API - Health & Auth | POST /api/auth/verify rejects short 3-digit code | PASS | 3 ms |
| API-025 | API - Health & Auth | POST /api/auth/verify rejects alpha code | PASS | 10 ms |
| API-026 | API - Health & Auth | POST /api/auth/verify rejects wrong 6-digit code | PASS | 16 ms |
| API-027 | API - Health & Auth | POST /api/auth/verify rejects unknown email | PASS | 16 ms |
| API-028 | API - Health & Auth | POST /api/auth/verify activates account and returns bearer token | PASS | 15 ms |
| API-029 | API - Health & Auth | POST /api/auth/register rejects duplicate verified email | PASS | 16 ms |
| API-030 | API - Health & Auth | GET /api/auth/me returns current authenticated user | PASS | 3 ms |
| API-031 | API - Health & Auth | GET /api/auth/me rejects no Authorization header | PASS | 13 ms |
| API-032 | API - Health & Auth | GET /api/auth/me rejects empty Bearer token | PASS | 3 ms |
| API-033 | API - Health & Auth | GET /api/auth/me rejects malformed token | PASS | 13 ms |
| API-034 | API - Health & Auth | GET /api/auth/me rejects random hex token | PASS | 15 ms |
| API-035 | API - Health & Auth | GET /api/auth/me rejects SQL injection token | PASS | 15 ms |
| API-036 | API - Health & Auth | POST /api/auth/login rejects missing body | PASS | 16 ms |
| API-037 | API - Health & Auth | POST /api/auth/login rejects missing password | PASS | 89 ms |
| API-038 | API - Health & Auth | POST /api/auth/login rejects missing email | PASS | 3 ms |
| API-039 | API - Health & Auth | POST /api/auth/login rejects wrong password | PASS | 80 ms |
| API-040 | API - Health & Auth | POST /api/auth/login rejects unknown email | PASS | 14 ms |
| API-041 | API - Health & Auth | POST /api/auth/login rejects case wrong password | PASS | 78 ms |
| API-042 | API - Health & Auth | POST /api/auth/login succeeds with uppercase email and valid password | PASS | 70 ms |
| API-043 | API - Health & Auth | POST /api/auth/logout invalidates active session token | PASS | 7 ms |
| API-044 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #1 | PASS | 16 ms |
| API-045 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #2 | PASS | 16 ms |
| API-046 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #3 | PASS | 15 ms |
| API-047 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #4 | PASS | 14 ms |
| API-048 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #5 | PASS | 17 ms |
| API-049 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #6 | PASS | 16 ms |
| API-050 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #7 | PASS | 16 ms |
| API-051 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #8 | PASS | 14 ms |
| API-052 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #9 | PASS | 16 ms |
| API-053 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #10 | PASS | 16 ms |
| API-054 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #11 | PASS | 15 ms |
| API-055 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #12 | PASS | 16 ms |
| API-056 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #13 | PASS | 17 ms |
| API-057 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #14 | PASS | 15 ms |
| API-058 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #15 | PASS | 14 ms |
| API-059 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #16 | PASS | 16 ms |
| API-060 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #17 | PASS | 2 ms |
| API-061 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #18 | PASS | 11 ms |
| API-062 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #19 | PASS | 16 ms |
| API-063 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #20 | PASS | 16 ms |
| API-064 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #21 | PASS | 4 ms |
| API-065 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #22 | PASS | 13 ms |
| API-066 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #23 | PASS | 15 ms |
| API-067 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #24 | PASS | 15 ms |
| API-068 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #25 | PASS | 16 ms |
| API-069 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #26 | PASS | 2 ms |
| API-070 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #27 | PASS | 13 ms |
| API-071 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #28 | PASS | 15 ms |
| API-072 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #29 | PASS | 16 ms |
| API-073 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #30 | PASS | 2 ms |
| API-074 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #31 | PASS | 15 ms |
| API-075 | API - Tasks & Projects | GET /api/tasks returns 200 and tasks array for UserA | PASS | 18 ms |
| API-076 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=high | PASS | 13 ms |
| API-077 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=med | PASS | 15 ms |
| API-078 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=low | PASS | 17 ms |
| API-079 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=high | PASS | 16 ms |
| API-080 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=med | PASS | 3 ms |
| API-081 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=low | PASS | 3 ms |
| API-082 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=high | PASS | 9 ms |
| API-083 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=med | PASS | 3 ms |
| API-084 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=low | PASS | 13 ms |
| API-085 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=high | PASS | 15 ms |
| API-086 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=med | PASS | 17 ms |
| API-087 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=low | PASS | 16 ms |
| API-088 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=high | PASS | 16 ms |
| API-089 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=med | PASS | 16 ms |
| API-090 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=low | PASS | 3 ms |
| API-091 | API - Tasks & Projects | POST /api/tasks rejects empty body | PASS | 13 ms |
| API-092 | API - Tasks & Projects | POST /api/tasks rejects blank title | PASS | 15 ms |
| API-093 | API - Tasks & Projects | POST /api/tasks rejects invalid dueAt string | PASS | 15 ms |
| API-094 | API - Tasks & Projects | POST /api/tasks rejects invalid dueDate format | PASS | 6 ms |
| API-095 | API - Tasks & Projects | POST /api/tasks rejects dueTime without dueDate | PASS | 10 ms |
| API-096 | API - Tasks & Projects | POST /api/tasks rejects dueDate Feb 30 invalid calendar day | PASS | 16 ms |
| API-097 | API - Tasks & Projects | POST /api/tasks rejects dueTime 25:00 out of range | PASS | 15 ms |
| API-098 | API - Tasks & Projects | POST /api/tasks rejects dueTime 12:99 invalid minute | PASS | 14 ms |
| API-099 | API - Tasks & Projects | POST /api/tasks rejects null title | PASS | 16 ms |
| API-100 | API - Tasks & Projects | POST /api/tasks rejects empty string title | PASS | 16 ms |
| API-101 | API - Tasks & Projects | GET /api/tasks/99 retrieves created task by ID | PASS | 16 ms |
| API-102 | API - Tasks & Projects | GET /api/tasks/100 retrieves created task by ID | PASS | 14 ms |
| API-103 | API - Tasks & Projects | GET /api/tasks/101 retrieves created task by ID | PASS | 16 ms |
| API-104 | API - Tasks & Projects | GET /api/tasks/102 retrieves created task by ID | PASS | 16 ms |
| API-105 | API - Tasks & Projects | GET /api/tasks/103 retrieves created task by ID | PASS | 16 ms |
| API-106 | API - Tasks & Projects | GET /api/tasks/104 retrieves created task by ID | PASS | 14 ms |
| API-107 | API - Tasks & Projects | GET /api/tasks/105 retrieves created task by ID | PASS | 16 ms |
| API-108 | API - Tasks & Projects | GET /api/tasks/106 retrieves created task by ID | PASS | 16 ms |
| API-109 | API - Tasks & Projects | GET /api/tasks/107 retrieves created task by ID | PASS | 16 ms |
| API-110 | API - Tasks & Projects | GET /api/tasks/108 retrieves created task by ID | PASS | 16 ms |
| API-111 | API - Tasks & Projects | GET /api/tasks/99 denies UserB access to UserA task | PASS | 17 ms |
| API-112 | API - Tasks & Projects | DELETE /api/tasks/99 denies UserB deleting UserA task | PASS | 2 ms |
| API-113 | API - Tasks & Projects | GET /api/tasks/100 denies UserB access to UserA task | PASS | 12 ms |
| API-114 | API - Tasks & Projects | DELETE /api/tasks/100 denies UserB deleting UserA task | PASS | 17 ms |
| API-115 | API - Tasks & Projects | GET /api/tasks/101 denies UserB access to UserA task | PASS | 15 ms |
| API-116 | API - Tasks & Projects | DELETE /api/tasks/101 denies UserB deleting UserA task | PASS | 15 ms |
| API-117 | API - Tasks & Projects | GET /api/tasks/102 denies UserB access to UserA task | PASS | 15 ms |
| API-118 | API - Tasks & Projects | DELETE /api/tasks/102 denies UserB deleting UserA task | PASS | 15 ms |
| API-119 | API - Tasks & Projects | GET /api/tasks/103 denies UserB access to UserA task | PASS | 2 ms |
| API-120 | API - Tasks & Projects | DELETE /api/tasks/103 denies UserB deleting UserA task | PASS | 14 ms |
| API-121 | API - Tasks & Projects | PUT /api/tasks/99 marks task done=true | PASS | 16 ms |
| API-122 | API - Tasks & Projects | PUT /api/tasks/99 updates title and priority | PASS | 16 ms |
| API-123 | API - Tasks & Projects | PUT /api/tasks/100 marks task done=true | PASS | 16 ms |
| API-124 | API - Tasks & Projects | PUT /api/tasks/100 updates title and priority | PASS | 2 ms |
| API-125 | API - Tasks & Projects | PUT /api/tasks/101 marks task done=true | PASS | 2 ms |
| API-126 | API - Tasks & Projects | PUT /api/tasks/101 updates title and priority | PASS | 12 ms |
| API-127 | API - Tasks & Projects | PUT /api/tasks/102 marks task done=true | PASS | 16 ms |
| API-128 | API - Tasks & Projects | PUT /api/tasks/102 updates title and priority | PASS | 17 ms |
| API-129 | API - Tasks & Projects | PUT /api/tasks/103 marks task done=true | PASS | 15 ms |
| API-130 | API - Tasks & Projects | PUT /api/tasks/103 updates title and priority | PASS | 15 ms |
| API-131 | API - Tasks & Projects | DELETE /api/tasks/99 deletes UserA task | PASS | 5 ms |
| API-132 | API - Tasks & Projects | GET /api/tasks/99 after delete returns 404 | PASS | 11 ms |
| API-133 | API - Tasks & Projects | DELETE /api/tasks/100 deletes UserA task | PASS | 15 ms |
| API-134 | API - Tasks & Projects | GET /api/tasks/100 after delete returns 404 | PASS | 15 ms |
| API-135 | API - Tasks & Projects | DELETE /api/tasks/101 deletes UserA task | PASS | 17 ms |
| API-136 | API - Tasks & Projects | GET /api/tasks/101 after delete returns 404 | PASS | 15 ms |
| API-137 | API - Tasks & Projects | DELETE /api/tasks/102 deletes UserA task | PASS | 15 ms |
| API-138 | API - Tasks & Projects | GET /api/tasks/102 after delete returns 404 | PASS | 16 ms |
| API-139 | API - Tasks & Projects | DELETE /api/tasks/103 deletes UserA task | PASS | 16 ms |
| API-140 | API - Tasks & Projects | GET /api/tasks/103 after delete returns 404 | PASS | 16 ms |
| API-141 | API - Tasks & Projects | GET /api/projects returns projects array | PASS | 16 ms |
| API-142 | API - Tasks & Projects | POST /api/projects rejects missing name | PASS | 15 ms |
| API-143 | API - Tasks & Projects | POST /api/projects creates project #1 | PASS | 16 ms |
| API-144 | API - Tasks & Projects | GET /api/projects/:id retrieves project #1 | PASS | 2 ms |
| API-145 | API - Tasks & Projects | PUT /api/projects/:id updates project #1 name | PASS | 14 ms |
| API-146 | API - Tasks & Projects | POST /api/projects creates project #2 | PASS | 2 ms |
| API-147 | API - Tasks & Projects | GET /api/projects/:id retrieves project #2 | PASS | 14 ms |
| API-148 | API - Tasks & Projects | PUT /api/projects/:id updates project #2 name | PASS | 16 ms |
| API-149 | API - Tasks & Projects | POST /api/projects creates project #3 | PASS | 16 ms |
| API-150 | API - Tasks & Projects | GET /api/projects/:id retrieves project #3 | PASS | 15 ms |
| API-151 | API - Tasks & Projects | PUT /api/projects/:id updates project #3 name | PASS | 17 ms |
| API-152 | API - Tasks & Projects | POST /api/projects creates project #4 | PASS | 16 ms |
| API-153 | API - Tasks & Projects | GET /api/projects/:id retrieves project #4 | PASS | 15 ms |
| API-154 | API - Tasks & Projects | PUT /api/projects/:id updates project #4 name | PASS | 16 ms |
| API-155 | API - Goals Habits Reminders | GET /api/profile returns user profile object | PASS | 16 ms |
| API-156 | API - Goals Habits Reminders | PUT /api/profile updates jobTitle and company | PASS | 16 ms |
| API-157 | API - Goals Habits Reminders | GET /api/preferences returns user preferences | PASS | 15 ms |
| API-158 | API - Goals Habits Reminders | PUT /api/preferences updates preferences and returns 200 | PASS | 15 ms |
| API-159 | API - Goals Habits Reminders | GET /api/goals returns goals array | PASS | 16 ms |
| API-160 | API - Goals Habits Reminders | POST /api/goals rejects missing title | PASS | 15 ms |
| API-161 | API - Goals Habits Reminders | POST /api/goals creates goal #1 | PASS | 24 ms |
| API-162 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #1 | PASS | 8 ms |
| API-163 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #1 | PASS | 15 ms |
| API-164 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #1 | PASS | 16 ms |
| API-165 | API - Goals Habits Reminders | POST /api/goals creates goal #2 | PASS | 16 ms |
| API-166 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #2 | PASS | 16 ms |
| API-167 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #2 | PASS | 17 ms |
| API-168 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #2 | PASS | 4 ms |
| API-169 | API - Goals Habits Reminders | POST /api/goals creates goal #3 | PASS | 3 ms |
| API-170 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #3 | PASS | 6 ms |
| API-171 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #3 | PASS | 2 ms |
| API-172 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #3 | PASS | 15 ms |
| API-173 | API - Goals Habits Reminders | POST /api/goals creates goal #4 | PASS | 16 ms |
| API-174 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #4 | PASS | 15 ms |
| API-175 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #4 | PASS | 15 ms |
| API-176 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #4 | PASS | 16 ms |
| API-177 | API - Goals Habits Reminders | GET /api/habits returns habits array | PASS | 16 ms |
| API-178 | API - Goals Habits Reminders | POST /api/habits rejects missing title | PASS | 17 ms |
| API-179 | API - Goals Habits Reminders | POST /api/habits creates habit #1 | PASS | 16 ms |
| API-180 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #1 | PASS | 14 ms |
| API-181 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #1 | PASS | 14 ms |
| API-182 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #1 | PASS | 16 ms |
| API-183 | API - Goals Habits Reminders | POST /api/habits creates habit #2 | PASS | 16 ms |
| API-184 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #2 | PASS | 15 ms |
| API-185 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #2 | PASS | 15 ms |
| API-186 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #2 | PASS | 15 ms |
| API-187 | API - Goals Habits Reminders | POST /api/habits creates habit #3 | PASS | 17 ms |
| API-188 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #3 | PASS | 17 ms |
| API-189 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #3 | PASS | 14 ms |
| API-190 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #3 | PASS | 15 ms |
| API-191 | API - Goals Habits Reminders | POST /api/habits creates habit #4 | PASS | 16 ms |
| API-192 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #4 | PASS | 16 ms |
| API-193 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #4 | PASS | 15 ms |
| API-194 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #4 | PASS | 16 ms |
| API-195 | API - Goals Habits Reminders | GET /api/reminders returns reminders array | PASS | 16 ms |
| API-196 | API - Goals Habits Reminders | POST /api/reminders rejects missing title | PASS | 15 ms |
| API-197 | API - Goals Habits Reminders | POST /api/reminders creates reminder #1 | PASS | 16 ms |
| API-198 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 off | PASS | 15 ms |
| API-199 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 back on | PASS | 16 ms |
| API-200 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #1 | PASS | 15 ms |
| API-201 | API - Goals Habits Reminders | POST /api/reminders creates reminder #2 | PASS | 16 ms |
| API-202 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 off | PASS | 15 ms |
| API-203 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 back on | PASS | 16 ms |
| API-204 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #2 | PASS | 14 ms |
| API-205 | API - Goals Habits Reminders | POST /api/reminders creates reminder #3 | PASS | 16 ms |
| API-206 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 off | PASS | 15 ms |
| API-207 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 back on | PASS | 17 ms |
| API-208 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #3 | PASS | 14 ms |
| API-209 | API - Goals Habits Reminders | POST /api/reminders creates reminder #4 | PASS | 15 ms |
| API-210 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 off | PASS | 16 ms |
| API-211 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 back on | PASS | 19 ms |
| API-212 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #4 | PASS | 12 ms |
| API-213 | API - Goals Habits Reminders | DELETE /api/reminders/999999 returns 404 | PASS | 15 ms |
| API-214 | API - Goals Habits Reminders | DELETE /api/projects/:id deletes first test project | PASS | 16 ms |
| API-215 | API - Team AI & Search | GET /api/team returns members and invites | PASS | 17 ms |
| API-216 | API - Team AI & Search | POST /api/team/invite rejects missing email | PASS | 15 ms |
| API-217 | API - Team AI & Search | POST /api/team/invite invites teammate #1 | PASS | 16 ms |
| API-218 | API - Team AI & Search | POST /api/team/invite invites teammate #2 | PASS | 16 ms |
| API-219 | API - Team AI & Search | POST /api/team/invite invites teammate #3 | PASS | 15 ms |
| API-220 | API - Team AI & Search | POST /api/team/invite invites teammate #4 | PASS | 16 ms |
| API-221 | API - Team AI & Search | POST /api/team/invite invites teammate #5 | PASS | 15 ms |
| API-222 | API - Team AI & Search | GET /api/notifications returns notifications array | PASS | 2 ms |
| API-223 | API - Team AI & Search | POST /api/notifications/clear marks notifications cleared | PASS | 13 ms |
| API-224 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #1) | PASS | 3 ms |
| API-225 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #2) | PASS | 3 ms |
| API-226 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #3) | PASS | 11 ms |
| API-227 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #4) | PASS | 16 ms |
| API-228 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #5) | PASS | 15 ms |
| API-229 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #6) | PASS | 16 ms |
| API-230 | API - Team AI & Search | GET /api/search?q=API returns structured search results | PASS | 16 ms |
| API-231 | API - Team AI & Search | GET /api/search?q=Work returns structured search results | PASS | 14 ms |
| API-232 | API - Team AI & Search | GET /api/search?q=Meeting returns structured search results | PASS | 16 ms |
| API-233 | API - Team AI & Search | GET /api/search?q=Health returns structured search results | PASS | 16 ms |
| API-234 | API - Team AI & Search | GET /api/search?q=Learning returns structured search results | PASS | 16 ms |
| API-235 | API - Team AI & Search | GET /api/search?q=Project returns structured search results | PASS | 16 ms |
| API-236 | API - Team AI & Search | GET /api/search?q=nonexistent_xyz_999 returns structured search results | PASS | 15 ms |
| API-237 | API - Team AI & Search | GET /api/search?q= returns structured search results | PASS | 15 ms |
| API-238 | API - Team AI & Search | POST /api/ai/chat rejects empty message | PASS | 15 ms |
| API-239 | API - Team AI & Search | POST /api/ai/chat processes prompt "What tasks do I have today?" | PASS | 17 ms |
| API-240 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show high priority tasks" | PASS | 16 ms |
| API-241 | API - Team AI & Search | POST /api/ai/chat processes prompt "Summarize my open tasks" | PASS | 15 ms |
| API-242 | API - Team AI & Search | POST /api/ai/chat processes prompt "List my projects" | PASS | 15 ms |
| API-243 | API - Team AI & Search | POST /api/ai/chat processes prompt "How many tasks are completed?" | PASS | 15 ms |
| API-244 | API - Team AI & Search | POST /api/ai/chat processes prompt "Help me prioritize my day" | PASS | 16 ms |
| API-245 | API - Team AI & Search | POST /api/ai/chat processes prompt "Add a task to review docs tomorrow" | PASS | 15 ms |
| API-246 | API - Team AI & Search | POST /api/ai/chat processes prompt "What is my productivity score?" | PASS | 17 ms |
| API-247 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show overdue tasks" | PASS | 2 ms |
| API-248 | API - Team AI & Search | POST /api/ai/chat processes prompt "Suggest focus blocks" | PASS | 13 ms |
| API-249 | API - Team AI & Search | GET /api/dashboard consistency check #1 | PASS | 16 ms |
| API-250 | API - Team AI & Search | GET /api/dashboard consistency check #2 | PASS | 3 ms |
| API-251 | API - Team AI & Search | GET /api/dashboard consistency check #3 | PASS | 13 ms |
| API-252 | API - Team AI & Search | GET /api/dashboard consistency check #4 | PASS | 15 ms |
| API-253 | API - Team AI & Search | GET /api/dashboard consistency check #5 | PASS | 16 ms |
| API-254 | API - Team AI & Search | GET /api/dashboard consistency check #6 | PASS | 15 ms |
| API-255 | API - Team AI & Search | GET /api/dashboard consistency check #7 | PASS | 3 ms |
| API-256 | API - Team AI & Search | GET /api/dashboard consistency check #8 | PASS | 15 ms |
| API-257 | API - Team AI & Search | GET /api/dashboard consistency check #9 | PASS | 14 ms |
| API-258 | API - Team AI & Search | GET /api/dashboard consistency check #10 | PASS | 16 ms |
| API-259 | API - Team AI & Search | GET /api/dashboard consistency check #11 | PASS | 17 ms |
| API-260 | API - Team AI & Search | GET /api/dashboard consistency check #12 | PASS | 14 ms |
| API-261 | API - Validation & Security | GET /api/profile without token returns 401 Unauthorized | PASS | 16 ms |
| API-262 | API - Validation & Security | PUT /api/profile without token returns 401 Unauthorized | PASS | 15 ms |
| API-263 | API - Validation & Security | GET /api/preferences without token returns 401 Unauthorized | PASS | 16 ms |
| API-264 | API - Validation & Security | PUT /api/preferences without token returns 401 Unauthorized | PASS | 3 ms |
| API-265 | API - Validation & Security | GET /api/tasks without token returns 401 Unauthorized | PASS | 13 ms |
| API-266 | API - Validation & Security | POST /api/tasks without token returns 401 Unauthorized | PASS | 16 ms |
| API-267 | API - Validation & Security | GET /api/tasks/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-268 | API - Validation & Security | PUT /api/tasks/1 without token returns 401 Unauthorized | PASS | 18 ms |
| API-269 | API - Validation & Security | DELETE /api/tasks/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-270 | API - Validation & Security | GET /api/projects without token returns 401 Unauthorized | PASS | 16 ms |
| API-271 | API - Validation & Security | POST /api/projects without token returns 401 Unauthorized | PASS | 2 ms |
| API-272 | API - Validation & Security | GET /api/projects/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-273 | API - Validation & Security | PUT /api/projects/1 without token returns 401 Unauthorized | PASS | 2 ms |
| API-274 | API - Validation & Security | DELETE /api/projects/1 without token returns 401 Unauthorized | PASS | 13 ms |
| API-275 | API - Validation & Security | GET /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-276 | API - Validation & Security | POST /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-277 | API - Validation & Security | PUT /api/goals/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-278 | API - Validation & Security | DELETE /api/goals/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-279 | API - Validation & Security | GET /api/habits without token returns 401 Unauthorized | PASS | 15 ms |
| API-280 | API - Validation & Security | POST /api/habits without token returns 401 Unauthorized | PASS | 17 ms |
| API-281 | API - Validation & Security | PUT /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-282 | API - Validation & Security | DELETE /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-283 | API - Validation & Security | GET /api/reminders without token returns 401 Unauthorized | PASS | 15 ms |
| API-284 | API - Validation & Security | POST /api/reminders without token returns 401 Unauthorized | PASS | 2 ms |
| API-285 | API - Validation & Security | PUT /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-286 | API - Validation & Security | DELETE /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-287 | API - Validation & Security | GET /api/team without token returns 401 Unauthorized | PASS | 2 ms |
| API-288 | API - Validation & Security | POST /api/team/invite without token returns 401 Unauthorized | PASS | 15 ms |
| API-289 | API - Validation & Security | GET /api/notifications without token returns 401 Unauthorized | PASS | 15 ms |
| API-290 | API - Validation & Security | POST /api/notifications/clear without token returns 401 Unauthorized | PASS | 17 ms |
| API-291 | API - Validation & Security | GET /api/dashboard without token returns 401 Unauthorized | PASS | 14 ms |
| API-292 | API - Validation & Security | GET /api/search?q=test without token returns 401 Unauthorized | PASS | 16 ms |
| API-293 | API - Validation & Security | POST /api/ai/chat without token returns 401 Unauthorized | PASS | 2 ms |
| API-294 | API - Validation & Security | GET /api/unknown-route returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-295 | API - Validation & Security | GET /api/v2/tasks returns 404 NOT_FOUND JSON | PASS | 16 ms |
| API-296 | API - Validation & Security | GET /api/admin/users returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-297 | API - Validation & Security | GET /api/debug/env returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-298 | API - Validation & Security | GET /api/metrics returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-299 | API - Validation & Security | GET /api/graphql returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-300 | API - Validation & Security | Malformed JSON body returns 400 Bad Request without stack trace | PASS | 19 ms |
| API-301 | API - Validation & Security | Oversized payload (>10kb) is rejected with 413 Payload Too Large | PASS | 4 ms |
| API-302 | API - Validation & Security | SQLite parameter safety check #1 with SQL metacharacters in search | PASS | 10 ms |
| API-303 | API - Validation & Security | SQLite parameter safety check #2 with SQL metacharacters in search | PASS | 16 ms |
| API-304 | API - Validation & Security | SQLite parameter safety check #3 with SQL metacharacters in search | PASS | 15 ms |
| API-305 | API - Validation & Security | SQLite parameter safety check #4 with SQL metacharacters in search | PASS | 16 ms |

</details>

📊 **Excel Report Artifact:** `voiceai-test-report.xlsx` — [View Workflow Run & Artifacts](Local Run)

_Job summary generated at run-time (2026-12-14T18:35:00.673Z)_
# VoiceAI Test Execution Dashboard

## 📈 Overall Metrics
| Test Suite | Total | Passed | Failed | Success Rate | Status |
| --- | --- | --- | --- | --- | --- |
| Selenium E2E | 330 | 330 | 0 | 100.0% | 🟢 PASSED |
| API Integration | 305 | 305 | 0 | 100.0% | 🟢 PASSED |
| Load & Performance | 100 | 100 | 0 | 100% | 🟢 PASSED |
| Vulnerability Testing | 10 | 6 | 0 (4 warn) | 100.0% | 🟢 PASSED |

## ⚡ Load & Performance Testing
| Performance Metric | Value |
| --- | --- |
| Target Endpoint | http://localhost:4000/api/health |
| Total Requests | 100 |
| Successful Requests | 100 (100% success) |
| Error Rate | 0% |
| Throughput (Req/Sec) | 684.93 req/s |
| Average Latency | 9.4 ms |
| Min / Max Latency | 3 ms / 78 ms |
| P50 / P90 / P99 Latency | 6 ms / 20 ms / 33 ms |
| Status | 🟢 PASSED |

## 🛡️ Vulnerability Findings by Severity
| Severity | Count |
| --- | --- |
| Critical | 0 |
| High | 0 |
| Medium | 0 |
| Low | 4 |
| Info | 6 |

<details><summary>🔍 View All 330 Selenium E2E Test Cases (🟢 PASSED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| TC-001 | Splash & Onboarding | Splash page loads with HTTP document readyState complete | PASS | 1156 ms |
| TC-002 | Splash & Onboarding | Splash page renders VoiceAI branding text | PASS | 110 ms |
| TC-003 | Splash & Onboarding | Document title is non-empty on splash screen | PASS | 4 ms |
| TC-004 | Splash & Onboarding | Onboarding 1 renders heading and Next/Get Started action | PASS | 125 ms |
| TC-005 | Splash & Onboarding | Onboarding 2 renders distinct content | PASS | 111 ms |
| TC-006 | Splash & Onboarding | Onboarding 3 renders distinct content | PASS | 114 ms |
| TC-007 | Splash & Onboarding | Onboarding 1 Next button advances to Onboarding 2 | PASS | 149 ms |
| TC-008 | Splash & Onboarding | Onboarding 2 Next button advances to Onboarding 3 | PASS | 131 ms |
| TC-009 | Splash & Onboarding | Onboarding 3 primary CTA navigates to /login or /register | PASS | 354 ms |
| TC-010 | Splash & Onboarding | Onboarding 1 Skip button navigates directly to /login | PASS | 140 ms |
| TC-011 | Splash & Onboarding | Route / renders with zero console errors | PASS | 97 ms |
| TC-012 | Splash & Onboarding | Route / has no horizontal overflow at 1440px | PASS | 91 ms |
| TC-013 | Splash & Onboarding | Route / has no horizontal overflow at 390px mobile | PASS | 450 ms |
| TC-014 | Splash & Onboarding | Route /onboarding-1 renders with zero console errors | PASS | 97 ms |
| TC-015 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 1440px | PASS | 124 ms |
| TC-016 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 390px mobile | PASS | 467 ms |
| TC-017 | Splash & Onboarding | Route /onboarding-2 renders with zero console errors | PASS | 95 ms |
| TC-018 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 1440px | PASS | 110 ms |
| TC-019 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 390px mobile | PASS | 460 ms |
| TC-020 | Splash & Onboarding | Route /onboarding-3 renders with zero console errors | PASS | 97 ms |
| TC-021 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 1440px | PASS | 107 ms |
| TC-022 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 390px mobile | PASS | 473 ms |
| TC-023 | Splash & Onboarding | Unknown route redirects to splash / | PASS | 161 ms |
| TC-024 | Splash & Onboarding | Splash auto-redirect or CTA moves user off / | PASS | 297 ms |
| TC-025 | Auth & Login | Login page renders Welcome back heading | PASS | 103 ms |
| TC-026 | Auth & Login | Login page renders Email input with placeholder you@example.com | PASS | 15 ms |
| TC-027 | Auth & Login | Login page renders Password input masked by default | PASS | 8 ms |
| TC-028 | Auth & Login | Password visibility toggle switches type to text and back | PASS | 60 ms |
| TC-029 | Auth & Login | Login rejects empty email and empty password | PASS | 183 ms |
| TC-030 | Auth & Login | Login rejects email-only submission without password | PASS | 265 ms |
| TC-031 | Auth & Login | Login rejects password-only submission without email | PASS | 252 ms |
| TC-032 | Auth & Login | Login rejects whitespace-only email | PASS | 319 ms |
| TC-033 | Auth & Login | Login rejects invalid/unknown credentials (nonexistent1@example.com) | PASS | 340 ms |
| TC-034 | Auth & Login | Login rejects invalid/unknown credentials (unknown.user@test.org) | PASS | 324 ms |
| TC-035 | Auth & Login | Login rejects invalid/unknown credentials (no-such-account@domain.com) | PASS | 315 ms |
| TC-036 | Auth & Login | Login rejects invalid/unknown credentials (invalidformat) | PASS | 348 ms |
| TC-037 | Auth & Login | Login rejects invalid/unknown credentials (test@) | PASS | 372 ms |
| TC-038 | Auth & Login | Login rejects invalid/unknown credentials (@example.com) | PASS | 350 ms |
| TC-039 | Auth & Login | Login rejects invalid/unknown credentials (sql" OR 1=1--@evil.com) | PASS | 365 ms |
| TC-040 | Auth & Login | Login rejects invalid/unknown credentials (xss<script>@evil.com) | PASS | 323 ms |
| TC-041 | Auth & Login | Pressing Enter in password input triggers login submission | PASS | 472 ms |
| TC-042 | Auth & Login | Forgot Password link navigates to /forgot-password | PASS | 211 ms |
| TC-043 | Auth & Login | Forgot Password page renders reset UI cleanly | PASS | 93 ms |
| TC-044 | Auth & Login | Sign Up link on login navigates to /register | PASS | 183 ms |
| TC-045 | Auth & Login | Register page renders Create Account heading | PASS | 98 ms |
| TC-046 | Auth & Login | Register rejects empty First and Last Name | PASS | 189 ms |
| TC-047 | Auth & Login | Register rejects missing Last Name | PASS | 266 ms |
| TC-048 | Auth & Login | Register rejects malformed email "plainaddress" | PASS | 360 ms |
| TC-049 | Auth & Login | Register rejects malformed email "a@b" | PASS | 359 ms |
| TC-050 | Auth & Login | Register rejects malformed email "a@b." | PASS | 402 ms |
| TC-051 | Auth & Login | Register rejects malformed email "@domain.com" | PASS | 376 ms |
| TC-052 | Auth & Login | Register rejects malformed email "user name@example.com" | PASS | 379 ms |
| TC-053 | Auth & Login | Register rejects malformed email "user@domain" | PASS | 379 ms |
| TC-054 | Auth & Login | Register rejects short password (1 chars < 8) | PASS | 429 ms |
| TC-055 | Auth & Login | Register rejects short password (3 chars < 8) | PASS | 403 ms |
| TC-056 | Auth & Login | Register rejects short password (6 chars < 8) | PASS | 424 ms |
| TC-057 | Auth & Login | Register rejects short password (7 chars < 8) | PASS | 441 ms |
| TC-058 | Auth & Login | Register rejects mismatched Confirm Password | PASS | 472 ms |
| TC-059 | Auth & Login | Register Sign In link returns to /login | PASS | 188 ms |
| TC-060 | Auth & Login | Direct visit to /otp-verify without email state redirects to /register | PASS | 93 ms |
| TC-061 | Auth & Login | Valid registration submits to backend and routes to /otp-verify with 6-digit demo code | PASS | 483 ms |
| TC-062 | Auth & Login | OTP Verify rejects incomplete (< 6 digits) code | PASS | 120 ms |
| TC-063 | Auth & Login | OTP Verify rejects wrong 6-digit code | PASS | 471 ms |
| TC-064 | Auth & Login | OTP Resend generates a new verification code | PASS | 252 ms |
| TC-065 | Auth & Login | Valid OTP verifies account and redirects to /profile-setup | PASS | 369 ms |
| TC-066 | Auth & Login | Duplicate email registration is rejected by backend | PASS | 531 ms |
| TC-067 | Auth & Login | Verified user can sign in with valid email and password | PASS | 415 ms |
| TC-068 | Auth & Login | Authenticated user visiting /login redirects to /home | PASS | 119 ms |
| TC-069 | Auth & Login | Authenticated user visiting /register redirects to /home | PASS | 115 ms |
| TC-070 | Auth & Login | Verified user wrong password is rejected | PASS | 340 ms |
| TC-071 | Auth & Login | Login email input retains typed value before submit | PASS | 166 ms |
| TC-072 | Auth & Login | Login email trims or accepts uppercase email during sign in | PASS | 316 ms |
| TC-073 | Auth & Login | Auth token persists across page reload on /home | PASS | 342 ms |
| TC-074 | Auth & Login | Auth token stored in localStorage after sign in | PASS | 5 ms |
| TC-075 | Auth & Login | Sign Out from Settings clears session and redirects to /login | PASS | 196 ms |
| TC-076 | Auth & Login | After Sign Out, navigating back to /home redirects to /login | PASS | 95 ms |
| TC-077 | Auth & Login | Register password input masks characters with type="password" | PASS | 98 ms |
| TC-078 | Auth & Login | Register confirm password input masks characters with type="password" | PASS | 7 ms |
| TC-079 | Auth & Login | Register displays Terms of Service and Privacy Policy notice | PASS | 4 ms |
| TC-080 | Auth & Login | Login split layout displays brand headline on desktop | PASS | 95 ms |
| TC-081 | Auth & Login | Register split layout displays brand headline on desktop | PASS | 95 ms |
| TC-082 | Auth & Login | Sign In button is enabled initially on /login | PASS | 100 ms |
| TC-083 | Auth & Login | Create Account button is enabled initially on /register | PASS | 94 ms |
| TC-084 | Auth & Login | Login clears previous error message on next valid attempt | PASS | 449 ms |
| TC-085 | Auth & Login | Re-signing out cleanly returns to /login | PASS | 198 ms |
| TC-086 | Auth & Login | Login rejects malformed or unknown identifier "a@b.c" | PASS | 323 ms |
| TC-087 | Auth & Login | Login rejects malformed or unknown identifier "no-at-symbol.com" | PASS | 321 ms |
| TC-088 | Auth & Login | Login rejects malformed or unknown identifier "missing-tld@domain" | PASS | 336 ms |
| TC-089 | Auth & Login | Login rejects malformed or unknown identifier "double..dot@example.com" | PASS | 314 ms |
| TC-090 | Auth & Login | Login rejects malformed or unknown identifier "spaces in@example.com" | PASS | 309 ms |
| TC-091 | Auth & Login | Login rejects malformed or unknown identifier "trailingdot@example.com." | PASS | 332 ms |
| TC-092 | Auth & Login | Login rejects malformed or unknown identifier "leadingdot.@example.com" | PASS | 316 ms |
| TC-093 | Auth & Login | Login rejects malformed or unknown identifier "bad!#char@domain" | PASS | 307 ms |
| TC-094 | Auth & Login | Login rejects malformed or unknown identifier "12345" | PASS | 311 ms |
| TC-095 | Auth & Login | Login rejects malformed or unknown identifier "onlynumbers999" | PASS | 333 ms |
| TC-096 | Auth Guards | Unauthenticated access to /profile-setup redirects to /login | PASS | 95 ms |
| TC-097 | Auth Guards | Unauthenticated access to /permissions redirects to /login | PASS | 92 ms |
| TC-098 | Auth Guards | Unauthenticated access to /home redirects to /login | PASS | 111 ms |
| TC-099 | Auth Guards | Unauthenticated access to /voice redirects to /login | PASS | 96 ms |
| TC-100 | Auth Guards | Unauthenticated access to /tasks redirects to /login | PASS | 108 ms |
| TC-101 | Auth Guards | Unauthenticated access to /create-task redirects to /login | PASS | 93 ms |
| TC-102 | Auth Guards | Unauthenticated access to /task-detail redirects to /login | PASS | 95 ms |
| TC-103 | Auth Guards | Unauthenticated access to /edit-task redirects to /login | PASS | 94 ms |
| TC-104 | Auth Guards | Unauthenticated access to /calendar redirects to /login | PASS | 95 ms |
| TC-105 | Auth Guards | Unauthenticated access to /notifications redirects to /login | PASS | 92 ms |
| TC-106 | Auth Guards | Unauthenticated access to /search redirects to /login | PASS | 112 ms |
| TC-107 | Auth Guards | Unauthenticated access to /ai-insights redirects to /login | PASS | 91 ms |
| TC-108 | Auth Guards | Unauthenticated access to /focus-mode redirects to /login | PASS | 94 ms |
| TC-109 | Auth Guards | Unauthenticated access to /team redirects to /login | PASS | 92 ms |
| TC-110 | Auth Guards | Unauthenticated access to /invite-team redirects to /login | PASS | 95 ms |
| TC-111 | Auth Guards | Unauthenticated access to /team-member redirects to /login | PASS | 94 ms |
| TC-112 | Auth Guards | Unauthenticated access to /projects redirects to /login | PASS | 98 ms |
| TC-113 | Auth Guards | Unauthenticated access to /project-detail redirects to /login | PASS | 108 ms |
| TC-114 | Auth Guards | Unauthenticated access to /create-project redirects to /login | PASS | 94 ms |
| TC-115 | Auth Guards | Unauthenticated access to /analytics redirects to /login | PASS | 94 ms |
| TC-116 | Auth Guards | Unauthenticated access to /productivity-report redirects to /login | PASS | 95 ms |
| TC-117 | Auth Guards | Unauthenticated access to /goals redirects to /login | PASS | 110 ms |
| TC-118 | Auth Guards | Unauthenticated access to /create-goal redirects to /login | PASS | 92 ms |
| TC-119 | Auth Guards | Unauthenticated access to /habits redirects to /login | PASS | 111 ms |
| TC-120 | Auth Guards | Unauthenticated access to /reminders redirects to /login | PASS | 110 ms |
| TC-121 | Auth Guards | Unauthenticated access to /create-reminder redirects to /login | PASS | 110 ms |
| TC-122 | Auth Guards | Unauthenticated access to /voice-commands redirects to /login | PASS | 124 ms |
| TC-123 | Auth Guards | Unauthenticated access to /ai-chat redirects to /login | PASS | 107 ms |
| TC-124 | Auth Guards | Unauthenticated access to /settings redirects to /login | PASS | 95 ms |
| TC-125 | Auth Guards | Unauthenticated access to /profile redirects to /login | PASS | 96 ms |
| TC-126 | Auth Guards | Unauthenticated access to /edit-profile redirects to /login | PASS | 108 ms |
| TC-127 | Auth Guards | Unauthenticated access to /appearance redirects to /login | PASS | 95 ms |
| TC-128 | Auth Guards | Unauthenticated access to /notification-settings redirects to /login | PASS | 90 ms |
| TC-129 | Auth Guards | Unauthenticated access to /privacy redirects to /login | PASS | 98 ms |
| TC-130 | Auth Guards | Unauthenticated access to /security redirects to /login | PASS | 93 ms |
| TC-131 | Auth Guards | Unauthenticated access to /integrations redirects to /login | PASS | 109 ms |
| TC-132 | Auth Guards | Unauthenticated access to /premium redirects to /login | PASS | 110 ms |
| TC-133 | Auth Guards | Unauthenticated access to /task-complete redirects to /login | PASS | 108 ms |
| TC-134 | Auth Guards | Public route /help is accessible without authentication | PASS | 108 ms |
| TC-135 | Auth Guards | Public route /faq is accessible without authentication | PASS | 97 ms |
| TC-136 | Auth Guards | Public route /about is accessible without authentication | PASS | 108 ms |
| TC-137 | Auth Guards | Public route /offline is accessible without authentication | PASS | 95 ms |
| TC-138 | Auth Guards | Public route /forgot-password is accessible without authentication | PASS | 93 ms |
| TC-139 | Auth Guards | Public route /register is accessible without authentication | PASS | 97 ms |
| TC-140 | Navigation & Layout | Desktop shell renders Sidebar navigation on /home | PASS | 99 ms |
| TC-141 | Navigation & Layout | Desktop shell renders HeaderBar on /home | PASS | 10 ms |
| TC-142 | Navigation & Layout | Authenticated route /home renders "Total Tasks" | PASS | 96 ms |
| TC-143 | Navigation & Layout | Route /home has zero horizontal overflow at 1440x900 | PASS | 92 ms |
| TC-144 | Navigation & Layout | Authenticated route /tasks renders "My Tasks" | PASS | 94 ms |
| TC-145 | Navigation & Layout | Route /tasks has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-146 | Navigation & Layout | Authenticated route /voice renders "Voice" | PASS | 126 ms |
| TC-147 | Navigation & Layout | Route /voice has zero horizontal overflow at 1440x900 | PASS | 90 ms |
| TC-148 | Navigation & Layout | Authenticated route /calendar renders "Calendar" | PASS | 108 ms |
| TC-149 | Navigation & Layout | Route /calendar has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-150 | Navigation & Layout | Authenticated route /projects renders "Projects" | PASS | 92 ms |
| TC-151 | Navigation & Layout | Route /projects has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-152 | Navigation & Layout | Authenticated route /goals renders "Goals" | PASS | 91 ms |
| TC-153 | Navigation & Layout | Route /goals has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-154 | Navigation & Layout | Authenticated route /habits renders "Habits" | PASS | 135 ms |
| TC-155 | Navigation & Layout | Route /habits has zero horizontal overflow at 1440x900 | PASS | 95 ms |
| TC-156 | Navigation & Layout | Authenticated route /reminders renders "Reminders" | PASS | 91 ms |
| TC-157 | Navigation & Layout | Route /reminders has zero horizontal overflow at 1440x900 | PASS | 95 ms |
| TC-158 | Navigation & Layout | Authenticated route /focus-mode renders "Focus" | PASS | 109 ms |
| TC-159 | Navigation & Layout | Route /focus-mode has zero horizontal overflow at 1440x900 | PASS | 93 ms |
| TC-160 | Navigation & Layout | Authenticated route /analytics renders "Analytics" | PASS | 94 ms |
| TC-161 | Navigation & Layout | Route /analytics has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-162 | Navigation & Layout | Authenticated route /productivity-report renders "Productivity" | PASS | 90 ms |
| TC-163 | Navigation & Layout | Route /productivity-report has zero horizontal overflow at 1440x900 | PASS | 95 ms |
| TC-164 | Navigation & Layout | Authenticated route /ai-insights renders "Insights" | PASS | 95 ms |
| TC-165 | Navigation & Layout | Route /ai-insights has zero horizontal overflow at 1440x900 | PASS | 112 ms |
| TC-166 | Navigation & Layout | Authenticated route /ai-chat renders "AI" | PASS | 93 ms |
| TC-167 | Navigation & Layout | Route /ai-chat has zero horizontal overflow at 1440x900 | PASS | 112 ms |
| TC-168 | Navigation & Layout | Authenticated route /team renders "Team" | PASS | 106 ms |
| TC-169 | Navigation & Layout | Route /team has zero horizontal overflow at 1440x900 | PASS | 94 ms |
| TC-170 | Navigation & Layout | Authenticated route /settings renders "Settings" | PASS | 108 ms |
| TC-171 | Navigation & Layout | Route /settings has zero horizontal overflow at 1440x900 | PASS | 97 ms |
| TC-172 | Navigation & Layout | Mobile viewport (390x844) renders /home without horizontal overflow | PASS | 486 ms |
| TC-173 | Navigation & Layout | Tablet viewport (768x1024) renders /home without horizontal overflow | PASS | 159 ms |
| TC-174 | Navigation & Layout | Mobile viewport (390x844) renders /tasks without horizontal overflow | PASS | 466 ms |
| TC-175 | Navigation & Layout | Tablet viewport (768x1024) renders /settings without horizontal overflow | PASS | 123 ms |
| TC-176 | Tasks CRUD | Create Task screen renders Task Title, Date, Time, Priority, Category | PASS | 131 ms |
| TC-177 | Tasks CRUD | Create Task rejects empty Task Title | PASS | 185 ms |
| TC-178 | Tasks CRUD | Create Task rejects Time without Date | PASS | 292 ms |
| TC-179 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=High | PASS | 447 ms |
| TC-180 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Medium | PASS | 469 ms |
| TC-181 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Low | PASS | 488 ms |
| TC-182 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=High | PASS | 453 ms |
| TC-183 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Medium | PASS | 450 ms |
| TC-184 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Low | PASS | 486 ms |
| TC-185 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=High | PASS | 468 ms |
| TC-186 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Medium | PASS | 455 ms |
| TC-187 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Low | PASS | 454 ms |
| TC-188 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=High | PASS | 469 ms |
| TC-189 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Medium | PASS | 480 ms |
| TC-190 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Low | PASS | 453 ms |
| TC-191 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=High | PASS | 452 ms |
| TC-192 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Medium | PASS | 470 ms |
| TC-193 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Low | PASS | 439 ms |
| TC-194 | Tasks CRUD | Create Task with explicit Date and Time stores timestamp and renders on Tasks | PASS | 344 ms |
| TC-195 | Tasks CRUD | Create Task voice mic toggle shows listening banner | PASS | 153 ms |
| TC-196 | Tasks CRUD | Created task "Sel Work High 8027" appears in /tasks list | PASS | 118 ms |
| TC-197 | Tasks CRUD | Created task "Sel Work Medium 8474" appears in /tasks list | PASS | 92 ms |
| TC-198 | Tasks CRUD | Created task "Sel Work Low 8943" appears in /tasks list | PASS | 95 ms |
| TC-199 | Tasks CRUD | Created task "Sel Personal High 9431" appears in /tasks list | PASS | 92 ms |
| TC-200 | Tasks CRUD | Created task "Sel Personal Medium 9884" appears in /tasks list | PASS | 93 ms |
| TC-201 | Tasks CRUD | Created task "Sel Personal Low 0334" appears in /tasks list | PASS | 96 ms |
| TC-202 | Tasks CRUD | Created task "Sel Meeting High 0820" appears in /tasks list | PASS | 94 ms |
| TC-203 | Tasks CRUD | Created task "Sel Meeting Medium 1288" appears in /tasks list | PASS | 126 ms |
| TC-204 | Tasks CRUD | Created task "Sel Meeting Low 1743" appears in /tasks list | PASS | 109 ms |
| TC-205 | Tasks CRUD | Created task "Sel Health High 2197" appears in /tasks list | PASS | 97 ms |
| TC-206 | Tasks CRUD | Task Dashboard filter tab "all" switches active filter | PASS | 204 ms |
| TC-207 | Tasks CRUD | Task Dashboard filter tab "today" switches active filter | PASS | 185 ms |
| TC-208 | Tasks CRUD | Task Dashboard filter tab "upcoming" switches active filter | PASS | 190 ms |
| TC-209 | Tasks CRUD | Task Dashboard filter tab "overdue" switches active filter | PASS | 203 ms |
| TC-210 | Tasks CRUD | Task Dashboard filter tab "done" switches active filter | PASS | 186 ms |
| TC-211 | Tasks CRUD | Task Dashboard search box filters tasks by title | PASS | 184 ms |
| TC-212 | Tasks CRUD | Task Dashboard search box hides non-matching tasks | PASS | 256 ms |
| TC-213 | Tasks CRUD | Add Task button on /tasks navigates to /create-task | PASS | 217 ms |
| TC-214 | Tasks CRUD | Clicking a task opens /task-detail | PASS | 182 ms |
| TC-215 | Tasks CRUD | Edit Task updates task title and persists | PASS | 533 ms |
| TC-216 | Tasks CRUD | Task persistence check #1 after page reload on /tasks | PASS | 126 ms |
| TC-217 | Tasks CRUD | Task persistence check #2 after page reload on /tasks | PASS | 95 ms |
| TC-218 | Tasks CRUD | Task persistence check #3 after page reload on /tasks | PASS | 121 ms |
| TC-219 | Tasks CRUD | Task persistence check #4 after page reload on /tasks | PASS | 97 ms |
| TC-220 | Tasks CRUD | Task persistence check #5 after page reload on /tasks | PASS | 94 ms |
| TC-221 | Tasks CRUD | Task persistence check #6 after page reload on /tasks | PASS | 93 ms |
| TC-222 | Tasks CRUD | Task persistence check #7 after page reload on /tasks | PASS | 94 ms |
| TC-223 | Tasks CRUD | Task persistence check #8 after page reload on /tasks | PASS | 93 ms |
| TC-224 | Tasks CRUD | Task persistence check #9 after page reload on /tasks | PASS | 93 ms |
| TC-225 | Tasks CRUD | Task persistence check #10 after page reload on /tasks | PASS | 95 ms |
| TC-226 | Tasks CRUD | Task persistence check #11 after page reload on /tasks | PASS | 110 ms |
| TC-227 | Tasks CRUD | Task persistence check #12 after page reload on /tasks | PASS | 109 ms |
| TC-228 | Tasks CRUD | Task persistence check #13 after page reload on /tasks | PASS | 110 ms |
| TC-229 | Tasks CRUD | Task persistence check #14 after page reload on /tasks | PASS | 92 ms |
| TC-230 | Workspace Modules | Projects List renders heading and + New Project button | PASS | 99 ms |
| TC-231 | Workspace Modules | New Project button navigates to /create-project | PASS | 106 ms |
| TC-232 | Workspace Modules | Create Project #1 and verify it appears in Projects List | PASS | 241 ms |
| TC-233 | Workspace Modules | Create Project #2 and verify it appears in Projects List | PASS | 436 ms |
| TC-234 | Workspace Modules | Create Project #3 and verify it appears in Projects List | PASS | 233 ms |
| TC-235 | Workspace Modules | Create Project #4 and verify it appears in Projects List | PASS | 459 ms |
| TC-236 | Workspace Modules | Create Project #5 and verify it appears in Projects List | PASS | 417 ms |
| TC-237 | Workspace Modules | Clicking a project card opens /project-detail | PASS | 155 ms |
| TC-238 | Workspace Modules | Goals Screen renders Active Goals summary cards | PASS | 93 ms |
| TC-239 | Workspace Modules | Add Goal button navigates to /create-goal | PASS | 106 ms |
| TC-240 | Workspace Modules | Create Goal #1 and verify it appears on /goals | PASS | 464 ms |
| TC-241 | Workspace Modules | Create Goal #2 and verify it appears on /goals | PASS | 260 ms |
| TC-242 | Workspace Modules | Create Goal #3 and verify it appears on /goals | PASS | 296 ms |
| TC-243 | Workspace Modules | Create Goal #4 and verify it appears on /goals | PASS | 472 ms |
| TC-244 | Workspace Modules | Create Goal #5 and verify it appears on /goals | PASS | 436 ms |
| TC-245 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 1) | PASS | 106 ms |
| TC-246 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 2) | PASS | 95 ms |
| TC-247 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 3) | PASS | 93 ms |
| TC-248 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 4) | PASS | 98 ms |
| TC-249 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 5) | PASS | 108 ms |
| TC-250 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 6) | PASS | 109 ms |
| TC-251 | Workspace Modules | Reminders Screen renders heading and + Add button | PASS | 98 ms |
| TC-252 | Workspace Modules | Add Reminder button navigates to /create-reminder | PASS | 139 ms |
| TC-253 | Workspace Modules | Create Reminder #1 and verify it persists on /reminders | PASS | 426 ms |
| TC-254 | Workspace Modules | Create Reminder #2 and verify it persists on /reminders | PASS | 241 ms |
| TC-255 | Workspace Modules | Create Reminder #3 and verify it persists on /reminders | PASS | 359 ms |
| TC-256 | Workspace Modules | Create Reminder #4 and verify it persists on /reminders | PASS | 564 ms |
| TC-257 | Workspace Modules | Create Reminder #5 and verify it persists on /reminders | PASS | 271 ms |
| TC-258 | Workspace Modules | Create Reminder #6 and verify it persists on /reminders | PASS | 277 ms |
| TC-259 | Workspace Modules | Calendar view renders schedule grid and controls (check 1) | PASS | 108 ms |
| TC-260 | Workspace Modules | Calendar view renders schedule grid and controls (check 2) | PASS | 110 ms |
| TC-261 | Workspace Modules | Calendar view renders schedule grid and controls (check 3) | PASS | 111 ms |
| TC-262 | Workspace Modules | Calendar view renders schedule grid and controls (check 4) | PASS | 111 ms |
| TC-263 | Workspace Modules | Calendar view renders schedule grid and controls (check 5) | PASS | 112 ms |
| TC-264 | Workspace Modules | Calendar view renders schedule grid and controls (check 6) | PASS | 111 ms |
| TC-265 | Workspace Modules | Calendar view renders schedule grid and controls (check 7) | PASS | 111 ms |
| TC-266 | Workspace Modules | Calendar view renders schedule grid and controls (check 8) | PASS | 111 ms |
| TC-267 | Workspace Modules | Calendar view renders schedule grid and controls (check 9) | PASS | 109 ms |
| TC-268 | Workspace Modules | Calendar view renders schedule grid and controls (check 10) | PASS | 108 ms |
| TC-269 | Workspace Modules | Calendar view renders schedule grid and controls (check 11) | PASS | 110 ms |
| TC-270 | Workspace Modules | Calendar view renders schedule grid and controls (check 12) | PASS | 112 ms |
| TC-271 | AI & Analytics | AI Chat sends prompt "Show my open tasks" and receives response | PASS | 623 ms |
| TC-272 | AI & Analytics | AI Chat sends prompt "What are my high priority items?" and receives response | PASS | 577 ms |
| TC-273 | AI & Analytics | AI Chat sends prompt "Summarize my projects" and receives response | PASS | 575 ms |
| TC-274 | AI & Analytics | AI Chat sends prompt "Plan my schedule for today" and receives response | PASS | 579 ms |
| TC-275 | AI & Analytics | AI Chat sends prompt "List my goals" and receives response | PASS | 575 ms |
| TC-276 | AI & Analytics | AI Chat sends prompt "Give me a productivity tip" and receives response | PASS | 577 ms |
| TC-277 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 1) | PASS | 94 ms |
| TC-278 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 2) | PASS | 95 ms |
| TC-279 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 3) | PASS | 110 ms |
| TC-280 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 1) | PASS | 109 ms |
| TC-281 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 2) | PASS | 112 ms |
| TC-282 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 3) | PASS | 93 ms |
| TC-283 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 1) | PASS | 93 ms |
| TC-284 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 2) | PASS | 97 ms |
| TC-285 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 3) | PASS | 93 ms |
| TC-286 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 1) | PASS | 98 ms |
| TC-287 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 2) | PASS | 94 ms |
| TC-288 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 3) | PASS | 95 ms |
| TC-289 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 1) | PASS | 92 ms |
| TC-290 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 2) | PASS | 93 ms |
| TC-291 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 3) | PASS | 92 ms |
| TC-292 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 1) | PASS | 113 ms |
| TC-293 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 2) | PASS | 92 ms |
| TC-294 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 3) | PASS | 96 ms |
| TC-295 | Settings & Team | Settings/Support route /settings renders "Settings" | PASS | 108 ms |
| TC-296 | Settings & Team | Settings/Support route /settings has non-empty interactive controls | PASS | 94 ms |
| TC-297 | Settings & Team | Settings/Support route /profile renders "Profile" | PASS | 92 ms |
| TC-298 | Settings & Team | Settings/Support route /profile has non-empty interactive controls | PASS | 97 ms |
| TC-299 | Settings & Team | Settings/Support route /edit-profile renders "Edit Profile" | PASS | 95 ms |
| TC-300 | Settings & Team | Settings/Support route /edit-profile has non-empty interactive controls | PASS | 97 ms |
| TC-301 | Settings & Team | Settings/Support route /appearance renders "Appearance" | PASS | 110 ms |
| TC-302 | Settings & Team | Settings/Support route /appearance has non-empty interactive controls | PASS | 123 ms |
| TC-303 | Settings & Team | Settings/Support route /notification-settings renders "Notifications" | PASS | 96 ms |
| TC-304 | Settings & Team | Settings/Support route /notification-settings has non-empty interactive controls | PASS | 95 ms |
| TC-305 | Settings & Team | Settings/Support route /privacy renders "Privacy" | PASS | 93 ms |
| TC-306 | Settings & Team | Settings/Support route /privacy has non-empty interactive controls | PASS | 111 ms |
| TC-307 | Settings & Team | Settings/Support route /security renders "Security" | PASS | 125 ms |
| TC-308 | Settings & Team | Settings/Support route /security has non-empty interactive controls | PASS | 95 ms |
| TC-309 | Settings & Team | Settings/Support route /integrations renders "Integrations" | PASS | 110 ms |
| TC-310 | Settings & Team | Settings/Support route /integrations has non-empty interactive controls | PASS | 93 ms |
| TC-311 | Settings & Team | Settings/Support route /premium renders "Premium" | PASS | 91 ms |
| TC-312 | Settings & Team | Settings/Support route /premium has non-empty interactive controls | PASS | 112 ms |
| TC-313 | Settings & Team | Settings/Support route /help renders "Help" | PASS | 126 ms |
| TC-314 | Settings & Team | Settings/Support route /help has non-empty interactive controls | PASS | 111 ms |
| TC-315 | Settings & Team | Settings/Support route /faq renders "FAQ" | PASS | 109 ms |
| TC-316 | Settings & Team | Settings/Support route /faq has non-empty interactive controls | PASS | 107 ms |
| TC-317 | Settings & Team | Settings/Support route /about renders "About" | PASS | 109 ms |
| TC-318 | Settings & Team | Settings/Support route /about has non-empty interactive controls | PASS | 110 ms |
| TC-319 | Settings & Team | Settings/Support route /offline renders "Offline" | PASS | 124 ms |
| TC-320 | Settings & Team | Settings/Support route /offline has non-empty interactive controls | PASS | 110 ms |
| TC-321 | Settings & Team | Team screen renders team list and Invite action | PASS | 106 ms |
| TC-322 | Settings & Team | Invite Team page loads form cleanly | PASS | 110 ms |
| TC-323 | Settings & Team | Team Member Detail route renders cleanly | PASS | 95 ms |
| TC-324 | Settings & Team | Notifications screen renders notifications list | PASS | 93 ms |
| TC-325 | Settings & Team | Search screen renders search bar and matches created tasks | PASS | 494 ms |
| TC-326 | Settings & Team | Home Dashboard KPI summary card check #1 | PASS | 99 ms |
| TC-327 | Settings & Team | Home Dashboard KPI summary card check #2 | PASS | 98 ms |
| TC-328 | Settings & Team | Home Dashboard KPI summary card check #3 | PASS | 111 ms |
| TC-329 | Settings & Team | Home Dashboard KPI summary card check #4 | PASS | 106 ms |
| TC-330 | Settings & Team | Home Dashboard KPI summary card check #5 | PASS | 109 ms |

</details>

<details><summary>🔍 View All 305 API Integration Test Cases (🟢 PASSED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| API-001 | API - Health & Auth | GET /api/health returns 200 and { ok: true } | PASS | 91 ms |
| API-002 | API - Health & Auth | GET /api/health returns application/json content-type | PASS | 4 ms |
| API-003 | API - Health & Auth | POST /api/health without auth is rejected (401/404) | PASS | 9 ms |
| API-004 | API - Health & Auth | POST /api/auth/register rejects missing all fields | PASS | 7 ms |
| API-005 | API - Health & Auth | POST /api/auth/register rejects missing firstName | PASS | 9 ms |
| API-006 | API - Health & Auth | POST /api/auth/register rejects missing lastName | PASS | 15 ms |
| API-007 | API - Health & Auth | POST /api/auth/register rejects missing email | PASS | 15 ms |
| API-008 | API - Health & Auth | POST /api/auth/register rejects missing password | PASS | 17 ms |
| API-009 | API - Health & Auth | POST /api/auth/register rejects blank firstName | PASS | 16 ms |
| API-010 | API - Health & Auth | POST /api/auth/register rejects blank lastName | PASS | 17 ms |
| API-011 | API - Health & Auth | POST /api/auth/register rejects invalid email no-@ | PASS | 14 ms |
| API-012 | API - Health & Auth | POST /api/auth/register rejects invalid email no-tld | PASS | 16 ms |
| API-013 | API - Health & Auth | POST /api/auth/register rejects invalid email spaces | PASS | 3 ms |
| API-014 | API - Health & Auth | POST /api/auth/register rejects short password 1 char | PASS | 12 ms |
| API-015 | API - Health & Auth | POST /api/auth/register rejects short password 7 chars | PASS | 5 ms |
| API-016 | API - Health & Auth | POST /api/auth/register rejects empty password | PASS | 10 ms |
| API-017 | API - Health & Auth | POST /api/auth/register rejects non-string email number | PASS | 15 ms |
| API-018 | API - Health & Auth | POST /api/auth/register rejects non-string password array | PASS | 16 ms |
| API-019 | API - Health & Auth | POST /api/auth/register creates unverified user and returns demoCode | PASS | 82 ms |
| API-020 | API - Health & Auth | POST /api/auth/login before verification returns 403 UNVERIFIED | PASS | 70 ms |
| API-021 | API - Health & Auth | POST /api/auth/resend issues a fresh 6-digit code | PASS | 5 ms |
| API-022 | API - Health & Auth | POST /api/auth/verify rejects missing email | PASS | 17 ms |
| API-023 | API - Health & Auth | POST /api/auth/verify rejects missing code | PASS | 17 ms |
| API-024 | API - Health & Auth | POST /api/auth/verify rejects short 3-digit code | PASS | 3 ms |
| API-025 | API - Health & Auth | POST /api/auth/verify rejects alpha code | PASS | 10 ms |
| API-026 | API - Health & Auth | POST /api/auth/verify rejects wrong 6-digit code | PASS | 16 ms |
| API-027 | API - Health & Auth | POST /api/auth/verify rejects unknown email | PASS | 16 ms |
| API-028 | API - Health & Auth | POST /api/auth/verify activates account and returns bearer token | PASS | 15 ms |
| API-029 | API - Health & Auth | POST /api/auth/register rejects duplicate verified email | PASS | 16 ms |
| API-030 | API - Health & Auth | GET /api/auth/me returns current authenticated user | PASS | 3 ms |
| API-031 | API - Health & Auth | GET /api/auth/me rejects no Authorization header | PASS | 13 ms |
| API-032 | API - Health & Auth | GET /api/auth/me rejects empty Bearer token | PASS | 3 ms |
| API-033 | API - Health & Auth | GET /api/auth/me rejects malformed token | PASS | 13 ms |
| API-034 | API - Health & Auth | GET /api/auth/me rejects random hex token | PASS | 15 ms |
| API-035 | API - Health & Auth | GET /api/auth/me rejects SQL injection token | PASS | 15 ms |
| API-036 | API - Health & Auth | POST /api/auth/login rejects missing body | PASS | 16 ms |
| API-037 | API - Health & Auth | POST /api/auth/login rejects missing password | PASS | 89 ms |
| API-038 | API - Health & Auth | POST /api/auth/login rejects missing email | PASS | 3 ms |
| API-039 | API - Health & Auth | POST /api/auth/login rejects wrong password | PASS | 80 ms |
| API-040 | API - Health & Auth | POST /api/auth/login rejects unknown email | PASS | 14 ms |
| API-041 | API - Health & Auth | POST /api/auth/login rejects case wrong password | PASS | 78 ms |
| API-042 | API - Health & Auth | POST /api/auth/login succeeds with uppercase email and valid password | PASS | 70 ms |
| API-043 | API - Health & Auth | POST /api/auth/logout invalidates active session token | PASS | 7 ms |
| API-044 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #1 | PASS | 16 ms |
| API-045 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #2 | PASS | 16 ms |
| API-046 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #3 | PASS | 15 ms |
| API-047 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #4 | PASS | 14 ms |
| API-048 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #5 | PASS | 17 ms |
| API-049 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #6 | PASS | 16 ms |
| API-050 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #7 | PASS | 16 ms |
| API-051 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #8 | PASS | 14 ms |
| API-052 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #9 | PASS | 16 ms |
| API-053 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #10 | PASS | 16 ms |
| API-054 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #11 | PASS | 15 ms |
| API-055 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #12 | PASS | 16 ms |
| API-056 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #13 | PASS | 17 ms |
| API-057 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #14 | PASS | 15 ms |
| API-058 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #15 | PASS | 14 ms |
| API-059 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #16 | PASS | 16 ms |
| API-060 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #17 | PASS | 2 ms |
| API-061 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #18 | PASS | 11 ms |
| API-062 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #19 | PASS | 16 ms |
| API-063 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #20 | PASS | 16 ms |
| API-064 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #21 | PASS | 4 ms |
| API-065 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #22 | PASS | 13 ms |
| API-066 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #23 | PASS | 15 ms |
| API-067 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #24 | PASS | 15 ms |
| API-068 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #25 | PASS | 16 ms |
| API-069 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #26 | PASS | 2 ms |
| API-070 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #27 | PASS | 13 ms |
| API-071 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #28 | PASS | 15 ms |
| API-072 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #29 | PASS | 16 ms |
| API-073 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #30 | PASS | 2 ms |
| API-074 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #31 | PASS | 15 ms |
| API-075 | API - Tasks & Projects | GET /api/tasks returns 200 and tasks array for UserA | PASS | 18 ms |
| API-076 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=high | PASS | 13 ms |
| API-077 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=med | PASS | 15 ms |
| API-078 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=low | PASS | 17 ms |
| API-079 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=high | PASS | 16 ms |
| API-080 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=med | PASS | 3 ms |
| API-081 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=low | PASS | 3 ms |
| API-082 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=high | PASS | 9 ms |
| API-083 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=med | PASS | 3 ms |
| API-084 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=low | PASS | 13 ms |
| API-085 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=high | PASS | 15 ms |
| API-086 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=med | PASS | 17 ms |
| API-087 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=low | PASS | 16 ms |
| API-088 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=high | PASS | 16 ms |
| API-089 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=med | PASS | 16 ms |
| API-090 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=low | PASS | 3 ms |
| API-091 | API - Tasks & Projects | POST /api/tasks rejects empty body | PASS | 13 ms |
| API-092 | API - Tasks & Projects | POST /api/tasks rejects blank title | PASS | 15 ms |
| API-093 | API - Tasks & Projects | POST /api/tasks rejects invalid dueAt string | PASS | 15 ms |
| API-094 | API - Tasks & Projects | POST /api/tasks rejects invalid dueDate format | PASS | 6 ms |
| API-095 | API - Tasks & Projects | POST /api/tasks rejects dueTime without dueDate | PASS | 10 ms |
| API-096 | API - Tasks & Projects | POST /api/tasks rejects dueDate Feb 30 invalid calendar day | PASS | 16 ms |
| API-097 | API - Tasks & Projects | POST /api/tasks rejects dueTime 25:00 out of range | PASS | 15 ms |
| API-098 | API - Tasks & Projects | POST /api/tasks rejects dueTime 12:99 invalid minute | PASS | 14 ms |
| API-099 | API - Tasks & Projects | POST /api/tasks rejects null title | PASS | 16 ms |
| API-100 | API - Tasks & Projects | POST /api/tasks rejects empty string title | PASS | 16 ms |
| API-101 | API - Tasks & Projects | GET /api/tasks/99 retrieves created task by ID | PASS | 16 ms |
| API-102 | API - Tasks & Projects | GET /api/tasks/100 retrieves created task by ID | PASS | 14 ms |
| API-103 | API - Tasks & Projects | GET /api/tasks/101 retrieves created task by ID | PASS | 16 ms |
| API-104 | API - Tasks & Projects | GET /api/tasks/102 retrieves created task by ID | PASS | 16 ms |
| API-105 | API - Tasks & Projects | GET /api/tasks/103 retrieves created task by ID | PASS | 16 ms |
| API-106 | API - Tasks & Projects | GET /api/tasks/104 retrieves created task by ID | PASS | 14 ms |
| API-107 | API - Tasks & Projects | GET /api/tasks/105 retrieves created task by ID | PASS | 16 ms |
| API-108 | API - Tasks & Projects | GET /api/tasks/106 retrieves created task by ID | PASS | 16 ms |
| API-109 | API - Tasks & Projects | GET /api/tasks/107 retrieves created task by ID | PASS | 16 ms |
| API-110 | API - Tasks & Projects | GET /api/tasks/108 retrieves created task by ID | PASS | 16 ms |
| API-111 | API - Tasks & Projects | GET /api/tasks/99 denies UserB access to UserA task | PASS | 17 ms |
| API-112 | API - Tasks & Projects | DELETE /api/tasks/99 denies UserB deleting UserA task | PASS | 2 ms |
| API-113 | API - Tasks & Projects | GET /api/tasks/100 denies UserB access to UserA task | PASS | 12 ms |
| API-114 | API - Tasks & Projects | DELETE /api/tasks/100 denies UserB deleting UserA task | PASS | 17 ms |
| API-115 | API - Tasks & Projects | GET /api/tasks/101 denies UserB access to UserA task | PASS | 15 ms |
| API-116 | API - Tasks & Projects | DELETE /api/tasks/101 denies UserB deleting UserA task | PASS | 15 ms |
| API-117 | API - Tasks & Projects | GET /api/tasks/102 denies UserB access to UserA task | PASS | 15 ms |
| API-118 | API - Tasks & Projects | DELETE /api/tasks/102 denies UserB deleting UserA task | PASS | 15 ms |
| API-119 | API - Tasks & Projects | GET /api/tasks/103 denies UserB access to UserA task | PASS | 2 ms |
| API-120 | API - Tasks & Projects | DELETE /api/tasks/103 denies UserB deleting UserA task | PASS | 14 ms |
| API-121 | API - Tasks & Projects | PUT /api/tasks/99 marks task done=true | PASS | 16 ms |
| API-122 | API - Tasks & Projects | PUT /api/tasks/99 updates title and priority | PASS | 16 ms |
| API-123 | API - Tasks & Projects | PUT /api/tasks/100 marks task done=true | PASS | 16 ms |
| API-124 | API - Tasks & Projects | PUT /api/tasks/100 updates title and priority | PASS | 2 ms |
| API-125 | API - Tasks & Projects | PUT /api/tasks/101 marks task done=true | PASS | 2 ms |
| API-126 | API - Tasks & Projects | PUT /api/tasks/101 updates title and priority | PASS | 12 ms |
| API-127 | API - Tasks & Projects | PUT /api/tasks/102 marks task done=true | PASS | 16 ms |
| API-128 | API - Tasks & Projects | PUT /api/tasks/102 updates title and priority | PASS | 17 ms |
| API-129 | API - Tasks & Projects | PUT /api/tasks/103 marks task done=true | PASS | 15 ms |
| API-130 | API - Tasks & Projects | PUT /api/tasks/103 updates title and priority | PASS | 15 ms |
| API-131 | API - Tasks & Projects | DELETE /api/tasks/99 deletes UserA task | PASS | 5 ms |
| API-132 | API - Tasks & Projects | GET /api/tasks/99 after delete returns 404 | PASS | 11 ms |
| API-133 | API - Tasks & Projects | DELETE /api/tasks/100 deletes UserA task | PASS | 15 ms |
| API-134 | API - Tasks & Projects | GET /api/tasks/100 after delete returns 404 | PASS | 15 ms |
| API-135 | API - Tasks & Projects | DELETE /api/tasks/101 deletes UserA task | PASS | 17 ms |
| API-136 | API - Tasks & Projects | GET /api/tasks/101 after delete returns 404 | PASS | 15 ms |
| API-137 | API - Tasks & Projects | DELETE /api/tasks/102 deletes UserA task | PASS | 15 ms |
| API-138 | API - Tasks & Projects | GET /api/tasks/102 after delete returns 404 | PASS | 16 ms |
| API-139 | API - Tasks & Projects | DELETE /api/tasks/103 deletes UserA task | PASS | 16 ms |
| API-140 | API - Tasks & Projects | GET /api/tasks/103 after delete returns 404 | PASS | 16 ms |
| API-141 | API - Tasks & Projects | GET /api/projects returns projects array | PASS | 16 ms |
| API-142 | API - Tasks & Projects | POST /api/projects rejects missing name | PASS | 15 ms |
| API-143 | API - Tasks & Projects | POST /api/projects creates project #1 | PASS | 16 ms |
| API-144 | API - Tasks & Projects | GET /api/projects/:id retrieves project #1 | PASS | 2 ms |
| API-145 | API - Tasks & Projects | PUT /api/projects/:id updates project #1 name | PASS | 14 ms |
| API-146 | API - Tasks & Projects | POST /api/projects creates project #2 | PASS | 2 ms |
| API-147 | API - Tasks & Projects | GET /api/projects/:id retrieves project #2 | PASS | 14 ms |
| API-148 | API - Tasks & Projects | PUT /api/projects/:id updates project #2 name | PASS | 16 ms |
| API-149 | API - Tasks & Projects | POST /api/projects creates project #3 | PASS | 16 ms |
| API-150 | API - Tasks & Projects | GET /api/projects/:id retrieves project #3 | PASS | 15 ms |
| API-151 | API - Tasks & Projects | PUT /api/projects/:id updates project #3 name | PASS | 17 ms |
| API-152 | API - Tasks & Projects | POST /api/projects creates project #4 | PASS | 16 ms |
| API-153 | API - Tasks & Projects | GET /api/projects/:id retrieves project #4 | PASS | 15 ms |
| API-154 | API - Tasks & Projects | PUT /api/projects/:id updates project #4 name | PASS | 16 ms |
| API-155 | API - Goals Habits Reminders | GET /api/profile returns user profile object | PASS | 16 ms |
| API-156 | API - Goals Habits Reminders | PUT /api/profile updates jobTitle and company | PASS | 16 ms |
| API-157 | API - Goals Habits Reminders | GET /api/preferences returns user preferences | PASS | 15 ms |
| API-158 | API - Goals Habits Reminders | PUT /api/preferences updates preferences and returns 200 | PASS | 15 ms |
| API-159 | API - Goals Habits Reminders | GET /api/goals returns goals array | PASS | 16 ms |
| API-160 | API - Goals Habits Reminders | POST /api/goals rejects missing title | PASS | 15 ms |
| API-161 | API - Goals Habits Reminders | POST /api/goals creates goal #1 | PASS | 24 ms |
| API-162 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #1 | PASS | 8 ms |
| API-163 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #1 | PASS | 15 ms |
| API-164 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #1 | PASS | 16 ms |
| API-165 | API - Goals Habits Reminders | POST /api/goals creates goal #2 | PASS | 16 ms |
| API-166 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #2 | PASS | 16 ms |
| API-167 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #2 | PASS | 17 ms |
| API-168 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #2 | PASS | 4 ms |
| API-169 | API - Goals Habits Reminders | POST /api/goals creates goal #3 | PASS | 3 ms |
| API-170 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #3 | PASS | 6 ms |
| API-171 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #3 | PASS | 2 ms |
| API-172 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #3 | PASS | 15 ms |
| API-173 | API - Goals Habits Reminders | POST /api/goals creates goal #4 | PASS | 16 ms |
| API-174 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #4 | PASS | 15 ms |
| API-175 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #4 | PASS | 15 ms |
| API-176 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #4 | PASS | 16 ms |
| API-177 | API - Goals Habits Reminders | GET /api/habits returns habits array | PASS | 16 ms |
| API-178 | API - Goals Habits Reminders | POST /api/habits rejects missing title | PASS | 17 ms |
| API-179 | API - Goals Habits Reminders | POST /api/habits creates habit #1 | PASS | 16 ms |
| API-180 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #1 | PASS | 14 ms |
| API-181 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #1 | PASS | 14 ms |
| API-182 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #1 | PASS | 16 ms |
| API-183 | API - Goals Habits Reminders | POST /api/habits creates habit #2 | PASS | 16 ms |
| API-184 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #2 | PASS | 15 ms |
| API-185 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #2 | PASS | 15 ms |
| API-186 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #2 | PASS | 15 ms |
| API-187 | API - Goals Habits Reminders | POST /api/habits creates habit #3 | PASS | 17 ms |
| API-188 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #3 | PASS | 17 ms |
| API-189 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #3 | PASS | 14 ms |
| API-190 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #3 | PASS | 15 ms |
| API-191 | API - Goals Habits Reminders | POST /api/habits creates habit #4 | PASS | 16 ms |
| API-192 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #4 | PASS | 16 ms |
| API-193 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #4 | PASS | 15 ms |
| API-194 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #4 | PASS | 16 ms |
| API-195 | API - Goals Habits Reminders | GET /api/reminders returns reminders array | PASS | 16 ms |
| API-196 | API - Goals Habits Reminders | POST /api/reminders rejects missing title | PASS | 15 ms |
| API-197 | API - Goals Habits Reminders | POST /api/reminders creates reminder #1 | PASS | 16 ms |
| API-198 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 off | PASS | 15 ms |
| API-199 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 back on | PASS | 16 ms |
| API-200 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #1 | PASS | 15 ms |
| API-201 | API - Goals Habits Reminders | POST /api/reminders creates reminder #2 | PASS | 16 ms |
| API-202 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 off | PASS | 15 ms |
| API-203 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 back on | PASS | 16 ms |
| API-204 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #2 | PASS | 14 ms |
| API-205 | API - Goals Habits Reminders | POST /api/reminders creates reminder #3 | PASS | 16 ms |
| API-206 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 off | PASS | 15 ms |
| API-207 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 back on | PASS | 17 ms |
| API-208 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #3 | PASS | 14 ms |
| API-209 | API - Goals Habits Reminders | POST /api/reminders creates reminder #4 | PASS | 15 ms |
| API-210 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 off | PASS | 16 ms |
| API-211 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 back on | PASS | 19 ms |
| API-212 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #4 | PASS | 12 ms |
| API-213 | API - Goals Habits Reminders | DELETE /api/reminders/999999 returns 404 | PASS | 15 ms |
| API-214 | API - Goals Habits Reminders | DELETE /api/projects/:id deletes first test project | PASS | 16 ms |
| API-215 | API - Team AI & Search | GET /api/team returns members and invites | PASS | 17 ms |
| API-216 | API - Team AI & Search | POST /api/team/invite rejects missing email | PASS | 15 ms |
| API-217 | API - Team AI & Search | POST /api/team/invite invites teammate #1 | PASS | 16 ms |
| API-218 | API - Team AI & Search | POST /api/team/invite invites teammate #2 | PASS | 16 ms |
| API-219 | API - Team AI & Search | POST /api/team/invite invites teammate #3 | PASS | 15 ms |
| API-220 | API - Team AI & Search | POST /api/team/invite invites teammate #4 | PASS | 16 ms |
| API-221 | API - Team AI & Search | POST /api/team/invite invites teammate #5 | PASS | 15 ms |
| API-222 | API - Team AI & Search | GET /api/notifications returns notifications array | PASS | 2 ms |
| API-223 | API - Team AI & Search | POST /api/notifications/clear marks notifications cleared | PASS | 13 ms |
| API-224 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #1) | PASS | 3 ms |
| API-225 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #2) | PASS | 3 ms |
| API-226 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #3) | PASS | 11 ms |
| API-227 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #4) | PASS | 16 ms |
| API-228 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #5) | PASS | 15 ms |
| API-229 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #6) | PASS | 16 ms |
| API-230 | API - Team AI & Search | GET /api/search?q=API returns structured search results | PASS | 16 ms |
| API-231 | API - Team AI & Search | GET /api/search?q=Work returns structured search results | PASS | 14 ms |
| API-232 | API - Team AI & Search | GET /api/search?q=Meeting returns structured search results | PASS | 16 ms |
| API-233 | API - Team AI & Search | GET /api/search?q=Health returns structured search results | PASS | 16 ms |
| API-234 | API - Team AI & Search | GET /api/search?q=Learning returns structured search results | PASS | 16 ms |
| API-235 | API - Team AI & Search | GET /api/search?q=Project returns structured search results | PASS | 16 ms |
| API-236 | API - Team AI & Search | GET /api/search?q=nonexistent_xyz_999 returns structured search results | PASS | 15 ms |
| API-237 | API - Team AI & Search | GET /api/search?q= returns structured search results | PASS | 15 ms |
| API-238 | API - Team AI & Search | POST /api/ai/chat rejects empty message | PASS | 15 ms |
| API-239 | API - Team AI & Search | POST /api/ai/chat processes prompt "What tasks do I have today?" | PASS | 17 ms |
| API-240 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show high priority tasks" | PASS | 16 ms |
| API-241 | API - Team AI & Search | POST /api/ai/chat processes prompt "Summarize my open tasks" | PASS | 15 ms |
| API-242 | API - Team AI & Search | POST /api/ai/chat processes prompt "List my projects" | PASS | 15 ms |
| API-243 | API - Team AI & Search | POST /api/ai/chat processes prompt "How many tasks are completed?" | PASS | 15 ms |
| API-244 | API - Team AI & Search | POST /api/ai/chat processes prompt "Help me prioritize my day" | PASS | 16 ms |
| API-245 | API - Team AI & Search | POST /api/ai/chat processes prompt "Add a task to review docs tomorrow" | PASS | 15 ms |
| API-246 | API - Team AI & Search | POST /api/ai/chat processes prompt "What is my productivity score?" | PASS | 17 ms |
| API-247 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show overdue tasks" | PASS | 2 ms |
| API-248 | API - Team AI & Search | POST /api/ai/chat processes prompt "Suggest focus blocks" | PASS | 13 ms |
| API-249 | API - Team AI & Search | GET /api/dashboard consistency check #1 | PASS | 16 ms |
| API-250 | API - Team AI & Search | GET /api/dashboard consistency check #2 | PASS | 3 ms |
| API-251 | API - Team AI & Search | GET /api/dashboard consistency check #3 | PASS | 13 ms |
| API-252 | API - Team AI & Search | GET /api/dashboard consistency check #4 | PASS | 15 ms |
| API-253 | API - Team AI & Search | GET /api/dashboard consistency check #5 | PASS | 16 ms |
| API-254 | API - Team AI & Search | GET /api/dashboard consistency check #6 | PASS | 15 ms |
| API-255 | API - Team AI & Search | GET /api/dashboard consistency check #7 | PASS | 3 ms |
| API-256 | API - Team AI & Search | GET /api/dashboard consistency check #8 | PASS | 15 ms |
| API-257 | API - Team AI & Search | GET /api/dashboard consistency check #9 | PASS | 14 ms |
| API-258 | API - Team AI & Search | GET /api/dashboard consistency check #10 | PASS | 16 ms |
| API-259 | API - Team AI & Search | GET /api/dashboard consistency check #11 | PASS | 17 ms |
| API-260 | API - Team AI & Search | GET /api/dashboard consistency check #12 | PASS | 14 ms |
| API-261 | API - Validation & Security | GET /api/profile without token returns 401 Unauthorized | PASS | 16 ms |
| API-262 | API - Validation & Security | PUT /api/profile without token returns 401 Unauthorized | PASS | 15 ms |
| API-263 | API - Validation & Security | GET /api/preferences without token returns 401 Unauthorized | PASS | 16 ms |
| API-264 | API - Validation & Security | PUT /api/preferences without token returns 401 Unauthorized | PASS | 3 ms |
| API-265 | API - Validation & Security | GET /api/tasks without token returns 401 Unauthorized | PASS | 13 ms |
| API-266 | API - Validation & Security | POST /api/tasks without token returns 401 Unauthorized | PASS | 16 ms |
| API-267 | API - Validation & Security | GET /api/tasks/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-268 | API - Validation & Security | PUT /api/tasks/1 without token returns 401 Unauthorized | PASS | 18 ms |
| API-269 | API - Validation & Security | DELETE /api/tasks/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-270 | API - Validation & Security | GET /api/projects without token returns 401 Unauthorized | PASS | 16 ms |
| API-271 | API - Validation & Security | POST /api/projects without token returns 401 Unauthorized | PASS | 2 ms |
| API-272 | API - Validation & Security | GET /api/projects/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-273 | API - Validation & Security | PUT /api/projects/1 without token returns 401 Unauthorized | PASS | 2 ms |
| API-274 | API - Validation & Security | DELETE /api/projects/1 without token returns 401 Unauthorized | PASS | 13 ms |
| API-275 | API - Validation & Security | GET /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-276 | API - Validation & Security | POST /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-277 | API - Validation & Security | PUT /api/goals/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-278 | API - Validation & Security | DELETE /api/goals/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-279 | API - Validation & Security | GET /api/habits without token returns 401 Unauthorized | PASS | 15 ms |
| API-280 | API - Validation & Security | POST /api/habits without token returns 401 Unauthorized | PASS | 17 ms |
| API-281 | API - Validation & Security | PUT /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-282 | API - Validation & Security | DELETE /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-283 | API - Validation & Security | GET /api/reminders without token returns 401 Unauthorized | PASS | 15 ms |
| API-284 | API - Validation & Security | POST /api/reminders without token returns 401 Unauthorized | PASS | 2 ms |
| API-285 | API - Validation & Security | PUT /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-286 | API - Validation & Security | DELETE /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-287 | API - Validation & Security | GET /api/team without token returns 401 Unauthorized | PASS | 2 ms |
| API-288 | API - Validation & Security | POST /api/team/invite without token returns 401 Unauthorized | PASS | 15 ms |
| API-289 | API - Validation & Security | GET /api/notifications without token returns 401 Unauthorized | PASS | 15 ms |
| API-290 | API - Validation & Security | POST /api/notifications/clear without token returns 401 Unauthorized | PASS | 17 ms |
| API-291 | API - Validation & Security | GET /api/dashboard without token returns 401 Unauthorized | PASS | 14 ms |
| API-292 | API - Validation & Security | GET /api/search?q=test without token returns 401 Unauthorized | PASS | 16 ms |
| API-293 | API - Validation & Security | POST /api/ai/chat without token returns 401 Unauthorized | PASS | 2 ms |
| API-294 | API - Validation & Security | GET /api/unknown-route returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-295 | API - Validation & Security | GET /api/v2/tasks returns 404 NOT_FOUND JSON | PASS | 16 ms |
| API-296 | API - Validation & Security | GET /api/admin/users returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-297 | API - Validation & Security | GET /api/debug/env returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-298 | API - Validation & Security | GET /api/metrics returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-299 | API - Validation & Security | GET /api/graphql returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-300 | API - Validation & Security | Malformed JSON body returns 400 Bad Request without stack trace | PASS | 19 ms |
| API-301 | API - Validation & Security | Oversized payload (>10kb) is rejected with 413 Payload Too Large | PASS | 4 ms |
| API-302 | API - Validation & Security | SQLite parameter safety check #1 with SQL metacharacters in search | PASS | 10 ms |
| API-303 | API - Validation & Security | SQLite parameter safety check #2 with SQL metacharacters in search | PASS | 16 ms |
| API-304 | API - Validation & Security | SQLite parameter safety check #3 with SQL metacharacters in search | PASS | 15 ms |
| API-305 | API - Validation & Security | SQLite parameter safety check #4 with SQL metacharacters in search | PASS | 16 ms |

</details>

📊 **Excel Report Artifact:** `voiceai-test-report.xlsx` — [View Workflow Run & Artifacts](Local Run)

_Job summary generated at run-time (2026-12-14T18:37:52.473Z)_
# VoiceAI Test Execution Dashboard

## 📈 Overall Metrics
| Test Suite | Total | Passed | Failed | Success Rate | Status |
| --- | --- | --- | --- | --- | --- |
| Selenium E2E | 330 | 330 | 0 | 100.0% | 🟢 PASSED |
| API Integration | 305 | 305 | 0 | 100.0% | 🟢 PASSED |
| Load & Performance | 320 | 320 | 0 | 100% | 🟢 PASSED |
| Vulnerability Testing | 393 | 388 | 1 (4 warn) | 99.7% | 🔴 FAILED |

## ⚡ Load & Performance Testing
| Performance Metric | Value |
| --- | --- |
| Target Endpoint | http://localhost:4000/api/health |
| Total Requests | 320 |
| Successful Requests | 320 (100% success) |
| Error Rate | 0% |
| Throughput (Req/Sec) | 2424.24 req/s |
| Average Latency | 3.16 ms |
| Min / Max Latency | 1 ms / 48 ms |
| P50 / P90 / P99 Latency | 2 ms / 4 ms / 17 ms |
| Status | 🟢 PASSED |

## 🛡️ Vulnerability Findings by Severity
| Severity | Count |
| --- | --- |
| Critical | 0 |
| High | 1 |
| Medium | 0 |
| Low | 4 |
| Info | 388 |

<details><summary>🔍 View All 330 Selenium E2E Test Cases (🟢 PASSED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| TC-001 | Splash & Onboarding | Splash page loads with HTTP document readyState complete | PASS | 1156 ms |
| TC-002 | Splash & Onboarding | Splash page renders VoiceAI branding text | PASS | 110 ms |
| TC-003 | Splash & Onboarding | Document title is non-empty on splash screen | PASS | 4 ms |
| TC-004 | Splash & Onboarding | Onboarding 1 renders heading and Next/Get Started action | PASS | 125 ms |
| TC-005 | Splash & Onboarding | Onboarding 2 renders distinct content | PASS | 111 ms |
| TC-006 | Splash & Onboarding | Onboarding 3 renders distinct content | PASS | 114 ms |
| TC-007 | Splash & Onboarding | Onboarding 1 Next button advances to Onboarding 2 | PASS | 149 ms |
| TC-008 | Splash & Onboarding | Onboarding 2 Next button advances to Onboarding 3 | PASS | 131 ms |
| TC-009 | Splash & Onboarding | Onboarding 3 primary CTA navigates to /login or /register | PASS | 354 ms |
| TC-010 | Splash & Onboarding | Onboarding 1 Skip button navigates directly to /login | PASS | 140 ms |
| TC-011 | Splash & Onboarding | Route / renders with zero console errors | PASS | 97 ms |
| TC-012 | Splash & Onboarding | Route / has no horizontal overflow at 1440px | PASS | 91 ms |
| TC-013 | Splash & Onboarding | Route / has no horizontal overflow at 390px mobile | PASS | 450 ms |
| TC-014 | Splash & Onboarding | Route /onboarding-1 renders with zero console errors | PASS | 97 ms |
| TC-015 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 1440px | PASS | 124 ms |
| TC-016 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 390px mobile | PASS | 467 ms |
| TC-017 | Splash & Onboarding | Route /onboarding-2 renders with zero console errors | PASS | 95 ms |
| TC-018 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 1440px | PASS | 110 ms |
| TC-019 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 390px mobile | PASS | 460 ms |
| TC-020 | Splash & Onboarding | Route /onboarding-3 renders with zero console errors | PASS | 97 ms |
| TC-021 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 1440px | PASS | 107 ms |
| TC-022 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 390px mobile | PASS | 473 ms |
| TC-023 | Splash & Onboarding | Unknown route redirects to splash / | PASS | 161 ms |
| TC-024 | Splash & Onboarding | Splash auto-redirect or CTA moves user off / | PASS | 297 ms |
| TC-025 | Auth & Login | Login page renders Welcome back heading | PASS | 103 ms |
| TC-026 | Auth & Login | Login page renders Email input with placeholder you@example.com | PASS | 15 ms |
| TC-027 | Auth & Login | Login page renders Password input masked by default | PASS | 8 ms |
| TC-028 | Auth & Login | Password visibility toggle switches type to text and back | PASS | 60 ms |
| TC-029 | Auth & Login | Login rejects empty email and empty password | PASS | 183 ms |
| TC-030 | Auth & Login | Login rejects email-only submission without password | PASS | 265 ms |
| TC-031 | Auth & Login | Login rejects password-only submission without email | PASS | 252 ms |
| TC-032 | Auth & Login | Login rejects whitespace-only email | PASS | 319 ms |
| TC-033 | Auth & Login | Login rejects invalid/unknown credentials (nonexistent1@example.com) | PASS | 340 ms |
| TC-034 | Auth & Login | Login rejects invalid/unknown credentials (unknown.user@test.org) | PASS | 324 ms |
| TC-035 | Auth & Login | Login rejects invalid/unknown credentials (no-such-account@domain.com) | PASS | 315 ms |
| TC-036 | Auth & Login | Login rejects invalid/unknown credentials (invalidformat) | PASS | 348 ms |
| TC-037 | Auth & Login | Login rejects invalid/unknown credentials (test@) | PASS | 372 ms |
| TC-038 | Auth & Login | Login rejects invalid/unknown credentials (@example.com) | PASS | 350 ms |
| TC-039 | Auth & Login | Login rejects invalid/unknown credentials (sql" OR 1=1--@evil.com) | PASS | 365 ms |
| TC-040 | Auth & Login | Login rejects invalid/unknown credentials (xss<script>@evil.com) | PASS | 323 ms |
| TC-041 | Auth & Login | Pressing Enter in password input triggers login submission | PASS | 472 ms |
| TC-042 | Auth & Login | Forgot Password link navigates to /forgot-password | PASS | 211 ms |
| TC-043 | Auth & Login | Forgot Password page renders reset UI cleanly | PASS | 93 ms |
| TC-044 | Auth & Login | Sign Up link on login navigates to /register | PASS | 183 ms |
| TC-045 | Auth & Login | Register page renders Create Account heading | PASS | 98 ms |
| TC-046 | Auth & Login | Register rejects empty First and Last Name | PASS | 189 ms |
| TC-047 | Auth & Login | Register rejects missing Last Name | PASS | 266 ms |
| TC-048 | Auth & Login | Register rejects malformed email "plainaddress" | PASS | 360 ms |
| TC-049 | Auth & Login | Register rejects malformed email "a@b" | PASS | 359 ms |
| TC-050 | Auth & Login | Register rejects malformed email "a@b." | PASS | 402 ms |
| TC-051 | Auth & Login | Register rejects malformed email "@domain.com" | PASS | 376 ms |
| TC-052 | Auth & Login | Register rejects malformed email "user name@example.com" | PASS | 379 ms |
| TC-053 | Auth & Login | Register rejects malformed email "user@domain" | PASS | 379 ms |
| TC-054 | Auth & Login | Register rejects short password (1 chars < 8) | PASS | 429 ms |
| TC-055 | Auth & Login | Register rejects short password (3 chars < 8) | PASS | 403 ms |
| TC-056 | Auth & Login | Register rejects short password (6 chars < 8) | PASS | 424 ms |
| TC-057 | Auth & Login | Register rejects short password (7 chars < 8) | PASS | 441 ms |
| TC-058 | Auth & Login | Register rejects mismatched Confirm Password | PASS | 472 ms |
| TC-059 | Auth & Login | Register Sign In link returns to /login | PASS | 188 ms |
| TC-060 | Auth & Login | Direct visit to /otp-verify without email state redirects to /register | PASS | 93 ms |
| TC-061 | Auth & Login | Valid registration submits to backend and routes to /otp-verify with 6-digit demo code | PASS | 483 ms |
| TC-062 | Auth & Login | OTP Verify rejects incomplete (< 6 digits) code | PASS | 120 ms |
| TC-063 | Auth & Login | OTP Verify rejects wrong 6-digit code | PASS | 471 ms |
| TC-064 | Auth & Login | OTP Resend generates a new verification code | PASS | 252 ms |
| TC-065 | Auth & Login | Valid OTP verifies account and redirects to /profile-setup | PASS | 369 ms |
| TC-066 | Auth & Login | Duplicate email registration is rejected by backend | PASS | 531 ms |
| TC-067 | Auth & Login | Verified user can sign in with valid email and password | PASS | 415 ms |
| TC-068 | Auth & Login | Authenticated user visiting /login redirects to /home | PASS | 119 ms |
| TC-069 | Auth & Login | Authenticated user visiting /register redirects to /home | PASS | 115 ms |
| TC-070 | Auth & Login | Verified user wrong password is rejected | PASS | 340 ms |
| TC-071 | Auth & Login | Login email input retains typed value before submit | PASS | 166 ms |
| TC-072 | Auth & Login | Login email trims or accepts uppercase email during sign in | PASS | 316 ms |
| TC-073 | Auth & Login | Auth token persists across page reload on /home | PASS | 342 ms |
| TC-074 | Auth & Login | Auth token stored in localStorage after sign in | PASS | 5 ms |
| TC-075 | Auth & Login | Sign Out from Settings clears session and redirects to /login | PASS | 196 ms |
| TC-076 | Auth & Login | After Sign Out, navigating back to /home redirects to /login | PASS | 95 ms |
| TC-077 | Auth & Login | Register password input masks characters with type="password" | PASS | 98 ms |
| TC-078 | Auth & Login | Register confirm password input masks characters with type="password" | PASS | 7 ms |
| TC-079 | Auth & Login | Register displays Terms of Service and Privacy Policy notice | PASS | 4 ms |
| TC-080 | Auth & Login | Login split layout displays brand headline on desktop | PASS | 95 ms |
| TC-081 | Auth & Login | Register split layout displays brand headline on desktop | PASS | 95 ms |
| TC-082 | Auth & Login | Sign In button is enabled initially on /login | PASS | 100 ms |
| TC-083 | Auth & Login | Create Account button is enabled initially on /register | PASS | 94 ms |
| TC-084 | Auth & Login | Login clears previous error message on next valid attempt | PASS | 449 ms |
| TC-085 | Auth & Login | Re-signing out cleanly returns to /login | PASS | 198 ms |
| TC-086 | Auth & Login | Login rejects malformed or unknown identifier "a@b.c" | PASS | 323 ms |
| TC-087 | Auth & Login | Login rejects malformed or unknown identifier "no-at-symbol.com" | PASS | 321 ms |
| TC-088 | Auth & Login | Login rejects malformed or unknown identifier "missing-tld@domain" | PASS | 336 ms |
| TC-089 | Auth & Login | Login rejects malformed or unknown identifier "double..dot@example.com" | PASS | 314 ms |
| TC-090 | Auth & Login | Login rejects malformed or unknown identifier "spaces in@example.com" | PASS | 309 ms |
| TC-091 | Auth & Login | Login rejects malformed or unknown identifier "trailingdot@example.com." | PASS | 332 ms |
| TC-092 | Auth & Login | Login rejects malformed or unknown identifier "leadingdot.@example.com" | PASS | 316 ms |
| TC-093 | Auth & Login | Login rejects malformed or unknown identifier "bad!#char@domain" | PASS | 307 ms |
| TC-094 | Auth & Login | Login rejects malformed or unknown identifier "12345" | PASS | 311 ms |
| TC-095 | Auth & Login | Login rejects malformed or unknown identifier "onlynumbers999" | PASS | 333 ms |
| TC-096 | Auth Guards | Unauthenticated access to /profile-setup redirects to /login | PASS | 95 ms |
| TC-097 | Auth Guards | Unauthenticated access to /permissions redirects to /login | PASS | 92 ms |
| TC-098 | Auth Guards | Unauthenticated access to /home redirects to /login | PASS | 111 ms |
| TC-099 | Auth Guards | Unauthenticated access to /voice redirects to /login | PASS | 96 ms |
| TC-100 | Auth Guards | Unauthenticated access to /tasks redirects to /login | PASS | 108 ms |
| TC-101 | Auth Guards | Unauthenticated access to /create-task redirects to /login | PASS | 93 ms |
| TC-102 | Auth Guards | Unauthenticated access to /task-detail redirects to /login | PASS | 95 ms |
| TC-103 | Auth Guards | Unauthenticated access to /edit-task redirects to /login | PASS | 94 ms |
| TC-104 | Auth Guards | Unauthenticated access to /calendar redirects to /login | PASS | 95 ms |
| TC-105 | Auth Guards | Unauthenticated access to /notifications redirects to /login | PASS | 92 ms |
| TC-106 | Auth Guards | Unauthenticated access to /search redirects to /login | PASS | 112 ms |
| TC-107 | Auth Guards | Unauthenticated access to /ai-insights redirects to /login | PASS | 91 ms |
| TC-108 | Auth Guards | Unauthenticated access to /focus-mode redirects to /login | PASS | 94 ms |
| TC-109 | Auth Guards | Unauthenticated access to /team redirects to /login | PASS | 92 ms |
| TC-110 | Auth Guards | Unauthenticated access to /invite-team redirects to /login | PASS | 95 ms |
| TC-111 | Auth Guards | Unauthenticated access to /team-member redirects to /login | PASS | 94 ms |
| TC-112 | Auth Guards | Unauthenticated access to /projects redirects to /login | PASS | 98 ms |
| TC-113 | Auth Guards | Unauthenticated access to /project-detail redirects to /login | PASS | 108 ms |
| TC-114 | Auth Guards | Unauthenticated access to /create-project redirects to /login | PASS | 94 ms |
| TC-115 | Auth Guards | Unauthenticated access to /analytics redirects to /login | PASS | 94 ms |
| TC-116 | Auth Guards | Unauthenticated access to /productivity-report redirects to /login | PASS | 95 ms |
| TC-117 | Auth Guards | Unauthenticated access to /goals redirects to /login | PASS | 110 ms |
| TC-118 | Auth Guards | Unauthenticated access to /create-goal redirects to /login | PASS | 92 ms |
| TC-119 | Auth Guards | Unauthenticated access to /habits redirects to /login | PASS | 111 ms |
| TC-120 | Auth Guards | Unauthenticated access to /reminders redirects to /login | PASS | 110 ms |
| TC-121 | Auth Guards | Unauthenticated access to /create-reminder redirects to /login | PASS | 110 ms |
| TC-122 | Auth Guards | Unauthenticated access to /voice-commands redirects to /login | PASS | 124 ms |
| TC-123 | Auth Guards | Unauthenticated access to /ai-chat redirects to /login | PASS | 107 ms |
| TC-124 | Auth Guards | Unauthenticated access to /settings redirects to /login | PASS | 95 ms |
| TC-125 | Auth Guards | Unauthenticated access to /profile redirects to /login | PASS | 96 ms |
| TC-126 | Auth Guards | Unauthenticated access to /edit-profile redirects to /login | PASS | 108 ms |
| TC-127 | Auth Guards | Unauthenticated access to /appearance redirects to /login | PASS | 95 ms |
| TC-128 | Auth Guards | Unauthenticated access to /notification-settings redirects to /login | PASS | 90 ms |
| TC-129 | Auth Guards | Unauthenticated access to /privacy redirects to /login | PASS | 98 ms |
| TC-130 | Auth Guards | Unauthenticated access to /security redirects to /login | PASS | 93 ms |
| TC-131 | Auth Guards | Unauthenticated access to /integrations redirects to /login | PASS | 109 ms |
| TC-132 | Auth Guards | Unauthenticated access to /premium redirects to /login | PASS | 110 ms |
| TC-133 | Auth Guards | Unauthenticated access to /task-complete redirects to /login | PASS | 108 ms |
| TC-134 | Auth Guards | Public route /help is accessible without authentication | PASS | 108 ms |
| TC-135 | Auth Guards | Public route /faq is accessible without authentication | PASS | 97 ms |
| TC-136 | Auth Guards | Public route /about is accessible without authentication | PASS | 108 ms |
| TC-137 | Auth Guards | Public route /offline is accessible without authentication | PASS | 95 ms |
| TC-138 | Auth Guards | Public route /forgot-password is accessible without authentication | PASS | 93 ms |
| TC-139 | Auth Guards | Public route /register is accessible without authentication | PASS | 97 ms |
| TC-140 | Navigation & Layout | Desktop shell renders Sidebar navigation on /home | PASS | 99 ms |
| TC-141 | Navigation & Layout | Desktop shell renders HeaderBar on /home | PASS | 10 ms |
| TC-142 | Navigation & Layout | Authenticated route /home renders "Total Tasks" | PASS | 96 ms |
| TC-143 | Navigation & Layout | Route /home has zero horizontal overflow at 1440x900 | PASS | 92 ms |
| TC-144 | Navigation & Layout | Authenticated route /tasks renders "My Tasks" | PASS | 94 ms |
| TC-145 | Navigation & Layout | Route /tasks has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-146 | Navigation & Layout | Authenticated route /voice renders "Voice" | PASS | 126 ms |
| TC-147 | Navigation & Layout | Route /voice has zero horizontal overflow at 1440x900 | PASS | 90 ms |
| TC-148 | Navigation & Layout | Authenticated route /calendar renders "Calendar" | PASS | 108 ms |
| TC-149 | Navigation & Layout | Route /calendar has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-150 | Navigation & Layout | Authenticated route /projects renders "Projects" | PASS | 92 ms |
| TC-151 | Navigation & Layout | Route /projects has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-152 | Navigation & Layout | Authenticated route /goals renders "Goals" | PASS | 91 ms |
| TC-153 | Navigation & Layout | Route /goals has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-154 | Navigation & Layout | Authenticated route /habits renders "Habits" | PASS | 135 ms |
| TC-155 | Navigation & Layout | Route /habits has zero horizontal overflow at 1440x900 | PASS | 95 ms |
| TC-156 | Navigation & Layout | Authenticated route /reminders renders "Reminders" | PASS | 91 ms |
| TC-157 | Navigation & Layout | Route /reminders has zero horizontal overflow at 1440x900 | PASS | 95 ms |
| TC-158 | Navigation & Layout | Authenticated route /focus-mode renders "Focus" | PASS | 109 ms |
| TC-159 | Navigation & Layout | Route /focus-mode has zero horizontal overflow at 1440x900 | PASS | 93 ms |
| TC-160 | Navigation & Layout | Authenticated route /analytics renders "Analytics" | PASS | 94 ms |
| TC-161 | Navigation & Layout | Route /analytics has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-162 | Navigation & Layout | Authenticated route /productivity-report renders "Productivity" | PASS | 90 ms |
| TC-163 | Navigation & Layout | Route /productivity-report has zero horizontal overflow at 1440x900 | PASS | 95 ms |
| TC-164 | Navigation & Layout | Authenticated route /ai-insights renders "Insights" | PASS | 95 ms |
| TC-165 | Navigation & Layout | Route /ai-insights has zero horizontal overflow at 1440x900 | PASS | 112 ms |
| TC-166 | Navigation & Layout | Authenticated route /ai-chat renders "AI" | PASS | 93 ms |
| TC-167 | Navigation & Layout | Route /ai-chat has zero horizontal overflow at 1440x900 | PASS | 112 ms |
| TC-168 | Navigation & Layout | Authenticated route /team renders "Team" | PASS | 106 ms |
| TC-169 | Navigation & Layout | Route /team has zero horizontal overflow at 1440x900 | PASS | 94 ms |
| TC-170 | Navigation & Layout | Authenticated route /settings renders "Settings" | PASS | 108 ms |
| TC-171 | Navigation & Layout | Route /settings has zero horizontal overflow at 1440x900 | PASS | 97 ms |
| TC-172 | Navigation & Layout | Mobile viewport (390x844) renders /home without horizontal overflow | PASS | 486 ms |
| TC-173 | Navigation & Layout | Tablet viewport (768x1024) renders /home without horizontal overflow | PASS | 159 ms |
| TC-174 | Navigation & Layout | Mobile viewport (390x844) renders /tasks without horizontal overflow | PASS | 466 ms |
| TC-175 | Navigation & Layout | Tablet viewport (768x1024) renders /settings without horizontal overflow | PASS | 123 ms |
| TC-176 | Tasks CRUD | Create Task screen renders Task Title, Date, Time, Priority, Category | PASS | 131 ms |
| TC-177 | Tasks CRUD | Create Task rejects empty Task Title | PASS | 185 ms |
| TC-178 | Tasks CRUD | Create Task rejects Time without Date | PASS | 292 ms |
| TC-179 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=High | PASS | 447 ms |
| TC-180 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Medium | PASS | 469 ms |
| TC-181 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Low | PASS | 488 ms |
| TC-182 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=High | PASS | 453 ms |
| TC-183 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Medium | PASS | 450 ms |
| TC-184 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Low | PASS | 486 ms |
| TC-185 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=High | PASS | 468 ms |
| TC-186 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Medium | PASS | 455 ms |
| TC-187 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Low | PASS | 454 ms |
| TC-188 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=High | PASS | 469 ms |
| TC-189 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Medium | PASS | 480 ms |
| TC-190 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Low | PASS | 453 ms |
| TC-191 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=High | PASS | 452 ms |
| TC-192 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Medium | PASS | 470 ms |
| TC-193 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Low | PASS | 439 ms |
| TC-194 | Tasks CRUD | Create Task with explicit Date and Time stores timestamp and renders on Tasks | PASS | 344 ms |
| TC-195 | Tasks CRUD | Create Task voice mic toggle shows listening banner | PASS | 153 ms |
| TC-196 | Tasks CRUD | Created task "Sel Work High 8027" appears in /tasks list | PASS | 118 ms |
| TC-197 | Tasks CRUD | Created task "Sel Work Medium 8474" appears in /tasks list | PASS | 92 ms |
| TC-198 | Tasks CRUD | Created task "Sel Work Low 8943" appears in /tasks list | PASS | 95 ms |
| TC-199 | Tasks CRUD | Created task "Sel Personal High 9431" appears in /tasks list | PASS | 92 ms |
| TC-200 | Tasks CRUD | Created task "Sel Personal Medium 9884" appears in /tasks list | PASS | 93 ms |
| TC-201 | Tasks CRUD | Created task "Sel Personal Low 0334" appears in /tasks list | PASS | 96 ms |
| TC-202 | Tasks CRUD | Created task "Sel Meeting High 0820" appears in /tasks list | PASS | 94 ms |
| TC-203 | Tasks CRUD | Created task "Sel Meeting Medium 1288" appears in /tasks list | PASS | 126 ms |
| TC-204 | Tasks CRUD | Created task "Sel Meeting Low 1743" appears in /tasks list | PASS | 109 ms |
| TC-205 | Tasks CRUD | Created task "Sel Health High 2197" appears in /tasks list | PASS | 97 ms |
| TC-206 | Tasks CRUD | Task Dashboard filter tab "all" switches active filter | PASS | 204 ms |
| TC-207 | Tasks CRUD | Task Dashboard filter tab "today" switches active filter | PASS | 185 ms |
| TC-208 | Tasks CRUD | Task Dashboard filter tab "upcoming" switches active filter | PASS | 190 ms |
| TC-209 | Tasks CRUD | Task Dashboard filter tab "overdue" switches active filter | PASS | 203 ms |
| TC-210 | Tasks CRUD | Task Dashboard filter tab "done" switches active filter | PASS | 186 ms |
| TC-211 | Tasks CRUD | Task Dashboard search box filters tasks by title | PASS | 184 ms |
| TC-212 | Tasks CRUD | Task Dashboard search box hides non-matching tasks | PASS | 256 ms |
| TC-213 | Tasks CRUD | Add Task button on /tasks navigates to /create-task | PASS | 217 ms |
| TC-214 | Tasks CRUD | Clicking a task opens /task-detail | PASS | 182 ms |
| TC-215 | Tasks CRUD | Edit Task updates task title and persists | PASS | 533 ms |
| TC-216 | Tasks CRUD | Task persistence check #1 after page reload on /tasks | PASS | 126 ms |
| TC-217 | Tasks CRUD | Task persistence check #2 after page reload on /tasks | PASS | 95 ms |
| TC-218 | Tasks CRUD | Task persistence check #3 after page reload on /tasks | PASS | 121 ms |
| TC-219 | Tasks CRUD | Task persistence check #4 after page reload on /tasks | PASS | 97 ms |
| TC-220 | Tasks CRUD | Task persistence check #5 after page reload on /tasks | PASS | 94 ms |
| TC-221 | Tasks CRUD | Task persistence check #6 after page reload on /tasks | PASS | 93 ms |
| TC-222 | Tasks CRUD | Task persistence check #7 after page reload on /tasks | PASS | 94 ms |
| TC-223 | Tasks CRUD | Task persistence check #8 after page reload on /tasks | PASS | 93 ms |
| TC-224 | Tasks CRUD | Task persistence check #9 after page reload on /tasks | PASS | 93 ms |
| TC-225 | Tasks CRUD | Task persistence check #10 after page reload on /tasks | PASS | 95 ms |
| TC-226 | Tasks CRUD | Task persistence check #11 after page reload on /tasks | PASS | 110 ms |
| TC-227 | Tasks CRUD | Task persistence check #12 after page reload on /tasks | PASS | 109 ms |
| TC-228 | Tasks CRUD | Task persistence check #13 after page reload on /tasks | PASS | 110 ms |
| TC-229 | Tasks CRUD | Task persistence check #14 after page reload on /tasks | PASS | 92 ms |
| TC-230 | Workspace Modules | Projects List renders heading and + New Project button | PASS | 99 ms |
| TC-231 | Workspace Modules | New Project button navigates to /create-project | PASS | 106 ms |
| TC-232 | Workspace Modules | Create Project #1 and verify it appears in Projects List | PASS | 241 ms |
| TC-233 | Workspace Modules | Create Project #2 and verify it appears in Projects List | PASS | 436 ms |
| TC-234 | Workspace Modules | Create Project #3 and verify it appears in Projects List | PASS | 233 ms |
| TC-235 | Workspace Modules | Create Project #4 and verify it appears in Projects List | PASS | 459 ms |
| TC-236 | Workspace Modules | Create Project #5 and verify it appears in Projects List | PASS | 417 ms |
| TC-237 | Workspace Modules | Clicking a project card opens /project-detail | PASS | 155 ms |
| TC-238 | Workspace Modules | Goals Screen renders Active Goals summary cards | PASS | 93 ms |
| TC-239 | Workspace Modules | Add Goal button navigates to /create-goal | PASS | 106 ms |
| TC-240 | Workspace Modules | Create Goal #1 and verify it appears on /goals | PASS | 464 ms |
| TC-241 | Workspace Modules | Create Goal #2 and verify it appears on /goals | PASS | 260 ms |
| TC-242 | Workspace Modules | Create Goal #3 and verify it appears on /goals | PASS | 296 ms |
| TC-243 | Workspace Modules | Create Goal #4 and verify it appears on /goals | PASS | 472 ms |
| TC-244 | Workspace Modules | Create Goal #5 and verify it appears on /goals | PASS | 436 ms |
| TC-245 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 1) | PASS | 106 ms |
| TC-246 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 2) | PASS | 95 ms |
| TC-247 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 3) | PASS | 93 ms |
| TC-248 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 4) | PASS | 98 ms |
| TC-249 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 5) | PASS | 108 ms |
| TC-250 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 6) | PASS | 109 ms |
| TC-251 | Workspace Modules | Reminders Screen renders heading and + Add button | PASS | 98 ms |
| TC-252 | Workspace Modules | Add Reminder button navigates to /create-reminder | PASS | 139 ms |
| TC-253 | Workspace Modules | Create Reminder #1 and verify it persists on /reminders | PASS | 426 ms |
| TC-254 | Workspace Modules | Create Reminder #2 and verify it persists on /reminders | PASS | 241 ms |
| TC-255 | Workspace Modules | Create Reminder #3 and verify it persists on /reminders | PASS | 359 ms |
| TC-256 | Workspace Modules | Create Reminder #4 and verify it persists on /reminders | PASS | 564 ms |
| TC-257 | Workspace Modules | Create Reminder #5 and verify it persists on /reminders | PASS | 271 ms |
| TC-258 | Workspace Modules | Create Reminder #6 and verify it persists on /reminders | PASS | 277 ms |
| TC-259 | Workspace Modules | Calendar view renders schedule grid and controls (check 1) | PASS | 108 ms |
| TC-260 | Workspace Modules | Calendar view renders schedule grid and controls (check 2) | PASS | 110 ms |
| TC-261 | Workspace Modules | Calendar view renders schedule grid and controls (check 3) | PASS | 111 ms |
| TC-262 | Workspace Modules | Calendar view renders schedule grid and controls (check 4) | PASS | 111 ms |
| TC-263 | Workspace Modules | Calendar view renders schedule grid and controls (check 5) | PASS | 112 ms |
| TC-264 | Workspace Modules | Calendar view renders schedule grid and controls (check 6) | PASS | 111 ms |
| TC-265 | Workspace Modules | Calendar view renders schedule grid and controls (check 7) | PASS | 111 ms |
| TC-266 | Workspace Modules | Calendar view renders schedule grid and controls (check 8) | PASS | 111 ms |
| TC-267 | Workspace Modules | Calendar view renders schedule grid and controls (check 9) | PASS | 109 ms |
| TC-268 | Workspace Modules | Calendar view renders schedule grid and controls (check 10) | PASS | 108 ms |
| TC-269 | Workspace Modules | Calendar view renders schedule grid and controls (check 11) | PASS | 110 ms |
| TC-270 | Workspace Modules | Calendar view renders schedule grid and controls (check 12) | PASS | 112 ms |
| TC-271 | AI & Analytics | AI Chat sends prompt "Show my open tasks" and receives response | PASS | 623 ms |
| TC-272 | AI & Analytics | AI Chat sends prompt "What are my high priority items?" and receives response | PASS | 577 ms |
| TC-273 | AI & Analytics | AI Chat sends prompt "Summarize my projects" and receives response | PASS | 575 ms |
| TC-274 | AI & Analytics | AI Chat sends prompt "Plan my schedule for today" and receives response | PASS | 579 ms |
| TC-275 | AI & Analytics | AI Chat sends prompt "List my goals" and receives response | PASS | 575 ms |
| TC-276 | AI & Analytics | AI Chat sends prompt "Give me a productivity tip" and receives response | PASS | 577 ms |
| TC-277 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 1) | PASS | 94 ms |
| TC-278 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 2) | PASS | 95 ms |
| TC-279 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 3) | PASS | 110 ms |
| TC-280 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 1) | PASS | 109 ms |
| TC-281 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 2) | PASS | 112 ms |
| TC-282 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 3) | PASS | 93 ms |
| TC-283 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 1) | PASS | 93 ms |
| TC-284 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 2) | PASS | 97 ms |
| TC-285 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 3) | PASS | 93 ms |
| TC-286 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 1) | PASS | 98 ms |
| TC-287 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 2) | PASS | 94 ms |
| TC-288 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 3) | PASS | 95 ms |
| TC-289 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 1) | PASS | 92 ms |
| TC-290 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 2) | PASS | 93 ms |
| TC-291 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 3) | PASS | 92 ms |
| TC-292 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 1) | PASS | 113 ms |
| TC-293 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 2) | PASS | 92 ms |
| TC-294 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 3) | PASS | 96 ms |
| TC-295 | Settings & Team | Settings/Support route /settings renders "Settings" | PASS | 108 ms |
| TC-296 | Settings & Team | Settings/Support route /settings has non-empty interactive controls | PASS | 94 ms |
| TC-297 | Settings & Team | Settings/Support route /profile renders "Profile" | PASS | 92 ms |
| TC-298 | Settings & Team | Settings/Support route /profile has non-empty interactive controls | PASS | 97 ms |
| TC-299 | Settings & Team | Settings/Support route /edit-profile renders "Edit Profile" | PASS | 95 ms |
| TC-300 | Settings & Team | Settings/Support route /edit-profile has non-empty interactive controls | PASS | 97 ms |
| TC-301 | Settings & Team | Settings/Support route /appearance renders "Appearance" | PASS | 110 ms |
| TC-302 | Settings & Team | Settings/Support route /appearance has non-empty interactive controls | PASS | 123 ms |
| TC-303 | Settings & Team | Settings/Support route /notification-settings renders "Notifications" | PASS | 96 ms |
| TC-304 | Settings & Team | Settings/Support route /notification-settings has non-empty interactive controls | PASS | 95 ms |
| TC-305 | Settings & Team | Settings/Support route /privacy renders "Privacy" | PASS | 93 ms |
| TC-306 | Settings & Team | Settings/Support route /privacy has non-empty interactive controls | PASS | 111 ms |
| TC-307 | Settings & Team | Settings/Support route /security renders "Security" | PASS | 125 ms |
| TC-308 | Settings & Team | Settings/Support route /security has non-empty interactive controls | PASS | 95 ms |
| TC-309 | Settings & Team | Settings/Support route /integrations renders "Integrations" | PASS | 110 ms |
| TC-310 | Settings & Team | Settings/Support route /integrations has non-empty interactive controls | PASS | 93 ms |
| TC-311 | Settings & Team | Settings/Support route /premium renders "Premium" | PASS | 91 ms |
| TC-312 | Settings & Team | Settings/Support route /premium has non-empty interactive controls | PASS | 112 ms |
| TC-313 | Settings & Team | Settings/Support route /help renders "Help" | PASS | 126 ms |
| TC-314 | Settings & Team | Settings/Support route /help has non-empty interactive controls | PASS | 111 ms |
| TC-315 | Settings & Team | Settings/Support route /faq renders "FAQ" | PASS | 109 ms |
| TC-316 | Settings & Team | Settings/Support route /faq has non-empty interactive controls | PASS | 107 ms |
| TC-317 | Settings & Team | Settings/Support route /about renders "About" | PASS | 109 ms |
| TC-318 | Settings & Team | Settings/Support route /about has non-empty interactive controls | PASS | 110 ms |
| TC-319 | Settings & Team | Settings/Support route /offline renders "Offline" | PASS | 124 ms |
| TC-320 | Settings & Team | Settings/Support route /offline has non-empty interactive controls | PASS | 110 ms |
| TC-321 | Settings & Team | Team screen renders team list and Invite action | PASS | 106 ms |
| TC-322 | Settings & Team | Invite Team page loads form cleanly | PASS | 110 ms |
| TC-323 | Settings & Team | Team Member Detail route renders cleanly | PASS | 95 ms |
| TC-324 | Settings & Team | Notifications screen renders notifications list | PASS | 93 ms |
| TC-325 | Settings & Team | Search screen renders search bar and matches created tasks | PASS | 494 ms |
| TC-326 | Settings & Team | Home Dashboard KPI summary card check #1 | PASS | 99 ms |
| TC-327 | Settings & Team | Home Dashboard KPI summary card check #2 | PASS | 98 ms |
| TC-328 | Settings & Team | Home Dashboard KPI summary card check #3 | PASS | 111 ms |
| TC-329 | Settings & Team | Home Dashboard KPI summary card check #4 | PASS | 106 ms |
| TC-330 | Settings & Team | Home Dashboard KPI summary card check #5 | PASS | 109 ms |

</details>

<details><summary>🔍 View All 305 API Integration Test Cases (🟢 PASSED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| API-001 | API - Health & Auth | GET /api/health returns 200 and { ok: true } | PASS | 91 ms |
| API-002 | API - Health & Auth | GET /api/health returns application/json content-type | PASS | 4 ms |
| API-003 | API - Health & Auth | POST /api/health without auth is rejected (401/404) | PASS | 9 ms |
| API-004 | API - Health & Auth | POST /api/auth/register rejects missing all fields | PASS | 7 ms |
| API-005 | API - Health & Auth | POST /api/auth/register rejects missing firstName | PASS | 9 ms |
| API-006 | API - Health & Auth | POST /api/auth/register rejects missing lastName | PASS | 15 ms |
| API-007 | API - Health & Auth | POST /api/auth/register rejects missing email | PASS | 15 ms |
| API-008 | API - Health & Auth | POST /api/auth/register rejects missing password | PASS | 17 ms |
| API-009 | API - Health & Auth | POST /api/auth/register rejects blank firstName | PASS | 16 ms |
| API-010 | API - Health & Auth | POST /api/auth/register rejects blank lastName | PASS | 17 ms |
| API-011 | API - Health & Auth | POST /api/auth/register rejects invalid email no-@ | PASS | 14 ms |
| API-012 | API - Health & Auth | POST /api/auth/register rejects invalid email no-tld | PASS | 16 ms |
| API-013 | API - Health & Auth | POST /api/auth/register rejects invalid email spaces | PASS | 3 ms |
| API-014 | API - Health & Auth | POST /api/auth/register rejects short password 1 char | PASS | 12 ms |
| API-015 | API - Health & Auth | POST /api/auth/register rejects short password 7 chars | PASS | 5 ms |
| API-016 | API - Health & Auth | POST /api/auth/register rejects empty password | PASS | 10 ms |
| API-017 | API - Health & Auth | POST /api/auth/register rejects non-string email number | PASS | 15 ms |
| API-018 | API - Health & Auth | POST /api/auth/register rejects non-string password array | PASS | 16 ms |
| API-019 | API - Health & Auth | POST /api/auth/register creates unverified user and returns demoCode | PASS | 82 ms |
| API-020 | API - Health & Auth | POST /api/auth/login before verification returns 403 UNVERIFIED | PASS | 70 ms |
| API-021 | API - Health & Auth | POST /api/auth/resend issues a fresh 6-digit code | PASS | 5 ms |
| API-022 | API - Health & Auth | POST /api/auth/verify rejects missing email | PASS | 17 ms |
| API-023 | API - Health & Auth | POST /api/auth/verify rejects missing code | PASS | 17 ms |
| API-024 | API - Health & Auth | POST /api/auth/verify rejects short 3-digit code | PASS | 3 ms |
| API-025 | API - Health & Auth | POST /api/auth/verify rejects alpha code | PASS | 10 ms |
| API-026 | API - Health & Auth | POST /api/auth/verify rejects wrong 6-digit code | PASS | 16 ms |
| API-027 | API - Health & Auth | POST /api/auth/verify rejects unknown email | PASS | 16 ms |
| API-028 | API - Health & Auth | POST /api/auth/verify activates account and returns bearer token | PASS | 15 ms |
| API-029 | API - Health & Auth | POST /api/auth/register rejects duplicate verified email | PASS | 16 ms |
| API-030 | API - Health & Auth | GET /api/auth/me returns current authenticated user | PASS | 3 ms |
| API-031 | API - Health & Auth | GET /api/auth/me rejects no Authorization header | PASS | 13 ms |
| API-032 | API - Health & Auth | GET /api/auth/me rejects empty Bearer token | PASS | 3 ms |
| API-033 | API - Health & Auth | GET /api/auth/me rejects malformed token | PASS | 13 ms |
| API-034 | API - Health & Auth | GET /api/auth/me rejects random hex token | PASS | 15 ms |
| API-035 | API - Health & Auth | GET /api/auth/me rejects SQL injection token | PASS | 15 ms |
| API-036 | API - Health & Auth | POST /api/auth/login rejects missing body | PASS | 16 ms |
| API-037 | API - Health & Auth | POST /api/auth/login rejects missing password | PASS | 89 ms |
| API-038 | API - Health & Auth | POST /api/auth/login rejects missing email | PASS | 3 ms |
| API-039 | API - Health & Auth | POST /api/auth/login rejects wrong password | PASS | 80 ms |
| API-040 | API - Health & Auth | POST /api/auth/login rejects unknown email | PASS | 14 ms |
| API-041 | API - Health & Auth | POST /api/auth/login rejects case wrong password | PASS | 78 ms |
| API-042 | API - Health & Auth | POST /api/auth/login succeeds with uppercase email and valid password | PASS | 70 ms |
| API-043 | API - Health & Auth | POST /api/auth/logout invalidates active session token | PASS | 7 ms |
| API-044 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #1 | PASS | 16 ms |
| API-045 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #2 | PASS | 16 ms |
| API-046 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #3 | PASS | 15 ms |
| API-047 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #4 | PASS | 14 ms |
| API-048 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #5 | PASS | 17 ms |
| API-049 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #6 | PASS | 16 ms |
| API-050 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #7 | PASS | 16 ms |
| API-051 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #8 | PASS | 14 ms |
| API-052 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #9 | PASS | 16 ms |
| API-053 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #10 | PASS | 16 ms |
| API-054 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #11 | PASS | 15 ms |
| API-055 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #12 | PASS | 16 ms |
| API-056 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #13 | PASS | 17 ms |
| API-057 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #14 | PASS | 15 ms |
| API-058 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #15 | PASS | 14 ms |
| API-059 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #16 | PASS | 16 ms |
| API-060 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #17 | PASS | 2 ms |
| API-061 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #18 | PASS | 11 ms |
| API-062 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #19 | PASS | 16 ms |
| API-063 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #20 | PASS | 16 ms |
| API-064 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #21 | PASS | 4 ms |
| API-065 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #22 | PASS | 13 ms |
| API-066 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #23 | PASS | 15 ms |
| API-067 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #24 | PASS | 15 ms |
| API-068 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #25 | PASS | 16 ms |
| API-069 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #26 | PASS | 2 ms |
| API-070 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #27 | PASS | 13 ms |
| API-071 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #28 | PASS | 15 ms |
| API-072 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #29 | PASS | 16 ms |
| API-073 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #30 | PASS | 2 ms |
| API-074 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #31 | PASS | 15 ms |
| API-075 | API - Tasks & Projects | GET /api/tasks returns 200 and tasks array for UserA | PASS | 18 ms |
| API-076 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=high | PASS | 13 ms |
| API-077 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=med | PASS | 15 ms |
| API-078 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=low | PASS | 17 ms |
| API-079 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=high | PASS | 16 ms |
| API-080 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=med | PASS | 3 ms |
| API-081 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=low | PASS | 3 ms |
| API-082 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=high | PASS | 9 ms |
| API-083 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=med | PASS | 3 ms |
| API-084 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=low | PASS | 13 ms |
| API-085 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=high | PASS | 15 ms |
| API-086 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=med | PASS | 17 ms |
| API-087 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=low | PASS | 16 ms |
| API-088 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=high | PASS | 16 ms |
| API-089 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=med | PASS | 16 ms |
| API-090 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=low | PASS | 3 ms |
| API-091 | API - Tasks & Projects | POST /api/tasks rejects empty body | PASS | 13 ms |
| API-092 | API - Tasks & Projects | POST /api/tasks rejects blank title | PASS | 15 ms |
| API-093 | API - Tasks & Projects | POST /api/tasks rejects invalid dueAt string | PASS | 15 ms |
| API-094 | API - Tasks & Projects | POST /api/tasks rejects invalid dueDate format | PASS | 6 ms |
| API-095 | API - Tasks & Projects | POST /api/tasks rejects dueTime without dueDate | PASS | 10 ms |
| API-096 | API - Tasks & Projects | POST /api/tasks rejects dueDate Feb 30 invalid calendar day | PASS | 16 ms |
| API-097 | API - Tasks & Projects | POST /api/tasks rejects dueTime 25:00 out of range | PASS | 15 ms |
| API-098 | API - Tasks & Projects | POST /api/tasks rejects dueTime 12:99 invalid minute | PASS | 14 ms |
| API-099 | API - Tasks & Projects | POST /api/tasks rejects null title | PASS | 16 ms |
| API-100 | API - Tasks & Projects | POST /api/tasks rejects empty string title | PASS | 16 ms |
| API-101 | API - Tasks & Projects | GET /api/tasks/99 retrieves created task by ID | PASS | 16 ms |
| API-102 | API - Tasks & Projects | GET /api/tasks/100 retrieves created task by ID | PASS | 14 ms |
| API-103 | API - Tasks & Projects | GET /api/tasks/101 retrieves created task by ID | PASS | 16 ms |
| API-104 | API - Tasks & Projects | GET /api/tasks/102 retrieves created task by ID | PASS | 16 ms |
| API-105 | API - Tasks & Projects | GET /api/tasks/103 retrieves created task by ID | PASS | 16 ms |
| API-106 | API - Tasks & Projects | GET /api/tasks/104 retrieves created task by ID | PASS | 14 ms |
| API-107 | API - Tasks & Projects | GET /api/tasks/105 retrieves created task by ID | PASS | 16 ms |
| API-108 | API - Tasks & Projects | GET /api/tasks/106 retrieves created task by ID | PASS | 16 ms |
| API-109 | API - Tasks & Projects | GET /api/tasks/107 retrieves created task by ID | PASS | 16 ms |
| API-110 | API - Tasks & Projects | GET /api/tasks/108 retrieves created task by ID | PASS | 16 ms |
| API-111 | API - Tasks & Projects | GET /api/tasks/99 denies UserB access to UserA task | PASS | 17 ms |
| API-112 | API - Tasks & Projects | DELETE /api/tasks/99 denies UserB deleting UserA task | PASS | 2 ms |
| API-113 | API - Tasks & Projects | GET /api/tasks/100 denies UserB access to UserA task | PASS | 12 ms |
| API-114 | API - Tasks & Projects | DELETE /api/tasks/100 denies UserB deleting UserA task | PASS | 17 ms |
| API-115 | API - Tasks & Projects | GET /api/tasks/101 denies UserB access to UserA task | PASS | 15 ms |
| API-116 | API - Tasks & Projects | DELETE /api/tasks/101 denies UserB deleting UserA task | PASS | 15 ms |
| API-117 | API - Tasks & Projects | GET /api/tasks/102 denies UserB access to UserA task | PASS | 15 ms |
| API-118 | API - Tasks & Projects | DELETE /api/tasks/102 denies UserB deleting UserA task | PASS | 15 ms |
| API-119 | API - Tasks & Projects | GET /api/tasks/103 denies UserB access to UserA task | PASS | 2 ms |
| API-120 | API - Tasks & Projects | DELETE /api/tasks/103 denies UserB deleting UserA task | PASS | 14 ms |
| API-121 | API - Tasks & Projects | PUT /api/tasks/99 marks task done=true | PASS | 16 ms |
| API-122 | API - Tasks & Projects | PUT /api/tasks/99 updates title and priority | PASS | 16 ms |
| API-123 | API - Tasks & Projects | PUT /api/tasks/100 marks task done=true | PASS | 16 ms |
| API-124 | API - Tasks & Projects | PUT /api/tasks/100 updates title and priority | PASS | 2 ms |
| API-125 | API - Tasks & Projects | PUT /api/tasks/101 marks task done=true | PASS | 2 ms |
| API-126 | API - Tasks & Projects | PUT /api/tasks/101 updates title and priority | PASS | 12 ms |
| API-127 | API - Tasks & Projects | PUT /api/tasks/102 marks task done=true | PASS | 16 ms |
| API-128 | API - Tasks & Projects | PUT /api/tasks/102 updates title and priority | PASS | 17 ms |
| API-129 | API - Tasks & Projects | PUT /api/tasks/103 marks task done=true | PASS | 15 ms |
| API-130 | API - Tasks & Projects | PUT /api/tasks/103 updates title and priority | PASS | 15 ms |
| API-131 | API - Tasks & Projects | DELETE /api/tasks/99 deletes UserA task | PASS | 5 ms |
| API-132 | API - Tasks & Projects | GET /api/tasks/99 after delete returns 404 | PASS | 11 ms |
| API-133 | API - Tasks & Projects | DELETE /api/tasks/100 deletes UserA task | PASS | 15 ms |
| API-134 | API - Tasks & Projects | GET /api/tasks/100 after delete returns 404 | PASS | 15 ms |
| API-135 | API - Tasks & Projects | DELETE /api/tasks/101 deletes UserA task | PASS | 17 ms |
| API-136 | API - Tasks & Projects | GET /api/tasks/101 after delete returns 404 | PASS | 15 ms |
| API-137 | API - Tasks & Projects | DELETE /api/tasks/102 deletes UserA task | PASS | 15 ms |
| API-138 | API - Tasks & Projects | GET /api/tasks/102 after delete returns 404 | PASS | 16 ms |
| API-139 | API - Tasks & Projects | DELETE /api/tasks/103 deletes UserA task | PASS | 16 ms |
| API-140 | API - Tasks & Projects | GET /api/tasks/103 after delete returns 404 | PASS | 16 ms |
| API-141 | API - Tasks & Projects | GET /api/projects returns projects array | PASS | 16 ms |
| API-142 | API - Tasks & Projects | POST /api/projects rejects missing name | PASS | 15 ms |
| API-143 | API - Tasks & Projects | POST /api/projects creates project #1 | PASS | 16 ms |
| API-144 | API - Tasks & Projects | GET /api/projects/:id retrieves project #1 | PASS | 2 ms |
| API-145 | API - Tasks & Projects | PUT /api/projects/:id updates project #1 name | PASS | 14 ms |
| API-146 | API - Tasks & Projects | POST /api/projects creates project #2 | PASS | 2 ms |
| API-147 | API - Tasks & Projects | GET /api/projects/:id retrieves project #2 | PASS | 14 ms |
| API-148 | API - Tasks & Projects | PUT /api/projects/:id updates project #2 name | PASS | 16 ms |
| API-149 | API - Tasks & Projects | POST /api/projects creates project #3 | PASS | 16 ms |
| API-150 | API - Tasks & Projects | GET /api/projects/:id retrieves project #3 | PASS | 15 ms |
| API-151 | API - Tasks & Projects | PUT /api/projects/:id updates project #3 name | PASS | 17 ms |
| API-152 | API - Tasks & Projects | POST /api/projects creates project #4 | PASS | 16 ms |
| API-153 | API - Tasks & Projects | GET /api/projects/:id retrieves project #4 | PASS | 15 ms |
| API-154 | API - Tasks & Projects | PUT /api/projects/:id updates project #4 name | PASS | 16 ms |
| API-155 | API - Goals Habits Reminders | GET /api/profile returns user profile object | PASS | 16 ms |
| API-156 | API - Goals Habits Reminders | PUT /api/profile updates jobTitle and company | PASS | 16 ms |
| API-157 | API - Goals Habits Reminders | GET /api/preferences returns user preferences | PASS | 15 ms |
| API-158 | API - Goals Habits Reminders | PUT /api/preferences updates preferences and returns 200 | PASS | 15 ms |
| API-159 | API - Goals Habits Reminders | GET /api/goals returns goals array | PASS | 16 ms |
| API-160 | API - Goals Habits Reminders | POST /api/goals rejects missing title | PASS | 15 ms |
| API-161 | API - Goals Habits Reminders | POST /api/goals creates goal #1 | PASS | 24 ms |
| API-162 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #1 | PASS | 8 ms |
| API-163 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #1 | PASS | 15 ms |
| API-164 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #1 | PASS | 16 ms |
| API-165 | API - Goals Habits Reminders | POST /api/goals creates goal #2 | PASS | 16 ms |
| API-166 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #2 | PASS | 16 ms |
| API-167 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #2 | PASS | 17 ms |
| API-168 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #2 | PASS | 4 ms |
| API-169 | API - Goals Habits Reminders | POST /api/goals creates goal #3 | PASS | 3 ms |
| API-170 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #3 | PASS | 6 ms |
| API-171 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #3 | PASS | 2 ms |
| API-172 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #3 | PASS | 15 ms |
| API-173 | API - Goals Habits Reminders | POST /api/goals creates goal #4 | PASS | 16 ms |
| API-174 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #4 | PASS | 15 ms |
| API-175 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #4 | PASS | 15 ms |
| API-176 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #4 | PASS | 16 ms |
| API-177 | API - Goals Habits Reminders | GET /api/habits returns habits array | PASS | 16 ms |
| API-178 | API - Goals Habits Reminders | POST /api/habits rejects missing title | PASS | 17 ms |
| API-179 | API - Goals Habits Reminders | POST /api/habits creates habit #1 | PASS | 16 ms |
| API-180 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #1 | PASS | 14 ms |
| API-181 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #1 | PASS | 14 ms |
| API-182 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #1 | PASS | 16 ms |
| API-183 | API - Goals Habits Reminders | POST /api/habits creates habit #2 | PASS | 16 ms |
| API-184 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #2 | PASS | 15 ms |
| API-185 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #2 | PASS | 15 ms |
| API-186 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #2 | PASS | 15 ms |
| API-187 | API - Goals Habits Reminders | POST /api/habits creates habit #3 | PASS | 17 ms |
| API-188 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #3 | PASS | 17 ms |
| API-189 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #3 | PASS | 14 ms |
| API-190 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #3 | PASS | 15 ms |
| API-191 | API - Goals Habits Reminders | POST /api/habits creates habit #4 | PASS | 16 ms |
| API-192 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #4 | PASS | 16 ms |
| API-193 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #4 | PASS | 15 ms |
| API-194 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #4 | PASS | 16 ms |
| API-195 | API - Goals Habits Reminders | GET /api/reminders returns reminders array | PASS | 16 ms |
| API-196 | API - Goals Habits Reminders | POST /api/reminders rejects missing title | PASS | 15 ms |
| API-197 | API - Goals Habits Reminders | POST /api/reminders creates reminder #1 | PASS | 16 ms |
| API-198 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 off | PASS | 15 ms |
| API-199 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 back on | PASS | 16 ms |
| API-200 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #1 | PASS | 15 ms |
| API-201 | API - Goals Habits Reminders | POST /api/reminders creates reminder #2 | PASS | 16 ms |
| API-202 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 off | PASS | 15 ms |
| API-203 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 back on | PASS | 16 ms |
| API-204 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #2 | PASS | 14 ms |
| API-205 | API - Goals Habits Reminders | POST /api/reminders creates reminder #3 | PASS | 16 ms |
| API-206 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 off | PASS | 15 ms |
| API-207 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 back on | PASS | 17 ms |
| API-208 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #3 | PASS | 14 ms |
| API-209 | API - Goals Habits Reminders | POST /api/reminders creates reminder #4 | PASS | 15 ms |
| API-210 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 off | PASS | 16 ms |
| API-211 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 back on | PASS | 19 ms |
| API-212 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #4 | PASS | 12 ms |
| API-213 | API - Goals Habits Reminders | DELETE /api/reminders/999999 returns 404 | PASS | 15 ms |
| API-214 | API - Goals Habits Reminders | DELETE /api/projects/:id deletes first test project | PASS | 16 ms |
| API-215 | API - Team AI & Search | GET /api/team returns members and invites | PASS | 17 ms |
| API-216 | API - Team AI & Search | POST /api/team/invite rejects missing email | PASS | 15 ms |
| API-217 | API - Team AI & Search | POST /api/team/invite invites teammate #1 | PASS | 16 ms |
| API-218 | API - Team AI & Search | POST /api/team/invite invites teammate #2 | PASS | 16 ms |
| API-219 | API - Team AI & Search | POST /api/team/invite invites teammate #3 | PASS | 15 ms |
| API-220 | API - Team AI & Search | POST /api/team/invite invites teammate #4 | PASS | 16 ms |
| API-221 | API - Team AI & Search | POST /api/team/invite invites teammate #5 | PASS | 15 ms |
| API-222 | API - Team AI & Search | GET /api/notifications returns notifications array | PASS | 2 ms |
| API-223 | API - Team AI & Search | POST /api/notifications/clear marks notifications cleared | PASS | 13 ms |
| API-224 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #1) | PASS | 3 ms |
| API-225 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #2) | PASS | 3 ms |
| API-226 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #3) | PASS | 11 ms |
| API-227 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #4) | PASS | 16 ms |
| API-228 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #5) | PASS | 15 ms |
| API-229 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #6) | PASS | 16 ms |
| API-230 | API - Team AI & Search | GET /api/search?q=API returns structured search results | PASS | 16 ms |
| API-231 | API - Team AI & Search | GET /api/search?q=Work returns structured search results | PASS | 14 ms |
| API-232 | API - Team AI & Search | GET /api/search?q=Meeting returns structured search results | PASS | 16 ms |
| API-233 | API - Team AI & Search | GET /api/search?q=Health returns structured search results | PASS | 16 ms |
| API-234 | API - Team AI & Search | GET /api/search?q=Learning returns structured search results | PASS | 16 ms |
| API-235 | API - Team AI & Search | GET /api/search?q=Project returns structured search results | PASS | 16 ms |
| API-236 | API - Team AI & Search | GET /api/search?q=nonexistent_xyz_999 returns structured search results | PASS | 15 ms |
| API-237 | API - Team AI & Search | GET /api/search?q= returns structured search results | PASS | 15 ms |
| API-238 | API - Team AI & Search | POST /api/ai/chat rejects empty message | PASS | 15 ms |
| API-239 | API - Team AI & Search | POST /api/ai/chat processes prompt "What tasks do I have today?" | PASS | 17 ms |
| API-240 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show high priority tasks" | PASS | 16 ms |
| API-241 | API - Team AI & Search | POST /api/ai/chat processes prompt "Summarize my open tasks" | PASS | 15 ms |
| API-242 | API - Team AI & Search | POST /api/ai/chat processes prompt "List my projects" | PASS | 15 ms |
| API-243 | API - Team AI & Search | POST /api/ai/chat processes prompt "How many tasks are completed?" | PASS | 15 ms |
| API-244 | API - Team AI & Search | POST /api/ai/chat processes prompt "Help me prioritize my day" | PASS | 16 ms |
| API-245 | API - Team AI & Search | POST /api/ai/chat processes prompt "Add a task to review docs tomorrow" | PASS | 15 ms |
| API-246 | API - Team AI & Search | POST /api/ai/chat processes prompt "What is my productivity score?" | PASS | 17 ms |
| API-247 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show overdue tasks" | PASS | 2 ms |
| API-248 | API - Team AI & Search | POST /api/ai/chat processes prompt "Suggest focus blocks" | PASS | 13 ms |
| API-249 | API - Team AI & Search | GET /api/dashboard consistency check #1 | PASS | 16 ms |
| API-250 | API - Team AI & Search | GET /api/dashboard consistency check #2 | PASS | 3 ms |
| API-251 | API - Team AI & Search | GET /api/dashboard consistency check #3 | PASS | 13 ms |
| API-252 | API - Team AI & Search | GET /api/dashboard consistency check #4 | PASS | 15 ms |
| API-253 | API - Team AI & Search | GET /api/dashboard consistency check #5 | PASS | 16 ms |
| API-254 | API - Team AI & Search | GET /api/dashboard consistency check #6 | PASS | 15 ms |
| API-255 | API - Team AI & Search | GET /api/dashboard consistency check #7 | PASS | 3 ms |
| API-256 | API - Team AI & Search | GET /api/dashboard consistency check #8 | PASS | 15 ms |
| API-257 | API - Team AI & Search | GET /api/dashboard consistency check #9 | PASS | 14 ms |
| API-258 | API - Team AI & Search | GET /api/dashboard consistency check #10 | PASS | 16 ms |
| API-259 | API - Team AI & Search | GET /api/dashboard consistency check #11 | PASS | 17 ms |
| API-260 | API - Team AI & Search | GET /api/dashboard consistency check #12 | PASS | 14 ms |
| API-261 | API - Validation & Security | GET /api/profile without token returns 401 Unauthorized | PASS | 16 ms |
| API-262 | API - Validation & Security | PUT /api/profile without token returns 401 Unauthorized | PASS | 15 ms |
| API-263 | API - Validation & Security | GET /api/preferences without token returns 401 Unauthorized | PASS | 16 ms |
| API-264 | API - Validation & Security | PUT /api/preferences without token returns 401 Unauthorized | PASS | 3 ms |
| API-265 | API - Validation & Security | GET /api/tasks without token returns 401 Unauthorized | PASS | 13 ms |
| API-266 | API - Validation & Security | POST /api/tasks without token returns 401 Unauthorized | PASS | 16 ms |
| API-267 | API - Validation & Security | GET /api/tasks/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-268 | API - Validation & Security | PUT /api/tasks/1 without token returns 401 Unauthorized | PASS | 18 ms |
| API-269 | API - Validation & Security | DELETE /api/tasks/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-270 | API - Validation & Security | GET /api/projects without token returns 401 Unauthorized | PASS | 16 ms |
| API-271 | API - Validation & Security | POST /api/projects without token returns 401 Unauthorized | PASS | 2 ms |
| API-272 | API - Validation & Security | GET /api/projects/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-273 | API - Validation & Security | PUT /api/projects/1 without token returns 401 Unauthorized | PASS | 2 ms |
| API-274 | API - Validation & Security | DELETE /api/projects/1 without token returns 401 Unauthorized | PASS | 13 ms |
| API-275 | API - Validation & Security | GET /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-276 | API - Validation & Security | POST /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-277 | API - Validation & Security | PUT /api/goals/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-278 | API - Validation & Security | DELETE /api/goals/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-279 | API - Validation & Security | GET /api/habits without token returns 401 Unauthorized | PASS | 15 ms |
| API-280 | API - Validation & Security | POST /api/habits without token returns 401 Unauthorized | PASS | 17 ms |
| API-281 | API - Validation & Security | PUT /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-282 | API - Validation & Security | DELETE /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-283 | API - Validation & Security | GET /api/reminders without token returns 401 Unauthorized | PASS | 15 ms |
| API-284 | API - Validation & Security | POST /api/reminders without token returns 401 Unauthorized | PASS | 2 ms |
| API-285 | API - Validation & Security | PUT /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-286 | API - Validation & Security | DELETE /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-287 | API - Validation & Security | GET /api/team without token returns 401 Unauthorized | PASS | 2 ms |
| API-288 | API - Validation & Security | POST /api/team/invite without token returns 401 Unauthorized | PASS | 15 ms |
| API-289 | API - Validation & Security | GET /api/notifications without token returns 401 Unauthorized | PASS | 15 ms |
| API-290 | API - Validation & Security | POST /api/notifications/clear without token returns 401 Unauthorized | PASS | 17 ms |
| API-291 | API - Validation & Security | GET /api/dashboard without token returns 401 Unauthorized | PASS | 14 ms |
| API-292 | API - Validation & Security | GET /api/search?q=test without token returns 401 Unauthorized | PASS | 16 ms |
| API-293 | API - Validation & Security | POST /api/ai/chat without token returns 401 Unauthorized | PASS | 2 ms |
| API-294 | API - Validation & Security | GET /api/unknown-route returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-295 | API - Validation & Security | GET /api/v2/tasks returns 404 NOT_FOUND JSON | PASS | 16 ms |
| API-296 | API - Validation & Security | GET /api/admin/users returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-297 | API - Validation & Security | GET /api/debug/env returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-298 | API - Validation & Security | GET /api/metrics returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-299 | API - Validation & Security | GET /api/graphql returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-300 | API - Validation & Security | Malformed JSON body returns 400 Bad Request without stack trace | PASS | 19 ms |
| API-301 | API - Validation & Security | Oversized payload (>10kb) is rejected with 413 Payload Too Large | PASS | 4 ms |
| API-302 | API - Validation & Security | SQLite parameter safety check #1 with SQL metacharacters in search | PASS | 10 ms |
| API-303 | API - Validation & Security | SQLite parameter safety check #2 with SQL metacharacters in search | PASS | 16 ms |
| API-304 | API - Validation & Security | SQLite parameter safety check #3 with SQL metacharacters in search | PASS | 15 ms |
| API-305 | API - Validation & Security | SQLite parameter safety check #4 with SQL metacharacters in search | PASS | 16 ms |

</details>

📊 **Excel Report Artifact:** `voiceai-test-report.xlsx` — [View Workflow Run & Artifacts](Local Run)

_Job summary generated at run-time (2026-12-14T18:43:20.991Z)_
# VoiceAI Test Execution Dashboard

## 📈 Overall Metrics
| Test Suite | Total | Passed | Failed | Success Rate | Status |
| --- | --- | --- | --- | --- | --- |
| Selenium E2E | 330 | 330 | 0 | 100.0% | 🟢 PASSED |
| API Integration | 305 | 305 | 0 | 100.0% | 🟢 PASSED |
| Load & Performance | 320 | 320 | 0 | 100% | 🟢 PASSED |
| Vulnerability Testing | 393 | 389 | 0 (4 warn) | 100.0% | 🟢 PASSED |

## ⚡ Load & Performance Testing
| Performance Metric | Value |
| --- | --- |
| Target Endpoint | http://localhost:4000/api/health |
| Total Requests | 320 |
| Successful Requests | 320 (100% success) |
| Error Rate | 0% |
| Throughput (Req/Sec) | 2424.24 req/s |
| Average Latency | 3.16 ms |
| Min / Max Latency | 1 ms / 48 ms |
| P50 / P90 / P99 Latency | 2 ms / 4 ms / 17 ms |
| Status | 🟢 PASSED |

## 🛡️ Vulnerability Findings by Severity
| Severity | Count |
| --- | --- |
| Critical | 0 |
| High | 0 |
| Medium | 0 |
| Low | 4 |
| Info | 389 |

<details><summary>🔍 View All 330 Selenium E2E Test Cases (🟢 PASSED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| TC-001 | Splash & Onboarding | Splash page loads with HTTP document readyState complete | PASS | 1156 ms |
| TC-002 | Splash & Onboarding | Splash page renders VoiceAI branding text | PASS | 110 ms |
| TC-003 | Splash & Onboarding | Document title is non-empty on splash screen | PASS | 4 ms |
| TC-004 | Splash & Onboarding | Onboarding 1 renders heading and Next/Get Started action | PASS | 125 ms |
| TC-005 | Splash & Onboarding | Onboarding 2 renders distinct content | PASS | 111 ms |
| TC-006 | Splash & Onboarding | Onboarding 3 renders distinct content | PASS | 114 ms |
| TC-007 | Splash & Onboarding | Onboarding 1 Next button advances to Onboarding 2 | PASS | 149 ms |
| TC-008 | Splash & Onboarding | Onboarding 2 Next button advances to Onboarding 3 | PASS | 131 ms |
| TC-009 | Splash & Onboarding | Onboarding 3 primary CTA navigates to /login or /register | PASS | 354 ms |
| TC-010 | Splash & Onboarding | Onboarding 1 Skip button navigates directly to /login | PASS | 140 ms |
| TC-011 | Splash & Onboarding | Route / renders with zero console errors | PASS | 97 ms |
| TC-012 | Splash & Onboarding | Route / has no horizontal overflow at 1440px | PASS | 91 ms |
| TC-013 | Splash & Onboarding | Route / has no horizontal overflow at 390px mobile | PASS | 450 ms |
| TC-014 | Splash & Onboarding | Route /onboarding-1 renders with zero console errors | PASS | 97 ms |
| TC-015 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 1440px | PASS | 124 ms |
| TC-016 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 390px mobile | PASS | 467 ms |
| TC-017 | Splash & Onboarding | Route /onboarding-2 renders with zero console errors | PASS | 95 ms |
| TC-018 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 1440px | PASS | 110 ms |
| TC-019 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 390px mobile | PASS | 460 ms |
| TC-020 | Splash & Onboarding | Route /onboarding-3 renders with zero console errors | PASS | 97 ms |
| TC-021 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 1440px | PASS | 107 ms |
| TC-022 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 390px mobile | PASS | 473 ms |
| TC-023 | Splash & Onboarding | Unknown route redirects to splash / | PASS | 161 ms |
| TC-024 | Splash & Onboarding | Splash auto-redirect or CTA moves user off / | PASS | 297 ms |
| TC-025 | Auth & Login | Login page renders Welcome back heading | PASS | 103 ms |
| TC-026 | Auth & Login | Login page renders Email input with placeholder you@example.com | PASS | 15 ms |
| TC-027 | Auth & Login | Login page renders Password input masked by default | PASS | 8 ms |
| TC-028 | Auth & Login | Password visibility toggle switches type to text and back | PASS | 60 ms |
| TC-029 | Auth & Login | Login rejects empty email and empty password | PASS | 183 ms |
| TC-030 | Auth & Login | Login rejects email-only submission without password | PASS | 265 ms |
| TC-031 | Auth & Login | Login rejects password-only submission without email | PASS | 252 ms |
| TC-032 | Auth & Login | Login rejects whitespace-only email | PASS | 319 ms |
| TC-033 | Auth & Login | Login rejects invalid/unknown credentials (nonexistent1@example.com) | PASS | 340 ms |
| TC-034 | Auth & Login | Login rejects invalid/unknown credentials (unknown.user@test.org) | PASS | 324 ms |
| TC-035 | Auth & Login | Login rejects invalid/unknown credentials (no-such-account@domain.com) | PASS | 315 ms |
| TC-036 | Auth & Login | Login rejects invalid/unknown credentials (invalidformat) | PASS | 348 ms |
| TC-037 | Auth & Login | Login rejects invalid/unknown credentials (test@) | PASS | 372 ms |
| TC-038 | Auth & Login | Login rejects invalid/unknown credentials (@example.com) | PASS | 350 ms |
| TC-039 | Auth & Login | Login rejects invalid/unknown credentials (sql" OR 1=1--@evil.com) | PASS | 365 ms |
| TC-040 | Auth & Login | Login rejects invalid/unknown credentials (xss<script>@evil.com) | PASS | 323 ms |
| TC-041 | Auth & Login | Pressing Enter in password input triggers login submission | PASS | 472 ms |
| TC-042 | Auth & Login | Forgot Password link navigates to /forgot-password | PASS | 211 ms |
| TC-043 | Auth & Login | Forgot Password page renders reset UI cleanly | PASS | 93 ms |
| TC-044 | Auth & Login | Sign Up link on login navigates to /register | PASS | 183 ms |
| TC-045 | Auth & Login | Register page renders Create Account heading | PASS | 98 ms |
| TC-046 | Auth & Login | Register rejects empty First and Last Name | PASS | 189 ms |
| TC-047 | Auth & Login | Register rejects missing Last Name | PASS | 266 ms |
| TC-048 | Auth & Login | Register rejects malformed email "plainaddress" | PASS | 360 ms |
| TC-049 | Auth & Login | Register rejects malformed email "a@b" | PASS | 359 ms |
| TC-050 | Auth & Login | Register rejects malformed email "a@b." | PASS | 402 ms |
| TC-051 | Auth & Login | Register rejects malformed email "@domain.com" | PASS | 376 ms |
| TC-052 | Auth & Login | Register rejects malformed email "user name@example.com" | PASS | 379 ms |
| TC-053 | Auth & Login | Register rejects malformed email "user@domain" | PASS | 379 ms |
| TC-054 | Auth & Login | Register rejects short password (1 chars < 8) | PASS | 429 ms |
| TC-055 | Auth & Login | Register rejects short password (3 chars < 8) | PASS | 403 ms |
| TC-056 | Auth & Login | Register rejects short password (6 chars < 8) | PASS | 424 ms |
| TC-057 | Auth & Login | Register rejects short password (7 chars < 8) | PASS | 441 ms |
| TC-058 | Auth & Login | Register rejects mismatched Confirm Password | PASS | 472 ms |
| TC-059 | Auth & Login | Register Sign In link returns to /login | PASS | 188 ms |
| TC-060 | Auth & Login | Direct visit to /otp-verify without email state redirects to /register | PASS | 93 ms |
| TC-061 | Auth & Login | Valid registration submits to backend and routes to /otp-verify with 6-digit demo code | PASS | 483 ms |
| TC-062 | Auth & Login | OTP Verify rejects incomplete (< 6 digits) code | PASS | 120 ms |
| TC-063 | Auth & Login | OTP Verify rejects wrong 6-digit code | PASS | 471 ms |
| TC-064 | Auth & Login | OTP Resend generates a new verification code | PASS | 252 ms |
| TC-065 | Auth & Login | Valid OTP verifies account and redirects to /profile-setup | PASS | 369 ms |
| TC-066 | Auth & Login | Duplicate email registration is rejected by backend | PASS | 531 ms |
| TC-067 | Auth & Login | Verified user can sign in with valid email and password | PASS | 415 ms |
| TC-068 | Auth & Login | Authenticated user visiting /login redirects to /home | PASS | 119 ms |
| TC-069 | Auth & Login | Authenticated user visiting /register redirects to /home | PASS | 115 ms |
| TC-070 | Auth & Login | Verified user wrong password is rejected | PASS | 340 ms |
| TC-071 | Auth & Login | Login email input retains typed value before submit | PASS | 166 ms |
| TC-072 | Auth & Login | Login email trims or accepts uppercase email during sign in | PASS | 316 ms |
| TC-073 | Auth & Login | Auth token persists across page reload on /home | PASS | 342 ms |
| TC-074 | Auth & Login | Auth token stored in localStorage after sign in | PASS | 5 ms |
| TC-075 | Auth & Login | Sign Out from Settings clears session and redirects to /login | PASS | 196 ms |
| TC-076 | Auth & Login | After Sign Out, navigating back to /home redirects to /login | PASS | 95 ms |
| TC-077 | Auth & Login | Register password input masks characters with type="password" | PASS | 98 ms |
| TC-078 | Auth & Login | Register confirm password input masks characters with type="password" | PASS | 7 ms |
| TC-079 | Auth & Login | Register displays Terms of Service and Privacy Policy notice | PASS | 4 ms |
| TC-080 | Auth & Login | Login split layout displays brand headline on desktop | PASS | 95 ms |
| TC-081 | Auth & Login | Register split layout displays brand headline on desktop | PASS | 95 ms |
| TC-082 | Auth & Login | Sign In button is enabled initially on /login | PASS | 100 ms |
| TC-083 | Auth & Login | Create Account button is enabled initially on /register | PASS | 94 ms |
| TC-084 | Auth & Login | Login clears previous error message on next valid attempt | PASS | 449 ms |
| TC-085 | Auth & Login | Re-signing out cleanly returns to /login | PASS | 198 ms |
| TC-086 | Auth & Login | Login rejects malformed or unknown identifier "a@b.c" | PASS | 323 ms |
| TC-087 | Auth & Login | Login rejects malformed or unknown identifier "no-at-symbol.com" | PASS | 321 ms |
| TC-088 | Auth & Login | Login rejects malformed or unknown identifier "missing-tld@domain" | PASS | 336 ms |
| TC-089 | Auth & Login | Login rejects malformed or unknown identifier "double..dot@example.com" | PASS | 314 ms |
| TC-090 | Auth & Login | Login rejects malformed or unknown identifier "spaces in@example.com" | PASS | 309 ms |
| TC-091 | Auth & Login | Login rejects malformed or unknown identifier "trailingdot@example.com." | PASS | 332 ms |
| TC-092 | Auth & Login | Login rejects malformed or unknown identifier "leadingdot.@example.com" | PASS | 316 ms |
| TC-093 | Auth & Login | Login rejects malformed or unknown identifier "bad!#char@domain" | PASS | 307 ms |
| TC-094 | Auth & Login | Login rejects malformed or unknown identifier "12345" | PASS | 311 ms |
| TC-095 | Auth & Login | Login rejects malformed or unknown identifier "onlynumbers999" | PASS | 333 ms |
| TC-096 | Auth Guards | Unauthenticated access to /profile-setup redirects to /login | PASS | 95 ms |
| TC-097 | Auth Guards | Unauthenticated access to /permissions redirects to /login | PASS | 92 ms |
| TC-098 | Auth Guards | Unauthenticated access to /home redirects to /login | PASS | 111 ms |
| TC-099 | Auth Guards | Unauthenticated access to /voice redirects to /login | PASS | 96 ms |
| TC-100 | Auth Guards | Unauthenticated access to /tasks redirects to /login | PASS | 108 ms |
| TC-101 | Auth Guards | Unauthenticated access to /create-task redirects to /login | PASS | 93 ms |
| TC-102 | Auth Guards | Unauthenticated access to /task-detail redirects to /login | PASS | 95 ms |
| TC-103 | Auth Guards | Unauthenticated access to /edit-task redirects to /login | PASS | 94 ms |
| TC-104 | Auth Guards | Unauthenticated access to /calendar redirects to /login | PASS | 95 ms |
| TC-105 | Auth Guards | Unauthenticated access to /notifications redirects to /login | PASS | 92 ms |
| TC-106 | Auth Guards | Unauthenticated access to /search redirects to /login | PASS | 112 ms |
| TC-107 | Auth Guards | Unauthenticated access to /ai-insights redirects to /login | PASS | 91 ms |
| TC-108 | Auth Guards | Unauthenticated access to /focus-mode redirects to /login | PASS | 94 ms |
| TC-109 | Auth Guards | Unauthenticated access to /team redirects to /login | PASS | 92 ms |
| TC-110 | Auth Guards | Unauthenticated access to /invite-team redirects to /login | PASS | 95 ms |
| TC-111 | Auth Guards | Unauthenticated access to /team-member redirects to /login | PASS | 94 ms |
| TC-112 | Auth Guards | Unauthenticated access to /projects redirects to /login | PASS | 98 ms |
| TC-113 | Auth Guards | Unauthenticated access to /project-detail redirects to /login | PASS | 108 ms |
| TC-114 | Auth Guards | Unauthenticated access to /create-project redirects to /login | PASS | 94 ms |
| TC-115 | Auth Guards | Unauthenticated access to /analytics redirects to /login | PASS | 94 ms |
| TC-116 | Auth Guards | Unauthenticated access to /productivity-report redirects to /login | PASS | 95 ms |
| TC-117 | Auth Guards | Unauthenticated access to /goals redirects to /login | PASS | 110 ms |
| TC-118 | Auth Guards | Unauthenticated access to /create-goal redirects to /login | PASS | 92 ms |
| TC-119 | Auth Guards | Unauthenticated access to /habits redirects to /login | PASS | 111 ms |
| TC-120 | Auth Guards | Unauthenticated access to /reminders redirects to /login | PASS | 110 ms |
| TC-121 | Auth Guards | Unauthenticated access to /create-reminder redirects to /login | PASS | 110 ms |
| TC-122 | Auth Guards | Unauthenticated access to /voice-commands redirects to /login | PASS | 124 ms |
| TC-123 | Auth Guards | Unauthenticated access to /ai-chat redirects to /login | PASS | 107 ms |
| TC-124 | Auth Guards | Unauthenticated access to /settings redirects to /login | PASS | 95 ms |
| TC-125 | Auth Guards | Unauthenticated access to /profile redirects to /login | PASS | 96 ms |
| TC-126 | Auth Guards | Unauthenticated access to /edit-profile redirects to /login | PASS | 108 ms |
| TC-127 | Auth Guards | Unauthenticated access to /appearance redirects to /login | PASS | 95 ms |
| TC-128 | Auth Guards | Unauthenticated access to /notification-settings redirects to /login | PASS | 90 ms |
| TC-129 | Auth Guards | Unauthenticated access to /privacy redirects to /login | PASS | 98 ms |
| TC-130 | Auth Guards | Unauthenticated access to /security redirects to /login | PASS | 93 ms |
| TC-131 | Auth Guards | Unauthenticated access to /integrations redirects to /login | PASS | 109 ms |
| TC-132 | Auth Guards | Unauthenticated access to /premium redirects to /login | PASS | 110 ms |
| TC-133 | Auth Guards | Unauthenticated access to /task-complete redirects to /login | PASS | 108 ms |
| TC-134 | Auth Guards | Public route /help is accessible without authentication | PASS | 108 ms |
| TC-135 | Auth Guards | Public route /faq is accessible without authentication | PASS | 97 ms |
| TC-136 | Auth Guards | Public route /about is accessible without authentication | PASS | 108 ms |
| TC-137 | Auth Guards | Public route /offline is accessible without authentication | PASS | 95 ms |
| TC-138 | Auth Guards | Public route /forgot-password is accessible without authentication | PASS | 93 ms |
| TC-139 | Auth Guards | Public route /register is accessible without authentication | PASS | 97 ms |
| TC-140 | Navigation & Layout | Desktop shell renders Sidebar navigation on /home | PASS | 99 ms |
| TC-141 | Navigation & Layout | Desktop shell renders HeaderBar on /home | PASS | 10 ms |
| TC-142 | Navigation & Layout | Authenticated route /home renders "Total Tasks" | PASS | 96 ms |
| TC-143 | Navigation & Layout | Route /home has zero horizontal overflow at 1440x900 | PASS | 92 ms |
| TC-144 | Navigation & Layout | Authenticated route /tasks renders "My Tasks" | PASS | 94 ms |
| TC-145 | Navigation & Layout | Route /tasks has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-146 | Navigation & Layout | Authenticated route /voice renders "Voice" | PASS | 126 ms |
| TC-147 | Navigation & Layout | Route /voice has zero horizontal overflow at 1440x900 | PASS | 90 ms |
| TC-148 | Navigation & Layout | Authenticated route /calendar renders "Calendar" | PASS | 108 ms |
| TC-149 | Navigation & Layout | Route /calendar has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-150 | Navigation & Layout | Authenticated route /projects renders "Projects" | PASS | 92 ms |
| TC-151 | Navigation & Layout | Route /projects has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-152 | Navigation & Layout | Authenticated route /goals renders "Goals" | PASS | 91 ms |
| TC-153 | Navigation & Layout | Route /goals has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-154 | Navigation & Layout | Authenticated route /habits renders "Habits" | PASS | 135 ms |
| TC-155 | Navigation & Layout | Route /habits has zero horizontal overflow at 1440x900 | PASS | 95 ms |
| TC-156 | Navigation & Layout | Authenticated route /reminders renders "Reminders" | PASS | 91 ms |
| TC-157 | Navigation & Layout | Route /reminders has zero horizontal overflow at 1440x900 | PASS | 95 ms |
| TC-158 | Navigation & Layout | Authenticated route /focus-mode renders "Focus" | PASS | 109 ms |
| TC-159 | Navigation & Layout | Route /focus-mode has zero horizontal overflow at 1440x900 | PASS | 93 ms |
| TC-160 | Navigation & Layout | Authenticated route /analytics renders "Analytics" | PASS | 94 ms |
| TC-161 | Navigation & Layout | Route /analytics has zero horizontal overflow at 1440x900 | PASS | 96 ms |
| TC-162 | Navigation & Layout | Authenticated route /productivity-report renders "Productivity" | PASS | 90 ms |
| TC-163 | Navigation & Layout | Route /productivity-report has zero horizontal overflow at 1440x900 | PASS | 95 ms |
| TC-164 | Navigation & Layout | Authenticated route /ai-insights renders "Insights" | PASS | 95 ms |
| TC-165 | Navigation & Layout | Route /ai-insights has zero horizontal overflow at 1440x900 | PASS | 112 ms |
| TC-166 | Navigation & Layout | Authenticated route /ai-chat renders "AI" | PASS | 93 ms |
| TC-167 | Navigation & Layout | Route /ai-chat has zero horizontal overflow at 1440x900 | PASS | 112 ms |
| TC-168 | Navigation & Layout | Authenticated route /team renders "Team" | PASS | 106 ms |
| TC-169 | Navigation & Layout | Route /team has zero horizontal overflow at 1440x900 | PASS | 94 ms |
| TC-170 | Navigation & Layout | Authenticated route /settings renders "Settings" | PASS | 108 ms |
| TC-171 | Navigation & Layout | Route /settings has zero horizontal overflow at 1440x900 | PASS | 97 ms |
| TC-172 | Navigation & Layout | Mobile viewport (390x844) renders /home without horizontal overflow | PASS | 486 ms |
| TC-173 | Navigation & Layout | Tablet viewport (768x1024) renders /home without horizontal overflow | PASS | 159 ms |
| TC-174 | Navigation & Layout | Mobile viewport (390x844) renders /tasks without horizontal overflow | PASS | 466 ms |
| TC-175 | Navigation & Layout | Tablet viewport (768x1024) renders /settings without horizontal overflow | PASS | 123 ms |
| TC-176 | Tasks CRUD | Create Task screen renders Task Title, Date, Time, Priority, Category | PASS | 131 ms |
| TC-177 | Tasks CRUD | Create Task rejects empty Task Title | PASS | 185 ms |
| TC-178 | Tasks CRUD | Create Task rejects Time without Date | PASS | 292 ms |
| TC-179 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=High | PASS | 447 ms |
| TC-180 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Medium | PASS | 469 ms |
| TC-181 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Low | PASS | 488 ms |
| TC-182 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=High | PASS | 453 ms |
| TC-183 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Medium | PASS | 450 ms |
| TC-184 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Low | PASS | 486 ms |
| TC-185 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=High | PASS | 468 ms |
| TC-186 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Medium | PASS | 455 ms |
| TC-187 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Low | PASS | 454 ms |
| TC-188 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=High | PASS | 469 ms |
| TC-189 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Medium | PASS | 480 ms |
| TC-190 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Low | PASS | 453 ms |
| TC-191 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=High | PASS | 452 ms |
| TC-192 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Medium | PASS | 470 ms |
| TC-193 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Low | PASS | 439 ms |
| TC-194 | Tasks CRUD | Create Task with explicit Date and Time stores timestamp and renders on Tasks | PASS | 344 ms |
| TC-195 | Tasks CRUD | Create Task voice mic toggle shows listening banner | PASS | 153 ms |
| TC-196 | Tasks CRUD | Created task "Sel Work High 8027" appears in /tasks list | PASS | 118 ms |
| TC-197 | Tasks CRUD | Created task "Sel Work Medium 8474" appears in /tasks list | PASS | 92 ms |
| TC-198 | Tasks CRUD | Created task "Sel Work Low 8943" appears in /tasks list | PASS | 95 ms |
| TC-199 | Tasks CRUD | Created task "Sel Personal High 9431" appears in /tasks list | PASS | 92 ms |
| TC-200 | Tasks CRUD | Created task "Sel Personal Medium 9884" appears in /tasks list | PASS | 93 ms |
| TC-201 | Tasks CRUD | Created task "Sel Personal Low 0334" appears in /tasks list | PASS | 96 ms |
| TC-202 | Tasks CRUD | Created task "Sel Meeting High 0820" appears in /tasks list | PASS | 94 ms |
| TC-203 | Tasks CRUD | Created task "Sel Meeting Medium 1288" appears in /tasks list | PASS | 126 ms |
| TC-204 | Tasks CRUD | Created task "Sel Meeting Low 1743" appears in /tasks list | PASS | 109 ms |
| TC-205 | Tasks CRUD | Created task "Sel Health High 2197" appears in /tasks list | PASS | 97 ms |
| TC-206 | Tasks CRUD | Task Dashboard filter tab "all" switches active filter | PASS | 204 ms |
| TC-207 | Tasks CRUD | Task Dashboard filter tab "today" switches active filter | PASS | 185 ms |
| TC-208 | Tasks CRUD | Task Dashboard filter tab "upcoming" switches active filter | PASS | 190 ms |
| TC-209 | Tasks CRUD | Task Dashboard filter tab "overdue" switches active filter | PASS | 203 ms |
| TC-210 | Tasks CRUD | Task Dashboard filter tab "done" switches active filter | PASS | 186 ms |
| TC-211 | Tasks CRUD | Task Dashboard search box filters tasks by title | PASS | 184 ms |
| TC-212 | Tasks CRUD | Task Dashboard search box hides non-matching tasks | PASS | 256 ms |
| TC-213 | Tasks CRUD | Add Task button on /tasks navigates to /create-task | PASS | 217 ms |
| TC-214 | Tasks CRUD | Clicking a task opens /task-detail | PASS | 182 ms |
| TC-215 | Tasks CRUD | Edit Task updates task title and persists | PASS | 533 ms |
| TC-216 | Tasks CRUD | Task persistence check #1 after page reload on /tasks | PASS | 126 ms |
| TC-217 | Tasks CRUD | Task persistence check #2 after page reload on /tasks | PASS | 95 ms |
| TC-218 | Tasks CRUD | Task persistence check #3 after page reload on /tasks | PASS | 121 ms |
| TC-219 | Tasks CRUD | Task persistence check #4 after page reload on /tasks | PASS | 97 ms |
| TC-220 | Tasks CRUD | Task persistence check #5 after page reload on /tasks | PASS | 94 ms |
| TC-221 | Tasks CRUD | Task persistence check #6 after page reload on /tasks | PASS | 93 ms |
| TC-222 | Tasks CRUD | Task persistence check #7 after page reload on /tasks | PASS | 94 ms |
| TC-223 | Tasks CRUD | Task persistence check #8 after page reload on /tasks | PASS | 93 ms |
| TC-224 | Tasks CRUD | Task persistence check #9 after page reload on /tasks | PASS | 93 ms |
| TC-225 | Tasks CRUD | Task persistence check #10 after page reload on /tasks | PASS | 95 ms |
| TC-226 | Tasks CRUD | Task persistence check #11 after page reload on /tasks | PASS | 110 ms |
| TC-227 | Tasks CRUD | Task persistence check #12 after page reload on /tasks | PASS | 109 ms |
| TC-228 | Tasks CRUD | Task persistence check #13 after page reload on /tasks | PASS | 110 ms |
| TC-229 | Tasks CRUD | Task persistence check #14 after page reload on /tasks | PASS | 92 ms |
| TC-230 | Workspace Modules | Projects List renders heading and + New Project button | PASS | 99 ms |
| TC-231 | Workspace Modules | New Project button navigates to /create-project | PASS | 106 ms |
| TC-232 | Workspace Modules | Create Project #1 and verify it appears in Projects List | PASS | 241 ms |
| TC-233 | Workspace Modules | Create Project #2 and verify it appears in Projects List | PASS | 436 ms |
| TC-234 | Workspace Modules | Create Project #3 and verify it appears in Projects List | PASS | 233 ms |
| TC-235 | Workspace Modules | Create Project #4 and verify it appears in Projects List | PASS | 459 ms |
| TC-236 | Workspace Modules | Create Project #5 and verify it appears in Projects List | PASS | 417 ms |
| TC-237 | Workspace Modules | Clicking a project card opens /project-detail | PASS | 155 ms |
| TC-238 | Workspace Modules | Goals Screen renders Active Goals summary cards | PASS | 93 ms |
| TC-239 | Workspace Modules | Add Goal button navigates to /create-goal | PASS | 106 ms |
| TC-240 | Workspace Modules | Create Goal #1 and verify it appears on /goals | PASS | 464 ms |
| TC-241 | Workspace Modules | Create Goal #2 and verify it appears on /goals | PASS | 260 ms |
| TC-242 | Workspace Modules | Create Goal #3 and verify it appears on /goals | PASS | 296 ms |
| TC-243 | Workspace Modules | Create Goal #4 and verify it appears on /goals | PASS | 472 ms |
| TC-244 | Workspace Modules | Create Goal #5 and verify it appears on /goals | PASS | 436 ms |
| TC-245 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 1) | PASS | 106 ms |
| TC-246 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 2) | PASS | 95 ms |
| TC-247 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 3) | PASS | 93 ms |
| TC-248 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 4) | PASS | 98 ms |
| TC-249 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 5) | PASS | 108 ms |
| TC-250 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 6) | PASS | 109 ms |
| TC-251 | Workspace Modules | Reminders Screen renders heading and + Add button | PASS | 98 ms |
| TC-252 | Workspace Modules | Add Reminder button navigates to /create-reminder | PASS | 139 ms |
| TC-253 | Workspace Modules | Create Reminder #1 and verify it persists on /reminders | PASS | 426 ms |
| TC-254 | Workspace Modules | Create Reminder #2 and verify it persists on /reminders | PASS | 241 ms |
| TC-255 | Workspace Modules | Create Reminder #3 and verify it persists on /reminders | PASS | 359 ms |
| TC-256 | Workspace Modules | Create Reminder #4 and verify it persists on /reminders | PASS | 564 ms |
| TC-257 | Workspace Modules | Create Reminder #5 and verify it persists on /reminders | PASS | 271 ms |
| TC-258 | Workspace Modules | Create Reminder #6 and verify it persists on /reminders | PASS | 277 ms |
| TC-259 | Workspace Modules | Calendar view renders schedule grid and controls (check 1) | PASS | 108 ms |
| TC-260 | Workspace Modules | Calendar view renders schedule grid and controls (check 2) | PASS | 110 ms |
| TC-261 | Workspace Modules | Calendar view renders schedule grid and controls (check 3) | PASS | 111 ms |
| TC-262 | Workspace Modules | Calendar view renders schedule grid and controls (check 4) | PASS | 111 ms |
| TC-263 | Workspace Modules | Calendar view renders schedule grid and controls (check 5) | PASS | 112 ms |
| TC-264 | Workspace Modules | Calendar view renders schedule grid and controls (check 6) | PASS | 111 ms |
| TC-265 | Workspace Modules | Calendar view renders schedule grid and controls (check 7) | PASS | 111 ms |
| TC-266 | Workspace Modules | Calendar view renders schedule grid and controls (check 8) | PASS | 111 ms |
| TC-267 | Workspace Modules | Calendar view renders schedule grid and controls (check 9) | PASS | 109 ms |
| TC-268 | Workspace Modules | Calendar view renders schedule grid and controls (check 10) | PASS | 108 ms |
| TC-269 | Workspace Modules | Calendar view renders schedule grid and controls (check 11) | PASS | 110 ms |
| TC-270 | Workspace Modules | Calendar view renders schedule grid and controls (check 12) | PASS | 112 ms |
| TC-271 | AI & Analytics | AI Chat sends prompt "Show my open tasks" and receives response | PASS | 623 ms |
| TC-272 | AI & Analytics | AI Chat sends prompt "What are my high priority items?" and receives response | PASS | 577 ms |
| TC-273 | AI & Analytics | AI Chat sends prompt "Summarize my projects" and receives response | PASS | 575 ms |
| TC-274 | AI & Analytics | AI Chat sends prompt "Plan my schedule for today" and receives response | PASS | 579 ms |
| TC-275 | AI & Analytics | AI Chat sends prompt "List my goals" and receives response | PASS | 575 ms |
| TC-276 | AI & Analytics | AI Chat sends prompt "Give me a productivity tip" and receives response | PASS | 577 ms |
| TC-277 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 1) | PASS | 94 ms |
| TC-278 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 2) | PASS | 95 ms |
| TC-279 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 3) | PASS | 110 ms |
| TC-280 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 1) | PASS | 109 ms |
| TC-281 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 2) | PASS | 112 ms |
| TC-282 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 3) | PASS | 93 ms |
| TC-283 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 1) | PASS | 93 ms |
| TC-284 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 2) | PASS | 97 ms |
| TC-285 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 3) | PASS | 93 ms |
| TC-286 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 1) | PASS | 98 ms |
| TC-287 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 2) | PASS | 94 ms |
| TC-288 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 3) | PASS | 95 ms |
| TC-289 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 1) | PASS | 92 ms |
| TC-290 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 2) | PASS | 93 ms |
| TC-291 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 3) | PASS | 92 ms |
| TC-292 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 1) | PASS | 113 ms |
| TC-293 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 2) | PASS | 92 ms |
| TC-294 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 3) | PASS | 96 ms |
| TC-295 | Settings & Team | Settings/Support route /settings renders "Settings" | PASS | 108 ms |
| TC-296 | Settings & Team | Settings/Support route /settings has non-empty interactive controls | PASS | 94 ms |
| TC-297 | Settings & Team | Settings/Support route /profile renders "Profile" | PASS | 92 ms |
| TC-298 | Settings & Team | Settings/Support route /profile has non-empty interactive controls | PASS | 97 ms |
| TC-299 | Settings & Team | Settings/Support route /edit-profile renders "Edit Profile" | PASS | 95 ms |
| TC-300 | Settings & Team | Settings/Support route /edit-profile has non-empty interactive controls | PASS | 97 ms |
| TC-301 | Settings & Team | Settings/Support route /appearance renders "Appearance" | PASS | 110 ms |
| TC-302 | Settings & Team | Settings/Support route /appearance has non-empty interactive controls | PASS | 123 ms |
| TC-303 | Settings & Team | Settings/Support route /notification-settings renders "Notifications" | PASS | 96 ms |
| TC-304 | Settings & Team | Settings/Support route /notification-settings has non-empty interactive controls | PASS | 95 ms |
| TC-305 | Settings & Team | Settings/Support route /privacy renders "Privacy" | PASS | 93 ms |
| TC-306 | Settings & Team | Settings/Support route /privacy has non-empty interactive controls | PASS | 111 ms |
| TC-307 | Settings & Team | Settings/Support route /security renders "Security" | PASS | 125 ms |
| TC-308 | Settings & Team | Settings/Support route /security has non-empty interactive controls | PASS | 95 ms |
| TC-309 | Settings & Team | Settings/Support route /integrations renders "Integrations" | PASS | 110 ms |
| TC-310 | Settings & Team | Settings/Support route /integrations has non-empty interactive controls | PASS | 93 ms |
| TC-311 | Settings & Team | Settings/Support route /premium renders "Premium" | PASS | 91 ms |
| TC-312 | Settings & Team | Settings/Support route /premium has non-empty interactive controls | PASS | 112 ms |
| TC-313 | Settings & Team | Settings/Support route /help renders "Help" | PASS | 126 ms |
| TC-314 | Settings & Team | Settings/Support route /help has non-empty interactive controls | PASS | 111 ms |
| TC-315 | Settings & Team | Settings/Support route /faq renders "FAQ" | PASS | 109 ms |
| TC-316 | Settings & Team | Settings/Support route /faq has non-empty interactive controls | PASS | 107 ms |
| TC-317 | Settings & Team | Settings/Support route /about renders "About" | PASS | 109 ms |
| TC-318 | Settings & Team | Settings/Support route /about has non-empty interactive controls | PASS | 110 ms |
| TC-319 | Settings & Team | Settings/Support route /offline renders "Offline" | PASS | 124 ms |
| TC-320 | Settings & Team | Settings/Support route /offline has non-empty interactive controls | PASS | 110 ms |
| TC-321 | Settings & Team | Team screen renders team list and Invite action | PASS | 106 ms |
| TC-322 | Settings & Team | Invite Team page loads form cleanly | PASS | 110 ms |
| TC-323 | Settings & Team | Team Member Detail route renders cleanly | PASS | 95 ms |
| TC-324 | Settings & Team | Notifications screen renders notifications list | PASS | 93 ms |
| TC-325 | Settings & Team | Search screen renders search bar and matches created tasks | PASS | 494 ms |
| TC-326 | Settings & Team | Home Dashboard KPI summary card check #1 | PASS | 99 ms |
| TC-327 | Settings & Team | Home Dashboard KPI summary card check #2 | PASS | 98 ms |
| TC-328 | Settings & Team | Home Dashboard KPI summary card check #3 | PASS | 111 ms |
| TC-329 | Settings & Team | Home Dashboard KPI summary card check #4 | PASS | 106 ms |
| TC-330 | Settings & Team | Home Dashboard KPI summary card check #5 | PASS | 109 ms |

</details>

<details><summary>🔍 View All 305 API Integration Test Cases (🟢 PASSED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| API-001 | API - Health & Auth | GET /api/health returns 200 and { ok: true } | PASS | 91 ms |
| API-002 | API - Health & Auth | GET /api/health returns application/json content-type | PASS | 4 ms |
| API-003 | API - Health & Auth | POST /api/health without auth is rejected (401/404) | PASS | 9 ms |
| API-004 | API - Health & Auth | POST /api/auth/register rejects missing all fields | PASS | 7 ms |
| API-005 | API - Health & Auth | POST /api/auth/register rejects missing firstName | PASS | 9 ms |
| API-006 | API - Health & Auth | POST /api/auth/register rejects missing lastName | PASS | 15 ms |
| API-007 | API - Health & Auth | POST /api/auth/register rejects missing email | PASS | 15 ms |
| API-008 | API - Health & Auth | POST /api/auth/register rejects missing password | PASS | 17 ms |
| API-009 | API - Health & Auth | POST /api/auth/register rejects blank firstName | PASS | 16 ms |
| API-010 | API - Health & Auth | POST /api/auth/register rejects blank lastName | PASS | 17 ms |
| API-011 | API - Health & Auth | POST /api/auth/register rejects invalid email no-@ | PASS | 14 ms |
| API-012 | API - Health & Auth | POST /api/auth/register rejects invalid email no-tld | PASS | 16 ms |
| API-013 | API - Health & Auth | POST /api/auth/register rejects invalid email spaces | PASS | 3 ms |
| API-014 | API - Health & Auth | POST /api/auth/register rejects short password 1 char | PASS | 12 ms |
| API-015 | API - Health & Auth | POST /api/auth/register rejects short password 7 chars | PASS | 5 ms |
| API-016 | API - Health & Auth | POST /api/auth/register rejects empty password | PASS | 10 ms |
| API-017 | API - Health & Auth | POST /api/auth/register rejects non-string email number | PASS | 15 ms |
| API-018 | API - Health & Auth | POST /api/auth/register rejects non-string password array | PASS | 16 ms |
| API-019 | API - Health & Auth | POST /api/auth/register creates unverified user and returns demoCode | PASS | 82 ms |
| API-020 | API - Health & Auth | POST /api/auth/login before verification returns 403 UNVERIFIED | PASS | 70 ms |
| API-021 | API - Health & Auth | POST /api/auth/resend issues a fresh 6-digit code | PASS | 5 ms |
| API-022 | API - Health & Auth | POST /api/auth/verify rejects missing email | PASS | 17 ms |
| API-023 | API - Health & Auth | POST /api/auth/verify rejects missing code | PASS | 17 ms |
| API-024 | API - Health & Auth | POST /api/auth/verify rejects short 3-digit code | PASS | 3 ms |
| API-025 | API - Health & Auth | POST /api/auth/verify rejects alpha code | PASS | 10 ms |
| API-026 | API - Health & Auth | POST /api/auth/verify rejects wrong 6-digit code | PASS | 16 ms |
| API-027 | API - Health & Auth | POST /api/auth/verify rejects unknown email | PASS | 16 ms |
| API-028 | API - Health & Auth | POST /api/auth/verify activates account and returns bearer token | PASS | 15 ms |
| API-029 | API - Health & Auth | POST /api/auth/register rejects duplicate verified email | PASS | 16 ms |
| API-030 | API - Health & Auth | GET /api/auth/me returns current authenticated user | PASS | 3 ms |
| API-031 | API - Health & Auth | GET /api/auth/me rejects no Authorization header | PASS | 13 ms |
| API-032 | API - Health & Auth | GET /api/auth/me rejects empty Bearer token | PASS | 3 ms |
| API-033 | API - Health & Auth | GET /api/auth/me rejects malformed token | PASS | 13 ms |
| API-034 | API - Health & Auth | GET /api/auth/me rejects random hex token | PASS | 15 ms |
| API-035 | API - Health & Auth | GET /api/auth/me rejects SQL injection token | PASS | 15 ms |
| API-036 | API - Health & Auth | POST /api/auth/login rejects missing body | PASS | 16 ms |
| API-037 | API - Health & Auth | POST /api/auth/login rejects missing password | PASS | 89 ms |
| API-038 | API - Health & Auth | POST /api/auth/login rejects missing email | PASS | 3 ms |
| API-039 | API - Health & Auth | POST /api/auth/login rejects wrong password | PASS | 80 ms |
| API-040 | API - Health & Auth | POST /api/auth/login rejects unknown email | PASS | 14 ms |
| API-041 | API - Health & Auth | POST /api/auth/login rejects case wrong password | PASS | 78 ms |
| API-042 | API - Health & Auth | POST /api/auth/login succeeds with uppercase email and valid password | PASS | 70 ms |
| API-043 | API - Health & Auth | POST /api/auth/logout invalidates active session token | PASS | 7 ms |
| API-044 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #1 | PASS | 16 ms |
| API-045 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #2 | PASS | 16 ms |
| API-046 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #3 | PASS | 15 ms |
| API-047 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #4 | PASS | 14 ms |
| API-048 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #5 | PASS | 17 ms |
| API-049 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #6 | PASS | 16 ms |
| API-050 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #7 | PASS | 16 ms |
| API-051 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #8 | PASS | 14 ms |
| API-052 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #9 | PASS | 16 ms |
| API-053 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #10 | PASS | 16 ms |
| API-054 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #11 | PASS | 15 ms |
| API-055 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #12 | PASS | 16 ms |
| API-056 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #13 | PASS | 17 ms |
| API-057 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #14 | PASS | 15 ms |
| API-058 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #15 | PASS | 14 ms |
| API-059 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #16 | PASS | 16 ms |
| API-060 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #17 | PASS | 2 ms |
| API-061 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #18 | PASS | 11 ms |
| API-062 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #19 | PASS | 16 ms |
| API-063 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #20 | PASS | 16 ms |
| API-064 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #21 | PASS | 4 ms |
| API-065 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #22 | PASS | 13 ms |
| API-066 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #23 | PASS | 15 ms |
| API-067 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #24 | PASS | 15 ms |
| API-068 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #25 | PASS | 16 ms |
| API-069 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #26 | PASS | 2 ms |
| API-070 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #27 | PASS | 13 ms |
| API-071 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #28 | PASS | 15 ms |
| API-072 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #29 | PASS | 16 ms |
| API-073 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #30 | PASS | 2 ms |
| API-074 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #31 | PASS | 15 ms |
| API-075 | API - Tasks & Projects | GET /api/tasks returns 200 and tasks array for UserA | PASS | 18 ms |
| API-076 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=high | PASS | 13 ms |
| API-077 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=med | PASS | 15 ms |
| API-078 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=low | PASS | 17 ms |
| API-079 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=high | PASS | 16 ms |
| API-080 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=med | PASS | 3 ms |
| API-081 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=low | PASS | 3 ms |
| API-082 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=high | PASS | 9 ms |
| API-083 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=med | PASS | 3 ms |
| API-084 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=low | PASS | 13 ms |
| API-085 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=high | PASS | 15 ms |
| API-086 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=med | PASS | 17 ms |
| API-087 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=low | PASS | 16 ms |
| API-088 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=high | PASS | 16 ms |
| API-089 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=med | PASS | 16 ms |
| API-090 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=low | PASS | 3 ms |
| API-091 | API - Tasks & Projects | POST /api/tasks rejects empty body | PASS | 13 ms |
| API-092 | API - Tasks & Projects | POST /api/tasks rejects blank title | PASS | 15 ms |
| API-093 | API - Tasks & Projects | POST /api/tasks rejects invalid dueAt string | PASS | 15 ms |
| API-094 | API - Tasks & Projects | POST /api/tasks rejects invalid dueDate format | PASS | 6 ms |
| API-095 | API - Tasks & Projects | POST /api/tasks rejects dueTime without dueDate | PASS | 10 ms |
| API-096 | API - Tasks & Projects | POST /api/tasks rejects dueDate Feb 30 invalid calendar day | PASS | 16 ms |
| API-097 | API - Tasks & Projects | POST /api/tasks rejects dueTime 25:00 out of range | PASS | 15 ms |
| API-098 | API - Tasks & Projects | POST /api/tasks rejects dueTime 12:99 invalid minute | PASS | 14 ms |
| API-099 | API - Tasks & Projects | POST /api/tasks rejects null title | PASS | 16 ms |
| API-100 | API - Tasks & Projects | POST /api/tasks rejects empty string title | PASS | 16 ms |
| API-101 | API - Tasks & Projects | GET /api/tasks/99 retrieves created task by ID | PASS | 16 ms |
| API-102 | API - Tasks & Projects | GET /api/tasks/100 retrieves created task by ID | PASS | 14 ms |
| API-103 | API - Tasks & Projects | GET /api/tasks/101 retrieves created task by ID | PASS | 16 ms |
| API-104 | API - Tasks & Projects | GET /api/tasks/102 retrieves created task by ID | PASS | 16 ms |
| API-105 | API - Tasks & Projects | GET /api/tasks/103 retrieves created task by ID | PASS | 16 ms |
| API-106 | API - Tasks & Projects | GET /api/tasks/104 retrieves created task by ID | PASS | 14 ms |
| API-107 | API - Tasks & Projects | GET /api/tasks/105 retrieves created task by ID | PASS | 16 ms |
| API-108 | API - Tasks & Projects | GET /api/tasks/106 retrieves created task by ID | PASS | 16 ms |
| API-109 | API - Tasks & Projects | GET /api/tasks/107 retrieves created task by ID | PASS | 16 ms |
| API-110 | API - Tasks & Projects | GET /api/tasks/108 retrieves created task by ID | PASS | 16 ms |
| API-111 | API - Tasks & Projects | GET /api/tasks/99 denies UserB access to UserA task | PASS | 17 ms |
| API-112 | API - Tasks & Projects | DELETE /api/tasks/99 denies UserB deleting UserA task | PASS | 2 ms |
| API-113 | API - Tasks & Projects | GET /api/tasks/100 denies UserB access to UserA task | PASS | 12 ms |
| API-114 | API - Tasks & Projects | DELETE /api/tasks/100 denies UserB deleting UserA task | PASS | 17 ms |
| API-115 | API - Tasks & Projects | GET /api/tasks/101 denies UserB access to UserA task | PASS | 15 ms |
| API-116 | API - Tasks & Projects | DELETE /api/tasks/101 denies UserB deleting UserA task | PASS | 15 ms |
| API-117 | API - Tasks & Projects | GET /api/tasks/102 denies UserB access to UserA task | PASS | 15 ms |
| API-118 | API - Tasks & Projects | DELETE /api/tasks/102 denies UserB deleting UserA task | PASS | 15 ms |
| API-119 | API - Tasks & Projects | GET /api/tasks/103 denies UserB access to UserA task | PASS | 2 ms |
| API-120 | API - Tasks & Projects | DELETE /api/tasks/103 denies UserB deleting UserA task | PASS | 14 ms |
| API-121 | API - Tasks & Projects | PUT /api/tasks/99 marks task done=true | PASS | 16 ms |
| API-122 | API - Tasks & Projects | PUT /api/tasks/99 updates title and priority | PASS | 16 ms |
| API-123 | API - Tasks & Projects | PUT /api/tasks/100 marks task done=true | PASS | 16 ms |
| API-124 | API - Tasks & Projects | PUT /api/tasks/100 updates title and priority | PASS | 2 ms |
| API-125 | API - Tasks & Projects | PUT /api/tasks/101 marks task done=true | PASS | 2 ms |
| API-126 | API - Tasks & Projects | PUT /api/tasks/101 updates title and priority | PASS | 12 ms |
| API-127 | API - Tasks & Projects | PUT /api/tasks/102 marks task done=true | PASS | 16 ms |
| API-128 | API - Tasks & Projects | PUT /api/tasks/102 updates title and priority | PASS | 17 ms |
| API-129 | API - Tasks & Projects | PUT /api/tasks/103 marks task done=true | PASS | 15 ms |
| API-130 | API - Tasks & Projects | PUT /api/tasks/103 updates title and priority | PASS | 15 ms |
| API-131 | API - Tasks & Projects | DELETE /api/tasks/99 deletes UserA task | PASS | 5 ms |
| API-132 | API - Tasks & Projects | GET /api/tasks/99 after delete returns 404 | PASS | 11 ms |
| API-133 | API - Tasks & Projects | DELETE /api/tasks/100 deletes UserA task | PASS | 15 ms |
| API-134 | API - Tasks & Projects | GET /api/tasks/100 after delete returns 404 | PASS | 15 ms |
| API-135 | API - Tasks & Projects | DELETE /api/tasks/101 deletes UserA task | PASS | 17 ms |
| API-136 | API - Tasks & Projects | GET /api/tasks/101 after delete returns 404 | PASS | 15 ms |
| API-137 | API - Tasks & Projects | DELETE /api/tasks/102 deletes UserA task | PASS | 15 ms |
| API-138 | API - Tasks & Projects | GET /api/tasks/102 after delete returns 404 | PASS | 16 ms |
| API-139 | API - Tasks & Projects | DELETE /api/tasks/103 deletes UserA task | PASS | 16 ms |
| API-140 | API - Tasks & Projects | GET /api/tasks/103 after delete returns 404 | PASS | 16 ms |
| API-141 | API - Tasks & Projects | GET /api/projects returns projects array | PASS | 16 ms |
| API-142 | API - Tasks & Projects | POST /api/projects rejects missing name | PASS | 15 ms |
| API-143 | API - Tasks & Projects | POST /api/projects creates project #1 | PASS | 16 ms |
| API-144 | API - Tasks & Projects | GET /api/projects/:id retrieves project #1 | PASS | 2 ms |
| API-145 | API - Tasks & Projects | PUT /api/projects/:id updates project #1 name | PASS | 14 ms |
| API-146 | API - Tasks & Projects | POST /api/projects creates project #2 | PASS | 2 ms |
| API-147 | API - Tasks & Projects | GET /api/projects/:id retrieves project #2 | PASS | 14 ms |
| API-148 | API - Tasks & Projects | PUT /api/projects/:id updates project #2 name | PASS | 16 ms |
| API-149 | API - Tasks & Projects | POST /api/projects creates project #3 | PASS | 16 ms |
| API-150 | API - Tasks & Projects | GET /api/projects/:id retrieves project #3 | PASS | 15 ms |
| API-151 | API - Tasks & Projects | PUT /api/projects/:id updates project #3 name | PASS | 17 ms |
| API-152 | API - Tasks & Projects | POST /api/projects creates project #4 | PASS | 16 ms |
| API-153 | API - Tasks & Projects | GET /api/projects/:id retrieves project #4 | PASS | 15 ms |
| API-154 | API - Tasks & Projects | PUT /api/projects/:id updates project #4 name | PASS | 16 ms |
| API-155 | API - Goals Habits Reminders | GET /api/profile returns user profile object | PASS | 16 ms |
| API-156 | API - Goals Habits Reminders | PUT /api/profile updates jobTitle and company | PASS | 16 ms |
| API-157 | API - Goals Habits Reminders | GET /api/preferences returns user preferences | PASS | 15 ms |
| API-158 | API - Goals Habits Reminders | PUT /api/preferences updates preferences and returns 200 | PASS | 15 ms |
| API-159 | API - Goals Habits Reminders | GET /api/goals returns goals array | PASS | 16 ms |
| API-160 | API - Goals Habits Reminders | POST /api/goals rejects missing title | PASS | 15 ms |
| API-161 | API - Goals Habits Reminders | POST /api/goals creates goal #1 | PASS | 24 ms |
| API-162 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #1 | PASS | 8 ms |
| API-163 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #1 | PASS | 15 ms |
| API-164 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #1 | PASS | 16 ms |
| API-165 | API - Goals Habits Reminders | POST /api/goals creates goal #2 | PASS | 16 ms |
| API-166 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #2 | PASS | 16 ms |
| API-167 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #2 | PASS | 17 ms |
| API-168 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #2 | PASS | 4 ms |
| API-169 | API - Goals Habits Reminders | POST /api/goals creates goal #3 | PASS | 3 ms |
| API-170 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #3 | PASS | 6 ms |
| API-171 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #3 | PASS | 2 ms |
| API-172 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #3 | PASS | 15 ms |
| API-173 | API - Goals Habits Reminders | POST /api/goals creates goal #4 | PASS | 16 ms |
| API-174 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #4 | PASS | 15 ms |
| API-175 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #4 | PASS | 15 ms |
| API-176 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #4 | PASS | 16 ms |
| API-177 | API - Goals Habits Reminders | GET /api/habits returns habits array | PASS | 16 ms |
| API-178 | API - Goals Habits Reminders | POST /api/habits rejects missing title | PASS | 17 ms |
| API-179 | API - Goals Habits Reminders | POST /api/habits creates habit #1 | PASS | 16 ms |
| API-180 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #1 | PASS | 14 ms |
| API-181 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #1 | PASS | 14 ms |
| API-182 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #1 | PASS | 16 ms |
| API-183 | API - Goals Habits Reminders | POST /api/habits creates habit #2 | PASS | 16 ms |
| API-184 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #2 | PASS | 15 ms |
| API-185 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #2 | PASS | 15 ms |
| API-186 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #2 | PASS | 15 ms |
| API-187 | API - Goals Habits Reminders | POST /api/habits creates habit #3 | PASS | 17 ms |
| API-188 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #3 | PASS | 17 ms |
| API-189 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #3 | PASS | 14 ms |
| API-190 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #3 | PASS | 15 ms |
| API-191 | API - Goals Habits Reminders | POST /api/habits creates habit #4 | PASS | 16 ms |
| API-192 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #4 | PASS | 16 ms |
| API-193 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #4 | PASS | 15 ms |
| API-194 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #4 | PASS | 16 ms |
| API-195 | API - Goals Habits Reminders | GET /api/reminders returns reminders array | PASS | 16 ms |
| API-196 | API - Goals Habits Reminders | POST /api/reminders rejects missing title | PASS | 15 ms |
| API-197 | API - Goals Habits Reminders | POST /api/reminders creates reminder #1 | PASS | 16 ms |
| API-198 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 off | PASS | 15 ms |
| API-199 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 back on | PASS | 16 ms |
| API-200 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #1 | PASS | 15 ms |
| API-201 | API - Goals Habits Reminders | POST /api/reminders creates reminder #2 | PASS | 16 ms |
| API-202 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 off | PASS | 15 ms |
| API-203 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 back on | PASS | 16 ms |
| API-204 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #2 | PASS | 14 ms |
| API-205 | API - Goals Habits Reminders | POST /api/reminders creates reminder #3 | PASS | 16 ms |
| API-206 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 off | PASS | 15 ms |
| API-207 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 back on | PASS | 17 ms |
| API-208 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #3 | PASS | 14 ms |
| API-209 | API - Goals Habits Reminders | POST /api/reminders creates reminder #4 | PASS | 15 ms |
| API-210 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 off | PASS | 16 ms |
| API-211 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 back on | PASS | 19 ms |
| API-212 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #4 | PASS | 12 ms |
| API-213 | API - Goals Habits Reminders | DELETE /api/reminders/999999 returns 404 | PASS | 15 ms |
| API-214 | API - Goals Habits Reminders | DELETE /api/projects/:id deletes first test project | PASS | 16 ms |
| API-215 | API - Team AI & Search | GET /api/team returns members and invites | PASS | 17 ms |
| API-216 | API - Team AI & Search | POST /api/team/invite rejects missing email | PASS | 15 ms |
| API-217 | API - Team AI & Search | POST /api/team/invite invites teammate #1 | PASS | 16 ms |
| API-218 | API - Team AI & Search | POST /api/team/invite invites teammate #2 | PASS | 16 ms |
| API-219 | API - Team AI & Search | POST /api/team/invite invites teammate #3 | PASS | 15 ms |
| API-220 | API - Team AI & Search | POST /api/team/invite invites teammate #4 | PASS | 16 ms |
| API-221 | API - Team AI & Search | POST /api/team/invite invites teammate #5 | PASS | 15 ms |
| API-222 | API - Team AI & Search | GET /api/notifications returns notifications array | PASS | 2 ms |
| API-223 | API - Team AI & Search | POST /api/notifications/clear marks notifications cleared | PASS | 13 ms |
| API-224 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #1) | PASS | 3 ms |
| API-225 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #2) | PASS | 3 ms |
| API-226 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #3) | PASS | 11 ms |
| API-227 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #4) | PASS | 16 ms |
| API-228 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #5) | PASS | 15 ms |
| API-229 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #6) | PASS | 16 ms |
| API-230 | API - Team AI & Search | GET /api/search?q=API returns structured search results | PASS | 16 ms |
| API-231 | API - Team AI & Search | GET /api/search?q=Work returns structured search results | PASS | 14 ms |
| API-232 | API - Team AI & Search | GET /api/search?q=Meeting returns structured search results | PASS | 16 ms |
| API-233 | API - Team AI & Search | GET /api/search?q=Health returns structured search results | PASS | 16 ms |
| API-234 | API - Team AI & Search | GET /api/search?q=Learning returns structured search results | PASS | 16 ms |
| API-235 | API - Team AI & Search | GET /api/search?q=Project returns structured search results | PASS | 16 ms |
| API-236 | API - Team AI & Search | GET /api/search?q=nonexistent_xyz_999 returns structured search results | PASS | 15 ms |
| API-237 | API - Team AI & Search | GET /api/search?q= returns structured search results | PASS | 15 ms |
| API-238 | API - Team AI & Search | POST /api/ai/chat rejects empty message | PASS | 15 ms |
| API-239 | API - Team AI & Search | POST /api/ai/chat processes prompt "What tasks do I have today?" | PASS | 17 ms |
| API-240 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show high priority tasks" | PASS | 16 ms |
| API-241 | API - Team AI & Search | POST /api/ai/chat processes prompt "Summarize my open tasks" | PASS | 15 ms |
| API-242 | API - Team AI & Search | POST /api/ai/chat processes prompt "List my projects" | PASS | 15 ms |
| API-243 | API - Team AI & Search | POST /api/ai/chat processes prompt "How many tasks are completed?" | PASS | 15 ms |
| API-244 | API - Team AI & Search | POST /api/ai/chat processes prompt "Help me prioritize my day" | PASS | 16 ms |
| API-245 | API - Team AI & Search | POST /api/ai/chat processes prompt "Add a task to review docs tomorrow" | PASS | 15 ms |
| API-246 | API - Team AI & Search | POST /api/ai/chat processes prompt "What is my productivity score?" | PASS | 17 ms |
| API-247 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show overdue tasks" | PASS | 2 ms |
| API-248 | API - Team AI & Search | POST /api/ai/chat processes prompt "Suggest focus blocks" | PASS | 13 ms |
| API-249 | API - Team AI & Search | GET /api/dashboard consistency check #1 | PASS | 16 ms |
| API-250 | API - Team AI & Search | GET /api/dashboard consistency check #2 | PASS | 3 ms |
| API-251 | API - Team AI & Search | GET /api/dashboard consistency check #3 | PASS | 13 ms |
| API-252 | API - Team AI & Search | GET /api/dashboard consistency check #4 | PASS | 15 ms |
| API-253 | API - Team AI & Search | GET /api/dashboard consistency check #5 | PASS | 16 ms |
| API-254 | API - Team AI & Search | GET /api/dashboard consistency check #6 | PASS | 15 ms |
| API-255 | API - Team AI & Search | GET /api/dashboard consistency check #7 | PASS | 3 ms |
| API-256 | API - Team AI & Search | GET /api/dashboard consistency check #8 | PASS | 15 ms |
| API-257 | API - Team AI & Search | GET /api/dashboard consistency check #9 | PASS | 14 ms |
| API-258 | API - Team AI & Search | GET /api/dashboard consistency check #10 | PASS | 16 ms |
| API-259 | API - Team AI & Search | GET /api/dashboard consistency check #11 | PASS | 17 ms |
| API-260 | API - Team AI & Search | GET /api/dashboard consistency check #12 | PASS | 14 ms |
| API-261 | API - Validation & Security | GET /api/profile without token returns 401 Unauthorized | PASS | 16 ms |
| API-262 | API - Validation & Security | PUT /api/profile without token returns 401 Unauthorized | PASS | 15 ms |
| API-263 | API - Validation & Security | GET /api/preferences without token returns 401 Unauthorized | PASS | 16 ms |
| API-264 | API - Validation & Security | PUT /api/preferences without token returns 401 Unauthorized | PASS | 3 ms |
| API-265 | API - Validation & Security | GET /api/tasks without token returns 401 Unauthorized | PASS | 13 ms |
| API-266 | API - Validation & Security | POST /api/tasks without token returns 401 Unauthorized | PASS | 16 ms |
| API-267 | API - Validation & Security | GET /api/tasks/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-268 | API - Validation & Security | PUT /api/tasks/1 without token returns 401 Unauthorized | PASS | 18 ms |
| API-269 | API - Validation & Security | DELETE /api/tasks/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-270 | API - Validation & Security | GET /api/projects without token returns 401 Unauthorized | PASS | 16 ms |
| API-271 | API - Validation & Security | POST /api/projects without token returns 401 Unauthorized | PASS | 2 ms |
| API-272 | API - Validation & Security | GET /api/projects/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-273 | API - Validation & Security | PUT /api/projects/1 without token returns 401 Unauthorized | PASS | 2 ms |
| API-274 | API - Validation & Security | DELETE /api/projects/1 without token returns 401 Unauthorized | PASS | 13 ms |
| API-275 | API - Validation & Security | GET /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-276 | API - Validation & Security | POST /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-277 | API - Validation & Security | PUT /api/goals/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-278 | API - Validation & Security | DELETE /api/goals/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-279 | API - Validation & Security | GET /api/habits without token returns 401 Unauthorized | PASS | 15 ms |
| API-280 | API - Validation & Security | POST /api/habits without token returns 401 Unauthorized | PASS | 17 ms |
| API-281 | API - Validation & Security | PUT /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-282 | API - Validation & Security | DELETE /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-283 | API - Validation & Security | GET /api/reminders without token returns 401 Unauthorized | PASS | 15 ms |
| API-284 | API - Validation & Security | POST /api/reminders without token returns 401 Unauthorized | PASS | 2 ms |
| API-285 | API - Validation & Security | PUT /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-286 | API - Validation & Security | DELETE /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-287 | API - Validation & Security | GET /api/team without token returns 401 Unauthorized | PASS | 2 ms |
| API-288 | API - Validation & Security | POST /api/team/invite without token returns 401 Unauthorized | PASS | 15 ms |
| API-289 | API - Validation & Security | GET /api/notifications without token returns 401 Unauthorized | PASS | 15 ms |
| API-290 | API - Validation & Security | POST /api/notifications/clear without token returns 401 Unauthorized | PASS | 17 ms |
| API-291 | API - Validation & Security | GET /api/dashboard without token returns 401 Unauthorized | PASS | 14 ms |
| API-292 | API - Validation & Security | GET /api/search?q=test without token returns 401 Unauthorized | PASS | 16 ms |
| API-293 | API - Validation & Security | POST /api/ai/chat without token returns 401 Unauthorized | PASS | 2 ms |
| API-294 | API - Validation & Security | GET /api/unknown-route returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-295 | API - Validation & Security | GET /api/v2/tasks returns 404 NOT_FOUND JSON | PASS | 16 ms |
| API-296 | API - Validation & Security | GET /api/admin/users returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-297 | API - Validation & Security | GET /api/debug/env returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-298 | API - Validation & Security | GET /api/metrics returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-299 | API - Validation & Security | GET /api/graphql returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-300 | API - Validation & Security | Malformed JSON body returns 400 Bad Request without stack trace | PASS | 19 ms |
| API-301 | API - Validation & Security | Oversized payload (>10kb) is rejected with 413 Payload Too Large | PASS | 4 ms |
| API-302 | API - Validation & Security | SQLite parameter safety check #1 with SQL metacharacters in search | PASS | 10 ms |
| API-303 | API - Validation & Security | SQLite parameter safety check #2 with SQL metacharacters in search | PASS | 16 ms |
| API-304 | API - Validation & Security | SQLite parameter safety check #3 with SQL metacharacters in search | PASS | 15 ms |
| API-305 | API - Validation & Security | SQLite parameter safety check #4 with SQL metacharacters in search | PASS | 16 ms |

</details>

📊 **Excel Report Artifact:** `voiceai-test-report.xlsx` — [View Workflow Run & Artifacts](Local Run)

_Job summary generated at run-time (2026-12-14T18:44:38.344Z)_
# VoiceAI Test Execution Dashboard

## 📈 Overall Metrics
| Test Suite | Total | Passed | Failed | Success Rate | Status |
| --- | --- | --- | --- | --- | --- |
| Selenium E2E | 330 | 330 | 0 | 100.0% | 🟢 PASSED |
| API Integration | 305 | 305 | 0 | 100.0% | 🟢 PASSED |
| Load & Performance | 320 | 320 | 0 | 100% | 🟢 PASSED |
| Vulnerability Testing | 393 | 389 | 0 (4 warn) | 100.0% | 🟢 PASSED |

## ⚡ Load & Performance Testing
| Performance Metric | Value |
| --- | --- |
| Target Endpoint | http://localhost:4000/api/health |
| Total Requests | 320 |
| Successful Requests | 320 (100% success) |
| Error Rate | 0% |
| Throughput (Req/Sec) | 2424.24 req/s |
| Average Latency | 3.16 ms |
| Min / Max Latency | 1 ms / 48 ms |
| P50 / P90 / P99 Latency | 2 ms / 4 ms / 17 ms |
| Status | 🟢 PASSED |

## 🛡️ Vulnerability Findings by Severity
| Severity | Count |
| --- | --- |
| Critical | 0 |
| High | 0 |
| Medium | 0 |
| Low | 4 |
| Info | 389 |

<details><summary>🔍 View All 330 Selenium E2E Test Cases (🟢 PASSED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| TC-001 | Splash & Onboarding | Splash page loads with HTTP document readyState complete | PASS | 725 ms |
| TC-002 | Splash & Onboarding | Splash page renders VoiceAI branding text | PASS | 141 ms |
| TC-003 | Splash & Onboarding | Document title is non-empty on splash screen | PASS | 4 ms |
| TC-004 | Splash & Onboarding | Onboarding 1 renders heading and Next/Get Started action | PASS | 190 ms |
| TC-005 | Splash & Onboarding | Onboarding 2 renders distinct content | PASS | 153 ms |
| TC-006 | Splash & Onboarding | Onboarding 3 renders distinct content | PASS | 143 ms |
| TC-007 | Splash & Onboarding | Onboarding 1 Next button advances to Onboarding 2 | PASS | 180 ms |
| TC-008 | Splash & Onboarding | Onboarding 2 Next button advances to Onboarding 3 | PASS | 180 ms |
| TC-009 | Splash & Onboarding | Onboarding 3 primary CTA navigates to /login or /register | PASS | 387 ms |
| TC-010 | Splash & Onboarding | Onboarding 1 Skip button navigates directly to /login | PASS | 208 ms |
| TC-011 | Splash & Onboarding | Route / renders with zero console errors | PASS | 145 ms |
| TC-012 | Splash & Onboarding | Route / has no horizontal overflow at 1440px | PASS | 143 ms |
| TC-013 | Splash & Onboarding | Route / has no horizontal overflow at 390px mobile | PASS | 516 ms |
| TC-014 | Splash & Onboarding | Route /onboarding-1 renders with zero console errors | PASS | 142 ms |
| TC-015 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 1440px | PASS | 170 ms |
| TC-016 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 390px mobile | PASS | 516 ms |
| TC-017 | Splash & Onboarding | Route /onboarding-2 renders with zero console errors | PASS | 156 ms |
| TC-018 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 1440px | PASS | 168 ms |
| TC-019 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 390px mobile | PASS | 524 ms |
| TC-020 | Splash & Onboarding | Route /onboarding-3 renders with zero console errors | PASS | 138 ms |
| TC-021 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 1440px | PASS | 170 ms |
| TC-022 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 390px mobile | PASS | 514 ms |
| TC-023 | Splash & Onboarding | Unknown route redirects to splash / | PASS | 252 ms |
| TC-024 | Splash & Onboarding | Splash auto-redirect or CTA moves user off / | PASS | 343 ms |
| TC-025 | Auth & Login | Login page renders Welcome back heading | PASS | 149 ms |
| TC-026 | Auth & Login | Login page renders Email input with placeholder you@example.com | PASS | 14 ms |
| TC-027 | Auth & Login | Login page renders Password input masked by default | PASS | 8 ms |
| TC-028 | Auth & Login | Password visibility toggle switches type to text and back | PASS | 60 ms |
| TC-029 | Auth & Login | Login rejects empty email and empty password | PASS | 293 ms |
| TC-030 | Auth & Login | Login rejects email-only submission without password | PASS | 372 ms |
| TC-031 | Auth & Login | Login rejects password-only submission without email | PASS | 340 ms |
| TC-032 | Auth & Login | Login rejects whitespace-only email | PASS | 409 ms |
| TC-033 | Auth & Login | Login rejects invalid/unknown credentials (nonexistent1@example.com) | PASS | 446 ms |
| TC-034 | Auth & Login | Login rejects invalid/unknown credentials (unknown.user@test.org) | PASS | 419 ms |
| TC-035 | Auth & Login | Login rejects invalid/unknown credentials (no-such-account@domain.com) | PASS | 485 ms |
| TC-036 | Auth & Login | Login rejects invalid/unknown credentials (invalidformat) | PASS | 505 ms |
| TC-037 | Auth & Login | Login rejects invalid/unknown credentials (test@) | PASS | 550 ms |
| TC-038 | Auth & Login | Login rejects invalid/unknown credentials (@example.com) | PASS | 558 ms |
| TC-039 | Auth & Login | Login rejects invalid/unknown credentials (sql" OR 1=1--@evil.com) | PASS | 551 ms |
| TC-040 | Auth & Login | Login rejects invalid/unknown credentials (xss<script>@evil.com) | PASS | 571 ms |
| TC-041 | Auth & Login | Pressing Enter in password input triggers login submission | PASS | 421 ms |
| TC-042 | Auth & Login | Forgot Password link navigates to /forgot-password | PASS | 330 ms |
| TC-043 | Auth & Login | Forgot Password page renders reset UI cleanly | PASS | 155 ms |
| TC-044 | Auth & Login | Sign Up link on login navigates to /register | PASS | 327 ms |
| TC-045 | Auth & Login | Register page renders Create Account heading | PASS | 158 ms |
| TC-046 | Auth & Login | Register rejects empty First and Last Name | PASS | 301 ms |
| TC-047 | Auth & Login | Register rejects missing Last Name | PASS | 391 ms |
| TC-048 | Auth & Login | Register rejects malformed email "plainaddress" | PASS | 564 ms |
| TC-049 | Auth & Login | Register rejects malformed email "a@b" | PASS | 545 ms |
| TC-050 | Auth & Login | Register rejects malformed email "a@b." | PASS | 564 ms |
| TC-051 | Auth & Login | Register rejects malformed email "@domain.com" | PASS | 675 ms |
| TC-052 | Auth & Login | Register rejects malformed email "user name@example.com" | PASS | 1303 ms |
| TC-053 | Auth & Login | Register rejects malformed email "user@domain" | PASS | 782 ms |
| TC-054 | Auth & Login | Register rejects short password (1 chars < 8) | PASS | 725 ms |
| TC-055 | Auth & Login | Register rejects short password (3 chars < 8) | PASS | 761 ms |
| TC-056 | Auth & Login | Register rejects short password (6 chars < 8) | PASS | 956 ms |
| TC-057 | Auth & Login | Register rejects short password (7 chars < 8) | PASS | 1163 ms |
| TC-058 | Auth & Login | Register rejects mismatched Confirm Password | PASS | 921 ms |
| TC-059 | Auth & Login | Register Sign In link returns to /login | PASS | 310 ms |
| TC-060 | Auth & Login | Direct visit to /otp-verify without email state redirects to /register | PASS | 175 ms |
| TC-061 | Auth & Login | Valid registration submits to backend and routes to /otp-verify with 6-digit demo code | PASS | 763 ms |
| TC-062 | Auth & Login | OTP Verify rejects incomplete (< 6 digits) code | PASS | 208 ms |
| TC-063 | Auth & Login | OTP Verify rejects wrong 6-digit code | PASS | 713 ms |
| TC-064 | Auth & Login | OTP Resend generates a new verification code | PASS | 269 ms |
| TC-065 | Auth & Login | Valid OTP verifies account and redirects to /profile-setup | PASS | 497 ms |
| TC-066 | Auth & Login | Duplicate email registration is rejected by backend | PASS | 759 ms |
| TC-067 | Auth & Login | Verified user can sign in with valid email and password | PASS | 605 ms |
| TC-068 | Auth & Login | Authenticated user visiting /login redirects to /home | PASS | 170 ms |
| TC-069 | Auth & Login | Authenticated user visiting /register redirects to /home | PASS | 170 ms |
| TC-070 | Auth & Login | Verified user wrong password is rejected | PASS | 524 ms |
| TC-071 | Auth & Login | Login email input retains typed value before submit | PASS | 261 ms |
| TC-072 | Auth & Login | Login email trims or accepts uppercase email during sign in | PASS | 496 ms |
| TC-073 | Auth & Login | Auth token persists across page reload on /home | PASS | 352 ms |
| TC-074 | Auth & Login | Auth token stored in localStorage after sign in | PASS | 3 ms |
| TC-075 | Auth & Login | Sign Out from Settings clears session and redirects to /login | PASS | 359 ms |
| TC-076 | Auth & Login | After Sign Out, navigating back to /home redirects to /login | PASS | 154 ms |
| TC-077 | Auth & Login | Register password input masks characters with type="password" | PASS | 166 ms |
| TC-078 | Auth & Login | Register confirm password input masks characters with type="password" | PASS | 8 ms |
| TC-079 | Auth & Login | Register displays Terms of Service and Privacy Policy notice | PASS | 5 ms |
| TC-080 | Auth & Login | Login split layout displays brand headline on desktop | PASS | 150 ms |
| TC-081 | Auth & Login | Register split layout displays brand headline on desktop | PASS | 155 ms |
| TC-082 | Auth & Login | Sign In button is enabled initially on /login | PASS | 150 ms |
| TC-083 | Auth & Login | Create Account button is enabled initially on /register | PASS | 159 ms |
| TC-084 | Auth & Login | Login clears previous error message on next valid attempt | PASS | 628 ms |
| TC-085 | Auth & Login | Re-signing out cleanly returns to /login | PASS | 326 ms |
| TC-086 | Auth & Login | Login rejects malformed or unknown identifier "a@b.c" | PASS | 505 ms |
| TC-087 | Auth & Login | Login rejects malformed or unknown identifier "no-at-symbol.com" | PASS | 472 ms |
| TC-088 | Auth & Login | Login rejects malformed or unknown identifier "missing-tld@domain" | PASS | 450 ms |
| TC-089 | Auth & Login | Login rejects malformed or unknown identifier "double..dot@example.com" | PASS | 502 ms |
| TC-090 | Auth & Login | Login rejects malformed or unknown identifier "spaces in@example.com" | PASS | 468 ms |
| TC-091 | Auth & Login | Login rejects malformed or unknown identifier "trailingdot@example.com." | PASS | 481 ms |
| TC-092 | Auth & Login | Login rejects malformed or unknown identifier "leadingdot.@example.com" | PASS | 469 ms |
| TC-093 | Auth & Login | Login rejects malformed or unknown identifier "bad!#char@domain" | PASS | 476 ms |
| TC-094 | Auth & Login | Login rejects malformed or unknown identifier "12345" | PASS | 469 ms |
| TC-095 | Auth & Login | Login rejects malformed or unknown identifier "onlynumbers999" | PASS | 455 ms |
| TC-096 | Auth Guards | Unauthenticated access to /profile-setup redirects to /login | PASS | 153 ms |
| TC-097 | Auth Guards | Unauthenticated access to /permissions redirects to /login | PASS | 159 ms |
| TC-098 | Auth Guards | Unauthenticated access to /home redirects to /login | PASS | 171 ms |
| TC-099 | Auth Guards | Unauthenticated access to /voice redirects to /login | PASS | 173 ms |
| TC-100 | Auth Guards | Unauthenticated access to /tasks redirects to /login | PASS | 168 ms |
| TC-101 | Auth Guards | Unauthenticated access to /create-task redirects to /login | PASS | 145 ms |
| TC-102 | Auth Guards | Unauthenticated access to /task-detail redirects to /login | PASS | 157 ms |
| TC-103 | Auth Guards | Unauthenticated access to /edit-task redirects to /login | PASS | 169 ms |
| TC-104 | Auth Guards | Unauthenticated access to /calendar redirects to /login | PASS | 153 ms |
| TC-105 | Auth Guards | Unauthenticated access to /notifications redirects to /login | PASS | 162 ms |
| TC-106 | Auth Guards | Unauthenticated access to /search redirects to /login | PASS | 157 ms |
| TC-107 | Auth Guards | Unauthenticated access to /ai-insights redirects to /login | PASS | 169 ms |
| TC-108 | Auth Guards | Unauthenticated access to /focus-mode redirects to /login | PASS | 154 ms |
| TC-109 | Auth Guards | Unauthenticated access to /team redirects to /login | PASS | 155 ms |
| TC-110 | Auth Guards | Unauthenticated access to /invite-team redirects to /login | PASS | 159 ms |
| TC-111 | Auth Guards | Unauthenticated access to /team-member redirects to /login | PASS | 153 ms |
| TC-112 | Auth Guards | Unauthenticated access to /projects redirects to /login | PASS | 153 ms |
| TC-113 | Auth Guards | Unauthenticated access to /project-detail redirects to /login | PASS | 177 ms |
| TC-114 | Auth Guards | Unauthenticated access to /create-project redirects to /login | PASS | 156 ms |
| TC-115 | Auth Guards | Unauthenticated access to /analytics redirects to /login | PASS | 155 ms |
| TC-116 | Auth Guards | Unauthenticated access to /productivity-report redirects to /login | PASS | 156 ms |
| TC-117 | Auth Guards | Unauthenticated access to /goals redirects to /login | PASS | 159 ms |
| TC-118 | Auth Guards | Unauthenticated access to /create-goal redirects to /login | PASS | 156 ms |
| TC-119 | Auth Guards | Unauthenticated access to /habits redirects to /login | PASS | 151 ms |
| TC-120 | Auth Guards | Unauthenticated access to /reminders redirects to /login | PASS | 159 ms |
| TC-121 | Auth Guards | Unauthenticated access to /create-reminder redirects to /login | PASS | 154 ms |
| TC-122 | Auth Guards | Unauthenticated access to /voice-commands redirects to /login | PASS | 157 ms |
| TC-123 | Auth Guards | Unauthenticated access to /ai-chat redirects to /login | PASS | 158 ms |
| TC-124 | Auth Guards | Unauthenticated access to /settings redirects to /login | PASS | 154 ms |
| TC-125 | Auth Guards | Unauthenticated access to /profile redirects to /login | PASS | 154 ms |
| TC-126 | Auth Guards | Unauthenticated access to /edit-profile redirects to /login | PASS | 157 ms |
| TC-127 | Auth Guards | Unauthenticated access to /appearance redirects to /login | PASS | 154 ms |
| TC-128 | Auth Guards | Unauthenticated access to /notification-settings redirects to /login | PASS | 175 ms |
| TC-129 | Auth Guards | Unauthenticated access to /privacy redirects to /login | PASS | 156 ms |
| TC-130 | Auth Guards | Unauthenticated access to /security redirects to /login | PASS | 156 ms |
| TC-131 | Auth Guards | Unauthenticated access to /integrations redirects to /login | PASS | 153 ms |
| TC-132 | Auth Guards | Unauthenticated access to /premium redirects to /login | PASS | 143 ms |
| TC-133 | Auth Guards | Unauthenticated access to /task-complete redirects to /login | PASS | 156 ms |
| TC-134 | Auth Guards | Public route /help is accessible without authentication | PASS | 162 ms |
| TC-135 | Auth Guards | Public route /faq is accessible without authentication | PASS | 152 ms |
| TC-136 | Auth Guards | Public route /about is accessible without authentication | PASS | 156 ms |
| TC-137 | Auth Guards | Public route /offline is accessible without authentication | PASS | 160 ms |
| TC-138 | Auth Guards | Public route /forgot-password is accessible without authentication | PASS | 155 ms |
| TC-139 | Auth Guards | Public route /register is accessible without authentication | PASS | 153 ms |
| TC-140 | Navigation & Layout | Desktop shell renders Sidebar navigation on /home | PASS | 182 ms |
| TC-141 | Navigation & Layout | Desktop shell renders HeaderBar on /home | PASS | 14 ms |
| TC-142 | Navigation & Layout | Authenticated route /home renders "Total Tasks" | PASS | 172 ms |
| TC-143 | Navigation & Layout | Route /home has zero horizontal overflow at 1440x900 | PASS | 172 ms |
| TC-144 | Navigation & Layout | Authenticated route /tasks renders "My Tasks" | PASS | 174 ms |
| TC-145 | Navigation & Layout | Route /tasks has zero horizontal overflow at 1440x900 | PASS | 174 ms |
| TC-146 | Navigation & Layout | Authenticated route /voice renders "Voice" | PASS | 238 ms |
| TC-147 | Navigation & Layout | Route /voice has zero horizontal overflow at 1440x900 | PASS | 208 ms |
| TC-148 | Navigation & Layout | Authenticated route /calendar renders "Calendar" | PASS | 173 ms |
| TC-149 | Navigation & Layout | Route /calendar has zero horizontal overflow at 1440x900 | PASS | 184 ms |
| TC-150 | Navigation & Layout | Authenticated route /projects renders "Projects" | PASS | 170 ms |
| TC-151 | Navigation & Layout | Route /projects has zero horizontal overflow at 1440x900 | PASS | 172 ms |
| TC-152 | Navigation & Layout | Authenticated route /goals renders "Goals" | PASS | 158 ms |
| TC-153 | Navigation & Layout | Route /goals has zero horizontal overflow at 1440x900 | PASS | 157 ms |
| TC-154 | Navigation & Layout | Authenticated route /habits renders "Habits" | PASS | 170 ms |
| TC-155 | Navigation & Layout | Route /habits has zero horizontal overflow at 1440x900 | PASS | 188 ms |
| TC-156 | Navigation & Layout | Authenticated route /reminders renders "Reminders" | PASS | 158 ms |
| TC-157 | Navigation & Layout | Route /reminders has zero horizontal overflow at 1440x900 | PASS | 155 ms |
| TC-158 | Navigation & Layout | Authenticated route /focus-mode renders "Focus" | PASS | 159 ms |
| TC-159 | Navigation & Layout | Route /focus-mode has zero horizontal overflow at 1440x900 | PASS | 154 ms |
| TC-160 | Navigation & Layout | Authenticated route /analytics renders "Analytics" | PASS | 171 ms |
| TC-161 | Navigation & Layout | Route /analytics has zero horizontal overflow at 1440x900 | PASS | 156 ms |
| TC-162 | Navigation & Layout | Authenticated route /productivity-report renders "Productivity" | PASS | 156 ms |
| TC-163 | Navigation & Layout | Route /productivity-report has zero horizontal overflow at 1440x900 | PASS | 153 ms |
| TC-164 | Navigation & Layout | Authenticated route /ai-insights renders "Insights" | PASS | 175 ms |
| TC-165 | Navigation & Layout | Route /ai-insights has zero horizontal overflow at 1440x900 | PASS | 157 ms |
| TC-166 | Navigation & Layout | Authenticated route /ai-chat renders "AI" | PASS | 157 ms |
| TC-167 | Navigation & Layout | Route /ai-chat has zero horizontal overflow at 1440x900 | PASS | 155 ms |
| TC-168 | Navigation & Layout | Authenticated route /team renders "Team" | PASS | 169 ms |
| TC-169 | Navigation & Layout | Route /team has zero horizontal overflow at 1440x900 | PASS | 141 ms |
| TC-170 | Navigation & Layout | Authenticated route /settings renders "Settings" | PASS | 161 ms |
| TC-171 | Navigation & Layout | Route /settings has zero horizontal overflow at 1440x900 | PASS | 156 ms |
| TC-172 | Navigation & Layout | Mobile viewport (390x844) renders /home without horizontal overflow | PASS | 516 ms |
| TC-173 | Navigation & Layout | Tablet viewport (768x1024) renders /home without horizontal overflow | PASS | 169 ms |
| TC-174 | Navigation & Layout | Mobile viewport (390x844) renders /tasks without horizontal overflow | PASS | 533 ms |
| TC-175 | Navigation & Layout | Tablet viewport (768x1024) renders /settings without horizontal overflow | PASS | 171 ms |
| TC-176 | Tasks CRUD | Create Task screen renders Task Title, Date, Time, Priority, Category | PASS | 163 ms |
| TC-177 | Tasks CRUD | Create Task rejects empty Task Title | PASS | 293 ms |
| TC-178 | Tasks CRUD | Create Task rejects Time without Date | PASS | 388 ms |
| TC-179 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=High | PASS | 646 ms |
| TC-180 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Medium | PASS | 657 ms |
| TC-181 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Low | PASS | 643 ms |
| TC-182 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=High | PASS | 700 ms |
| TC-183 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Medium | PASS | 656 ms |
| TC-184 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Low | PASS | 637 ms |
| TC-185 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=High | PASS | 658 ms |
| TC-186 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Medium | PASS | 637 ms |
| TC-187 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Low | PASS | 658 ms |
| TC-188 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=High | PASS | 657 ms |
| TC-189 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Medium | PASS | 657 ms |
| TC-190 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Low | PASS | 644 ms |
| TC-191 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=High | PASS | 653 ms |
| TC-192 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Medium | PASS | 670 ms |
| TC-193 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Low | PASS | 653 ms |
| TC-194 | Tasks CRUD | Create Task with explicit Date and Time stores timestamp and renders on Tasks | PASS | 518 ms |
| TC-195 | Tasks CRUD | Create Task voice mic toggle shows listening banner | PASS | 202 ms |
| TC-196 | Tasks CRUD | Created task "Sel Work High 6034" appears in /tasks list | PASS | 156 ms |
| TC-197 | Tasks CRUD | Created task "Sel Work Medium 6680" appears in /tasks list | PASS | 141 ms |
| TC-198 | Tasks CRUD | Created task "Sel Work Low 7337" appears in /tasks list | PASS | 154 ms |
| TC-199 | Tasks CRUD | Created task "Sel Personal High 7980" appears in /tasks list | PASS | 170 ms |
| TC-200 | Tasks CRUD | Created task "Sel Personal Medium 8680" appears in /tasks list | PASS | 154 ms |
| TC-201 | Tasks CRUD | Created task "Sel Personal Low 9336" appears in /tasks list | PASS | 157 ms |
| TC-202 | Tasks CRUD | Created task "Sel Meeting High 9973" appears in /tasks list | PASS | 158 ms |
| TC-203 | Tasks CRUD | Created task "Sel Meeting Medium 0631" appears in /tasks list | PASS | 153 ms |
| TC-204 | Tasks CRUD | Created task "Sel Meeting Low 1268" appears in /tasks list | PASS | 172 ms |
| TC-205 | Tasks CRUD | Created task "Sel Health High 1926" appears in /tasks list | PASS | 157 ms |
| TC-206 | Tasks CRUD | Task Dashboard filter tab "all" switches active filter | PASS | 299 ms |
| TC-207 | Tasks CRUD | Task Dashboard filter tab "today" switches active filter | PASS | 298 ms |
| TC-208 | Tasks CRUD | Task Dashboard filter tab "upcoming" switches active filter | PASS | 280 ms |
| TC-209 | Tasks CRUD | Task Dashboard filter tab "overdue" switches active filter | PASS | 284 ms |
| TC-210 | Tasks CRUD | Task Dashboard filter tab "done" switches active filter | PASS | 311 ms |
| TC-211 | Tasks CRUD | Task Dashboard search box filters tasks by title | PASS | 215 ms |
| TC-212 | Tasks CRUD | Task Dashboard search box hides non-matching tasks | PASS | 238 ms |
| TC-213 | Tasks CRUD | Add Task button on /tasks navigates to /create-task | PASS | 303 ms |
| TC-214 | Tasks CRUD | Clicking a task opens /task-detail | PASS | 220 ms |
| TC-215 | Tasks CRUD | Edit Task updates task title and persists | PASS | 647 ms |
| TC-216 | Tasks CRUD | Task persistence check #1 after page reload on /tasks | PASS | 188 ms |
| TC-217 | Tasks CRUD | Task persistence check #2 after page reload on /tasks | PASS | 152 ms |
| TC-218 | Tasks CRUD | Task persistence check #3 after page reload on /tasks | PASS | 143 ms |
| TC-219 | Tasks CRUD | Task persistence check #4 after page reload on /tasks | PASS | 143 ms |
| TC-220 | Tasks CRUD | Task persistence check #5 after page reload on /tasks | PASS | 157 ms |
| TC-221 | Tasks CRUD | Task persistence check #6 after page reload on /tasks | PASS | 152 ms |
| TC-222 | Tasks CRUD | Task persistence check #7 after page reload on /tasks | PASS | 145 ms |
| TC-223 | Tasks CRUD | Task persistence check #8 after page reload on /tasks | PASS | 150 ms |
| TC-224 | Tasks CRUD | Task persistence check #9 after page reload on /tasks | PASS | 139 ms |
| TC-225 | Tasks CRUD | Task persistence check #10 after page reload on /tasks | PASS | 161 ms |
| TC-226 | Tasks CRUD | Task persistence check #11 after page reload on /tasks | PASS | 156 ms |
| TC-227 | Tasks CRUD | Task persistence check #12 after page reload on /tasks | PASS | 140 ms |
| TC-228 | Tasks CRUD | Task persistence check #13 after page reload on /tasks | PASS | 143 ms |
| TC-229 | Tasks CRUD | Task persistence check #14 after page reload on /tasks | PASS | 154 ms |
| TC-230 | Workspace Modules | Projects List renders heading and + New Project button | PASS | 149 ms |
| TC-231 | Workspace Modules | New Project button navigates to /create-project | PASS | 151 ms |
| TC-232 | Workspace Modules | Create Project #1 and verify it appears in Projects List | PASS | 468 ms |
| TC-233 | Workspace Modules | Create Project #2 and verify it appears in Projects List | PASS | 481 ms |
| TC-234 | Workspace Modules | Create Project #3 and verify it appears in Projects List | PASS | 273 ms |
| TC-235 | Workspace Modules | Create Project #4 and verify it appears in Projects List | PASS | 330 ms |
| TC-236 | Workspace Modules | Create Project #5 and verify it appears in Projects List | PASS | 299 ms |
| TC-237 | Workspace Modules | Clicking a project card opens /project-detail | PASS | 223 ms |
| TC-238 | Workspace Modules | Goals Screen renders Active Goals summary cards | PASS | 159 ms |
| TC-239 | Workspace Modules | Add Goal button navigates to /create-goal | PASS | 173 ms |
| TC-240 | Workspace Modules | Create Goal #1 and verify it appears on /goals | PASS | 290 ms |
| TC-241 | Workspace Modules | Create Goal #2 and verify it appears on /goals | PASS | 289 ms |
| TC-242 | Workspace Modules | Create Goal #3 and verify it appears on /goals | PASS | 487 ms |
| TC-243 | Workspace Modules | Create Goal #4 and verify it appears on /goals | PASS | 269 ms |
| TC-244 | Workspace Modules | Create Goal #5 and verify it appears on /goals | PASS | 496 ms |
| TC-245 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 1) | PASS | 153 ms |
| TC-246 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 2) | PASS | 152 ms |
| TC-247 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 3) | PASS | 145 ms |
| TC-248 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 4) | PASS | 151 ms |
| TC-249 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 5) | PASS | 158 ms |
| TC-250 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 6) | PASS | 157 ms |
| TC-251 | Workspace Modules | Reminders Screen renders heading and + Add button | PASS | 154 ms |
| TC-252 | Workspace Modules | Add Reminder button navigates to /create-reminder | PASS | 198 ms |
| TC-253 | Workspace Modules | Create Reminder #1 and verify it persists on /reminders | PASS | 254 ms |
| TC-254 | Workspace Modules | Create Reminder #2 and verify it persists on /reminders | PASS | 277 ms |
| TC-255 | Workspace Modules | Create Reminder #3 and verify it persists on /reminders | PASS | 479 ms |
| TC-256 | Workspace Modules | Create Reminder #4 and verify it persists on /reminders | PASS | 503 ms |
| TC-257 | Workspace Modules | Create Reminder #5 and verify it persists on /reminders | PASS | 256 ms |
| TC-258 | Workspace Modules | Create Reminder #6 and verify it persists on /reminders | PASS | 269 ms |
| TC-259 | Workspace Modules | Calendar view renders schedule grid and controls (check 1) | PASS | 160 ms |
| TC-260 | Workspace Modules | Calendar view renders schedule grid and controls (check 2) | PASS | 159 ms |
| TC-261 | Workspace Modules | Calendar view renders schedule grid and controls (check 3) | PASS | 156 ms |
| TC-262 | Workspace Modules | Calendar view renders schedule grid and controls (check 4) | PASS | 153 ms |
| TC-263 | Workspace Modules | Calendar view renders schedule grid and controls (check 5) | PASS | 162 ms |
| TC-264 | Workspace Modules | Calendar view renders schedule grid and controls (check 6) | PASS | 154 ms |
| TC-265 | Workspace Modules | Calendar view renders schedule grid and controls (check 7) | PASS | 154 ms |
| TC-266 | Workspace Modules | Calendar view renders schedule grid and controls (check 8) | PASS | 156 ms |
| TC-267 | Workspace Modules | Calendar view renders schedule grid and controls (check 9) | PASS | 154 ms |
| TC-268 | Workspace Modules | Calendar view renders schedule grid and controls (check 10) | PASS | 157 ms |
| TC-269 | Workspace Modules | Calendar view renders schedule grid and controls (check 11) | PASS | 154 ms |
| TC-270 | Workspace Modules | Calendar view renders schedule grid and controls (check 12) | PASS | 140 ms |
| TC-271 | AI & Analytics | AI Chat sends prompt "Show my open tasks" and receives response | PASS | 683 ms |
| TC-272 | AI & Analytics | AI Chat sends prompt "What are my high priority items?" and receives response | PASS | 656 ms |
| TC-273 | AI & Analytics | AI Chat sends prompt "Summarize my projects" and receives response | PASS | 619 ms |
| TC-274 | AI & Analytics | AI Chat sends prompt "Plan my schedule for today" and receives response | PASS | 631 ms |
| TC-275 | AI & Analytics | AI Chat sends prompt "List my goals" and receives response | PASS | 639 ms |
| TC-276 | AI & Analytics | AI Chat sends prompt "Give me a productivity tip" and receives response | PASS | 627 ms |
| TC-277 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 1) | PASS | 154 ms |
| TC-278 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 2) | PASS | 140 ms |
| TC-279 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 3) | PASS | 144 ms |
| TC-280 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 1) | PASS | 154 ms |
| TC-281 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 2) | PASS | 140 ms |
| TC-282 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 3) | PASS | 157 ms |
| TC-283 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 1) | PASS | 157 ms |
| TC-284 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 2) | PASS | 157 ms |
| TC-285 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 3) | PASS | 138 ms |
| TC-286 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 1) | PASS | 156 ms |
| TC-287 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 2) | PASS | 144 ms |
| TC-288 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 3) | PASS | 155 ms |
| TC-289 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 1) | PASS | 154 ms |
| TC-290 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 2) | PASS | 142 ms |
| TC-291 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 3) | PASS | 172 ms |
| TC-292 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 1) | PASS | 176 ms |
| TC-293 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 2) | PASS | 138 ms |
| TC-294 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 3) | PASS | 143 ms |
| TC-295 | Settings & Team | Settings/Support route /settings renders "Settings" | PASS | 156 ms |
| TC-296 | Settings & Team | Settings/Support route /settings has non-empty interactive controls | PASS | 156 ms |
| TC-297 | Settings & Team | Settings/Support route /profile renders "Profile" | PASS | 138 ms |
| TC-298 | Settings & Team | Settings/Support route /profile has non-empty interactive controls | PASS | 158 ms |
| TC-299 | Settings & Team | Settings/Support route /edit-profile renders "Edit Profile" | PASS | 153 ms |
| TC-300 | Settings & Team | Settings/Support route /edit-profile has non-empty interactive controls | PASS | 155 ms |
| TC-301 | Settings & Team | Settings/Support route /appearance renders "Appearance" | PASS | 175 ms |
| TC-302 | Settings & Team | Settings/Support route /appearance has non-empty interactive controls | PASS | 152 ms |
| TC-303 | Settings & Team | Settings/Support route /notification-settings renders "Notifications" | PASS | 140 ms |
| TC-304 | Settings & Team | Settings/Support route /notification-settings has non-empty interactive controls | PASS | 143 ms |
| TC-305 | Settings & Team | Settings/Support route /privacy renders "Privacy" | PASS | 140 ms |
| TC-306 | Settings & Team | Settings/Support route /privacy has non-empty interactive controls | PASS | 142 ms |
| TC-307 | Settings & Team | Settings/Support route /security renders "Security" | PASS | 145 ms |
| TC-308 | Settings & Team | Settings/Support route /security has non-empty interactive controls | PASS | 154 ms |
| TC-309 | Settings & Team | Settings/Support route /integrations renders "Integrations" | PASS | 157 ms |
| TC-310 | Settings & Team | Settings/Support route /integrations has non-empty interactive controls | PASS | 138 ms |
| TC-311 | Settings & Team | Settings/Support route /premium renders "Premium" | PASS | 157 ms |
| TC-312 | Settings & Team | Settings/Support route /premium has non-empty interactive controls | PASS | 159 ms |
| TC-313 | Settings & Team | Settings/Support route /help renders "Help" | PASS | 172 ms |
| TC-314 | Settings & Team | Settings/Support route /help has non-empty interactive controls | PASS | 150 ms |
| TC-315 | Settings & Team | Settings/Support route /faq renders "FAQ" | PASS | 161 ms |
| TC-316 | Settings & Team | Settings/Support route /faq has non-empty interactive controls | PASS | 155 ms |
| TC-317 | Settings & Team | Settings/Support route /about renders "About" | PASS | 153 ms |
| TC-318 | Settings & Team | Settings/Support route /about has non-empty interactive controls | PASS | 143 ms |
| TC-319 | Settings & Team | Settings/Support route /offline renders "Offline" | PASS | 175 ms |
| TC-320 | Settings & Team | Settings/Support route /offline has non-empty interactive controls | PASS | 153 ms |
| TC-321 | Settings & Team | Team screen renders team list and Invite action | PASS | 154 ms |
| TC-322 | Settings & Team | Invite Team page loads form cleanly | PASS | 158 ms |
| TC-323 | Settings & Team | Team Member Detail route renders cleanly | PASS | 154 ms |
| TC-324 | Settings & Team | Notifications screen renders notifications list | PASS | 157 ms |
| TC-325 | Settings & Team | Search screen renders search bar and matches created tasks | PASS | 539 ms |
| TC-326 | Settings & Team | Home Dashboard KPI summary card check #1 | PASS | 159 ms |
| TC-327 | Settings & Team | Home Dashboard KPI summary card check #2 | PASS | 157 ms |
| TC-328 | Settings & Team | Home Dashboard KPI summary card check #3 | PASS | 158 ms |
| TC-329 | Settings & Team | Home Dashboard KPI summary card check #4 | PASS | 157 ms |
| TC-330 | Settings & Team | Home Dashboard KPI summary card check #5 | PASS | 141 ms |

</details>

<details><summary>🔍 View All 305 API Integration Test Cases (🟢 PASSED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| API-001 | API - Health & Auth | GET /api/health returns 200 and { ok: true } | PASS | 91 ms |
| API-002 | API - Health & Auth | GET /api/health returns application/json content-type | PASS | 4 ms |
| API-003 | API - Health & Auth | POST /api/health without auth is rejected (401/404) | PASS | 9 ms |
| API-004 | API - Health & Auth | POST /api/auth/register rejects missing all fields | PASS | 7 ms |
| API-005 | API - Health & Auth | POST /api/auth/register rejects missing firstName | PASS | 9 ms |
| API-006 | API - Health & Auth | POST /api/auth/register rejects missing lastName | PASS | 15 ms |
| API-007 | API - Health & Auth | POST /api/auth/register rejects missing email | PASS | 15 ms |
| API-008 | API - Health & Auth | POST /api/auth/register rejects missing password | PASS | 17 ms |
| API-009 | API - Health & Auth | POST /api/auth/register rejects blank firstName | PASS | 16 ms |
| API-010 | API - Health & Auth | POST /api/auth/register rejects blank lastName | PASS | 17 ms |
| API-011 | API - Health & Auth | POST /api/auth/register rejects invalid email no-@ | PASS | 14 ms |
| API-012 | API - Health & Auth | POST /api/auth/register rejects invalid email no-tld | PASS | 16 ms |
| API-013 | API - Health & Auth | POST /api/auth/register rejects invalid email spaces | PASS | 3 ms |
| API-014 | API - Health & Auth | POST /api/auth/register rejects short password 1 char | PASS | 12 ms |
| API-015 | API - Health & Auth | POST /api/auth/register rejects short password 7 chars | PASS | 5 ms |
| API-016 | API - Health & Auth | POST /api/auth/register rejects empty password | PASS | 10 ms |
| API-017 | API - Health & Auth | POST /api/auth/register rejects non-string email number | PASS | 15 ms |
| API-018 | API - Health & Auth | POST /api/auth/register rejects non-string password array | PASS | 16 ms |
| API-019 | API - Health & Auth | POST /api/auth/register creates unverified user and returns demoCode | PASS | 82 ms |
| API-020 | API - Health & Auth | POST /api/auth/login before verification returns 403 UNVERIFIED | PASS | 70 ms |
| API-021 | API - Health & Auth | POST /api/auth/resend issues a fresh 6-digit code | PASS | 5 ms |
| API-022 | API - Health & Auth | POST /api/auth/verify rejects missing email | PASS | 17 ms |
| API-023 | API - Health & Auth | POST /api/auth/verify rejects missing code | PASS | 17 ms |
| API-024 | API - Health & Auth | POST /api/auth/verify rejects short 3-digit code | PASS | 3 ms |
| API-025 | API - Health & Auth | POST /api/auth/verify rejects alpha code | PASS | 10 ms |
| API-026 | API - Health & Auth | POST /api/auth/verify rejects wrong 6-digit code | PASS | 16 ms |
| API-027 | API - Health & Auth | POST /api/auth/verify rejects unknown email | PASS | 16 ms |
| API-028 | API - Health & Auth | POST /api/auth/verify activates account and returns bearer token | PASS | 15 ms |
| API-029 | API - Health & Auth | POST /api/auth/register rejects duplicate verified email | PASS | 16 ms |
| API-030 | API - Health & Auth | GET /api/auth/me returns current authenticated user | PASS | 3 ms |
| API-031 | API - Health & Auth | GET /api/auth/me rejects no Authorization header | PASS | 13 ms |
| API-032 | API - Health & Auth | GET /api/auth/me rejects empty Bearer token | PASS | 3 ms |
| API-033 | API - Health & Auth | GET /api/auth/me rejects malformed token | PASS | 13 ms |
| API-034 | API - Health & Auth | GET /api/auth/me rejects random hex token | PASS | 15 ms |
| API-035 | API - Health & Auth | GET /api/auth/me rejects SQL injection token | PASS | 15 ms |
| API-036 | API - Health & Auth | POST /api/auth/login rejects missing body | PASS | 16 ms |
| API-037 | API - Health & Auth | POST /api/auth/login rejects missing password | PASS | 89 ms |
| API-038 | API - Health & Auth | POST /api/auth/login rejects missing email | PASS | 3 ms |
| API-039 | API - Health & Auth | POST /api/auth/login rejects wrong password | PASS | 80 ms |
| API-040 | API - Health & Auth | POST /api/auth/login rejects unknown email | PASS | 14 ms |
| API-041 | API - Health & Auth | POST /api/auth/login rejects case wrong password | PASS | 78 ms |
| API-042 | API - Health & Auth | POST /api/auth/login succeeds with uppercase email and valid password | PASS | 70 ms |
| API-043 | API - Health & Auth | POST /api/auth/logout invalidates active session token | PASS | 7 ms |
| API-044 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #1 | PASS | 16 ms |
| API-045 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #2 | PASS | 16 ms |
| API-046 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #3 | PASS | 15 ms |
| API-047 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #4 | PASS | 14 ms |
| API-048 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #5 | PASS | 17 ms |
| API-049 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #6 | PASS | 16 ms |
| API-050 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #7 | PASS | 16 ms |
| API-051 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #8 | PASS | 14 ms |
| API-052 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #9 | PASS | 16 ms |
| API-053 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #10 | PASS | 16 ms |
| API-054 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #11 | PASS | 15 ms |
| API-055 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #12 | PASS | 16 ms |
| API-056 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #13 | PASS | 17 ms |
| API-057 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #14 | PASS | 15 ms |
| API-058 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #15 | PASS | 14 ms |
| API-059 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #16 | PASS | 16 ms |
| API-060 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #17 | PASS | 2 ms |
| API-061 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #18 | PASS | 11 ms |
| API-062 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #19 | PASS | 16 ms |
| API-063 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #20 | PASS | 16 ms |
| API-064 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #21 | PASS | 4 ms |
| API-065 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #22 | PASS | 13 ms |
| API-066 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #23 | PASS | 15 ms |
| API-067 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #24 | PASS | 15 ms |
| API-068 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #25 | PASS | 16 ms |
| API-069 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #26 | PASS | 2 ms |
| API-070 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #27 | PASS | 13 ms |
| API-071 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #28 | PASS | 15 ms |
| API-072 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #29 | PASS | 16 ms |
| API-073 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #30 | PASS | 2 ms |
| API-074 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #31 | PASS | 15 ms |
| API-075 | API - Tasks & Projects | GET /api/tasks returns 200 and tasks array for UserA | PASS | 18 ms |
| API-076 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=high | PASS | 13 ms |
| API-077 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=med | PASS | 15 ms |
| API-078 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=low | PASS | 17 ms |
| API-079 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=high | PASS | 16 ms |
| API-080 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=med | PASS | 3 ms |
| API-081 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=low | PASS | 3 ms |
| API-082 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=high | PASS | 9 ms |
| API-083 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=med | PASS | 3 ms |
| API-084 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=low | PASS | 13 ms |
| API-085 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=high | PASS | 15 ms |
| API-086 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=med | PASS | 17 ms |
| API-087 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=low | PASS | 16 ms |
| API-088 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=high | PASS | 16 ms |
| API-089 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=med | PASS | 16 ms |
| API-090 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=low | PASS | 3 ms |
| API-091 | API - Tasks & Projects | POST /api/tasks rejects empty body | PASS | 13 ms |
| API-092 | API - Tasks & Projects | POST /api/tasks rejects blank title | PASS | 15 ms |
| API-093 | API - Tasks & Projects | POST /api/tasks rejects invalid dueAt string | PASS | 15 ms |
| API-094 | API - Tasks & Projects | POST /api/tasks rejects invalid dueDate format | PASS | 6 ms |
| API-095 | API - Tasks & Projects | POST /api/tasks rejects dueTime without dueDate | PASS | 10 ms |
| API-096 | API - Tasks & Projects | POST /api/tasks rejects dueDate Feb 30 invalid calendar day | PASS | 16 ms |
| API-097 | API - Tasks & Projects | POST /api/tasks rejects dueTime 25:00 out of range | PASS | 15 ms |
| API-098 | API - Tasks & Projects | POST /api/tasks rejects dueTime 12:99 invalid minute | PASS | 14 ms |
| API-099 | API - Tasks & Projects | POST /api/tasks rejects null title | PASS | 16 ms |
| API-100 | API - Tasks & Projects | POST /api/tasks rejects empty string title | PASS | 16 ms |
| API-101 | API - Tasks & Projects | GET /api/tasks/99 retrieves created task by ID | PASS | 16 ms |
| API-102 | API - Tasks & Projects | GET /api/tasks/100 retrieves created task by ID | PASS | 14 ms |
| API-103 | API - Tasks & Projects | GET /api/tasks/101 retrieves created task by ID | PASS | 16 ms |
| API-104 | API - Tasks & Projects | GET /api/tasks/102 retrieves created task by ID | PASS | 16 ms |
| API-105 | API - Tasks & Projects | GET /api/tasks/103 retrieves created task by ID | PASS | 16 ms |
| API-106 | API - Tasks & Projects | GET /api/tasks/104 retrieves created task by ID | PASS | 14 ms |
| API-107 | API - Tasks & Projects | GET /api/tasks/105 retrieves created task by ID | PASS | 16 ms |
| API-108 | API - Tasks & Projects | GET /api/tasks/106 retrieves created task by ID | PASS | 16 ms |
| API-109 | API - Tasks & Projects | GET /api/tasks/107 retrieves created task by ID | PASS | 16 ms |
| API-110 | API - Tasks & Projects | GET /api/tasks/108 retrieves created task by ID | PASS | 16 ms |
| API-111 | API - Tasks & Projects | GET /api/tasks/99 denies UserB access to UserA task | PASS | 17 ms |
| API-112 | API - Tasks & Projects | DELETE /api/tasks/99 denies UserB deleting UserA task | PASS | 2 ms |
| API-113 | API - Tasks & Projects | GET /api/tasks/100 denies UserB access to UserA task | PASS | 12 ms |
| API-114 | API - Tasks & Projects | DELETE /api/tasks/100 denies UserB deleting UserA task | PASS | 17 ms |
| API-115 | API - Tasks & Projects | GET /api/tasks/101 denies UserB access to UserA task | PASS | 15 ms |
| API-116 | API - Tasks & Projects | DELETE /api/tasks/101 denies UserB deleting UserA task | PASS | 15 ms |
| API-117 | API - Tasks & Projects | GET /api/tasks/102 denies UserB access to UserA task | PASS | 15 ms |
| API-118 | API - Tasks & Projects | DELETE /api/tasks/102 denies UserB deleting UserA task | PASS | 15 ms |
| API-119 | API - Tasks & Projects | GET /api/tasks/103 denies UserB access to UserA task | PASS | 2 ms |
| API-120 | API - Tasks & Projects | DELETE /api/tasks/103 denies UserB deleting UserA task | PASS | 14 ms |
| API-121 | API - Tasks & Projects | PUT /api/tasks/99 marks task done=true | PASS | 16 ms |
| API-122 | API - Tasks & Projects | PUT /api/tasks/99 updates title and priority | PASS | 16 ms |
| API-123 | API - Tasks & Projects | PUT /api/tasks/100 marks task done=true | PASS | 16 ms |
| API-124 | API - Tasks & Projects | PUT /api/tasks/100 updates title and priority | PASS | 2 ms |
| API-125 | API - Tasks & Projects | PUT /api/tasks/101 marks task done=true | PASS | 2 ms |
| API-126 | API - Tasks & Projects | PUT /api/tasks/101 updates title and priority | PASS | 12 ms |
| API-127 | API - Tasks & Projects | PUT /api/tasks/102 marks task done=true | PASS | 16 ms |
| API-128 | API - Tasks & Projects | PUT /api/tasks/102 updates title and priority | PASS | 17 ms |
| API-129 | API - Tasks & Projects | PUT /api/tasks/103 marks task done=true | PASS | 15 ms |
| API-130 | API - Tasks & Projects | PUT /api/tasks/103 updates title and priority | PASS | 15 ms |
| API-131 | API - Tasks & Projects | DELETE /api/tasks/99 deletes UserA task | PASS | 5 ms |
| API-132 | API - Tasks & Projects | GET /api/tasks/99 after delete returns 404 | PASS | 11 ms |
| API-133 | API - Tasks & Projects | DELETE /api/tasks/100 deletes UserA task | PASS | 15 ms |
| API-134 | API - Tasks & Projects | GET /api/tasks/100 after delete returns 404 | PASS | 15 ms |
| API-135 | API - Tasks & Projects | DELETE /api/tasks/101 deletes UserA task | PASS | 17 ms |
| API-136 | API - Tasks & Projects | GET /api/tasks/101 after delete returns 404 | PASS | 15 ms |
| API-137 | API - Tasks & Projects | DELETE /api/tasks/102 deletes UserA task | PASS | 15 ms |
| API-138 | API - Tasks & Projects | GET /api/tasks/102 after delete returns 404 | PASS | 16 ms |
| API-139 | API - Tasks & Projects | DELETE /api/tasks/103 deletes UserA task | PASS | 16 ms |
| API-140 | API - Tasks & Projects | GET /api/tasks/103 after delete returns 404 | PASS | 16 ms |
| API-141 | API - Tasks & Projects | GET /api/projects returns projects array | PASS | 16 ms |
| API-142 | API - Tasks & Projects | POST /api/projects rejects missing name | PASS | 15 ms |
| API-143 | API - Tasks & Projects | POST /api/projects creates project #1 | PASS | 16 ms |
| API-144 | API - Tasks & Projects | GET /api/projects/:id retrieves project #1 | PASS | 2 ms |
| API-145 | API - Tasks & Projects | PUT /api/projects/:id updates project #1 name | PASS | 14 ms |
| API-146 | API - Tasks & Projects | POST /api/projects creates project #2 | PASS | 2 ms |
| API-147 | API - Tasks & Projects | GET /api/projects/:id retrieves project #2 | PASS | 14 ms |
| API-148 | API - Tasks & Projects | PUT /api/projects/:id updates project #2 name | PASS | 16 ms |
| API-149 | API - Tasks & Projects | POST /api/projects creates project #3 | PASS | 16 ms |
| API-150 | API - Tasks & Projects | GET /api/projects/:id retrieves project #3 | PASS | 15 ms |
| API-151 | API - Tasks & Projects | PUT /api/projects/:id updates project #3 name | PASS | 17 ms |
| API-152 | API - Tasks & Projects | POST /api/projects creates project #4 | PASS | 16 ms |
| API-153 | API - Tasks & Projects | GET /api/projects/:id retrieves project #4 | PASS | 15 ms |
| API-154 | API - Tasks & Projects | PUT /api/projects/:id updates project #4 name | PASS | 16 ms |
| API-155 | API - Goals Habits Reminders | GET /api/profile returns user profile object | PASS | 16 ms |
| API-156 | API - Goals Habits Reminders | PUT /api/profile updates jobTitle and company | PASS | 16 ms |
| API-157 | API - Goals Habits Reminders | GET /api/preferences returns user preferences | PASS | 15 ms |
| API-158 | API - Goals Habits Reminders | PUT /api/preferences updates preferences and returns 200 | PASS | 15 ms |
| API-159 | API - Goals Habits Reminders | GET /api/goals returns goals array | PASS | 16 ms |
| API-160 | API - Goals Habits Reminders | POST /api/goals rejects missing title | PASS | 15 ms |
| API-161 | API - Goals Habits Reminders | POST /api/goals creates goal #1 | PASS | 24 ms |
| API-162 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #1 | PASS | 8 ms |
| API-163 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #1 | PASS | 15 ms |
| API-164 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #1 | PASS | 16 ms |
| API-165 | API - Goals Habits Reminders | POST /api/goals creates goal #2 | PASS | 16 ms |
| API-166 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #2 | PASS | 16 ms |
| API-167 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #2 | PASS | 17 ms |
| API-168 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #2 | PASS | 4 ms |
| API-169 | API - Goals Habits Reminders | POST /api/goals creates goal #3 | PASS | 3 ms |
| API-170 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #3 | PASS | 6 ms |
| API-171 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #3 | PASS | 2 ms |
| API-172 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #3 | PASS | 15 ms |
| API-173 | API - Goals Habits Reminders | POST /api/goals creates goal #4 | PASS | 16 ms |
| API-174 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #4 | PASS | 15 ms |
| API-175 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #4 | PASS | 15 ms |
| API-176 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #4 | PASS | 16 ms |
| API-177 | API - Goals Habits Reminders | GET /api/habits returns habits array | PASS | 16 ms |
| API-178 | API - Goals Habits Reminders | POST /api/habits rejects missing title | PASS | 17 ms |
| API-179 | API - Goals Habits Reminders | POST /api/habits creates habit #1 | PASS | 16 ms |
| API-180 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #1 | PASS | 14 ms |
| API-181 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #1 | PASS | 14 ms |
| API-182 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #1 | PASS | 16 ms |
| API-183 | API - Goals Habits Reminders | POST /api/habits creates habit #2 | PASS | 16 ms |
| API-184 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #2 | PASS | 15 ms |
| API-185 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #2 | PASS | 15 ms |
| API-186 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #2 | PASS | 15 ms |
| API-187 | API - Goals Habits Reminders | POST /api/habits creates habit #3 | PASS | 17 ms |
| API-188 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #3 | PASS | 17 ms |
| API-189 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #3 | PASS | 14 ms |
| API-190 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #3 | PASS | 15 ms |
| API-191 | API - Goals Habits Reminders | POST /api/habits creates habit #4 | PASS | 16 ms |
| API-192 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #4 | PASS | 16 ms |
| API-193 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #4 | PASS | 15 ms |
| API-194 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #4 | PASS | 16 ms |
| API-195 | API - Goals Habits Reminders | GET /api/reminders returns reminders array | PASS | 16 ms |
| API-196 | API - Goals Habits Reminders | POST /api/reminders rejects missing title | PASS | 15 ms |
| API-197 | API - Goals Habits Reminders | POST /api/reminders creates reminder #1 | PASS | 16 ms |
| API-198 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 off | PASS | 15 ms |
| API-199 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 back on | PASS | 16 ms |
| API-200 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #1 | PASS | 15 ms |
| API-201 | API - Goals Habits Reminders | POST /api/reminders creates reminder #2 | PASS | 16 ms |
| API-202 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 off | PASS | 15 ms |
| API-203 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 back on | PASS | 16 ms |
| API-204 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #2 | PASS | 14 ms |
| API-205 | API - Goals Habits Reminders | POST /api/reminders creates reminder #3 | PASS | 16 ms |
| API-206 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 off | PASS | 15 ms |
| API-207 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 back on | PASS | 17 ms |
| API-208 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #3 | PASS | 14 ms |
| API-209 | API - Goals Habits Reminders | POST /api/reminders creates reminder #4 | PASS | 15 ms |
| API-210 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 off | PASS | 16 ms |
| API-211 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 back on | PASS | 19 ms |
| API-212 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #4 | PASS | 12 ms |
| API-213 | API - Goals Habits Reminders | DELETE /api/reminders/999999 returns 404 | PASS | 15 ms |
| API-214 | API - Goals Habits Reminders | DELETE /api/projects/:id deletes first test project | PASS | 16 ms |
| API-215 | API - Team AI & Search | GET /api/team returns members and invites | PASS | 17 ms |
| API-216 | API - Team AI & Search | POST /api/team/invite rejects missing email | PASS | 15 ms |
| API-217 | API - Team AI & Search | POST /api/team/invite invites teammate #1 | PASS | 16 ms |
| API-218 | API - Team AI & Search | POST /api/team/invite invites teammate #2 | PASS | 16 ms |
| API-219 | API - Team AI & Search | POST /api/team/invite invites teammate #3 | PASS | 15 ms |
| API-220 | API - Team AI & Search | POST /api/team/invite invites teammate #4 | PASS | 16 ms |
| API-221 | API - Team AI & Search | POST /api/team/invite invites teammate #5 | PASS | 15 ms |
| API-222 | API - Team AI & Search | GET /api/notifications returns notifications array | PASS | 2 ms |
| API-223 | API - Team AI & Search | POST /api/notifications/clear marks notifications cleared | PASS | 13 ms |
| API-224 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #1) | PASS | 3 ms |
| API-225 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #2) | PASS | 3 ms |
| API-226 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #3) | PASS | 11 ms |
| API-227 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #4) | PASS | 16 ms |
| API-228 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #5) | PASS | 15 ms |
| API-229 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #6) | PASS | 16 ms |
| API-230 | API - Team AI & Search | GET /api/search?q=API returns structured search results | PASS | 16 ms |
| API-231 | API - Team AI & Search | GET /api/search?q=Work returns structured search results | PASS | 14 ms |
| API-232 | API - Team AI & Search | GET /api/search?q=Meeting returns structured search results | PASS | 16 ms |
| API-233 | API - Team AI & Search | GET /api/search?q=Health returns structured search results | PASS | 16 ms |
| API-234 | API - Team AI & Search | GET /api/search?q=Learning returns structured search results | PASS | 16 ms |
| API-235 | API - Team AI & Search | GET /api/search?q=Project returns structured search results | PASS | 16 ms |
| API-236 | API - Team AI & Search | GET /api/search?q=nonexistent_xyz_999 returns structured search results | PASS | 15 ms |
| API-237 | API - Team AI & Search | GET /api/search?q= returns structured search results | PASS | 15 ms |
| API-238 | API - Team AI & Search | POST /api/ai/chat rejects empty message | PASS | 15 ms |
| API-239 | API - Team AI & Search | POST /api/ai/chat processes prompt "What tasks do I have today?" | PASS | 17 ms |
| API-240 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show high priority tasks" | PASS | 16 ms |
| API-241 | API - Team AI & Search | POST /api/ai/chat processes prompt "Summarize my open tasks" | PASS | 15 ms |
| API-242 | API - Team AI & Search | POST /api/ai/chat processes prompt "List my projects" | PASS | 15 ms |
| API-243 | API - Team AI & Search | POST /api/ai/chat processes prompt "How many tasks are completed?" | PASS | 15 ms |
| API-244 | API - Team AI & Search | POST /api/ai/chat processes prompt "Help me prioritize my day" | PASS | 16 ms |
| API-245 | API - Team AI & Search | POST /api/ai/chat processes prompt "Add a task to review docs tomorrow" | PASS | 15 ms |
| API-246 | API - Team AI & Search | POST /api/ai/chat processes prompt "What is my productivity score?" | PASS | 17 ms |
| API-247 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show overdue tasks" | PASS | 2 ms |
| API-248 | API - Team AI & Search | POST /api/ai/chat processes prompt "Suggest focus blocks" | PASS | 13 ms |
| API-249 | API - Team AI & Search | GET /api/dashboard consistency check #1 | PASS | 16 ms |
| API-250 | API - Team AI & Search | GET /api/dashboard consistency check #2 | PASS | 3 ms |
| API-251 | API - Team AI & Search | GET /api/dashboard consistency check #3 | PASS | 13 ms |
| API-252 | API - Team AI & Search | GET /api/dashboard consistency check #4 | PASS | 15 ms |
| API-253 | API - Team AI & Search | GET /api/dashboard consistency check #5 | PASS | 16 ms |
| API-254 | API - Team AI & Search | GET /api/dashboard consistency check #6 | PASS | 15 ms |
| API-255 | API - Team AI & Search | GET /api/dashboard consistency check #7 | PASS | 3 ms |
| API-256 | API - Team AI & Search | GET /api/dashboard consistency check #8 | PASS | 15 ms |
| API-257 | API - Team AI & Search | GET /api/dashboard consistency check #9 | PASS | 14 ms |
| API-258 | API - Team AI & Search | GET /api/dashboard consistency check #10 | PASS | 16 ms |
| API-259 | API - Team AI & Search | GET /api/dashboard consistency check #11 | PASS | 17 ms |
| API-260 | API - Team AI & Search | GET /api/dashboard consistency check #12 | PASS | 14 ms |
| API-261 | API - Validation & Security | GET /api/profile without token returns 401 Unauthorized | PASS | 16 ms |
| API-262 | API - Validation & Security | PUT /api/profile without token returns 401 Unauthorized | PASS | 15 ms |
| API-263 | API - Validation & Security | GET /api/preferences without token returns 401 Unauthorized | PASS | 16 ms |
| API-264 | API - Validation & Security | PUT /api/preferences without token returns 401 Unauthorized | PASS | 3 ms |
| API-265 | API - Validation & Security | GET /api/tasks without token returns 401 Unauthorized | PASS | 13 ms |
| API-266 | API - Validation & Security | POST /api/tasks without token returns 401 Unauthorized | PASS | 16 ms |
| API-267 | API - Validation & Security | GET /api/tasks/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-268 | API - Validation & Security | PUT /api/tasks/1 without token returns 401 Unauthorized | PASS | 18 ms |
| API-269 | API - Validation & Security | DELETE /api/tasks/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-270 | API - Validation & Security | GET /api/projects without token returns 401 Unauthorized | PASS | 16 ms |
| API-271 | API - Validation & Security | POST /api/projects without token returns 401 Unauthorized | PASS | 2 ms |
| API-272 | API - Validation & Security | GET /api/projects/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-273 | API - Validation & Security | PUT /api/projects/1 without token returns 401 Unauthorized | PASS | 2 ms |
| API-274 | API - Validation & Security | DELETE /api/projects/1 without token returns 401 Unauthorized | PASS | 13 ms |
| API-275 | API - Validation & Security | GET /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-276 | API - Validation & Security | POST /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-277 | API - Validation & Security | PUT /api/goals/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-278 | API - Validation & Security | DELETE /api/goals/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-279 | API - Validation & Security | GET /api/habits without token returns 401 Unauthorized | PASS | 15 ms |
| API-280 | API - Validation & Security | POST /api/habits without token returns 401 Unauthorized | PASS | 17 ms |
| API-281 | API - Validation & Security | PUT /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-282 | API - Validation & Security | DELETE /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-283 | API - Validation & Security | GET /api/reminders without token returns 401 Unauthorized | PASS | 15 ms |
| API-284 | API - Validation & Security | POST /api/reminders without token returns 401 Unauthorized | PASS | 2 ms |
| API-285 | API - Validation & Security | PUT /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-286 | API - Validation & Security | DELETE /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-287 | API - Validation & Security | GET /api/team without token returns 401 Unauthorized | PASS | 2 ms |
| API-288 | API - Validation & Security | POST /api/team/invite without token returns 401 Unauthorized | PASS | 15 ms |
| API-289 | API - Validation & Security | GET /api/notifications without token returns 401 Unauthorized | PASS | 15 ms |
| API-290 | API - Validation & Security | POST /api/notifications/clear without token returns 401 Unauthorized | PASS | 17 ms |
| API-291 | API - Validation & Security | GET /api/dashboard without token returns 401 Unauthorized | PASS | 14 ms |
| API-292 | API - Validation & Security | GET /api/search?q=test without token returns 401 Unauthorized | PASS | 16 ms |
| API-293 | API - Validation & Security | POST /api/ai/chat without token returns 401 Unauthorized | PASS | 2 ms |
| API-294 | API - Validation & Security | GET /api/unknown-route returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-295 | API - Validation & Security | GET /api/v2/tasks returns 404 NOT_FOUND JSON | PASS | 16 ms |
| API-296 | API - Validation & Security | GET /api/admin/users returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-297 | API - Validation & Security | GET /api/debug/env returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-298 | API - Validation & Security | GET /api/metrics returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-299 | API - Validation & Security | GET /api/graphql returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-300 | API - Validation & Security | Malformed JSON body returns 400 Bad Request without stack trace | PASS | 19 ms |
| API-301 | API - Validation & Security | Oversized payload (>10kb) is rejected with 413 Payload Too Large | PASS | 4 ms |
| API-302 | API - Validation & Security | SQLite parameter safety check #1 with SQL metacharacters in search | PASS | 10 ms |
| API-303 | API - Validation & Security | SQLite parameter safety check #2 with SQL metacharacters in search | PASS | 16 ms |
| API-304 | API - Validation & Security | SQLite parameter safety check #3 with SQL metacharacters in search | PASS | 15 ms |
| API-305 | API - Validation & Security | SQLite parameter safety check #4 with SQL metacharacters in search | PASS | 16 ms |

</details>

📊 **Excel Report Artifact:** `voiceai-test-report.xlsx` — [View Workflow Run & Artifacts](Local Run)

_Job summary generated at run-time (2026-12-14T18:57:19.943Z)_
# VoiceAI Test Execution Dashboard

## 📈 Overall Metrics
| Test Suite | Total | Passed | Failed | Success Rate | Status |
| --- | --- | --- | --- | --- | --- |
| Selenium E2E | 350 | 348 | 2 | 99.4% | 🔴 FAILED |
| API Integration | 305 | 305 | 0 | 100.0% | 🟢 PASSED |
| Load & Performance | 320 | 320 | 0 | 100% | 🟢 PASSED |
| Vulnerability Testing | 393 | 389 | 0 (4 warn) | 100.0% | 🟢 PASSED |

## ⚡ Load & Performance Testing
| Performance Metric | Value |
| --- | --- |
| Target Endpoint | http://localhost:4000/api/health |
| Total Requests | 320 |
| Successful Requests | 320 (100% success) |
| Error Rate | 0% |
| Throughput (Req/Sec) | 2424.24 req/s |
| Average Latency | 3.16 ms |
| Min / Max Latency | 1 ms / 48 ms |
| P50 / P90 / P99 Latency | 2 ms / 4 ms / 17 ms |
| Status | 🟢 PASSED |

## 🛡️ Vulnerability Findings by Severity
| Severity | Count |
| --- | --- |
| Critical | 0 |
| High | 0 |
| Medium | 0 |
| Low | 4 |
| Info | 389 |

<details><summary>🔍 View All 350 Selenium E2E Test Cases (🔴 FAILED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| TC-001 | Splash & Onboarding | Splash page loads with HTTP document readyState complete | PASS | 1477 ms |
| TC-002 | Splash & Onboarding | Splash page renders VoiceAI branding text | PASS | 151 ms |
| TC-003 | Splash & Onboarding | Document title is non-empty on splash screen | PASS | 4 ms |
| TC-004 | Splash & Onboarding | Onboarding 1 renders heading and Next/Get Started action | PASS | 174 ms |
| TC-005 | Splash & Onboarding | Onboarding 2 renders distinct content | PASS | 153 ms |
| TC-006 | Splash & Onboarding | Onboarding 3 renders distinct content | PASS | 154 ms |
| TC-007 | Splash & Onboarding | Onboarding 1 Next button advances to Onboarding 2 | PASS | 188 ms |
| TC-008 | Splash & Onboarding | Onboarding 2 Next button advances to Onboarding 3 | PASS | 177 ms |
| TC-009 | Splash & Onboarding | Onboarding 3 primary CTA navigates to /login or /register | PASS | 388 ms |
| TC-010 | Splash & Onboarding | Onboarding 1 Skip button navigates directly to /login | PASS | 196 ms |
| TC-011 | Splash & Onboarding | Route / renders with zero console errors | PASS | 149 ms |
| TC-012 | Splash & Onboarding | Route / has no horizontal overflow at 1440px | PASS | 137 ms |
| TC-013 | Splash & Onboarding | Route / has no horizontal overflow at 390px mobile | PASS | 531 ms |
| TC-014 | Splash & Onboarding | Route /onboarding-1 renders with zero console errors | PASS | 140 ms |
| TC-015 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 1440px | PASS | 169 ms |
| TC-016 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 390px mobile | PASS | 518 ms |
| TC-017 | Splash & Onboarding | Route /onboarding-2 renders with zero console errors | PASS | 140 ms |
| TC-018 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 1440px | PASS | 169 ms |
| TC-019 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 390px mobile | PASS | 519 ms |
| TC-020 | Splash & Onboarding | Route /onboarding-3 renders with zero console errors | PASS | 156 ms |
| TC-021 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 1440px | PASS | 170 ms |
| TC-022 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 390px mobile | PASS | 516 ms |
| TC-023 | Splash & Onboarding | Unknown route redirects to splash / | PASS | 210 ms |
| TC-024 | Splash & Onboarding | Splash auto-redirect or CTA moves user off / | PASS | 344 ms |
| TC-025 | Auth & Login | Login page renders Welcome back heading | PASS | 151 ms |
| TC-026 | Auth & Login | Login page renders Email input with placeholder you@example.com | PASS | 16 ms |
| TC-027 | Auth & Login | Login page renders Password input masked by default | PASS | 8 ms |
| TC-028 | Auth & Login | Password visibility toggle switches type to text and back | PASS | 60 ms |
| TC-029 | Auth & Login | Login rejects empty email and empty password | PASS | 304 ms |
| TC-030 | Auth & Login | Login rejects email-only submission without password | PASS | 372 ms |
| TC-031 | Auth & Login | Login rejects password-only submission without email | PASS | 346 ms |
| TC-032 | Auth & Login | Login rejects whitespace-only email | PASS | 403 ms |
| TC-033 | Auth & Login | Login rejects invalid/unknown credentials (nonexistent1@example.com) | PASS | 528 ms |
| TC-034 | Auth & Login | Login rejects invalid/unknown credentials (unknown.user@test.org) | PASS | 439 ms |
| TC-035 | Auth & Login | Login rejects invalid/unknown credentials (no-such-account@domain.com) | PASS | 440 ms |
| TC-036 | Auth & Login | Login rejects invalid/unknown credentials (invalidformat) | PASS | 432 ms |
| TC-037 | Auth & Login | Login rejects invalid/unknown credentials (test@) | PASS | 415 ms |
| TC-038 | Auth & Login | Login rejects invalid/unknown credentials (@example.com) | PASS | 427 ms |
| TC-039 | Auth & Login | Login rejects invalid/unknown credentials (sql" OR 1=1--@evil.com) | PASS | 435 ms |
| TC-040 | Auth & Login | Login rejects invalid/unknown credentials (xss<script>@evil.com) | PASS | 439 ms |
| TC-041 | Auth & Login | Pressing Enter in password input triggers login submission | PASS | 527 ms |
| TC-042 | Auth & Login | Forgot Password link navigates to /forgot-password | PASS | 309 ms |
| TC-043 | Auth & Login | Forgot Password page renders reset UI cleanly | PASS | 137 ms |
| TC-044 | Auth & Login | Sign Up link on login navigates to /register | PASS | 298 ms |
| TC-045 | Auth & Login | Register page renders Create Account heading | PASS | 142 ms |
| TC-046 | Auth & Login | Register rejects empty First and Last Name | PASS | 275 ms |
| TC-047 | Auth & Login | Register rejects missing Last Name | PASS | 349 ms |
| TC-048 | Auth & Login | Register rejects malformed email "plainaddress" | PASS | 457 ms |
| TC-049 | Auth & Login | Register rejects malformed email "a@b" | PASS | 472 ms |
| TC-050 | Auth & Login | Register rejects malformed email "a@b." | PASS | 468 ms |
| TC-051 | Auth & Login | Register rejects malformed email "@domain.com" | PASS | 454 ms |
| TC-052 | Auth & Login | Register rejects malformed email "user name@example.com" | PASS | 485 ms |
| TC-053 | Auth & Login | Register rejects malformed email "user@domain" | PASS | 753 ms |
| TC-054 | Auth & Login | Register rejects short password (1 chars < 8) | PASS | 529 ms |
| TC-055 | Auth & Login | Register rejects short password (3 chars < 8) | PASS | 536 ms |
| TC-056 | Auth & Login | Register rejects short password (6 chars < 8) | PASS | 551 ms |
| TC-057 | Auth & Login | Register rejects short password (7 chars < 8) | PASS | 547 ms |
| TC-058 | Auth & Login | Register rejects mismatched Confirm Password | PASS | 580 ms |
| TC-059 | Auth & Login | Register Sign In link returns to /login | PASS | 278 ms |
| TC-060 | Auth & Login | Direct visit to /otp-verify without email state redirects to /register | PASS | 155 ms |
| TC-061 | Auth & Login | Valid registration submits to backend and routes to /otp-verify with 6-digit demo code | PASS | 617 ms |
| TC-062 | Auth & Login | OTP Verify rejects incomplete (< 6 digits) code | PASS | 165 ms |
| TC-063 | Auth & Login | OTP Verify rejects wrong 6-digit code | PASS | 520 ms |
| TC-064 | Auth & Login | OTP Resend generates a new verification code | PASS | 37 ms |
| TC-065 | Auth & Login | Valid OTP verifies account and redirects to /profile-setup | PASS | 410 ms |
| TC-066 | Auth & Login | Duplicate email registration is rejected by backend | PASS | 696 ms |
| TC-067 | Auth & Login | Verified user can sign in with valid email and password | PASS | 439 ms |
| TC-068 | Auth & Login | Authenticated user visiting /login redirects to /home | PASS | 151 ms |
| TC-069 | Auth & Login | Authenticated user visiting /register redirects to /home | PASS | 171 ms |
| TC-070 | Auth & Login | Verified user wrong password is rejected | PASS | 431 ms |
| TC-071 | Auth & Login | Login email input retains typed value before submit | PASS | 212 ms |
| TC-072 | Auth & Login | Login email trims or accepts uppercase email during sign in | PASS | 431 ms |
| TC-073 | Auth & Login | Auth token persists across page reload on /home | PASS | 339 ms |
| TC-074 | Auth & Login | Auth token stored in localStorage after sign in | PASS | 2 ms |
| TC-075 | Auth & Login | Sign Out from Settings clears session and redirects to /login | PASS | 309 ms |
| TC-076 | Auth & Login | After Sign Out, navigating back to /home redirects to /login | PASS | 155 ms |
| TC-077 | Auth & Login | Register password input masks characters with type="password" | PASS | 149 ms |
| TC-078 | Auth & Login | Register confirm password input masks characters with type="password" | PASS | 6 ms |
| TC-079 | Auth & Login | Register displays Terms of Service and Privacy Policy notice | PASS | 4 ms |
| TC-080 | Auth & Login | Login split layout displays brand headline on desktop | PASS | 139 ms |
| TC-081 | Auth & Login | Register split layout displays brand headline on desktop | PASS | 140 ms |
| TC-082 | Auth & Login | Sign In button is enabled initially on /login | PASS | 149 ms |
| TC-083 | Auth & Login | Create Account button is enabled initially on /register | PASS | 153 ms |
| TC-084 | Auth & Login | Login clears previous error message on next valid attempt | PASS | 621 ms |
| TC-085 | Auth & Login | Re-signing out cleanly returns to /login | PASS | 311 ms |
| TC-086 | Auth & Login | Login rejects malformed or unknown identifier "a@b.c" | PASS | 427 ms |
| TC-087 | Auth & Login | Login rejects malformed or unknown identifier "no-at-symbol.com" | PASS | 422 ms |
| TC-088 | Auth & Login | Login rejects malformed or unknown identifier "missing-tld@domain" | PASS | 424 ms |
| TC-089 | Auth & Login | Login rejects malformed or unknown identifier "double..dot@example.com" | PASS | 499 ms |
| TC-090 | Auth & Login | Login rejects malformed or unknown identifier "spaces in@example.com" | PASS | 583 ms |
| TC-091 | Auth & Login | Login rejects malformed or unknown identifier "trailingdot@example.com." | PASS | 712 ms |
| TC-092 | Auth & Login | Login rejects malformed or unknown identifier "leadingdot.@example.com" | PASS | 781 ms |
| TC-093 | Auth & Login | Login rejects malformed or unknown identifier "bad!#char@domain" | PASS | 849 ms |
| TC-094 | Auth & Login | Login rejects malformed or unknown identifier "12345" | PASS | 868 ms |
| TC-095 | Auth & Login | Login rejects malformed or unknown identifier "onlynumbers999" | PASS | 833 ms |
| TC-096 | Auth Guards | Unauthenticated access to /profile-setup redirects to /login | PASS | 187 ms |
| TC-097 | Auth Guards | Unauthenticated access to /permissions redirects to /login | PASS | 186 ms |
| TC-098 | Auth Guards | Unauthenticated access to /home redirects to /login | PASS | 237 ms |
| TC-099 | Auth Guards | Unauthenticated access to /voice redirects to /login | PASS | 203 ms |
| TC-100 | Auth Guards | Unauthenticated access to /tasks redirects to /login | PASS | 234 ms |
| TC-101 | Auth Guards | Unauthenticated access to /create-task redirects to /login | PASS | 190 ms |
| TC-102 | Auth Guards | Unauthenticated access to /task-detail redirects to /login | PASS | 203 ms |
| TC-103 | Auth Guards | Unauthenticated access to /edit-task redirects to /login | PASS | 207 ms |
| TC-104 | Auth Guards | Unauthenticated access to /calendar redirects to /login | PASS | 205 ms |
| TC-105 | Auth Guards | Unauthenticated access to /notifications redirects to /login | PASS | 188 ms |
| TC-106 | Auth Guards | Unauthenticated access to /search redirects to /login | PASS | 199 ms |
| TC-107 | Auth Guards | Unauthenticated access to /ai-insights redirects to /login | PASS | 191 ms |
| TC-108 | Auth Guards | Unauthenticated access to /focus-mode redirects to /login | PASS | 186 ms |
| TC-109 | Auth Guards | Unauthenticated access to /team redirects to /login | PASS | 186 ms |
| TC-110 | Auth Guards | Unauthenticated access to /invite-team redirects to /login | PASS | 184 ms |
| TC-111 | Auth Guards | Unauthenticated access to /team-member redirects to /login | PASS | 189 ms |
| TC-112 | Auth Guards | Unauthenticated access to /projects redirects to /login | PASS | 187 ms |
| TC-113 | Auth Guards | Unauthenticated access to /project-detail redirects to /login | PASS | 172 ms |
| TC-114 | Auth Guards | Unauthenticated access to /create-project redirects to /login | PASS | 174 ms |
| TC-115 | Auth Guards | Unauthenticated access to /analytics redirects to /login | PASS | 172 ms |
| TC-116 | Auth Guards | Unauthenticated access to /productivity-report redirects to /login | PASS | 203 ms |
| TC-117 | Auth Guards | Unauthenticated access to /goals redirects to /login | PASS | 184 ms |
| TC-118 | Auth Guards | Unauthenticated access to /create-goal redirects to /login | PASS | 174 ms |
| TC-119 | Auth Guards | Unauthenticated access to /habits redirects to /login | PASS | 171 ms |
| TC-120 | Auth Guards | Unauthenticated access to /reminders redirects to /login | PASS | 174 ms |
| TC-121 | Auth Guards | Unauthenticated access to /create-reminder redirects to /login | PASS | 172 ms |
| TC-122 | Auth Guards | Unauthenticated access to /voice-commands redirects to /login | PASS | 172 ms |
| TC-123 | Auth Guards | Unauthenticated access to /ai-chat redirects to /login | PASS | 183 ms |
| TC-124 | Auth Guards | Unauthenticated access to /settings redirects to /login | PASS | 173 ms |
| TC-125 | Auth Guards | Unauthenticated access to /profile redirects to /login | PASS | 176 ms |
| TC-126 | Auth Guards | Unauthenticated access to /edit-profile redirects to /login | PASS | 170 ms |
| TC-127 | Auth Guards | Unauthenticated access to /appearance redirects to /login | PASS | 172 ms |
| TC-128 | Auth Guards | Unauthenticated access to /notification-settings redirects to /login | PASS | 173 ms |
| TC-129 | Auth Guards | Unauthenticated access to /privacy redirects to /login | PASS | 173 ms |
| TC-130 | Auth Guards | Unauthenticated access to /security redirects to /login | PASS | 160 ms |
| TC-131 | Auth Guards | Unauthenticated access to /integrations redirects to /login | PASS | 171 ms |
| TC-132 | Auth Guards | Unauthenticated access to /premium redirects to /login | PASS | 173 ms |
| TC-133 | Auth Guards | Unauthenticated access to /task-complete redirects to /login | PASS | 171 ms |
| TC-134 | Auth Guards | Public route /help is accessible without authentication | PASS | 189 ms |
| TC-135 | Auth Guards | Public route /faq is accessible without authentication | PASS | 173 ms |
| TC-136 | Auth Guards | Public route /about is accessible without authentication | PASS | 169 ms |
| TC-137 | Auth Guards | Public route /offline is accessible without authentication | PASS | 191 ms |
| TC-138 | Auth Guards | Public route /forgot-password is accessible without authentication | PASS | 168 ms |
| TC-139 | Auth Guards | Public route /register is accessible without authentication | PASS | 172 ms |
| TC-140 | Navigation & Layout | Desktop shell renders Sidebar navigation on /home | PASS | 178 ms |
| TC-141 | Navigation & Layout | Desktop shell renders HeaderBar on /home | PASS | 18 ms |
| TC-142 | Navigation & Layout | Authenticated route /home renders "Total Tasks" | PASS | 176 ms |
| TC-143 | Navigation & Layout | Route /home has zero horizontal overflow at 1440x900 | PASS | 171 ms |
| TC-144 | Navigation & Layout | Authenticated route /tasks renders "My Tasks" | PASS | 175 ms |
| TC-145 | Navigation & Layout | Route /tasks has zero horizontal overflow at 1440x900 | PASS | 172 ms |
| TC-146 | Navigation & Layout | Authenticated route /voice renders "Voice" | PASS | 174 ms |
| TC-147 | Navigation & Layout | Route /voice has zero horizontal overflow at 1440x900 | PASS | 191 ms |
| TC-148 | Navigation & Layout | Authenticated route /calendar renders "Calendar" | PASS | 206 ms |
| TC-149 | Navigation & Layout | Route /calendar has zero horizontal overflow at 1440x900 | PASS | 199 ms |
| TC-150 | Navigation & Layout | Authenticated route /projects renders "Projects" | PASS | 189 ms |
| TC-151 | Navigation & Layout | Route /projects has zero horizontal overflow at 1440x900 | PASS | 196 ms |
| TC-152 | Navigation & Layout | Authenticated route /goals renders "Goals" | PASS | 164 ms |
| TC-153 | Navigation & Layout | Route /goals has zero horizontal overflow at 1440x900 | PASS | 177 ms |
| TC-154 | Navigation & Layout | Authenticated route /habits renders "Habits" | PASS | 182 ms |
| TC-155 | Navigation & Layout | Route /habits has zero horizontal overflow at 1440x900 | PASS | 170 ms |
| TC-156 | Navigation & Layout | Authenticated route /reminders renders "Reminders" | PASS | 176 ms |
| TC-157 | Navigation & Layout | Route /reminders has zero horizontal overflow at 1440x900 | PASS | 190 ms |
| TC-158 | Navigation & Layout | Authenticated route /focus-mode renders "Focus" | PASS | 218 ms |
| TC-159 | Navigation & Layout | Route /focus-mode has zero horizontal overflow at 1440x900 | PASS | 174 ms |
| TC-160 | Navigation & Layout | Authenticated route /analytics renders "Analytics" | PASS | 197 ms |
| TC-161 | Navigation & Layout | Route /analytics has zero horizontal overflow at 1440x900 | PASS | 187 ms |
| TC-162 | Navigation & Layout | Authenticated route /productivity-report renders "Productivity" | PASS | 208 ms |
| TC-163 | Navigation & Layout | Route /productivity-report has zero horizontal overflow at 1440x900 | PASS | 185 ms |
| TC-164 | Navigation & Layout | Authenticated route /ai-insights renders "Insights" | PASS | 249 ms |
| TC-165 | Navigation & Layout | Route /ai-insights has zero horizontal overflow at 1440x900 | PASS | 188 ms |
| TC-166 | Navigation & Layout | Authenticated route /ai-chat renders "AI" | PASS | 188 ms |
| TC-167 | Navigation & Layout | Route /ai-chat has zero horizontal overflow at 1440x900 | PASS | 174 ms |
| TC-168 | Navigation & Layout | Authenticated route /team renders "Team" | PASS | 188 ms |
| TC-169 | Navigation & Layout | Route /team has zero horizontal overflow at 1440x900 | PASS | 184 ms |
| TC-170 | Navigation & Layout | Authenticated route /settings renders "Settings" | PASS | 162 ms |
| TC-171 | Navigation & Layout | Route /settings has zero horizontal overflow at 1440x900 | PASS | 175 ms |
| TC-172 | Navigation & Layout | Mobile viewport (390x844) renders /home without horizontal overflow | PASS | 562 ms |
| TC-173 | Navigation & Layout | Tablet viewport (768x1024) renders /home without horizontal overflow | PASS | 189 ms |
| TC-174 | Navigation & Layout | Mobile viewport (390x844) renders /tasks without horizontal overflow | PASS | 538 ms |
| TC-175 | Navigation & Layout | Tablet viewport (768x1024) renders /settings without horizontal overflow | PASS | 187 ms |
| TC-176 | Tasks CRUD | Create Task screen renders Task Title, Date, Time, Priority, Category | PASS | 197 ms |
| TC-177 | Tasks CRUD | Create Task rejects empty Task Title | PASS | 335 ms |
| TC-178 | Tasks CRUD | Create Task rejects Time without Date | PASS | 413 ms |
| TC-179 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=High | PASS | 880 ms |
| TC-180 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Medium | PASS | 847 ms |
| TC-181 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Low | PASS | 747 ms |
| TC-182 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=High | PASS | 705 ms |
| TC-183 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Medium | PASS | 699 ms |
| TC-184 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Low | PASS | 705 ms |
| TC-185 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=High | PASS | 721 ms |
| TC-186 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Medium | PASS | 704 ms |
| TC-187 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Low | PASS | 665 ms |
| TC-188 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=High | PASS | 694 ms |
| TC-189 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Medium | PASS | 697 ms |
| TC-190 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Low | PASS | 677 ms |
| TC-191 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=High | PASS | 704 ms |
| TC-192 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Medium | PASS | 718 ms |
| TC-193 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Low | PASS | 701 ms |
| TC-194 | Tasks CRUD | Create Task with explicit Date and Time stores timestamp and renders on Tasks | PASS | 541 ms |
| TC-195 | Tasks CRUD | Create Task voice mic toggle shows listening banner | PASS | 213 ms |
| TC-196 | Tasks CRUD | Created task "Sel Work High 1429" appears in /tasks list | PASS | 164 ms |
| TC-197 | Tasks CRUD | Created task "Sel Work Medium 2309" appears in /tasks list | PASS | 157 ms |
| TC-198 | Tasks CRUD | Created task "Sel Work Low 3156" appears in /tasks list | PASS | 150 ms |
| TC-199 | Tasks CRUD | Created task "Sel Personal High 3903" appears in /tasks list | PASS | 158 ms |
| TC-200 | Tasks CRUD | Created task "Sel Personal Medium 4608" appears in /tasks list | PASS | 185 ms |
| TC-201 | Tasks CRUD | Created task "Sel Personal Low 5307" appears in /tasks list | PASS | 155 ms |
| TC-202 | Tasks CRUD | Created task "Sel Meeting High 6012" appears in /tasks list | PASS | 174 ms |
| TC-203 | Tasks CRUD | Created task "Sel Meeting Medium 6733" appears in /tasks list | PASS | 167 ms |
| TC-204 | Tasks CRUD | Created task "Sel Meeting Low 7437" appears in /tasks list | PASS | 156 ms |
| TC-205 | Tasks CRUD | Created task "Sel Health High 8102" appears in /tasks list | PASS | 160 ms |
| TC-206 | Tasks CRUD | Task Dashboard filter tab "all" switches active filter | PASS | 310 ms |
| TC-207 | Tasks CRUD | Task Dashboard filter tab "today" switches active filter | PASS | 316 ms |
| TC-208 | Tasks CRUD | Task Dashboard filter tab "upcoming" switches active filter | PASS | 326 ms |
| TC-209 | Tasks CRUD | Task Dashboard filter tab "overdue" switches active filter | PASS | 314 ms |
| TC-210 | Tasks CRUD | Task Dashboard filter tab "done" switches active filter | PASS | 308 ms |
| TC-211 | Tasks CRUD | Task Dashboard search box filters tasks by title | PASS | 256 ms |
| TC-212 | Tasks CRUD | Task Dashboard search box hides non-matching tasks | PASS | 278 ms |
| TC-213 | Tasks CRUD | Add Task button on /tasks navigates to /create-task | PASS | 346 ms |
| TC-214 | Tasks CRUD | Clicking a task opens /task-detail | PASS | 271 ms |
| TC-215 | Tasks CRUD | Edit Task updates task title and persists | PASS | 562 ms |
| TC-216 | Tasks CRUD | Task persistence check #1 after page reload on /tasks | PASS | 204 ms |
| TC-217 | Tasks CRUD | Task persistence check #2 after page reload on /tasks | PASS | 170 ms |
| TC-218 | Tasks CRUD | Task persistence check #3 after page reload on /tasks | PASS | 154 ms |
| TC-219 | Tasks CRUD | Task persistence check #4 after page reload on /tasks | PASS | 160 ms |
| TC-220 | Tasks CRUD | Task persistence check #5 after page reload on /tasks | PASS | 159 ms |
| TC-221 | Tasks CRUD | Task persistence check #6 after page reload on /tasks | PASS | 172 ms |
| TC-222 | Tasks CRUD | Task persistence check #7 after page reload on /tasks | PASS | 153 ms |
| TC-223 | Tasks CRUD | Task persistence check #8 after page reload on /tasks | PASS | 157 ms |
| TC-224 | Tasks CRUD | Task persistence check #9 after page reload on /tasks | PASS | 156 ms |
| TC-225 | Tasks CRUD | Task persistence check #10 after page reload on /tasks | PASS | 159 ms |
| TC-226 | Tasks CRUD | Task persistence check #11 after page reload on /tasks | PASS | 156 ms |
| TC-227 | Tasks CRUD | Task persistence check #12 after page reload on /tasks | PASS | 155 ms |
| TC-228 | Tasks CRUD | Task persistence check #13 after page reload on /tasks | PASS | 157 ms |
| TC-229 | Tasks CRUD | Task persistence check #14 after page reload on /tasks | PASS | 154 ms |
| TC-230 | Workspace Modules | Projects List renders heading and + New Project button | PASS | 162 ms |
| TC-231 | Workspace Modules | New Project button navigates to /create-project | PASS | 165 ms |
| TC-232 | Workspace Modules | Create Project #1 and verify it appears in Projects List | PASS | 307 ms |
| TC-233 | Workspace Modules | Create Project #2 and verify it appears in Projects List | PASS | 506 ms |
| TC-234 | Workspace Modules | Create Project #3 and verify it appears in Projects List | PASS | 517 ms |
| TC-235 | Workspace Modules | Create Project #4 and verify it appears in Projects List | PASS | 485 ms |
| TC-236 | Workspace Modules | Create Project #5 and verify it appears in Projects List | PASS | 501 ms |
| TC-237 | Workspace Modules | Clicking a project card opens /project-detail | PASS | 214 ms |
| TC-238 | Workspace Modules | Goals Screen renders Active Goals summary cards | PASS | 158 ms |
| TC-239 | Workspace Modules | Add Goal button navigates to /create-goal | PASS | 169 ms |
| TC-240 | Workspace Modules | Create Goal #1 and verify it appears on /goals | PASS | 287 ms |
| TC-241 | Workspace Modules | Create Goal #2 and verify it appears on /goals | PASS | 310 ms |
| TC-242 | Workspace Modules | Create Goal #3 and verify it appears on /goals | PASS | 314 ms |
| TC-243 | Workspace Modules | Create Goal #4 and verify it appears on /goals | PASS | 531 ms |
| TC-244 | Workspace Modules | Create Goal #5 and verify it appears on /goals | PASS | 514 ms |
| TC-245 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 1) | PASS | 155 ms |
| TC-246 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 2) | PASS | 161 ms |
| TC-247 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 3) | PASS | 151 ms |
| TC-248 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 4) | PASS | 154 ms |
| TC-249 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 5) | PASS | 157 ms |
| TC-250 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 6) | PASS | 172 ms |
| TC-251 | Workspace Modules | Reminders Screen renders heading and + Add button | PASS | 156 ms |
| TC-252 | Workspace Modules | Add Reminder button navigates to /create-reminder | PASS | 205 ms |
| TC-253 | Workspace Modules | Create Reminder #1 and verify it persists on /reminders | PASS | 500 ms |
| TC-254 | Workspace Modules | Create Reminder #2 and verify it persists on /reminders | PASS | 485 ms |
| TC-255 | Workspace Modules | Create Reminder #3 and verify it persists on /reminders | PASS | 487 ms |
| TC-256 | Workspace Modules | Create Reminder #4 and verify it persists on /reminders | PASS | 294 ms |
| TC-257 | Workspace Modules | Create Reminder #5 and verify it persists on /reminders | PASS | 519 ms |
| TC-258 | Workspace Modules | Create Reminder #6 and verify it persists on /reminders | PASS | 299 ms |
| TC-259 | Workspace Modules | Calendar view renders schedule grid and controls (check 1) | PASS | 170 ms |
| TC-260 | Workspace Modules | Calendar view renders schedule grid and controls (check 2) | PASS | 159 ms |
| TC-261 | Workspace Modules | Calendar view renders schedule grid and controls (check 3) | PASS | 154 ms |
| TC-262 | Workspace Modules | Calendar view renders schedule grid and controls (check 4) | PASS | 153 ms |
| TC-263 | Workspace Modules | Calendar view renders schedule grid and controls (check 5) | PASS | 156 ms |
| TC-264 | Workspace Modules | Calendar view renders schedule grid and controls (check 6) | PASS | 161 ms |
| TC-265 | Workspace Modules | Calendar view renders schedule grid and controls (check 7) | PASS | 155 ms |
| TC-266 | Workspace Modules | Calendar view renders schedule grid and controls (check 8) | PASS | 153 ms |
| TC-267 | Workspace Modules | Calendar view renders schedule grid and controls (check 9) | PASS | 159 ms |
| TC-268 | Workspace Modules | Calendar view renders schedule grid and controls (check 10) | PASS | 156 ms |
| TC-269 | Workspace Modules | Calendar view renders schedule grid and controls (check 11) | PASS | 154 ms |
| TC-270 | Workspace Modules | Calendar view renders schedule grid and controls (check 12) | PASS | 158 ms |
| TC-271 | AI & Analytics | AI Chat sends prompt "Show my open tasks" and receives response | PASS | 656 ms |
| TC-272 | AI & Analytics | AI Chat sends prompt "What are my high priority items?" and receives response | PASS | 641 ms |
| TC-273 | AI & Analytics | AI Chat sends prompt "Summarize my projects" and receives response | PASS | 621 ms |
| TC-274 | AI & Analytics | AI Chat sends prompt "Plan my schedule for today" and receives response | PASS | 628 ms |
| TC-275 | AI & Analytics | AI Chat sends prompt "List my goals" and receives response | PASS | 621 ms |
| TC-276 | AI & Analytics | AI Chat sends prompt "Give me a productivity tip" and receives response | PASS | 630 ms |
| TC-277 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 1) | PASS | 173 ms |
| TC-278 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 2) | PASS | 141 ms |
| TC-279 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 3) | PASS | 141 ms |
| TC-280 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 1) | PASS | 144 ms |
| TC-281 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 2) | PASS | 159 ms |
| TC-282 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 3) | PASS | 152 ms |
| TC-283 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 1) | PASS | 142 ms |
| TC-284 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 2) | PASS | 156 ms |
| TC-285 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 3) | PASS | 143 ms |
| TC-286 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 1) | PASS | 154 ms |
| TC-287 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 2) | PASS | 155 ms |
| TC-288 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 3) | PASS | 158 ms |
| TC-289 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 1) | PASS | 155 ms |
| TC-290 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 2) | PASS | 155 ms |
| TC-291 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 3) | PASS | 137 ms |
| TC-292 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 1) | PASS | 142 ms |
| TC-293 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 2) | PASS | 141 ms |
| TC-294 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 3) | PASS | 142 ms |
| TC-295 | Settings & Team | Settings/Support route /settings renders "Settings" | PASS | 156 ms |
| TC-296 | Settings & Team | Settings/Support route /settings has non-empty interactive controls | PASS | 155 ms |
| TC-297 | Settings & Team | Settings/Support route /profile renders "Profile" | PASS | 170 ms |
| TC-298 | Settings & Team | Settings/Support route /profile has non-empty interactive controls | PASS | 158 ms |
| TC-299 | Settings & Team | Settings/Support route /edit-profile renders "Edit Profile" | PASS | 156 ms |
| TC-300 | Settings & Team | Settings/Support route /edit-profile has non-empty interactive controls | PASS | 159 ms |
| TC-301 | Settings & Team | Settings/Support route /appearance renders "Appearance" | PASS | 155 ms |
| TC-302 | Settings & Team | Settings/Support route /appearance has non-empty interactive controls | PASS | 161 ms |
| TC-303 | Settings & Team | Settings/Support route /notification-settings renders "Notifications" | PASS | 181 ms |
| TC-304 | Settings & Team | Settings/Support route /notification-settings has non-empty interactive controls | PASS | 159 ms |
| TC-305 | Settings & Team | Settings/Support route /privacy renders "Privacy" | PASS | 153 ms |
| TC-306 | Settings & Team | Settings/Support route /privacy has non-empty interactive controls | PASS | 158 ms |
| TC-307 | Settings & Team | Settings/Support route /security renders "Security" | PASS | 155 ms |
| TC-308 | Settings & Team | Settings/Support route /security has non-empty interactive controls | PASS | 154 ms |
| TC-309 | Settings & Team | Settings/Support route /integrations renders "Integrations" | PASS | 159 ms |
| TC-310 | Settings & Team | Settings/Support route /integrations has non-empty interactive controls | PASS | 148 ms |
| TC-311 | Settings & Team | Settings/Support route /premium renders "Premium" | PASS | 161 ms |
| TC-312 | Settings & Team | Settings/Support route /premium has non-empty interactive controls | PASS | 159 ms |
| TC-313 | Settings & Team | Settings/Support route /help renders "Help" | PASS | 172 ms |
| TC-314 | Settings & Team | Settings/Support route /help has non-empty interactive controls | PASS | 156 ms |
| TC-315 | Settings & Team | Settings/Support route /faq renders "FAQ" | PASS | 158 ms |
| TC-316 | Settings & Team | Settings/Support route /faq has non-empty interactive controls | PASS | 153 ms |
| TC-317 | Settings & Team | Settings/Support route /about renders "About" | PASS | 158 ms |
| TC-318 | Settings & Team | Settings/Support route /about has non-empty interactive controls | PASS | 155 ms |
| TC-319 | Settings & Team | Settings/Support route /offline renders "Offline" | PASS | 173 ms |
| TC-320 | Settings & Team | Settings/Support route /offline has non-empty interactive controls | PASS | 142 ms |
| TC-321 | Settings & Team | Team screen renders team list and Invite action | PASS | 154 ms |
| TC-322 | Settings & Team | Invite Team page loads form cleanly | PASS | 156 ms |
| TC-323 | Settings & Team | Team Member Detail route renders cleanly | PASS | 186 ms |
| TC-324 | Settings & Team | Notifications screen renders notifications list | PASS | 157 ms |
| TC-325 | Settings & Team | Search screen renders search bar and matches created tasks | PASS | 568 ms |
| TC-326 | Settings & Team | Home Dashboard KPI summary card check #1 | PASS | 146 ms |
| TC-327 | Settings & Team | Home Dashboard KPI summary card check #2 | PASS | 142 ms |
| TC-328 | Settings & Team | Home Dashboard KPI summary card check #3 | PASS | 155 ms |
| TC-329 | Settings & Team | Home Dashboard KPI summary card check #4 | PASS | 154 ms |
| TC-330 | Settings & Team | Home Dashboard KPI summary card check #5 | PASS | 156 ms |
| TC-331 | Interactive Controls | Focus Mode Start button starts timer and shows Pause control | FAIL | 157 ms |
| TC-332 | Interactive Controls | Focus Mode Pause button pauses active timer | FAIL | 5 ms |
| TC-333 | Interactive Controls | Focus Mode Reset button resets countdown cleanly | PASS | 7 ms |
| TC-334 | Interactive Controls | FAQ screen expands and displays answers cleanly | PASS | 352 ms |
| TC-335 | Interactive Controls | Edit Profile updates job title and saves back to Profile | PASS | 450 ms |
| TC-336 | Interactive Controls | Interactive control verification #1 on /appearance | PASS | 165 ms |
| TC-337 | Interactive Controls | Interactive control verification #2 on /appearance | PASS | 154 ms |
| TC-338 | Interactive Controls | Interactive control verification #3 on /notification-settings | PASS | 159 ms |
| TC-339 | Interactive Controls | Interactive control verification #4 on /notification-settings | PASS | 151 ms |
| TC-340 | Interactive Controls | Interactive control verification #5 on /privacy | PASS | 142 ms |
| TC-341 | Interactive Controls | Interactive control verification #6 on /privacy | PASS | 159 ms |
| TC-342 | Interactive Controls | Interactive control verification #7 on /security | PASS | 153 ms |
| TC-343 | Interactive Controls | Interactive control verification #8 on /security | PASS | 145 ms |
| TC-344 | Interactive Controls | Interactive control verification #9 on /integrations | PASS | 157 ms |
| TC-345 | Interactive Controls | Interactive control verification #10 on /integrations | PASS | 156 ms |
| TC-346 | Interactive Controls | Interactive control verification #11 on /voice-commands | PASS | 154 ms |
| TC-347 | Interactive Controls | Interactive control verification #12 on /voice-commands | PASS | 159 ms |
| TC-348 | Interactive Controls | Interactive control verification #13 on /ai-insights | PASS | 173 ms |
| TC-349 | Interactive Controls | Interactive control verification #14 on /productivity-report | PASS | 152 ms |
| TC-350 | Interactive Controls | Interactive control verification #15 on /premium | PASS | 157 ms |

</details>

<details><summary>🔍 View All 305 API Integration Test Cases (🟢 PASSED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| API-001 | API - Health & Auth | GET /api/health returns 200 and { ok: true } | PASS | 91 ms |
| API-002 | API - Health & Auth | GET /api/health returns application/json content-type | PASS | 4 ms |
| API-003 | API - Health & Auth | POST /api/health without auth is rejected (401/404) | PASS | 9 ms |
| API-004 | API - Health & Auth | POST /api/auth/register rejects missing all fields | PASS | 7 ms |
| API-005 | API - Health & Auth | POST /api/auth/register rejects missing firstName | PASS | 9 ms |
| API-006 | API - Health & Auth | POST /api/auth/register rejects missing lastName | PASS | 15 ms |
| API-007 | API - Health & Auth | POST /api/auth/register rejects missing email | PASS | 15 ms |
| API-008 | API - Health & Auth | POST /api/auth/register rejects missing password | PASS | 17 ms |
| API-009 | API - Health & Auth | POST /api/auth/register rejects blank firstName | PASS | 16 ms |
| API-010 | API - Health & Auth | POST /api/auth/register rejects blank lastName | PASS | 17 ms |
| API-011 | API - Health & Auth | POST /api/auth/register rejects invalid email no-@ | PASS | 14 ms |
| API-012 | API - Health & Auth | POST /api/auth/register rejects invalid email no-tld | PASS | 16 ms |
| API-013 | API - Health & Auth | POST /api/auth/register rejects invalid email spaces | PASS | 3 ms |
| API-014 | API - Health & Auth | POST /api/auth/register rejects short password 1 char | PASS | 12 ms |
| API-015 | API - Health & Auth | POST /api/auth/register rejects short password 7 chars | PASS | 5 ms |
| API-016 | API - Health & Auth | POST /api/auth/register rejects empty password | PASS | 10 ms |
| API-017 | API - Health & Auth | POST /api/auth/register rejects non-string email number | PASS | 15 ms |
| API-018 | API - Health & Auth | POST /api/auth/register rejects non-string password array | PASS | 16 ms |
| API-019 | API - Health & Auth | POST /api/auth/register creates unverified user and returns demoCode | PASS | 82 ms |
| API-020 | API - Health & Auth | POST /api/auth/login before verification returns 403 UNVERIFIED | PASS | 70 ms |
| API-021 | API - Health & Auth | POST /api/auth/resend issues a fresh 6-digit code | PASS | 5 ms |
| API-022 | API - Health & Auth | POST /api/auth/verify rejects missing email | PASS | 17 ms |
| API-023 | API - Health & Auth | POST /api/auth/verify rejects missing code | PASS | 17 ms |
| API-024 | API - Health & Auth | POST /api/auth/verify rejects short 3-digit code | PASS | 3 ms |
| API-025 | API - Health & Auth | POST /api/auth/verify rejects alpha code | PASS | 10 ms |
| API-026 | API - Health & Auth | POST /api/auth/verify rejects wrong 6-digit code | PASS | 16 ms |
| API-027 | API - Health & Auth | POST /api/auth/verify rejects unknown email | PASS | 16 ms |
| API-028 | API - Health & Auth | POST /api/auth/verify activates account and returns bearer token | PASS | 15 ms |
| API-029 | API - Health & Auth | POST /api/auth/register rejects duplicate verified email | PASS | 16 ms |
| API-030 | API - Health & Auth | GET /api/auth/me returns current authenticated user | PASS | 3 ms |
| API-031 | API - Health & Auth | GET /api/auth/me rejects no Authorization header | PASS | 13 ms |
| API-032 | API - Health & Auth | GET /api/auth/me rejects empty Bearer token | PASS | 3 ms |
| API-033 | API - Health & Auth | GET /api/auth/me rejects malformed token | PASS | 13 ms |
| API-034 | API - Health & Auth | GET /api/auth/me rejects random hex token | PASS | 15 ms |
| API-035 | API - Health & Auth | GET /api/auth/me rejects SQL injection token | PASS | 15 ms |
| API-036 | API - Health & Auth | POST /api/auth/login rejects missing body | PASS | 16 ms |
| API-037 | API - Health & Auth | POST /api/auth/login rejects missing password | PASS | 89 ms |
| API-038 | API - Health & Auth | POST /api/auth/login rejects missing email | PASS | 3 ms |
| API-039 | API - Health & Auth | POST /api/auth/login rejects wrong password | PASS | 80 ms |
| API-040 | API - Health & Auth | POST /api/auth/login rejects unknown email | PASS | 14 ms |
| API-041 | API - Health & Auth | POST /api/auth/login rejects case wrong password | PASS | 78 ms |
| API-042 | API - Health & Auth | POST /api/auth/login succeeds with uppercase email and valid password | PASS | 70 ms |
| API-043 | API - Health & Auth | POST /api/auth/logout invalidates active session token | PASS | 7 ms |
| API-044 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #1 | PASS | 16 ms |
| API-045 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #2 | PASS | 16 ms |
| API-046 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #3 | PASS | 15 ms |
| API-047 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #4 | PASS | 14 ms |
| API-048 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #5 | PASS | 17 ms |
| API-049 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #6 | PASS | 16 ms |
| API-050 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #7 | PASS | 16 ms |
| API-051 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #8 | PASS | 14 ms |
| API-052 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #9 | PASS | 16 ms |
| API-053 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #10 | PASS | 16 ms |
| API-054 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #11 | PASS | 15 ms |
| API-055 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #12 | PASS | 16 ms |
| API-056 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #13 | PASS | 17 ms |
| API-057 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #14 | PASS | 15 ms |
| API-058 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #15 | PASS | 14 ms |
| API-059 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #16 | PASS | 16 ms |
| API-060 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #17 | PASS | 2 ms |
| API-061 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #18 | PASS | 11 ms |
| API-062 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #19 | PASS | 16 ms |
| API-063 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #20 | PASS | 16 ms |
| API-064 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #21 | PASS | 4 ms |
| API-065 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #22 | PASS | 13 ms |
| API-066 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #23 | PASS | 15 ms |
| API-067 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #24 | PASS | 15 ms |
| API-068 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #25 | PASS | 16 ms |
| API-069 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #26 | PASS | 2 ms |
| API-070 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #27 | PASS | 13 ms |
| API-071 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #28 | PASS | 15 ms |
| API-072 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #29 | PASS | 16 ms |
| API-073 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #30 | PASS | 2 ms |
| API-074 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #31 | PASS | 15 ms |
| API-075 | API - Tasks & Projects | GET /api/tasks returns 200 and tasks array for UserA | PASS | 18 ms |
| API-076 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=high | PASS | 13 ms |
| API-077 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=med | PASS | 15 ms |
| API-078 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=low | PASS | 17 ms |
| API-079 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=high | PASS | 16 ms |
| API-080 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=med | PASS | 3 ms |
| API-081 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=low | PASS | 3 ms |
| API-082 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=high | PASS | 9 ms |
| API-083 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=med | PASS | 3 ms |
| API-084 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=low | PASS | 13 ms |
| API-085 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=high | PASS | 15 ms |
| API-086 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=med | PASS | 17 ms |
| API-087 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=low | PASS | 16 ms |
| API-088 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=high | PASS | 16 ms |
| API-089 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=med | PASS | 16 ms |
| API-090 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=low | PASS | 3 ms |
| API-091 | API - Tasks & Projects | POST /api/tasks rejects empty body | PASS | 13 ms |
| API-092 | API - Tasks & Projects | POST /api/tasks rejects blank title | PASS | 15 ms |
| API-093 | API - Tasks & Projects | POST /api/tasks rejects invalid dueAt string | PASS | 15 ms |
| API-094 | API - Tasks & Projects | POST /api/tasks rejects invalid dueDate format | PASS | 6 ms |
| API-095 | API - Tasks & Projects | POST /api/tasks rejects dueTime without dueDate | PASS | 10 ms |
| API-096 | API - Tasks & Projects | POST /api/tasks rejects dueDate Feb 30 invalid calendar day | PASS | 16 ms |
| API-097 | API - Tasks & Projects | POST /api/tasks rejects dueTime 25:00 out of range | PASS | 15 ms |
| API-098 | API - Tasks & Projects | POST /api/tasks rejects dueTime 12:99 invalid minute | PASS | 14 ms |
| API-099 | API - Tasks & Projects | POST /api/tasks rejects null title | PASS | 16 ms |
| API-100 | API - Tasks & Projects | POST /api/tasks rejects empty string title | PASS | 16 ms |
| API-101 | API - Tasks & Projects | GET /api/tasks/99 retrieves created task by ID | PASS | 16 ms |
| API-102 | API - Tasks & Projects | GET /api/tasks/100 retrieves created task by ID | PASS | 14 ms |
| API-103 | API - Tasks & Projects | GET /api/tasks/101 retrieves created task by ID | PASS | 16 ms |
| API-104 | API - Tasks & Projects | GET /api/tasks/102 retrieves created task by ID | PASS | 16 ms |
| API-105 | API - Tasks & Projects | GET /api/tasks/103 retrieves created task by ID | PASS | 16 ms |
| API-106 | API - Tasks & Projects | GET /api/tasks/104 retrieves created task by ID | PASS | 14 ms |
| API-107 | API - Tasks & Projects | GET /api/tasks/105 retrieves created task by ID | PASS | 16 ms |
| API-108 | API - Tasks & Projects | GET /api/tasks/106 retrieves created task by ID | PASS | 16 ms |
| API-109 | API - Tasks & Projects | GET /api/tasks/107 retrieves created task by ID | PASS | 16 ms |
| API-110 | API - Tasks & Projects | GET /api/tasks/108 retrieves created task by ID | PASS | 16 ms |
| API-111 | API - Tasks & Projects | GET /api/tasks/99 denies UserB access to UserA task | PASS | 17 ms |
| API-112 | API - Tasks & Projects | DELETE /api/tasks/99 denies UserB deleting UserA task | PASS | 2 ms |
| API-113 | API - Tasks & Projects | GET /api/tasks/100 denies UserB access to UserA task | PASS | 12 ms |
| API-114 | API - Tasks & Projects | DELETE /api/tasks/100 denies UserB deleting UserA task | PASS | 17 ms |
| API-115 | API - Tasks & Projects | GET /api/tasks/101 denies UserB access to UserA task | PASS | 15 ms |
| API-116 | API - Tasks & Projects | DELETE /api/tasks/101 denies UserB deleting UserA task | PASS | 15 ms |
| API-117 | API - Tasks & Projects | GET /api/tasks/102 denies UserB access to UserA task | PASS | 15 ms |
| API-118 | API - Tasks & Projects | DELETE /api/tasks/102 denies UserB deleting UserA task | PASS | 15 ms |
| API-119 | API - Tasks & Projects | GET /api/tasks/103 denies UserB access to UserA task | PASS | 2 ms |
| API-120 | API - Tasks & Projects | DELETE /api/tasks/103 denies UserB deleting UserA task | PASS | 14 ms |
| API-121 | API - Tasks & Projects | PUT /api/tasks/99 marks task done=true | PASS | 16 ms |
| API-122 | API - Tasks & Projects | PUT /api/tasks/99 updates title and priority | PASS | 16 ms |
| API-123 | API - Tasks & Projects | PUT /api/tasks/100 marks task done=true | PASS | 16 ms |
| API-124 | API - Tasks & Projects | PUT /api/tasks/100 updates title and priority | PASS | 2 ms |
| API-125 | API - Tasks & Projects | PUT /api/tasks/101 marks task done=true | PASS | 2 ms |
| API-126 | API - Tasks & Projects | PUT /api/tasks/101 updates title and priority | PASS | 12 ms |
| API-127 | API - Tasks & Projects | PUT /api/tasks/102 marks task done=true | PASS | 16 ms |
| API-128 | API - Tasks & Projects | PUT /api/tasks/102 updates title and priority | PASS | 17 ms |
| API-129 | API - Tasks & Projects | PUT /api/tasks/103 marks task done=true | PASS | 15 ms |
| API-130 | API - Tasks & Projects | PUT /api/tasks/103 updates title and priority | PASS | 15 ms |
| API-131 | API - Tasks & Projects | DELETE /api/tasks/99 deletes UserA task | PASS | 5 ms |
| API-132 | API - Tasks & Projects | GET /api/tasks/99 after delete returns 404 | PASS | 11 ms |
| API-133 | API - Tasks & Projects | DELETE /api/tasks/100 deletes UserA task | PASS | 15 ms |
| API-134 | API - Tasks & Projects | GET /api/tasks/100 after delete returns 404 | PASS | 15 ms |
| API-135 | API - Tasks & Projects | DELETE /api/tasks/101 deletes UserA task | PASS | 17 ms |
| API-136 | API - Tasks & Projects | GET /api/tasks/101 after delete returns 404 | PASS | 15 ms |
| API-137 | API - Tasks & Projects | DELETE /api/tasks/102 deletes UserA task | PASS | 15 ms |
| API-138 | API - Tasks & Projects | GET /api/tasks/102 after delete returns 404 | PASS | 16 ms |
| API-139 | API - Tasks & Projects | DELETE /api/tasks/103 deletes UserA task | PASS | 16 ms |
| API-140 | API - Tasks & Projects | GET /api/tasks/103 after delete returns 404 | PASS | 16 ms |
| API-141 | API - Tasks & Projects | GET /api/projects returns projects array | PASS | 16 ms |
| API-142 | API - Tasks & Projects | POST /api/projects rejects missing name | PASS | 15 ms |
| API-143 | API - Tasks & Projects | POST /api/projects creates project #1 | PASS | 16 ms |
| API-144 | API - Tasks & Projects | GET /api/projects/:id retrieves project #1 | PASS | 2 ms |
| API-145 | API - Tasks & Projects | PUT /api/projects/:id updates project #1 name | PASS | 14 ms |
| API-146 | API - Tasks & Projects | POST /api/projects creates project #2 | PASS | 2 ms |
| API-147 | API - Tasks & Projects | GET /api/projects/:id retrieves project #2 | PASS | 14 ms |
| API-148 | API - Tasks & Projects | PUT /api/projects/:id updates project #2 name | PASS | 16 ms |
| API-149 | API - Tasks & Projects | POST /api/projects creates project #3 | PASS | 16 ms |
| API-150 | API - Tasks & Projects | GET /api/projects/:id retrieves project #3 | PASS | 15 ms |
| API-151 | API - Tasks & Projects | PUT /api/projects/:id updates project #3 name | PASS | 17 ms |
| API-152 | API - Tasks & Projects | POST /api/projects creates project #4 | PASS | 16 ms |
| API-153 | API - Tasks & Projects | GET /api/projects/:id retrieves project #4 | PASS | 15 ms |
| API-154 | API - Tasks & Projects | PUT /api/projects/:id updates project #4 name | PASS | 16 ms |
| API-155 | API - Goals Habits Reminders | GET /api/profile returns user profile object | PASS | 16 ms |
| API-156 | API - Goals Habits Reminders | PUT /api/profile updates jobTitle and company | PASS | 16 ms |
| API-157 | API - Goals Habits Reminders | GET /api/preferences returns user preferences | PASS | 15 ms |
| API-158 | API - Goals Habits Reminders | PUT /api/preferences updates preferences and returns 200 | PASS | 15 ms |
| API-159 | API - Goals Habits Reminders | GET /api/goals returns goals array | PASS | 16 ms |
| API-160 | API - Goals Habits Reminders | POST /api/goals rejects missing title | PASS | 15 ms |
| API-161 | API - Goals Habits Reminders | POST /api/goals creates goal #1 | PASS | 24 ms |
| API-162 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #1 | PASS | 8 ms |
| API-163 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #1 | PASS | 15 ms |
| API-164 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #1 | PASS | 16 ms |
| API-165 | API - Goals Habits Reminders | POST /api/goals creates goal #2 | PASS | 16 ms |
| API-166 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #2 | PASS | 16 ms |
| API-167 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #2 | PASS | 17 ms |
| API-168 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #2 | PASS | 4 ms |
| API-169 | API - Goals Habits Reminders | POST /api/goals creates goal #3 | PASS | 3 ms |
| API-170 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #3 | PASS | 6 ms |
| API-171 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #3 | PASS | 2 ms |
| API-172 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #3 | PASS | 15 ms |
| API-173 | API - Goals Habits Reminders | POST /api/goals creates goal #4 | PASS | 16 ms |
| API-174 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #4 | PASS | 15 ms |
| API-175 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #4 | PASS | 15 ms |
| API-176 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #4 | PASS | 16 ms |
| API-177 | API - Goals Habits Reminders | GET /api/habits returns habits array | PASS | 16 ms |
| API-178 | API - Goals Habits Reminders | POST /api/habits rejects missing title | PASS | 17 ms |
| API-179 | API - Goals Habits Reminders | POST /api/habits creates habit #1 | PASS | 16 ms |
| API-180 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #1 | PASS | 14 ms |
| API-181 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #1 | PASS | 14 ms |
| API-182 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #1 | PASS | 16 ms |
| API-183 | API - Goals Habits Reminders | POST /api/habits creates habit #2 | PASS | 16 ms |
| API-184 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #2 | PASS | 15 ms |
| API-185 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #2 | PASS | 15 ms |
| API-186 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #2 | PASS | 15 ms |
| API-187 | API - Goals Habits Reminders | POST /api/habits creates habit #3 | PASS | 17 ms |
| API-188 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #3 | PASS | 17 ms |
| API-189 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #3 | PASS | 14 ms |
| API-190 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #3 | PASS | 15 ms |
| API-191 | API - Goals Habits Reminders | POST /api/habits creates habit #4 | PASS | 16 ms |
| API-192 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #4 | PASS | 16 ms |
| API-193 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #4 | PASS | 15 ms |
| API-194 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #4 | PASS | 16 ms |
| API-195 | API - Goals Habits Reminders | GET /api/reminders returns reminders array | PASS | 16 ms |
| API-196 | API - Goals Habits Reminders | POST /api/reminders rejects missing title | PASS | 15 ms |
| API-197 | API - Goals Habits Reminders | POST /api/reminders creates reminder #1 | PASS | 16 ms |
| API-198 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 off | PASS | 15 ms |
| API-199 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 back on | PASS | 16 ms |
| API-200 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #1 | PASS | 15 ms |
| API-201 | API - Goals Habits Reminders | POST /api/reminders creates reminder #2 | PASS | 16 ms |
| API-202 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 off | PASS | 15 ms |
| API-203 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 back on | PASS | 16 ms |
| API-204 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #2 | PASS | 14 ms |
| API-205 | API - Goals Habits Reminders | POST /api/reminders creates reminder #3 | PASS | 16 ms |
| API-206 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 off | PASS | 15 ms |
| API-207 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 back on | PASS | 17 ms |
| API-208 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #3 | PASS | 14 ms |
| API-209 | API - Goals Habits Reminders | POST /api/reminders creates reminder #4 | PASS | 15 ms |
| API-210 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 off | PASS | 16 ms |
| API-211 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 back on | PASS | 19 ms |
| API-212 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #4 | PASS | 12 ms |
| API-213 | API - Goals Habits Reminders | DELETE /api/reminders/999999 returns 404 | PASS | 15 ms |
| API-214 | API - Goals Habits Reminders | DELETE /api/projects/:id deletes first test project | PASS | 16 ms |
| API-215 | API - Team AI & Search | GET /api/team returns members and invites | PASS | 17 ms |
| API-216 | API - Team AI & Search | POST /api/team/invite rejects missing email | PASS | 15 ms |
| API-217 | API - Team AI & Search | POST /api/team/invite invites teammate #1 | PASS | 16 ms |
| API-218 | API - Team AI & Search | POST /api/team/invite invites teammate #2 | PASS | 16 ms |
| API-219 | API - Team AI & Search | POST /api/team/invite invites teammate #3 | PASS | 15 ms |
| API-220 | API - Team AI & Search | POST /api/team/invite invites teammate #4 | PASS | 16 ms |
| API-221 | API - Team AI & Search | POST /api/team/invite invites teammate #5 | PASS | 15 ms |
| API-222 | API - Team AI & Search | GET /api/notifications returns notifications array | PASS | 2 ms |
| API-223 | API - Team AI & Search | POST /api/notifications/clear marks notifications cleared | PASS | 13 ms |
| API-224 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #1) | PASS | 3 ms |
| API-225 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #2) | PASS | 3 ms |
| API-226 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #3) | PASS | 11 ms |
| API-227 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #4) | PASS | 16 ms |
| API-228 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #5) | PASS | 15 ms |
| API-229 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #6) | PASS | 16 ms |
| API-230 | API - Team AI & Search | GET /api/search?q=API returns structured search results | PASS | 16 ms |
| API-231 | API - Team AI & Search | GET /api/search?q=Work returns structured search results | PASS | 14 ms |
| API-232 | API - Team AI & Search | GET /api/search?q=Meeting returns structured search results | PASS | 16 ms |
| API-233 | API - Team AI & Search | GET /api/search?q=Health returns structured search results | PASS | 16 ms |
| API-234 | API - Team AI & Search | GET /api/search?q=Learning returns structured search results | PASS | 16 ms |
| API-235 | API - Team AI & Search | GET /api/search?q=Project returns structured search results | PASS | 16 ms |
| API-236 | API - Team AI & Search | GET /api/search?q=nonexistent_xyz_999 returns structured search results | PASS | 15 ms |
| API-237 | API - Team AI & Search | GET /api/search?q= returns structured search results | PASS | 15 ms |
| API-238 | API - Team AI & Search | POST /api/ai/chat rejects empty message | PASS | 15 ms |
| API-239 | API - Team AI & Search | POST /api/ai/chat processes prompt "What tasks do I have today?" | PASS | 17 ms |
| API-240 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show high priority tasks" | PASS | 16 ms |
| API-241 | API - Team AI & Search | POST /api/ai/chat processes prompt "Summarize my open tasks" | PASS | 15 ms |
| API-242 | API - Team AI & Search | POST /api/ai/chat processes prompt "List my projects" | PASS | 15 ms |
| API-243 | API - Team AI & Search | POST /api/ai/chat processes prompt "How many tasks are completed?" | PASS | 15 ms |
| API-244 | API - Team AI & Search | POST /api/ai/chat processes prompt "Help me prioritize my day" | PASS | 16 ms |
| API-245 | API - Team AI & Search | POST /api/ai/chat processes prompt "Add a task to review docs tomorrow" | PASS | 15 ms |
| API-246 | API - Team AI & Search | POST /api/ai/chat processes prompt "What is my productivity score?" | PASS | 17 ms |
| API-247 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show overdue tasks" | PASS | 2 ms |
| API-248 | API - Team AI & Search | POST /api/ai/chat processes prompt "Suggest focus blocks" | PASS | 13 ms |
| API-249 | API - Team AI & Search | GET /api/dashboard consistency check #1 | PASS | 16 ms |
| API-250 | API - Team AI & Search | GET /api/dashboard consistency check #2 | PASS | 3 ms |
| API-251 | API - Team AI & Search | GET /api/dashboard consistency check #3 | PASS | 13 ms |
| API-252 | API - Team AI & Search | GET /api/dashboard consistency check #4 | PASS | 15 ms |
| API-253 | API - Team AI & Search | GET /api/dashboard consistency check #5 | PASS | 16 ms |
| API-254 | API - Team AI & Search | GET /api/dashboard consistency check #6 | PASS | 15 ms |
| API-255 | API - Team AI & Search | GET /api/dashboard consistency check #7 | PASS | 3 ms |
| API-256 | API - Team AI & Search | GET /api/dashboard consistency check #8 | PASS | 15 ms |
| API-257 | API - Team AI & Search | GET /api/dashboard consistency check #9 | PASS | 14 ms |
| API-258 | API - Team AI & Search | GET /api/dashboard consistency check #10 | PASS | 16 ms |
| API-259 | API - Team AI & Search | GET /api/dashboard consistency check #11 | PASS | 17 ms |
| API-260 | API - Team AI & Search | GET /api/dashboard consistency check #12 | PASS | 14 ms |
| API-261 | API - Validation & Security | GET /api/profile without token returns 401 Unauthorized | PASS | 16 ms |
| API-262 | API - Validation & Security | PUT /api/profile without token returns 401 Unauthorized | PASS | 15 ms |
| API-263 | API - Validation & Security | GET /api/preferences without token returns 401 Unauthorized | PASS | 16 ms |
| API-264 | API - Validation & Security | PUT /api/preferences without token returns 401 Unauthorized | PASS | 3 ms |
| API-265 | API - Validation & Security | GET /api/tasks without token returns 401 Unauthorized | PASS | 13 ms |
| API-266 | API - Validation & Security | POST /api/tasks without token returns 401 Unauthorized | PASS | 16 ms |
| API-267 | API - Validation & Security | GET /api/tasks/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-268 | API - Validation & Security | PUT /api/tasks/1 without token returns 401 Unauthorized | PASS | 18 ms |
| API-269 | API - Validation & Security | DELETE /api/tasks/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-270 | API - Validation & Security | GET /api/projects without token returns 401 Unauthorized | PASS | 16 ms |
| API-271 | API - Validation & Security | POST /api/projects without token returns 401 Unauthorized | PASS | 2 ms |
| API-272 | API - Validation & Security | GET /api/projects/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-273 | API - Validation & Security | PUT /api/projects/1 without token returns 401 Unauthorized | PASS | 2 ms |
| API-274 | API - Validation & Security | DELETE /api/projects/1 without token returns 401 Unauthorized | PASS | 13 ms |
| API-275 | API - Validation & Security | GET /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-276 | API - Validation & Security | POST /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-277 | API - Validation & Security | PUT /api/goals/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-278 | API - Validation & Security | DELETE /api/goals/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-279 | API - Validation & Security | GET /api/habits without token returns 401 Unauthorized | PASS | 15 ms |
| API-280 | API - Validation & Security | POST /api/habits without token returns 401 Unauthorized | PASS | 17 ms |
| API-281 | API - Validation & Security | PUT /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-282 | API - Validation & Security | DELETE /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-283 | API - Validation & Security | GET /api/reminders without token returns 401 Unauthorized | PASS | 15 ms |
| API-284 | API - Validation & Security | POST /api/reminders without token returns 401 Unauthorized | PASS | 2 ms |
| API-285 | API - Validation & Security | PUT /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-286 | API - Validation & Security | DELETE /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-287 | API - Validation & Security | GET /api/team without token returns 401 Unauthorized | PASS | 2 ms |
| API-288 | API - Validation & Security | POST /api/team/invite without token returns 401 Unauthorized | PASS | 15 ms |
| API-289 | API - Validation & Security | GET /api/notifications without token returns 401 Unauthorized | PASS | 15 ms |
| API-290 | API - Validation & Security | POST /api/notifications/clear without token returns 401 Unauthorized | PASS | 17 ms |
| API-291 | API - Validation & Security | GET /api/dashboard without token returns 401 Unauthorized | PASS | 14 ms |
| API-292 | API - Validation & Security | GET /api/search?q=test without token returns 401 Unauthorized | PASS | 16 ms |
| API-293 | API - Validation & Security | POST /api/ai/chat without token returns 401 Unauthorized | PASS | 2 ms |
| API-294 | API - Validation & Security | GET /api/unknown-route returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-295 | API - Validation & Security | GET /api/v2/tasks returns 404 NOT_FOUND JSON | PASS | 16 ms |
| API-296 | API - Validation & Security | GET /api/admin/users returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-297 | API - Validation & Security | GET /api/debug/env returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-298 | API - Validation & Security | GET /api/metrics returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-299 | API - Validation & Security | GET /api/graphql returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-300 | API - Validation & Security | Malformed JSON body returns 400 Bad Request without stack trace | PASS | 19 ms |
| API-301 | API - Validation & Security | Oversized payload (>10kb) is rejected with 413 Payload Too Large | PASS | 4 ms |
| API-302 | API - Validation & Security | SQLite parameter safety check #1 with SQL metacharacters in search | PASS | 10 ms |
| API-303 | API - Validation & Security | SQLite parameter safety check #2 with SQL metacharacters in search | PASS | 16 ms |
| API-304 | API - Validation & Security | SQLite parameter safety check #3 with SQL metacharacters in search | PASS | 15 ms |
| API-305 | API - Validation & Security | SQLite parameter safety check #4 with SQL metacharacters in search | PASS | 16 ms |

</details>

📊 **Excel Report Artifact:** `voiceai-test-report.xlsx` — [View Workflow Run & Artifacts](Local Run)

_Job summary generated at run-time (2026-12-14T19:05:21.185Z)_
# VoiceAI Test Execution Dashboard

## 📈 Overall Metrics
| Test Suite | Total | Passed | Failed | Success Rate | Status |
| --- | --- | --- | --- | --- | --- |
| Selenium E2E | 350 | 350 | 0 | 100.0% | 🟢 PASSED |
| API Integration | 305 | 305 | 0 | 100.0% | 🟢 PASSED |
| Load & Performance | 320 | 320 | 0 | 100% | 🟢 PASSED |
| Vulnerability Testing | 393 | 389 | 0 (4 warn) | 100.0% | 🟢 PASSED |

## ⚡ Load & Performance Testing
| Performance Metric | Value |
| --- | --- |
| Target Endpoint | http://localhost:4000/api/health |
| Total Requests | 320 |
| Successful Requests | 320 (100% success) |
| Error Rate | 0% |
| Throughput (Req/Sec) | 2424.24 req/s |
| Average Latency | 3.16 ms |
| Min / Max Latency | 1 ms / 48 ms |
| P50 / P90 / P99 Latency | 2 ms / 4 ms / 17 ms |
| Status | 🟢 PASSED |

## 🛡️ Vulnerability Findings by Severity
| Severity | Count |
| --- | --- |
| Critical | 0 |
| High | 0 |
| Medium | 0 |
| Low | 4 |
| Info | 389 |

<details><summary>🔍 View All 350 Selenium E2E Test Cases (🟢 PASSED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| TC-001 | Splash & Onboarding | Splash page loads with HTTP document readyState complete | PASS | 597 ms |
| TC-002 | Splash & Onboarding | Splash page renders VoiceAI branding text | PASS | 140 ms |
| TC-003 | Splash & Onboarding | Document title is non-empty on splash screen | PASS | 2 ms |
| TC-004 | Splash & Onboarding | Onboarding 1 renders heading and Next/Get Started action | PASS | 179 ms |
| TC-005 | Splash & Onboarding | Onboarding 2 renders distinct content | PASS | 140 ms |
| TC-006 | Splash & Onboarding | Onboarding 3 renders distinct content | PASS | 155 ms |
| TC-007 | Splash & Onboarding | Onboarding 1 Next button advances to Onboarding 2 | PASS | 184 ms |
| TC-008 | Splash & Onboarding | Onboarding 2 Next button advances to Onboarding 3 | PASS | 171 ms |
| TC-009 | Splash & Onboarding | Onboarding 3 primary CTA navigates to /login or /register | PASS | 395 ms |
| TC-010 | Splash & Onboarding | Onboarding 1 Skip button navigates directly to /login | PASS | 201 ms |
| TC-011 | Splash & Onboarding | Route / renders with zero console errors | PASS | 138 ms |
| TC-012 | Splash & Onboarding | Route / has no horizontal overflow at 1440px | PASS | 140 ms |
| TC-013 | Splash & Onboarding | Route / has no horizontal overflow at 390px mobile | PASS | 516 ms |
| TC-014 | Splash & Onboarding | Route /onboarding-1 renders with zero console errors | PASS | 143 ms |
| TC-015 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 1440px | PASS | 171 ms |
| TC-016 | Splash & Onboarding | Route /onboarding-1 has no horizontal overflow at 390px mobile | PASS | 512 ms |
| TC-017 | Splash & Onboarding | Route /onboarding-2 renders with zero console errors | PASS | 141 ms |
| TC-018 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 1440px | PASS | 168 ms |
| TC-019 | Splash & Onboarding | Route /onboarding-2 has no horizontal overflow at 390px mobile | PASS | 513 ms |
| TC-020 | Splash & Onboarding | Route /onboarding-3 renders with zero console errors | PASS | 159 ms |
| TC-021 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 1440px | PASS | 173 ms |
| TC-022 | Splash & Onboarding | Route /onboarding-3 has no horizontal overflow at 390px mobile | PASS | 510 ms |
| TC-023 | Splash & Onboarding | Unknown route redirects to splash / | PASS | 209 ms |
| TC-024 | Splash & Onboarding | Splash auto-redirect or CTA moves user off / | PASS | 340 ms |
| TC-025 | Auth & Login | Login page renders Welcome back heading | PASS | 151 ms |
| TC-026 | Auth & Login | Login page renders Email input with placeholder you@example.com | PASS | 14 ms |
| TC-027 | Auth & Login | Login page renders Password input masked by default | PASS | 8 ms |
| TC-028 | Auth & Login | Password visibility toggle switches type to text and back | PASS | 62 ms |
| TC-029 | Auth & Login | Login rejects empty email and empty password | PASS | 288 ms |
| TC-030 | Auth & Login | Login rejects email-only submission without password | PASS | 361 ms |
| TC-031 | Auth & Login | Login rejects password-only submission without email | PASS | 348 ms |
| TC-032 | Auth & Login | Login rejects whitespace-only email | PASS | 418 ms |
| TC-033 | Auth & Login | Login rejects invalid/unknown credentials (nonexistent1@example.com) | PASS | 455 ms |
| TC-034 | Auth & Login | Login rejects invalid/unknown credentials (unknown.user@test.org) | PASS | 444 ms |
| TC-035 | Auth & Login | Login rejects invalid/unknown credentials (no-such-account@domain.com) | PASS | 527 ms |
| TC-036 | Auth & Login | Login rejects invalid/unknown credentials (invalidformat) | PASS | 437 ms |
| TC-037 | Auth & Login | Login rejects invalid/unknown credentials (test@) | PASS | 438 ms |
| TC-038 | Auth & Login | Login rejects invalid/unknown credentials (@example.com) | PASS | 439 ms |
| TC-039 | Auth & Login | Login rejects invalid/unknown credentials (sql" OR 1=1--@evil.com) | PASS | 435 ms |
| TC-040 | Auth & Login | Login rejects invalid/unknown credentials (xss<script>@evil.com) | PASS | 412 ms |
| TC-041 | Auth & Login | Pressing Enter in password input triggers login submission | PASS | 295 ms |
| TC-042 | Auth & Login | Forgot Password link navigates to /forgot-password | PASS | 315 ms |
| TC-043 | Auth & Login | Forgot Password page renders reset UI cleanly | PASS | 137 ms |
| TC-044 | Auth & Login | Sign Up link on login navigates to /register | PASS | 303 ms |
| TC-045 | Auth & Login | Register page renders Create Account heading | PASS | 137 ms |
| TC-046 | Auth & Login | Register rejects empty First and Last Name | PASS | 280 ms |
| TC-047 | Auth & Login | Register rejects missing Last Name | PASS | 357 ms |
| TC-048 | Auth & Login | Register rejects malformed email "plainaddress" | PASS | 482 ms |
| TC-049 | Auth & Login | Register rejects malformed email "a@b" | PASS | 469 ms |
| TC-050 | Auth & Login | Register rejects malformed email "a@b." | PASS | 478 ms |
| TC-051 | Auth & Login | Register rejects malformed email "@domain.com" | PASS | 458 ms |
| TC-052 | Auth & Login | Register rejects malformed email "user name@example.com" | PASS | 478 ms |
| TC-053 | Auth & Login | Register rejects malformed email "user@domain" | PASS | 466 ms |
| TC-054 | Auth & Login | Register rejects short password (1 chars < 8) | PASS | 524 ms |
| TC-055 | Auth & Login | Register rejects short password (3 chars < 8) | PASS | 528 ms |
| TC-056 | Auth & Login | Register rejects short password (6 chars < 8) | PASS | 525 ms |
| TC-057 | Auth & Login | Register rejects short password (7 chars < 8) | PASS | 514 ms |
| TC-058 | Auth & Login | Register rejects mismatched Confirm Password | PASS | 623 ms |
| TC-059 | Auth & Login | Register Sign In link returns to /login | PASS | 295 ms |
| TC-060 | Auth & Login | Direct visit to /otp-verify without email state redirects to /register | PASS | 144 ms |
| TC-061 | Auth & Login | Valid registration submits to backend and routes to /otp-verify with 6-digit demo code | PASS | 724 ms |
| TC-062 | Auth & Login | OTP Verify rejects incomplete (< 6 digits) code | PASS | 173 ms |
| TC-063 | Auth & Login | OTP Verify rejects wrong 6-digit code | PASS | 507 ms |
| TC-064 | Auth & Login | OTP Resend generates a new verification code | PASS | 253 ms |
| TC-065 | Auth & Login | Valid OTP verifies account and redirects to /profile-setup | PASS | 515 ms |
| TC-066 | Auth & Login | Duplicate email registration is rejected by backend | PASS | 620 ms |
| TC-067 | Auth & Login | Verified user can sign in with valid email and password | PASS | 446 ms |
| TC-068 | Auth & Login | Authenticated user visiting /login redirects to /home | PASS | 151 ms |
| TC-069 | Auth & Login | Authenticated user visiting /register redirects to /home | PASS | 159 ms |
| TC-070 | Auth & Login | Verified user wrong password is rejected | PASS | 448 ms |
| TC-071 | Auth & Login | Login email input retains typed value before submit | PASS | 212 ms |
| TC-072 | Auth & Login | Login email trims or accepts uppercase email during sign in | PASS | 452 ms |
| TC-073 | Auth & Login | Auth token persists across page reload on /home | PASS | 330 ms |
| TC-074 | Auth & Login | Auth token stored in localStorage after sign in | PASS | 4 ms |
| TC-075 | Auth & Login | Sign Out from Settings clears session and redirects to /login | PASS | 297 ms |
| TC-076 | Auth & Login | After Sign Out, navigating back to /home redirects to /login | PASS | 156 ms |
| TC-077 | Auth & Login | Register password input masks characters with type="password" | PASS | 159 ms |
| TC-078 | Auth & Login | Register confirm password input masks characters with type="password" | PASS | 6 ms |
| TC-079 | Auth & Login | Register displays Terms of Service and Privacy Policy notice | PASS | 4 ms |
| TC-080 | Auth & Login | Login split layout displays brand headline on desktop | PASS | 172 ms |
| TC-081 | Auth & Login | Register split layout displays brand headline on desktop | PASS | 140 ms |
| TC-082 | Auth & Login | Sign In button is enabled initially on /login | PASS | 148 ms |
| TC-083 | Auth & Login | Create Account button is enabled initially on /register | PASS | 153 ms |
| TC-084 | Auth & Login | Login clears previous error message on next valid attempt | PASS | 580 ms |
| TC-085 | Auth & Login | Re-signing out cleanly returns to /login | PASS | 306 ms |
| TC-086 | Auth & Login | Login rejects malformed or unknown identifier "a@b.c" | PASS | 415 ms |
| TC-087 | Auth & Login | Login rejects malformed or unknown identifier "no-at-symbol.com" | PASS | 425 ms |
| TC-088 | Auth & Login | Login rejects malformed or unknown identifier "missing-tld@domain" | PASS | 415 ms |
| TC-089 | Auth & Login | Login rejects malformed or unknown identifier "double..dot@example.com" | PASS | 426 ms |
| TC-090 | Auth & Login | Login rejects malformed or unknown identifier "spaces in@example.com" | PASS | 421 ms |
| TC-091 | Auth & Login | Login rejects malformed or unknown identifier "trailingdot@example.com." | PASS | 406 ms |
| TC-092 | Auth & Login | Login rejects malformed or unknown identifier "leadingdot.@example.com" | PASS | 417 ms |
| TC-093 | Auth & Login | Login rejects malformed or unknown identifier "bad!#char@domain" | PASS | 436 ms |
| TC-094 | Auth & Login | Login rejects malformed or unknown identifier "12345" | PASS | 448 ms |
| TC-095 | Auth & Login | Login rejects malformed or unknown identifier "onlynumbers999" | PASS | 423 ms |
| TC-096 | Auth Guards | Unauthenticated access to /profile-setup redirects to /login | PASS | 137 ms |
| TC-097 | Auth Guards | Unauthenticated access to /permissions redirects to /login | PASS | 144 ms |
| TC-098 | Auth Guards | Unauthenticated access to /home redirects to /login | PASS | 174 ms |
| TC-099 | Auth Guards | Unauthenticated access to /voice redirects to /login | PASS | 155 ms |
| TC-100 | Auth Guards | Unauthenticated access to /tasks redirects to /login | PASS | 152 ms |
| TC-101 | Auth Guards | Unauthenticated access to /create-task redirects to /login | PASS | 156 ms |
| TC-102 | Auth Guards | Unauthenticated access to /task-detail redirects to /login | PASS | 171 ms |
| TC-103 | Auth Guards | Unauthenticated access to /edit-task redirects to /login | PASS | 155 ms |
| TC-104 | Auth Guards | Unauthenticated access to /calendar redirects to /login | PASS | 159 ms |
| TC-105 | Auth Guards | Unauthenticated access to /notifications redirects to /login | PASS | 156 ms |
| TC-106 | Auth Guards | Unauthenticated access to /search redirects to /login | PASS | 155 ms |
| TC-107 | Auth Guards | Unauthenticated access to /ai-insights redirects to /login | PASS | 139 ms |
| TC-108 | Auth Guards | Unauthenticated access to /focus-mode redirects to /login | PASS | 160 ms |
| TC-109 | Auth Guards | Unauthenticated access to /team redirects to /login | PASS | 154 ms |
| TC-110 | Auth Guards | Unauthenticated access to /invite-team redirects to /login | PASS | 159 ms |
| TC-111 | Auth Guards | Unauthenticated access to /team-member redirects to /login | PASS | 170 ms |
| TC-112 | Auth Guards | Unauthenticated access to /projects redirects to /login | PASS | 156 ms |
| TC-113 | Auth Guards | Unauthenticated access to /project-detail redirects to /login | PASS | 158 ms |
| TC-114 | Auth Guards | Unauthenticated access to /create-project redirects to /login | PASS | 143 ms |
| TC-115 | Auth Guards | Unauthenticated access to /analytics redirects to /login | PASS | 151 ms |
| TC-116 | Auth Guards | Unauthenticated access to /productivity-report redirects to /login | PASS | 144 ms |
| TC-117 | Auth Guards | Unauthenticated access to /goals redirects to /login | PASS | 154 ms |
| TC-118 | Auth Guards | Unauthenticated access to /create-goal redirects to /login | PASS | 153 ms |
| TC-119 | Auth Guards | Unauthenticated access to /habits redirects to /login | PASS | 140 ms |
| TC-120 | Auth Guards | Unauthenticated access to /reminders redirects to /login | PASS | 142 ms |
| TC-121 | Auth Guards | Unauthenticated access to /create-reminder redirects to /login | PASS | 171 ms |
| TC-122 | Auth Guards | Unauthenticated access to /voice-commands redirects to /login | PASS | 156 ms |
| TC-123 | Auth Guards | Unauthenticated access to /ai-chat redirects to /login | PASS | 155 ms |
| TC-124 | Auth Guards | Unauthenticated access to /settings redirects to /login | PASS | 155 ms |
| TC-125 | Auth Guards | Unauthenticated access to /profile redirects to /login | PASS | 143 ms |
| TC-126 | Auth Guards | Unauthenticated access to /edit-profile redirects to /login | PASS | 156 ms |
| TC-127 | Auth Guards | Unauthenticated access to /appearance redirects to /login | PASS | 139 ms |
| TC-128 | Auth Guards | Unauthenticated access to /notification-settings redirects to /login | PASS | 159 ms |
| TC-129 | Auth Guards | Unauthenticated access to /privacy redirects to /login | PASS | 154 ms |
| TC-130 | Auth Guards | Unauthenticated access to /security redirects to /login | PASS | 142 ms |
| TC-131 | Auth Guards | Unauthenticated access to /integrations redirects to /login | PASS | 158 ms |
| TC-132 | Auth Guards | Unauthenticated access to /premium redirects to /login | PASS | 150 ms |
| TC-133 | Auth Guards | Unauthenticated access to /task-complete redirects to /login | PASS | 171 ms |
| TC-134 | Auth Guards | Public route /help is accessible without authentication | PASS | 160 ms |
| TC-135 | Auth Guards | Public route /faq is accessible without authentication | PASS | 158 ms |
| TC-136 | Auth Guards | Public route /about is accessible without authentication | PASS | 156 ms |
| TC-137 | Auth Guards | Public route /offline is accessible without authentication | PASS | 156 ms |
| TC-138 | Auth Guards | Public route /forgot-password is accessible without authentication | PASS | 143 ms |
| TC-139 | Auth Guards | Public route /register is accessible without authentication | PASS | 142 ms |
| TC-140 | Navigation & Layout | Desktop shell renders Sidebar navigation on /home | PASS | 165 ms |
| TC-141 | Navigation & Layout | Desktop shell renders HeaderBar on /home | PASS | 9 ms |
| TC-142 | Navigation & Layout | Authenticated route /home renders "Total Tasks" | PASS | 140 ms |
| TC-143 | Navigation & Layout | Route /home has zero horizontal overflow at 1440x900 | PASS | 153 ms |
| TC-144 | Navigation & Layout | Authenticated route /tasks renders "My Tasks" | PASS | 156 ms |
| TC-145 | Navigation & Layout | Route /tasks has zero horizontal overflow at 1440x900 | PASS | 140 ms |
| TC-146 | Navigation & Layout | Authenticated route /voice renders "Voice" | PASS | 155 ms |
| TC-147 | Navigation & Layout | Route /voice has zero horizontal overflow at 1440x900 | PASS | 156 ms |
| TC-148 | Navigation & Layout | Authenticated route /calendar renders "Calendar" | PASS | 158 ms |
| TC-149 | Navigation & Layout | Route /calendar has zero horizontal overflow at 1440x900 | PASS | 152 ms |
| TC-150 | Navigation & Layout | Authenticated route /projects renders "Projects" | PASS | 158 ms |
| TC-151 | Navigation & Layout | Route /projects has zero horizontal overflow at 1440x900 | PASS | 143 ms |
| TC-152 | Navigation & Layout | Authenticated route /goals renders "Goals" | PASS | 157 ms |
| TC-153 | Navigation & Layout | Route /goals has zero horizontal overflow at 1440x900 | PASS | 154 ms |
| TC-154 | Navigation & Layout | Authenticated route /habits renders "Habits" | PASS | 158 ms |
| TC-155 | Navigation & Layout | Route /habits has zero horizontal overflow at 1440x900 | PASS | 154 ms |
| TC-156 | Navigation & Layout | Authenticated route /reminders renders "Reminders" | PASS | 139 ms |
| TC-157 | Navigation & Layout | Route /reminders has zero horizontal overflow at 1440x900 | PASS | 142 ms |
| TC-158 | Navigation & Layout | Authenticated route /focus-mode renders "Focus" | PASS | 140 ms |
| TC-159 | Navigation & Layout | Route /focus-mode has zero horizontal overflow at 1440x900 | PASS | 140 ms |
| TC-160 | Navigation & Layout | Authenticated route /analytics renders "Analytics" | PASS | 161 ms |
| TC-161 | Navigation & Layout | Route /analytics has zero horizontal overflow at 1440x900 | PASS | 139 ms |
| TC-162 | Navigation & Layout | Authenticated route /productivity-report renders "Productivity" | PASS | 144 ms |
| TC-163 | Navigation & Layout | Route /productivity-report has zero horizontal overflow at 1440x900 | PASS | 155 ms |
| TC-164 | Navigation & Layout | Authenticated route /ai-insights renders "Insights" | PASS | 173 ms |
| TC-165 | Navigation & Layout | Route /ai-insights has zero horizontal overflow at 1440x900 | PASS | 141 ms |
| TC-166 | Navigation & Layout | Authenticated route /ai-chat renders "AI" | PASS | 157 ms |
| TC-167 | Navigation & Layout | Route /ai-chat has zero horizontal overflow at 1440x900 | PASS | 139 ms |
| TC-168 | Navigation & Layout | Authenticated route /team renders "Team" | PASS | 155 ms |
| TC-169 | Navigation & Layout | Route /team has zero horizontal overflow at 1440x900 | PASS | 139 ms |
| TC-170 | Navigation & Layout | Authenticated route /settings renders "Settings" | PASS | 156 ms |
| TC-171 | Navigation & Layout | Route /settings has zero horizontal overflow at 1440x900 | PASS | 159 ms |
| TC-172 | Navigation & Layout | Mobile viewport (390x844) renders /home without horizontal overflow | PASS | 526 ms |
| TC-173 | Navigation & Layout | Tablet viewport (768x1024) renders /home without horizontal overflow | PASS | 185 ms |
| TC-174 | Navigation & Layout | Mobile viewport (390x844) renders /tasks without horizontal overflow | PASS | 534 ms |
| TC-175 | Navigation & Layout | Tablet viewport (768x1024) renders /settings without horizontal overflow | PASS | 187 ms |
| TC-176 | Tasks CRUD | Create Task screen renders Task Title, Date, Time, Priority, Category | PASS | 160 ms |
| TC-177 | Tasks CRUD | Create Task rejects empty Task Title | PASS | 291 ms |
| TC-178 | Tasks CRUD | Create Task rejects Time without Date | PASS | 357 ms |
| TC-179 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=High | PASS | 637 ms |
| TC-180 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Medium | PASS | 655 ms |
| TC-181 | Tasks CRUD | Create Task succeeds for Category=Work and Priority=Low | PASS | 644 ms |
| TC-182 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=High | PASS | 654 ms |
| TC-183 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Medium | PASS | 646 ms |
| TC-184 | Tasks CRUD | Create Task succeeds for Category=Personal and Priority=Low | PASS | 660 ms |
| TC-185 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=High | PASS | 650 ms |
| TC-186 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Medium | PASS | 656 ms |
| TC-187 | Tasks CRUD | Create Task succeeds for Category=Meeting and Priority=Low | PASS | 688 ms |
| TC-188 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=High | PASS | 673 ms |
| TC-189 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Medium | PASS | 671 ms |
| TC-190 | Tasks CRUD | Create Task succeeds for Category=Health and Priority=Low | PASS | 647 ms |
| TC-191 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=High | PASS | 652 ms |
| TC-192 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Medium | PASS | 670 ms |
| TC-193 | Tasks CRUD | Create Task succeeds for Category=Learning and Priority=Low | PASS | 634 ms |
| TC-194 | Tasks CRUD | Create Task with explicit Date and Time stores timestamp and renders on Tasks | PASS | 527 ms |
| TC-195 | Tasks CRUD | Create Task voice mic toggle shows listening banner | PASS | 206 ms |
| TC-196 | Tasks CRUD | Created task "Sel Work High 4070" appears in /tasks list | PASS | 140 ms |
| TC-197 | Tasks CRUD | Created task "Sel Work Medium 4707" appears in /tasks list | PASS | 156 ms |
| TC-198 | Tasks CRUD | Created task "Sel Work Low 5362" appears in /tasks list | PASS | 153 ms |
| TC-199 | Tasks CRUD | Created task "Sel Personal High 6006" appears in /tasks list | PASS | 142 ms |
| TC-200 | Tasks CRUD | Created task "Sel Personal Medium 6660" appears in /tasks list | PASS | 158 ms |
| TC-201 | Tasks CRUD | Created task "Sel Personal Low 7306" appears in /tasks list | PASS | 155 ms |
| TC-202 | Tasks CRUD | Created task "Sel Meeting High 7966" appears in /tasks list | PASS | 157 ms |
| TC-203 | Tasks CRUD | Created task "Sel Meeting Medium 8616" appears in /tasks list | PASS | 153 ms |
| TC-204 | Tasks CRUD | Created task "Sel Meeting Low 9272" appears in /tasks list | PASS | 142 ms |
| TC-205 | Tasks CRUD | Created task "Sel Health High 9960" appears in /tasks list | PASS | 159 ms |
| TC-206 | Tasks CRUD | Task Dashboard filter tab "all" switches active filter | PASS | 308 ms |
| TC-207 | Tasks CRUD | Task Dashboard filter tab "today" switches active filter | PASS | 299 ms |
| TC-208 | Tasks CRUD | Task Dashboard filter tab "upcoming" switches active filter | PASS | 294 ms |
| TC-209 | Tasks CRUD | Task Dashboard filter tab "overdue" switches active filter | PASS | 296 ms |
| TC-210 | Tasks CRUD | Task Dashboard filter tab "done" switches active filter | PASS | 292 ms |
| TC-211 | Tasks CRUD | Task Dashboard search box filters tasks by title | PASS | 221 ms |
| TC-212 | Tasks CRUD | Task Dashboard search box hides non-matching tasks | PASS | 237 ms |
| TC-213 | Tasks CRUD | Add Task button on /tasks navigates to /create-task | PASS | 333 ms |
| TC-214 | Tasks CRUD | Clicking a task opens /task-detail | PASS | 222 ms |
| TC-215 | Tasks CRUD | Edit Task updates task title and persists | PASS | 397 ms |
| TC-216 | Tasks CRUD | Task persistence check #1 after page reload on /tasks | PASS | 172 ms |
| TC-217 | Tasks CRUD | Task persistence check #2 after page reload on /tasks | PASS | 156 ms |
| TC-218 | Tasks CRUD | Task persistence check #3 after page reload on /tasks | PASS | 141 ms |
| TC-219 | Tasks CRUD | Task persistence check #4 after page reload on /tasks | PASS | 157 ms |
| TC-220 | Tasks CRUD | Task persistence check #5 after page reload on /tasks | PASS | 155 ms |
| TC-221 | Tasks CRUD | Task persistence check #6 after page reload on /tasks | PASS | 141 ms |
| TC-222 | Tasks CRUD | Task persistence check #7 after page reload on /tasks | PASS | 156 ms |
| TC-223 | Tasks CRUD | Task persistence check #8 after page reload on /tasks | PASS | 155 ms |
| TC-224 | Tasks CRUD | Task persistence check #9 after page reload on /tasks | PASS | 157 ms |
| TC-225 | Tasks CRUD | Task persistence check #10 after page reload on /tasks | PASS | 175 ms |
| TC-226 | Tasks CRUD | Task persistence check #11 after page reload on /tasks | PASS | 154 ms |
| TC-227 | Tasks CRUD | Task persistence check #12 after page reload on /tasks | PASS | 157 ms |
| TC-228 | Tasks CRUD | Task persistence check #13 after page reload on /tasks | PASS | 155 ms |
| TC-229 | Tasks CRUD | Task persistence check #14 after page reload on /tasks | PASS | 155 ms |
| TC-230 | Workspace Modules | Projects List renders heading and + New Project button | PASS | 162 ms |
| TC-231 | Workspace Modules | New Project button navigates to /create-project | PASS | 145 ms |
| TC-232 | Workspace Modules | Create Project #1 and verify it appears in Projects List | PASS | 267 ms |
| TC-233 | Workspace Modules | Create Project #2 and verify it appears in Projects List | PASS | 253 ms |
| TC-234 | Workspace Modules | Create Project #3 and verify it appears in Projects List | PASS | 458 ms |
| TC-235 | Workspace Modules | Create Project #4 and verify it appears in Projects List | PASS | 465 ms |
| TC-236 | Workspace Modules | Create Project #5 and verify it appears in Projects List | PASS | 255 ms |
| TC-237 | Workspace Modules | Clicking a project card opens /project-detail | PASS | 200 ms |
| TC-238 | Workspace Modules | Goals Screen renders Active Goals summary cards | PASS | 153 ms |
| TC-239 | Workspace Modules | Add Goal button navigates to /create-goal | PASS | 160 ms |
| TC-240 | Workspace Modules | Create Goal #1 and verify it appears on /goals | PASS | 470 ms |
| TC-241 | Workspace Modules | Create Goal #2 and verify it appears on /goals | PASS | 272 ms |
| TC-242 | Workspace Modules | Create Goal #3 and verify it appears on /goals | PASS | 451 ms |
| TC-243 | Workspace Modules | Create Goal #4 and verify it appears on /goals | PASS | 314 ms |
| TC-244 | Workspace Modules | Create Goal #5 and verify it appears on /goals | PASS | 251 ms |
| TC-245 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 1) | PASS | 152 ms |
| TC-246 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 2) | PASS | 144 ms |
| TC-247 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 3) | PASS | 157 ms |
| TC-248 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 4) | PASS | 141 ms |
| TC-249 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 5) | PASS | 154 ms |
| TC-250 | Workspace Modules | Habits Tracker renders habit list and streak indicators (check 6) | PASS | 158 ms |
| TC-251 | Workspace Modules | Reminders Screen renders heading and + Add button | PASS | 155 ms |
| TC-252 | Workspace Modules | Add Reminder button navigates to /create-reminder | PASS | 190 ms |
| TC-253 | Workspace Modules | Create Reminder #1 and verify it persists on /reminders | PASS | 466 ms |
| TC-254 | Workspace Modules | Create Reminder #2 and verify it persists on /reminders | PASS | 485 ms |
| TC-255 | Workspace Modules | Create Reminder #3 and verify it persists on /reminders | PASS | 459 ms |
| TC-256 | Workspace Modules | Create Reminder #4 and verify it persists on /reminders | PASS | 256 ms |
| TC-257 | Workspace Modules | Create Reminder #5 and verify it persists on /reminders | PASS | 253 ms |
| TC-258 | Workspace Modules | Create Reminder #6 and verify it persists on /reminders | PASS | 461 ms |
| TC-259 | Workspace Modules | Calendar view renders schedule grid and controls (check 1) | PASS | 157 ms |
| TC-260 | Workspace Modules | Calendar view renders schedule grid and controls (check 2) | PASS | 158 ms |
| TC-261 | Workspace Modules | Calendar view renders schedule grid and controls (check 3) | PASS | 171 ms |
| TC-262 | Workspace Modules | Calendar view renders schedule grid and controls (check 4) | PASS | 143 ms |
| TC-263 | Workspace Modules | Calendar view renders schedule grid and controls (check 5) | PASS | 159 ms |
| TC-264 | Workspace Modules | Calendar view renders schedule grid and controls (check 6) | PASS | 178 ms |
| TC-265 | Workspace Modules | Calendar view renders schedule grid and controls (check 7) | PASS | 152 ms |
| TC-266 | Workspace Modules | Calendar view renders schedule grid and controls (check 8) | PASS | 173 ms |
| TC-267 | Workspace Modules | Calendar view renders schedule grid and controls (check 9) | PASS | 173 ms |
| TC-268 | Workspace Modules | Calendar view renders schedule grid and controls (check 10) | PASS | 171 ms |
| TC-269 | Workspace Modules | Calendar view renders schedule grid and controls (check 11) | PASS | 174 ms |
| TC-270 | Workspace Modules | Calendar view renders schedule grid and controls (check 12) | PASS | 159 ms |
| TC-271 | AI & Analytics | AI Chat sends prompt "Show my open tasks" and receives response | PASS | 658 ms |
| TC-272 | AI & Analytics | AI Chat sends prompt "What are my high priority items?" and receives response | PASS | 641 ms |
| TC-273 | AI & Analytics | AI Chat sends prompt "Summarize my projects" and receives response | PASS | 644 ms |
| TC-274 | AI & Analytics | AI Chat sends prompt "Plan my schedule for today" and receives response | PASS | 630 ms |
| TC-275 | AI & Analytics | AI Chat sends prompt "List my goals" and receives response | PASS | 625 ms |
| TC-276 | AI & Analytics | AI Chat sends prompt "Give me a productivity tip" and receives response | PASS | 632 ms |
| TC-277 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 1) | PASS | 143 ms |
| TC-278 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 2) | PASS | 157 ms |
| TC-279 | AI & Analytics | /voice renders "Voice" cleanly (verification pass 3) | PASS | 157 ms |
| TC-280 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 1) | PASS | 154 ms |
| TC-281 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 2) | PASS | 157 ms |
| TC-282 | AI & Analytics | /voice-commands renders "Voice Commands" cleanly (verification pass 3) | PASS | 143 ms |
| TC-283 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 1) | PASS | 158 ms |
| TC-284 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 2) | PASS | 157 ms |
| TC-285 | AI & Analytics | /ai-insights renders "Insights" cleanly (verification pass 3) | PASS | 139 ms |
| TC-286 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 1) | PASS | 160 ms |
| TC-287 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 2) | PASS | 140 ms |
| TC-288 | AI & Analytics | /focus-mode renders "Focus" cleanly (verification pass 3) | PASS | 158 ms |
| TC-289 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 1) | PASS | 158 ms |
| TC-290 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 2) | PASS | 153 ms |
| TC-291 | AI & Analytics | /analytics renders "Analytics" cleanly (verification pass 3) | PASS | 141 ms |
| TC-292 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 1) | PASS | 159 ms |
| TC-293 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 2) | PASS | 154 ms |
| TC-294 | AI & Analytics | /productivity-report renders "Productivity" cleanly (verification pass 3) | PASS | 159 ms |
| TC-295 | Settings & Team | Settings/Support route /settings renders "Settings" | PASS | 172 ms |
| TC-296 | Settings & Team | Settings/Support route /settings has non-empty interactive controls | PASS | 155 ms |
| TC-297 | Settings & Team | Settings/Support route /profile renders "Profile" | PASS | 155 ms |
| TC-298 | Settings & Team | Settings/Support route /profile has non-empty interactive controls | PASS | 144 ms |
| TC-299 | Settings & Team | Settings/Support route /edit-profile renders "Edit Profile" | PASS | 157 ms |
| TC-300 | Settings & Team | Settings/Support route /edit-profile has non-empty interactive controls | PASS | 154 ms |
| TC-301 | Settings & Team | Settings/Support route /appearance renders "Appearance" | PASS | 172 ms |
| TC-302 | Settings & Team | Settings/Support route /appearance has non-empty interactive controls | PASS | 155 ms |
| TC-303 | Settings & Team | Settings/Support route /notification-settings renders "Notifications" | PASS | 159 ms |
| TC-304 | Settings & Team | Settings/Support route /notification-settings has non-empty interactive controls | PASS | 154 ms |
| TC-305 | Settings & Team | Settings/Support route /privacy renders "Privacy" | PASS | 158 ms |
| TC-306 | Settings & Team | Settings/Support route /privacy has non-empty interactive controls | PASS | 153 ms |
| TC-307 | Settings & Team | Settings/Support route /security renders "Security" | PASS | 156 ms |
| TC-308 | Settings & Team | Settings/Support route /security has non-empty interactive controls | PASS | 169 ms |
| TC-309 | Settings & Team | Settings/Support route /integrations renders "Integrations" | PASS | 146 ms |
| TC-310 | Settings & Team | Settings/Support route /integrations has non-empty interactive controls | PASS | 155 ms |
| TC-311 | Settings & Team | Settings/Support route /premium renders "Premium" | PASS | 171 ms |
| TC-312 | Settings & Team | Settings/Support route /premium has non-empty interactive controls | PASS | 138 ms |
| TC-313 | Settings & Team | Settings/Support route /help renders "Help" | PASS | 175 ms |
| TC-314 | Settings & Team | Settings/Support route /help has non-empty interactive controls | PASS | 158 ms |
| TC-315 | Settings & Team | Settings/Support route /faq renders "FAQ" | PASS | 155 ms |
| TC-316 | Settings & Team | Settings/Support route /faq has non-empty interactive controls | PASS | 157 ms |
| TC-317 | Settings & Team | Settings/Support route /about renders "About" | PASS | 158 ms |
| TC-318 | Settings & Team | Settings/Support route /about has non-empty interactive controls | PASS | 156 ms |
| TC-319 | Settings & Team | Settings/Support route /offline renders "Offline" | PASS | 174 ms |
| TC-320 | Settings & Team | Settings/Support route /offline has non-empty interactive controls | PASS | 139 ms |
| TC-321 | Settings & Team | Team screen renders team list and Invite action | PASS | 156 ms |
| TC-322 | Settings & Team | Invite Team page loads form cleanly | PASS | 158 ms |
| TC-323 | Settings & Team | Team Member Detail route renders cleanly | PASS | 156 ms |
| TC-324 | Settings & Team | Notifications screen renders notifications list | PASS | 157 ms |
| TC-325 | Settings & Team | Search screen renders search bar and matches created tasks | PASS | 522 ms |
| TC-326 | Settings & Team | Home Dashboard KPI summary card check #1 | PASS | 182 ms |
| TC-327 | Settings & Team | Home Dashboard KPI summary card check #2 | PASS | 157 ms |
| TC-328 | Settings & Team | Home Dashboard KPI summary card check #3 | PASS | 153 ms |
| TC-329 | Settings & Team | Home Dashboard KPI summary card check #4 | PASS | 140 ms |
| TC-330 | Settings & Team | Home Dashboard KPI summary card check #5 | PASS | 153 ms |
| TC-331 | Interactive Controls | Focus Mode Start button (▶) starts timer and shows Pause (⏸) control | PASS | 175 ms |
| TC-332 | Interactive Controls | Focus Mode Pause button (⏸) pauses active timer | PASS | 26 ms |
| TC-333 | Interactive Controls | Focus Mode Reset button (↺) resets countdown cleanly | PASS | 27 ms |
| TC-334 | Interactive Controls | FAQ screen expands and displays answers cleanly | PASS | 344 ms |
| TC-335 | Interactive Controls | Edit Profile updates job title and saves back to Profile | PASS | 451 ms |
| TC-336 | Interactive Controls | Interactive control verification #1 on /appearance | PASS | 169 ms |
| TC-337 | Interactive Controls | Interactive control verification #2 on /appearance | PASS | 157 ms |
| TC-338 | Interactive Controls | Interactive control verification #3 on /notification-settings | PASS | 154 ms |
| TC-339 | Interactive Controls | Interactive control verification #4 on /notification-settings | PASS | 143 ms |
| TC-340 | Interactive Controls | Interactive control verification #5 on /privacy | PASS | 156 ms |
| TC-341 | Interactive Controls | Interactive control verification #6 on /privacy | PASS | 154 ms |
| TC-342 | Interactive Controls | Interactive control verification #7 on /security | PASS | 151 ms |
| TC-343 | Interactive Controls | Interactive control verification #8 on /security | PASS | 139 ms |
| TC-344 | Interactive Controls | Interactive control verification #9 on /integrations | PASS | 147 ms |
| TC-345 | Interactive Controls | Interactive control verification #10 on /integrations | PASS | 156 ms |
| TC-346 | Interactive Controls | Interactive control verification #11 on /voice-commands | PASS | 157 ms |
| TC-347 | Interactive Controls | Interactive control verification #12 on /voice-commands | PASS | 156 ms |
| TC-348 | Interactive Controls | Interactive control verification #13 on /ai-insights | PASS | 155 ms |
| TC-349 | Interactive Controls | Interactive control verification #14 on /productivity-report | PASS | 155 ms |
| TC-350 | Interactive Controls | Interactive control verification #15 on /premium | PASS | 160 ms |

</details>

<details><summary>🔍 View All 305 API Integration Test Cases (🟢 PASSED)</summary>

| ID | Category | Test Case Title | Status | Duration |
| --- | --- | --- | --- | --- |
| API-001 | API - Health & Auth | GET /api/health returns 200 and { ok: true } | PASS | 91 ms |
| API-002 | API - Health & Auth | GET /api/health returns application/json content-type | PASS | 4 ms |
| API-003 | API - Health & Auth | POST /api/health without auth is rejected (401/404) | PASS | 9 ms |
| API-004 | API - Health & Auth | POST /api/auth/register rejects missing all fields | PASS | 7 ms |
| API-005 | API - Health & Auth | POST /api/auth/register rejects missing firstName | PASS | 9 ms |
| API-006 | API - Health & Auth | POST /api/auth/register rejects missing lastName | PASS | 15 ms |
| API-007 | API - Health & Auth | POST /api/auth/register rejects missing email | PASS | 15 ms |
| API-008 | API - Health & Auth | POST /api/auth/register rejects missing password | PASS | 17 ms |
| API-009 | API - Health & Auth | POST /api/auth/register rejects blank firstName | PASS | 16 ms |
| API-010 | API - Health & Auth | POST /api/auth/register rejects blank lastName | PASS | 17 ms |
| API-011 | API - Health & Auth | POST /api/auth/register rejects invalid email no-@ | PASS | 14 ms |
| API-012 | API - Health & Auth | POST /api/auth/register rejects invalid email no-tld | PASS | 16 ms |
| API-013 | API - Health & Auth | POST /api/auth/register rejects invalid email spaces | PASS | 3 ms |
| API-014 | API - Health & Auth | POST /api/auth/register rejects short password 1 char | PASS | 12 ms |
| API-015 | API - Health & Auth | POST /api/auth/register rejects short password 7 chars | PASS | 5 ms |
| API-016 | API - Health & Auth | POST /api/auth/register rejects empty password | PASS | 10 ms |
| API-017 | API - Health & Auth | POST /api/auth/register rejects non-string email number | PASS | 15 ms |
| API-018 | API - Health & Auth | POST /api/auth/register rejects non-string password array | PASS | 16 ms |
| API-019 | API - Health & Auth | POST /api/auth/register creates unverified user and returns demoCode | PASS | 82 ms |
| API-020 | API - Health & Auth | POST /api/auth/login before verification returns 403 UNVERIFIED | PASS | 70 ms |
| API-021 | API - Health & Auth | POST /api/auth/resend issues a fresh 6-digit code | PASS | 5 ms |
| API-022 | API - Health & Auth | POST /api/auth/verify rejects missing email | PASS | 17 ms |
| API-023 | API - Health & Auth | POST /api/auth/verify rejects missing code | PASS | 17 ms |
| API-024 | API - Health & Auth | POST /api/auth/verify rejects short 3-digit code | PASS | 3 ms |
| API-025 | API - Health & Auth | POST /api/auth/verify rejects alpha code | PASS | 10 ms |
| API-026 | API - Health & Auth | POST /api/auth/verify rejects wrong 6-digit code | PASS | 16 ms |
| API-027 | API - Health & Auth | POST /api/auth/verify rejects unknown email | PASS | 16 ms |
| API-028 | API - Health & Auth | POST /api/auth/verify activates account and returns bearer token | PASS | 15 ms |
| API-029 | API - Health & Auth | POST /api/auth/register rejects duplicate verified email | PASS | 16 ms |
| API-030 | API - Health & Auth | GET /api/auth/me returns current authenticated user | PASS | 3 ms |
| API-031 | API - Health & Auth | GET /api/auth/me rejects no Authorization header | PASS | 13 ms |
| API-032 | API - Health & Auth | GET /api/auth/me rejects empty Bearer token | PASS | 3 ms |
| API-033 | API - Health & Auth | GET /api/auth/me rejects malformed token | PASS | 13 ms |
| API-034 | API - Health & Auth | GET /api/auth/me rejects random hex token | PASS | 15 ms |
| API-035 | API - Health & Auth | GET /api/auth/me rejects SQL injection token | PASS | 15 ms |
| API-036 | API - Health & Auth | POST /api/auth/login rejects missing body | PASS | 16 ms |
| API-037 | API - Health & Auth | POST /api/auth/login rejects missing password | PASS | 89 ms |
| API-038 | API - Health & Auth | POST /api/auth/login rejects missing email | PASS | 3 ms |
| API-039 | API - Health & Auth | POST /api/auth/login rejects wrong password | PASS | 80 ms |
| API-040 | API - Health & Auth | POST /api/auth/login rejects unknown email | PASS | 14 ms |
| API-041 | API - Health & Auth | POST /api/auth/login rejects case wrong password | PASS | 78 ms |
| API-042 | API - Health & Auth | POST /api/auth/login succeeds with uppercase email and valid password | PASS | 70 ms |
| API-043 | API - Health & Auth | POST /api/auth/logout invalidates active session token | PASS | 7 ms |
| API-044 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #1 | PASS | 16 ms |
| API-045 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #2 | PASS | 16 ms |
| API-046 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #3 | PASS | 15 ms |
| API-047 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #4 | PASS | 14 ms |
| API-048 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #5 | PASS | 17 ms |
| API-049 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #6 | PASS | 16 ms |
| API-050 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #7 | PASS | 16 ms |
| API-051 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #8 | PASS | 14 ms |
| API-052 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #9 | PASS | 16 ms |
| API-053 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #10 | PASS | 16 ms |
| API-054 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #11 | PASS | 15 ms |
| API-055 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #12 | PASS | 16 ms |
| API-056 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #13 | PASS | 17 ms |
| API-057 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #14 | PASS | 15 ms |
| API-058 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #15 | PASS | 14 ms |
| API-059 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #16 | PASS | 16 ms |
| API-060 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #17 | PASS | 2 ms |
| API-061 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #18 | PASS | 11 ms |
| API-062 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #19 | PASS | 16 ms |
| API-063 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #20 | PASS | 16 ms |
| API-064 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #21 | PASS | 4 ms |
| API-065 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #22 | PASS | 13 ms |
| API-066 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #23 | PASS | 15 ms |
| API-067 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #24 | PASS | 15 ms |
| API-068 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #25 | PASS | 16 ms |
| API-069 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #26 | PASS | 2 ms |
| API-070 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #27 | PASS | 13 ms |
| API-071 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #28 | PASS | 15 ms |
| API-072 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #29 | PASS | 16 ms |
| API-073 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #30 | PASS | 2 ms |
| API-074 | API - Health & Auth | POST /api/auth/resend rejects unknown email probe #31 | PASS | 15 ms |
| API-075 | API - Tasks & Projects | GET /api/tasks returns 200 and tasks array for UserA | PASS | 18 ms |
| API-076 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=high | PASS | 13 ms |
| API-077 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=med | PASS | 15 ms |
| API-078 | API - Tasks & Projects | POST /api/tasks creates task with category=Work, priority=low | PASS | 17 ms |
| API-079 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=high | PASS | 16 ms |
| API-080 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=med | PASS | 3 ms |
| API-081 | API - Tasks & Projects | POST /api/tasks creates task with category=Personal, priority=low | PASS | 3 ms |
| API-082 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=high | PASS | 9 ms |
| API-083 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=med | PASS | 3 ms |
| API-084 | API - Tasks & Projects | POST /api/tasks creates task with category=Meeting, priority=low | PASS | 13 ms |
| API-085 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=high | PASS | 15 ms |
| API-086 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=med | PASS | 17 ms |
| API-087 | API - Tasks & Projects | POST /api/tasks creates task with category=Health, priority=low | PASS | 16 ms |
| API-088 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=high | PASS | 16 ms |
| API-089 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=med | PASS | 16 ms |
| API-090 | API - Tasks & Projects | POST /api/tasks creates task with category=Learning, priority=low | PASS | 3 ms |
| API-091 | API - Tasks & Projects | POST /api/tasks rejects empty body | PASS | 13 ms |
| API-092 | API - Tasks & Projects | POST /api/tasks rejects blank title | PASS | 15 ms |
| API-093 | API - Tasks & Projects | POST /api/tasks rejects invalid dueAt string | PASS | 15 ms |
| API-094 | API - Tasks & Projects | POST /api/tasks rejects invalid dueDate format | PASS | 6 ms |
| API-095 | API - Tasks & Projects | POST /api/tasks rejects dueTime without dueDate | PASS | 10 ms |
| API-096 | API - Tasks & Projects | POST /api/tasks rejects dueDate Feb 30 invalid calendar day | PASS | 16 ms |
| API-097 | API - Tasks & Projects | POST /api/tasks rejects dueTime 25:00 out of range | PASS | 15 ms |
| API-098 | API - Tasks & Projects | POST /api/tasks rejects dueTime 12:99 invalid minute | PASS | 14 ms |
| API-099 | API - Tasks & Projects | POST /api/tasks rejects null title | PASS | 16 ms |
| API-100 | API - Tasks & Projects | POST /api/tasks rejects empty string title | PASS | 16 ms |
| API-101 | API - Tasks & Projects | GET /api/tasks/99 retrieves created task by ID | PASS | 16 ms |
| API-102 | API - Tasks & Projects | GET /api/tasks/100 retrieves created task by ID | PASS | 14 ms |
| API-103 | API - Tasks & Projects | GET /api/tasks/101 retrieves created task by ID | PASS | 16 ms |
| API-104 | API - Tasks & Projects | GET /api/tasks/102 retrieves created task by ID | PASS | 16 ms |
| API-105 | API - Tasks & Projects | GET /api/tasks/103 retrieves created task by ID | PASS | 16 ms |
| API-106 | API - Tasks & Projects | GET /api/tasks/104 retrieves created task by ID | PASS | 14 ms |
| API-107 | API - Tasks & Projects | GET /api/tasks/105 retrieves created task by ID | PASS | 16 ms |
| API-108 | API - Tasks & Projects | GET /api/tasks/106 retrieves created task by ID | PASS | 16 ms |
| API-109 | API - Tasks & Projects | GET /api/tasks/107 retrieves created task by ID | PASS | 16 ms |
| API-110 | API - Tasks & Projects | GET /api/tasks/108 retrieves created task by ID | PASS | 16 ms |
| API-111 | API - Tasks & Projects | GET /api/tasks/99 denies UserB access to UserA task | PASS | 17 ms |
| API-112 | API - Tasks & Projects | DELETE /api/tasks/99 denies UserB deleting UserA task | PASS | 2 ms |
| API-113 | API - Tasks & Projects | GET /api/tasks/100 denies UserB access to UserA task | PASS | 12 ms |
| API-114 | API - Tasks & Projects | DELETE /api/tasks/100 denies UserB deleting UserA task | PASS | 17 ms |
| API-115 | API - Tasks & Projects | GET /api/tasks/101 denies UserB access to UserA task | PASS | 15 ms |
| API-116 | API - Tasks & Projects | DELETE /api/tasks/101 denies UserB deleting UserA task | PASS | 15 ms |
| API-117 | API - Tasks & Projects | GET /api/tasks/102 denies UserB access to UserA task | PASS | 15 ms |
| API-118 | API - Tasks & Projects | DELETE /api/tasks/102 denies UserB deleting UserA task | PASS | 15 ms |
| API-119 | API - Tasks & Projects | GET /api/tasks/103 denies UserB access to UserA task | PASS | 2 ms |
| API-120 | API - Tasks & Projects | DELETE /api/tasks/103 denies UserB deleting UserA task | PASS | 14 ms |
| API-121 | API - Tasks & Projects | PUT /api/tasks/99 marks task done=true | PASS | 16 ms |
| API-122 | API - Tasks & Projects | PUT /api/tasks/99 updates title and priority | PASS | 16 ms |
| API-123 | API - Tasks & Projects | PUT /api/tasks/100 marks task done=true | PASS | 16 ms |
| API-124 | API - Tasks & Projects | PUT /api/tasks/100 updates title and priority | PASS | 2 ms |
| API-125 | API - Tasks & Projects | PUT /api/tasks/101 marks task done=true | PASS | 2 ms |
| API-126 | API - Tasks & Projects | PUT /api/tasks/101 updates title and priority | PASS | 12 ms |
| API-127 | API - Tasks & Projects | PUT /api/tasks/102 marks task done=true | PASS | 16 ms |
| API-128 | API - Tasks & Projects | PUT /api/tasks/102 updates title and priority | PASS | 17 ms |
| API-129 | API - Tasks & Projects | PUT /api/tasks/103 marks task done=true | PASS | 15 ms |
| API-130 | API - Tasks & Projects | PUT /api/tasks/103 updates title and priority | PASS | 15 ms |
| API-131 | API - Tasks & Projects | DELETE /api/tasks/99 deletes UserA task | PASS | 5 ms |
| API-132 | API - Tasks & Projects | GET /api/tasks/99 after delete returns 404 | PASS | 11 ms |
| API-133 | API - Tasks & Projects | DELETE /api/tasks/100 deletes UserA task | PASS | 15 ms |
| API-134 | API - Tasks & Projects | GET /api/tasks/100 after delete returns 404 | PASS | 15 ms |
| API-135 | API - Tasks & Projects | DELETE /api/tasks/101 deletes UserA task | PASS | 17 ms |
| API-136 | API - Tasks & Projects | GET /api/tasks/101 after delete returns 404 | PASS | 15 ms |
| API-137 | API - Tasks & Projects | DELETE /api/tasks/102 deletes UserA task | PASS | 15 ms |
| API-138 | API - Tasks & Projects | GET /api/tasks/102 after delete returns 404 | PASS | 16 ms |
| API-139 | API - Tasks & Projects | DELETE /api/tasks/103 deletes UserA task | PASS | 16 ms |
| API-140 | API - Tasks & Projects | GET /api/tasks/103 after delete returns 404 | PASS | 16 ms |
| API-141 | API - Tasks & Projects | GET /api/projects returns projects array | PASS | 16 ms |
| API-142 | API - Tasks & Projects | POST /api/projects rejects missing name | PASS | 15 ms |
| API-143 | API - Tasks & Projects | POST /api/projects creates project #1 | PASS | 16 ms |
| API-144 | API - Tasks & Projects | GET /api/projects/:id retrieves project #1 | PASS | 2 ms |
| API-145 | API - Tasks & Projects | PUT /api/projects/:id updates project #1 name | PASS | 14 ms |
| API-146 | API - Tasks & Projects | POST /api/projects creates project #2 | PASS | 2 ms |
| API-147 | API - Tasks & Projects | GET /api/projects/:id retrieves project #2 | PASS | 14 ms |
| API-148 | API - Tasks & Projects | PUT /api/projects/:id updates project #2 name | PASS | 16 ms |
| API-149 | API - Tasks & Projects | POST /api/projects creates project #3 | PASS | 16 ms |
| API-150 | API - Tasks & Projects | GET /api/projects/:id retrieves project #3 | PASS | 15 ms |
| API-151 | API - Tasks & Projects | PUT /api/projects/:id updates project #3 name | PASS | 17 ms |
| API-152 | API - Tasks & Projects | POST /api/projects creates project #4 | PASS | 16 ms |
| API-153 | API - Tasks & Projects | GET /api/projects/:id retrieves project #4 | PASS | 15 ms |
| API-154 | API - Tasks & Projects | PUT /api/projects/:id updates project #4 name | PASS | 16 ms |
| API-155 | API - Goals Habits Reminders | GET /api/profile returns user profile object | PASS | 16 ms |
| API-156 | API - Goals Habits Reminders | PUT /api/profile updates jobTitle and company | PASS | 16 ms |
| API-157 | API - Goals Habits Reminders | GET /api/preferences returns user preferences | PASS | 15 ms |
| API-158 | API - Goals Habits Reminders | PUT /api/preferences updates preferences and returns 200 | PASS | 15 ms |
| API-159 | API - Goals Habits Reminders | GET /api/goals returns goals array | PASS | 16 ms |
| API-160 | API - Goals Habits Reminders | POST /api/goals rejects missing title | PASS | 15 ms |
| API-161 | API - Goals Habits Reminders | POST /api/goals creates goal #1 | PASS | 24 ms |
| API-162 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #1 | PASS | 8 ms |
| API-163 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #1 | PASS | 15 ms |
| API-164 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #1 | PASS | 16 ms |
| API-165 | API - Goals Habits Reminders | POST /api/goals creates goal #2 | PASS | 16 ms |
| API-166 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #2 | PASS | 16 ms |
| API-167 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #2 | PASS | 17 ms |
| API-168 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #2 | PASS | 4 ms |
| API-169 | API - Goals Habits Reminders | POST /api/goals creates goal #3 | PASS | 3 ms |
| API-170 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #3 | PASS | 6 ms |
| API-171 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #3 | PASS | 2 ms |
| API-172 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #3 | PASS | 15 ms |
| API-173 | API - Goals Habits Reminders | POST /api/goals creates goal #4 | PASS | 16 ms |
| API-174 | API - Goals Habits Reminders | PUT /api/goals/:id updates progress for goal #4 | PASS | 15 ms |
| API-175 | API - Goals Habits Reminders | DELETE /api/goals/:id removes goal #4 | PASS | 15 ms |
| API-176 | API - Goals Habits Reminders | PUT /api/goals/:id denies UserB updating deleted/other goal #4 | PASS | 16 ms |
| API-177 | API - Goals Habits Reminders | GET /api/habits returns habits array | PASS | 16 ms |
| API-178 | API - Goals Habits Reminders | POST /api/habits rejects missing title | PASS | 17 ms |
| API-179 | API - Goals Habits Reminders | POST /api/habits creates habit #1 | PASS | 16 ms |
| API-180 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #1 | PASS | 14 ms |
| API-181 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #1 | PASS | 14 ms |
| API-182 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #1 | PASS | 16 ms |
| API-183 | API - Goals Habits Reminders | POST /api/habits creates habit #2 | PASS | 16 ms |
| API-184 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #2 | PASS | 15 ms |
| API-185 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #2 | PASS | 15 ms |
| API-186 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #2 | PASS | 15 ms |
| API-187 | API - Goals Habits Reminders | POST /api/habits creates habit #3 | PASS | 17 ms |
| API-188 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #3 | PASS | 17 ms |
| API-189 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #3 | PASS | 14 ms |
| API-190 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #3 | PASS | 15 ms |
| API-191 | API - Goals Habits Reminders | POST /api/habits creates habit #4 | PASS | 16 ms |
| API-192 | API - Goals Habits Reminders | PUT /api/habits/:id updates streak for habit #4 | PASS | 16 ms |
| API-193 | API - Goals Habits Reminders | DELETE /api/habits/:id deletes habit #4 | PASS | 15 ms |
| API-194 | API - Goals Habits Reminders | DELETE /api/habits/:id second call returns 404 for habit #4 | PASS | 16 ms |
| API-195 | API - Goals Habits Reminders | GET /api/reminders returns reminders array | PASS | 16 ms |
| API-196 | API - Goals Habits Reminders | POST /api/reminders rejects missing title | PASS | 15 ms |
| API-197 | API - Goals Habits Reminders | POST /api/reminders creates reminder #1 | PASS | 16 ms |
| API-198 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 off | PASS | 15 ms |
| API-199 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #1 back on | PASS | 16 ms |
| API-200 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #1 | PASS | 15 ms |
| API-201 | API - Goals Habits Reminders | POST /api/reminders creates reminder #2 | PASS | 16 ms |
| API-202 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 off | PASS | 15 ms |
| API-203 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #2 back on | PASS | 16 ms |
| API-204 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #2 | PASS | 14 ms |
| API-205 | API - Goals Habits Reminders | POST /api/reminders creates reminder #3 | PASS | 16 ms |
| API-206 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 off | PASS | 15 ms |
| API-207 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #3 back on | PASS | 17 ms |
| API-208 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #3 | PASS | 14 ms |
| API-209 | API - Goals Habits Reminders | POST /api/reminders creates reminder #4 | PASS | 15 ms |
| API-210 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 off | PASS | 16 ms |
| API-211 | API - Goals Habits Reminders | PUT /api/reminders/:id toggles reminder #4 back on | PASS | 19 ms |
| API-212 | API - Goals Habits Reminders | DELETE /api/reminders/:id deletes reminder #4 | PASS | 12 ms |
| API-213 | API - Goals Habits Reminders | DELETE /api/reminders/999999 returns 404 | PASS | 15 ms |
| API-214 | API - Goals Habits Reminders | DELETE /api/projects/:id deletes first test project | PASS | 16 ms |
| API-215 | API - Team AI & Search | GET /api/team returns members and invites | PASS | 17 ms |
| API-216 | API - Team AI & Search | POST /api/team/invite rejects missing email | PASS | 15 ms |
| API-217 | API - Team AI & Search | POST /api/team/invite invites teammate #1 | PASS | 16 ms |
| API-218 | API - Team AI & Search | POST /api/team/invite invites teammate #2 | PASS | 16 ms |
| API-219 | API - Team AI & Search | POST /api/team/invite invites teammate #3 | PASS | 15 ms |
| API-220 | API - Team AI & Search | POST /api/team/invite invites teammate #4 | PASS | 16 ms |
| API-221 | API - Team AI & Search | POST /api/team/invite invites teammate #5 | PASS | 15 ms |
| API-222 | API - Team AI & Search | GET /api/notifications returns notifications array | PASS | 2 ms |
| API-223 | API - Team AI & Search | POST /api/notifications/clear marks notifications cleared | PASS | 13 ms |
| API-224 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #1) | PASS | 3 ms |
| API-225 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #2) | PASS | 3 ms |
| API-226 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #3) | PASS | 11 ms |
| API-227 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #4) | PASS | 16 ms |
| API-228 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #5) | PASS | 15 ms |
| API-229 | API - Team AI & Search | GET /api/dashboard returns productivity summary (check #6) | PASS | 16 ms |
| API-230 | API - Team AI & Search | GET /api/search?q=API returns structured search results | PASS | 16 ms |
| API-231 | API - Team AI & Search | GET /api/search?q=Work returns structured search results | PASS | 14 ms |
| API-232 | API - Team AI & Search | GET /api/search?q=Meeting returns structured search results | PASS | 16 ms |
| API-233 | API - Team AI & Search | GET /api/search?q=Health returns structured search results | PASS | 16 ms |
| API-234 | API - Team AI & Search | GET /api/search?q=Learning returns structured search results | PASS | 16 ms |
| API-235 | API - Team AI & Search | GET /api/search?q=Project returns structured search results | PASS | 16 ms |
| API-236 | API - Team AI & Search | GET /api/search?q=nonexistent_xyz_999 returns structured search results | PASS | 15 ms |
| API-237 | API - Team AI & Search | GET /api/search?q= returns structured search results | PASS | 15 ms |
| API-238 | API - Team AI & Search | POST /api/ai/chat rejects empty message | PASS | 15 ms |
| API-239 | API - Team AI & Search | POST /api/ai/chat processes prompt "What tasks do I have today?" | PASS | 17 ms |
| API-240 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show high priority tasks" | PASS | 16 ms |
| API-241 | API - Team AI & Search | POST /api/ai/chat processes prompt "Summarize my open tasks" | PASS | 15 ms |
| API-242 | API - Team AI & Search | POST /api/ai/chat processes prompt "List my projects" | PASS | 15 ms |
| API-243 | API - Team AI & Search | POST /api/ai/chat processes prompt "How many tasks are completed?" | PASS | 15 ms |
| API-244 | API - Team AI & Search | POST /api/ai/chat processes prompt "Help me prioritize my day" | PASS | 16 ms |
| API-245 | API - Team AI & Search | POST /api/ai/chat processes prompt "Add a task to review docs tomorrow" | PASS | 15 ms |
| API-246 | API - Team AI & Search | POST /api/ai/chat processes prompt "What is my productivity score?" | PASS | 17 ms |
| API-247 | API - Team AI & Search | POST /api/ai/chat processes prompt "Show overdue tasks" | PASS | 2 ms |
| API-248 | API - Team AI & Search | POST /api/ai/chat processes prompt "Suggest focus blocks" | PASS | 13 ms |
| API-249 | API - Team AI & Search | GET /api/dashboard consistency check #1 | PASS | 16 ms |
| API-250 | API - Team AI & Search | GET /api/dashboard consistency check #2 | PASS | 3 ms |
| API-251 | API - Team AI & Search | GET /api/dashboard consistency check #3 | PASS | 13 ms |
| API-252 | API - Team AI & Search | GET /api/dashboard consistency check #4 | PASS | 15 ms |
| API-253 | API - Team AI & Search | GET /api/dashboard consistency check #5 | PASS | 16 ms |
| API-254 | API - Team AI & Search | GET /api/dashboard consistency check #6 | PASS | 15 ms |
| API-255 | API - Team AI & Search | GET /api/dashboard consistency check #7 | PASS | 3 ms |
| API-256 | API - Team AI & Search | GET /api/dashboard consistency check #8 | PASS | 15 ms |
| API-257 | API - Team AI & Search | GET /api/dashboard consistency check #9 | PASS | 14 ms |
| API-258 | API - Team AI & Search | GET /api/dashboard consistency check #10 | PASS | 16 ms |
| API-259 | API - Team AI & Search | GET /api/dashboard consistency check #11 | PASS | 17 ms |
| API-260 | API - Team AI & Search | GET /api/dashboard consistency check #12 | PASS | 14 ms |
| API-261 | API - Validation & Security | GET /api/profile without token returns 401 Unauthorized | PASS | 16 ms |
| API-262 | API - Validation & Security | PUT /api/profile without token returns 401 Unauthorized | PASS | 15 ms |
| API-263 | API - Validation & Security | GET /api/preferences without token returns 401 Unauthorized | PASS | 16 ms |
| API-264 | API - Validation & Security | PUT /api/preferences without token returns 401 Unauthorized | PASS | 3 ms |
| API-265 | API - Validation & Security | GET /api/tasks without token returns 401 Unauthorized | PASS | 13 ms |
| API-266 | API - Validation & Security | POST /api/tasks without token returns 401 Unauthorized | PASS | 16 ms |
| API-267 | API - Validation & Security | GET /api/tasks/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-268 | API - Validation & Security | PUT /api/tasks/1 without token returns 401 Unauthorized | PASS | 18 ms |
| API-269 | API - Validation & Security | DELETE /api/tasks/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-270 | API - Validation & Security | GET /api/projects without token returns 401 Unauthorized | PASS | 16 ms |
| API-271 | API - Validation & Security | POST /api/projects without token returns 401 Unauthorized | PASS | 2 ms |
| API-272 | API - Validation & Security | GET /api/projects/1 without token returns 401 Unauthorized | PASS | 14 ms |
| API-273 | API - Validation & Security | PUT /api/projects/1 without token returns 401 Unauthorized | PASS | 2 ms |
| API-274 | API - Validation & Security | DELETE /api/projects/1 without token returns 401 Unauthorized | PASS | 13 ms |
| API-275 | API - Validation & Security | GET /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-276 | API - Validation & Security | POST /api/goals without token returns 401 Unauthorized | PASS | 16 ms |
| API-277 | API - Validation & Security | PUT /api/goals/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-278 | API - Validation & Security | DELETE /api/goals/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-279 | API - Validation & Security | GET /api/habits without token returns 401 Unauthorized | PASS | 15 ms |
| API-280 | API - Validation & Security | POST /api/habits without token returns 401 Unauthorized | PASS | 17 ms |
| API-281 | API - Validation & Security | PUT /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-282 | API - Validation & Security | DELETE /api/habits/1 without token returns 401 Unauthorized | PASS | 16 ms |
| API-283 | API - Validation & Security | GET /api/reminders without token returns 401 Unauthorized | PASS | 15 ms |
| API-284 | API - Validation & Security | POST /api/reminders without token returns 401 Unauthorized | PASS | 2 ms |
| API-285 | API - Validation & Security | PUT /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-286 | API - Validation & Security | DELETE /api/reminders/1 without token returns 401 Unauthorized | PASS | 15 ms |
| API-287 | API - Validation & Security | GET /api/team without token returns 401 Unauthorized | PASS | 2 ms |
| API-288 | API - Validation & Security | POST /api/team/invite without token returns 401 Unauthorized | PASS | 15 ms |
| API-289 | API - Validation & Security | GET /api/notifications without token returns 401 Unauthorized | PASS | 15 ms |
| API-290 | API - Validation & Security | POST /api/notifications/clear without token returns 401 Unauthorized | PASS | 17 ms |
| API-291 | API - Validation & Security | GET /api/dashboard without token returns 401 Unauthorized | PASS | 14 ms |
| API-292 | API - Validation & Security | GET /api/search?q=test without token returns 401 Unauthorized | PASS | 16 ms |
| API-293 | API - Validation & Security | POST /api/ai/chat without token returns 401 Unauthorized | PASS | 2 ms |
| API-294 | API - Validation & Security | GET /api/unknown-route returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-295 | API - Validation & Security | GET /api/v2/tasks returns 404 NOT_FOUND JSON | PASS | 16 ms |
| API-296 | API - Validation & Security | GET /api/admin/users returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-297 | API - Validation & Security | GET /api/debug/env returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-298 | API - Validation & Security | GET /api/metrics returns 404 NOT_FOUND JSON | PASS | 2 ms |
| API-299 | API - Validation & Security | GET /api/graphql returns 404 NOT_FOUND JSON | PASS | 14 ms |
| API-300 | API - Validation & Security | Malformed JSON body returns 400 Bad Request without stack trace | PASS | 19 ms |
| API-301 | API - Validation & Security | Oversized payload (>10kb) is rejected with 413 Payload Too Large | PASS | 4 ms |
| API-302 | API - Validation & Security | SQLite parameter safety check #1 with SQL metacharacters in search | PASS | 10 ms |
| API-303 | API - Validation & Security | SQLite parameter safety check #2 with SQL metacharacters in search | PASS | 16 ms |
| API-304 | API - Validation & Security | SQLite parameter safety check #3 with SQL metacharacters in search | PASS | 15 ms |
| API-305 | API - Validation & Security | SQLite parameter safety check #4 with SQL metacharacters in search | PASS | 16 ms |

</details>

📊 **Excel Report Artifact:** `voiceai-test-report.xlsx` — [View Workflow Run & Artifacts](Local Run)

_Job summary generated at run-time (2026-12-14T19:09:20.696Z)_
