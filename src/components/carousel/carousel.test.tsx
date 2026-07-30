import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Carousel } from "./carousel";

function tick(ms = 50) {
  return new Promise(r => setTimeout(r, ms));
}

const slides = [<div key="1">A</div>, <div key="2">B</div>, <div key="3">C</div>];

function getTrack(container: HTMLElement) {
  const slide = container.querySelector('[role="group"]');
  return slide?.parentElement as HTMLElement;
}

describe("render & structure", () => {
  test("renders carousel wrapper with role region", async () => {
    const screen = await render(<Carousel data-testid="c" children={slides} />);
    const el = await screen.getByTestId("c").element();
    expect(el.getAttribute("role")).toBe("region");
    expect(el.getAttribute("aria-roledescription")).toBe("carousel");
  });

  test("renders all slides", async () => {
    const { container } = await render(<Carousel children={slides} />);
    expect(container.querySelectorAll('[role="group"]').length).toBe(3);
  });

  test("each slide has correct aria attributes", async () => {
    const { container } = await render(<Carousel children={slides} />);
    const groups = container.querySelectorAll('[role="group"]');
    expect(groups[0].getAttribute("aria-roledescription")).toBe("slide");
    expect(groups[0].getAttribute("aria-label")).toBe("Slide 1 of 3");
    expect(groups[1].getAttribute("aria-label")).toBe("Slide 2 of 3");
  });

  test("first slide visible, others hidden", async () => {
    const { container } = await render(<Carousel children={slides} />);
    const groups = container.querySelectorAll('[role="group"]');
    expect(groups[0].getAttribute("aria-hidden")).toBe("false");
    expect(groups[1].getAttribute("aria-hidden")).toBe("true");
    expect(groups[2].getAttribute("aria-hidden")).toBe("true");
  });

  test("track has translateX for page 0", async () => {
    const { container } = await render(<Carousel children={slides} />);
    const track = getTrack(container);
    expect(track.style.transform).toContain("translateX(0%)");
  });

  test("renders arrows by default when >1 slide", async () => {
    const screen = await render(<Carousel data-testid="c" children={slides} />);
    const el = await screen.getByTestId("c").element();
    expect(el.querySelector('[aria-label="Previous slide"]')).not.toBeNull();
    expect(el.querySelector('[aria-label="Next slide"]')).not.toBeNull();
  });

  test("hides arrows when showArrows is false", async () => {
    const screen = await render(<Carousel data-testid="c" children={slides} showArrows={false} />);
    const el = await screen.getByTestId("c").element();
    expect(el.querySelector('[aria-label="Previous slide"]')).toBeNull();
  });

  test("renders indicators when >1 slide", async () => {
    const { container } = await render(<Carousel children={slides} />);
    expect(container.querySelectorAll('[role="tab"]').length).toBe(3);
  });

  test("hides indicators when showIndicators is false", async () => {
    const { container } = await render(<Carousel children={slides} showIndicators={false} />);
    expect(container.querySelector('[role="tab"]')).toBeNull();
  });

  test("no arrows or indicators for single slide", async () => {
    const { container } = await render(<Carousel children={[<div key="1">X</div>]} />);
    expect(container.querySelector("button")).toBeNull();
  });
});

describe("sizes", () => {
  const sizes = ["sm", "md", "lg"] as const;
  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const screen = await render(<Carousel data-testid="c" children={slides} size={size} />);
      const el = await screen.getByTestId("c").element();
      expect(el.className).toContain(size);
    });
  }
});

describe("navigation", () => {
  test("next arrow advances to slide 2", async () => {
    const { container } = await render(<Carousel children={slides} />);
    const btn = container.querySelector('[aria-label="Next slide"]')! as HTMLElement;
    btn.click();
    await tick();
    const track = getTrack(container);
    expect(track.style.transform).toContain("translateX(-100%)");
  });

  test("prev arrow goes back", async () => {
    const { container } = await render(<Carousel children={slides} defaultPage={1} />);
    const btn = container.querySelector('[aria-label="Previous slide"]')! as HTMLElement;
    btn.click();
    await tick();
    const track = getTrack(container);
    expect(track.style.transform).toContain("translateX(0%)");
  });

  test("indicator navigates to that slide", async () => {
    const { container } = await render(<Carousel children={slides} />);
    const tabs = container.querySelectorAll('[role="tab"]');
    (tabs[2] as HTMLElement).click();
    await tick();
    const track = getTrack(container);
    expect(track.style.transform).toContain("translateX(-200%)");
  });

  test("active indicator has aria-selected", async () => {
    const { container } = await render(<Carousel children={slides} defaultPage={1} />);
    const tabs = container.querySelectorAll('[role="tab"]');
    expect(tabs[0].getAttribute("aria-selected")).toBe("false");
    expect(tabs[1].getAttribute("aria-selected")).toBe("true");
  });
});

describe("arrow disabled states", () => {
  test("prev disabled on first slide", async () => {
    const { container } = await render(<Carousel children={slides} />);
    const btn = container.querySelector('[aria-label="Previous slide"]')! as HTMLButtonElement;
    expect(btn.disabled).toBe(true);
  });

  test("next disabled on last slide", async () => {
    const { container } = await render(<Carousel children={slides} defaultPage={2} />);
    const btn = container.querySelector('[aria-label="Next slide"]')! as HTMLButtonElement;
    expect(btn.disabled).toBe(true);
  });

  test("arrows enabled when infinite", async () => {
    const { container } = await render(<Carousel children={slides} infinite />);
    const prev = container.querySelector('[aria-label="Previous slide"]')! as HTMLButtonElement;
    const next = container.querySelector('[aria-label="Next slide"]')! as HTMLButtonElement;
    expect(prev.disabled).toBe(false);
    expect(next.disabled).toBe(false);
  });
});

describe("controlled page", () => {
  test("page prop sets current slide", async () => {
    const { container } = await render(<Carousel children={slides} page={1} onChange={() => {}} />);
    const track = getTrack(container);
    expect(track.style.transform).toContain("translateX(-100%)");
  });

  test("onChange fires with page number", async () => {
    let page = -1;
    const { container } = await render(<Carousel children={slides} onChange={(p) => { page = p; }} />);
    const btn = container.querySelector('[aria-label="Next slide"]')! as HTMLElement;
    btn.click();
    await tick();
    expect(page).toBe(1);
  });
});

describe("autoPlay", () => {
  test("advances on interval", async () => {
    const { container } = await render(<Carousel children={slides} autoPlay interval={30} />);
    await tick(50);
    const track = getTrack(container);
    expect(track.style.transform).toContain("translateX(-100%)");
  });
});

describe("custom height", () => {
  test("number height", async () => {
    const { container } = await render(<Carousel children={slides} height={300} />);
    const slide = container.querySelector('[role="group"]')! as HTMLElement;
    expect(slide.style.minHeight).toBe("300px");
  });

  test("string height", async () => {
    const { container } = await render(<Carousel children={slides} height="50vh" />);
    const slide = container.querySelector('[role="group"]')! as HTMLElement;
    expect(slide.style.minHeight).toBe("50vh");
  });
});

describe("custom color", () => {
  test("sets --carousel-accent", async () => {
    const screen = await render(<Carousel data-testid="c" children={slides} color="red" />);
    const el = await screen.getByTestId("c").element() as HTMLElement;
    expect(el.style.getPropertyValue("--carousel-accent")).toBe("red");
  });
});

describe("ref & displayName", () => {
  test("ref attached to carousel div", async () => {
    const ref: { current: HTMLDivElement | null } = { current: null };
    await render(<Carousel ref={ref} children={slides} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  test("displayName is set", () => {
    expect(Carousel.displayName).toBe("Carousel");
  });
});

describe("HTML attribute passthrough", () => {
  test("className", async () => {
    const screen = await render(<Carousel className="extra" data-testid="c" children={slides} />);
    const el = await screen.getByTestId("c").element();
    expect(el.className).toContain("extra");
  });

  test("id", async () => {
    const screen = await render(<Carousel id="my-c" data-testid="c" children={slides} />);
    const el = await screen.getByTestId("c").element();
    expect(el.id).toBe("my-c");
  });

  test("style merged with color", async () => {
    const screen = await render(
      <Carousel style={{ margin: 5 }} color="blue" data-testid="c" children={slides} />
    );
    const el = await screen.getByTestId("c").element() as HTMLElement;
    expect(el.style.margin).toBe("5px");
    expect(el.style.getPropertyValue("--carousel-accent")).toBe("blue");
  });
});

describe("accessibility", () => {
  test("passes axe audit", async () => {
    const screen = await render(<Carousel data-testid="c" children={slides} />);
    const el = await screen.getByTestId("c").element();
    const results = await axe.run(el, {
      rules: {
        "color-contrast": { enabled: false },
        "aria-roles": { enabled: false },
      }
    });
    expect(results.violations).toHaveLength(0);
  });
});
