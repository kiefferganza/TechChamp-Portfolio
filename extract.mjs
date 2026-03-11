import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { PDFParse } = require('./node_modules/pdf-parse/dist/pdf-parse/cjs/index.cjs');
const parser = new PDFParse();
import { readFileSync } from 'fs';

const files = [
  'public/Joshua_Barinan_Resume_2026.pdf',
  'public/PAUL-Blind-CV-TechChamp.pdf',
  'public/Rendal_Jonas_CV.pdf'
];

for (const f of files) {
  const buf = readFileSync(f);
  const data = await parser.parse(buf);
  console.log(`=== FILE: ${f} ===`);
  console.log(data.text);
  console.log('');
}

