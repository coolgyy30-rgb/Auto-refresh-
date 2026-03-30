const puppeteer = require(‘puppeteer’);

// ─────────────────────────────────────────
//  CONFIG — edit these two lines
// ─────────────────────────────────────────
const URL_TO_REFRESH  = process.env.TARGET_URL  || ‘https://example.com’;
const INTERVAL_MS     = process.env.INTERVAL_MS  || 5000; // 5 seconds
// ─────────────────────────────────────────

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const main = async () => {
console.log(‘🚀 Starting auto-refresh…’);
console.log(`🔗 URL      : ${URL_TO_REFRESH}`);
console.log(`⏱  Interval : ${INTERVAL_MS / 1000}s`);

let browser;

while (true) {
try {
if (!browser || !browser.isConnected()) {
console.log(‘🌐 Launching browser…’);
browser = await puppeteer.launch({
headless: ‘new’,
args: [
‘–no-sandbox’,
‘–disable-setuid-sandbox’,
‘–disable-dev-shm-usage’,
‘–disable-gpu’,
],
});
}

```
  const page = await browser.newPage();
  await page.setUserAgent(
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36'
  );

  let count = 0;

  console.log(`✅ Running — press Ctrl+C to stop\n`);

  while (true) {
    try {
      await page.goto(URL_TO_REFRESH, { waitUntil: 'domcontentloaded', timeout: 15000 });
      count++;
      console.log(`🔄 [${new Date().toISOString()}] Refresh #${count}`);
      await sleep(Number(INTERVAL_MS));
    } catch (pageErr) {
      console.warn(`⚠️  Page error: ${pageErr.message} — retrying in 10s`);
      await sleep(10000);
    }
  }

} catch (err) {
  console.error(`❌ Browser crashed: ${err.message}`);
  console.log('🔁 Restarting in 15s...');
  try { await browser.close(); } catch (_) {}
  await sleep(15000);
}
```

}
};

main();
