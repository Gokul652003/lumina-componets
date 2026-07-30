import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Sidebar, SidebarItem } from "./sidebar";

function tick(ms = 50) {
  return new Promise(r => setTimeout(r, ms));
}

describe("Sidebar", () => {
  test("renders aside with aria-label", async () => {
    const screen = await render(<Sidebar />);
    const aside = screen.getByRole("complementary");
    expect(await aside.element()).not.toBeNull();
    expect(await aside.element()).toHaveAttribute("aria-label", "Sidebar");
  });

  test("renders toggle button by default", async () => {
    const { container } = await render(<Sidebar />);
    const toggle = container.querySelector("button");
    expect(toggle).not.toBeNull();
  });

  test("toggleButton=false hides toggle button", async () => {
    const { container } = await render(<Sidebar toggleButton={false} />);
    expect(container.querySelector("button")).toBeNull();
  });

  test("renders header when provided", async () => {
    const { container } = await render(<Sidebar header={<span data-testid="hdr">Header</span>} />);
    expect(container.querySelector('[data-testid="hdr"]')).not.toBeNull();
  });

  test("renders footer when provided", async () => {
    const { container } = await render(<Sidebar footer={<span data-testid="ftr">Footer</span>} />);
    expect(container.querySelector('[data-testid="ftr"]')!.textContent).toContain("Footer");
  });

  test("renders children", async () => {
    const { container } = await render(<Sidebar><span data-testid="child">Content</span></Sidebar>);
    expect(container.querySelector('[data-testid="child"]')).not.toBeNull();
  });

  test("has collapsed class when collapsed prop is true", async () => {
    const { container } = await render(<Sidebar collapsed />);
    const aside = container.firstElementChild!;
    expect(aside.className).toContain("collapsed");
  });

  test("does not have collapsed class when collapsed is false", async () => {
    const { container } = await render(<Sidebar collapsed={false} />);
    const aside = container.firstElementChild!;
    expect(aside.className).not.toContain("collapsed");
  });

  test("toggle click fires onCollapsedChange", async () => {
    let collapsedVal: boolean | undefined;
    const { container } = await render(
      <Sidebar onCollapsedChange={(c) => { collapsedVal = c; }} />
    );
    const toggle = container.querySelector("button")!;
    toggle.click();
    await tick();
    expect(collapsedVal).toBe(true);
  });

  test("toggle second click toggles back (uncontrolled)", async () => {
    let collapsedVal = false;
    const { container } = await render(
      <Sidebar onCollapsedChange={(c) => { collapsedVal = c; }} />
    );
    const toggle = container.querySelector("button")!;
    toggle.click();
    await tick();
    expect(collapsedVal).toBe(true);
    toggle.click();
    await tick();
    expect(collapsedVal).toBe(false);
  });

  test("defaultCollapsed sets initial collapsed state", async () => {
    const { container } = await render(<Sidebar defaultCollapsed />);
    const aside = container.firstElementChild!;
    expect(aside.className).toContain("collapsed");
  });

  test("passes className to wrapper", async () => {
    const { container } = await render(<Sidebar className="my-sidebar" />);
    const aside = container.firstElementChild!;
    expect(aside.className).toContain("my-sidebar");
  });

  test("passes style to wrapper", async () => {
    const { container } = await render(<Sidebar style={{ opacity: 0.5 }} />);
    const aside = container.firstElementChild! as HTMLElement;
    expect(aside.style.opacity).toBe("0.5");
  });

  test("toggle button aria-label reflects collapsed state", async () => {
    const { container } = await render(<Sidebar collapsed />);
    const toggle = container.querySelector("button")!;
    expect(toggle.getAttribute("aria-label")).toContain("Expand");
  });
});

describe("SidebarItem", () => {
  test("renders button with label", async () => {
    const { container } = await render(<SidebarItem label="Home" />);
    const btn = container.querySelector("button")!;
    expect(btn).not.toBeNull();
    expect(btn.textContent).toContain("Home");
  });

  test("renders icon when provided", async () => {
    const { container } = await render(
      <SidebarItem label="Home" icon={<span data-testid="icon">🏠</span>} />
    );
    expect(container.querySelector('[data-testid="icon"]')).not.toBeNull();
  });

  test("renders badge when provided", async () => {
    const { container } = await render(
      <SidebarItem label="Home" badge={<span data-testid="badge">3</span>} />
    );
    expect(container.querySelector('[data-testid="badge"]')).not.toBeNull();
  });

  test("active adds aria-current", async () => {
    const { container } = await render(<SidebarItem label="Home" active />);
    const btn = container.querySelector("button")!;
    expect(btn.getAttribute("aria-current")).toBe("page");
  });

  test("disabled sets disabled attribute", async () => {
    const { container } = await render(<SidebarItem label="Home" disabled />);
    const btn = container.querySelector("button")! as HTMLButtonElement;
    expect(btn.disabled).toBe(true);
  });

  test("onClick fires on click", async () => {
    let clicked = false;
    const { container } = await render(<SidebarItem label="Home" onClick={() => { clicked = true; }} />);
    container.querySelector("button")!.click();
    await tick();
    expect(clicked).toBe(true);
  });

  test("onClick not called when disabled", async () => {
    let clicked = false;
    const { container } = await render(<SidebarItem label="Home" disabled onClick={() => { clicked = true; }} />);
    container.querySelector("button")!.click();
    await tick();
    expect(clicked).toBe(false);
  });

  test("applies className", async () => {
    const { container } = await render(<SidebarItem label="Home" className="extra-item" />);
    const btn = container.querySelector("button")!;
    expect(btn.className).toContain("extra-item");
  });
});

describe("displayName", () => {
  test("Sidebar.displayName is set", () => {
    expect(Sidebar.displayName).toBe("Sidebar");
  });

  test("SidebarItem.displayName is set", () => {
    expect(SidebarItem.displayName).toBe("SidebarItem");
  });
});

describe("accessibility", () => {
  test("passes axe audit", async () => {
    const { container } = await render(
      <Sidebar header="Header" footer="Footer">
        <SidebarItem label="Home" active />
        <SidebarItem label="Settings" />
      </Sidebar>
    );
    const aside = container.firstElementChild!;
    const results = await axe.run(aside, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
