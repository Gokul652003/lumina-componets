import type { Meta, StoryObj } from "@storybook/react";
import { Spinner } from "./spinner";

const meta = {
  title: "Components/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["border", "grow", "dots"],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
    },
    speed: {
      control: "select",
      options: ["slow", "normal", "fast"],
    },
    color: { control: "color" },
    label: { control: "text" },
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Border: Story = {
  args: { variant: "border" },
};

export const Grow: Story = {
  args: { variant: "grow" },
};

export const Dots: Story = {
  args: { variant: "dots" },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Spinner size="xs" />
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="xl" />
    </div>
  ),
};

export const Speeds: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <Spinner speed="slow" />
      <Spinner speed="normal" />
      <Spinner speed="fast" />
    </div>
  ),
};

export const CustomColor: Story = {
  args: {
    variant: "border",
    color: "#7c3aed",
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 24, alignItems: "center" }}>
      <Spinner variant="border" />
      <Spinner variant="grow" />
      <Spinner variant="dots" />
    </div>
  ),
};

export const WithText: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <Spinner size="sm" />
      <span>Loading...</span>
    </div>
  ),
};

export const AllSizesAllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
          <Spinner key={s} variant="border" size={s} />
        ))}
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
          <Spinner key={s} variant="grow" size={s} />
        ))}
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        {(["xs", "sm", "md", "lg", "xl"] as const).map((s) => (
          <Spinner key={s} variant="dots" size={s} />
        ))}
      </div>
    </div>
  ),
};
