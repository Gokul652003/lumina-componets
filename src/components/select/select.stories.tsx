import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "./select";

const meta = {
  title: "Components/Select",
  component: Select,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    variant: {
      control: "select",
      options: ["outlined", "filled", "flushed"],
    },
    placeholder: { control: "text" },
    label: { control: "text" },
    helperText: { control: "text" },
    error: { control: "text" },
    disabled: { control: "boolean" },
    clearable: { control: "boolean" },
  },
  args: {
    placeholder: "Select an option",
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

const fruitOptions = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "orange", label: "Orange" },
  { value: "grape", label: "Grape" },
];

export const Default: Story = {
  args: {
    options: fruitOptions,
  },
};

export const WithLabel: Story = {
  args: {
    label: "Favorite Fruit",
    options: fruitOptions,
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Country",
    options: [
      { value: "us", label: "United States" },
      { value: "ca", label: "Canada" },
      { value: "uk", label: "United Kingdom" },
    ],
    helperText: "Select your country of residence.",
  },
};

export const WithError: Story = {
  args: {
    label: "Category",
    options: fruitOptions,
    error: "Please select a category.",
  },
};

export const Disabled: Story = {
  args: {
    label: "Role",
    value: "user",
    options: [
      { value: "admin", label: "Admin" },
      { value: "user", label: "User" },
      { value: "guest", label: "Guest" },
    ],
    disabled: true,
  },
};

export const WithLeftIcon: Story = {
  args: {
    label: "Country",
    leftIcon: "🌍",
    options: [
      { value: "us", label: "United States" },
      { value: "ca", label: "Canada" },
      { value: "uk", label: "United Kingdom" },
    ],
  },
};

export const Clearable: Story = {
  args: {
    label: "Favorite Fruit",
    options: fruitOptions,
    clearable: true,
    defaultValue: "banana",
  },
};

export const WithPlaceholder: Story = {
  args: {
    label: "Favorite Fruit",
    placeholder: "Choose a fruit...",
    options: fruitOptions,
  },
};

export const GroupedOptions: Story = {
  args: {
    label: "Time Zone",
    placeholder: "Select timezone",
    options: [
      {
        label: "Americas",
        options: [
          { value: "est", label: "Eastern Time" },
          { value: "cst", label: "Central Time" },
          { value: "pst", label: "Pacific Time" },
        ],
      },
      {
        label: "Europe",
        options: [
          { value: "gmt", label: "GMT" },
          { value: "cet", label: "Central European" },
          { value: "eet", label: "Eastern European" },
        ],
      },
    ],
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 400 }}>
      <Select label="Outlined" variant="outlined" options={fruitOptions} placeholder="Outlined" />
      <Select label="Filled" variant="filled" options={fruitOptions} placeholder="Filled" />
      <Select label="Flushed" variant="flushed" options={fruitOptions} placeholder="Flushed" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 400 }}>
      <Select label="Small" size="sm" options={fruitOptions} placeholder="Small" />
      <Select label="Medium" size="md" options={fruitOptions} placeholder="Medium" />
      <Select label="Large" size="lg" options={fruitOptions} placeholder="Large" />
    </div>
  ),
};
