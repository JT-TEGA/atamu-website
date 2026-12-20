import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/our-story",
  "/what-we-do",
  "/leadership",
  "/members",
  "/events",
  "/gallery",
  "/events/11th-annual-retreat-ekpobaro-2023",
  "/join",
  "/partner",
  "/contact",
  "/privacy",
];

// Placeholder images live on Cloudinary; ignore load failures if the network blocks it.
const ignorable = (t: string) => /Failed to load resource|_next\/image|res\.cloudinary/.test(t);

for (const route of routes) {
  test(`${route} renders cleanly`, async ({ page }) => {
    const errors: string[] = [];
    page.on(
      "console",
      (m) => m.type() === "error" && !ignorable(m.text()) && errors.push(m.text()),
    );
    page.on("pageerror", (e) => errors.push(e.message));

    const res = await page.goto(route, { waitUntil: "networkidle" });
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(/Atamu Social Club of Nigeria/);
    await expect(page.locator("h1").first()).toBeVisible();
    const desc = await page.locator('meta[name="description"]').getAttribute("content");
    expect(desc?.length ?? 0).toBeGreaterThanOrEqual(120);
    expect(desc?.length ?? 0).toBeLessThanOrEqual(160);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, "no sideways scrolling").toBeLessThanOrEqual(0);
    expect(errors, "no console errors").toEqual([]);
  });
}

test("unknown pages return a branded 404", async ({ page }) => {
  for (const path of ["/nope", "/events/nope"]) {
    const res = await page.goto(path);
    expect(res?.status()).toBe(404);
    await expect(page.getByText("This page wandered off.")).toBeVisible();
  }
});

test("join form blocks an empty submit and focuses the first field", async ({ page }) => {
  await page.goto("/join", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /send my interest/i }).click();
  await expect(page.getByText("Please enter your first name.")).toBeVisible();
  await expect(page.getByLabel("First name")).toBeFocused();
});

test("partner form preselects the interest from the link", async ({ page }) => {
  await page.goto("/partner?interest=education-fund", { waitUntil: "networkidle" });
  await expect(page.locator('input[name="interest"]:checked')).toHaveValue("education-fund");
});

test("event calendar file downloads", async ({ request }) => {
  const res = await request.get("/events/13th-annual-retreat/calendar.ics");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toContain("text/calendar");
  expect(await res.text()).toContain("BEGIN:VEVENT");
});

test("SEO files exist", async ({ request }) => {
  expect((await request.get("/sitemap.xml")).status()).toBe(200);
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap:");
  const og = await request.get("/opengraph-image");
  expect(og.headers()["content-type"]).toBe("image/png");
});

test("mobile menu opens and closes with Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/", { waitUntil: "networkidle" });
  const button = page.getByRole("button", { name: /menu/i });
  await button.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(button).toBeFocused();
});
