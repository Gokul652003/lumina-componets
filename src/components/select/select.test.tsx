import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Select } from "./select";

function tick(ms = 50) {
  return new Promise(r => setTimeout(r, ms));
}

const flatOptions = [
  { value: "a", label: "Option A" },
  { value: "b", label: "Option B" },
  { value: "c", label: "Option C" },
];

const groupedOptions = [
  {
    label: "Group 1",
    options: [
      { value: "1a", label: "Group 1 - A" },
      { value: "1b", label: "Group 1 - B" },
    ],
  },
  {
    label: "Group 2",
    options: [
      { value: "2a", label: "Group 2 - A" },
    ],
  },
];

describe("render & structure", () => {
  test("renders select element", async () => {
    const screen = await render(<Select data-testid="s" />);
    const el = await screen.getByTestId("s").element();
    expect(el.tagName).toBe("SELECT");
  });

  test("renders label when provided", async () => {
    const { container } = await render(<Select label="Country" />);
    expect(container.textContent).toContain("Country");
  });

  test("renders options", async () => {
    const { container } = await render(<Select options={flatOptions} />);
    const opts = container.querySelectorAll("option");
    expect(opts.length).toBe(3);
    expect(opts[0].textContent).toBe("Option A");
  });

  test("renders optgroup when options are grouped", async () => {
    const { container } = await render(<Select options={groupedOptions} />);
    expect(container.querySelector("optgroup")).not.toBeNull();
    expect(container.querySelectorAll("option").length).toBe(3);
  });

  test("renders placeholder option", async () => {
    const { container } = await render(
      <Select options={flatOptions} placeholder="Choose..." />
    );
    const first = container.querySelector("option")!;
    expect(first.textContent).toBe("Choose...");
    expect(first.hasAttribute("disabled")).toBe(true);
    expect(first.hasAttribute("hidden")).toBe(true);
  });
});

describe("variants", () => {
  const variants = ["outlined", "filled", "flushed"] as const;
  for (const variant of variants) {
    test(`renders ${variant} variant`, async () => {
      const { container } = await render(<Select variant={variant} />);
      const containerDiv = container.querySelector("div")!.querySelector("div")!;
      expect(containerDiv.className).toContain(variant);
    });
  }
});

describe("sizes", () => {
  const sizes = ["sm", "md", "lg"] as const;
  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const { container } = await render(<Select size={size} />);
      const wrapper = container.querySelector("div")!;
      expect(wrapper.className).toContain(size);
    });
  }
});

describe("value & onChange", () => {
  test("controlled value prop", async () => {
    const screen = await render(
      <Select data-testid="s" options={flatOptions} value="b" onChange={() => {}} />
    );
    const el = await screen.getByTestId("s").element() as HTMLSelectElement;
    expect(el.value).toBe("b");
  });

  test("defaultValue sets initial value", async () => {
    const screen = await render(
      <Select data-testid="s" options={flatOptions} defaultValue="c" />
    );
    const el = await screen.getByTestId("s").element() as HTMLSelectElement;
    expect(el.value).toBe("c");
  });

  test("onChange fires on selection", async () => {
    let val = "";
    const screen = await render(
      <Select data-testid="s" options={flatOptions} onChange={(e) => { val = e.target.value; }} />
    );
    const el = await screen.getByTestId("s").element() as HTMLSelectElement;
    el.value = "b";
    el.dispatchEvent(new Event("change", { bubbles: true }));
    expect(val).toBe("b");
  });
});

describe("states", () => {
  test("disabled select", async () => {
    const screen = await render(<Select data-testid="s" disabled />);
    const el = await screen.getByTestId("s").element() as HTMLSelectElement;
    expect(el.disabled).toBe(true);
  });

  test("renders error text", async () => {
    const { container } = await render(<Select error="Required" />);
    expect(container.textContent).toContain("Required");
  });

  test("renders helper text", async () => {
    const { container } = await render(<Select helperText="Pick one" />);
    expect(container.textContent).toContain("Pick one");
  });
});

describe("left icon", () => {
  test("renders left icon", async () => {
    const { container } = await render(
      <Select leftIcon={<span data-testid="icon">🔍</span>} />
    );
    expect(container.querySelector('[data-testid="icon"]')).not.toBeNull();
  });

  test("clickable icon fires onLeftIconClick", async () => {
    let clicked = false;
    const { container } = await render(
      <Select leftIcon={<span>🔍</span>} onLeftIconClick={() => { clicked = true; }} />
    );
    const btn = container.querySelector("button")!;
    btn.click();
    expect(clicked).toBe(true);
  });
});

describe("clearable", () => {
  test("shows clear button when clearable + value", async () => {
    const { container } = await render(
      <Select options={flatOptions} clearable defaultValue="a" />
    );
    const btns = container.querySelectorAll("button");
    expect(btns.length).toBe(1);
  });

  test("clear button clears value (with placeholder)", async () => {
    const screen = await render(
      <Select data-testid="s" options={flatOptions} clearable defaultValue="a" placeholder="Pick" />
    );
    const el = await screen.getByTestId("s").element() as HTMLSelectElement;
    expect(el.value).toBe("a");
    const btn = screen.container.querySelector("button")!;
    btn.click();
    await tick();
    expect(el.value).toBe("");
  });
});

describe("ref & displayName", () => {
  test("ref is attached to select element", async () => {
    const ref: { current: HTMLSelectElement | null } = { current: null };
    await render(<Select ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLSelectElement);
  });

  test("displayName is set", () => {
    expect(Select.displayName).toBe("Select");
  });
});

describe("HTML attribute passthrough", () => {
  test("passes className to select", async () => {
    const screen = await render(<Select className="extra" data-testid="s" />);
    const el = await screen.getByTestId("s").element();
    expect(el.className).toContain("extra");
  });

  test("passes id to select", async () => {
    const screen = await render(<Select id="my-select" data-testid="s" />);
    const el = await screen.getByTestId("s").element();
    expect(el.id).toBe("my-select");
  });

  test("passes containerClassName to wrapper", async () => {
    const { container } = await render(<Select containerClassName="outer" />);
    const outer = container.firstElementChild!;
    expect(outer.className).toContain("outer");
  });

  test("passes style to input container", async () => {
    const { container } = await render(<Select style={{ opacity: 0.5 }} />);
    const innerDiv = container.querySelector("div")!.querySelector("div")! as HTMLElement;
    expect(innerDiv.style.opacity).toBe("0.5");
  });
});

describe("accessibility", () => {
  test("passes axe audit", async () => {
    const { container } = await render(
      <Select label="Fruit" options={flatOptions} aria-label="Fruit" />
    );
    const wrapper = container.firstElementChild!;
    const results = await axe.run(wrapper, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
