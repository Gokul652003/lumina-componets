import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { ProgressBar } from "./progressbar";

describe("render & structure", () => {
  test("renders wrapper div", async () => {
    const { container } = await render(<ProgressBar />);
    expect(container.querySelector("div")).not.toBeNull();
  });

  test("renders track with role=progressbar", async () => {
    const { container } = await render(<ProgressBar />);
    const track = container.querySelector('[role="progressbar"]')!;
    expect(track).not.toBeNull();
  });

  test("renders fill div inside track", async () => {
    const { container } = await render(<ProgressBar />);
    const track = container.querySelector('[role="progressbar"]')!;
    expect(track.querySelector("div")).not.toBeNull();
  });

  test("renders with default size class", async () => {
    const { container } = await render(<ProgressBar />);
    const wrapper = container.querySelector("div")!;
    expect(wrapper.className).toContain("wrapper");
  });
});

describe("sizes", () => {
  const sizes = ["sm", "md", "lg"] as const;

  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const { container } = await render(<ProgressBar size={size} />);
      const wrapper = container.querySelector("div")!;
      expect(wrapper.className).toContain(size);
    });
  }
});

describe("value", () => {
  test("renders with 0% width when value is 0", async () => {
    const { container } = await render(<ProgressBar value={0} />);
    const track = container.querySelector('[role="progressbar"]')!;
    const fill = track.querySelector("div")! as HTMLElement;
    expect(fill.style.width).toBe("0%");
  });

  test("renders with correct width percentage", async () => {
    const { container } = await render(<ProgressBar value={50} />);
    const track = container.querySelector('[role="progressbar"]')!;
    const fill = track.querySelector("div")! as HTMLElement;
    expect(fill.style.width).toBe("50%");
  });

  test("renders with 100% width when value is 100", async () => {
    const { container } = await render(<ProgressBar value={100} />);
    const track = container.querySelector('[role="progressbar"]')!;
    const fill = track.querySelector("div")! as HTMLElement;
    expect(fill.style.width).toBe("100%");
  });

  test("clamps value to min 0", async () => {
    const { container } = await render(<ProgressBar value={-10} />);
    const track = container.querySelector('[role="progressbar"]')!;
    const fill = track.querySelector("div")! as HTMLElement;
    expect(fill.style.width).toBe("0%");
  });

  test("clamps value to max 100", async () => {
    const { container } = await render(<ProgressBar value={150} />);
    const track = container.querySelector('[role="progressbar"]')!;
    const fill = track.querySelector("div")! as HTMLElement;
    expect(fill.style.width).toBe("100%");
  });

  test("sets aria-valuenow", async () => {
    const { container } = await render(<ProgressBar value={65} />);
    const track = container.querySelector('[role="progressbar"]')!;
    expect(track.getAttribute("aria-valuenow")).toBe("65");
  });
});

describe("indeterminate", () => {
  test("no aria-valuenow when value is undefined", async () => {
    const { container } = await render(<ProgressBar />);
    const track = container.querySelector('[role="progressbar"]')!;
    expect(track.getAttribute("aria-valuenow")).toBeNull();
  });

  test("no aria-valuenow when value is null", async () => {
    const { container } = await render(<ProgressBar value={null as unknown as number | undefined} />);
    const track = container.querySelector('[role="progressbar"]')!;
    expect(track.getAttribute("aria-valuenow")).toBeNull();
  });

  test("applies indeterminate class to fill", async () => {
    const { container } = await render(<ProgressBar />);
    const track = container.querySelector('[role="progressbar"]')!;
    const fill = track.querySelector("div")!;
    expect(fill.className).toContain("indeterminate");
  });

  test("fill does not have width when indeterminate", async () => {
    const { container } = await render(<ProgressBar />);
    const track = container.querySelector('[role="progressbar"]')!;
    const fill = track.querySelector("div")! as HTMLElement;
    expect(fill.style.width).toBe("");
  });
});

describe("aria attributes", () => {
  test("sets aria-valuemin and aria-valuemax", async () => {
    const { container } = await render(<ProgressBar value={30} />);
    const track = container.querySelector('[role="progressbar"]')!;
    expect(track.getAttribute("aria-valuemin")).toBe("0");
    expect(track.getAttribute("aria-valuemax")).toBe("100");
  });

  test("sets aria-label to label or default", async () => {
    const { container } = await render(<ProgressBar label="Upload" />);
    const track = container.querySelector('[role="progressbar"]')!;
    expect(track.getAttribute("aria-label")).toBe("Upload");
  });

  test("sets default aria-label when no label", async () => {
    const { container } = await render(<ProgressBar />);
    const track = container.querySelector('[role="progressbar"]')!;
    expect(track.getAttribute("aria-label")).toBe("Progress");
  });
});

describe("label and showValue", () => {
  test("renders label text", async () => {
    const { container } = await render(<ProgressBar label="Upload" />);
    expect(container.textContent).toContain("Upload");
  });

  test("renders percentage text when showValue is true", async () => {
    const { container } = await render(<ProgressBar value={42} showValue />);
    expect(container.textContent).toContain("42%");
  });

  test("shows both label and percentage", async () => {
    const { container } = await render(<ProgressBar label="Download" value={75} showValue />);
    expect(container.textContent).toContain("Download");
    expect(container.textContent).toContain("75%");
  });

  test("does not show percentage when indeterminate", async () => {
    const { container } = await render(<ProgressBar showValue />);
    expect(container.textContent).not.toContain("%");
  });

  test("does not render header when no label and no showValue", async () => {
    const { container } = await render(<ProgressBar />);
    const wrapper = container.querySelector("div")!;
    expect(wrapper.children.length).toBe(1);
  });
});

describe("striped and animated", () => {
  test("applies striped class", async () => {
    const { container } = await render(<ProgressBar striped />);
    const track = container.querySelector('[role="progressbar"]')!;
    const fill = track.querySelector("div")!;
    expect(fill.className).toContain("striped");
  });

  test("applies animated class", async () => {
    const { container } = await render(<ProgressBar animated />);
    const track = container.querySelector('[role="progressbar"]')!;
    const fill = track.querySelector("div")!;
    expect(fill.className).toContain("animated");
  });

  test("applies both striped and animated", async () => {
    const { container } = await render(<ProgressBar striped animated />);
    const track = container.querySelector('[role="progressbar"]')!;
    const fill = track.querySelector("div")!;
    expect(fill.className).toContain("striped");
    expect(fill.className).toContain("animated");
  });
});

describe("custom color", () => {
  test("sets --progress-fill CSS variable on fill", async () => {
    const { container } = await render(<ProgressBar color="teal" />);
    const track = container.querySelector('[role="progressbar"]')!;
    const fill = track.querySelector("div")! as HTMLElement;
    expect(fill.style.getPropertyValue("--progress-fill")).toBe("teal");
  });
});

describe("displayName", () => {
  test("displayName is set", () => {
    expect(ProgressBar.displayName).toBe("ProgressBar");
  });
});

describe("HTML attribute passthrough", () => {
  test("passes className to wrapper", async () => {
    const { container } = await render(<ProgressBar className="extra" />);
    const wrapper = container.querySelector("div")!;
    expect(wrapper.className).toContain("extra");
  });

  test("passes style to wrapper", async () => {
    const { container } = await render(<ProgressBar style={{ margin: 7 }} />);
    const wrapper = container.firstElementChild! as HTMLElement;
    expect(wrapper.style.margin).toBe("7px");
  });
});

describe("accessibility", () => {
  test("passes axe audit with value", async () => {
    const { container } = await render(<ProgressBar value={60} label="Loading" />);
    const wrapper = container.firstElementChild!;
    const results = await axe.run(wrapper, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("indeterminate passes axe audit", async () => {
    const { container } = await render(<ProgressBar label="Loading" />);
    const wrapper = container.firstElementChild!;
    const results = await axe.run(wrapper, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
