import { useState, useEffect } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ProgressBar } from "./progressbar";

const meta: Meta<typeof ProgressBar> = {
  title: "Components/ProgressBar",
  component: ProgressBar,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    value: { control: { type: "range", min: 0, max: 100, step: 1 } },
    color: { control: "color" },
    striped: { control: "boolean" },
    animated: { control: "boolean" },
    showValue: { control: "boolean" },
    label: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof ProgressBar>;

export const Basic: Story = {
  args: {
    value: 60,
  },
};

export const WithLabel: Story = {
  args: {
    label: "Upload progress",
    value: 66,
    showValue: true,
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <ProgressBar label="Small" size="sm" value={45} showValue />
      <ProgressBar label="Medium" size="md" value={65} showValue />
      <ProgressBar label="Large" size="lg" value={85} showValue />
    </div>
  ),
};

export const WithColor: Story = {
  args: {
    label: "Success",
    value: 80,
    color: "#22C55E",
    showValue: true,
  },
};

export const Striped: Story = {
  args: {
    label: "Striped",
    value: 70,
    striped: true,
    showValue: true,
  },
};

export const AnimatedStriped: Story = {
  args: {
    label: "Animated striped",
    value: 55,
    striped: true,
    animated: true,
    showValue: true,
  },
};

export const Indeterminate: Story = {
  args: {
    label: "Loading...",
  },
};

export const AnimatedLoading: Story = {
  render: () => {
    const [value, setValue] = useState(0);
    useEffect(() => {
      const t = setInterval(() => {
        setValue((v) => (v >= 100 ? 0 : v + 5));
      }, 300);
      return () => clearInterval(t);
    }, []);
    return <ProgressBar label="Processing" value={value} showValue striped animated />;
  },
};
