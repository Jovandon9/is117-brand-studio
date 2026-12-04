import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const variant of ["a", "b"]) {
  test(
    variant +
      ": validates size/quantity/name, saves once, and reloads exact reference and total",
    async ({ page }) => {
      await page.goto("/shop-" + variant + ".html");
      await page
        .getByRole("button", { name: "Place demo order", exact: true })
        .click();
      await expect(page.locator("#size-error")).toBeVisible();
      await expect(page.locator("#alias-error")).toBeVisible();
      await expect(page.locator("#history-list li")).toHaveCount(0);
      await page.getByLabel("M", { exact: true }).check();
      await expect(page.locator("#size-error")).toBeHidden();
      await expect(page.locator("#alias-error")).toBeVisible();
      await expect(
        page.getByLabel("Fictional name", { exact: true }),
      ).toHaveAttribute("aria-invalid", "true");
      await page
        .getByLabel("Fictional name", { exact: true })
        .fill("Demo Shopper");
      for (const quantity of ["0", "1.5", "11", ""]) {
        await page.getByLabel("Quantity", { exact: true }).fill(quantity);
        await page
          .getByRole("button", { name: "Place demo order", exact: true })
          .click();
        await expect(page.locator("#quantity-error")).toBeVisible();
        await expect(page.locator("#history-list li")).toHaveCount(0);
      }
      await page.getByLabel("Quantity", { exact: true }).fill("2");
      await expect(page.locator("#total")).toHaveText("$50.00");
      await page
        .getByRole("button", { name: "Place demo order", exact: true })
        .click();
      await expect(page.locator("#confirmation")).toBeVisible();
      const reference = (
        await page.locator("#confirmation-detail").innerText()
      ).match(/ICED-[A-F0-9]{16}/)[0];
      await expect(
        page.getByRole("button", { name: "Place demo order", exact: true }),
      ).toBeDisabled();
      await expect(page.locator("#history-list li")).toHaveCount(1);
      await page.reload();
      await expect(page.locator("#history-list")).toContainText(reference);
      await expect(page.locator("#history-list")).toContainText("$50.00");
      await page.goto("/shop-" + (variant === "a" ? "b" : "a") + ".html");
      await expect(page.locator("#history-list")).toContainText(reference);
      await page
        .getByRole("button", { name: "Clear demo history", exact: true })
        .click();
      await page
        .getByRole("button", { name: "Yes, clear demo history", exact: true })
        .click();
      await page.reload();
      await expect(page.locator("#history-list li")).toHaveCount(0);
    },
  );
  test(
    variant + ": keyboard, mobile layout and automated accessibility",
    async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await page.goto("/shop-" + variant + ".html");
      await page.keyboard.press("Tab");
      await expect(
        page.getByRole("link", { name: "Skip to shop" }),
      ).toBeFocused();
      await page.keyboard.press("Enter");
      await page.getByLabel("S", { exact: true }).focus();
      await page.keyboard.press("Space");
      await page.keyboard.press("ArrowRight");
      await expect(page.getByLabel("M", { exact: true })).toBeChecked();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
      expect(
        (
          await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
            .analyze()
        ).violations,
      ).toEqual([]);
    },
  );
}
test("blocked browser storage never claims success", async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new Error("blocked");
    };
  });
  await page.goto("/shop-a.html");
  await page.getByLabel("M", { exact: true }).check();
  await page.getByLabel("Fictional name", { exact: true }).fill("Demo Shopper");
  await page
    .getByRole("button", { name: "Place demo order", exact: true })
    .click();
  await expect(page.locator("#form-status")).toContainText(
    "No order is confirmed",
  );
  await expect(page.locator("#confirmation")).toBeHidden();
});
test("corrupt saved history can be cleared without inventing an order", async ({
  page,
}) => {
  await page.goto("/shop-b.html");
  await page.evaluate(() =>
    localStorage.setItem("iced-t:demo-orders:v1", "bad json"),
  );
  await page.reload();
  await expect(page.locator("#history-status")).toContainText("cannot be read");
  await page
    .getByRole("button", { name: "Clear demo history", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Yes, clear demo history", exact: true })
    .click();
  await expect(page.locator("#history-status")).toContainText("No demo orders");
});
