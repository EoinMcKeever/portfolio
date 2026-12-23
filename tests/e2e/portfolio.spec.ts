import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const urls = [
  "/",
  "/about",
  "/experience",
  "/projects",
  "/projects/git-push-cd-pipeline",
  "/contact",
  "/privacy",
];

test("opens the flagship, uses its contents and returns to the project list", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByRole("combobox")).toHaveCount(0);
  await page.getByRole("link", { name: "View case study" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Automated CI/CD Pipeline");
  await page.getByRole("link", { name: /Lab results/ }).click();
  await expect(page).toHaveURL(/#evidence$/);
  await expect(page.getByRole("table")).toContainText("1.0.3");
  await page.getByRole("link", { name: "All projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
});

test("theme choice survives reload, mobile menu supports Escape and navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Change colour theme" }).click();
  await page.getByRole("button", { name: "Dark", exact: true }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
  const toggle = page.getByRole("button", { name: "Open navigation" });
  await toggle.click();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page
    .getByRole("navigation", { name: "Mobile" })
    .getByRole("link", { name: "Contact" })
    .click();
  await expect(page.getByRole("button", { name: "Copy message" })).toBeVisible();
});

test("local email delivery is off and the CV is available", async ({ request }) => {
  const result = await request.post("/api/contact", { data: {} });
  expect(result.status()).toBe(503);
  expect(result.headers()["cache-control"]).toContain("no-store");
  const cv = await request.get("/documents/eoin-mc-keever-cv.pdf");
  expect(cv.status()).toBe(200);
  expect(cv.headers()["content-type"]).toMatch(/application\/pdf/);
  expect((await request.get("/projects/nonexistent-fixture")).status()).toBe(404);
});

for (const mode of ["dark", "light"] as const) {
  test("no horizontal overflow or axe violations in " + mode, async ({ page }) => {
    test.setTimeout(150000);
    await page.emulateMedia({ colorScheme: mode });
    for (const path of urls) {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await page.evaluate(() => document.fonts.ready.then(() => true));
      for (const [width, height] of [
        [320, 568],
        [390, 844],
        [430, 932],
        [768, 1024],
        [1024, 768],
        [1366, 768],
        [1440, 900],
        [1920, 1080],
        [2560, 1440],
      ]) {
        await page.setViewportSize({ width, height });
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
          ),
          path + " at " + width,
        ).toBe(true);
        if ([390, 1366].includes(width)) {
          const scan = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
            .analyze();
          expect(scan.violations, path + " at " + width).toEqual([]);
        }
      }
    }
  });
}

test("dark profile text stays bright on its actual section background", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  for (const path of ["/about", "/experience"]) {
    await page.goto(path);
    await expect(page.locator("html")).toHaveClass(/dark/);
    const copy = page.locator(
      ".profile-page .lead, .profile-page .prose p, .evidence p, .degrees p, .jobs .date, .job-body p, .job-body li",
    );
    expect(await copy.count()).toBeGreaterThan(5);
    const ratios = await copy.evaluateAll((elements) => {
      function luminance(rgb: string) {
        const [r, g, b] = rgb
          .match(/[0-9.]+/g)!
          .slice(0, 3)
          .map((value) => {
            const channel = Number(value) / 255;
            return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
          });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      }
      return elements.map((el) => {
        let surface = el;
        while (
          surface.parentElement &&
          getComputedStyle(surface).backgroundColor === "rgba(0, 0, 0, 0)"
        ) {
          surface = surface.parentElement;
        }
        const ink = luminance(getComputedStyle(el).color);
        const background = luminance(getComputedStyle(surface).backgroundColor);
        return (ink + 0.05) / (background + 0.05);
      });
    });
    expect(Math.min(...ratios), path).toBeGreaterThan(12);
  }
});
