import type { Meta, StoryObj } from "@storybook/react";
import { Radio, RadioGroup } from "./radio";

const meta = {
  title: "Components/Radio",
  component: Radio,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    color: { control: "color" },
    disabled: { control: "boolean" },
    error: { control: "boolean" },
    label: { control: "text" },
  },
  args: {
    value: "option1",
    label: "Option 1",
  },
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: "option1",
    label: "Option 1",
  },
};

export const Checked: Story = {
  args: {
    value: "option1",
    label: "Option 1",
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    value: "option1",
    label: "Option 1",
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    value: "option1",
    label: "Option 1",
    disabled: true,
    defaultChecked: true,
  },
};

export const WithError: Story = {
  args: {
    value: "option1",
    label: "Option 1",
    error: true,
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Radio value="sm" label="Small" size="sm" defaultChecked />
      <Radio value="md" label="Medium" size="md" defaultChecked />
      <Radio value="lg" label="Large" size="lg" defaultChecked />
    </div>
  ),
};

export const CustomColor: Story = {
  args: {
    value: "custom",
    label: "Purple radio",
    color: "#7c3aed",
    defaultChecked: true,
  },
};

export const RadioGroupVertical: Story = {
  render: () => (
    <RadioGroup
      name="vertical-group"
      label="Select a fruit"
      defaultValue="apple"
    >
      <Radio value="apple" label="Apple" />
      <Radio value="banana" label="Banana" />
      <Radio value="orange" label="Orange" />
    </RadioGroup>
  ),
};

export const RadioGroupHorizontal: Story = {
  render: () => (
    <RadioGroup
      name="horizontal-group"
      label="Select a size"
      direction="horizontal"
      defaultValue="md"
    >
      <Radio value="sm" label="Small" />
      <Radio value="md" label="Medium" />
      <Radio value="lg" label="Large" />
    </RadioGroup>
  ),
};

export const RadioGroupDisabled: Story = {
  render: () => (
    <RadioGroup
      name="disabled-group"
      label="Disabled group"
      disabled
      defaultValue="option1"
    >
      <Radio value="option1" label="Option 1" />
      <Radio value="option2" label="Option 2" />
      <Radio value="option3" label="Option 3" />
    </RadioGroup>
  ),
};

export const RadioGroupWithError: Story = {
  render: () => (
    <RadioGroup
      name="error-group"
      label="Select a option"
      error
    >
      <Radio value="option1" label="Option 1" />
      <Radio value="option2" label="Option 2" />
    </RadioGroup>
  ),
};

export const RadioGroupCustomColor: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <span style={{ fontWeight: 600, fontSize: 16 }}>Favorite color</span>
      <Radio value="red" label="Red" color="#EF4444" />
      <Radio value="green" label="Green" color="#22C55E" />
      <Radio value="purple" label="Purple" color="#7c3aed" />
    </div>
  ),
};
