import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import { userEvent } from "vitest/browser";
import axe from "axe-core";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./accordion";

function renderAccordion(ui: React.ReactElement) {
  return render(ui);
}

describe("Accordion root", () => {
  test("renders container with accordion class", async () => {
    const screen = await renderAccordion(
      <Accordion><AccordionItem value="x"><AccordionTrigger>T</AccordionTrigger><AccordionContent>C</AccordionContent></AccordionItem></Accordion>
    );
    const accordion = screen.container.firstElementChild as HTMLElement;
    expect(accordion.className).toContain("accordion");
  });

  test("renders children", async () => {
    const screen = await renderAccordion(
      <Accordion>
        <AccordionItem value="1">
          <AccordionTrigger>Trigger 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="2">
          <AccordionTrigger>Trigger 2</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const btns = screen.container.querySelectorAll("button");
    expect(btns.length).toBe(2);
  });

  test("all items start closed by default", async () => {
    const screen = await renderAccordion(
      <Accordion>
        <AccordionItem value="1">
          <AccordionTrigger>T1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const content = screen.container.querySelector("[role='region']") as HTMLElement;
    expect(content.hidden).toBe(true);
  });

  test("defaultValue opens initial item", async () => {
    const screen = await renderAccordion(
      <Accordion defaultValue="1">
        <AccordionItem value="1">
          <AccordionTrigger>T1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="2">
          <AccordionTrigger>T2</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const regions = screen.container.querySelectorAll("[role='region']") as NodeListOf<HTMLElement>;
    expect(regions[0].hidden).toBe(false);
    expect(regions[1].hidden).toBe(true);
  });
});

describe("type single", () => {
  test("clicking a trigger opens its content", async () => {
    const screen = await renderAccordion(
      <Accordion type="single" collapsible>
        <AccordionItem value="1">
          <AccordionTrigger data-testid="trigger-1">T1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const trigger = screen.getByTestId("trigger-1");
    await trigger.click();
    const content = screen.container.querySelector("[role='region']") as HTMLElement;
    expect(content.hidden).toBe(false);
  });

  test("clicking the same trigger closes it (collapsible)", async () => {
    const screen = await renderAccordion(
      <Accordion type="single" collapsible>
        <AccordionItem value="1">
          <AccordionTrigger data-testid="trigger-1">T1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const trigger = screen.getByTestId("trigger-1");

    await trigger.click();
    const content = screen.container.querySelector("[role='region']") as HTMLElement;
    expect(content.hidden).toBe(false);

    await trigger.click();
    expect(content.hidden).toBe(true);
  });

  test("opening one item closes another", async () => {
    const screen = await renderAccordion(
      <Accordion type="single" collapsible>
        <AccordionItem value="1">
          <AccordionTrigger data-testid="t1">T1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="2">
          <AccordionTrigger data-testid="t2">T2</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    await screen.getByTestId("t1").click();
    await screen.getByTestId("t2").click();

    const regions = screen.container.querySelectorAll("[role='region']") as NodeListOf<HTMLElement>;
    expect(regions[0].hidden).toBe(true);
    expect(regions[1].hidden).toBe(false);
  });

  test("non-collapsible prevents closing the only open item", async () => {
    const screen = await renderAccordion(
      <Accordion type="single" collapsible={false}>
        <AccordionItem value="1">
          <AccordionTrigger data-testid="t1">T1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    await screen.getByTestId("t1").click();
    await screen.getByTestId("t1").click();
    const content = screen.container.querySelector("[role='region']") as HTMLElement;
    expect(content.hidden).toBe(false);
  });
});

describe("type multiple", () => {
  test("opening one item does not close another", async () => {
    const screen = await renderAccordion(
      <Accordion type="multiple">
        <AccordionItem value="1">
          <AccordionTrigger data-testid="t1">T1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="2">
          <AccordionTrigger data-testid="t2">T2</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
      </Accordion>
    );

    await screen.getByTestId("t1").click();
    await screen.getByTestId("t2").click();

    const regions = screen.container.querySelectorAll("[role='region']") as NodeListOf<HTMLElement>;
    expect(regions[0].hidden).toBe(false);
    expect(regions[1].hidden).toBe(false);
  });

  test("clicking same trigger toggles in multiple mode", async () => {
    const screen = await renderAccordion(
      <Accordion type="multiple">
        <AccordionItem value="1">
          <AccordionTrigger data-testid="t1">T1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const trigger = screen.getByTestId("t1");
    const content = screen.container.querySelector("[role='region']") as HTMLElement;

    await trigger.click();
    expect(content.hidden).toBe(false);

    await trigger.click();
    expect(content.hidden).toBe(true);
  });
});

describe("controlled mode", () => {
  test("value prop controls open state", async () => {
    let currentValue: string | string[] = "";
    const screen = await renderAccordion(
      <Accordion
        type="single"
        value="1"
        onChange={(v) => { currentValue = v; }}
      >
        <AccordionItem value="1">
          <AccordionTrigger data-testid="t1">T1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="2">
          <AccordionTrigger data-testid="t2">T2</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const regions = screen.container.querySelectorAll("[role='region']") as NodeListOf<HTMLElement>;
    expect(regions[0].hidden).toBe(false);
    expect(regions[1].hidden).toBe(true);
  });
});

describe("onChange callback", () => {
  test("fires onChange when item is toggled", async () => {
    let changed: string | string[] = "";
    const screen = await renderAccordion(
      <Accordion type="single" collapsible onChange={(v) => { changed = v; }}>
        <AccordionItem value="item-1">
          <AccordionTrigger data-testid="t1">T1</AccordionTrigger>
          <AccordionContent>C1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    await screen.getByTestId("t1").click();
    expect(changed).toBe("item-1");
  });

  test("fires onChange when closing (collapsible)", async () => {
    let changed: string | string[] = "item-1";
    const screen = await renderAccordion(
      <Accordion type="single" collapsible defaultValue="1" onChange={(v) => { changed = v; }}>
        <AccordionItem value="1">
          <AccordionTrigger data-testid="t1">T1</AccordionTrigger>
          <AccordionContent>C1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    await screen.getByTestId("t1").click();
    expect(changed).toBe("");
  });
});

describe("AccordionItem", () => {
  test("has data-state open/closed", async () => {
    const screen = await renderAccordion(
      <Accordion>
        <AccordionItem value="1" data-testid="item-1">
          <AccordionTrigger data-testid="t1">T1</AccordionTrigger>
          <AccordionContent>C1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const item = screen.getByTestId("item-1");
    const el = await item.element();
    expect(el.getAttribute("data-state")).toBe("closed");

    await screen.getByTestId("t1").click();
    expect(el.getAttribute("data-state")).toBe("open");
  });

  test("disabled item has data-disabled", async () => {
    const screen = await renderAccordion(
      <Accordion>
        <AccordionItem value="1" data-testid="item-1" disabled>
          <AccordionTrigger>T1</AccordionTrigger>
          <AccordionContent>C1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const el = await screen.getByTestId("item-1").element();
    expect(el.getAttribute("data-disabled")).not.toBeNull();
  });

  test("disabled item has disabled class", async () => {
    const screen = await renderAccordion(
      <Accordion>
        <AccordionItem value="1" data-testid="item-1" disabled>
          <AccordionTrigger>T1</AccordionTrigger>
          <AccordionContent>C1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const el = await screen.getByTestId("item-1").element();
    expect(el.className).toContain("disabled");
  });
});

describe("AccordionTrigger", () => {
  test("renders as a button", async () => {
    const screen = await renderAccordion(
      <Accordion>
        <AccordionItem value="1">
          <AccordionTrigger data-testid="trigger">T1</AccordionTrigger>
          <AccordionContent>C1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const el = await screen.getByTestId("trigger").element();
    expect(el.tagName).toBe("BUTTON");
  });

  test("aria-expanded is false when closed", async () => {
    const screen = await renderAccordion(
      <Accordion>
        <AccordionItem value="1">
          <AccordionTrigger data-testid="trigger">T1</AccordionTrigger>
          <AccordionContent>C1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const el = await screen.getByTestId("trigger").element();
    expect(el.getAttribute("aria-expanded")).toBe("false");
  });

  test("aria-expanded is true when open", async () => {
    const screen = await renderAccordion(
      <Accordion>
        <AccordionItem value="1">
          <AccordionTrigger data-testid="trigger">T1</AccordionTrigger>
          <AccordionContent>C1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const el = await screen.getByTestId("trigger").element();
    await screen.getByTestId("trigger").click();
    expect(el.getAttribute("aria-expanded")).toBe("true");
  });

  test("disabled trigger is not clickable", async () => {
    let changed = false;
    const screen = await renderAccordion(
      <Accordion onChange={() => { changed = true; }}>
        <AccordionItem value="1" disabled>
          <AccordionTrigger data-testid="trigger">T1</AccordionTrigger>
          <AccordionContent>C1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const el = await screen.getByTestId("trigger").element();
    expect(el.hasAttribute("disabled")).toBe(true);
    el.click();
    expect(changed).toBe(false);
  });

  test("chevron icon is present", async () => {
    const screen = await renderAccordion(
      <Accordion>
        <AccordionItem value="1">
          <AccordionTrigger data-testid="trigger">T1</AccordionTrigger>
          <AccordionContent>C1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const el = await screen.getByTestId("trigger").element();
    const svg = el.querySelector("svg");
    expect(svg).not.toBeNull();
  });
});

describe("keyboard interaction", () => {
  test("Enter key toggles accordion", async () => {
    const screen = await renderAccordion(
      <Accordion type="single" collapsible>
        <AccordionItem value="1">
          <AccordionTrigger data-testid="trigger">T1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const trigger = screen.getByTestId("trigger");
    const content = screen.container.querySelector("[role='region']") as HTMLElement;
    expect(content.hidden).toBe(true);

    (await trigger.element()).focus();
    await userEvent.keyboard("{Enter}");
    expect(content.hidden).toBe(false);
  });

  test("Space key toggles accordion", async () => {
    const screen = await renderAccordion(
      <Accordion type="single" collapsible>
        <AccordionItem value="1">
          <AccordionTrigger data-testid="trigger">T1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const trigger = screen.getByTestId("trigger");
    const content = screen.container.querySelector("[role='region']") as HTMLElement;
    expect(content.hidden).toBe(true);

    (await trigger.element()).focus();
    await userEvent.keyboard(" ");
    expect(content.hidden).toBe(false);
  });
});

describe("AccordionContent", () => {
  test("renders content with role=region", async () => {
    const screen = await renderAccordion(
      <Accordion>
        <AccordionItem value="1">
          <AccordionTrigger>T1</AccordionTrigger>
          <AccordionContent>Content here</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const region = screen.container.querySelector("[role='region']") as HTMLElement;
    expect(region).not.toBeNull();
  });

  test("content is initially hidden", async () => {
    const screen = await renderAccordion(
      <Accordion>
        <AccordionItem value="1">
          <AccordionTrigger>T1</AccordionTrigger>
          <AccordionContent>Content here</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const region = screen.container.querySelector("[role='region']") as HTMLElement;
    expect(region.hidden).toBe(true);
  });

  test("content becomes visible when triggered", async () => {
    const screen = await renderAccordion(
      <Accordion type="single" collapsible>
        <AccordionItem value="1">
          <AccordionTrigger data-testid="trigger">T1</AccordionTrigger>
          <AccordionContent>Content here</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const region = screen.container.querySelector("[role='region']") as HTMLElement;
    await screen.getByTestId("trigger").click();
    expect(region.hidden).toBe(false);
  });

  test("content has inner wrapper", async () => {
    const screen = await renderAccordion(
      <Accordion>
        <AccordionItem value="1">
          <AccordionTrigger>T1</AccordionTrigger>
          <AccordionContent>Content here</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const region = screen.container.querySelector("[role='region']") as HTMLElement;
    const inner = region.querySelector("div");
    expect(inner?.textContent).toBe("Content here");
  });
});

describe("displayName", () => {
  test("displayNames are set", () => {
    expect(Accordion.displayName).toBe("Accordion");
    expect(AccordionItem.displayName).toBe("AccordionItem");
    expect(AccordionTrigger.displayName).toBe("AccordionTrigger");
    expect(AccordionContent.displayName).toBe("AccordionContent");
  });
});



describe("accessibility", () => {
  test("basic accordion passes axe audit", async () => {
    const screen = await renderAccordion(
      <Accordion type="single" collapsible>
        <AccordionItem value="1">
          <AccordionTrigger data-testid="t1">Section 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="2">
          <AccordionTrigger data-testid="t2">Section 2</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    const el = screen.container.firstElementChild as HTMLElement;
    const results = await axe.run(el, {
      rules: { "color-contrast": { enabled: false }, "landmark-unique": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("open accordion passes axe audit", async () => {
    const screen = await renderAccordion(
      <Accordion type="single" collapsible>
        <AccordionItem value="1">
          <AccordionTrigger data-testid="t1">Section 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
      </Accordion>
    );
    await screen.getByTestId("t1").click();
    const el = screen.container.firstElementChild as HTMLElement;
    const results = await axe.run(el, {
      rules: { "color-contrast": { enabled: false }, "landmark-unique": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
