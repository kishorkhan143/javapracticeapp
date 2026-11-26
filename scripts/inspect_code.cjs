const fs = require('fs');
const path = require('path');
const { PDFParse } = require('pdf-parse');

const assetsDir = path.join(__dirname, '../public/assets/aistudio');
const files = fs.readdirSync(assetsDir).filter(f => f.endsWith('.pdf'));

function getNum(f) {
  const m = f.match(/^(\d+)/);
  return m ? parseInt(m[1], 10) : 999;
}
files.sort((a, b) => getNum(a) - getNum(b));

async function inspectCode() {
  const issues = [];
  for (const file of files) {
    const id = getNum(file);
    const buf = fs.readFileSync(path.join(assetsDir, file));
    const parser = new PDFParse({ data: buf });
    const { text } = await parser.getText();

    // Find the code section
    // Typically after line numbers or "Change Theme" or "Language"
    let code = '';
    const themeIdx = text.indexOf('Change Theme');
    const submitIdx = text.indexOf('Submit Code');
    
    if (themeIdx !== -1 && submitIdx !== -1 && submitIdx > themeIdx) {
      code = text.slice(themeIdx + 12, submitIdx).trim();
      // Remove leading digits (1234567891011...)
      code = code.replace(/^[0-9\s]+/, '');
    } else {
      issues.push({ id, file, reason: 'Could not delineate theme/submit' });
      continue;
    }

    // Check if code ends with closing brace }
    const trimmed = code.trim();
    const endsWithBrace = trimmed.endsWith('}');
    if (!endsWithBrace || trimmed.includes('St i') || trimmed.length < 50) {
      issues.push({ id, file, reason: 'Possibly clipped or incomplete', snippetTail: trimmed.slice(-60) });
    }
  }

  console.log(`Inspected ${files.length} files.`);
  console.log(`Issues / Clipped codes count: ${issues.length}`);
  console.log('Issues details:');
  for (const iss of issues) {
    console.log(`Q#${iss.id} (${iss.file}): ${iss.reason} -> tail: "${iss.snippetTail || ''}"`);
  }
}

inspectCode().catch(console.error);
