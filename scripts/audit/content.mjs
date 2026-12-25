import { filesUnder, isObject, readJson } from './files.mjs';

const common = ['synthetic', 'kind', 'origin', 'slug', 'title', 'faculty', 'department',
  'courseCode', 'term', 'revision', 'approval'];
const contracts = {
  'past-exam': {
    origin: 'archive-metadata', role: 'moderator', fields: ['rightsCleared', 'sourceUrl'],
  },
  'recalled-question': {
    origin: 'student-recalled', role: 'moderator', fields: ['anonymousPublic'],
  },
  'ai-practice-exam': {
    origin: 'ai-generated', role: 'academic-reviewer',
    fields: ['groundedInTerms', 'modelDisclosure', 'humanReviewed', 'disclosure'],
  },
};

const text = (value) => typeof value === 'string' && value.trim().length > 0;
const validTerm = (value) => text(value) && /^\d{4}-(WS|SS)$/.test(value);
const onlyKeys = (value, keys) => isObject(value) && Object.keys(value).every((key) => keys.includes(key));

function syntheticSource(value) {
  if (!text(value) || !URL.canParse(value)) return false;
  const url = new URL(value);
  return url.protocol === 'https:' && url.hostname.endsWith('.invalid') &&
    !url.username && !url.password && !url.search && !url.hash;
}

export function inspectFixture(record) {
  if (!isObject(record) || !text(record.kind) || !Object.hasOwn(contracts, record.kind)) {
    return ['Unknown exam fixture kind'];
  }
  const contract = contracts[record.kind];
  const problems = [];
  if (!onlyKeys(record, [...common, ...contract.fields])) problems.push('Unexpected or private fields');
  if (record.origin !== contract.origin) problems.push('Incorrect origin for exam kind');
  if (record.synthetic !== true || !text(record.slug) || !/^example-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record.slug)) {
    problems.push('Use synthetic data with an example slug');
  }
  if (![record.title, record.faculty, record.department, record.courseCode].every(text) || !validTerm(record.term)) {
    problems.push('Provide title, faculty, department, courseCode and a YYYY-SS or YYYY-WS term');
  }
  const { approval, revision } = record;
  if (!Number.isSafeInteger(revision) || revision < 1 || !onlyKeys(approval, ['role', 'revision']) ||
      approval.role !== contract.role || approval.revision !== revision) {
    problems.push('Approval requires the correct role and exact revision');
  }

  if (record.kind === 'past-exam') {
    if (record.rightsCleared !== true) problems.push('Archive requires rights clearance');
    if (!syntheticSource(record.sourceUrl)) problems.push('Use an HTTPS .invalid source without credentials or parameters');
  } else if (record.kind === 'recalled-question') {
    if (record.anonymousPublic !== true) problems.push('Recollections must be anonymous');
  } else {
    const { disclosure, groundedInTerms } = record;
    if (!onlyKeys(disclosure, ['en', 'de']) || disclosure.en !== 'AI-generated practice exam' ||
        disclosure.de !== 'KI-generierte Übungsklausur') {
      problems.push('Practice exams require bilingual AI disclosure');
    }
    if (!Array.isArray(groundedInTerms) || !groundedInTerms.length || !groundedInTerms.every(validTerm) ||
        new Set(groundedInTerms).size !== groundedInTerms.length) {
      problems.push('Provide unique grounding terms');
    }
    if (!text(record.modelDisclosure) || record.humanReviewed !== true) {
      problems.push('Practice exams require model disclosure and human review');
    }
  }
  return problems;
}

export function readFixtures() {
  return filesUnder('fixtures').filter((file) => file.endsWith('.json')).sort()
    .map((file) => ({ file, record: readJson(file) }));
}

export function auditContent(fixtures = readFixtures()) {
  const problems = [];
  const slugs = new Set();
  const found = new Set();
  for (const { file, record } of fixtures) {
    problems.push(...inspectFixture(record).map((problem) => `${file}: ${problem}`));
    if (slugs.has(record?.slug)) problems.push(`${file}: duplicate slug`);
    slugs.add(record?.slug);
    found.add(record?.kind);
  }
  for (const kind of Object.keys(contracts)) {
    if (!found.has(kind)) problems.push(`Missing synthetic ${kind} fixture`);
  }
  return problems;
}

export function checkedRecords() {
  const fixtures = readFixtures();
  const problems = auditContent(fixtures);
  if (problems.length) throw new Error(problems.join('\n'));
  return fixtures.map(({ record }) => record);
}
