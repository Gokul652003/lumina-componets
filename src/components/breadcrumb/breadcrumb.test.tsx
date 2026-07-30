import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Breadcrumb } from "./breadcrumb";

const baseItems = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Electronics" },
];

describe("render & structure", () => {
  test("renders as nav with aria-label", async () => {
    const screen = await render(<Breadcrumb items={baseItems} data-testid="bc" />);
    const el = await screen.getByTestId("bc").element();
    expect(el.tagName).toBe("NAV");
    expect(el.getAttribute("aria-label")).toBe("breadcrumb");
  });

  test("renders an ordered list", async () => {
    const screen = await render(<Breadcrumb items={baseItems} data-testid="bc" />);
    const el = await screen.getByTestId("bc").element();
    const ol = el.querySelector("ol");
    expect(ol).not.toBeNull();
  });

  test("renders correct number of items", async () => {
    const screen = await render(<Breadcrumb items={baseItems} data-testid="bc" />);
    const el = await screen.getByTestId("bc").element();
    const items = el.querySelectorAll("li");
    expect(items.length).toBe(baseItems.length * 2 - 1);
  });

  test("last item has aria-current=page", async () => {
    const screen = await render(<Breadcrumb items={baseItems} data-testid="bc" />);
    const el = await screen.getByTestId("bc").element();
    const lastItem = el.querySelector("li:last-child span");
    expect(lastItem?.getAttribute("aria-current")).toBe("page");
  });

  test("renders with default size class", async () => {
    const screen = await render(<Breadcrumb items={baseItems} data-testid="bc" />);
    const el = await screen.getByTestId("bc").element();
    expect(el.className).toContain("breadcrumb");
  });
});

describe("sizes", () => {
  const sizes = ["sm", "md", "lg"] as const;

  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const screen = await render(<Breadcrumb items={baseItems} data-testid="bc" size={size} />);
      const el = await screen.getByTestId("bc").element();
      expect(el.className).toContain(size);
    });
  }
});

describe("items", () => {
  test("renders link items with href", async () => {
    const screen = await render(
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Page" }]} data-testid="bc" />
    );
    const el = await screen.getByTestId("bc").element();
    const link = el.querySelector("a");
    expect(link?.getAttribute("href")).toBe("/");
    expect(link?.textContent).toContain("Home");
  });

  test("renders text-only item (no href) as span", async () => {
    const screen = await render(
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Text only" }]} data-testid="bc" />
    );
    const el = await screen.getByTestId("bc").element();
    const lastSpan = el.querySelector("li:last-child span");
    expect(lastSpan?.textContent).toContain("Text only");
    expect(el.querySelector("li:nth-child(1) a")).not.toBeNull();
  });

  test("renders item with icon", async () => {
    const items = [
      { label: "Home", href: "/", icon: <span data-testid="home-icon">🏠</span> },
      { label: "Page" },
    ];
    const screen = await render(<Breadcrumb items={items} data-testid="bc" />);
    const el = await screen.getByTestId("bc").element();
    const iconEl = el.querySelector('[data-testid="home-icon"]');
    expect(iconEl).not.toBeNull();
  });

  test("single item renders correctly", async () => {
    const screen = await render(
      <Breadcrumb items={[{ label: "Alone" }]} data-testid="bc" />
    );
    const el = await screen.getByTestId("bc").element();
    const items = el.querySelectorAll("li");
    expect(items.length).toBe(1);
    expect(items[0]?.textContent).toBe("Alone");
  });

  test("two items have one separator", async () => {
    const screen = await render(
      <Breadcrumb items={[{ label: "A", href: "/a" }, { label: "B" }]} data-testid="bc" />
    );
    const el = await screen.getByTestId("bc").element();
    const separators = el.querySelectorAll("li[aria-hidden='true']");
    expect(separators.length).toBe(1);
  });

  test("item with onClick renders as anchor", async () => {
    const items = [
      { label: "Home", onClick: () => {} },
      { label: "Page" },
    ];
    const screen = await render(<Breadcrumb items={items} data-testid="bc" />);
    const el = await screen.getByTestId("bc").element();
    const link = el.querySelector("a");
    expect(link).not.toBeNull();
  });

  test("item with onClick fires on click", async () => {
    let clicked = false;
    const items = [
      { label: "Home", onClick: () => (clicked = true) },
      { label: "Page" },
    ];
    const screen = await render(<Breadcrumb items={items} data-testid="bc" />);
    const el = await screen.getByTestId("bc").element();
    const link = el.querySelector("a") as HTMLElement;
    link?.click();
    expect(clicked).toBe(true);
  });
});

describe("disabled items", () => {
  function getItemEls(container: Element) {
    return Array.from(container.querySelectorAll("li")).filter(
      li => li.getAttribute("aria-hidden") !== "true"
    );
  }

  test("disabled item has disabled class", async () => {
    const items = [
      { label: "Home", href: "/" },
      { label: "Products", href: "/products", disabled: true },
      { label: "Electronics" },
    ];
    const screen = await render(<Breadcrumb items={items} data-testid="bc" />);
    const el = await screen.getByTestId("bc").element();
    const itemEls = getItemEls(el);
    expect(itemEls[1]?.className).toContain("disabled");
  });

  test("disabled item has aria-disabled on link", async () => {
    const items = [
      { label: "Home", href: "/" },
      { label: "Products", href: "/products", disabled: true },
      { label: "Electronics" },
    ];
    const screen = await render(<Breadcrumb items={items} data-testid="bc" />);
    const el = await screen.getByTestId("bc").element();
    const itemEls = getItemEls(el);
    const link = itemEls[1]?.querySelector("a");
    expect(link?.getAttribute("aria-disabled")).toBe("true");
  });

  test("disabled item link has no href", async () => {
    const items = [
      { label: "Home", href: "/" },
      { label: "Products", href: "/products", disabled: true },
      { label: "Electronics" },
    ];
    const screen = await render(<Breadcrumb items={items} data-testid="bc" />);
    const el = await screen.getByTestId("bc").element();
    const itemEls = getItemEls(el);
    const link = itemEls[1]?.querySelector("a");
    expect(link?.getAttribute("href")).toBeNull();
  });

  test("disabled item does not fire onClick", async () => {
    let clicked = false;
    const items = [
      { label: "Home", href: "/" },
      { label: "Disabled", disabled: true, onClick: () => (clicked = true) },
      { label: "Last" },
    ];
    const screen = await render(<Breadcrumb items={items} data-testid="bc" />);
    const el = await screen.getByTestId("bc").element();
    const itemEls = getItemEls(el);
    const link = itemEls[1]?.querySelector("a") as HTMLElement;
    link?.click();
    expect(clicked).toBe(false);
  });
});

describe("separator", () => {
  test("renders default chevron separator", async () => {
    const screen = await render(<Breadcrumb items={baseItems} data-testid="bc" />);
    const el = await screen.getByTestId("bc").element();
    const separators = el.querySelectorAll("li[aria-hidden='true']");
    expect(separators.length).toBe(baseItems.length - 1);
    expect(separators[0]?.querySelector("svg")).not.toBeNull();
  });

  test("renders custom separator", async () => {
    const screen = await render(
      <Breadcrumb items={baseItems} separator={<span data-testid="custom-sep">/</span>} data-testid="bc" />
    );
    const el = await screen.getByTestId("bc").element();
    const sep = el.querySelector('[data-testid="custom-sep"]');
    expect(sep).not.toBeNull();
    expect(sep?.textContent).toBe("/");
  });
});

describe("maxItems collapse", () => {
  const manyItems = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Categories", href: "/categories" },
    { label: "Electronics", href: "/electronics" },
    { label: "Phones" },
  ];

  test("does not collapse when items <= maxItems", async () => {
    const screen = await render(
      <Breadcrumb items={manyItems} maxItems={10} data-testid="bc" />
    );
    const el = await screen.getByTestId("bc").element();
    const labels = el.querySelectorAll("li a, li span");
    expect(labels.length).toBe(manyItems.length);
  });

  test("collapses with ... when items > maxItems", async () => {
    const screen = await render(
      <Breadcrumb items={manyItems} maxItems={3} data-testid="bc" />
    );
    const el = await screen.getByTestId("bc").element();
    expect(el.textContent).toContain("...");
    expect(el.textContent).toContain("Home");
    expect(el.textContent).toContain("Phones");
  });

  test("collapse keeps first and last items", async () => {
    const screen = await render(
      <Breadcrumb items={manyItems} maxItems={3} data-testid="bc" />
    );
    const el = await screen.getByTestId("bc").element();
    const labels = el.querySelectorAll("li a, li span");
    expect(labels[0]?.textContent).toContain("Home");
    expect(labels[labels.length - 1]?.textContent).toContain("Phones");
  });

  test("collapse ... item is disabled", async () => {
    const screen = await render(
      <Breadcrumb items={manyItems} maxItems={3} data-testid="bc" />
    );
    const el = await screen.getByTestId("bc").element();
    const itemEls = Array.from(el.querySelectorAll("li")).filter(
      li => li.getAttribute("aria-hidden") !== "true"
    );
    const ellipsisLi = itemEls[1];
    expect(ellipsisLi?.textContent).toBe("...");
    expect(ellipsisLi?.className).toContain("disabled");
  });
});

describe("custom color", () => {
  test("applies color as CSS custom property", async () => {
    const screen = await render(
      <Breadcrumb items={baseItems} color="#7c3aed" data-testid="bc" />
    );
    const el = await screen.getByTestId("bc").element();
    expect(el.style.getPropertyValue("--breadcrumb-accent")).toBe("#7c3aed");
  });
});

describe("ref forwarding", () => {
  test("ref is attached to nav element", async () => {
    const ref: { current: HTMLElement | null } = { current: null };
    await render(<Breadcrumb items={baseItems} ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLElement);
    expect(ref.current?.tagName).toBe("NAV");
  });

  test("displayName is set", () => {
    expect(Breadcrumb.displayName).toBe("Breadcrumb");
  });
});

describe("HTML attribute passthrough", () => {
  test("passes className", async () => {
    const screen = await render(
      <Breadcrumb items={baseItems} className="extra" data-testid="bc" />
    );
    const el = await screen.getByTestId("bc").element();
    expect(el.className).toContain("extra");
    expect(el.className).toContain("breadcrumb");
  });

  test("passes id", async () => {
    const screen = await render(
      <Breadcrumb items={baseItems} id="my-bc" data-testid="bc" />
    );
    const el = await screen.getByTestId("bc").element();
    expect(el.id).toBe("my-bc");
  });

  test("passes style", async () => {
    const screen = await render(
      <Breadcrumb items={baseItems} style={{ margin: 10 }} data-testid="bc" />
    );
    const el = await screen.getByTestId("bc").element();
    expect(el.style.margin).toBe("10px");
  });
});

describe("accessibility", () => {
  test("breadcrumb passes axe audit", async () => {
    const screen = await render(<Breadcrumb items={baseItems} data-testid="bc" />);
    const el = await screen.getByTestId("bc").element();
    const results = await axe.run(el, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("collapsed breadcrumb passes axe audit", async () => {
    const items = [
      { label: "Home", href: "/" },
      { label: "Products", href: "/products" },
      { label: "Categories", href: "/categories" },
      { label: "Electronics", href: "/electronics" },
      { label: "Phones" },
    ];
    const screen = await render(
      <Breadcrumb items={items} maxItems={3} data-testid="bc" />
    );
    const el = await screen.getByTestId("bc").element();
    const results = await axe.run(el, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("disabled items breadcrumb passes axe audit", async () => {
    const items = [
      { label: "Home", href: "/" },
      { label: "Disabled", href: "/disabled", disabled: true },
      { label: "Last" },
    ];
    const screen = await render(<Breadcrumb items={items} data-testid="bc" />);
    const el = await screen.getByTestId("bc").element();
    const results = await axe.run(el, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
