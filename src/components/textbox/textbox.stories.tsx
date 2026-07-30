import type { Meta, StoryObj } from "@storybook/react";
import { TextBox } from "./textbox";

const meta = {
  title: "Components/TextBox",
  component: TextBox,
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
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "tel", "url"],
    },
    placeholder: { control: "text" },
    label: { control: "text" },
    helperText: { control: "text" },
    error: { control: "text" },
    disabled: { control: "boolean" },
    clearable: { control: "boolean" },
  },
  args: {
    placeholder: "Enter text...",
  },
} satisfies Meta<typeof TextBox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Enter your name",
  },
};

export const WithLabel: Story = {
  args: {
    label: "Full Name",
    placeholder: "Enter your full name",
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Email",
    placeholder: "you@example.com",
    helperText: "We'll never share your email.",
  },
};

export const WithError: Story = {
  args: {
    label: "Email",
    placeholder: "you@example.com",
    value: "invalid",
    error: "Please enter a valid email address.",
  },
};

export const Disabled: Story = {
  args: {
    label: "Username",
    value: "johndoe",
    disabled: true,
  },
};

export const WithLeftIcon: Story = {
  args: {
    label: "Search",
    placeholder: "Search...",
    leftIcon: "🔍",
  },
};

export const WithRightIcon: Story = {
  args: {
    label: "Phone",
    placeholder: "+1 (555) 000-0000",
    rightIcon: "📞",
  },
};

export const ClickableLeftIcon: Story = {
  args: {
    label: "Search",
    placeholder: "Search...",
    leftIcon: "🔍",
    onLeftIconClick: () => alert("Search clicked"),
  },
};

export const ClickableRightIcon: Story = {
  args: {
    label: "Date",
    placeholder: "Pick a date",
    rightIcon: "📅",
    onRightIconClick: () => alert("Calendar clicked"),
  },
};

export const Clearable: Story = {
  args: {
    label: "Search",
    placeholder: "Type to search...",
    defaultValue: "something",
    clearable: true,
  },
};



export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 400 }}>
      <TextBox label="Outlined" variant="outlined" placeholder="Outlined variant" />
      <TextBox label="Filled" variant="filled" placeholder="Filled variant" />
      <TextBox label="Flushed" variant="flushed" placeholder="Flushed variant" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 400 }}>
      <TextBox label="Small" size="sm" placeholder="Small input" />
      <TextBox label="Medium" size="md" placeholder="Medium input" />
      <TextBox label="Large" size="lg" placeholder="Large input" />
    </div>
  ),
};

export const AllFeatures: Story = {
  render: () => (
    <div style={{ maxWidth: 400 }}>
      <TextBox
        label="Full Name"
        placeholder="Enter your full name"
        helperText="Use your real name."
        clearable
        leftIcon="👤"
        defaultValue="John Doe"
      />
    </div>
  ),
};

export const FormExample: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 400 }}>
      <TextBox label="Name" placeholder="Your name" leftIcon="👤" />
      <TextBox label="Email" type="email" placeholder="you@example.com" leftIcon="📧" />
      <TextBox label="Password" type="password" placeholder="Enter password" />
    </div>
  ),
};
