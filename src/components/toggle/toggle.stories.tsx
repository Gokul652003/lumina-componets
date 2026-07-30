import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Toggle } from "./toggle";

const meta: Meta<typeof Toggle> = {
  title: "Components/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    label: { control: "text" },
    error: { control: "boolean" },
    disabled: { control: "boolean" },
    labelPosition: { control: "select", options: ["left", "right"] },
    checked: { control: "boolean" },
    color: { control: "color" },
  },
};

export default meta;
type Story = StoryObj<typeof Toggle>;

export const Basic: Story = {
  args: {
    label: "Airplane Mode",
  },
};

export const Controlled: Story = {
  render: (args) => {
    const [checked, setChecked] = useState(false);
    return <Toggle {...args} checked={checked} onChange={(e) => setChecked(e.target.checked)} />;
  },
  args: {
    label: "Wi-Fi",
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Toggle label="Small" size="sm" />
      <Toggle label="Medium" size="md" defaultChecked />
      <Toggle label="Large" size="lg" />
    </div>
  ),
};

export const LabelLeft: Story = {
  args: {
    label: "Notifications",
    labelPosition: "left",
    defaultChecked: true,
  },
};

export const WithColor: Story = {
  args: {
    label: "Dark Mode",
    color: "#22C55E",
    defaultChecked: true,
  },
};

export const Error: Story = {
  args: {
    label: "Accept terms",
    error: true,
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled toggle",
    disabled: true,
    defaultChecked: true,
  },
};

export const DisabledUnchecked: Story = {
  args: {
    label: "Disabled unchecked",
    disabled: true,
  },
};
