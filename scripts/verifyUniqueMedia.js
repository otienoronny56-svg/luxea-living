/**
 * LUXEA LIVING — FULL-PLATFORM MEDIA UNIQUENESS & INTEGRITY AUDITOR
 * Verifies:
 *  1. Zero duplicate image URLs across all Stays (staysData.js)
 *  2. Zero duplicate image URLs across all Partner Hotels & Rooms (hotels/index.html)
 *  3. Zero cross-pillar duplicates between Stays, Hotels, and Default Laundry Valets
 *  4. Zero broken local /assets/images/... paths across core pages
 *  5. Zero duplicate image files (by SHA-256 content hash) in assets/images/
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
let failed = false;

function existsLocal(webPath) {
  if (!webPath.startsWith('/assets/images/')) return true;
  const full = path.join(ROOT, webPath.replace(/^\//, '').replace(/\//g, path.sep));
  return fs.existsSync(full);
}

// 1. Audit Stays (staysData.js)
const staysSrc = fs.readFileSync(path.join(ROOT, 'assets', 'js', 'modules', 'staysData.js'), 'utf8');
const stayBlocks = staysSrc.split(/\{\s*id:\s*'/g).slice(1);
const globalOwners = new Map(); // url -> { pillar, entity }
let stayCount = 0;

for (const blk of stayBlocks) {
  const id = (blk.match(/^([^']+)'/) || [])[1] || 'unknown';
  const name = (blk.match(/name:\s*'([^']+)'/) || [])[1] || id;
  stayCount++;
  const imgsMatch = blk.match(/images:\s*\[([\s\S]*?)\]/);
  const urls = imgsMatch ? [...imgsMatch[1].matchAll(/'([^']+)'/g)].map(m => m[1]) : [];
  for (const url of urls) {
    if (!existsLocal(url)) {
      console.error(`❌ BROKEN STAY IMAGE: ${url} in "${name}"`);
      failed = true;
    }
    if (globalOwners.has(url) && globalOwners.get(url).entity !== `Stay:${id}`) {
      console.error(`❌ DUPLICATE ACROSS LISTINGS: ${url} used by ${globalOwners.get(url).label} AND Stay "${name}"`);
      failed = true;
    } else {
      globalOwners.set(url, { entity: `Stay:${id}`, label: `Stay "${name}"` });
    }
  }
}

// 2. Audit Hotels (hotels/index.html)
const hotelsHtml = fs.readFileSync(path.join(ROOT, 'hotels', 'index.html'), 'utf8');
const hotelsArrMatch = hotelsHtml.match(/const HOTELS = \[([\s\S]*?)\n    \];/);
let hotelCount = 0;
let roomCount = 0;
if (hotelsArrMatch) {
  const hotelBlocks = hotelsArrMatch[1].split(/\{\s*id:\s*'hotel-/g).slice(1);
  for (const hblk of hotelBlocks) {
    const id = 'hotel-' + ((hblk.match(/^([^']+)'/) || [])[1] || 'unknown');
    const name = (hblk.match(/name:\s*'([^']+)'/) || [])[1] || id;
    hotelCount++;
    const allUrls = [...hblk.matchAll(/'(\/assets\/images\/[^']+|https:\/\/images\.[^']+)'/g)].map(m => m[1]);
    const uniqueHotelUrls = [...new Set(allUrls)];
    roomCount += (hblk.match(/kes:\s*\d+/g) || []).length;
    for (const url of uniqueHotelUrls) {
      if (!existsLocal(url)) {
        console.error(`❌ BROKEN HOTEL IMAGE: ${url} in "${name}"`);
        failed = true;
      }
      if (globalOwners.has(url) && globalOwners.get(url).entity !== `Hotel:${id}`) {
        console.error(`❌ DUPLICATE ACROSS LISTINGS: ${url} used by ${globalOwners.get(url).label} AND Hotel "${name}"`);
        failed = true;
      } else {
        globalOwners.set(url, { entity: `Hotel:${id}`, label: `Hotel "${name}"` });
      }
    }
  }
}

// 3. Audit Laundry Defaults (laundryManager.js)
const laundrySrc = fs.readFileSync(path.join(ROOT, 'assets', 'js', 'modules', 'laundryManager.js'), 'utf8');
const defMatch = laundrySrc.match(/export const DEFAULT_LAUNDRY_PROVIDERS = \[([\s\S]*?)\n\];/);
let laundryCount = 0;
if (defMatch) {
  const pBlocks = defMatch[1].split(/\{\s*id:\s*'prov-/g).slice(1);
  for (const pblk of pBlocks) {
    const id = 'prov-' + ((pblk.match(/^([^']+)'/) || [])[1] || 'unknown');
    const name = (pblk.match(/business_name:\s*'([^']+)'/) || [])[1] || id;
    laundryCount++;
    const urls = [...new Set([...pblk.matchAll(/'(\/assets\/images\/[^']+)'/g)].map(m => m[1]))];
    for (const url of urls) {
      if (!existsLocal(url)) {
        console.error(`❌ BROKEN LAUNDRY IMAGE: ${url} in "${name}"`);
        failed = true;
      }
      if (globalOwners.has(url) && globalOwners.get(url).entity !== `Laundry:${id}`) {
        console.error(`❌ DUPLICATE ACROSS LISTINGS: ${url} used by ${globalOwners.get(url).label} AND Valet "${name}"`);
        failed = true;
      } else {
        globalOwners.set(url, { entity: `Laundry:${id}`, label: `Valet "${name}"` });
      }
    }
  }
}

// 4. Verify all local /assets/images/... references on core HTML pages exist on disk
const corePages = ['index.html', 'stays/index.html', 'hotels/index.html', 'hotels/dashboard/index.html', 'host/dashboard/index.html', 'laundry/index.html', 'about/index.html'];
for (const rel of corePages) {
  const src = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  const refs = [...new Set([...src.matchAll(/\/assets\/images\/[a-zA-Z0-9_\/.-]+\.(?:webp|jpg|jpeg|png)/g)].map(m => m[0]))];
  for (const ref of refs) {
    if (!existsLocal(ref)) {
      console.error(`❌ BROKEN LOCAL REF in ${rel}: ${ref}`);
      failed = true;
    }
  }
}

// 5. Verify zero duplicate files by SHA-256 hash inside assets/images/
const hashes = new Map();
let totalDiskImages = 0;
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(webp|jpg|jpeg|png)$/i.test(entry.name)) {
      totalDiskImages++;
      const hash = crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex');
      const rel = path.relative(ROOT, full).replace(/\\/g, '/');
      if (hashes.has(hash)) {
        console.error(`❌ DUPLICATE FILE ON DISK (identical bytes): ${hashes.get(hash)} === ${rel}`);
        failed = true;
      } else {
        hashes.set(hash, rel);
      }
    }
  }
}
walk(path.join(ROOT, 'assets', 'images'));

console.log(`Audited ${stayCount} stays, ${hotelCount} hotels (${roomCount} rooms), ${laundryCount} default valets, ${globalOwners.size} unique listing images, and ${totalDiskImages} disk files.`);
if (failed) {
  process.exit(1);
}
console.log('✅ ZERO duplicate images across Stays, Hotels, Rooms, Valets, or Disk — and ZERO broken local paths!');
