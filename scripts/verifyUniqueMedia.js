/**
 * LUXEA LIVING — MEDIA UNIQUENESS REGISTRY & VERIFIER
 * Ensures zero image paths/URLs are ever repeated across different Stays in staysData.js.
 */
const fs = require('fs');
const path = require('path');

const staysSrc = fs.readFileSync(path.join(__dirname, '..', 'assets', 'js', 'modules', 'staysData.js'), 'utf8');
const blocks = staysSrc.split(/\{\s*id:\s*'/g).slice(1);

const ownerByImg = new Map();
const duplicates = [];

for (const blk of blocks) {
  const idMatch = blk.match(/^([^']+)'/);
  const nameMatch = blk.match(/name:\s*'([^']+)'/);
  const id = idMatch ? idMatch[1] : 'unknown';
  const name = nameMatch ? nameMatch[1] : id;

  const imgsMatch = blk.match(/images:\s*\[([\s\S]*?)\]/);
  const urls = imgsMatch
    ? [...imgsMatch[1].matchAll(/'([^']+)'/g)].map(m => m[1])
    : [];

  for (const url of urls) {
    if (ownerByImg.has(url) && ownerByImg.get(url).id !== id) {
      duplicates.push({ url, first: ownerByImg.get(url), second: { id, name } });
    } else {
      ownerByImg.set(url, { id, name });
    }
  }
}

console.log(`Checked ${blocks.length} stays and ${ownerByImg.size} unique images.`);
if (duplicates.length > 0) {
  console.error('❌ Duplicate images found across stays:');
  duplicates.forEach(d => console.error(` - ${d.url}: "${d.first.name}" AND "${d.second.name}"`));
  process.exit(1);
}
console.log('✅ ZERO duplicate images across all stays!');
