import { expect, test } from "@playwright/test";

for (const width of [390, 1280]) {
    test(`homepage links to the TAS project on Giveth at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto("/");

        const support = page.locator("#support");
        const donate = support.getByRole("link", { name: "Donate on Giveth", exact: true });
        await expect(support.getByRole("heading", { name: "Help keep TAS hubs free" })).toBeVisible();
        await expect(donate).toBeVisible();
        await expect(donate).toHaveAttribute("href", "https://www.giveth.io/project/tech-and-sun");
        await donate.focus();
        await expect(donate).toBeFocused();
    });
}
