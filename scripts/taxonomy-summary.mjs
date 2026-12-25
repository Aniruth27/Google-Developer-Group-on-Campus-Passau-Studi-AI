import { checkedRecords } from './audit/content.mjs';

const groups = new Map();
for (const { faculty, department, courseCode, term, kind } of checkedRecords()) {
  const key = JSON.stringify([faculty, department, courseCode, term]);
  if (!groups.has(key)) {
    groups.set(key, { faculty, department, courseCode, term,
      'past-exam': 0, 'recalled-question': 0, 'ai-practice-exam': 0 });
  }
  groups.get(key)[kind]++;
}
console.log('Synthetic records by course and semester');
console.table([...groups.values()]);
