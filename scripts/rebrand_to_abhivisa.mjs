import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const targetExtensions = ['.ts', '.tsx', '.js', '.mjs', '.json', '.md', '.html', '.txt', '.css', '.svg', '.yml', '.yaml'];
const excludeDirs = ['.next', 'node_modules', '.git', 'venv'];

function getAllFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      if (!excludeDirs.includes(file)) {
        getAllFiles(filePath, fileList);
      }
    } else {
      if (targetExtensions.includes(path.extname(file))) {
        fileList.push(filePath);
      }
    }
  }
  return fileList;
}

const files = getAllFiles(rootDir);
console.log(`Scanning ${files.length} files for rebranding to AbhiVisa...`);

let modifiedCount = 0;

for (const filePath of files) {
  if (filePath === __filename) continue;

  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // Preserve MongoDB URI intact if found
  const mongoMatch = content.match(/mongodb\+srv:\/\/[^\s"']+/);
  const preservedMongo = mongoMatch ? mongoMatch[0] : null;

  // Domains & URLs
  content = content
    .replace(/https:\/\/www\.abhivisa\.com/g, 'https://www.abhivisa.com')
    .replace(/https:\/\/abhivisa\.com/g, 'https://www.abhivisa.com')
    .replace(/http:\/\/www\.abhivisa\.com/g, 'https://www.abhivisa.com')
    .replace(/http:\/\/abhivisa\.com/g, 'https://www.abhivisa.com')
    .replace(/www\.abhivisa\.com/g, 'www.abhivisa.com')
    .replace(/abhivisa\.com/g, 'abhivisa.com')

    // Old domains if any lingered
    .replace(/https:\/\/www\.abhivisa\.com/g, 'https://www.abhivisa.com')
    .replace(/https:\/\/abhivisa\.com/g, 'https://www.abhivisa.com')
    .replace(/www\.abhivisa\.com/g, 'www.abhivisa.com')
    .replace(/abhivisa\.com/g, 'abhivisa.com')

    // Emails
    .replace(/support@abhivisa\.com/g, 'support@abhivisa.com')
    .replace(/admin@abhivisa\.com/g, 'admin@abhivisa.com')
    .replace(/guest@abhivisa\.com/g, 'guest@abhivisa.com')
    .replace(/billing@abhivisa\.com/g, 'billing@abhivisa.com')
    .replace(/help@abhivisa\.com/g, 'help@abhivisa.com')

    // Brand Names
    .replace(/AbhiVisa/g, 'AbhiVisa')
    .replace(/ABHIVISA/g, 'ABHIVISA')
    .replace(/AbhiVisa Visa/g, 'AbhiVisa')
    .replace(/AbhiVisa/g, 'AbhiVisa')
    .replace(/ABHIVISA/g, 'ABHIVISA')
    .replace(/abhivisa/g, 'abhivisa')
    .replace(/abhivisa/g, 'abhivisa');

  // Specific phrases
  content = content
    .replace(/visa-photos-abhivisa/g, 'visa-photos-abhivisa')
    .replace(/abhivisa-secret-api-key-2026/g, 'abhivisa-secret-api-key-2026'); // keep backend API key match

  // Restore preserved MongoDB URI if modified
  if (preservedMongo) {
    const newMongoMatch = content.match(/mongodb\+srv:\/\/[^\s"']+/);
    if (newMongoMatch && newMongoMatch[0] !== preservedMongo) {
      content = content.replace(newMongoMatch[0], preservedMongo);
    }
  }

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf8');
    modifiedCount++;
    console.log(`Updated: ${path.relative(rootDir, filePath)}`);
  }
}

console.log(`\nRebranding complete! ${modifiedCount} files updated to AbhiVisa.`);
