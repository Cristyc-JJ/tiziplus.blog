import fs from 'node:fs';
import path from 'node:path';

const HOST = 'tiziplus.blog';
const KEY = '10b6811bac024b8c9a2a3e655df47e44';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const inventoryPath = path.join(process.cwd(), 'data', 'content-inventory.json');
const inventory = JSON.parse(fs.readFileSync(inventoryPath, 'utf8'));
const urlList = inventory.map((item) => `https://${HOST}${item.url}`);

async function main() {
  // 1. Verify key file is reachable on live domain
  try {
    const keyRes = await fetch(KEY_LOCATION);
    console.log('Key file check:', KEY_LOCATION, '-> HTTP', keyRes.status);
  } catch (err) {
    console.log('Key file check error:', err.message);
  }

  // 2. Submit to IndexNow API
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList
  };

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  });

  const text = await res.text();
  console.log('IndexNow response:', res.status, res.statusText, text || '(empty body)');
  console.log('Submitted URLs count:', urlList.length);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
