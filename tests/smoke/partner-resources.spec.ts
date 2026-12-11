import { expect, test } from "@playwright/test";

test("About features Greenpill Nigeria and offers a clear path to the brand kit", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/about");

    const spotlight = page.locator("#greenpill-nigeria");
    await expect(spotlight.getByRole("heading", { name: "Greenpill Nigeria" })).toBeVisible();
    await expect(spotlight.getByRole("link", { name: "Read the Awka hub story" })).toHaveAttribute(
        "href",
        "https://greenpill.network/stories/greenpill-nigeria-tech-and-sun-round/",
    );

    const footer = page.getByRole("contentinfo");
    const resources = footer.getByRole("navigation", { name: "Footer resources" });
    const socials = footer.getByRole("navigation", { name: "TAS social media" });
    await expect(resources.getByRole("link", { name: "Brand kit", exact: true })).toHaveAttribute("href", "/brand");
    await expect(socials.getByRole("link", { name: "Brand kit", exact: true })).toHaveCount(0);
    await expect(socials.getByRole("link")).toHaveCount(3);
    await expect(page.getByRole("navigation", { name: "Primary", exact: true }).getByRole("link", { name: /brand kit/i })).toHaveCount(0);

    await page.locator("#brand-resources").getByRole("link", { name: "View the brand kit" }).click();
    await expect(page).toHaveURL(/\/brand$/);
    await expect(page.getByRole("link", { name: "Download full kit (ZIP)" })).toBeVisible();
    await expect(page.locator("#contact")).toHaveCount(0);
});

test("mobile partnership CTA on the brand page opens the About contact form", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/brand");
    await expect(page.locator("#contact")).toHaveCount(0);

    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page.getByRole("dialog").getByRole("link", { name: "Partner with TAS" }).click();
    await expect(page).toHaveURL(/\/about#contact$/);
    await expect(page.locator("#contact").getByRole("heading", { name: "Get in touch" })).toBeVisible();
    await expect(page.locator("#contact").getByRole("button", { name: "Send Message" })).toBeVisible();
});
