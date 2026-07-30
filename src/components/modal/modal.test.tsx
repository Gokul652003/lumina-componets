import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Modal } from "./modal";

function raf() {
  return new Promise(r => requestAnimationFrame(r));
}
function tick(ms = 50) {
  return new Promise(r => setTimeout(r, ms));
}

describe("render when closed", () => {
  test("renders nothing when open is false", async () => {
    await render(<Modal open={false} onClose={() => {}} />);
    expect(document.body.querySelector('[role="dialog"]')).toBeNull();
  });
});

describe("render when open", () => {
  test("renders dialog in document.body", async () => {
    await render(<Modal open={true} onClose={() => {}} />);
    await raf();
    await tick();
    expect(document.body.querySelector('[role="dialog"]')).not.toBeNull();
  });

  test("wrapper has role=presentation", async () => {
    await render(<Modal open={true} onClose={() => {}} />);
    await raf();
    await tick();
    const dialog = document.body.querySelector('[role="dialog"]')!;
    const wrapper = dialog.parentElement!;
    expect(wrapper.getAttribute("role")).toBe("presentation");
  });

  test("dialog has aria-modal=true and aria-label", async () => {
    await render(<Modal open={true} onClose={() => {}} title="Confirm" />);
    await raf();
    await tick();
    const dialog = document.body.querySelector('[role="dialog"]')!;
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    expect(dialog.getAttribute("aria-label")).toBe("Confirm");
  });

  test("fallback aria-label when title is not a string", async () => {
    await render(<Modal open={true} onClose={() => {}} title={<span>Custom</span>} />);
    await raf();
    await tick();
    const dialog = document.body.querySelector('[role="dialog"]')!;
    expect(dialog.getAttribute("aria-label")).toBe("Modal");
  });

  test("renders overlay", async () => {
    await render(<Modal open={true} onClose={() => {}} />);
    await raf();
    await tick();
    const dialog = document.body.querySelector('[role="dialog"]')!;
    const wrapper = dialog.parentElement!;
    expect(wrapper.children[0].className).toContain("overlay");
  });

  test("applies open class after animation frame", async () => {
    await render(<Modal open={true} onClose={() => {}} />);
    await raf();
    await tick();
    const dialog = document.body.querySelector('[role="dialog"]')!;
    expect(dialog.className).toContain("open");
  });
});

describe("sizes", () => {
  const sizes = ["sm", "md", "lg", "full"] as const;

  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      await render(<Modal open={true} onClose={() => {}} size={size} />);
      await raf();
      await tick();
      const dialog = document.body.querySelector('[role="dialog"]')!;
      expect(dialog.className).toContain(size);
    });
  }
});

describe("content", () => {
  test("renders title", async () => {
    await render(<Modal open={true} onClose={() => {}} title="My Modal" />);
    await raf();
    await tick();
    expect(document.body.querySelector('[role="dialog"]')!.textContent).toContain("My Modal");
  });

  test("renders children", async () => {
    await render(
      <Modal open={true} onClose={() => {}}>
        <span data-testid="child">Content</span>
      </Modal>
    );
    await raf();
    await tick();
    expect(document.body.querySelector('[data-testid="child"]')).not.toBeNull();
  });

  test("renders footer", async () => {
    await render(
      <Modal open={true} onClose={() => {}} footer={<button data-testid="footer-btn">Save</button>} />
    );
    await raf();
    await tick();
    expect(document.body.querySelector('[data-testid="footer-btn"]')).not.toBeNull();
  });
});

describe("close button", () => {
  test("renders close button by default", async () => {
    await render(<Modal open={true} onClose={() => {}} />);
    await raf();
    await tick();
    expect(document.body.querySelector('[aria-label="Close modal"]')).not.toBeNull();
  });

  test("hides close button when showCloseButton is false", async () => {
    await render(<Modal open={true} onClose={() => {}} showCloseButton={false} />);
    await raf();
    await tick();
    expect(document.body.querySelector('[aria-label="Close modal"]')).toBeNull();
  });

  test("close button fires onClose", async () => {
    let closed = false;
    await render(<Modal open={true} onClose={() => { closed = true; }} />);
    await raf();
    await tick();
    const btn = document.body.querySelector('[aria-label="Close modal"]')! as HTMLElement;
    btn.click();
    expect(closed).toBe(true);
  });
});

describe("close events", () => {
  test("overlay click fires onClose", async () => {
    let closed = false;
    await render(<Modal open={true} onClose={() => { closed = true; }} />);
    await raf();
    await tick();
    const dialog = document.body.querySelector('[role="dialog"]')!;
    const overlay = dialog.parentElement!.children[0] as HTMLElement;
    overlay.click();
    expect(closed).toBe(true);
  });

  test("escape key fires onClose when closeOnEsc is true", async () => {
    let closed = false;
    await render(<Modal open={true} onClose={() => { closed = true; }} closeOnEsc={true} />);
    await raf();
    await tick();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(closed).toBe(true);
  });

  test("escape key does not fire when closeOnEsc is false", async () => {
    let closed = false;
    await render(<Modal open={true} onClose={() => { closed = true; }} closeOnEsc={false} />);
    await raf();
    await tick();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(closed).toBe(false);
  });

  test("overlay click does not fire when closeOnOverlay is false", async () => {
    let closed = false;
    await render(<Modal open={true} onClose={() => { closed = true; }} closeOnOverlay={false} />);
    await raf();
    await tick();
    const dialog = document.body.querySelector('[role="dialog"]')!;
    const overlay = dialog.parentElement!.children[0] as HTMLElement;
    overlay.click();
    expect(closed).toBe(false);
  });
});

describe("className and style", () => {
  test("passes className to dialog", async () => {
    await render(<Modal open={true} onClose={() => {}} className="extra" />);
    await raf();
    await tick();
    const dialog = document.body.querySelector('[role="dialog"]')!;
    expect(dialog.className).toContain("extra");
  });

  test("passes style to dialog", async () => {
    await render(<Modal open={true} onClose={() => {}} style={{ margin: 5 }} />);
    await raf();
    await tick();
    const dialog = document.body.querySelector('[role="dialog"]')! as HTMLElement;
    expect(dialog.style.margin).toBe("5px");
  });
});

describe("displayName", () => {
  test("displayName is set", () => {
    expect(Modal.displayName).toBe("Modal");
  });
});

describe("accessibility", () => {
  test("open modal passes axe audit", async () => {
    await render(
      <Modal open={true} onClose={() => {}} title="Settings">
        <p>Content here</p>
      </Modal>
    );
    await raf();
    await tick();
    const dialog = document.body.querySelector('[role="dialog"]')!;
    const wrapper = dialog.parentElement!;
    const results = await axe.run(wrapper, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
