import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Skeleton } from "./skeleton";

describe("render", () => {
  test("renders a span element", async () => {
    const { container } = await render(<Skeleton />);
    const el = container.firstElementChild!;
    expect(el.tagName).toBe("SPAN");
  });

  test("has aria-hidden=true", async () => {
    const { container } = await render(<Skeleton />);
    expect(container.firstElementChild!.getAttribute("aria-hidden")).toBe("true");
  });
});

describe("variants", () => {
  const variants = ["text", "circular", "rectangular"] as const;
  for (const variant of variants) {
    test(`renders ${variant} variant`, async () => {
      const { container } = await render(<Skeleton variant={variant} />);
      expect(container.firstElementChild!.className).toContain(variant);
    });
  }
});

describe("width and height", () => {
  test("width as number sets CSS variable", async () => {
    const { container } = await render(<Skeleton width={100} />);
    const el = container.firstElementChild! as HTMLElement;
    expect(el.style.getPropertyValue("--skeleton-width")).toBe("100px");
  });

  test("width as string sets CSS variable directly", async () => {
    const { container } = await render(<Skeleton width="50%" />);
    const el = container.firstElementChild! as HTMLElement;
    expect(el.style.getPropertyValue("--skeleton-width")).toBe("50%");
  });

  test("height as number sets CSS variable", async () => {
    const { container } = await render(<Skeleton height={60} />);
    const el = container.firstElementChild! as HTMLElement;
    expect(el.style.getPropertyValue("--skeleton-height")).toBe("60px");
  });

  test("height as string sets CSS variable directly", async () => {
    const { container } = await render(<Skeleton height="2em" />);
    const el = container.firstElementChild! as HTMLElement;
    expect(el.style.getPropertyValue("--skeleton-height")).toBe("2em");
  });
});

describe("count", () => {
  test("renders multiple skeletons when count > 1", async () => {
    const { container } = await render(<Skeleton count={3} />);
    const spans = container.querySelectorAll("span");
    expect(spans.length).toBe(3);
  });

  test("wraps multiple skeletons in a container", async () => {
    const { container } = await render(<Skeleton count={2} />);
    const wrapper = container.firstElementChild!;
    expect(wrapper.tagName).toBe("DIV");
    expect(wrapper.querySelectorAll("span").length).toBe(2);
  });

  test("count=1 renders single span (no wrapper)", async () => {
    const { container } = await render(<Skeleton count={1} />);
    expect(container.firstElementChild!.tagName).toBe("SPAN");
  });
});

describe("gap", () => {
  test("gap as number sets gap on container", async () => {
    const { container } = await render(<Skeleton count={2} gap={16} />);
    const wrapper = container.firstElementChild! as HTMLElement;
    expect(wrapper.style.gap).toBe("16px");
  });

  test("gap as string sets gap directly", async () => {
    const { container } = await render(<Skeleton count={2} gap="12px" />);
    const wrapper = container.firstElementChild! as HTMLElement;
    expect(wrapper.style.gap).toBe("12px");
  });

  test("default gap is 8px when count > 1", async () => {
    const { container } = await render(<Skeleton count={2} />);
    const wrapper = container.firstElementChild! as HTMLElement;
    expect(wrapper.style.gap).toBe("8px");
  });
});

describe("className and style", () => {
  test("passes className to skeleton span", async () => {
    const { container } = await render(<Skeleton className="my-sk" />);
    expect(container.firstElementChild!.className).toContain("my-sk");
  });

  test("passes style to skeleton span", async () => {
    const { container } = await render(<Skeleton style={{ margin: 4 }} />);
    const el = container.firstElementChild! as HTMLElement;
    expect(el.style.margin).toBe("4px");
  });
});

describe("displayName", () => {
  test("Skeleton.displayName is set", () => {
    expect(Skeleton.displayName).toBe("Skeleton");
  });
});

describe("accessibility", () => {
  test("passes axe audit", async () => {
    const { container } = await render(
      <div>
        <Skeleton variant="text" width={200} height={16} />
        <Skeleton variant="circular" width={40} height={40} />
        <Skeleton variant="rectangular" width={300} height={100} />
        <Skeleton count={3} gap={8} />
      </div>
    );
    const results = await axe.run(container.firstElementChild!, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
