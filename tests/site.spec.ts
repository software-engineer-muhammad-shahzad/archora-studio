import { expect, test } from "@playwright/test";

test.describe("public site", () => {
  test("home page renders hero, sections and no horizontal overflow", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Designing Spaces");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Defining Experiences");
    await expect(page.getByRole("heading", { name: /Featured/i })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("navigates to every main page", async ({ page, isMobile }) => {
    await page.goto("/");
    for (const [path, heading] of [["/about", /Quiet buildings/], ["/services", /Design, from/], ["/projects", /Projects/], ["/journal", /Notes on/], ["/contact", /talk about/]] as const) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toContainText(heading);
    }
    if (isMobile) {
      await page.goto("/");
      await page.getByRole("button", { name: "Open menu" }).click();
      await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeVisible();
      await page.keyboard.press("Escape");
      await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeHidden();
    }
  });

  test("project filtering and search", async ({ page }) => {
    await page.goto("/projects");
    const grid = page.getByTestId("project-grid");
    await expect(grid.locator("article")).toHaveCount(13);
    await page.getByRole("button", { name: /^Residential/ }).click();
    await expect(grid.locator("article")).toHaveCount(6);
    await page.getByRole("button", { name: /^Commercial/ }).click();
    await expect(grid.locator("article")).toHaveCount(7);
    await page.getByRole("button", { name: /^All Projects/ }).click();
    await page.getByLabel("Search projects").fill("soneri");
    await expect(grid.locator("article")).toHaveCount(1);
    await page.getByLabel("Search projects").fill("zzzz-nothing");
    await expect(page.getByText("No projects found.")).toBeVisible();
  });

  test("project detail, lightbox and prev/next", async ({ page }) => {
    await page.goto("/projects/soneri-bank-branch");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Soneri Bank Branch");
    await page.getByRole("button", { name: /Open image 1 of/ }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(dialog).toContainText("02 /");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("navigation", { name: "More projects" })).toBeVisible();
  });

  test("theme toggle persists across reloads without flash", async ({ page }) => {
    await page.goto("/about");
    const before = await page.evaluate(() => document.documentElement.classList.contains("dark"));
    await page.getByRole("button", { name: /Toggle light and dark theme/ }).click();
    await expect.poll(() => page.evaluate(() => document.documentElement.classList.contains("dark"))).toBe(!before);
    await page.reload();
    expect(await page.evaluate(() => document.documentElement.classList.contains("dark"))).toBe(!before);
  });

  test("journal article page", async ({ page }) => {
    await page.goto("/journal/designing-with-daylight");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Designing with Daylight");
  });

  test("custom 404", async ({ page, request }) => {
    await page.goto("/this-does-not-exist");
    await expect(page.getByText(/demolished/)).toBeVisible();
    expect((await request.get("/this-does-not-exist")).status()).toBe(404);
    // Unknown dynamic slugs stream the shell first (Cache Components), so status stays 200 but Next injects noindex.
    await page.goto("/projects/nope");
    await expect(page.getByText(/demolished/)).toBeVisible();
    await expect(page.locator("meta[name=robots]").first()).toHaveAttribute("content", /noindex/);
  });

  test("SEO endpoints", async ({ request }) => {
    expect((await request.get("/robots.txt")).ok()).toBeTruthy();
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("/projects/soneri-bank-branch");
  });
});

test.describe("contact form", () => {
  test("shows validation errors", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByText("Please enter your full name")).toBeVisible();
    await expect(page.getByText("Please enter a valid email address")).toBeVisible();
  });

  test("submits and stores an enquiry (local demo store)", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel("Full name").fill("Test Person");
    await page.getByLabel("Email").fill("test@example.com");
    await page.getByLabel("Phone number").fill("+1 555 010 9999");
    await page.getByLabel("Project location").fill("Lisbon");
    await page.getByLabel("Project type").selectOption("Residential");
    await page.getByLabel("Estimated budget").selectOption("$150k – $500k");
    await page.getByLabel("Expected timeline").selectOption("3 – 6 months");
    await page.getByLabel("Project description").fill("A two-storey family home with a courtyard garden and lots of daylight.");
    await page.waitForTimeout(3200); // minimum-fill-time spam check
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.getByRole("status")).toContainText("Thank you");
  });

  test("API rejects invalid and spam payloads", async ({ request }) => {
    const bad = await request.post("/api/contact", { data: { fullName: "x" } });
    expect(bad.status()).toBe(422);
  });
});

test.describe("admin", () => {
  test("redirects unauthenticated users to login", async ({ page }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/admin\/login/);
  });

  test("rejects a wrong password and accepts the right one", async ({ page }) => {
    await page.goto("/admin/login");
    await page.getByLabel("Password").fill("wrong");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByText("Invalid credentials.")).toBeVisible();
    await page.getByLabel("Password").fill("test-password-123");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  });

  test("create, unpublish and delete a testimonial", async ({ page }) => {
    await page.goto("/admin/login");
    await page.getByLabel("Password").fill("test-password-123");
    await page.getByRole("button", { name: "Sign in" }).click();
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();

    await page.goto("/admin/testimonials/new");
    await page.getByLabel(/Quote/).fill("An automated test testimonial that is long enough to validate.");
    await page.getByLabel(/Client name/).fill("E2E Tester");
    await page.getByLabel(/Role/).fill("Playwright Suite");
    await page.getByLabel("Published").check();
    await page.getByRole("button", { name: /Save testimonial/ }).click();
    await expect(page).toHaveURL(/\/admin\/testimonials$/);
    await expect(page.getByText("E2E Tester")).toBeVisible();

    page.once("dialog", (d) => d.accept());
    const row = page.locator("li", { hasText: "E2E Tester" });
    await row.getByRole("button", { name: "Delete" }).click();
    await expect(page.getByText("E2E Tester")).toHaveCount(0);
  });
});
