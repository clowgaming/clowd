/**
 * Optional script to download streetwear images into /public/images.
 * Run: node scripts/download-images.js
 * Images are already used via Unsplash URLs in product data; this script
 * lets you cache them locally if you prefer.
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const PUBLIC_DIR = path.join(__dirname, '..', 'public', 'images');

const IMAGES = [
  { url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80', name: 'tee-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1503341504251-dff43586d1e4?w=800&q=80', name: 'tee-2.jpg' },
  { url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80', name: 'hoodie-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1578768079052-aa76e52d2d3e?w=800&q=80', name: 'hoodie-2.jpg' },
  { url: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=80', name: 'cargo-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80', name: 'cap-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80', name: 'jacket-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80', name: 'lookbook-1.jpg' },
  { url: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80', name: 'lookbook-2.jpg' },
  { url: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80', name: 'lookbook-3.jpg' },
];

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function download(url, filepath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(filepath);
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        download(res.headers.location, filepath).then(resolve).catch(reject);
        return;
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filepath, () => {});
      reject(err);
    });
  });
}

async function main() {
  ensureDir(PUBLIC_DIR);
  console.log('Downloading images to', PUBLIC_DIR);
  for (const img of IMAGES) {
    const filepath = path.join(PUBLIC_DIR, img.name);
    try {
      await download(img.url, filepath);
      console.log('OK', img.name);
    } catch (e) {
      console.error('Failed', img.name, e.message);
    }
  }
  console.log('Done.');
}

main();
