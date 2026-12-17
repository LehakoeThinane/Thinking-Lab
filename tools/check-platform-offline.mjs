// Run against the production preview. Each check uses an isolated browser context with demo data.
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = "http://127.0.0.1:4186/";
const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || "chrome" });
try {
  for (const width of [390, 1024]) {
    const page = await browser.newPage({ viewport: { width, height: 800 }, reducedMotion: "reduce" });
    page.setDefaultTimeout(15000);
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.goto(base);
    await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
    const manifest = await page.evaluate(async () => (await fetch(document.querySelector('link[rel="manifest"]').href)).json());
    assert.equal(manifest.display, "standalone");
    for (const icon of manifest.icons) {
      const size = await page.evaluate(async path => {
        const img = new Image();
        img.src = path;
        await img.decode();
        return img.naturalWidth + "x" + img.naturalHeight;
      }, icon.src);
      assert.equal(size, icon.sizes);
    }
    await page.evaluate(async () => { await fetch("/brand/icon.png?cache-probe=1"); });
    const urls = await page.evaluate(async () => {
      const cache = await caches.open((await caches.keys()).find(key => key.startsWith("thinking-lab-web:")));
      return (await cache.keys()).map(r => r.url);
    });
    assert.equal(urls.filter(u => u.includes("/assets/units-")).length, 15);
    assert.ok(urls.every(u => u.startsWith(base) && !u.includes("?") && !u.includes("/lab/") && !u.includes("/clips/")));
    await page.context().setOffline(true);
    const response = await page.reload();
    assert.equal(await page.evaluate(async () => {
      const picture = new Image();
      picture.src = "/learning/pieces/tortoise.webp";
      await picture.decode();
      return picture.naturalWidth > 0;
    }), true);
    assert.ok(response.fromServiceWorker());
    const click = name => page.getByRole("button", { name, exact: true }).click();
    await click("Grown-ups: sign in");
    await click("Demo parent");
    await page.getByRole("button", { name: /^Open Brave Meerkat/ }).click();
    await page.getByRole("tab", { name: "Health" }).click();
    await page.getByLabel("Mood", { exact: true }).fill("Calm");
    await click("Save diary entry");
    await page.getByText("Diary entry saved.").waitFor();
    assert.deepEqual(errors, []);
    console.log(width, "offline launch and diary passed", urls.length, "static resources");
    await page.context().close();
  }
} finally {
  await browser.close();
}
