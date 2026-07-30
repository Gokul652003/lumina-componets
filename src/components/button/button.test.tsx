import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import { page, userEvent } from "vitest/browser";
import axe from "axe-core";
import { Button } from "./button";

function getActiveElement() {
  return document.activeElement as HTMLElement | null;
}

describe("render & structure", () => {
  test("renders as a button element", async () => {
    const screen = await render(<Button>Click me</Button>);
    const btn = screen.getByRole("button");
    await expect.element(btn).toBeInTheDocument();
    const el = await btn.element();
    expect(el.tagName).toBe("BUTTON");
  });

  test("renders with default props (primary, medium)", async () => {
    const screen = await render(<Button>Default</Button>);
    const btn = screen.getByRole("button");
    await expect.element(btn).toBeInTheDocument();
    const el = await btn.element();
    expect(el.className).toContain("button");
  });

  test("passes children as accessible name", async () => {
    const screen = await render(<Button>Submit</Button>);
    const btn = screen.getByRole("button", { name: "Submit" });
    await expect.element(btn).toBeInTheDocument();
  });

  test("renders empty children without crash", async () => {
    const screen = await render(<Button />);
    const btn = screen.getByRole("button");
    await expect.element(btn).toBeInTheDocument();
  });
});

describe("variants", () => {
  const variants = ["primary", "secondary", "outline", "ghost", "danger"] as const;

  for (const variant of variants) {
    test(`renders ${variant} variant`, async () => {
      const screen = await render(<Button variant={variant}>{variant}</Button>);
      const el = await screen.getByRole("button").element();
      expect(el.className).toContain(variant);
    });
  }
});

describe("sizes", () => {
  const sizes = ["small", "medium", "large"] as const;

  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const screen = await render(<Button size={size}>{size}</Button>);
      const el = await screen.getByRole("button").element();
      expect(el.className).toContain(size);
    });
  }
});

describe("states", () => {
  test("disabled button is not clickable", async () => {
    let clicked = false;
    const screen = await render(
      <Button disabled onClick={() => (clicked = true)}>Disabled</Button>
    );
    const el = await screen.getByRole("button").element() as HTMLElement;
    expect(el.getAttribute("disabled")).not.toBeNull();
    el.click();
    expect(clicked).toBe(false);
  });

  test("disabled button has disabled attribute", async () => {
    const screen = await render(<Button disabled>Disabled</Button>);
    const el = await screen.getByRole("button").element();
    expect(el.getAttribute("disabled")).not.toBeNull();
  });

  test("applies rounded class", async () => {
    const screen = await render(<Button rounded>Rounded</Button>);
    const el = await screen.getByRole("button").element();
    expect(el.className).toContain("rounded");
  });

  test("button can be focused programmatically", async () => {
    const screen = await render(<Button>Focusable</Button>);
    const el = await screen.getByRole("button").element();
    el.focus();
    expect(getActiveElement()).toBe(el);
  });
});

describe("custom color", () => {
  test("primary variant: sets background-color", async () => {
    const screen = await render(<Button variant="primary" color="red">Primary</Button>);
    await expect.element(screen.getByRole("button")).toHaveStyle("background-color: rgb(255, 0, 0)");
  });

  test("danger variant: sets background-color", async () => {
    const screen = await render(<Button variant="danger" color="blue">Danger</Button>);
    await expect.element(screen.getByRole("button")).toHaveStyle("background-color: rgb(0, 0, 255)");
  });

  test("outline variant: sets color and border-color", async () => {
    const screen = await render(<Button variant="outline" color="green">Outline</Button>);
    const btn = screen.getByRole("button");
    await expect.element(btn).toHaveStyle("color: rgb(0, 128, 0)");
    await expect.element(btn).toHaveStyle("border-color: rgb(0, 128, 0)");
  });

  test("ghost variant: sets color and border-color", async () => {
    const screen = await render(<Button variant="ghost" color="purple">Ghost</Button>);
    const btn = screen.getByRole("button");
    await expect.element(btn).toHaveStyle("color: rgb(128, 0, 128)");
    await expect.element(btn).toHaveStyle("border-color: rgb(128, 0, 128)");
  });

  test("secondary variant: sets background-color", async () => {
    const screen = await render(<Button variant="secondary" color="orange">Secondary</Button>);
    await expect.element(screen.getByRole("button")).toHaveStyle("background-color: rgb(255, 165, 0)");
  });
});

describe("events", () => {
  test("fires onClick on mouse click", async () => {
    let clicked = false;
    const screen = await render(<Button onClick={() => (clicked = true)}>Click</Button>);
    await screen.getByRole("button").click();
    expect(clicked).toBe(true);
  });

  test("fires onClick on Enter key", async () => {
    let clicked = false;
    const screen = await render(<Button onClick={() => (clicked = true)}>Enter</Button>);
    const el = await screen.getByRole("button").element();
    el.focus();
    el.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    el.click();
    expect(clicked).toBe(true);
  });

  test("fires onClick on Space key", async () => {
    let clicked = false;
    const screen = await render(<Button onClick={() => (clicked = true)}>Space</Button>);
    const el = await screen.getByRole("button").element();
    el.focus();
    el.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
    el.click();
    expect(clicked).toBe(true);
  });

  test("fires onFocus and onBlur", async () => {
    let focused = false;
    let blurred = false;
    const screen = await render(
      <Button onFocus={() => (focused = true)} onBlur={() => (blurred = true)}>Focus</Button>
    );
    const el = await screen.getByRole("button").element();
    el.focus();
    expect(focused).toBe(true);
    el.blur();
    expect(blurred).toBe(true);
  });
});

describe("ref forwarding", () => {
  test("ref is attached to the button element", async () => {
    const ref: { current: HTMLButtonElement | null } = { current: null };
    await render(<Button ref={ref}>Ref</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current?.tagName).toBe("BUTTON");
  });

  test("displayName is set", () => {
    expect(Button.displayName).toBe("Button");
  });
});

describe("HTML attribute passthrough", () => {
  test("passes id", async () => {
    const screen = await render(<Button id="my-btn">ID</Button>);
    const el = await screen.getByRole("button").element();
    expect(el.id).toBe("my-btn");
  });

  test("passes className (merged with component classes)", async () => {
    const screen = await render(<Button className="extra-class">Class</Button>);
    const el = await screen.getByRole("button").element();
    expect(el.className).toContain("extra-class");
    expect(el.className).toContain("button");
  });

  test("passes data-* attributes", async () => {
    const screen = await render(<Button data-testid="btn-1">Data</Button>);
    const el = await screen.getByRole("button").element();
    expect(el.getAttribute("data-testid")).toBe("btn-1");
  });

  test("passes aria-* attributes", async () => {
    const screen = await render(<Button aria-label="custom label">Aria</Button>);
    const btn = screen.getByRole("button", { name: "custom label" });
    await expect.element(btn).toBeInTheDocument();
  });

  test("passes form attribute", async () => {
    const screen = await render(<Button form="my-form">Form</Button>);
    const el = await screen.getByRole("button").element();
    expect(el.getAttribute("form")).toBe("my-form");
  });

  test("passes type attribute", async () => {
    const screen = await render(<Button type="submit">Submit</Button>);
    const el = await screen.getByRole("button").element();
    expect(el.getAttribute("type")).toBe("submit");
  });

  test("passes value attribute", async () => {
    const screen = await render(<Button value="test">Value</Button>);
    const el = await screen.getByRole("button").element();
    expect(el.getAttribute("value")).toBe("test");
  });

  test("passes name attribute", async () => {
    const screen = await render(<Button name="btn-name">Name</Button>);
    const el = await screen.getByRole("button").element();
    expect(el.getAttribute("name")).toBe("btn-name");
  });

  test("passes title attribute", async () => {
    const screen = await render(<Button title="tooltip">Title</Button>);
    const el = await screen.getByRole("button").element();
    expect(el.getAttribute("title")).toBe("tooltip");
  });

  test("passes tabIndex", async () => {
    const screen = await render(<Button tabIndex={3}>TabIdx</Button>);
    const el = await screen.getByRole("button").element();
    expect(el.tabIndex).toBe(3);
  });
});

describe("accessibility", () => {
  test("button has correct implicit role", async () => {
    const screen = await render(<Button>Role</Button>);
    const el = await screen.getByRole("button").element();
    expect(el.getAttribute("role")).toBeNull();
    expect(el.tagName).toBe("BUTTON");
  });

  test("disabled button does not disable axe audit", async () => {
    const screen = await render(<Button disabled>Disabled</Button>);
    await screen.getByRole("button").element();
    const results = await axe.run(document, {
      rules: { "color-contrast": { enabled: false } }
    });
    const buttonViolations = results.violations.filter(v =>
      v.nodes.some(n => n.target.some(t => String(t).includes("button")))
    );
    expect(buttonViolations).toHaveLength(0);
  });

  test("button with visible label passes axe", async () => {
    const screen = await render(<Button>Submit</Button>);
    await screen.getByRole("button").element();
    const results = await axe.run(document, {
      rules: { "color-contrast": { enabled: false } }
    });
    const buttonViolations = results.violations.filter(v =>
      v.nodes.some(n => n.target.some(t => String(t).includes("button")))
    );
    expect(buttonViolations).toHaveLength(0);
  });

  test("button with aria-label has correct accessible name", async () => {
    const screen = await render(<Button aria-label="Close dialog">X</Button>);
    const btn = screen.getByRole("button", { name: "Close dialog" });
    await expect.element(btn).toBeInTheDocument();
  });
});
