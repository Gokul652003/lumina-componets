import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { MultiSelect } from "./multiselect";

const meta: Meta<typeof MultiSelect> = {
  title: "Components/MultiSelect",
  component: MultiSelect,
  tags: ["autodocs"],
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    variant: { control: "select", options: ["outlined", "filled", "flushed"] },
    error: { control: "text" },
    helperText: { control: "text" },
    placeholder: { control: "text" },
    label: { control: "text" },
    clearable: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof MultiSelect>;

const defaultOptions = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "angular", label: "Angular" },
  { value: "svelte", label: "Svelte" },
  { value: "solid", label: "Solid" },
  { value: "qwik", label: "Qwik" },
];

export const Basic: Story = {
  args: {
    label: "Frameworks",
    placeholder: "Select frameworks...",
    options: defaultOptions,
  },
};

export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = useState(["react", "vue"]);
    return <MultiSelect {...args} value={value} onChange={setValue} />;
  },
  args: {
    label: "Frameworks",
    placeholder: "Select frameworks...",
    options: defaultOptions,
  },
};

export const Clearable: Story = {
  render: (args) => {
    const [value, setValue] = useState(["react"]);
    return <MultiSelect {...args} value={value} onChange={setValue} clearable />;
  },
  args: {
    label: "Frameworks",
    placeholder: "Select frameworks...",
    options: defaultOptions,
  },
};

export const WithGroups: Story = {
  args: {
    label: "Technologies",
    placeholder: "Select...",
    options: [
      {
        label: "Frontend",
        options: [
          { value: "react", label: "React" },
          { value: "vue", label: "Vue" },
          { value: "angular", label: "Angular" },
        ],
      },
      {
        label: "Backend",
        options: [
          { value: "node", label: "Node.js" },
          { value: "python", label: "Python" },
          { value: "go", label: "Go" },
        ],
      },
    ],
  },
};

export const WithDisabledOptions: Story = {
  args: {
    label: "Frameworks",
    placeholder: "Select...",
    options: [
      { value: "react", label: "React" },
      { value: "vue", label: "Vue", disabled: true },
      { value: "angular", label: "Angular" },
      { value: "svelte", label: "Svelte", disabled: true },
    ],
  },
};

export const Error: Story = {
  args: {
    label: "Frameworks",
    placeholder: "Select...",
    options: defaultOptions,
    error: "This field is required",
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <MultiSelect label="Small" size="sm" placeholder="Select..." options={defaultOptions} />
      <MultiSelect label="Medium" size="md" placeholder="Select..." options={defaultOptions} />
      <MultiSelect label="Large" size="lg" placeholder="Select..." options={defaultOptions} />
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <MultiSelect label="Outlined" variant="outlined" placeholder="Select..." options={defaultOptions} />
      <MultiSelect label="Filled" variant="filled" placeholder="Select..." options={defaultOptions} />
      <MultiSelect label="Flushed" variant="flushed" placeholder="Select..." options={defaultOptions} />
    </div>
  ),
};

export const WithLeftIcon: Story = {
  render: (args) => {
    const [value, setValue] = useState<string[]>([]);
    return <MultiSelect {...args} value={value} onChange={setValue} />;
  },
  args: {
    label: "Frameworks",
    placeholder: "Select...",
    options: defaultOptions,
    leftIcon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  },
};

export const Disabled: Story = {
  render: (args) => {
    const [value] = useState(["react"]);
    return <MultiSelect {...args} value={value} disabled />;
  },
  args: {
    label: "Frameworks",
    placeholder: "Select...",
    options: defaultOptions,
  },
};
