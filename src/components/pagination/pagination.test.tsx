import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Pagination } from "./pagination";

function tick(ms = 50) {
  return new Promise(r => setTimeout(r, ms));
}

describe("render & structure", () => {
  test("renders navigation role with aria-label", async () => {
    const screen = await render(<Pagination count={100} />);
    const nav = screen.getByRole("navigation");
    expect(await nav.element()).not.toBeNull();
    expect(await nav.element()).toHaveAttribute("aria-label", "pagination navigation");
  });

  test("renders page buttons", async () => {
    const { container } = await render(<Pagination count={50} />);
    const btns = container.querySelectorAll("button");
    expect(btns.length).toBeGreaterThanOrEqual(4);
  });

  test("renders prev and next buttons by default", async () => {
    const { container } = await render(<Pagination count={100} />);
    const prev = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to previous page"
    );
    const next = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to next page"
    );
    expect(prev).not.toBeUndefined();
    expect(next).not.toBeUndefined();
  });

  test("renders all page number buttons with high sibling/boundary count", async () => {
    const { container } = await render(
      <Pagination count={1000} page={50} siblingCount={5} boundaryCount={2} />
    );
    const pageBtns = Array.from(container.querySelectorAll("button")).filter(
      b => /^(Go to page \d+|Page \d+ is selected)$/.test(b.getAttribute("aria-label") || "")
    );
    expect(pageBtns.length).toBeGreaterThanOrEqual(10);
  });
});

describe("controlled page", () => {
  test("page prop sets the current page", async () => {
    const { container } = await render(<Pagination count={100} page={5} onChange={() => {}} />);
    const selectedBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-current") === "page"
    );
    expect(selectedBtn).not.toBeUndefined();
    expect(selectedBtn!.textContent).toBe("5");
  });

  test("page=1 shows first page selected", async () => {
    const { container } = await render(<Pagination count={100} page={1} onChange={() => {}} />);
    const selectedBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-current") === "page"
    );
    expect(selectedBtn?.textContent).toBe("1");
  });
});

describe("uncontrolled defaultPage", () => {
  test("defaultPage sets initial page", async () => {
    const { container } = await render(<Pagination count={100} defaultPage={3} />);
    const selectedBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-current") === "page"
    );
    expect(selectedBtn?.textContent).toBe("3");
  });

  test("defaultPage defaults to 1", async () => {
    const { container } = await render(<Pagination count={100} />);
    const selectedBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-current") === "page"
    );
    expect(selectedBtn?.textContent).toBe("1");
  });
});

describe("onChange", () => {
  test("clicking a page fires onChange with that page", async () => {
    let page = 0;
    const { container } = await render(
      <Pagination count={100} page={2} siblingCount={2} onChange={(p) => { page = p; }} />
    );
    const page4 = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to page 4"
    ) as HTMLElement;
    expect(page4).not.toBeUndefined();
    page4.click();
    await tick();
    expect(page).toBe(4);
  });

  test("next button fires onChange with incremented page", async () => {
    let page = 0;
    const { container } = await render(
      <Pagination count={100} page={1} onChange={(p) => { page = p; }} />
    );
    const nextBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to next page"
    ) as HTMLElement;
    nextBtn.click();
    await tick();
    expect(page).toBe(2);
  });

  test("prev button fires onChange with decremented page", async () => {
    let page = 0;
    const { container } = await render(
      <Pagination count={100} page={5} onChange={(p) => { page = p; }} />
    );
    const prevBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to previous page"
    ) as HTMLElement;
    prevBtn.click();
    await tick();
    expect(page).toBe(4);
  });
});

describe("navigation disabled states", () => {
  test("prev disabled on first page", async () => {
    const { container } = await render(<Pagination count={100} page={1} />);
    const prevBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to previous page"
    ) as HTMLButtonElement;
    expect(prevBtn.disabled).toBe(true);
  });

  test("next disabled on last page", async () => {
    const { container } = await render(<Pagination count={50} page={5} />);
    const nextBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to next page"
    ) as HTMLButtonElement;
    expect(nextBtn.disabled).toBe(true);
  });

  test("next enabled when not on last page", async () => {
    const { container } = await render(<Pagination count={100} page={1} />);
    const nextBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to next page"
    ) as HTMLButtonElement;
    expect(nextBtn.disabled).toBe(false);
  });
});

describe("first and last buttons", () => {
  test("showFirstButton renders first button", async () => {
    const { container } = await render(
      <Pagination count={100} page={5} showFirstButton />
    );
    const firstBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to first page"
    );
    expect(firstBtn).not.toBeUndefined();
  });

  test("showLastButton renders last button", async () => {
    const { container } = await render(
      <Pagination count={100} page={5} showLastButton />
    );
    const lastBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to last page"
    );
    expect(lastBtn).not.toBeUndefined();
  });

  test("first button goes to page 1", async () => {
    let page = 0;
    const { container } = await render(
      <Pagination count={100} page={5} showFirstButton onChange={(p) => { page = p; }} />
    );
    const firstBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to first page"
    ) as HTMLElement;
    firstBtn.click();
    await tick();
    expect(page).toBe(1);
  });

  test("last button goes to last page", async () => {
    let page = 0;
    const { container } = await render(
      <Pagination count={100} page={5} showLastButton onChange={(p) => { page = p; }} />
    );
    const lastBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to last page"
    ) as HTMLElement;
    lastBtn.click();
    await tick();
    expect(page).toBe(10);
  });

  test("first button disabled on first page", async () => {
    const { container } = await render(
      <Pagination count={100} page={1} showFirstButton />
    );
    const firstBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to first page"
    ) as HTMLButtonElement;
    expect(firstBtn.disabled).toBe(true);
  });

  test("last button disabled on last page", async () => {
    const { container } = await render(
      <Pagination count={50} page={5} showLastButton />
    );
    const lastBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to last page"
    ) as HTMLButtonElement;
    expect(lastBtn.disabled).toBe(true);
  });
});

describe("hide nav buttons", () => {
  test("hidePrevButton removes prev button", async () => {
    const { container } = await render(<Pagination count={100} hidePrevButton />);
    const prevBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to previous page"
    );
    expect(prevBtn).toBeUndefined();
  });

  test("hideNextButton removes next button", async () => {
    const { container } = await render(<Pagination count={100} hideNextButton />);
    const nextBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to next page"
    );
    expect(nextBtn).toBeUndefined();
  });
});

describe("showTotal", () => {
  test("showTotal renders default text", async () => {
    const { container } = await render(<Pagination count={100} showTotal />);
    expect(container.textContent).toContain("Total");
    expect(container.textContent).toContain("items");
  });

  test("showTotal as function uses custom text", async () => {
    const { container } = await render(
      <Pagination
        count={100}
        showTotal={(total, range) => `${range[0]}-${range[1]} of ${total}`}
      />
    );
    expect(container.textContent).toMatch(/\d+-\d+ of 100/);
  });
});

describe("showQuickJumper", () => {
  test("renders quick jumper input", async () => {
    const { container } = await render(<Pagination count={1000} showQuickJumper />);
    const input = container.querySelector('input[placeholder="Page"]');
    expect(input).not.toBeNull();
  });

  test("Enter in quick jumper fires onChange", async () => {
    let page = 0;
    const { container } = await render(
      <Pagination count={1000} page={1} showQuickJumper onChange={(p) => { page = p; }} />
    );
    const input = container.querySelector('input[placeholder="Page"]') as HTMLInputElement;
    input.value = "7";
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    await tick();
    expect(page).toBe(7);
  });

  test("quick jumper with goButton renders button", async () => {
    const { container } = await render(
      <Pagination count={1000} showQuickJumper={{ goButton: <span>Jump</span> }} />
    );
    expect(container.textContent).toContain("Jump");
  });
});

describe("showSizeChanger", () => {
  test("renders size changer select", async () => {
    const { container } = await render(
      <Pagination count={1000} showSizeChanger />
    );
    expect(container.querySelector("select")).not.toBeNull();
  });

  test("size changer shows options", async () => {
    const { container } = await render(
      <Pagination count={1000} showSizeChanger pageSizeOptions={[5, 10, 20]} />
    );
    const select = container.querySelector("select")!;
    expect(select.options.length).toBe(3);
  });
});

describe("variants", () => {
  test("renders text variant", async () => {
    const { container } = await render(<Pagination count={100} variant="text" />);
    const wrapper = container.firstElementChild!;
    expect(wrapper.className).toContain("text");
  });

  test("renders outlined variant", async () => {
    const { container } = await render(<Pagination count={100} variant="outlined" />);
    const wrapper = container.firstElementChild!;
    expect(wrapper.className).toContain("outlined");
  });
});

describe("shapes", () => {
  test("renders circular shape", async () => {
    const { container } = await render(<Pagination count={100} shape="circular" />);
    const wrapper = container.firstElementChild!;
    expect(wrapper.className).toContain("circular");
  });

  test("renders rounded shape", async () => {
    const { container } = await render(<Pagination count={100} shape="rounded" />);
    const wrapper = container.firstElementChild!;
    expect(wrapper.className).toContain("rounded");
  });
});

describe("sizes", () => {
  test("renders sm size on buttons", async () => {
    const { container } = await render(<Pagination count={100} size="sm" />);
    const btns = container.querySelectorAll("button");
    const hasSm = Array.from(btns).some(b => b.className.includes("sm"));
    expect(hasSm).toBe(true);
  });

  test("renders lg size on buttons", async () => {
    const { container } = await render(<Pagination count={100} size="lg" />);
    const btns = container.querySelectorAll("button");
    const hasLg = Array.from(btns).some(b => b.className.includes("lg"));
    expect(hasLg).toBe(true);
  });
});

describe("disabled", () => {
  test("all buttons are disabled", async () => {
    const { container } = await render(
      <Pagination count={100} disabled page={1} />
    );
    const btns = container.querySelectorAll("button");
    for (const btn of btns) {
      expect((btn as HTMLButtonElement).disabled).toBe(true);
    }
  });

  test("next button click does nothing when disabled", async () => {
    let page = 1;
    const { container } = await render(
      <Pagination count={100} disabled page={1} onChange={(p) => { page = p; }} />
    );
    const nextBtn = Array.from(container.querySelectorAll("button")).find(
      b => b.getAttribute("aria-label") === "Go to next page"
    ) as HTMLElement;
    nextBtn.click();
    await tick();
    expect(page).toBe(1);
  });
});

describe("slots", () => {
  test("custom prev slot renders custom content", async () => {
    const { container } = await render(
      <Pagination count={100} page={2} slots={{ previous: <span data-testid="custom-prev">Prev</span> }} />
    );
    expect(container.querySelector('[data-testid="custom-prev"]')).not.toBeNull();
  });

  test("custom next slot renders custom content", async () => {
    const { container } = await render(
      <Pagination count={100} page={1} slots={{ next: <span data-testid="custom-next">Next</span> }} />
    );
    expect(container.querySelector('[data-testid="custom-next"]')).not.toBeNull();
  });
});

describe("displayName", () => {
  test("Pagination.displayName is set", () => {
    expect(Pagination.displayName).toBe("Pagination");
  });

  test("PaginationItem.displayName is set", async () => {
    const { PaginationItem } = await import("./PaginationItem");
    expect(PaginationItem.displayName).toBe("PaginationItem");
  });
});

describe("className and style", () => {
  test("passes className to wrapper", async () => {
    const { container } = await render(<Pagination count={100} className="my-pagination" />);
    const wrapper = container.firstElementChild!;
    expect(wrapper.className).toContain("my-pagination");
  });

  test("passes style to wrapper", async () => {
    const { container } = await render(<Pagination count={100} style={{ opacity: 0.5 }} />);
    const wrapper = container.firstElementChild! as HTMLElement;
    expect(wrapper.style.opacity).toBe("0.5");
  });
});

describe("accessibility", () => {
  test("passes axe audit", async () => {
    const { container } = await render(
      <Pagination count={100} page={1} showFirstButton showLastButton showTotal />
    );
    const wrapper = container.firstElementChild!;
    const results = await axe.run(wrapper, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
