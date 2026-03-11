const pdfParse = require('pdf-parse');
const fs = require('fs');
const files = [
  { path: 'public/Joshua_Barinan_Resume_2026.pdf', out: 'joshua.txt' },
  { path: 'public/PAUL-Blind-CV-TechChamp.pdf', out: 'paul.txt' },
  { path: 'public/Rendal_Jonas_CV.pdf', out: 'rendal.txt' },
];
(async () => {
  for (const f of files) {
    const buf = fs.readFileSync(f.path);
    const data = await pdfParse(buf);
    fs.writeFileSync(f.out, data.text, 'utf8');
    console.log('Written', f.out);
  }
})();

