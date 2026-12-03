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
console.log(`Scanning ${files.length} files for rebranding to Visabildio...`);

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
    .replace(/https:\/\/www\.Visabildio\.com/g, 'https://visabildio.de')
    .replace(/https:\/\/Visabildio\.com/g, 'https://visabildio.de')
    .replace(/http:\/\/www\.Visabildio\.com/g, 'https://visabildio.de')
    .replace(/http:\/\/Visabildio\.com/g, 'https://visabildio.de')
    .replace(/www\.Visabildio\.com/g, 'www.visabildio.de')
    .replace(/Visabildio\.com/g, 'visabildio.de')

    // Old domains if any lingered
    .replace(/https:\/\/www\.Visabildio\.com/g, 'https://visabildio.de')
    .replace(/https:\/\/Visabildio\.com/g, 'https://visabildio.de')
    .replace(/www\.Visabildio\.com/g, 'www.visabildio.de')
    .replace(/Visabildio\.com/g, 'visabildio.de')

    // Emails
    .replace(/support@Visabildio\.com/g, 'support@visabildio.de')
    .replace(/admin@Visabildio\.com/g, 'admin@visabildio.de')
    .replace(/guest@Visabildio\.com/g, 'guest@visabildio.de')
    .replace(/billing@Visabildio\.com/g, 'billing@visabildio.de')
    .replace(/help@Visabildio\.com/g, 'help@visabildio.de')

    // Brand Names
    .replace(/Visabildio/g, 'Visabildio')
    .replace(/Visabildio/g, 'Visabildio')
    .replace(/Visabildio Visa/g, 'Visabildio')
    .replace(/Visabildio/g, 'Visabildio')
    .replace(/Visabildio/g, 'Visabildio')
    .replace(/Visabildio/g, 'Visabildio')
    .replace(/Visabildio/g, 'Visabildio');

  // Specific phrases
  content = content
    .replace(/visa-photos-Visabildio/g, 'visa-photos-Visabildio')
    .replace(/Visabildio-secret-api-key-2026/g, 'Visabildio-secret-api-key-2026'); // keep backend API key match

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

console.log(`\nRebranding complete! ${modifiedCount} files updated to Visabildio.`);
