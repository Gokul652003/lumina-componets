import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { Toast } from "./toast";
import { ToastProvider } from "./toast-context";
import { useToast } from "./use-toast";

function tick(ms = 20) {
  return new Promise(r => setTimeout(r, ms));
}

// ─── Toast ─────────────────────────────────────────────────────────

describe("Toast render & structure", () => {
  test("renders as a div with role=alert", async () => {
    const screen = await render(<Toast data-testid="toast" />);
    const el = await screen.getByTestId("toast").element();
    expect(el.tagName).toBe("DIV");
    expect(el.getAttribute("role")).toBe("alert");
  });

  test("renders title", async () => {
    const screen = await render(<Toast data-testid="toast" title="Saved" />);
    const el = await screen.getByTestId("toast").element();
    expect(el.textContent).toContain("Saved");
  });

  test("renders description", async () => {
    const screen = await render(
      <Toast data-testid="toast" description="File has been saved" />
    );
    const el = await screen.getByTestId("toast").element();
    expect(el.textContent).toContain("File has been saved");
  });

  test("renders icon", async () => {
    const screen = await render(
      <Toast data-testid="toast" title="Info" variant="info" />
    );
    const el = await screen.getByTestId("toast").element();
    expect(el.querySelector("svg")).not.toBeNull();
  });

  test("renders custom icon overrides default", async () => {
    const screen = await render(
      <Toast data-testid="toast" icon={<span data-testid="custom-icon">★</span>} />
    );
    const customIcon = screen.getByTestId("custom-icon");
    await expect.element(customIcon).toBeInTheDocument();
  });
});

describe("Toast variants", () => {
  const variants = ["info", "success", "warning", "danger"] as const;

  for (const variant of variants) {
    test(`renders ${variant} variant`, async () => {
      const screen = await render(
        <Toast data-testid="toast" variant={variant} />
      );
      const el = await screen.getByTestId("toast").element();
      expect(el.className).toContain(variant);
    });
  }
});

describe("Toast dismissible", () => {
  test("renders close button when dismissible", async () => {
    const screen = await render(
      <Toast data-testid="toast" dismissible onDismiss={() => {}} />
    );
    const el = await screen.getByTestId("toast").element();
    expect(el.querySelector("button")).not.toBeNull();
  });

  test("close button has aria-label Dismiss", async () => {
    const screen = await render(
      <Toast data-testid="toast" dismissible onDismiss={() => {}} />
    );
    const el = await screen.getByTestId("toast").element();
    const btn = el.querySelector("button")!;
    expect(btn.getAttribute("aria-label")).toBe("Dismiss");
  });

  test("does not render close button when not dismissible", async () => {
    const screen = await render(<Toast data-testid="toast" />);
    const el = await screen.getByTestId("toast").element();
    expect(el.querySelector("button")).toBeNull();
  });

  test("fires onDismiss when close button clicked", async () => {
    let dismissed = false;
    const screen = await render(
      <Toast data-testid="toast" dismissible onDismiss={() => { dismissed = true; }} />
    );
    const el = await screen.getByTestId("toast").element();
    const btn = el.querySelector("button")!;
    btn.click();
    expect(dismissed).toBe(true);
  });
});

describe("Toast custom color", () => {
  test("sets --toast-accent CSS variable", async () => {
    const screen = await render(
      <Toast data-testid="toast" color="#ff6600" />
    );
    const el = await screen.getByTestId("toast").element() as HTMLElement;
    expect(el.style.getPropertyValue("--toast-accent")).toBe("#ff6600");
  });

  test("merges color with existing style", async () => {
    const screen = await render(
      <Toast data-testid="toast" color="red" style={{ margin: 4 }} />
    );
    const el = await screen.getByTestId("toast").element() as HTMLElement;
    expect(el.style.margin).toBe("4px");
    expect(el.style.getPropertyValue("--toast-accent")).toBe("red");
  });
});

describe("Toast ref forwarding", () => {
  test("ref is attached to div element", async () => {
    const ref: { current: HTMLDivElement | null } = { current: null };
    await render(<Toast ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  test("displayName is set", () => {
    expect(Toast.displayName).toBe("Toast");
  });
});

describe("Toast HTML attribute passthrough", () => {
  test("passes className", async () => {
    const screen = await render(<Toast className="extra" data-testid="toast" />);
    const el = await screen.getByTestId("toast").element();
    expect(el.className).toContain("extra");
  });

  test("passes style", async () => {
    const screen = await render(<Toast style={{ opacity: 0.9 }} data-testid="toast" />);
    const el = await screen.getByTestId("toast").element() as HTMLElement;
    expect(el.style.opacity).toBe("0.9");
  });

  test("passes id", async () => {
    const screen = await render(<Toast id="my-toast" data-testid="toast" />);
    const el = await screen.getByTestId("toast").element();
    expect(el.id).toBe("my-toast");
  });
});

describe("Toast accessibility", () => {
  test("passes axe audit", async () => {
    const screen = await render(
      <Toast title="Success" description="Operation completed" variant="success" data-testid="toast" />
    );
    const el = await screen.getByTestId("toast").element();
    const results = await axe.run(el, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("dismissible passes axe audit", async () => {
    const screen = await render(
      <Toast title="Warning" variant="warning" dismissible onDismiss={() => {}} data-testid="toast" />
    );
    const el = await screen.getByTestId("toast").element();
    const results = await axe.run(el, {
      rules: { "color-contrast": { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});

// ─── ToastProvider + useToast ──────────────────────────────────────

describe("ToastProvider", () => {
  async function renderWithProvider(ui: React.ReactElement) {
    const result = await render(ui);
    return result;
  }

  test("renders children", async () => {
    const { container } = await renderWithProvider(
      <ToastProvider>
        <span data-testid="child">Hello</span>
      </ToastProvider>
    );
    expect(container.querySelector('[data-testid="child"]')).not.toBeNull();
  });

  test("renders toast container div", async () => {
    const { container } = await renderWithProvider(
      <ToastProvider><span /></ToastProvider>
    );
    // The position container div
    const toastContainer = container.querySelector("div");
    expect(toastContainer).not.toBeNull();
  });

  test("addToast creates a toast element", async () => {
    let api: ReturnType<typeof useToast> | null = null;
    const { container } = await renderWithProvider(
      <ToastProvider>
        <ToastConsumer onReady={(a) => { api = a; }} />
      </ToastProvider>
    );

    api!.addToast({ variant: "info", title: "Test Toast" });
    await tick();
    const toastEl = container.querySelector('[role="alert"]');
    expect(toastEl).not.toBeNull();
    expect(toastEl?.textContent).toContain("Test Toast");
  });

  test("addToast with duration auto-removes", async () => {
    let api: ReturnType<typeof useToast> | null = null;
    const { container } = await renderWithProvider(
      <ToastProvider>
        <ToastConsumer onReady={(a) => { api = a; }} />
      </ToastProvider>
    );

    api!.addToast({ variant: "success", title: "Auto Dismiss", duration: 50 });
    await tick(30);
    expect(container.querySelector('[role="alert"]')).not.toBeNull();
    await tick(100);
    // after 50ms duration + 250ms exit animation = 300ms
    await tick(200);
    expect(container.querySelector('[role="alert"]')).toBeNull();
  });

  test("dismiss removes toast", async () => {
    let api: ReturnType<typeof useToast> | null = null;
    const { container } = await renderWithProvider(
      <ToastProvider>
        <ToastConsumer onReady={(a) => { api = a; }} />
      </ToastProvider>
    );

    const id = api!.addToast({ variant: "info", title: "Dismiss Me" });
    await tick();
    expect(container.querySelector('[role="alert"]')).not.toBeNull();

    api!.removeToast(id);
    await tick(300);
    expect(container.querySelector('[role="alert"]')).toBeNull();
  });

  test("respects maxToasts limit", async () => {
    let api: ReturnType<typeof useToast> | null = null;
    const { container } = await renderWithProvider(
      <ToastProvider maxToasts={2}>
        <ToastConsumer onReady={(a) => { api = a; }} />
      </ToastProvider>
    );

    api!.addToast({ variant: "info", title: "First" });
    api!.addToast({ variant: "info", title: "Second" });
    api!.addToast({ variant: "info", title: "Third" });
    await tick();

    const alerts = container.querySelectorAll('[role="alert"]');
    expect(alerts.length).toBe(2);
    expect(alerts[0]?.textContent).toContain("Second");
    expect(alerts[1]?.textContent).toContain("Third");
  });

  test("displayName is set", () => {
    expect(ToastProvider.displayName).toBe("ToastProvider");
  });
});

function ToastConsumer({ onReady }: { onReady: (api: ReturnType<typeof useToast>) => void }) {
  const api = useToast();
  onReady(api);
  return null;
}

describe("useToast", () => {
  test("throws when used outside provider", async () => {
    function Bad() {
      useToast();
      return null;
    }
    await expect(render(<Bad />)).rejects.toThrow("useToast must be used within a ToastProvider");
  });
});
