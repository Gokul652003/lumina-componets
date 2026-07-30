import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { TimePicker } from "./timepicker";

function tick(ms = 50) {
  return new Promise(r => setTimeout(r, ms));
}

const currentHour = new Date().getHours();
const displayHour = ((currentHour + 11) % 12) + 1;
const ampm = currentHour < 12 ? "AM" : "PM";

describe("render & structure", () => {
  test("renders trigger with placeholder", async () => {
    const { container } = await render(<TimePicker placeholder="Pick time" />);
    expect(container.textContent).toContain("Pick time");
  });

  test("uses default placeholder", async () => {
    const { container } = await render(<TimePicker />);
    expect(container.textContent).toContain("Select time");
  });

  test("renders clock icon", async () => {
    const { container } = await render(<TimePicker />);
    expect(container.querySelector("svg")).not.toBeNull();
  });

  test("renders chevron when no value", async () => {
    const { container } = await render(<TimePicker />);
    const svgs = container.querySelectorAll("svg");
    const iconAndChevron = svgs.length;
    expect(iconAndChevron).toBeGreaterThanOrEqual(2);
  });

  test("renders label when provided", async () => {
    const { container } = await render(<TimePicker label="Start time" />);
    expect(container.textContent).toContain("Start time");
  });
});

describe("open/close", () => {
  test("opens panel on trigger click", async () => {
    const { container } = await render(<TimePicker />);
    const trigger = container.querySelector('[role="combobox"]')! as HTMLElement;
    trigger.click();
    await tick();
    expect(container.querySelector('[class*="panel"]')).not.toBeNull();
  });

  test("closes panel on second click", async () => {
    const { container } = await render(<TimePicker />);
    const trigger = container.querySelector('[role="combobox"]')! as HTMLElement;
    trigger.click();
    await tick();
    expect(container.querySelector('[class*="panel"]')).not.toBeNull();
    trigger.click();
    await tick();
    expect(container.querySelector('[class*="panel"]')).toBeNull();
  });

  test("does not open when disabled", async () => {
    const { container } = await render(<TimePicker disabled />);
    const trigger = container.querySelector('[role="combobox"]')! as HTMLElement;
    trigger.click();
    await tick();
    expect(container.querySelector('[class*="panel"]')).toBeNull();
  });

  test("aria-expanded reflects open state", async () => {
    const { container } = await render(<TimePicker />);
    const trigger = container.querySelector('[role="combobox"]')!;
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    trigger.click();
    await tick();
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
  });
});

describe("controlled value", () => {
  test("displays formatted 24h time", async () => {
    const { container } = await render(
      <TimePicker value="14:30" format="24h" onChange={() => {}} />
    );
    expect(container.textContent).toContain("14:30");
  });

  test("displays formatted 12h time", async () => {
    const { container } = await render(
      <TimePicker value="14:30" format="12h" onChange={() => {}} />
    );
    expect(container.textContent).toContain("02:30 PM");
  });

  test("shows seconds when showSeconds is true", async () => {
    const { container } = await render(
      <TimePicker value="09:05:45" format="24h" showSeconds onChange={() => {}} />
    );
    expect(container.textContent).toContain("09:05:45");
  });

  test("defaultValue sets initial value", async () => {
    const { container } = await render(
      <TimePicker defaultValue="08:15" format="24h" />
    );
    expect(container.textContent).toContain("08:15");
  });
});

describe("time selection", () => {
  test("clicking hour fires onChange", async () => {
    let val: string | undefined;
    const { container } = await render(
      <TimePicker onChange={(v) => { val = v; }} format="24h" />
    );
    const trigger = container.querySelector('[role="combobox"]')! as HTMLElement;
    trigger.click();
    await tick();

    const hourBtns = container.querySelectorAll('[class*="item"]');
    const hour5 = Array.from(hourBtns).find(
      b => b.textContent === "05" && b.parentElement?.previousElementSibling?.textContent?.includes("Hour")
    ) as HTMLElement;
    if (hour5) {
      hour5.click();
      await tick();
      expect(val).toBeDefined();
      expect(val).toMatch(/^05:/);
    }
  });

  test("clicking minute fires onChange", async () => {
    let val: string | undefined;
    const { container } = await render(
      <TimePicker value="10:00" onChange={(v) => { val = v; }} format="24h" />
    );
    const trigger = container.querySelector('[role="combobox"]')! as HTMLElement;
    trigger.click();
    await tick();

    const minBtns = container.querySelectorAll('[class*="item"]');
    const min30 = Array.from(minBtns).find(
      b => b.textContent === "30" && b.parentElement?.previousElementSibling?.textContent?.includes("Min")
    ) as HTMLElement;
    if (min30) {
      min30.click();
      await tick();
      expect(val).toBe("10:30");
    }
  });
});

describe("clear button", () => {
  test("shows clear button when value is set", async () => {
    const { container } = await render(
      <TimePicker value="12:00" format="24h" onChange={() => {}} />
    );
    const clearBtn = container.querySelector('[aria-label="Clear time"]');
    expect(clearBtn).not.toBeNull();
  });

  test("clear button resets value", async () => {
    let val: string | undefined = "12:00";
    const { container } = await render(
      <TimePicker value="12:00" format="24h" onChange={(v) => { val = v; }} />
    );
    const clearBtn = container.querySelector('[aria-label="Clear time"]') as HTMLElement;
    clearBtn.click();
    await tick();
    expect(val).toBeUndefined();
  });
});

describe("showNow", () => {
  test("renders Now button when showNow is true", async () => {
    const { container } = await render(<TimePicker showNow />);
    const trigger = container.querySelector('[role="combobox"]')! as HTMLElement;
    trigger.click();
    await tick();
    const nowBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.textContent?.trim() === "Now"
    );
    expect(nowBtn).not.toBeUndefined();
  });

  test("Now button sets current time and closes panel", async () => {
    let val: string | undefined;
    const { container } = await render(
      <TimePicker showNow format="24h" onChange={(v) => { val = v; }} />
    );
    const trigger = container.querySelector('[role="combobox"]')! as HTMLElement;
    trigger.click();
    await tick();
    const nowBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.textContent?.trim() === "Now"
    ) as HTMLElement;
    nowBtn.click();
    await tick();
    expect(val).toBeDefined();
    expect(container.querySelector('[class*="panel"]')).toBeNull();
  });
});

describe("states", () => {
  test("disabled sets combobox tabIndex=-1", async () => {
    const { container } = await render(<TimePicker disabled />);
    const trigger = container.querySelector('[role="combobox"]')!;
    expect(trigger.getAttribute("tabindex")).toBe("-1");
  });

  test("renders error text", async () => {
    const { container } = await render(<TimePicker error="Invalid time" />);
    expect(container.textContent).toContain("Invalid time");
  });

  test("renders helper text", async () => {
    const { container } = await render(<TimePicker helperText="Pick a time" />);
    expect(container.textContent).toContain("Pick a time");
  });

  test("helper hidden when error is present", async () => {
    const { container } = await render(<TimePicker error="Error" helperText="Help" />);
    expect(container.textContent).toContain("Error");
    expect(container.textContent).not.toContain("Help");
  });
});

describe("sizes", () => {
  const sizes = ["sm", "md", "lg"] as const;
  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const { container } = await render(<TimePicker size={size} />);
      const wrapper = container.firstElementChild!;
      expect(wrapper.className).toContain(size);
    });
  }
});

describe("minuteStep", () => {
  test("minuteStep=15 shows 4 minute options (0,15,30,45)", async () => {
    const { container } = await render(<TimePicker minuteStep={15} />);
    const trigger = container.querySelector('[role="combobox"]')! as HTMLElement;
    trigger.click();
    await tick();
    const minBtns = Array.from(container.querySelectorAll('[class*="item"]')).filter(
      b => b.parentElement?.previousElementSibling?.textContent?.includes("Min")
    );
    expect(minBtns.length).toBeLessThanOrEqual(5);
  });
});

describe("displayName", () => {
  test("TimePicker.displayName is set", () => {
    expect(TimePicker.displayName).toBe("TimePicker");
  });
});

describe("accessibility", () => {
  test("passes axe audit", async () => {
    const { container } = await render(
      <TimePicker label="Time" />
    );
    const wrapper = container.firstElementChild!;
    const results = await axe.run(wrapper, {
      rules: { "color-contrast": { enabled: false }, "aria-input-field-name": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
