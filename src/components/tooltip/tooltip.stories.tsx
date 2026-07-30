import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip } from "./tooltip";

const meta: Meta<typeof Tooltip> = {
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  argTypes: {
    placement: { control: "select", options: ["top", "bottom", "left", "right"] },
    delay: { control: "number" },
    content: { control: "text" },
    color: { control: "color" },
  },
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Top: Story = {
  args: {
    content: "This is a tooltip",
    children: <span style={{ borderBottom: "1px dashed var(--color-slate-400)", cursor: "help" }}>Hover me</span>,
  },
};

export const Bottom: Story = {
  args: {
    content: "Tooltip on bottom",
    placement: "bottom",
    children: <span style={{ borderBottom: "1px dashed var(--color-slate-400)", cursor: "help" }}>Hover me</span>,
  },
};

export const Left: Story = {
  args: {
    content: "Tooltip on left",
    placement: "left",
    children: <span style={{ borderBottom: "1px dashed var(--color-slate-400)", cursor: "help" }}>Hover me</span>,
  },
};

export const Right: Story = {
  args: {
    content: "Tooltip on right",
    placement: "right",
    children: <span style={{ borderBottom: "1px dashed var(--color-slate-400)", cursor: "help" }}>Hover me</span>,
  },
};

export const WithDelay: Story = {
  args: {
    content: "Appears after 1 second",
    delay: 1000,
    children: <span style={{ borderBottom: "1px dashed var(--color-slate-400)", cursor: "help" }}>Slow tooltip</span>,
  },
};

export const WithColor: Story = {
  args: {
    content: "Custom green tooltip",
    color: "#22C55E",
    children: <span style={{ borderBottom: "1px dashed var(--color-slate-400)", cursor: "help" }}>Hover me</span>,
  },
};

export const WithButton: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, padding: 60 }}>
      <Tooltip content="Save changes" placement="top">
        <button style={{ padding: "8px 16px", border: "1px solid var(--color-slate-200)", borderRadius: 6, background: "var(--color-white)", cursor: "pointer" }}>Save</button>
      </Tooltip>
      <Tooltip content="Delete permanently" placement="bottom">
        <button style={{ padding: "8px 16px", border: "1px solid var(--color-slate-200)", borderRadius: 6, background: "var(--color-white)", cursor: "pointer" }}>Delete</button>
      </Tooltip>
      <Tooltip content="Edit item" placement="right">
        <button style={{ padding: "8px 16px", border: "1px solid var(--color-slate-200)", borderRadius: 6, background: "var(--color-white)", cursor: "pointer" }}>Edit</button>
      </Tooltip>
    </div>
  ),
};

export const Placements: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 32, justifyContent: "center", padding: 80 }}>
      <Tooltip content="Top tooltip" placement="top">
        <button style={{ padding: "8px 16px", border: "1px solid var(--color-slate-200)", borderRadius: 6, background: "var(--color-white)", cursor: "pointer" }}>Top</button>
      </Tooltip>
      <Tooltip content="Bottom tooltip" placement="bottom">
        <button style={{ padding: "8px 16px", border: "1px solid var(--color-slate-200)", borderRadius: 6, background: "var(--color-white)", cursor: "pointer" }}>Bottom</button>
      </Tooltip>
      <Tooltip content="Left tooltip" placement="left">
        <button style={{ padding: "8px 16px", border: "1px solid var(--color-slate-200)", borderRadius: 6, background: "var(--color-white)", cursor: "pointer" }}>Left</button>
      </Tooltip>
      <Tooltip content="Right tooltip" placement="right">
        <button style={{ padding: "8px 16px", border: "1px solid var(--color-slate-200)", borderRadius: 6, background: "var(--color-white)", cursor: "pointer" }}>Right</button>
      </Tooltip>
    </div>
  ),
};
