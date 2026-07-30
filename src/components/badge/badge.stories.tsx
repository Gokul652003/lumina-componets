import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "./badge";

const meta = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "success", "warning", "danger", "info"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    shape: {
      control: "select",
      options: ["rounded", "square"],
    },
    outline: { control: "boolean" },
    dot: { control: "boolean" },
    removable: { control: "boolean" },
    color: { control: "color" },
    max: { control: "number" },
  },
  args: {
    children: "Badge",
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary", children: "Primary" },
};

export const Secondary: Story = {
  args: { variant: "secondary", children: "Secondary" },
};

export const Success: Story = {
  args: { variant: "success", children: "Success" },
};

export const Warning: Story = {
  args: { variant: "warning", children: "Warning" },
};

export const Danger: Story = {
  args: { variant: "danger", children: "Danger" },
};

export const Info: Story = {
  args: { variant: "info", children: "Info" },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <Badge size="sm">Small</Badge>
      <Badge size="md">Medium</Badge>
      <Badge size="lg">Large</Badge>
    </div>
  ),
};

export const Outline: Story = {
  args: {
    variant: "primary",
    outline: true,
    children: "Outline",
  },
};

export const Square: Story = {
  args: {
    variant: "secondary",
    shape: "square",
    children: "Square",
  },
};

export const Dot: Story = {
  args: { dot: true },
};

export const DotSizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <Badge dot size="sm" variant="danger" />
      <Badge dot size="md" variant="danger" />
      <Badge dot size="lg" variant="danger" />
    </div>
  ),
};

export const Removable: Story = {
  args: {
    variant: "primary",
    removable: true,
    children: "Filter",
  },
};

export const WithMax: Story = {
  args: {
    variant: "danger",
    children: 150,
    max: 99,
  },
};

export const CustomColor: Story = {
  args: {
    variant: "primary",
    color: "#7c3aed",
    children: "Custom",
  },
};

export const VariantsRow: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="danger">Danger</Badge>
      <Badge variant="info">Info</Badge>
    </div>
  ),
};
