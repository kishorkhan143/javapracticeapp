const fs = require('fs');
const path = require('path');

const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'raw_extracted.json'), 'utf8'));

// Standardize topics
function cleanTopic(t) {
  t = t.replace(/^Array\s*2D$/i, 'Arrays 2D')
       .replace(/^\]Strings$/i, 'Strings')
       .replace(/^Abstraction$/i, 'Abstraction')
       .trim();
  return t;
}

// Generate starter code based on question metadata & rawCode
function generateStarterCode(q) {
  if (q.topic.includes('Class') || q.topic.includes('Encapsulation') || q.topic.includes('Inheritance') || q.topic.includes('Polymorphism') || q.topic.includes('Abstraction') || q.topic.includes('Interface') || q.topic.includes('Exception')) {
    // OOP problem: check if there are classes defined
    return `import java.util.Scanner;\n\n// Write your classes and methods here\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n        // Read input and implement logic\n    }\n}`;
  }
  return `import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Write your solution here\n    }\n}`;
}

// Generate clean explanation
function generateExplanation(q, code) {
  return `This problem tests ${q.topic} in Java. The solution reads the inputs using Scanner, validates or processes them according to the rules, and formats the output exactly as specified.`;
}

console.log('Building questions dataset...');
