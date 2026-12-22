import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import assert from "node:assert/strict";
const base = "http://localhost:3000",
  out = process.env.QA_DIR || "qa";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const urls = [
    ...(await (await fetch(base + "/sitemap.xml")).text()).matchAll(
      /<loc>[^<]+?<\/loc>/g,
    ),
  ].map((m) => new URL(m[0].slice(5, -6)).pathname);
  assert(urls.length >= 18);
  const page = await browser.newPage({ reducedMotion: "reduce" });
  const links = new Set(),
    errors = [];
  page.on("pageerror", (err) => errors.push(String(err)));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  for (const width of [1440, 390, 820]) {
    await page.setViewportSize({ width, height: width === 1440 ? 960 : 900 });
    for (const url of urls) {
      await page.goto(base + url);
      await page.evaluate(() => document.fonts.ready);
      assert.equal(
        new URL(
          await page.locator('link[rel="canonical"]').getAttribute("href"),
        ).pathname,
        url,
      );
      assert.equal(await page.locator("h1").count(), 1);
      assert((await page.title()).length > 4);
      await page.evaluate(() =>
        Promise.all(
          Array.from(document.images, (i) => {
            i.loading = "eager";
            return i.decode();
          }),
        ),
      );
      assert.equal(
        await page.locator("html").getAttribute("lang"),
        url.slice(1, 3),
      );
      for (const href of await page
        .locator("a")
        .evaluateAll((as) => as.map((a) => a.href)))
        links.add(href);
      for (const theme of ["dark", "light"]) {
        await page.evaluate(
          (t) => (document.documentElement.dataset.theme = t),
          theme,
        );
        if (await page.evaluate(() => document.body.scrollWidth > innerWidth))
          errors.push(width + url);
        await page.screenshot({
          fullPage: true,
          path:
            out + "/" + width + url.replaceAll("/", "-") + "-" + theme + ".jpg",
          quality: 80,
        });
      }
    }
  }
  for (const href of links) {
    const url = new URL(href);
    if (url.origin === base) {
      assert(urls.includes(url.pathname), href);
      if (url.hash) {
        await page.goto(href);
        assert(await page.locator(url.hash).count());
      }
    } else console.log("External", href);
  }
  await page.goto(base + "/en");
  await page.keyboard.press("Tab");
  assert(await page.locator(".skip:focus").count());
  await page.locator(".menu").focus();
  await page.keyboard.press("Enter");
  await page.locator(".popup").waitFor();
  await page.keyboard.press("Escape");
  assert(await page.locator(".menu:focus").count());
  await page.locator(".theme").click();
  await page.locator("[lang=fr]").click();
  await page.waitForURL("**/fr");
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
  await page.setViewportSize({ width: 320, height: 740 });
  await page.locator(".menu").click();
  await page.locator('.popup a[href="/fr/work"]').click();
  await page.waitForURL("**/fr/work");
  await page.locator(".card").first().click();
  await page.waitForURL("**/fr/work/nexus");
  assert(await page.evaluate(() => document.body.scrollWidth <= innerWidth));
  await page.locator('.languages a[lang="en"]').click();
  await page.waitForURL("**/en/work/nexus");
  assert.deepEqual(errors, []);
  console.log(urls.length, "routes", links.size, "links checked");
} finally {
  await browser.close();
}
