import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { MultiSelect } from "./multiselect";

const flatOptions = [
  { value: "a", label: "Option A" },
  { value: "b", label: "Option B" },
  { value: "c", label: "Option C" },
];

function tick(ms = 50) {
  return new Promise(r => setTimeout(r, ms));
}

describe("render & structure", () => {
  test("renders wrapper div", async () => {
    const { container } = await render(<MultiSelect />);
    expect(container.querySelector("div")).not.toBeNull();
  });

  test("renders label when provided", async () => {
    const { container } = await render(<MultiSelect label="Colors" />);
    expect(container.textContent).toContain("Colors");
  });

  test("renders search input", async () => {
    const { container } = await render(<MultiSelect />);
    expect(container.querySelector("input")).not.toBeNull();
  });

  test("shows placeholder when no value selected", async () => {
    const { container } = await render(<MultiSelect placeholder="Pick..." />);
    const input = container.querySelector("input")!;
    expect(input.placeholder).toBe("Pick...");
  });
});

describe("variants", () => {
  const variants = ["outlined", "filled", "flushed"] as const;
  for (const variant of variants) {
    test(`renders ${variant} variant`, async () => {
      const { container } = await render(<MultiSelect variant={variant} />);
      const wrapper = container.firstElementChild!;
      expect(wrapper.className).toContain(variant);
    });
  }
});

describe("sizes", () => {
  const sizes = ["sm", "md", "lg"] as const;
  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const { container } = await render(<MultiSelect size={size} />);
      const wrapper = container.firstElementChild!;
      expect(wrapper.className).toContain(size);
    });
  }
});

describe("dropdown", () => {
  test("opens on trigger click", async () => {
    const { container } = await render(<MultiSelect options={flatOptions} />);
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    const items = container.querySelectorAll('[data-option-index]');
    expect(items.length).toBe(3);
  });

  test("does not open when disabled", async () => {
    const { container } = await render(<MultiSelect options={flatOptions} disabled />);
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    expect(container.querySelector('[data-option-index]')).toBeNull();
  });

  test("closes on second click", async () => {
    const { container } = await render(<MultiSelect options={flatOptions} />);
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    expect(container.querySelector('[data-option-index]')).not.toBeNull();
    trigger.click();
    await tick();
    expect(container.querySelector('[data-option-index]')).toBeNull();
  });

  test("renders option group labels when options are grouped", async () => {
    const grouped = [
      {
        label: "Fruits",
        options: [{ value: "a", label: "Apple" }],
      },
    ];
    const { container } = await render(<MultiSelect options={grouped} />);
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    expect(container.textContent).toContain("Fruits");
  });
});

describe("selection", () => {
  test("selects an option on click", async () => {
    const { container } = await render(<MultiSelect options={flatOptions} />);
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    const items = container.querySelectorAll('[data-option-index]');
    (items[1] as HTMLElement).click();
    await tick();
    expect(container.textContent).toContain("Option B");
  });

  test("selected option shows checkmark", async () => {
    const { container } = await render(<MultiSelect options={flatOptions} />);
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    const items = container.querySelectorAll('[data-option-index]');
    (items[0] as HTMLElement).click();
    await tick();
    const items2 = container.querySelectorAll('[data-option-index]');
    expect(items2[0].className).toContain("selected");
  });

  test("onChange fires with selected values", async () => {
    let values: string[] = [];
    const { container } = await render(
      <MultiSelect options={flatOptions} onChange={(v) => { values = v; }} />
    );
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    const items = container.querySelectorAll('[data-option-index]');
    (items[2] as HTMLElement).click();
    await tick();
    expect(values).toEqual(["c"]);
  });

  test("selects multiple options", async () => {
    let values: string[] = [];
    const { container } = await render(
      <MultiSelect options={flatOptions} onChange={(v) => { values = v; }} />
    );
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    const items = container.querySelectorAll('[data-option-index]');
    (items[0] as HTMLElement).click();
    await tick();
    (items[1] as HTMLElement).click();
    await tick();
    expect(values).toEqual(["a", "b"]);
  });

  test("deselects on click when already selected", async () => {
    let values: string[] = ["a"];
    const { container } = await render(
      <MultiSelect options={flatOptions} value={["a"]} onChange={(v) => { values = v; }} />
    );
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    const items = container.querySelectorAll('[data-option-index]');
    (items[0] as HTMLElement).click();
    await tick();
    expect(values).toEqual([]);
  });
});

describe("tags", () => {
  test("renders tags for selected values", async () => {
    const { container } = await render(
      <MultiSelect options={flatOptions} value={["a", "c"]} onChange={() => {}} />
    );
    expect(container.textContent).toContain("Option A");
    expect(container.textContent).toContain("Option C");
  });

  test("remove button on tag deselects", async () => {
    let values: string[] = ["a", "b"];
    const { container } = await render(
      <MultiSelect options={flatOptions} value={values} onChange={(v) => { values = v; }} />
    );
    const allBtns = container.querySelectorAll("button");
    const tagRemove = Array.from(allBtns).find(
      (b) => b.parentElement?.className.includes("tag")
    );
    if (tagRemove) tagRemove.click();
    await tick();
    expect(values).toEqual(["b"]);
  });
});

describe("controlled value", () => {
  test("value prop sets selected values", async () => {
    const { container } = await render(
      <MultiSelect options={flatOptions} value={["b"]} onChange={() => {}} />
    );
    expect(container.textContent).toContain("Option B");
  });

  test("defaultValue sets initial selection", async () => {
    const { container } = await render(
      <MultiSelect options={flatOptions} defaultValue={["a", "c"]} />
    );
    expect(container.textContent).toContain("Option A");
    expect(container.textContent).toContain("Option C");
  });
});

describe("clearable", () => {
  test("shows clear button when values selected", async () => {
    const { container } = await render(
      <MultiSelect options={flatOptions} clearable defaultValue={["a"]} />
    );
    expect(container.querySelectorAll("button").length).toBeGreaterThan(0);
  });

  test("clear button clears all values", async () => {
    let values = ["a", "b"];
    const { container } = await render(
      <MultiSelect options={flatOptions} clearable value={values} onChange={(v) => { values = v; }} />
    );
    const clearBtns = Array.from(container.querySelectorAll("button")).filter(
      b => b.className.includes("clearBtn")
    );
    clearBtns[0]?.click();
    await tick();
    expect(values).toEqual([]);
  });
});

describe("search", () => {
  test("filters options based on search input", async () => {
    const screen = await render(<MultiSelect options={flatOptions} />);
    const { container } = screen;
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    const searchInput = screen.getByRole('textbox');
    await searchInput.fill('B');
    await tick(100);
    const items = container.querySelectorAll('[data-option-index]');
    expect(items.length).toBe(1);
    expect(items[0].textContent).toContain("Option B");
  });

  test("shows no options found when search matches nothing", async () => {
    const screen = await render(<MultiSelect options={flatOptions} />);
    const { container } = screen;
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    const searchInput = screen.getByRole('textbox');
    await searchInput.fill('xyz');
    await tick(100);
    expect(container.textContent).toContain("No options found");
  });
});

describe("left icon", () => {
  test("renders left icon", async () => {
    const { container } = await render(
      <MultiSelect leftIcon={<span data-testid="icon">🔍</span>} />
    );
    expect(container.querySelector('[data-testid="icon"]')).not.toBeNull();
  });
});

describe("states", () => {
  test("disabled", async () => {
    const { container } = await render(<MultiSelect disabled />);
    const input = container.querySelector("input")!;
    expect(input.disabled).toBe(true);
  });

  test("renders error text", async () => {
    const { container } = await render(<MultiSelect error="Invalid" />);
    expect(container.textContent).toContain("Invalid");
  });

  test("renders helper text", async () => {
    const { container } = await render(<MultiSelect helperText="Select items" />);
    expect(container.textContent).toContain("Select items");
  });
});

describe("displayName", () => {
  test("displayName is set", () => {
    expect(MultiSelect.displayName).toBe("MultiSelect");
  });
});

describe("accessibility", () => {
  test("passes axe audit", async () => {
    const { container } = await render(
      <MultiSelect label="Items" options={flatOptions} />
    );
    const wrapper = container.firstElementChild!;
    const results = await axe.run(wrapper, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
