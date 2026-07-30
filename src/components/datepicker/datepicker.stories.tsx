import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { DatePicker } from "./datepicker";

const meta: Meta<typeof DatePicker> = {
  title: "Components/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    label: { control: "text" },
    placeholder: { control: "text" },
    error: { control: "text" },
    helperText: { control: "text" },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Basic: Story = {
  args: {
    label: "Date",
    placeholder: "Pick a date",
  },
};

export const WithValue: Story = {
  render: (args) => {
    const [date, setDate] = useState(new Date());
    return <DatePicker {...args} value={date} onChange={(d) => d && setDate(d)} />;
  },
  args: {
    label: "Selected date",
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <DatePicker label="Small" size="sm" />
      <DatePicker label="Medium" size="md" />
      <DatePicker label="Large" size="lg" />
    </div>
  ),
};

export const WithMinMax: Story = {
  args: {
    label: "Restricted range",
    min: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
    max: new Date(new Date().getFullYear(), new Date().getMonth(), 28),
  },
};

export const Error: Story = {
  args: {
    label: "Date of birth",
    error: "Please select a valid date",
  },
};

export const Disabled: Story = {
  args: {
    label: "Disabled",
    value: new Date(),
    disabled: true,
  },
};
