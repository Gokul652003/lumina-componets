import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "./avatar";

const meta = {
  title: "Components/Avatar",
  component: Avatar,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
    },
    shape: {
      control: "select",
      options: ["circle", "rounded", "square"],
    },
    status: {
      control: "select",
      options: [undefined, "online", "offline", "away", "busy"],
    },
    color: { control: "color" },
    fallback: { control: "text" },
    alt: { control: "text" },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Image: Story = {
  args: {
    src: "https://i.pravatar.cc/150?u=1",
    alt: "User avatar",
  },
};

export const Initials: Story = {
  args: {
    fallback: "JD",
  },
};

export const Icon: Story = {
  args: {
    icon: "👤",
  },
};

export const WithStatus: Story = {
  args: {
    src: "https://i.pravatar.cc/150?u=2",
    alt: "Online user",
    status: "online",
  },
};

export const StatusVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <Avatar src="https://i.pravatar.cc/150?u=3" alt="Online" status="online" />
      <Avatar src="https://i.pravatar.cc/150?u=4" alt="Offline" status="offline" />
      <Avatar src="https://i.pravatar.cc/150?u=5" alt="Away" status="away" />
      <Avatar src="https://i.pravatar.cc/150?u=6" alt="Busy" status="busy" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Avatar size="xs" fallback="XS" />
      <Avatar size="sm" fallback="SM" />
      <Avatar size="md" fallback="MD" />
      <Avatar size="lg" fallback="LG" />
      <Avatar size="xl" fallback="XL" />
    </div>
  ),
};

export const Shapes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <Avatar src="https://i.pravatar.cc/150?u=7" alt="Circle" shape="circle" />
      <Avatar src="https://i.pravatar.cc/150?u=8" alt="Rounded" shape="rounded" />
      <Avatar src="https://i.pravatar.cc/150?u=9" alt="Square" shape="square" />
    </div>
  ),
};

export const CustomColor: Story = {
  args: {
    fallback: "AB",
    color: "#7c3aed",
  },
};

export const WithImageAndStatus: Story = {
  args: {
    src: "https://i.pravatar.cc/150?u=10",
    alt: "User",
    status: "busy",
    size: "lg",
  },
};

export const ImageErrorFallback: Story = {
  args: {
    src: "https://invalid.url/image.jpg",
    fallback: "JD",
  },
};

export const Empty: Story = {
  args: {},
};
