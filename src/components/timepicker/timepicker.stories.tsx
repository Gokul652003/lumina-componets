import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { TimePicker } from "./timepicker";

const meta: Meta<typeof TimePicker> = {
  title: "Components/TimePicker",
  component: TimePicker,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    format: { control: "select", options: ["12h", "24h"] },
    showSeconds: { control: "boolean" },
    minuteStep: { control: { type: "number", min: 1, max: 30, step: 1 } },
    label: { control: "text" },
    placeholder: { control: "text" },
    error: { control: "text" },
    helperText: { control: "text" },
    disabled: { control: "boolean" },
    showNow: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof TimePicker>;

export const Basic: Story = {
  args: {
    label: "Time",
    placeholder: "Select time",
  },
};

export const WithValue12h: Story = {
  render: (args) => {
    const [time, setTime] = useState("14:30");
    return <TimePicker {...args} value={time} onChange={setTime} />;
  },
  args: {
    label: "Meeting time",
    format: "12h",
  },
};

export const WithValue24h: Story = {
  render: (args) => {
    const [time, setTime] = useState("14:30");
    return <TimePicker {...args} value={time} onChange={setTime} />;
  },
  args: {
    label: "Meeting time",
    format: "24h",
  },
};

export const WithSeconds: Story = {
  render: (args) => {
    const [time, setTime] = useState("09:15:45");
    return <TimePicker {...args} value={time} onChange={setTime} />;
  },
  args: {
    label: "Precise time",
    format: "12h",
    showSeconds: true,
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <TimePicker label="Small" size="sm" />
      <TimePicker label="Medium" size="md" />
      <TimePicker label="Large" size="lg" />
    </div>
  ),
};

export const MinuteStepFive: Story = {
  render: (args) => {
    const [time, setTime] = useState("10:00");
    return <TimePicker {...args} value={time} onChange={setTime} />;
  },
  args: {
    label: "15-minute intervals",
    minuteStep: 15,
    format: "12h",
  },
};

export const Format12h: Story = {
  render: (args) => {
    const [time, setTime] = useState<string>();
    return <TimePicker {...args} value={time} onChange={setTime} />;
  },
  args: {
    label: "12-hour format",
    format: "12h",
  },
};

export const Format24h: Story = {
  render: (args) => {
    const [time, setTime] = useState("16:00");
    return <TimePicker {...args} value={time} onChange={setTime} />;
  },
  args: {
    label: "24-hour format",
    format: "24h",
  },
};

export const Error: Story = {
  args: {
    label: "Departure time",
    error: "Please select a valid time",
  },
};

export const Disabled: Story = {
  args: {
    label: "Fixed time",
    value: "12:00",
    disabled: true,
  },
};

export const WithNow: Story = {
  render: (args) => {
    const [time, setTime] = useState("08:30");
    return <TimePicker {...args} value={time} onChange={setTime} />;
  },
  args: {
    label: "With Now button",
    showNow: true,
    format: "12h",
  },
};
