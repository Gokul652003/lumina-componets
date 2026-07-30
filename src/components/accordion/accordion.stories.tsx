import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "./accordion";

const meta: Meta<typeof Accordion> = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  argTypes: {
    type: { control: "select", options: ["single", "multiple"] },
    collapsible: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Basic: Story = {
  render: () => (
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger>What is your return policy?</AccordionTrigger>
        <AccordionContent>
          We offer a 30-day return policy for all unused items. Items must be in their original packaging with all tags attached.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>How long does shipping take?</AccordionTrigger>
        <AccordionContent>
          Standard shipping takes 5-7 business days. Express shipping takes 2-3 business days. We also offer overnight shipping for select locations.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Do you ship internationally?</AccordionTrigger>
        <AccordionContent>
          Yes, we ship to over 50 countries worldwide. International shipping typically takes 7-14 business days and costs vary by destination.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const Multiple: Story = {
  render: () => (
    <Accordion type="multiple">
      <AccordionItem value="item-1">
        <AccordionTrigger>Notification Settings</AccordionTrigger>
        <AccordionContent>
          Manage how you receive notifications. You can enable email alerts for updates or push notifications for mobile devices.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Privacy & Security</AccordionTrigger>
        <AccordionContent>
          Your data is encrypted both in transit and at rest. We use industry-standard security protocols to protect your information.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Billing & Subscription</AccordionTrigger>
        <AccordionContent>
          We offer monthly and annual subscription plans. You can upgrade, downgrade, or cancel your subscription at any time.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const DefaultOpen: Story = {
  render: () => (
    <Accordion type="single" collapsible defaultValue="item-1">
      <AccordionItem value="item-1">
        <AccordionTrigger>Item 1 is open by default</AccordionTrigger>
        <AccordionContent>
          This accordion item starts open because it is set as the defaultValue.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Item 2</AccordionTrigger>
        <AccordionContent>
          This item starts closed.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState("item-1");
    return (
      <div>
        <p style={{ marginBottom: 12, fontSize: 13, color: "var(--color-slate-500)" }}>
          Currently open: {value || "(none)"}
        </p>
        <Accordion type="single" collapsible value={value} onChange={(v) => setValue(v as string)}>
          <AccordionItem value="item-1">
            <AccordionTrigger>Controlled Item 1</AccordionTrigger>
            <AccordionContent>
              This accordion is controlled externally. The parent component manages the open state.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Controlled Item 2</AccordionTrigger>
            <AccordionContent>
              Clicking updates the parent state which controls which item is open.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    );
  },
};

export const DisabledItem: Story = {
  render: () => (
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger>This item is accessible</AccordionTrigger>
        <AccordionContent>
          You can click this item to toggle its content.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2" disabled>
        <AccordionTrigger>This item is disabled</AccordionTrigger>
        <AccordionContent>
          This content cannot be accessed because the item is disabled.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>This item is also accessible</AccordionTrigger>
        <AccordionContent>
          You can click this item to toggle its content.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const NonCollapsible: Story = {
  render: () => (
    <Accordion type="single" collapsible={false}>
      <AccordionItem value="item-1">
        <AccordionTrigger>Always one open (default first)</AccordionTrigger>
        <AccordionContent>
          Since collapsible is false, clicking an open item won't close it. One item always stays open.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Try closing this</AccordionTrigger>
        <AccordionContent>
          You can't close this by clicking it. You need to click another item to switch.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const RichContent: Story = {
  render: () => (
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger>📦 Shipping Information</AccordionTrigger>
        <AccordionContent>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <p>We offer multiple shipping options to meet your needs:</p>
            <ul style={{ paddingLeft: 20, margin: 0 }}>
              <li>Standard (5-7 business days) - Free</li>
              <li>Express (2-3 business days) - $9.99</li>
              <li>Overnight (next day) - $24.99</li>
            </ul>
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>💳 Payment Methods</AccordionTrigger>
        <AccordionContent>
          <p>We accept Visa, Mastercard, American Express, PayPal, and Apple Pay.</p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
