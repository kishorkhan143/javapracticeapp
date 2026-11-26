const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, '../public/assets/aistudio');
const files = fs.readdirSync(assetsDir).filter(f => f.endsWith('.pdf'));

console.log(`Found ${files.length} PDF files.`);

function getNum(filename) {
  const m = filename.match(/^(\d+)/);
  return m ? parseInt(m[1], 10) : 999;
}

files.sort((a, b) => getNum(a) - getNum(b));
console.log('Total files sorted:', files.length);
console.log('First 5:', files.slice(0, 5));
console.log('Last 5:', files.slice(-5));

// Check missing numbers 1 to 114
const nums = new Set(files.map(getNum));
const missing = [];
for (let i = 1; i <= 114; i++) {
  if (!nums.has(i)) missing.push(i);
}
console.log('Missing question numbers from 1..114:', missing);
