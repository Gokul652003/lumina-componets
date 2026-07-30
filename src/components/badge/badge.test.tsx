import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Badge } from "./badge";

describe("render & structure", () => {
  test("renders as a span element", async () => {
    const screen = await render(<Badge data-testid="badge">New</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.tagName).toBe("SPAN");
  });

  test("renders children content", async () => {
    const screen = await render(<Badge data-testid="badge">42</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.textContent).toContain("42");
  });

  test("renders with default props (primary, md, rounded)", async () => {
    const screen = await render(<Badge data-testid="badge">Default</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.className).toContain("badge");
  });

  test("renders empty without crash", async () => {
    const screen = await render(<Badge data-testid="badge" />);
    const el = await screen.getByTestId("badge").element();
    expect(el).toBeTruthy();
  });
});

describe("variants", () => {
  const variants = ["primary", "secondary", "success", "warning", "danger", "info"] as const;

  for (const variant of variants) {
    test(`renders ${variant} variant`, async () => {
      const screen = await render(<Badge data-testid="badge" variant={variant}>{variant}</Badge>);
      const el = await screen.getByTestId("badge").element();
      expect(el.className).toContain(variant);
    });
  }
});

describe("sizes", () => {
  const sizes = ["sm", "md", "lg"] as const;

  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const screen = await render(<Badge data-testid="badge" size={size}>{size}</Badge>);
      const el = await screen.getByTestId("badge").element();
      expect(el.className).toContain(size);
    });
  }
});

describe("shapes", () => {
  test("renders rounded shape (default)", async () => {
    const screen = await render(<Badge data-testid="badge" shape="rounded">Rounded</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.className).toContain("rounded");
  });

  test("renders square shape", async () => {
    const screen = await render(<Badge data-testid="badge" shape="square">Square</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.className).toContain("square");
  });
});

describe("outline", () => {
  test("applies outline class when outline is true", async () => {
    const screen = await render(<Badge data-testid="badge" outline>Outline</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.className).toContain("outline");
  });

  test("does not apply outline class by default", async () => {
    const screen = await render(<Badge data-testid="badge">Normal</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.className).not.toContain("outline");
  });
});

describe("dot mode", () => {
  test("renders dot when dot prop is true", async () => {
    const screen = await render(<Badge data-testid="badge" dot />);
    const el = await screen.getByTestId("badge").element();
    expect(el.className).toContain("dot");
  });

  test("dot mode does not render children", async () => {
    const screen = await render(<Badge data-testid="badge" dot>Should not show</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.textContent).toBe("");
  });
});

describe("max truncation", () => {
  test("shows max+ when children exceeds max", async () => {
    const screen = await render(<Badge data-testid="badge" max={99}>{150}</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.textContent).toContain("99+");
  });

  test("shows exact value when children equals max", async () => {
    const screen = await render(<Badge data-testid="badge" max={99}>{99}</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.textContent).toContain("99");
    expect(el.textContent).not.toContain("+");
  });

  test("shows exact value when children is below max", async () => {
    const screen = await render(<Badge data-testid="badge" max={99}>{5}</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.textContent).toContain("5");
    expect(el.textContent).not.toContain("+");
  });

  test("does not truncate non-numeric children", async () => {
    const screen = await render(<Badge data-testid="badge" max={99}>New</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.textContent).toContain("New");
  });

  test("does not truncate when no max provided", async () => {
    const screen = await render(<Badge data-testid="badge">9999</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.textContent).toContain("9999");
  });
});

describe("removable", () => {
  test("renders remove button when removable is true", async () => {
    const screen = await render(<Badge data-testid="badge" removable>Tag</Badge>);
    const el = await screen.getByTestId("badge").element();
    const removeBtn = el.querySelector("button");
    expect(removeBtn).not.toBeNull();
  });

  test("does not render remove button when removable is not set", async () => {
    const screen = await render(<Badge data-testid="badge">Tag</Badge>);
    const el = await screen.getByTestId("badge").element();
    const removeBtn = el.querySelector("button");
    expect(removeBtn).toBeNull();
  });

  test("remove button calls onRemove when clicked", async () => {
    let removed = false;
    const screen = await render(
      <Badge data-testid="badge" removable onRemove={() => (removed = true)}>Tag</Badge>
    );
    const el = await screen.getByTestId("badge").element();
    const removeBtn = el.querySelector("button");
    removeBtn?.click();
    expect(removed).toBe(true);
  });

  test("remove button has tabIndex -1", async () => {
    const screen = await render(<Badge data-testid="badge" removable>Tag</Badge>);
    const el = await screen.getByTestId("badge").element();
    const removeBtn = el.querySelector("button");
    expect(removeBtn?.getAttribute("tabindex")).toBe("-1");
  });
});

describe("custom color", () => {
  test("applies color style", async () => {
    const screen = await render(
      <Badge data-testid="badge" color="red">Colored</Badge>
    );
    const el = await screen.getByTestId("badge").element();
    expect(el.style.color).toBe("red");
  });

  test("merges color with existing style", async () => {
    const screen = await render(
      <Badge data-testid="badge" color="blue" style={{ fontWeight: "bold" }}>Styled</Badge>
    );
    const el = await screen.getByTestId("badge").element();
    expect(el.style.color).toBe("blue");
    expect(el.style.fontWeight).toBe("bold");
  });
});

describe("displayName", () => {
  test("displayName is set", () => {
    expect(Badge.displayName).toBe("Badge");
  });
});

describe("HTML attribute passthrough", () => {
  test("passes className", async () => {
    const screen = await render(<Badge className="extra-class" data-testid="badge">Tag</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.className).toContain("extra-class");
    expect(el.className).toContain("badge");
  });

  test("passes inline style", async () => {
    const screen = await render(<Badge style={{ opacity: 0.5 }} data-testid="badge">Tag</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.style.opacity).toBe("0.5");
  });

  test("passes data-* attributes", async () => {
    const screen = await render(<Badge data-attr="test" data-testid="badge">Tag</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.getAttribute("data-attr")).toBe("test");
  });

  test("passes id", async () => {
    const screen = await render(<Badge id="my-badge" data-testid="badge">Tag</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.id).toBe("my-badge");
  });

  test("passes title", async () => {
    const screen = await render(<Badge title="badge tooltip" data-testid="badge">Tag</Badge>);
    const el = await screen.getByTestId("badge").element();
    expect(el.getAttribute("title")).toBe("badge tooltip");
  });
});

describe("accessibility", () => {
  test("removable badge remove button has accessible name", async () => {
    const screen = await render(
      <Badge data-testid="badge" removable>Tag</Badge>
    );
    const el = await screen.getByTestId("badge").element();
    const removeBtn = el.querySelector("button");
    expect(removeBtn?.getAttribute("aria-label")).toBe("Remove");
  });

  test("badge with content passes axe audit", async () => {
    const screen = await render(
      <Badge data-testid="badge" variant="primary">5</Badge>
    );
    const el = await screen.getByTestId("badge").element();
    const results = await axe.run(el, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("removable badge passes axe audit", async () => {
    const screen = await render(
      <Badge data-testid="badge" removable onRemove={() => {}}>Tag</Badge>
    );
    const el = await screen.getByTestId("badge").element();
    const results = await axe.run(el, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("dot badge passes axe audit", async () => {
    const screen = await render(
      <Badge data-testid="badge" dot variant="danger" />
    );
    const el = await screen.getByTestId("badge").element();
    const results = await axe.run(el, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
