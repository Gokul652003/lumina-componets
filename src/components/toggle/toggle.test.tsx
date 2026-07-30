import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Toggle } from "./toggle";

function getLabel(container: HTMLElement) {
  return container.querySelector("label")!;
}

function getInput(container: HTMLElement) {
  return container.querySelector("input")!;
}

describe("render & structure", () => {
  test("renders as a label element", async () => {
    const { container } = await render(<Toggle />);
    const el = container.querySelector("label");
    expect(el).not.toBeNull();
  });

  test("renders hidden checkbox with role=switch", async () => {
    const { container } = await render(<Toggle />);
    const input = getInput(container);
    expect(input.getAttribute("role")).toBe("switch");
    expect(input.type).toBe("checkbox");
  });

  test("renders track and thumb inside", async () => {
    const { container } = await render(<Toggle />);
    const label = getLabel(container);
    expect(label.querySelector("span")).not.toBeNull();
  });

  test("renders label text when label prop provided", async () => {
    const { container } = await render(<Toggle label="Dark mode" />);
    const label = getLabel(container);
    expect(label.textContent).toContain("Dark mode");
  });

  test("does not render label text span when no label", async () => {
    const { container } = await render(<Toggle />);
    const label = getLabel(container);
    const spans = label.querySelectorAll("span");
    expect(spans.length).toBe(2);
  });

  test("renders with default md size class", async () => {
    const { container } = await render(<Toggle />);
    const label = getLabel(container);
    expect(label.className).toContain("md");
  });
});

describe("sizes", () => {
  const sizes = ["sm", "md", "lg"] as const;

  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const { container } = await render(<Toggle size={size} />);
      const label = getLabel(container);
      expect(label.className).toContain(size);
    });
  }
});

describe("checked state", () => {
  test("starts unchecked by default", async () => {
    const { container } = await render(<Toggle />);
    expect(getInput(container).checked).toBe(false);
  });

  test("defaultChecked sets initial checked state", async () => {
    const { container } = await render(<Toggle defaultChecked />);
    expect(getInput(container).checked).toBe(true);
  });

  test("checked prop controls checked state", async () => {
    const { container } = await render(<Toggle checked />);
    expect(getInput(container).checked).toBe(true);
  });

  test("toggles on click (uncontrolled)", async () => {
    const { container } = await render(<Toggle />);
    const input = getInput(container);
    expect(input.checked).toBe(false);
    input.click();
    expect(input.checked).toBe(true);
    input.click();
    expect(input.checked).toBe(false);
  });
});

describe("disabled state", () => {
  test("disabled attribute on input", async () => {
    const { container } = await render(<Toggle disabled />);
    expect(getInput(container).disabled).toBe(true);
  });

  test("disabled class on wrapper", async () => {
    const { container } = await render(<Toggle disabled />);
    const label = getLabel(container);
    expect(label.className).toContain("disabled");
  });

  test("disabled toggle does not change on click", async () => {
    const { container } = await render(<Toggle disabled />);
    const input = getInput(container);
    expect(input.checked).toBe(false);
    input.click();
    expect(input.checked).toBe(false);
  });
});

describe("error state", () => {
  test("applies error class to track", async () => {
    const { container } = await render(<Toggle error />);
    const label = getLabel(container);
    const track = label.querySelector("span") as HTMLElement;
    expect(track.className).toContain("error");
  });
});

describe("label position", () => {
  test("default label position is right (no class)", async () => {
    const { container } = await render(<Toggle label="Label" />);
    const label = getLabel(container);
    expect(label.className).not.toContain("labelLeft");
  });

  test("label position left adds class", async () => {
    const { container } = await render(<Toggle label="Label" labelPosition="left" />);
    const label = getLabel(container);
    expect(label.className).toContain("labelLeft");
  });
});

describe("onChange callback", () => {
  test("fires onChange when clicked", async () => {
    let changed = false;
    const { container } = await render(
      <Toggle onChange={() => { changed = true; }} />
    );
    getInput(container).click();
    expect(changed).toBe(true);
  });

  test("onChange receives event with checked state", async () => {
    let isChecked = false;
    const { container } = await render(
      <Toggle onChange={(e) => { isChecked = e.target.checked; }} />
    );
    getInput(container).click();
    expect(isChecked).toBe(true);
  });
});

describe("custom color", () => {
  test("applies custom accent color via CSS variable on track", async () => {
    const { container } = await render(<Toggle color="red" />);
    const label = getLabel(container);
    const track = label.querySelector("span") as HTMLElement;
    expect(track.style.getPropertyValue("--toggle-accent")).toBe("red");
    expect(track.style.getPropertyValue("--toggle-accent-hover")).toBe("red");
  });
});

describe("ref forwarding", () => {
  test("ref is attached to input element", async () => {
    const ref: { current: HTMLInputElement | null } = { current: null };
    await render(<Toggle ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.type).toBe("checkbox");
  });

  test("displayName is set", () => {
    expect(Toggle.displayName).toBe("Toggle");
  });
});

describe("HTML attribute passthrough", () => {
  test("passes className to wrapper", async () => {
    const { container } = await render(<Toggle className="extra" />);
    const label = getLabel(container);
    expect(label.className).toContain("extra");
  });

  test("passes id to input", async () => {
    const { container } = await render(<Toggle id="my-toggle" />);
    expect(getInput(container).id).toBe("my-toggle");
  });

  test("passes style to wrapper", async () => {
    const { container } = await render(<Toggle style={{ margin: 8 }} />);
    const label = getLabel(container);
    expect(label.style.margin).toBe("8px");
  });

  test("passes input name attribute to input", async () => {
    const { container } = await render(<Toggle name="dark-mode" />);
    expect(getInput(container).name).toBe("dark-mode");
  });

  test("passes input value attribute to input", async () => {
    const { container } = await render(<Toggle value="enabled" />);
    expect(getInput(container).value).toBe("enabled");
  });

  test("passes data-* attributes to input", async () => {
    const screen = await render(<Toggle data-testid="toggle" />);
    const input = (await screen.getByTestId("toggle").element()) as HTMLElement;
    expect(input.tagName).toBe("INPUT");
  });
});

describe("accessibility", () => {
  test("toggle passes axe audit", async () => {
    const { container } = await render(<Toggle label="Enable notifications" />);
    const label = getLabel(container);
    const results = await axe.run(label, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("checked toggle passes axe audit", async () => {
    const { container } = await render(
      <Toggle label="Dark mode" defaultChecked />
    );
    const label = getLabel(container);
    const results = await axe.run(label, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("disabled toggle passes axe audit", async () => {
    const { container } = await render(
      <Toggle label="Disabled" disabled />
    );
    const label = getLabel(container);
    const results = await axe.run(label, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("error toggle passes axe audit", async () => {
    const { container } = await render(
      <Toggle label="Error state" error />
    );
    const label = getLabel(container);
    const results = await axe.run(label, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
