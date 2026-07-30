import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Carousel } from "./carousel";

const slide = (bg: string, text: string, label: string) => (
  <div key={label} style={{ background: bg, color: text, width: "100%", height: "100%", fontSize: 24, fontWeight: 600 }}>
    {label}
  </div>
);

const meta = {
  title: "Components/Carousel",
  component: Carousel,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    autoPlay: { control: "boolean" },
    interval: { control: "number" },
    infinite: { control: "boolean" },
    pauseOnHover: { control: "boolean" },
    showArrows: { control: "boolean" },
    showIndicators: { control: "boolean" },
    color: { control: "color" },
    defaultPage: { control: "number" },
    height: { control: "number" },
  },
  args: {
    height: 250,
    children: [
      slide("#3B82F6", "white", "Slide 1"),
      slide("#22C55E", "white", "Slide 2"),
      slide("#EAB308", "white", "Slide 3"),
      slide("#EF4444", "white", "Slide 4"),
    ],
  },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SingleSlide: Story = {
  args: {
    height: 200,
    children: [slide("#7c3aed", "white", "Only Slide")],
  },
};

export const AutoPlay: Story = {
  args: {
    height: 200,
    autoPlay: true,
    interval: 2000,
  },
};

export const AutoPlayPauseOnHover: Story = {
  args: {
    height: 200,
    autoPlay: true,
    interval: 2000,
    pauseOnHover: true,
  },
};

export const Infinite: Story = {
  args: {
    height: 200,
    infinite: true,
  },
};

export const WithoutArrows: Story = {
  args: {
    height: 200,
    showArrows: false,
  },
};

export const WithoutIndicators: Story = {
  args: {
    height: 200,
    showIndicators: false,
  },
};

export const CustomColor: Story = {
  args: {
    height: 200,
    color: "#7c3aed",
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <Carousel size="sm" height={150} showIndicators={false}>
        {[slide("#3B82F6", "white", "Small"), slide("#22C55E", "white", "Small")]}
      </Carousel>
      <Carousel size="md" height={200} showIndicators={false}>
        {[slide("#3B82F6", "white", "Medium"), slide("#22C55E", "white", "Medium")]}
      </Carousel>
      <Carousel size="lg" height={250} showIndicators={false}>
        {[slide("#3B82F6", "white", "Large"), slide("#22C55E", "white", "Large")]}
      </Carousel>
    </div>
  ),
};

const imgSlide = (url: string, label: string) => (
  <div key={label} style={{ background: `${url} center/cover no-repeat`, width: "100%", height: "100%", display: "flex", alignItems: "flex-end", padding: 24, color: "white", fontSize: 20, fontWeight: 600, textShadow: "0 2px 4px rgba(0,0,0,0.4)" }}>
    {label}
  </div>
);

export const ImageSlides: Story = {
  args: {
    height: 300,
    children: [
      imgSlide("url(https://picsum.photos/seed/1/800/400)", "Mountain View"),
      imgSlide("url(https://picsum.photos/seed/2/800/400)", "Ocean Sunset"),
      imgSlide("url(https://picsum.photos/seed/3/800/400)", "Forest Trail"),
    ],
  },
};

export const Controlled: Story = {
  render: function Render() {
    const [page, setPage] = React.useState(0);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <Carousel page={page} onChange={setPage} height={200}>
          {[
            slide("#3B82F6", "white", `Page ${page + 1}`),
            slide("#22C55E", "white", `Page ${page + 1}`),
            slide("#EAB308", "white", `Page ${page + 1}`),
          ]}
        </Carousel>
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          {[0, 1, 2].map((i) => (
            <button key={i} onClick={() => setPage(i)} style={{ padding: "4px 12px", cursor: "pointer" }}>
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    );
  },
};
