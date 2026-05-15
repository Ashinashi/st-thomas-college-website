import { chromium } from '@playwright/test';

(async () => {
  try {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    page.on('console', msg => {
        if (msg.type() === 'error') console.log('PAGE ERROR LOG:', msg.text());
        else console.log('PAGE LOG:', msg.text());
    });
    page.on('pageerror', err => console.log('PAGE UNCAUGHT ERROR:', err.message));
    
    console.log("Navigating to http://localhost:8082");
    await page.goto('http://localhost:8082');
    await new Promise(r => setTimeout(r, 2000));

    console.log("Navigating to http://localhost:8081");
    await page.goto('http://localhost:8081').catch(e=>console.log(e.message));
    await new Promise(r => setTimeout(r, 2000));
    
    console.log("Navigating to http://localhost:8080");
    await page.goto('http://localhost:8080').catch(e=>console.log(e.message));
    await new Promise(r => setTimeout(r, 2000));

    await browser.close();
  } catch (err) {
    console.error('SCRIPT ERROR:', err);
  }
})();
