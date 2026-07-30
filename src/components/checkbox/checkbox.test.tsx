import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Checkbox } from "./checkbox";

function getLabel(container: HTMLElement) {
  return container.querySelector("label")!;
}

function getInput(container: HTMLElement) {
  return container.querySelector("input")!;
}

describe("render & structure", () => {
  test("renders as a label element", async () => {
    const { container } = await render(<Checkbox />);
    expect(container.querySelector("label")).not.toBeNull();
  });

  test("renders hidden checkbox input", async () => {
    const { container } = await render(<Checkbox />);
    const input = getInput(container);
    expect(input.type).toBe("checkbox");
  });

  test("renders label text when label prop provided", async () => {
    const { container } = await render(<Checkbox label="Subscribe" />);
    expect(getLabel(container).textContent).toContain("Subscribe");
  });

  test("does not render label text when no label", async () => {
    const { container } = await render(<Checkbox />);
    const label = getLabel(container);
    expect(label.textContent).toBe("");
  });

  test("renders with default size class", async () => {
    const { container } = await render(<Checkbox />);
    expect(getLabel(container).className).toContain("checkboxWrapper");
  });
});

describe("sizes", () => {
  const sizes = ["sm", "md", "lg"] as const;

  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const { container } = await render(<Checkbox size={size} />);
      expect(getLabel(container).className).toContain(size);
    });
  }
});

describe("checked state", () => {
  test("starts unchecked by default", async () => {
    const { container } = await render(<Checkbox />);
    expect(getInput(container).checked).toBe(false);
  });

  test("defaultChecked sets initial state", async () => {
    const { container } = await render(<Checkbox defaultChecked />);
    expect(getInput(container).checked).toBe(true);
  });

  test("checked prop controls state", async () => {
    const { container } = await render(<Checkbox checked />);
    expect(getInput(container).checked).toBe(true);
  });

  test("toggles on click", async () => {
    const { container } = await render(<Checkbox />);
    const input = getInput(container);
    expect(input.checked).toBe(false);
    input.click();
    expect(input.checked).toBe(true);
  });
});

describe("indeterminate", () => {
  test("sets aria-checked to mixed", async () => {
    const { container } = await render(<Checkbox indeterminate />);
    expect(getInput(container).getAttribute("aria-checked")).toBe("mixed");
  });

  test("sets input indeterminate property", async () => {
    const { container } = await render(<Checkbox indeterminate />);
    const input = getInput(container) as HTMLInputElement;
    expect(input.indeterminate).toBe(true);
  });
});

describe("disabled", () => {
  test("disabled attribute on input", async () => {
    const { container } = await render(<Checkbox disabled />);
    expect(getInput(container).disabled).toBe(true);
  });

  test("does not toggle on click when disabled", async () => {
    const { container } = await render(<Checkbox disabled />);
    const input = getInput(container);
    expect(input.checked).toBe(false);
    input.click();
    expect(input.checked).toBe(false);
  });
});

describe("error state", () => {
  test("applies error class to control", async () => {
    const { container } = await render(<Checkbox error />);
    const label = getLabel(container);
    const control = label.querySelector("span")!;
    expect(control.className).toContain("error");
  });
});

describe("custom color", () => {
  test("applies --checkbox-accent CSS variable", async () => {
    const { container } = await render(<Checkbox color="#00f" />);
    const label = getLabel(container);
    const control = label.querySelector("span")! as HTMLElement;
    expect(control.style.getPropertyValue("--checkbox-accent")).toBe("#00f");
  });
});

describe("onChange", () => {
  test("fires onChange with checked state", async () => {
    let isChecked = false;
    const { container } = await render(
      <Checkbox onChange={(e) => { isChecked = e.target.checked; }} />
    );
    getInput(container).click();
    expect(isChecked).toBe(true);
  });
});

describe("ref forwarding", () => {
  test("ref is attached to input element", async () => {
    const ref: { current: HTMLInputElement | null } = { current: null };
    await render(<Checkbox ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.type).toBe("checkbox");
  });

  test("displayName is set", () => {
    expect(Checkbox.displayName).toBe("Checkbox");
  });
});

describe("HTML attribute passthrough", () => {
  test("passes className to wrapper", async () => {
    const { container } = await render(<Checkbox className="extra" />);
    expect(getLabel(container).className).toContain("extra");
  });

  test("passes style to wrapper", async () => {
    const { container } = await render(<Checkbox style={{ margin: 6 }} />);
    expect(getLabel(container).style.margin).toBe("6px");
  });

  test("passes data-* attributes to input", async () => {
    const screen = await render(<Checkbox data-testid="cb" />);
    const input = await screen.getByTestId("cb").element() as HTMLElement;
    expect(input.tagName).toBe("INPUT");
  });

  test("passes id to input", async () => {
    const { container } = await render(<Checkbox id="my-cb" />);
    expect(getInput(container).id).toBe("my-cb");
  });
});

describe("accessibility", () => {
  test("passes axe audit", async () => {
    const { container } = await render(<Checkbox label="Accept terms" />);
    const label = getLabel(container);
    const results = await axe.run(label, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("disabled passes axe audit", async () => {
    const { container } = await render(<Checkbox label="Disabled" disabled />);
    const label = getLabel(container);
    const results = await axe.run(label, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("indeterminate passes axe audit", async () => {
    const { container } = await render(<Checkbox label="Mixed" indeterminate />);
    const label = getLabel(container);
    const results = await axe.run(label, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("error passes axe audit", async () => {
    const { container } = await render(<Checkbox label="Error" error />);
    const label = getLabel(container);
    const results = await axe.run(label, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
