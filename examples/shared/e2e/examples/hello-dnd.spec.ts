import { expect, test } from "@playwright/test";
import { openExample } from "../helpers";
import { center, drag, isInside, named } from "./helpers";

test("the card drags into the box, with no provider and no element of the wrappers", async ({
    page,
}) => {
    await openExample(page, "hello-dnd");
    const card = named(page, "Card");
    const box = named(page, "Box");
    // the wrappers render nothing: the attributes are on the app's own elements
    await expect(card).toHaveAttribute("data-dnd-part", "draggable");
    await expect(box).toHaveAttribute("data-dnd-part", "droppable");
    await expect(
        page.getByTestId("stage").locator("[data-dnd-part]"),
    ).toHaveCount(2);

    await drag(page, card, box, { release: false });
    await expect(card).toHaveAttribute("data-dnd-dragging", "");
    await expect(box).toHaveAttribute("data-dnd-over", "");
    await page.mouse.up();
    await expect(page.getByRole("status")).toHaveText(
        "The card is in the box.",
    );
    expect(await isInside(named(page, "Card"), named(page, "Box"))).toBe(true);
    await expect(named(page, "Card")).not.toHaveAttribute("data-dnd-dragging");
});

test("a click under the threshold is not a drag", async ({ page }) => {
    await openExample(page, "hello-dnd");
    await named(page, "Card").click();
    await expect(page.getByRole("status")).toContainText("in the tray");
});

test("the release after a drag cancelled with Escape clicks nothing, and the next click is the app's", async ({
    page,
}) => {
    await openExample(page, "hello-dnd");
    const card = named(page, "Card");
    const clicks = () =>
        page.evaluate(() => (window as { clicks?: number }).clicks ?? 0);
    await page.evaluate(() =>
        window.addEventListener("click", () => {
            const counted = window as { clicks?: number };
            counted.clicks = (counted.clicks ?? 0) + 1;
        }),
    );
    const start = await center(card);
    await drag(page, card, named(page, "Box"), { release: false });
    await page.keyboard.press("Escape");
    await expect(card).not.toHaveAttribute("data-dnd-dragging");
    // the button is still down: released over the card, back where it was
    await page.mouse.move(start.x, start.y, { steps: 5 });
    await page.mouse.up();
    await expect(page.getByRole("status")).toContainText("in the tray");
    expect(await clicks()).toBe(0);
    await card.click();
    expect(await clicks()).toBe(1);
});
