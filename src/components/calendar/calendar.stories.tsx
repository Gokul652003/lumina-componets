import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Calendar } from "./calendar";
import type { CalendarEvent } from "./calendar";

const sampleEvents: CalendarEvent[] = [
  { id: "1", title: "Design review", date: new Date(new Date().getFullYear(), new Date().getMonth(), 10, 10, 0), color: "#3B82F6", description: "Q1 design review with the team" },
  { id: "2", title: "Team standup", date: new Date(new Date().getFullYear(), new Date().getMonth(), 10, 9, 0), color: "#22C55E" },
  { id: "3", title: "Lunch with Sarah", date: new Date(new Date().getFullYear(), new Date().getMonth(), 12, 12, 30), color: "#EAB308", description: "Italian place downtown" },
  { id: "4", title: "Gym", date: new Date(new Date().getFullYear(), new Date().getMonth(), 15, 7, 0), color: "#A855F7", allDay: true },
  { id: "5", title: "Project deadline", date: new Date(new Date().getFullYear(), new Date().getMonth(), 20), color: "#EF4444", allDay: true },
  { id: "6", title: "Coffee with Alex", date: new Date(new Date().getFullYear(), new Date().getMonth(), 10, 15, 0), color: "#EC4899" },
  { id: "7", title: "Code review", date: new Date(new Date().getFullYear(), new Date().getMonth(), 11, 14, 0), color: "#3B82F6" },
];

const meta: Meta<typeof Calendar> = {
  title: "Components/Calendar",
  component: Calendar,
  tags: ["autodocs"],
  argTypes: {
    defaultView: {
      control: "select",
      options: ["month", "week", "day", "agenda"],
    },
    weekNumbers: { control: "boolean" },
    gridLines: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Calendar>;

export const Month: Story = {
  args: {
    defaultView: "month",
  },
};

export const WithEvents: Story = {
  args: {
    defaultView: "month",
    events: sampleEvents,
  },
};

export const WithWeekNumbers: Story = {
  args: {
    defaultView: "month",
    weekNumbers: true,
    events: sampleEvents,
  },
};

export const WithGridLines: Story = {
  args: {
    defaultView: "month",
    gridLines: true,
    events: sampleEvents,
  },
};

export const WeekView: Story = {
  args: {
    defaultView: "week",
    events: sampleEvents,
  },
};

export const DayView: Story = {
  args: {
    defaultView: "day",
    events: sampleEvents,
  },
};

export const AgendaView: Story = {
  args: {
    defaultView: "agenda",
    events: sampleEvents,
  },
};

export const DateRange: Story = {
  render: (args) => {
    const [range, setRange] = useState<Date[]>();
    return (
      <Calendar
        {...args}
        value={range}
        onChange={(d) => {
          if (Array.isArray(d)) setRange(d);
        }}
        events={sampleEvents}
      />
    );
  },
  args: {
    defaultView: "month",
  },
};

export const WithConstraints: Story = {
  args: {
    defaultView: "month",
    min: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
    max: new Date(new Date().getFullYear(), new Date().getMonth(), 28),
  },
};
