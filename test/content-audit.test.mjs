import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { auditContent, inspectFixture, readFixtures } from '../scripts/audit/content.mjs';
import { auditSkills } from '../scripts/audit/skills.mjs';

const fixtures = readFixtures();
const fixture = (kind) => fixtures.find(({ record }) => record.kind === kind).record;
const archive = fixture('past-exam');
const recalled = fixture('recalled-question');
const practice = fixture('ai-practice-exam');

test('every origin is represented and slugs are unique', () => {
  assert.deepEqual(auditContent(fixtures), []);
  assert.match(auditContent([]).join(), /Missing synthetic/);
  assert.match(auditContent([...fixtures, fixtures[0]]).join(), /duplicate slug/);
});

test('only known kinds, synthetic slugs and matching origins pass', () => {
  for (const patch of [{ kind: 'other' }, { synthetic: false }, { slug: 'archive' },
    { origin: recalled.origin }, { origin: practice.origin }, { anonymousPublic: true }]) {
    assert.ok(inspectFixture({ ...archive, ...patch }).length);
  }
});

test('taxonomy needs a faculty, department, course and semester', () => {
  for (const patch of [{ faculty: ' ' }, { department: null }, { courseCode: '' },
    { term: '2025' }, { term: '2025-XX' }, { term: ['2025-WS'] }]) {
    assert.match(inspectFixture({ ...recalled, ...patch }).join(), /term/);
  }
});

test('archive requires clearance and a reserved HTTPS source', () => {
  assert.match(inspectFixture({ ...archive, rightsCleared: false }).join(), /rights/);
  for (const sourceUrl of ['https://example.com', 'http://test.invalid', 'https://user@test.invalid',
    'https://test.invalid/?token=example', 'bad url']) {
    assert.match(inspectFixture({ ...archive, sourceUrl }).join(), /source/);
  }
});

test('recollections stay anonymous and exclude private data even in approval metadata', () => {
  assert.match(inspectFixture({ ...recalled, anonymousPublic: false }).join(), /anonymous/);
  for (const key of ['email', 'studentId', 'userId', 'matriculationNumber', 'privateNotes']) {
    assert.match(inspectFixture({ ...recalled, [key]: 'example' }).join(), /private/);
    assert.ok(inspectFixture({ ...recalled, approval: { ...recalled.approval, [key]: 'example' } }).length);
  }
});

test('approval must match the role and exact revision for every origin', () => {
  for (const { record } of fixtures) {
    const role = record.kind === 'ai-practice-exam' ? 'moderator' : 'academic-reviewer';
    assert.match(inspectFixture({ ...record, revision: record.revision + 1 }).join(), /revision/);
    assert.match(inspectFixture({ ...record, approval: { ...record.approval, role } }).join(), /role/);
  }
});

test('AI practice requires grounding, human review and bilingual disclosure', () => {
  for (const patch of [{ modelDisclosure: '' }, { humanReviewed: false },
    { disclosure: { ...practice.disclosure, de: 'Altklausur' } }, { disclosure: null },
    { groundedInTerms: [] }, { groundedInTerms: ['2025-WS', '2025-WS'] }, { groundedInTerms: ['2025'] }]) {
    assert.ok(inspectFixture({ ...practice, ...patch }).length);
  }
});

test('project skills have frontmatter and content', () => {
  assert.deepEqual(auditSkills(), []);
});

test('local push guard blocks main and accepts scoped branches', () => {
  const hook = fileURLToPath(new URL('../.githooks/pre-push', import.meta.url));
  for (const [remote, expected] of [['refs/heads/main', 1], ['refs/heads/feat/example', 0]]) {
    const run = spawnSync('sh', [hook], { input: `refs/heads/feat/example local ${remote} remote\n`, encoding: 'utf8' });
    assert.equal(run.status, expected);
  }
});
