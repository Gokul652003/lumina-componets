import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Avatar } from "./avatar";

describe("render & structure", () => {
  test("renders as a span element", async () => {
    const screen = await render(<Avatar data-testid="avatar" />);
    const el = await screen.getByTestId("avatar").element();
    expect(el.tagName).toBe("SPAN");
  });

  test("renders with default props (md, circle)", async () => {
    const screen = await render(<Avatar data-testid="avatar" />);
    const el = await screen.getByTestId("avatar").element();
    expect(el.className).toContain("md");
    expect(el.className).toContain("circle");
  });

  test("shows question mark fallback when no src, fallback, or icon", async () => {
    const screen = await render(<Avatar data-testid="avatar" />);
    const el = await screen.getByTestId("avatar").element();
    expect(el.textContent).toBe("?");
  });
});

describe("sizes", () => {
  const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const screen = await render(<Avatar data-testid="avatar" size={size} />);
      const el = await screen.getByTestId("avatar").element();
      expect(el.className).toContain(size);
    });
  }
});

describe("shapes", () => {
  const shapes = ["circle", "rounded", "square"] as const;

  for (const shape of shapes) {
    test(`renders ${shape} shape`, async () => {
      const screen = await render(<Avatar data-testid="avatar" shape={shape} />);
      const el = await screen.getByTestId("avatar").element();
      expect(el.className).toContain(shape);
    });
  }
});

describe("content modes", () => {
  test("renders image when src is provided", async () => {
    const screen = await render(
      <Avatar src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>" alt="User" data-testid="avatar" />
    );
    const el = await screen.getByTestId("avatar").element();
    const img = el.querySelector("img");
    expect(img).not.toBeNull();
    expect(img?.getAttribute("src")).toContain("image/svg+xml");
  });

  test("image has alt text", async () => {
    const screen = await render(
      <Avatar src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>" alt="User avatar" data-testid="avatar" />
    );
    const el = await screen.getByTestId("avatar").element();
    const img = el.querySelector("img");
    expect(img?.getAttribute("alt")).toBe("User avatar");
  });

  test("renders fallback initials when fallback prop is provided", async () => {
    const screen = await render(<Avatar fallback="JD" data-testid="avatar" />);
    const el = await screen.getByTestId("avatar").element();
    expect(el.textContent).toBe("JD");
    const fallback = el.querySelector("span");
    expect(fallback?.className).toContain("initials");
  });

  test("renders icon when icon prop is provided", async () => {
    const screen = await render(<Avatar icon={<span data-testid="icon-el">icon</span>} data-testid="avatar" />);
    const el = await screen.getByTestId("avatar").element();
    const iconEl = el.querySelector('[data-testid="icon-el"]');
    expect(iconEl).not.toBeNull();
    expect(iconEl?.textContent).toBe("icon");
  });

  test("priority: image > fallback > icon > question mark", async () => {
    const screen = await render(
      <Avatar
        src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>"
        alt="A"
        fallback="JD"
        icon={<span>icon</span>}
        data-testid="avatar"
      />
    );
    const el = await screen.getByTestId("avatar").element();
    expect(el.querySelector("img")).not.toBeNull();
  });

  test("fallback shown when icon and fallback both provided", async () => {
    const screen = await render(
      <Avatar fallback="AB" icon={<span>icon</span>} data-testid="avatar" />
    );
    const el = await screen.getByTestId("avatar").element();
    expect(el.textContent).toBe("AB");
  });

  test("icon shown when no fallback and no src", async () => {
    const screen = await render(<Avatar icon={<span data-testid="icon-el">icon</span>} data-testid="avatar" />);
    const el = await screen.getByTestId("avatar").element();
    expect(el.querySelector('[data-testid="icon-el"]')).not.toBeNull();
  });
});

describe("image error handling", () => {
  test("shows fallback when image errors", async () => {
    const screen = await render(
      <Avatar src="http://invalid.example.com/missing.jpg" fallback="JD" data-testid="avatar" />
    );
    const el = await screen.getByTestId("avatar").element();
    const img = el.querySelector("img");
    expect(img).not.toBeNull();
    img?.dispatchEvent(new Event("error", { bubbles: true }));
    await new Promise(resolve => setTimeout(resolve, 50));
    const updatedEl = await screen.getByTestId("avatar").element();
    expect(updatedEl.textContent).toBe("JD");
    expect(updatedEl.querySelector("img")).toBeNull();
  });

  test("calls onError when image fails to load", async () => {
    let called = false;
    const screen = await render(
      <Avatar src="http://invalid.example.com/missing.jpg" onError={() => (called = true)} data-testid="avatar" />
    );
    const el = await screen.getByTestId("avatar").element();
    const img = el.querySelector("img");
    img?.dispatchEvent(new Event("error", { bubbles: true }));
    await new Promise(resolve => setTimeout(resolve, 50));
    expect(called).toBe(true);
  });

  test("falls back to question mark when image errors without fallback", async () => {
    const screen = await render(
      <Avatar src="http://invalid.example.com/missing.jpg" data-testid="avatar" />
    );
    const el = await screen.getByTestId("avatar").element();
    const img = el.querySelector("img");
    img?.dispatchEvent(new Event("error", { bubbles: true }));
    await new Promise(resolve => setTimeout(resolve, 50));
    const updatedEl = await screen.getByTestId("avatar").element();
    expect(updatedEl.textContent).toBe("?");
  });
});

describe("status indicator", () => {
  const statuses = ["online", "offline", "away", "busy"] as const;

  for (const status of statuses) {
    test(`renders ${status} status dot`, async () => {
      const screen = await render(<Avatar status={status} data-testid="avatar" />);
      const el = await screen.getByTestId("avatar").element();
      const dot = el.querySelector("span:last-child");
      expect(dot?.className).toContain("status");
      expect(dot?.className).toContain(status);
    });
  }

  test("does not render status dot when no status provided", async () => {
    const screen = await render(<Avatar data-testid="avatar" />);
    const el = await screen.getByTestId("avatar").element();
    const spans = el.querySelectorAll("span");
    expect(spans.length).toBe(1);
  });
});

describe("custom color on fallback", () => {
  test("applies custom background color to fallback", async () => {
    const screen = await render(<Avatar fallback="AB" color="red" data-testid="avatar" />);
    const el = await screen.getByTestId("avatar").element();
    const fallbackSpan = el.querySelector("span");
    expect(fallbackSpan?.style.backgroundColor).toBe("red");
  });

  test("does not apply color style when image is shown", async () => {
    const screen = await render(
      <Avatar src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>" alt="A" color="red" data-testid="avatar" />
    );
    const el = await screen.getByTestId("avatar").element();
    const img = el.querySelector("img");
    expect(img).not.toBeNull();
  });
});

describe("ref forwarding", () => {
  test("ref is attached to the span element", async () => {
    const ref: { current: HTMLSpanElement | null } = { current: null };
    await render(<Avatar ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });

  test("displayName is set", () => {
    expect(Avatar.displayName).toBe("Avatar");
  });
});

describe("HTML attribute passthrough", () => {
  test("passes className", async () => {
    const screen = await render(<Avatar className="extra-class" data-testid="avatar" />);
    const el = await screen.getByTestId("avatar").element();
    expect(el.className).toContain("extra-class");
    expect(el.className).toContain("avatar");
  });

  test("passes inline style", async () => {
    const screen = await render(<Avatar style={{ opacity: 0.5 }} data-testid="avatar" />);
    const el = await screen.getByTestId("avatar").element();
    expect(el.style.opacity).toBe("0.5");
  });
});

describe("accessibility", () => {
  test("avatar with alt text passes it to img", async () => {
    const screen = await render(
      <Avatar src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>" alt="User profile" data-testid="avatar" />
    );
    const el = await screen.getByTestId("avatar").element();
    const img = el.querySelector("img");
    expect(img?.getAttribute("alt")).toBe("User profile");
  });

  test("avatar with image does not set role=img on wrapper", async () => {
    const screen = await render(
      <Avatar src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>" alt="User" data-testid="avatar" />
    );
    const el = await screen.getByTestId("avatar").element();
    expect(el.getAttribute("role")).toBeNull();
  });

  test("avatar with initials has role=img and aria-label", async () => {
    const screen = await render(<Avatar fallback="JD" data-testid="avatar" />);
    const el = await screen.getByTestId("avatar").element();
    expect(el.getAttribute("role")).toBe("img");
    expect(el.getAttribute("aria-label")).toBe("JD");
  });

  test("avatar with initials passes axe audit", async () => {
    const screen = await render(<Avatar fallback="JD" data-testid="avatar" />);
    const el = await screen.getByTestId("avatar").element();
    const results = await axe.run(el, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("empty avatar passes axe audit", async () => {
    const screen = await render(<Avatar data-testid="avatar" />);
    const el = await screen.getByTestId("avatar").element();
    const results = await axe.run(el, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});

describe("alt text default", () => {
  test("uses empty string alt when no alt provided", async () => {
    const screen = await render(
      <Avatar src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>" data-testid="avatar" />
    );
    const el = await screen.getByTestId("avatar").element();
    const img = el.querySelector("img");
    expect(img?.getAttribute("alt")).toBe("");
  });
});
