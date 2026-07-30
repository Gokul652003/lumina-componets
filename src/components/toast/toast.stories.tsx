import type { Meta, StoryObj } from "@storybook/react";
import { Toast } from "./toast";
import { ToastProvider } from "./toast-context";
import { useToast } from "./use-toast";

const meta: Meta<typeof Toast> = {
  title: "Components/Toast",
  component: Toast,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["info", "success", "warning", "danger"],
    },
    title: { control: "text" },
    description: { control: "text" },
    dismissible: { control: "boolean" },
    color: { control: "color" },
  },
  args: {
    title: "Toast Title",
    description: "This is a toast notification message.",
  },
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const Info: Story = {
  args: { variant: "info" },
};

export const Success: Story = {
  args: { variant: "success" },
};

export const Warning: Story = {
  args: { variant: "warning" },
};

export const Danger: Story = {
  args: { variant: "danger" },
};

export const TitleOnly: Story = {
  args: { variant: "info", description: undefined },
};

export const DescriptionOnly: Story = {
  args: { variant: "success", title: undefined, description: "Operation completed successfully." },
};

export const Dismissible: Story = {
  args: { variant: "warning", dismissible: true, title: "Unsaved changes", description: "You have unsaved changes that will be lost." },
};

export const WithDismissHandler: Story = {
  args: {
    variant: "info",
    dismissible: true,
    title: "Notification",
    description: "Click the X to dismiss.",
  },
  parameters: {
    docs: {
      description: {
        story: "Provide `onDismiss` callback to handle dismiss action.",
      },
    },
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 380 }}>
      <Toast variant="info" title="Info" description="This is an informational message." />
      <Toast variant="success" title="Success" description="Operation completed successfully." />
      <Toast variant="warning" title="Warning" description="Please review before proceeding." />
      <Toast variant="danger" title="Error" description="Something went wrong. Please try again." />
    </div>
  ),
};

export const WithCustomIcon: Story = {
  args: {
    variant: "info",
    title: "Custom Icon",
    description: "This toast uses a custom icon.",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" width={18} height={18}>
        <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
      </svg>
    ),
  },
};

export const CustomColor: Story = {
  args: {
    variant: "info",
    color: "#7c3aed",
    title: "Custom Color",
    description: "This toast uses a custom accent color.",
  },
};

export const CustomColorsRow: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 380 }}>
      <Toast variant="info" color="#7c3aed" title="Purple" description="Custom purple accent." />
      <Toast variant="success" color="#0EA5E9" title="Sky" description="Custom sky accent." />
      <Toast variant="warning" color="#F43F5E" title="Rose" description="Custom rose accent." />
      <Toast variant="danger" color="#10B981" title="Emerald" description="Custom emerald accent." />
    </div>
  ),
};

/* Interactive demo using ToastProvider */
const ToastDemo = () => {
  const { addToast } = useToast();
  return (
    <div style={{ display: "flex", gap: 8 }}>
      <button onClick={() => addToast({ variant: "info", title: "Info", description: "This is informational.", duration: 3000 })}>
        Info
      </button>
      <button onClick={() => addToast({ variant: "success", title: "Success", description: "Saved!", duration: 3000 })}>
        Success
      </button>
      <button onClick={() => addToast({ variant: "warning", title: "Warning", description: "Check your input.", duration: 3000 })}>
        Warning
      </button>
      <button onClick={() => addToast({ variant: "danger", title: "Error", description: "Failed to save.", duration: 3000 })}>
        Danger
      </button>
    </div>
  );
};

export const Interactive: Story = {
  render: () => (
    <ToastProvider position="top-right">
      <ToastDemo />
    </ToastProvider>
  ),
  parameters: {
    docs: {
      description: {
        story: "Wrap your app with `ToastProvider` and use `useToast` hook to show toasts.",
      },
    },
  },
};
