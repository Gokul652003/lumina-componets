import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Radio, RadioGroup } from "./radio";

function getLabel(container: HTMLElement) {
  return container.querySelector("label")!;
}

function getInput(container: HTMLElement) {
  return container.querySelector("input")!;
}

function getControl(container: HTMLElement) {
  const label = getLabel(container);
  return label.querySelector("span") as HTMLElement;
}

// ─── Radio standalone ──────────────────────────────────────────────

describe("Radio render & structure", () => {
  test("renders as a label element", async () => {
    const { container } = await render(<Radio value="a" />);
    expect(container.querySelector("label")).not.toBeNull();
  });

  test("renders hidden radio input", async () => {
    const { container } = await render(<Radio value="a" />);
    const input = getInput(container);
    expect(input.type).toBe("radio");
  });

  test("renders control span", async () => {
    const { container } = await render(<Radio value="a" />);
    expect(getControl(container)).not.toBeNull();
  });

  test("renders label text when label prop provided", async () => {
    const { container } = await render(<Radio value="a" label="Option A" />);
    expect(getLabel(container).textContent).toContain("Option A");
  });

  test("does not render label span when no label", async () => {
    const { container } = await render(<Radio value="a" />);
    const label = getLabel(container);
    expect(label.querySelectorAll("span").length).toBe(1);
  });

  test("renders with default md size", async () => {
    const { container } = await render(<Radio value="a" />);
    expect(getLabel(container).className).toContain("radioWrapper");
  });
});

describe("Radio sizes", () => {
  const sizes = ["sm", "md", "lg"] as const;

  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const { container } = await render(<Radio value="a" size={size} />);
      expect(getLabel(container).className).toContain(size);
    });
  }
});

describe("Radio checked state", () => {
  test("starts unchecked by default", async () => {
    const { container } = await render(<Radio value="a" />);
    expect(getInput(container).checked).toBe(false);
  });

  test("defaultChecked sets initial checked state", async () => {
    const { container } = await render(<Radio value="a" defaultChecked />);
    expect(getInput(container).checked).toBe(true);
  });

  test("checked prop controls checked state", async () => {
    const { container } = await render(<Radio value="a" checked />);
    expect(getInput(container).checked).toBe(true);
  });

  test("toggles on label click (uncontrolled)", async () => {
    const { container } = await render(<Radio value="a" />);
    const input = getInput(container);
    expect(input.checked).toBe(false);
    input.click();
    expect(input.checked).toBe(true);
  });
});

describe("Radio onChange", () => {
  test("fires onChange with value when clicked", async () => {
    let received = "";
    const { container } = await render(
      <Radio value="option-x" onChange={(v) => { received = v; }} />
    );
    getInput(container).click();
    expect(received).toBe("option-x");
  });

  test("does not fire onChange when disabled", async () => {
    let fired = false;
    const { container } = await render(
      <Radio value="a" disabled onChange={() => { fired = true; }} />
    );
    getInput(container).click();
    expect(fired).toBe(false);
  });
});

describe("Radio disabled state", () => {
  test("disabled attribute on input", async () => {
    const { container } = await render(<Radio value="a" disabled />);
    expect(getInput(container).disabled).toBe(true);
  });

  test("disabled class on wrapper", async () => {
    const { container } = await render(<Radio value="a" disabled />);
    expect(getLabel(container).className).toContain("disabled");
  });
});

describe("Radio error state", () => {
  test("applies error class on control span", async () => {
    const { container } = await render(<Radio value="a" error />);
    expect(getControl(container).className).toContain("error");
  });
});

describe("Radio custom color", () => {
  test("applies custom color CSS variables on control", async () => {
    const { container } = await render(<Radio value="a" color="green" />);
    const control = getControl(container);
    expect(control.style.getPropertyValue("--radio-accent")).toBe("green");
    expect(control.style.getPropertyValue("--radio-hover")).toBe("green");
  });
});

describe("Radio ref forwarding", () => {
  test("ref is attached to input element", async () => {
    const ref: { current: HTMLInputElement | null } = { current: null };
    await render(<Radio value="a" ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current?.type).toBe("radio");
  });

  test("displayName is set", () => {
    expect(Radio.displayName).toBe("Radio");
  });
});

describe("Radio HTML attribute passthrough", () => {
  test("passes className to wrapper", async () => {
    const { container } = await render(<Radio value="a" className="extra" />);
    expect(getLabel(container).className).toContain("extra");
  });

  test("passes style to wrapper", async () => {
    const { container } = await render(<Radio value="a" style={{ margin: 4 }} />);
    expect(getLabel(container).style.margin).toBe("4px");
  });
});

describe("Radio accessibility", () => {
  test("renders input with aria-checked", async () => {
    const { container } = await render(<Radio value="a" checked />);
    expect(getInput(container).getAttribute("aria-checked")).toBe("true");
  });

  test("unchecked input has aria-checked false", async () => {
    const { container } = await render(<Radio value="a" />);
    expect(getInput(container).getAttribute("aria-checked")).toBe("false");
  });

  test("standalone radio passes axe audit", async () => {
    const { container } = await render(<Radio value="a" label="Option A" />);
    const results = await axe.run(getLabel(container), {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("checked radio passes axe audit", async () => {
    const { container } = await render(<Radio value="a" label="Option A" checked />);
    const results = await axe.run(getLabel(container), {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("disabled radio passes axe audit", async () => {
    const { container } = await render(
      <Radio value="a" label="Option A" disabled />
    );
    const results = await axe.run(getLabel(container), {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("radio with error passes axe audit", async () => {
    const { container } = await render(
      <Radio value="a" label="Option A" error />
    );
    const results = await axe.run(getLabel(container), {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});

// ─── RadioGroup ────────────────────────────────────────────────────

describe("RadioGroup render & structure", () => {
  test("renders as fieldset", async () => {
    const { container } = await render(
      <RadioGroup>
        <Radio value="a" />
      </RadioGroup>
    );
    expect(container.querySelector("fieldset")).not.toBeNull();
  });

  test("renders children radios", async () => {
    const { container } = await render(
      <RadioGroup>
        <Radio value="a" />
        <Radio value="b" />
      </RadioGroup>
    );
    expect(container.querySelectorAll("input[type=radio]").length).toBe(2);
  });

  test("renders legend when label prop provided", async () => {
    const { container } = await render(
      <RadioGroup label="Options">
        <Radio value="a" />
      </RadioGroup>
    );
    const legend = container.querySelector("legend");
    expect(legend).not.toBeNull();
    expect(legend?.textContent).toBe("Options");
  });

  test("no legend when no label", async () => {
    const { container } = await render(
      <RadioGroup>
        <Radio value="a" />
      </RadioGroup>
    );
    expect(container.querySelector("legend")).toBeNull();
  });
});

describe("RadioGroup direction", () => {
  test("default direction is vertical", async () => {
    const { container } = await render(
      <RadioGroup>
        <Radio value="a" />
      </RadioGroup>
    );
    const fieldset = container.querySelector("fieldset")!;
    expect(fieldset.className).not.toContain("horizontal");
  });

  test("horizontal direction adds class", async () => {
    const { container } = await render(
      <RadioGroup direction="horizontal">
        <Radio value="a" />
      </RadioGroup>
    );
    const fieldset = container.querySelector("fieldset")!;
    expect(fieldset.className).toContain("horizontal");
  });
});

describe("RadioGroup controlled", () => {
  test("value prop selects matching radio", async () => {
    const { container } = await render(
      <RadioGroup value="b">
        <Radio value="a" />
        <Radio value="b" />
      </RadioGroup>
    );
    const inputs = container.querySelectorAll("input[type=radio]");
    expect((inputs[0] as HTMLInputElement).checked).toBe(false);
    expect((inputs[1] as HTMLInputElement).checked).toBe(true);
  });

  test("onChange fires with selected value", async () => {
    let received = "";
    const { container } = await render(
      <RadioGroup onChange={(v) => { received = v; }}>
        <Radio value="a" />
        <Radio value="b" />
      </RadioGroup>
    );
    const inputs = container.querySelectorAll("input[type=radio]");
    (inputs[1] as HTMLInputElement).click();
    expect(received).toBe("b");
  });
});

describe("RadioGroup uncontrolled", () => {
  test("defaultValue selects initial radio", async () => {
    const { container } = await render(
      <RadioGroup defaultValue="b">
        <Radio value="a" />
        <Radio value="b" />
      </RadioGroup>
    );
    const inputs = container.querySelectorAll("input[type=radio]");
    expect((inputs[0] as HTMLInputElement).checked).toBe(false);
    expect((inputs[1] as HTMLInputElement).checked).toBe(true);
  });

  test("selecting a radio updates group value", async () => {
    const { container } = await render(
      <RadioGroup defaultValue="a">
        <Radio value="a" />
        <Radio value="b" />
      </RadioGroup>
    );
    const inputs = container.querySelectorAll("input[type=radio]");
    expect((inputs[0] as HTMLInputElement).checked).toBe(true);
    (inputs[1] as HTMLInputElement).click();
    expect((inputs[0] as HTMLInputElement).checked).toBe(false);
    expect((inputs[1] as HTMLInputElement).checked).toBe(true);
  });
});

describe("RadioGroup propagation", () => {
  test("size propagates to radios", async () => {
    const { container } = await render(
      <RadioGroup size="lg">
        <Radio value="a" />
      </RadioGroup>
    );
    const label = container.querySelector("label")!;
    expect(label.className).toContain("lg");
  });

  test("disabled propagates to radios", async () => {
    const { container } = await render(
      <RadioGroup disabled>
        <Radio value="a" />
      </RadioGroup>
    );
    expect(getInput(container).disabled).toBe(true);
  });

  test("error propagates to radios", async () => {
    const { container } = await render(
      <RadioGroup error>
        <Radio value="a" />
      </RadioGroup>
    );
    expect(getControl(container).className).toContain("error");
  });

  test("name propagates to radios", async () => {
    const { container } = await render(
      <RadioGroup name="group1">
        <Radio value="a" />
        <Radio value="b" />
      </RadioGroup>
    );
    const inputs = container.querySelectorAll("input[type=radio]");
    expect(inputs[0].getAttribute("name")).toBe("group1");
    expect(inputs[1].getAttribute("name")).toBe("group1");
  });

  test("radio size overrides group size", async () => {
    const { container } = await render(
      <RadioGroup size="lg">
        <Radio value="a" size="sm" />
      </RadioGroup>
    );
    expect(container.querySelector("label")!.className).toContain("sm");
  });
});

describe("RadioGroup HTML attribute passthrough", () => {
  test("passes className to fieldset", async () => {
    const { container } = await render(
      <RadioGroup className="extra">
        <Radio value="a" />
      </RadioGroup>
    );
    expect(container.querySelector("fieldset")!.className).toContain("extra");
  });

  test("passes style to fieldset", async () => {
    const { container } = await render(
      <RadioGroup style={{ margin: 6 }}>
        <Radio value="a" />
      </RadioGroup>
    );
    expect(container.querySelector("fieldset")!.style.margin).toBe("6px");
  });
});

describe("RadioGroup displayName", () => {
  test("displayName is set", () => {
    expect(RadioGroup.displayName).toBe("RadioGroup");
  });
});

describe("RadioGroup accessibility", () => {
  test("group passes axe audit", async () => {
    const { container } = await render(
      <RadioGroup label="Choose one">
        <Radio value="a" label="Option A" />
        <Radio value="b" label="Option B" />
      </RadioGroup>
    );
    const fieldset = container.querySelector("fieldset")!;
    const results = await axe.run(fieldset, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
