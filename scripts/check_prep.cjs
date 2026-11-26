const fs = require('fs');
const path = require('path');

const raw = JSON.parse(fs.readFileSync(path.join(__dirname, 'raw_extracted.json'), 'utf8'));

// Topic difficulty map & helpers
function inferDifficulty(topic, id) {
  if (['Decision Making'].includes(topic)) return id > 7 ? 'Medium' : 'Easy';
  if (['Looping'].includes(topic)) return id > 16 ? 'Medium' : 'Easy';
  if (['Arrays 1D'].includes(topic)) return id === 26 ? 'Medium' : 'Easy';
  if (['Arrays 2D'].includes(topic)) return (id === 29 || id === 33 || id === 34) ? 'Hard' : 'Medium';
  if (['Strings'].includes(topic)) return (id === 43 || id === 44 || id === 46) ? 'Medium' : 'Easy';
  if (['Recursion'].includes(topic)) return (id === 51 || id === 52) ? 'Hard' : 'Medium';
  if (['Class and Objects'].includes(topic)) return id >= 63 ? 'Medium' : 'Easy';
  if (['Encapsulation'].includes(topic)) return id >= 73 ? 'Medium' : 'Easy';
  if (['Inheritance'].includes(topic)) return id >= 81 ? 'Hard' : 'Medium';
  if (['Polymorphism'].includes(topic)) return (id === 89 || id === 91) ? 'Hard' : 'Medium';
  if (['Abstraction'].includes(topic)) return (id === 95 || id === 99) ? 'Hard' : 'Medium';
  if (['Interface'].includes(topic)) return (id === 105 || id === 106) ? 'Hard' : 'Medium';
  if (['Exception Handling'].includes(topic)) return (id === 111 || id === 114) ? 'Hard' : 'Medium';
  return 'Medium';
}

console.log(`Processing ${raw.length} questions...`);
