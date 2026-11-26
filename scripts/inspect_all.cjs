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

async function inspectAll() {
  const summary = [];
  for (const file of files) {
    const id = getNum(file);
    const buf = fs.readFileSync(path.join(assetsDir, file));
    const parser = new PDFParse({ data: buf });
    const { text } = await parser.getText();
    
    // Check if contains Sample Input
    const hasSampleInput = text.includes('Sample Input');
    const hasSampleOutput = text.includes('Sample Output');
    // Check code start
    const hasImport = text.includes('import java');
    const hasClass = text.includes('class ');
    
    summary.push({
      id,
      file,
      length: text.length,
      hasSampleInput,
      hasSampleOutput,
      hasCode: hasImport || hasClass
    });
  }

  const missingSamples = summary.filter(s => !s.hasSampleInput || !s.hasSampleOutput);
  const missingCode = summary.filter(s => !s.hasCode);
  console.log(`Total questions: ${summary.length}`);
  console.log(`Missing samples: ${missingSamples.length}`, missingSamples.map(s => s.id));
  console.log(`Missing code markers: ${missingCode.length}`, missingCode.map(s => s.id));
}

inspectAll().catch(console.error);
