import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Calendar } from "./calendar";

function tick(ms = 50) {
  return new Promise(r => setTimeout(r, ms));
}

function raf() {
  return new Promise(r => requestAnimationFrame(r));
}

const today = new Date();
const thisYear = today.getFullYear();
const thisMonth = today.getMonth();

const sampleEvents = [
  { id: "1", title: "Event A", date: new Date(thisYear, thisMonth, 10) },
  { id: "2", title: "Event B", date: new Date(thisYear, thisMonth, 10) },
  { id: "3", title: "Event C", date: new Date(thisYear, thisMonth, 12) },
];

describe("render & structure", () => {
  test("renders calendar wrapper", async () => {
    const { container } = await render(<Calendar />);
    expect(container.firstElementChild!.className).toContain("calendar");
  });

  test("renders Today button, nav buttons, title, view switcher", async () => {
    const { container } = await render(<Calendar />);
    const text = container.textContent!;
    expect(text).toContain("Today");
    expect(text).toContain("Month");
    expect(text).toContain("Week");
    expect(text).toContain("Day");
    expect(text).toContain("Agenda");
    expect(text).toContain(String(thisYear));
  });

  test("renders 42 day cells in month view", async () => {
    const { container } = await render(<Calendar />);
    const cells = container.querySelectorAll('[class*="dayCell"]');
    expect(cells.length).toBe(42);
  });

  test("renders weekday headers", async () => {
    const { container } = await render(<Calendar />);
    for (const d of ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]) {
      expect(container.textContent).toContain(d);
    }
  });

  test("today cell has today class", async () => {
    const { container } = await render(<Calendar />);
    const cells = container.querySelectorAll('[class*="dayCell"]');
    const todayCells = Array.from(cells).filter(c => c.className.includes("today"));
    expect(todayCells.length).toBe(1);
    expect(todayCells[0].textContent).toContain(String(today.getDate()));
  });
});

describe("view modes", () => {
  test("renders week view", async () => {
    const { container } = await render(<Calendar defaultView="week" events={sampleEvents} />);
    const text = container.textContent!;
    expect(container.querySelector('[class*="weekView"]')).not.toBeNull();
  });

  test("renders day view", async () => {
    const { container } = await render(<Calendar defaultView="day" events={sampleEvents} />);
    expect(container.textContent).toContain("No events scheduled");
  });

  test("renders agenda view", async () => {
    const { container } = await render(<Calendar defaultView="agenda" />);
    expect(container.textContent).toContain("No events this month");
  });

  test("view switcher changes mode", async () => {
    const { container } = await render(<Calendar />);
    const btns = Array.from(container.querySelectorAll("button"));
    const weekBtn = btns.find(b => b.textContent === "Week")!;
    weekBtn.click();
    await tick();
    expect(container.querySelector('[class*="weekView"]')).not.toBeNull();
  });
});

describe("navigation", () => {
  test("next button advances month", async () => {
    const { container } = await render(<Calendar />);
    const nextBtn = container.querySelector('[aria-label="Next"]') as HTMLElement;
    nextBtn.click();
    await tick();
    const title = container.querySelector("h2")!;
    const nextMonth = thisMonth === 11 ? 0 : thisMonth + 1;
    const nextMonthName = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
    ][nextMonth];
    expect(title.textContent).toContain(nextMonthName);
  });

  test("prev button goes back a month", async () => {
    const { container } = await render(<Calendar />);
    const prevBtn = container.querySelector('[aria-label="Previous"]') as HTMLElement;
    prevBtn.click();
    await tick();
    const title = container.querySelector("h2")!;
    const prevMonth = thisMonth === 0 ? 11 : thisMonth - 1;
    const prevMonthName = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
    ][prevMonth];
    expect(title.textContent).toContain(prevMonthName);
  });

  test("Today button resets to current month", async () => {
    const { container } = await render(<Calendar />);
    const nextBtn = container.querySelector('[aria-label="Next"]') as HTMLElement;
    nextBtn.click();
    await tick();
    const todayBtn = Array.from(container.querySelectorAll("button")).find(b => b.textContent === "Today")!;
    todayBtn.click();
    await tick();
    const title = container.querySelector("h2")!;
    const thisMonthName = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
    ][thisMonth];
    expect(title.textContent).toContain(thisMonthName);
  });
});

describe("date selection", () => {
  test("clicking a day fires onChange with Date", async () => {
    let selected: Date | undefined;
    const { container } = await render(
      <Calendar onChange={(d) => { if (d instanceof Date) selected = d; }} />
    );
    const cells = container.querySelectorAll('[class*="dayCell"]');
    const firstNonOutside = Array.from(cells).find(c => !c.className.includes("outside"))!;
    firstNonOutside.click();
    await tick();
    expect(selected).toBeInstanceOf(Date);
  });

  test("selected day has selected class", async () => {
    const { container } = await render(
      <Calendar value={new Date(thisYear, thisMonth, 15)} onChange={() => {}} />
    );
    const cells = container.querySelectorAll('[class*="dayCell"]');
    const selectedCells = Array.from(cells).filter(c => c.className.includes("selected"));
    expect(selectedCells.length).toBe(1);
    expect(selectedCells[0].textContent).toContain("15");
  });

  test("clicking selected day deselects (calls onChange(undefined))", async () => {
    let val: Date | undefined = new Date(thisYear, thisMonth, 15);
    let result: Date | Date[] | undefined = val;
    const { container } = await render(
      <Calendar value={val} onChange={(d) => { result = d; }} />
    );
    const cells = container.querySelectorAll('[class*="dayCell"]');
    const day15 = Array.from(cells).find(c => c.textContent?.trim().startsWith("15") && !c.className.includes("outside"))!;
    day15.click();
    await tick();
    expect(result).toBeUndefined();
  });
});

describe("range selection", () => {
  test("value as array enables range mode", async () => {
    const { container } = await render(
      <Calendar value={[new Date(thisYear, thisMonth, 5), new Date(thisYear, thisMonth, 10)]} onChange={() => {}} />
    );
    const cells = container.querySelectorAll('[class*="dayCell"]');
    const selected = Array.from(cells).filter(c => c.className.includes("selected"));
    expect(selected.length).toBeGreaterThanOrEqual(6);
  });

  test("range start and end highlighted", async () => {
    const start = new Date(thisYear, thisMonth, 5);
    const end = new Date(thisYear, thisMonth, 10);
    const { container } = await render(
      <Calendar value={[start, end]} onChange={() => {}} />
    );
    const cells = container.querySelectorAll('[class*="dayCell"]');
    const rangeStarts = Array.from(cells).filter(c => c.className.includes("rangeStart"));
    const rangeEnds = Array.from(cells).filter(c => c.className.includes("rangeEnd"));
    expect(rangeStarts.length).toBe(1);
    expect(rangeEnds.length).toBe(1);
  });
});

describe("events", () => {
  test("renders event chips on day cells", async () => {
    const { container } = await render(<Calendar events={sampleEvents} />);
    const chips = container.querySelectorAll('[class*="eventChip"]');
    expect(chips.length).toBeGreaterThanOrEqual(2);
  });

  test("renders events in agenda view", async () => {
    const { container } = await render(
      <Calendar defaultView="agenda" events={sampleEvents} />
    );
    expect(container.textContent).toContain("Event A");
    expect(container.textContent).toContain("Event C");
  });

  test("+N more when events exceed limit", async () => {
    const manyEvents = Array.from({ length: 6 }, (_, i) => ({
      id: String(i), title: `E${i}`, date: new Date(thisYear, thisMonth, 10),
    }));
    const { container } = await render(<Calendar events={manyEvents} />);
    expect(container.textContent).toContain("+3 more");
  });
});

describe("constraints", () => {
  test("min disables dates before min", async () => {
    const { container } = await render(
      <Calendar min={new Date(thisYear, thisMonth, 15)} />
    );
    const cells = container.querySelectorAll('[class*="dayCell"]');
    const disabled = Array.from(cells).filter(c => c.className.includes("disabled"));
    expect(disabled.length).toBeGreaterThan(0);
  });

  test("max disables dates after max", async () => {
    const { container } = await render(
      <Calendar max={new Date(thisYear, thisMonth, 15)} />
    );
    const cells = container.querySelectorAll('[class*="dayCell"]');
    const disabled = Array.from(cells).filter(c => c.className.includes("disabled"));
    expect(disabled.length).toBeGreaterThan(0);
  });
});

describe("week numbers & grid lines", () => {
  test("weekNumbers adds Wk header and week numbers", async () => {
    const { container } = await render(<Calendar weekNumbers />);
    expect(container.textContent).toContain("Wk");
  });

  test("gridLines adds grid line class", async () => {
    const { container } = await render(<Calendar gridLines />);
    const grid = container.querySelector('[class*="monthGrid"]')!;
    expect(grid.className).toContain("withGridLines");
  });
});

describe("keyboard navigation", () => {
  test("ArrowLeft navigates to previous month", async () => {
    const { container } = await render(<Calendar />);
    const prevMonth = thisMonth === 0 ? 11 : thisMonth - 1;
    const prevMonthName = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
    ][prevMonth];
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true }));
    await tick();
    const title = container.querySelector("h2")!;
    expect(title.textContent).toContain(prevMonthName);
  });

  test("ArrowRight navigates to next month", async () => {
    const { container } = await render(<Calendar />);
    const nextMonth = thisMonth === 11 ? 0 : thisMonth + 1;
    const nextMonthName = [
      "January","February","March","April","May","June",
      "July","August","September","October","November","December"
    ][nextMonth];
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    await tick();
    const title = container.querySelector("h2")!;
    expect(title.textContent).toContain(nextMonthName);
  });
});

describe("displayName", () => {
  test("Calendar.displayName is set", () => {
    expect(Calendar.displayName).toBe("Calendar");
  });
});

describe("accessibility", () => {
  test("passes axe audit", async () => {
    const { container } = await render(<Calendar />);
    const cal = container.firstElementChild!;
    const results = await axe.run(cal, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
