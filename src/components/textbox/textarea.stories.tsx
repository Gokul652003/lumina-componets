import type { Meta, StoryObj } from "@storybook/react";
import { TextArea } from "./textarea";

const meta = {
  title: "Components/TextArea",
  component: TextArea,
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
    showCharCount: { control: "boolean" },
  },
  args: {
    placeholder: "Enter text...",
    rows: 4,
  },
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Write something...",
  },
};

export const WithLabel: Story = {
  args: {
    label: "Bio",
    placeholder: "Tell us about yourself...",
  },
};

export const WithHelperText: Story = {
  args: {
    label: "Description",
    placeholder: "Enter description",
    helperText: "Brief description of the item.",
  },
};

export const WithError: Story = {
  args: {
    label: "Message",
    placeholder: "Enter message",
    value: "Short",
    error: "Message must be at least 10 characters.",
  },
};

export const Disabled: Story = {
  args: {
    label: "Notes",
    value: "This is a disabled textarea.",
    disabled: true,
  },
};

export const WithCharCount: Story = {
  args: {
    label: "Message",
    placeholder: "Write your message...",
    maxLength: 200,
    showCharCount: true,
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 400 }}>
      <TextArea label="Outlined" variant="outlined" placeholder="Outlined variant" />
      <TextArea label="Filled" variant="filled" placeholder="Filled variant" />
      <TextArea label="Flushed" variant="flushed" placeholder="Flushed variant" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 400 }}>
      <TextArea label="Small" size="sm" placeholder="Small textarea" />
      <TextArea label="Medium" size="md" placeholder="Medium textarea" />
      <TextArea label="Large" size="lg" placeholder="Large textarea" />
    </div>
  ),
};
