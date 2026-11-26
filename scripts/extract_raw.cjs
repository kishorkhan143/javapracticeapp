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

async function extractRaw() {
  const dataset = [];

  for (const file of files) {
    const id = getNum(file);
    const buf = fs.readFileSync(path.join(assetsDir, file));
    const parser = new PDFParse({ data: buf });
    const { text } = await parser.getText();

    // Clean title and topic from filename or header
    // Filename format: e.g. "1-Decision_Making_-_Temperature_Check_for_Outdoor_Activities___HackerRank_354dfeee.pdf"
    let cleanName = file.replace(/^(\d+)-?/, '').replace(/___HackerRank_[a-f0-9]+\.pdf$/, '').replace(/_HackerRank_[a-f0-9]+\.pdf$/, '');
    cleanName = cleanName.replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
    
    // Split topic and problem title
    let topic = 'General';
    let title = cleanName;
    const dashIdx = cleanName.indexOf('-');
    if (dashIdx !== -1) {
      topic = cleanName.slice(0, dashIdx).trim();
      title = cleanName.slice(dashIdx + 1).trim();
    } else {
      // e.g. "98Abstraction - Digital Banking Account Tracker"
      const m = cleanName.match(/^([A-Za-z\s]+?)\s*-\s*(.+)$/);
      if (m) {
        topic = m[1].trim();
        title = m[2].trim();
      }
    }

    // Extract Description, Input Format, Constraints, Output Format
    let desc = '';
    let inputFormat = '';
    let constraints = '';
    let outputFormat = '';

    // Match between RATE THIS CHALLENGE and Input Format
    const rateIdx = text.indexOf('RATE THIS CHALLENGE');
    const inputIdx = text.indexOf('Input Format');
    const constIdx = text.indexOf('Constraints');
    const outIdx = text.indexOf('Output Format');
    const sampleIdx = text.search(/Sample (Input|Output) 0/);

    if (rateIdx !== -1 && inputIdx !== -1) {
      // Skip star symbols
      let d = text.slice(rateIdx + 19, inputIdx).trim();
      d = d.replace(/^[\s\uEAC4\uEAC5\uEAC6\uEA00-\uEFFF\uF000-\uFFFF*]+/g, '').trim();
      desc = d;
    } else if (inputIdx !== -1) {
      desc = text.slice(0, inputIdx).trim();
    }

    if (inputIdx !== -1 && constIdx !== -1) {
      inputFormat = text.slice(inputIdx + 12, constIdx).trim();
    }
    if (constIdx !== -1 && outIdx !== -1) {
      constraints = text.slice(constIdx + 11, outIdx).trim();
    }
    if (outIdx !== -1 && sampleIdx !== -1) {
      outputFormat = text.slice(outIdx + 13, sampleIdx).trim();
    }

    // Extract samples
    const samples = [];
    const sampleRegex = /Sample Input (\d+)([\s\S]*?)Sample Output \1([\s\S]*?)(?=Explanation \1|Sample Input \d+|Sample Output \d+|Blog \||\n\s*\d+\s*day|\n\s*Problem\s+Submissions|$)/g;
    let match;
    while ((match = sampleRegex.exec(text)) !== null) {
      const sId = match[1];
      let sIn = match[2].trim();
      let sOut = match[3].trim();
      // clean trailing hackerank junk if any
      sOut = sOut.replace(/Blog\s*\|\s*Scoring[\s\S]*$/, '').trim();
      sOut = sOut.replace(/Problem\s+Submissions[\s\S]*$/, '').trim();
      sOut = sOut.replace(/https?:\/\/[\S]+/g, '').trim();
      samples.push({
        sampleIndex: parseInt(sId, 10),
        input: sIn,
        output: sOut
      });
    }

    // If no samples found via regex (like question 100), try Sample Output 0
    if (samples.length === 0) {
      const singleOutMatch = text.match(/Sample Output (\d+)([\s\S]*?)(?=Explanation \1|Sample Output \d+|Blog \||\n\s*\d+\s*day|\n\s*Problem\s+Submissions|$)/);
      if (singleOutMatch) {
        let sOut = singleOutMatch[2].trim();
        sOut = sOut.replace(/Blog\s*\|\s*Scoring[\s\S]*$/, '').trim();
        samples.push({
          sampleIndex: parseInt(singleOutMatch[1], 10),
          input: '',
          output: sOut
        });
      }
    }

    // Extract code snippet from the text
    let rawCode = '';
    const themeIdx = text.indexOf('Change Theme');
    const submitIdx = text.indexOf('Submit Code');
    if (themeIdx !== -1 && submitIdx !== -1 && submitIdx > themeIdx) {
      rawCode = text.slice(themeIdx + 12, submitIdx).trim();
      rawCode = rawCode.replace(/^[0-9\s]+/, '');
    }

    dataset.push({
      id,
      filename: file,
      topic,
      title,
      description: desc,
      inputFormat,
      constraints,
      outputFormat,
      samples,
      rawCodeSnippet: rawCode
    });
  }

  fs.writeFileSync(path.join(__dirname, 'raw_extracted.json'), JSON.stringify(dataset, null, 2));
  console.log(`Saved raw extracted data for ${dataset.length} questions to scripts/raw_extracted.json`);
}

extractRaw().catch(console.error);
