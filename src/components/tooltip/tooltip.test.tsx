import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Tooltip } from "./tooltip";

function tick(ms = 50) {
  return new Promise(r => setTimeout(r, ms));
}

describe("render & structure", () => {
  test("renders children inside wrapper", async () => {
    const screen = await render(
      <Tooltip content="tip"><button data-testid="child">Click</button></Tooltip>
    );
    const child = screen.getByTestId("child");
    await expect.element(child).toBeInTheDocument();
  });

  test("renders tooltip element with role=tooltip", async () => {
    const { container } = await render(
      <Tooltip content="Help text"><span>Trigger</span></Tooltip>
    );
    const tip = container.querySelector('[role="tooltip"]')!;
    expect(tip).not.toBeNull();
    expect(tip.textContent).toContain("Help text");
  });

  test("renders arrow element inside tooltip", async () => {
    const { container } = await render(
      <Tooltip content="tip"><span>Trigger</span></Tooltip>
    );
    const tip = container.querySelector('[role="tooltip"]')!;
    expect(tip.querySelector("span")).not.toBeNull();
  });

  test("tooltip is hidden by default", async () => {
    const { container } = await render(
      <Tooltip content="tip"><span>Trigger</span></Tooltip>
    );
    const tip = container.querySelector('[role="tooltip"]')!;
    expect(tip.className).not.toContain("visible");
    expect(tip.style.opacity).toBe("");
  });
});

describe("visibility", () => {
  test("shows tooltip on hover after delay", async () => {
    const screen = await render(
      <Tooltip content="tip" delay={10}><button data-testid="btn">Hover</button></Tooltip>
    );
    const btn = screen.getByTestId("btn");
    await btn.hover();
    await tick(30);
    const tip = screen.container.querySelector('[role="tooltip"]')! as HTMLElement;
    expect(tip.className).toContain("visible");
  });

  test("shows tooltip on focus after delay", async () => {
    const screen = await render(
      <Tooltip content="tip" delay={10}><input data-testid="inp" /></Tooltip>
    );
    const inpEl = await screen.getByTestId("inp").element() as HTMLElement;
    inpEl.focus();
    await tick(30);
    const tip = screen.container.querySelector('[role="tooltip"]')! as HTMLElement;
    expect(tip.className).toContain("visible");
  });

  test("hides tooltip when clicking outside", async () => {
    const screen = await render(
      <>
        <Tooltip content="tip" delay={10}><input data-testid="inp" /></Tooltip>
        <button data-testid="outside">Outside</button>
      </>
    );
    const inpEl = await screen.getByTestId("inp").element() as HTMLElement;
    inpEl.focus();
    await tick(30);
    const tip = screen.container.querySelector('[role="tooltip"]')! as HTMLElement;
    expect(tip.className).toContain("visible");

    const outside = screen.getByTestId("outside");
    await outside.click();
    expect(tip.className).not.toContain("visible");
  });

  test("rapid hover then click outside cancels show", async () => {
    const screen = await render(
      <>
        <Tooltip content="tip" delay={200}><button data-testid="btn">Hover</button></Tooltip>
        <button data-testid="outside">Outside</button>
      </>
    );
    const btn = screen.getByTestId("btn");
    await btn.hover();
    const outside = screen.getByTestId("outside");
    await outside.click();
    await tick(300);
    const tip = screen.container.querySelector('[role="tooltip"]')! as HTMLElement;
    expect(tip.className).not.toContain("visible");
  });

  test("sets inline opacity 1 when visible", async () => {
    const screen = await render(
      <Tooltip content="tip" delay={10}><button data-testid="btn">Hover</button></Tooltip>
    );
    const btn = screen.getByTestId("btn");
    await btn.hover();
    await tick(30);
    const tip = screen.container.querySelector('[role="tooltip"]')! as HTMLElement;
    expect(tip.style.opacity).toBe("1");
  });
});

describe("placement", () => {
  const placements = ["top", "bottom", "left", "right"] as const;

  for (const placement of placements) {
    test(`renders ${placement} placement`, async () => {
      const { container } = await render(
        <Tooltip content="tip" placement={placement}><span>T</span></Tooltip>
      );
      const tip = container.querySelector('[role="tooltip"]')!;
      expect(tip.className).toContain(placement);
    });
  }
});

describe("custom color", () => {
  test("sets --tooltip-bg CSS variable", async () => {
    const { container } = await render(
      <Tooltip content="tip" color="purple"><span>T</span></Tooltip>
    );
    const tip = container.querySelector('[role="tooltip"]')! as HTMLElement;
    expect(tip.style.getPropertyValue("--tooltip-bg")).toBe("purple");
  });
});

describe("displayName", () => {
  test("displayName is set", () => {
    expect(Tooltip.displayName).toBe("Tooltip");
  });
});

describe("HTML attribute passthrough", () => {
  test("passes className to wrapper", async () => {
    const { container } = await render(
      <Tooltip content="tip" className="extra"><span>T</span></Tooltip>
    );
    const wrapper = container.querySelector("span")!;
    expect(wrapper.className).toContain("extra");
  });

  test("passes style to wrapper", async () => {
    const { container } = await render(
      <Tooltip content="tip" style={{ margin: 10 }}><span>T</span></Tooltip>
    );
    const wrapper = container.querySelector("span")!;
    expect(wrapper.style.margin).toBe("10px");
  });
});

describe("accessibility", () => {
  test("tooltip has role attribute", async () => {
    const { container } = await render(
      <Tooltip content="Info"><span>Hover</span></Tooltip>
    );
    const tip = container.querySelector('[role="tooltip"]')!;
    expect(tip.getAttribute("role")).toBe("tooltip");
  });

  test("visible tooltip passes axe audit", async () => {
    const screen = await render(
      <Tooltip content="Additional information" delay={10}><button data-testid="btn">Trig</button></Tooltip>
    );
    const btn = screen.getByTestId("btn");
    await btn.hover();
    await tick(30);
    const tip = screen.container.querySelector('[role="tooltip"]')! as HTMLElement;
    const results = await axe.run(tip, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
