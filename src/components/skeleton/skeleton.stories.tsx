import type { Meta, StoryObj } from "@storybook/react";
import { Skeleton } from "./skeleton";

const meta: Meta<typeof Skeleton> = {
  title: "Components/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "select", options: ["text", "circular", "rectangular"] },
    width: { control: "text" },
    height: { control: "text" },
    count: { control: "number" },
    gap: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Text: Story = {
  args: {
    variant: "text",
    width: 200,
    height: 16,
  },
};

export const Circular: Story = {
  args: {
    variant: "circular",
    width: 48,
    height: 48,
  },
};

export const Rectangular: Story = {
  args: {
    variant: "rectangular",
    width: 300,
    height: 200,
  },
};

export const TextLines: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, width: 400 }}>
      <Skeleton variant="text" width="60%" height={20} />
      <Skeleton variant="text" width="100%" height={16} />
      <Skeleton variant="text" width="100%" height={16} />
      <Skeleton variant="text" width="80%" height={16} />
    </div>
  ),
};

export const Card: Story = {
  render: () => (
    <div style={{ border: "1px solid var(--color-slate-200)", borderRadius: 8, padding: 16, width: 300 }}>
      <Skeleton variant="rectangular" width="100%" height={180} />
      <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
        <Skeleton variant="text" width="75%" height={20} />
        <Skeleton variant="text" width="100%" height={14} />
        <Skeleton variant="text" width="60%" height={14} />
      </div>
    </div>
  ),
};

export const AvatarWithText: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <Skeleton variant="circular" width={40} height={40} />
      <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
        <Skeleton variant="text" width="40%" height={16} />
        <Skeleton variant="text" width="70%" height={14} />
      </div>
    </div>
  ),
};

export const WithCount: Story = {
  args: {
    variant: "text",
    width: "100%",
    height: 14,
    count: 4,
    gap: 8,
  },
};
