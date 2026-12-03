import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const targetExtensions = ['.ts', '.tsx', '.js', '.mjs', '.json', '.md', '.html', '.txt', '.css', '.svg', '.yml', '.yaml'];
const excludeDirs = ['.next', 'node_modules', '.git', 'venv'];

function walk(dir, list = []) {
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      if (!excludeDirs.includes(f)) walk(full, list);
    } else if (targetExtensions.includes(path.extname(full))) {
      list.push(full);
    }
  }
  return list;
}

let changed = 0;
for (const file of walk(rootDir)) {
  if (file === __filename) continue;
  let content = fs.readFileSync(file, 'utf8');
  let original = content;

  // Protect mongodb uri
  const mongoMatch = content.match(/mongodb\+srv:\/\/[^\s"'\`]+/);
  const preservedMongo = mongoMatch ? mongoMatch[0] : null;

  content = content
    .replace(/Visabildio/gi, (m) => {
      if (m === m.toUpperCase()) return 'Visabildio';
      if (m[0] === m[0].toUpperCase()) return 'Visabildio';
      return 'Visabildio';
    })
    .replace(/pixpassport/gi, (m) => {
      if (m === m.toUpperCase()) return 'Visabildio';
      if (m[0] === m[0].toUpperCase()) return 'Visabildio';
      return 'Visabildio';
    })
    .replace(/pixpass/gi, (m) => {
      if (m === m.toUpperCase()) return 'Visabildio';
      if (m[0] === m[0].toUpperCase()) return 'Visabildio';
      return 'Visabildio';
    });

  // Restore preserved mongo if exists
  if (preservedMongo) {
    const newMongoMatch = content.match(/mongodb\+srv:\/\/[^\s"'\`]+/);
    if (newMongoMatch && newMongoMatch[0] !== preservedMongo) {
      content = content.replace(newMongoMatch[0], preservedMongo);
    }
  }

  if (content !== original) {
    fs.writeFileSync(file, content, 'utf8');
    changed++;
    console.log(`Cleaned: ${path.relative(rootDir, file)}`);
  }
}

console.log(`Updated files: ${changed}`);
