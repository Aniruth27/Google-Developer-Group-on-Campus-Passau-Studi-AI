import { mkdirSync, writeFileSync } from 'node:fs';
import { checkedRecords } from './audit/content.mjs';

const entries = checkedRecords().map((record) => {
  const { kind, origin, slug, title, faculty, department, courseCode, term,
    anonymousPublic, disclosure, modelDisclosure, groundedInTerms, humanReviewed } = record;
  return { kind, origin, slug, title, faculty, department, courseCode, term,
    anonymousPublic, disclosure, modelDisclosure, groundedInTerms, humanReviewed };
});
mkdirSync('dist', { recursive: true });
writeFileSync('dist/demo-preview-index.json', JSON.stringify({ synthetic: true, entries }, null, 2) + '\n');
console.log(`Built synthetic preview index (${entries.length} entries)`);
