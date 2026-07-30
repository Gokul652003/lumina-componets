import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Drawer } from "./drawer";

const meta: Meta<typeof Drawer> = {
  title: "Components/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  argTypes: {
    placement: {
      control: "select",
      options: ["left", "right", "top", "bottom"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    open: { control: "boolean" },
    title: { control: "text" },
    closeOnOverlay: { control: "boolean" },
    closeOnEsc: { control: "boolean" },
    showCloseButton: { control: "boolean" },
    preventScroll: { control: "boolean" },
  },
  args: {
    title: "Drawer Title",
  },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

const btnStyle = { padding: "8px 20px", border: "none", borderRadius: 6, background: "var(--color-blue-500)", color: "white", cursor: "pointer" } as const;

export const Right: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open Right</button>
        <Drawer open={open} onClose={() => setOpen(false)} placement="right" title="Right Drawer">
          <p style={{ color: "var(--color-slate-600)", lineHeight: 1.6 }}>Content for the right drawer.</p>
        </Drawer>
      </>
    );
  },
};

export const Left: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open Left</button>
        <Drawer open={open} onClose={() => setOpen(false)} placement="left" title="Left Drawer">
          <p style={{ color: "var(--color-slate-600)", lineHeight: 1.6 }}>Content for the left drawer.</p>
        </Drawer>
      </>
    );
  },
};

export const Top: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open Top</button>
        <Drawer open={open} onClose={() => setOpen(false)} placement="top" title="Top Drawer">
          <p style={{ color: "var(--color-slate-600)", lineHeight: 1.6 }}>Content for the top drawer.</p>
        </Drawer>
      </>
    );
  },
};

export const Bottom: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open Bottom</button>
        <Drawer open={open} onClose={() => setOpen(false)} placement="bottom" title="Bottom Drawer">
          <p style={{ color: "var(--color-slate-600)", lineHeight: 1.6 }}>Content for the bottom drawer.</p>
        </Drawer>
      </>
    );
  },
};

export const WithFooter: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return (
      <>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open with Footer</button>
        <Drawer
          open={open}
          onClose={() => setOpen(false)}
          title="Drawer with Footer"
          footer={
            <>
              <button onClick={() => setOpen(false)} style={{ padding: "8px 20px", border: "1px solid var(--color-slate-200)", borderRadius: 6, background: "white", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => setOpen(false)} style={{ padding: "8px 20px", border: "none", borderRadius: 6, background: "var(--color-blue-500)", color: "white", cursor: "pointer" }}>Save</button>
            </>
          }
        >
          <p style={{ color: "var(--color-slate-600)", lineHeight: 1.6 }}>Drawer with action buttons in the footer.</p>
        </Drawer>
      </>
    );
  },
};

export const Sizes: Story = {
  render: function Render() {
    const [openSm, setOpenSm] = React.useState(false);
    const [openMd, setOpenMd] = React.useState(false);
    const [openLg, setOpenLg] = React.useState(false);
    return (
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => setOpenSm(true)} style={btnStyle}>Open Small</button>
        <button onClick={() => setOpenMd(true)} style={btnStyle}>Open Medium</button>
        <button onClick={() => setOpenLg(true)} style={btnStyle}>Open Large</button>
        <Drawer open={openSm} onClose={() => setOpenSm(false)} size="sm" title="Small Drawer">
          <p style={{ color: "var(--color-slate-600)" }}>Small drawer content.</p>
        </Drawer>
        <Drawer open={openMd} onClose={() => setOpenMd(false)} size="md" title="Medium Drawer">
          <p style={{ color: "var(--color-slate-600)" }}>Medium drawer content.</p>
        </Drawer>
        <Drawer open={openLg} onClose={() => setOpenLg(false)} size="lg" title="Large Drawer">
          <p style={{ color: "var(--color-slate-600)" }}>Large drawer content.</p>
        </Drawer>
      </div>
    );
  },
};

export const Interactive: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return (
      <div>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open Drawer</button>
        <Drawer
          open={open}
          onClose={() => setOpen(false)}
          title="Interactive Drawer"
          footer={<button onClick={() => setOpen(false)} style={btnStyle}>Close</button>}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16, color: "var(--color-slate-600)", lineHeight: 1.6 }}>
            <p>This drawer demonstrates the interactive pattern with open/close state, header, body, and footer.</p>
            <p>Click the overlay, press Escape, or use the close button to dismiss.</p>
          </div>
        </Drawer>
      </div>
    );
  },
};

export const LongContent: Story = {
  render: function Render() {
    const [open, setOpen] = React.useState(false);
    return (
      <div>
        <button onClick={() => setOpen(true)} style={btnStyle}>Open Long Content</button>
        <Drawer open={open} onClose={() => setOpen(false)} title="Long Content">
          <div style={{ display: "flex", flexDirection: "column", gap: 16, color: "var(--color-slate-600)", lineHeight: 1.6 }}>
            {Array.from({ length: 20 }, (_, i) => (
              <p key={i}>Paragraph {i + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
            ))}
          </div>
        </Drawer>
      </div>
    );
  },
};
