import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "ghost", "danger"],
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
    },
    color: { control: "color" },
    rounded: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  args: {
    children: "Button",
    onClick: () => alert("clicked"),
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary" },
};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const Outline: Story = {
  args: { variant: "outline" },
};

export const Ghost: Story = {
  args: { variant: "ghost" },
};

export const Danger: Story = {
  args: { variant: "danger" },
};

export const Small: Story = {
  args: { variant: "primary", size: "small" },
};

export const Large: Story = {
  args: { variant: "primary", size: "large" },
};

export const Rounded: Story = {
  args: { variant: "primary", rounded: true },
};

export const CustomColor: Story = {
  args: { variant: "primary", color: "#7c3aed" },
};

export const Disabled: Story = {
  args: { variant: "primary", disabled: true },
};
