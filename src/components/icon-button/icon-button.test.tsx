import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { IconButton } from "./icon-button";

describe("render & structure", () => {
  test("renders as a button element", async () => {
    const screen = await render(<IconButton data-testid="ib" />);
    const el = await screen.getByTestId("ib").element();
    expect(el.tagName).toBe("BUTTON");
  });

  test("renders with default variant and size classes", async () => {
    const screen = await render(<IconButton data-testid="ib" />);
    const el = await screen.getByTestId("ib").element();
    expect(el.className).toContain("iconButton");
  });

  test("renders children", async () => {
    const screen = await render(
      <IconButton data-testid="ib"><span data-testid="child">★</span></IconButton>
    );
    const child = screen.getByTestId("child");
    await expect.element(child).toBeInTheDocument();
  });
});

describe("variants", () => {
  const variants = ["primary", "secondary", "outline", "ghost", "danger"] as const;

  for (const variant of variants) {
    test(`renders ${variant} variant`, async () => {
      const screen = await render(<IconButton data-testid="ib" variant={variant} />);
      const el = await screen.getByTestId("ib").element();
      expect(el.className).toContain(variant);
    });
  }
});

describe("sizes", () => {
  const sizes = ["small", "medium", "large"] as const;

  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const screen = await render(<IconButton data-testid="ib" size={size} />);
      const el = await screen.getByTestId("ib").element();
      expect(el.className).toContain(size);
    });
  }
});

describe("disabled state", () => {
  test("disabled attribute", async () => {
    const screen = await render(<IconButton data-testid="ib" disabled />);
    const el = await screen.getByTestId("ib").element() as HTMLButtonElement;
    expect(el.disabled).toBe(true);
  });

  test("does not fire onClick when disabled", async () => {
    let clicked = false;
    const screen = await render(
      <IconButton data-testid="ib" disabled onClick={() => { clicked = true; }} />
    );
    const el = await screen.getByTestId("ib").element();
    el.click();
    expect(clicked).toBe(false);
  });
});

describe("onClick", () => {
  test("fires onClick when clicked", async () => {
    let clicked = false;
    const screen = await render(
      <IconButton data-testid="ib" onClick={() => { clicked = true; }} />
    );
    const el = await screen.getByTestId("ib").element();
    el.click();
    expect(clicked).toBe(true);
  });
});

describe("custom color", () => {
  test("primary variant uses color as backgroundColor", async () => {
    const screen = await render(
      <IconButton data-testid="ib" variant="primary" color="red" />
    );
    const el = await screen.getByTestId("ib").element() as HTMLElement;
    expect(el.style.backgroundColor).toBe("red");
  });

  test("danger variant uses color as backgroundColor", async () => {
    const screen = await render(
      <IconButton data-testid="ib" variant="danger" color="#c00" />
    );
    const el = await screen.getByTestId("ib").element() as HTMLElement;
    expect(el.style.backgroundColor).toBe("rgb(204, 0, 0)");
  });

  test("outline variant uses color as color and borderColor", async () => {
    const screen = await render(
      <IconButton data-testid="ib" variant="outline" color="blue" />
    );
    const el = await screen.getByTestId("ib").element() as HTMLElement;
    expect(el.style.color).toBe("blue");
    expect(el.style.borderColor).toBe("blue");
  });

  test("ghost variant uses color as color and borderColor", async () => {
    const screen = await render(
      <IconButton data-testid="ib" variant="ghost" color="green" />
    );
    const el = await screen.getByTestId("ib").element() as HTMLElement;
    expect(el.style.color).toBe("green");
    expect(el.style.borderColor).toBe("green");
  });

  test("secondary variant uses color as backgroundColor", async () => {
    const screen = await render(
      <IconButton data-testid="ib" variant="secondary" color="#ff0" />
    );
    const el = await screen.getByTestId("ib").element() as HTMLElement;
    expect(el.style.backgroundColor).toBe("rgb(255, 255, 0)");
  });
});

describe("ref forwarding", () => {
  test("ref is attached to button element", async () => {
    const ref: { current: HTMLButtonElement | null } = { current: null };
    await render(<IconButton ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  test("displayName is set", () => {
    expect(IconButton.displayName).toBe("IconButton");
  });
});

describe("HTML attribute passthrough", () => {
  test("passes className", async () => {
    const screen = await render(<IconButton className="extra" data-testid="ib" />);
    const el = await screen.getByTestId("ib").element();
    expect(el.className).toContain("extra");
  });

  test("passes id", async () => {
    const screen = await render(<IconButton id="my-ib" data-testid="ib" />);
    const el = await screen.getByTestId("ib").element();
    expect(el.id).toBe("my-ib");
  });

  test("passes style", async () => {
    const screen = await render(<IconButton style={{ margin: 3 }} data-testid="ib" />);
    const el = await screen.getByTestId("ib").element() as HTMLElement;
    expect(el.style.margin).toBe("3px");
  });

  test("passes aria-label", async () => {
    const screen = await render(<IconButton aria-label="Close" data-testid="ib" />);
    const el = await screen.getByTestId("ib").element();
    expect(el.getAttribute("aria-label")).toBe("Close");
  });

  test("passes type attribute", async () => {
    const screen = await render(<IconButton type="submit" data-testid="ib" />);
    const el = await screen.getByTestId("ib").element() as HTMLButtonElement;
    expect(el.type).toBe("submit");
  });
});

describe("accessibility", () => {
  test("passes axe audit", async () => {
    const screen = await render(
      <IconButton aria-label="Search" data-testid="ib" />
    );
    const el = await screen.getByTestId("ib").element();
    const results = await axe.run(el, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("disabled passes axe audit", async () => {
    const screen = await render(
      <IconButton aria-label="Disabled" disabled data-testid="ib" />
    );
    const el = await screen.getByTestId("ib").element();
    const results = await axe.run(el, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
