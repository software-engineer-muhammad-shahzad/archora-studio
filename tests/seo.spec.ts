import { expect, test } from "@playwright/test";

const routes = ["/", "/about", "/services", "/projects", "/journal", "/contact", "/projects/ruya-cafe", "/projects/soneri-bank-branch"];

test.describe("SEO", () => {
  test("staging/local build is blocked from indexing", async ({ request, page }) => {
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toMatch(/Disallow: \/\s*$/m);
    await page.goto("/about");
    await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", /noindex/);
  });

  test("sitemap lists public pages and no private routes", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    for (const p of ["/about", "/services", "/projects", "/journal", "/contact", "/projects/ruya-cafe"]) expect(xml).toContain(p);
    expect(xml).not.toContain("/admin");
    expect(xml).not.toContain("/api/");
  });

  test("every sitemap URL has a fixed lastmod date", async ({ request }) => {
    const xml = await (await request.get("/sitemap.xml")).text();
    const urls = xml.match(/<url>/g)?.length ?? 0;
    expect(urls).toBeGreaterThan(0);
    expect(xml.match(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g)).toHaveLength(urls);
  });

  test("web manifest and share image are served", async ({ request }) => {
    expect((await request.get("/manifest.webmanifest")).ok()).toBeTruthy();
    expect((await request.get("/og/the-fine-arch-og.jpg")).ok()).toBeTruthy();
  });

  const titles = new Map<string, string>();
  for (const path of routes) {
    test(`metadata, headings and schema: ${path}`, async ({ page }) => {
      await page.goto(path);
      const title = await page.title();
      expect(title.length).toBeGreaterThan(15);
      expect(titles.get(title) ?? path).toBe(path); // unique per page
      titles.set(title, path);
      const desc = await page.locator("meta[name=description]").getAttribute("content");
      expect(desc && desc.length >= 90 && desc.length <= 175).toBeTruthy();
      const canonical = await page.locator("link[rel=canonical]").getAttribute("href");
      expect(canonical).toMatch(path === "/" ? /^https?:\/\/[^/]+\/?$/ :new RegExp(`${path}$`));
      await expect(page.locator("meta[property='og:image']")).toHaveCount(1);
      await expect(page.locator("h1")).toHaveCount(1);
      const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(ld.length).toBeGreaterThan(1);
      const parsed = ld.map((t) => JSON.parse(t)); // throws if invalid
      expect(JSON.stringify(parsed)).toContain("ProfessionalService");
      expect(JSON.stringify(parsed)).toContain("BreadcrumbList");
      expect(await page.locator("img:not([alt])").count()).toBe(0);
    });
  }
});
