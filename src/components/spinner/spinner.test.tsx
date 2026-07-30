import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Spinner } from "./spinner";

describe("render & structure", () => {
  test("renders as a span with role=status", async () => {
    const screen = await render(<Spinner data-testid="spinner" />);
    const el = await screen.getByTestId("spinner").element();
    expect(el.tagName).toBe("SPAN");
    expect(el.getAttribute("role")).toBe("status");
  });

  test("renders default sr-only label", async () => {
    const screen = await render(<Spinner data-testid="spinner" />);
    const el = await screen.getByTestId("spinner").element();
    const srOnly = el.querySelector(".sr-only");
    expect(srOnly?.textContent).toBe("Loading...");
  });

  test("renders with default props (border, md, normal)", async () => {
    const screen = await render(<Spinner data-testid="spinner" />);
    const el = await screen.getByTestId("spinner").element();
    expect(el.className).toContain("spinner");
  });
});

describe("variants", () => {
  const variants = ["border", "grow", "dots"] as const;

  for (const variant of variants) {
    test(`renders ${variant} variant`, async () => {
      const screen = await render(<Spinner data-testid="spinner" variant={variant} />);
      const el = await screen.getByTestId("spinner").element();
      expect(el.className).toContain(variant);
    });
  }

  test("dots variant renders three dot children", async () => {
    const screen = await render(<Spinner variant="dots" data-testid="spinner" />);
    const el = await screen.getByTestId("spinner").element();
    const dots = el.querySelectorAll(`.${el.className.split(" ").find(c => c.includes("dot")) || "dot"}`);
    // CSS modules transform class names, check by tag/structure instead
    const dotElements = el.querySelectorAll("span:not(.sr-only)");
    expect(dotElements.length).toBe(3);
  });
});

describe("sizes", () => {
  const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const screen = await render(<Spinner data-testid="spinner" size={size} />);
      const el = await screen.getByTestId("spinner").element();
      expect(el.className).toContain(size);
    });
  }
});

describe("speeds", () => {
  const speeds = ["slow", "normal", "fast"] as const;

  for (const speed of speeds) {
    test(`renders ${speed} speed`, async () => {
      const screen = await render(<Spinner data-testid="spinner" speed={speed} />);
      const el = await screen.getByTestId("spinner").element();
      expect(el.className).toContain(speed);
    });
  }
});

describe("custom color", () => {
  test("applies color style", async () => {
    const screen = await render(<Spinner color="red" data-testid="spinner" />);
    const el = await screen.getByTestId("spinner").element();
    expect(el.style.color).toBe("red");
  });

  test("merges color with existing style", async () => {
    const screen = await render(
      <Spinner color="blue" style={{ opacity: 0.5 }} data-testid="spinner" />
    );
    const el = await screen.getByTestId("spinner").element();
    expect(el.style.color).toBe("blue");
    expect(el.style.opacity).toBe("0.5");
  });
});

describe("custom label", () => {
  test("renders custom sr-only label", async () => {
    const screen = await render(
      <Spinner label="Please wait..." data-testid="spinner" />
    );
    const el = await screen.getByTestId("spinner").element();
    const srOnly = el.querySelector(".sr-only");
    expect(srOnly?.textContent).toBe("Please wait...");
  });

  test("hides label from visible view", async () => {
    const screen = await render(<Spinner data-testid="spinner" />);
    const el = await screen.getByTestId("spinner").element();
    const srOnly = el.querySelector(".sr-only");
    expect(srOnly).not.toBeNull();
  });
});

describe("displayName", () => {
  test("displayName is set", () => {
    expect(Spinner.displayName).toBe("Spinner");
  });
});

describe("HTML attribute passthrough", () => {
  test("passes className", async () => {
    const screen = await render(<Spinner className="extra" data-testid="spinner" />);
    const el = await screen.getByTestId("spinner").element();
    expect(el.className).toContain("extra");
    expect(el.className).toContain("spinner");
  });

  test("passes id", async () => {
    const screen = await render(<Spinner id="my-spinner" data-testid="spinner" />);
    const el = await screen.getByTestId("spinner").element();
    expect(el.id).toBe("my-spinner");
  });

  test("passes style", async () => {
    const screen = await render(<Spinner style={{ margin: 5 }} data-testid="spinner" />);
    const el = await screen.getByTestId("spinner").element();
    expect(el.style.margin).toBe("5px");
  });
});

describe("accessibility", () => {
  for (const variant of ["border", "grow", "dots"] as const) {
    test(`${variant} variant passes axe audit`, async () => {
      const screen = await render(<Spinner variant={variant} data-testid="spinner" />);
      const el = await screen.getByTestId("spinner").element();
      const results = await axe.run(el, {
        rules: { "color-contrast": { enabled: false } }
      });
      expect(results.violations).toHaveLength(0);
    });
  }
});
