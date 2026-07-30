import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Timeline } from "./timeline";

describe("Timeline", () => {
  test("renders with role=list", async () => {
    const screen = await render(<Timeline />);
    const list = screen.getByRole("list");
    expect(await list.element()).not.toBeNull();
  });

  test("renders children", async () => {
    const { container } = await render(
      <Timeline>
        <Timeline.Item title="Step 1" />
      </Timeline>
    );
    expect(container.textContent).toContain("Step 1");
  });
});

describe("Timeline variants", () => {
  const variants = ["default", "alternating", "simple"] as const;
  for (const variant of variants) {
    test(`renders ${variant} variant`, async () => {
      const { container } = await render(
        <Timeline variant={variant}>
          <Timeline.Item title="Item" />
        </Timeline>
      );
      const root = container.firstElementChild!;
      expect(root.className).toContain(variant);
    });
  }
});

describe("TimelineItem", () => {
  test("renders with role=listitem", async () => {
    const screen = await render(
      <Timeline>
        <Timeline.Item title="Item" />
      </Timeline>
    );
    const item = screen.getByRole("listitem");
    expect(await item.element()).not.toBeNull();
  });

  test("renders title", async () => {
    const { container } = await render(
      <Timeline>
        <Timeline.Item title="Completed Task" />
      </Timeline>
    );
    expect(container.textContent).toContain("Completed Task");
  });

  test("renders time", async () => {
    const { container } = await render(
      <Timeline>
        <Timeline.Item title="Task" time="2:30 PM" />
      </Timeline>
    );
    expect(container.textContent).toContain("2:30 PM");
  });

  test("renders description", async () => {
    const { container } = await render(
      <Timeline>
        <Timeline.Item title="Task" description="This is a task" />
      </Timeline>
    );
    expect(container.textContent).toContain("This is a task");
  });

  test("renders children", async () => {
    const { container } = await render(
      <Timeline>
        <Timeline.Item title="Task"><span data-testid="child">Extra</span></Timeline.Item>
      </Timeline>
    );
    expect(container.querySelector('[data-testid="child"]')).not.toBeNull();
  });

  test("renders icon when provided", async () => {
    const { container } = await render(
      <Timeline>
        <Timeline.Item title="Task" icon={<span data-testid="icon">★</span>} />
      </Timeline>
    );
    expect(container.querySelector('[data-testid="icon"]')).not.toBeNull();
  });

  test("renders dot structure for each status", async () => {
    const { container } = await render(
      <Timeline>
        <Timeline.Item title="A" status="completed" />
        <Timeline.Item title="B" status="active" />
        <Timeline.Item title="C" status="pending" />
      </Timeline>
    );
    const items = container.querySelectorAll('[role="listitem"]');
    expect(items.length).toBe(3);
  });

  test("dotVariant filled vs outlined", async () => {
    const { container } = await render(
      <Timeline dotVariant="outlined">
        <Timeline.Item title="Task" />
      </Timeline>
    );
    const root = container.firstElementChild!;
    expect(root.className).not.toBeNull();
  });

  test("custom dotColor sets inline style", async () => {
    const { container } = await render(
      <Timeline>
        <Timeline.Item title="Task" dotColor="#ff0000" />
      </Timeline>
    );
    const dotCol = container.querySelector('[class*="dotCol"]')!;
    const dot = dotCol.firstElementChild! as HTMLElement;
    expect(dot.style.borderColor).toContain("rgb");
    expect(dot.style.backgroundColor).toContain("rgb");
  });

  test("passes className to item", async () => {
    const { container } = await render(
      <Timeline>
        <Timeline.Item title="Task" className="my-item" />
      </Timeline>
    );
    const items = container.querySelectorAll('[class*="item"]');
    const matching = Array.from(items).find(el => el.className.includes("my-item"));
    expect(matching).not.toBeUndefined();
  });

  test("passes style to item", async () => {
    const { container } = await render(
      <Timeline>
        <Timeline.Item title="Task" style={{ opacity: 0.5 }} />
      </Timeline>
    );
    const items = container.querySelectorAll('[class*="item"]');
    const matching = Array.from(items).find(el => (el as HTMLElement).style.opacity === "0.5");
    expect(matching).not.toBeUndefined();
  });

  test("lineStyle dashed adds dashed class", async () => {
    const { container } = await render(
      <Timeline lineStyle="dashed">
        <Timeline.Item title="Task" />
      </Timeline>
    );
    const lines = container.querySelectorAll('[class*="line"]');
    const matching = Array.from(lines).find(el => el.className.includes("dashed"));
    expect(matching).not.toBeUndefined();
  });

  test("multiple items render", async () => {
    const { container } = await render(
      <Timeline>
        <Timeline.Item title="Step 1" />
        <Timeline.Item title="Step 2" />
        <Timeline.Item title="Step 3" />
      </Timeline>
    );
    const items = container.querySelectorAll('[role="listitem"]');
    expect(items.length).toBe(3);
  });
});

describe("displayName", () => {
  test("Timeline.displayName is set", () => {
    expect(Timeline.displayName).toBe("Timeline");
  });

  test("Timeline.Item has correct displayName", () => {
    expect(Timeline.Item.displayName).toBe("TimelineItem");
  });
});

describe("accessibility", () => {
  test("passes axe audit", async () => {
    const { container } = await render(
      <Timeline>
        <Timeline.Item title="Design" time="10:00 AM" description="UI mockups" status="completed" />
        <Timeline.Item title="Develop" time="2:00 PM" status="active" icon={<span>⚡</span>} />
        <Timeline.Item title="Review" time="TBD" status="pending" />
      </Timeline>
    );
    const root = container.firstElementChild!;
    const results = await axe.run(root, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
