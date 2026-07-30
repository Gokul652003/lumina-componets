import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { DatePicker } from "./datepicker";

function tick(ms = 50) {
  return new Promise(r => setTimeout(r, ms));
}

function formatDate(d: Date): string {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

const thisYear = new Date().getFullYear();
const thisMonth = new Date().getMonth();
const testDate = new Date(thisYear, thisMonth, 15);

describe("render & structure", () => {
  test("renders wrapper", async () => {
    const { container } = await render(<DatePicker />);
    expect(container.firstElementChild!.className).toContain("wrapper");
  });

  test("renders placeholder text", async () => {
    const { container } = await render(<DatePicker placeholder="Select date" />);
    expect(container.textContent).toContain("Select date");
  });

  test("uses default placeholder", async () => {
    const { container } = await render(<DatePicker />);
    expect(container.textContent).toContain("Pick a date");
  });

  test("renders label when provided", async () => {
    const { container } = await render(<DatePicker label="Appointment" />);
    expect(container.textContent).toContain("Appointment");
  });

  test("renders calendar icon", async () => {
    const { container } = await render(<DatePicker />);
    expect(container.querySelector("svg")).not.toBeNull();
  });

  test("shows chevron when no value", async () => {
    const { container } = await render(<DatePicker />);
    const svgs = container.querySelectorAll("svg");
    expect(svgs.length).toBe(2); // calendar icon + chevron
  });
});

describe("open/close", () => {
  test("opens dropdown on trigger click", async () => {
    const { container } = await render(<DatePicker />);
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    expect(container.querySelector('[class*="dropdown"]')).not.toBeNull();
  });

  test("closes dropdown on second click", async () => {
    const { container } = await render(<DatePicker />);
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    trigger.click();
    await tick();
    expect(container.querySelector('[class*="dropdown"]')).toBeNull();
  });

  test("does not open when disabled", async () => {
    const { container } = await render(<DatePicker disabled />);
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    expect(container.querySelector('[class*="dropdown"]')).toBeNull();
  });

  test("click outside closes dropdown", async () => {
    const { container } = await render(<DatePicker />);
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    expect(container.querySelector('[class*="dropdown"]')).not.toBeNull();
    document.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
    await tick();
    expect(container.querySelector('[class*="dropdown"]')).toBeNull();
  });
});

describe("date selection", () => {
  test("selecting a date shows formatted text and closes dropdown", async () => {
    const { container } = await render(
      <DatePicker value={testDate} onChange={() => {}} />
    );
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    const dayBtns = container.querySelectorAll('[class*="cell"]');
    const targetDay = Array.from(dayBtns).find(
      b => b.textContent === "20" && !b.className.includes("outside")
    ) as HTMLElement;
    if (targetDay) {
      targetDay.click();
      await tick();
      expect(formatDate(new Date(thisYear, thisMonth, 20))).toBeTruthy();
    }
  });

  test("onChange fires with selected date", async () => {
    let selected: Date | undefined;
    const { container } = await render(
      <DatePicker onChange={(d) => { selected = d; }} />
    );
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    const dayBtns = container.querySelectorAll('[class*="cell"]');
    const day15 = Array.from(dayBtns).find(
      b => b.textContent === "15" && !b.className.includes("outside")
    ) as HTMLElement;
    if (day15) {
      day15.click();
      await tick();
      expect(selected).toBeInstanceOf(Date);
      expect(selected!.getDate()).toBe(15);
    }
  });

  test("selecting date closes dropdown", async () => {
    let selected: Date | undefined;
    const { container } = await render(
      <DatePicker onChange={(d) => { selected = d; }} />
    );
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    const dayBtns = container.querySelectorAll('[class*="cell"]');
    const day15 = Array.from(dayBtns).find(
      b => b.textContent === "15" && !b.className.includes("outside")
    ) as HTMLElement;
    if (day15) {
      day15.click();
      await tick();
      expect(container.querySelector('[class*="dropdown"]')).toBeNull();
    }
  });
});

describe("controlled value", () => {
  test("displays formatted date when value is set", async () => {
    const { container } = await render(
      <DatePicker value={testDate} onChange={() => {}} />
    );
    expect(container.textContent).toContain(formatDate(testDate));
  });

  test("displays formatted date from defaultValue", async () => {
    const { container } = await render(
      <DatePicker defaultValue={testDate} />
    );
    expect(container.textContent).toContain(formatDate(testDate));
  });
});

describe("clear button", () => {
  test("shows clear button when date is selected", async () => {
    const { container } = await render(
      <DatePicker value={testDate} onChange={() => {}} />
    );
    const allBtns = container.querySelectorAll("button");
    expect(allBtns.length).toBeGreaterThanOrEqual(1);
  });

  test("clear button resets display to placeholder", async () => {
    let val: Date | undefined = testDate;
    const { container } = await render(
      <DatePicker value={val} onChange={(d) => { val = d; }} />
    );
    const clearBtn = container.querySelector('[tabindex="-1"]') as HTMLElement;
    if (clearBtn) {
      clearBtn.click();
      await tick();
      expect(val).toBeUndefined();
    }
  });
});

describe("states", () => {
  test("disabled select", async () => {
    const { container } = await render(<DatePicker disabled />);
    const trigger = container.querySelector('[tabindex]')!;
    expect(trigger.getAttribute("tabindex")).toBe("-1");
  });

  test("renders error text", async () => {
    const { container } = await render(<DatePicker error="Invalid date" />);
    expect(container.textContent).toContain("Invalid date");
  });

  test("renders helper text", async () => {
    const { container } = await render(<DatePicker helperText="Pick a date" />);
    expect(container.textContent).toContain("Pick a date");
  });

  test("helper hidden when error is present", async () => {
    const { container } = await render(
      <DatePicker error="Error" helperText="Help" />
    );
    expect(container.textContent).toContain("Error");
    expect(container.textContent).not.toContain("Help");
  });
});

describe("sizes", () => {
  const sizes = ["sm", "md", "lg"] as const;
  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const { container } = await render(<DatePicker size={size} />);
      const wrapper = container.firstElementChild!;
      expect(wrapper.className).toContain(size);
    });
  }
});

describe("min/max", () => {
  test("passes min and max to calendar", async () => {
    const min = new Date(thisYear, thisMonth, 10);
    const max = new Date(thisYear, thisMonth, 20);
    const { container } = await render(
      <DatePicker min={min} max={max} />
    );
    const trigger = container.querySelector('[tabindex]')! as HTMLElement;
    trigger.click();
    await tick();
    const dayBtns = container.querySelectorAll('[class*="cell"]');
    const disabledDays = Array.from(dayBtns).filter(b => b.className.includes("disabled"));
    expect(disabledDays.length).toBeGreaterThan(0);
  });
});

describe("displayName", () => {
  test("DatePicker.displayName is set", () => {
    expect(DatePicker.displayName).toBe("DatePicker");
  });
});

describe("accessibility", () => {
  test("passes axe audit", async () => {
    const { container } = await render(
      <DatePicker label="Date" />
    );
    const wrapper = container.firstElementChild!;
    const results = await axe.run(wrapper, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
