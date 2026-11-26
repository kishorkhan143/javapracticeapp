const fs = require('fs');
const path = require('path');
const { PDFParse } = require('pdf-parse');

async function testPdf(filename) {
  const filePath = path.join(__dirname, '../public/assets/aistudio', filename);
  const dataBuffer = fs.readFileSync(filePath);
  const parser = new PDFParse({ data: dataBuffer });
  const result = await parser.getText();
  console.log(`=== FILE: ${filename} ===`);
  console.log(`Length: ${result.text.length} chars, Pages: ${result.total_pages || 'N/A'}`);
  console.log('--- START 1500 CHARS ---');
  console.log(result.text.slice(0, 1500));
  console.log('--- END 1500 CHARS ---');
  console.log(result.text.slice(-1500));
}

async function run() {
  await testPdf('1-Decision_Making_-_Temperature_Check_for_Outdoor_Activities___HackerRank_354dfeee.pdf');
  await testPdf('55-Class_and_Objects_-_Player_Information_System___HackerRank_a4de31a7.pdf');
}

run().catch(console.error);
