import { expect, test, describe } from "vitest";
import { render } from "vitest-browser-react";
import axe from "axe-core";
import { TextBox, TextArea } from "./index";

// ─── TextBox ───────────────────────────────────────────────────────

function getContainer(container: HTMLElement) {
  return container.querySelector("div")!.querySelector("div")!;
}

describe("TextBox render & structure", () => {
  test("renders wrapper div with input", async () => {
    const { container } = await render(<TextBox />);
    expect(container.querySelector("input")).not.toBeNull();
  });

  test("renders label when provided", async () => {
    const { container } = await render(<TextBox label="Username" />);
    expect(container.textContent).toContain("Username");
  });

  test("does not render label when omitted", async () => {
    const { container } = await render(<TextBox />);
    expect(container.querySelector("label")).toBeNull();
  });

  test("renders with default variant class on input container", async () => {
    const { container } = await render(<TextBox />);
    const inputContainer = container.querySelector("[class]")?.querySelector("div");
    expect(inputContainer?.className).toContain("inputContainer");
  });
});

describe("TextBox variants", () => {
  const variants = ["outlined", "filled", "flushed"] as const;

  for (const variant of variants) {
    test(`renders ${variant} variant`, async () => {
      const { container } = await render(<TextBox variant={variant} />);
      const inputContainer = container.querySelector("div")!.querySelector("div")!;
      expect(inputContainer.className).toContain(variant);
    });
  }
});

describe("TextBox sizes", () => {
  const sizes = ["sm", "md", "lg"] as const;

  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const { container } = await render(<TextBox size={size} />);
      const wrapper = container.querySelector("div")!;
      expect(wrapper.className).toContain(size);
    });
  }
});

describe("TextBox states", () => {
  test("disables the input", async () => {
    const screen = await render(<TextBox data-testid="tb" disabled />);
    const input = await screen.getByTestId("tb").element() as HTMLInputElement;
    expect(input.disabled).toBe(true);
  });

  test("renders error text", async () => {
    const { container } = await render(<TextBox error="Invalid input" />);
    expect(container.textContent).toContain("Invalid input");
  });

  test("renders helper text when no error", async () => {
    const { container } = await render(<TextBox helperText="Enter your name" />);
    expect(container.textContent).toContain("Enter your name");
  });

  test("does not render helper text when error is present", async () => {
    const { container } = await render(
      <TextBox helperText="Enter your name" error="Required" />
    );
    expect(container.textContent).toContain("Required");
    expect(container.textContent).not.toContain("Enter your name");
  });
});

describe("TextBox value", () => {
  test("controlled value prop", async () => {
    const screen = await render(<TextBox data-testid="tb" value="hello" onChange={() => {}} />);
    const input = await screen.getByTestId("tb").element() as HTMLInputElement;
    expect(input.value).toBe("hello");
  });

  test("defaultValue sets initial value", async () => {
    const screen = await render(<TextBox data-testid="tb" defaultValue="initial" />);
    const input = await screen.getByTestId("tb").element() as HTMLInputElement;
    expect(input.value).toBe("initial");
  });

  test("onChange fires on input", async () => {
    const screen = await render(<TextBox data-testid="tb" />);
    const locator = screen.getByTestId("tb");
    await locator.fill("new value");
    const input = await locator.element() as HTMLInputElement;
    expect(input.value).toBe("new value");
  });
});

describe("TextBox icons", () => {
  test("renders left icon", async () => {
    const { container } = await render(<TextBox leftIcon={<span data-testid="left">🔍</span>} />);
    expect(container.querySelector('[data-testid="left"]')).not.toBeNull();
  });

  test("renders right icon", async () => {
    const { container } = await render(<TextBox rightIcon={<span data-testid="right">✕</span>} />);
    expect(container.querySelector('[data-testid="right"]')).not.toBeNull();
  });

  test("left icon clickable button fires onLeftIconClick", async () => {
    let clicked = false;
    const screen = await render(
      <TextBox leftIcon={<span>🔍</span>} onLeftIconClick={() => { clicked = true; }} />
    );
    const btn = (await screen.container.querySelector("button"))!;
    btn.click();
    expect(clicked).toBe(true);
  });

  test("right icon clickable button fires onRightIconClick", async () => {
    let clicked = false;
    const screen = await render(
      <TextBox rightIcon={<span>✕</span>} onRightIconClick={() => { clicked = true; }} />
    );
    // clearable + rightIcon — if clearable shown, rightIcon is hidden
    const buttons = screen.container.querySelectorAll("button");
    const rightBtn = buttons[buttons.length - 1];
    rightBtn.click();
    expect(clicked).toBe(true);
  });

  test("non-clickable icon renders as span", async () => {
    const { container } = await render(<TextBox leftIcon={<span>🔍</span>} />);
    const spans = container.querySelectorAll("span");
    expect(spans.length).toBeGreaterThan(0);
  });
});

describe("TextBox clearable", () => {
  test("shows clear button when clearable + value", async () => {
    const screen = await render(<TextBox clearable defaultValue="text" />);
    const btns = screen.container.querySelectorAll("button");
    expect(btns.length).toBe(1);
  });

  test("does not show clear button when value is empty", async () => {
    const screen = await render(<TextBox clearable />);
    expect(screen.container.querySelector("button")).toBeNull();
  });

  test("does not show clear button when disabled", async () => {
    const screen = await render(<TextBox clearable defaultValue="text" disabled />);
    expect(screen.container.querySelector("button")).toBeNull();
  });

  test("clear button clears the value", async () => {
    const screen = await render(<TextBox clearable defaultValue="text" data-testid="tb" />);
    const input = await screen.getByTestId("tb").element() as HTMLInputElement;
    expect(input.value).toBe("text");
    const btn = screen.container.querySelector("button")!;
    btn.click();
    await new Promise(r => setTimeout(r, 50));
    expect(input.value).toBe("");
  });
});

describe("TextBox container props", () => {
  test("passes containerClassName to outer div", async () => {
    const { container } = await render(
      <TextBox containerClassName="outer-extra" />
    );
    const outer = container.firstElementChild!;
    expect(outer.className).toContain("outer-extra");
  });

  test("passes containerStyle to outer div", async () => {
    const { container } = await render(
      <TextBox containerStyle={{ margin: 5 }} />
    );
    const outer = container.firstElementChild! as HTMLElement;
    expect(outer.style.margin).toBe("5px");
  });

  test("passes className to input", async () => {
    const screen = await render(<TextBox className="input-extra" data-testid="tb" />);
    const input = await screen.getByTestId("tb").element() as HTMLElement;
    expect(input.className).toContain("input-extra");
  });

  test("passes style to input container", async () => {
    const { container } = await render(<TextBox style={{ padding: 2 }} />);
    const innerDiv = container.querySelector("div")!.querySelector("div")!;
    expect(innerDiv.style.padding).toBe("2px");
  });
});

describe("TextBox HTML passthrough", () => {
  test("passes id to input", async () => {
    const screen = await render(<TextBox id="my-input" data-testid="tb" />);
    const input = await screen.getByTestId("tb").element() as HTMLElement;
    expect(input.id).toBe("my-input");
  });

  test("passes placeholder to input", async () => {
    const screen = await render(<TextBox placeholder="Type here" data-testid="tb" />);
    const input = await screen.getByTestId("tb").element() as HTMLInputElement;
    expect(input.placeholder).toBe("Type here");
  });

  test("passes type to input", async () => {
    const screen = await render(<TextBox type="password" data-testid="tb" />);
    const input = await screen.getByTestId("tb").element() as HTMLInputElement;
    expect(input.type).toBe("password");
  });
});

describe("TextBox ref forwarding", () => {
  test("ref is attached to input", async () => {
    const ref: { current: HTMLInputElement | null } = { current: null };
    await render(<TextBox ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  test("displayName is set", () => {
    expect(TextBox.displayName).toBe("TextBox");
  });
});

describe("TextBox accessibility", () => {
  test("passes axe audit", async () => {
    const { container } = await render(<TextBox label="Name" />);
    const wrapper = container.firstElementChild!;
    const results = await axe.run(wrapper, {
      rules: { "color-contrast": { enabled: false }, label: { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });

  test("error state passes axe audit", async () => {
    const { container } = await render(<TextBox label="Email" error="Invalid" />);
    const wrapper = container.firstElementChild!;
    const results = await axe.run(wrapper, {
      rules: { "color-contrast": { enabled: false }, label: { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});

// ─── TextArea ──────────────────────────────────────────────────────

describe("TextArea render & structure", () => {
  test("renders wrapper div with textarea", async () => {
    const { container } = await render(<TextArea />);
    expect(container.querySelector("textarea")).not.toBeNull();
  });

  test("renders label when provided", async () => {
    const { container } = await render(<TextArea label="Bio" />);
    expect(container.textContent).toContain("Bio");
  });

  test("renders with default variant class", async () => {
    const { container } = await render(<TextArea />);
    const innerDiv = container.querySelector("div")!.querySelector("div")!;
    expect(innerDiv.className).toContain("inputContainer");
  });
});

describe("TextArea variants", () => {
  const variants = ["outlined", "filled", "flushed"] as const;

  for (const variant of variants) {
    test(`renders ${variant} variant`, async () => {
      const { container } = await render(<TextArea variant={variant} />);
      const innerDiv = container.querySelector("div")!.querySelector("div")!;
      expect(innerDiv.className).toContain(variant);
    });
  }
});

describe("TextArea sizes", () => {
  const sizes = ["sm", "md", "lg"] as const;

  for (const size of sizes) {
    test(`renders ${size} size`, async () => {
      const { container } = await render(<TextArea size={size} />);
      const wrapper = container.querySelector("div")!;
      expect(wrapper.className).toContain(size);
    });
  }
});

describe("TextArea states", () => {
  test("disabled textarea", async () => {
    const { container } = await render(<TextArea disabled />);
    const textarea = container.querySelector("textarea")!;
    expect(textarea.disabled).toBe(true);
  });

  test("renders error text", async () => {
    const { container } = await render(<TextArea error="Required" />);
    expect(container.textContent).toContain("Required");
  });

  test("renders helper text", async () => {
    const { container } = await render(<TextArea helperText="Tell us about yourself" />);
    expect(container.textContent).toContain("Tell us about yourself");
  });
});

describe("TextArea value", () => {
  test("controlled value prop", async () => {
    const screen = await render(<TextArea data-testid="ta" value="content" onChange={() => {}} />);
    const ta = await screen.getByTestId("ta").element() as HTMLTextAreaElement;
    expect(ta.value).toBe("content");
  });

  test("defaultValue sets initial value", async () => {
    const screen = await render(<TextArea data-testid="ta" defaultValue="hello" />);
    const ta = await screen.getByTestId("ta").element() as HTMLTextAreaElement;
    expect(ta.value).toBe("hello");
  });

  test("onChange fires", async () => {
    let val = "";
    const screen = await render(
      <TextArea data-testid="ta" onChange={(e) => { val = e.target.value; }} />
    );
    const locator = screen.getByTestId("ta");
    await locator.fill("updated");
    // React onChange fires via the 'input' event in modern React
    expect(val).toBe("updated");
  });
});

describe("TextArea char count", () => {
  test("shows char count when showCharCount and maxLength are set", async () => {
    const { container } = await render(<TextArea showCharCount maxLength={100} />);
    expect(container.textContent).toContain("0/100");
  });

  test("updates char count with value", async () => {
    const { container } = await render(
      <TextArea showCharCount maxLength={100} defaultValue="Hello" />
    );
    expect(container.textContent).toContain("5/100");
  });

  test("does not show char count when showCharCount is false", async () => {
    const { container } = await render(<TextArea maxLength={100} />);
    expect(container.textContent).not.toContain("/100");
  });

  test("does not show char count when maxLength is not set", async () => {
    const { container } = await render(<TextArea showCharCount />);
    expect(container.textContent).not.toContain("/");
  });
});

describe("TextArea HTML passthrough", () => {
  test("passes className to textarea", async () => {
    const screen = await render(<TextArea className="my-class" data-testid="ta" />);
    const ta = await screen.getByTestId("ta").element() as HTMLElement;
    expect(ta.className).toContain("my-class");
  });

  test("passes placeholder to textarea", async () => {
    const screen = await render(<TextArea placeholder="Write here" data-testid="ta" />);
    const ta = await screen.getByTestId("ta").element() as HTMLTextAreaElement;
    expect(ta.placeholder).toBe("Write here");
  });

  test("passes id to textarea", async () => {
    const screen = await render(<TextArea id="my-ta" data-testid="ta" />);
    const ta = await screen.getByTestId("ta").element() as HTMLElement;
    expect(ta.id).toBe("my-ta");
  });

  test("passes containerClassName to wrapper", async () => {
    const { container } = await render(<TextArea containerClassName="outer" />);
    const outer = container.firstElementChild!;
    expect(outer.className).toContain("outer");
  });

  test("passes style to input container", async () => {
    const { container } = await render(<TextArea style={{ opacity: 0.5 }} />);
    const innerDiv = container.querySelector("div")!.querySelector("div")! as HTMLElement;
    expect(innerDiv.style.opacity).toBe("0.5");
  });
});

describe("TextArea ref forwarding", () => {
  test("ref is attached to textarea", async () => {
    const ref: { current: HTMLTextAreaElement | null } = { current: null };
    await render(<TextArea ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
  });

  test("displayName is set", () => {
    expect(TextArea.displayName).toBe("TextArea");
  });
});

describe("TextArea accessibility", () => {
  test("passes axe audit", async () => {
    const { container } = await render(<TextArea label="Comment" />);
    const wrapper = container.firstElementChild!;
    const results = await axe.run(wrapper, {
      rules: { "color-contrast": { enabled: false }, label: { enabled: false } }
    });
    expect(results.violations).toHaveLength(0);
  });
});
