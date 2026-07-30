import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Modal } from "./modal";

const meta: Meta<typeof Modal> = {
  title: "Components/Modal",
  component: Modal,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg", "full"],
    },
    open: { control: "boolean" },
    title: { control: "text" },
    closeOnOverlay: { control: "boolean" },
    closeOnEsc: { control: "boolean" },
    showCloseButton: { control: "boolean" },
    preventScroll: { control: "boolean" },
  },
  args: {
    title: "Modal Title",
  },
};

export default meta;
type Story = StoryObj<typeof Modal>;

const btnStyle = { padding: "8px 20px", border: "none", borderRadius: 6, background: "var(--color-blue-500)", color: "white", cursor: "pointer", fontSize: 14 } as const;

export const Basic: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open Modal</button>
        <Modal open={open} onClose={() => setOpen(false)} title="Basic Modal">
          <p style={{ color: "var(--color-slate-600)", lineHeight: 1.7, margin: 0 }}>
            This is a basic modal dialog. Click the overlay, press Escape, or use the close button to dismiss.
          </p>
        </Modal>
      </>
    );
  },
};

export const Sizes: Story = {
  render: function Render() {
    const [size, setSize] = React.useState<"sm" | "md" | "lg" | "full">("sm");
    const [open, setOpen] = React.useState(false);
    const sizes = ["sm", "md", "lg", "full"] as const;
    return (
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {sizes.map((s) => (
          <button key={s} onClick={() => { setSize(s); setOpen(true); }} style={btnStyle}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
        <Modal open={open} onClose={() => setOpen(false)} size={size} title={`${size.charAt(0).toUpperCase() + size.slice(1)} Modal`}>
          <p style={{ color: "var(--color-slate-600)", lineHeight: 1.7, margin: 0 }}>
            This modal uses the <strong>{size}</strong> size variant.
          </p>
        </Modal>
      </div>
    );
  },
};

export const WithFooter: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open with Footer</button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Confirm Action"
          footer={
            <>
              <button onClick={() => setOpen(false)} style={{ padding: "8px 20px", border: "1px solid var(--color-slate-200)", borderRadius: 6, background: "white", cursor: "pointer", fontSize: 14 }}>Cancel</button>
              <button onClick={() => setOpen(false)} style={{ padding: "8px 20px", border: "none", borderRadius: 6, background: "var(--color-blue-500)", color: "white", cursor: "pointer", fontSize: 14 }}>Confirm</button>
            </>
          }
        >
          <p style={{ color: "var(--color-slate-600)", lineHeight: 1.7, margin: 0 }}>
            Are you sure you want to proceed? This action cannot be undone.
          </p>
        </Modal>
      </>
    );
  },
};

export const NoTitle: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open without Title</button>
        <Modal open={open} onClose={() => setOpen(false)}>
          <p style={{ color: "var(--color-slate-600)", lineHeight: 1.7, margin: 0 }}>
            This modal has no title and no header border, just a close button.
          </p>
        </Modal>
      </>
    );
  },
};

export const LongContent: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open Long Content</button>
        <Modal open={open} onClose={() => setOpen(false)} title="Long Content Modal">
          <div style={{ display: "flex", flexDirection: "column", gap: 16, color: "var(--color-slate-600)", lineHeight: 1.7 }}>
            {Array.from({ length: 20 }, (_, i) => (
              <p key={i} style={{ margin: 0 }}>
                Paragraph {i + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            ))}
          </div>
        </Modal>
      </>
    );
  },
};
