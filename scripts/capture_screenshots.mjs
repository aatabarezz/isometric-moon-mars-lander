import { chromium } from "playwright";

const repoPath = "/Users/altanatabarut/isometric-moon-mars-lander";
const fileUrl = `file://${repoPath}/moon_lander.html`;

async function capture(page, mode, output) {
  await page.goto(fileUrl, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#startOverlay", { state: "visible" });
  await page.click(mode === "moon" ? "#startMoonBtn" : "#startMarsBtn");
  await page.waitForTimeout(1300);
  await page.screenshot({ path: output });
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });

await capture(page, "moon", `${repoPath}/screenshots/moon.png`);
await capture(page, "mars", `${repoPath}/screenshots/mars.png`);

await browser.close();
