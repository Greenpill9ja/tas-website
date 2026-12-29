import { expect, test } from "@playwright/test";

for (const width of [320, 390, 768, 1280]) {
    test(`homepage links to the TAS project on Giveth at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto("/");

        const support = page.locator("#support");
        const frame = support.getByTestId("giveth-glass-frame");
        const donate = frame.getByRole("link", { name: "Donate on Giveth", exact: true });
        const mark = frame.getByTestId("giveth-watermark");
        const heading = frame.getByRole("heading", { name: "Help keep TAS hubs free" });
        await expect(support.getByTestId("giveth-glass-frame")).toHaveCount(1);
        await expect(heading).toBeVisible();
        await expect(frame.getByText("Support free access to solar power, internet, and space to learn and build.")).toBeVisible();
        await expect(donate).toBeVisible();
        await expect(donate).toHaveAttribute("href", "https://www.giveth.io/project/tech-and-sun");
        await expect(mark).toHaveAttribute("aria-hidden", "true");
        await expect(frame).toHaveCSS("overflow", "hidden");
        await donate.scrollIntoViewIfNeeded();
        await expect(mark.locator("img")).toHaveJSProperty("complete", true);
        await expect.poll(() => mark.locator("img").evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
        const normalFilter = await mark.evaluate((node) => getComputedStyle(node).filter);
        const frameBox = await frame.boundingBox();
        const markBox = await mark.boundingBox();
        const headingBox = await heading.boundingBox();
        const donateBox = await donate.boundingBox();
        if (!frameBox || !markBox || !headingBox || !donateBox) throw new Error("Missing Donate panel geometry");
        expect(frameBox.width).toBeGreaterThan(width * 0.8);
        expect(headingBox.x).toBeGreaterThan(frameBox.x);
        expect(markBox.width).toBeGreaterThanOrEqual(240);
        expect(markBox.x + markBox.width / 2).toBeGreaterThan(donateBox.x + donateBox.width / 2);
        expect(donateBox.x).toBeGreaterThan(frameBox.x);
        expect(donateBox.x + donateBox.width).toBeLessThan(frameBox.x + frameBox.width);
        await donate.focus();
        await expect(donate).toBeFocused();
        await expect.poll(() => mark.evaluate((node) => getComputedStyle(node).filter)).not.toBe(normalFilter);
        await expect(frame).toHaveCSS("overflow", "hidden");
    });
}
