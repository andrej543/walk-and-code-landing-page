const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.goto('https://www.birdwingo.com', { waitUntil: 'networkidle2' });
    const imgUrls = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      return imgs.map(img => img.src).filter(src => src.toLowerCase().includes('logo'));
    });
    console.log("Images found:", imgUrls);
    await browser.close();
  } catch(e) {
    console.log(e);
  }
})();
