import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Sidebar, SidebarItem } from "./sidebar";

const meta: Meta<typeof Sidebar> = {
  title: "Components/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  argTypes: {
    collapsed: { control: "boolean" },
    defaultCollapsed: { control: "boolean" },
    hoverable: { control: "boolean" },
    hoverDelay: { control: "number" },
    width: { control: "number" },
    collapsedWidth: { control: "number" },
    toggleButton: { control: "boolean" },
  },
  decorators: [
    (Story) => (
      <div style={{ height: 450, display: "flex", border: "1px solid var(--color-slate-200)", borderRadius: 8, overflow: "hidden" }}>
        <Story />
        <div style={{ flex: 1, padding: 32, background: "#F8FAFC", color: "var(--color-slate-400)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>
          Main Content
        </div>
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

const Icon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

export const Default: Story = {
  args: {
    header: <strong style={{ fontSize: 16 }}>Logo</strong>,
    children: (
      <>
        <SidebarItem icon={<Icon />} label="Home" active />
        <SidebarItem icon={<Icon />} label="Inbox" badge="12" />
        <SidebarItem icon={<Icon />} label="Users" />
        <SidebarItem icon={<Icon />} label="Settings" disabled />
      </>
    ),
    footer: <span style={{ fontSize: 13, color: "var(--color-slate-400)" }}>© 2024</span>,
  },
};

export const Collapsed: Story = {
  args: {
    defaultCollapsed: true,
    header: <strong style={{ fontSize: 14 }}>L</strong>,
    children: (
      <>
        <SidebarItem icon={<Icon />} label="Home" active />
        <SidebarItem icon={<Icon />} label="Inbox" badge="12" />
        <SidebarItem icon={<Icon />} label="Users" />
        <SidebarItem icon={<Icon />} label="Settings" />
      </>
    ),
  },
};

export const ManyItems: Story = {
  args: {
    header: <strong style={{ fontSize: 16 }}>Menu</strong>,
    children: (
      <>
        {["Dashboard", "Analytics", "Orders", "Products", "Customers", "Reports", "Settings"].map((label, i) => (
          <SidebarItem key={label} icon={<Icon />} label={label} active={i === 0} />
        ))}
      </>
    ),
  },
};

export const WithoutToggle: Story = {
  args: {
    toggleButton: false,
    header: <strong style={{ fontSize: 16 }}>Logo</strong>,
    children: (
      <>
        <SidebarItem icon={<Icon />} label="Home" active />
        <SidebarItem icon={<Icon />} label="Inbox" />
        <SidebarItem icon={<Icon />} label="Users" />
      </>
    ),
  },
};

export const Hoverable: Story = {
  args: {
    defaultCollapsed: true,
    hoverable: true,
    hoverDelay: 200,
    header: <strong style={{ fontSize: 14 }}>L</strong>,
    children: (
      <>
        <SidebarItem icon={<Icon />} label="Home" active />
        <SidebarItem icon={<Icon />} label="Inbox" badge="12" />
        <SidebarItem icon={<Icon />} label="Users" />
        <SidebarItem icon={<Icon />} label="Settings" />
      </>
    ),
  },
};

export const Interactive: Story = {
  render: function Render() {
    const [collapsed, setCollapsed] = React.useState(false);
    const [active, setActive] = React.useState("home");
    const items = [
      { key: "home", label: "Home" },
      { key: "inbox", label: "Inbox", badge: "5" },
      { key: "users", label: "Users" },
      { key: "reports", label: "Reports" },
      { key: "settings", label: "Settings" },
    ];
    return (
      <div style={{ height: 450, display: "flex", border: "1px solid var(--color-slate-200)", borderRadius: 8, overflow: "hidden" }}>
        <Sidebar collapsed={collapsed} onCollapsedChange={setCollapsed} header={<strong style={{ fontSize: 16 }}>App</strong>}>
          {items.map((item) => (
            <SidebarItem
              key={item.key}
              icon={<Icon />}
              label={item.label}
              active={active === item.key}
              badge={item.badge}
              onClick={() => setActive(item.key)}
            />
          ))}
        </Sidebar>
        <div style={{ flex: 1, padding: 32, background: "#F8FAFC", color: "var(--color-slate-600)", fontSize: 14 }}>
          <h2 style={{ margin: 0, marginBottom: 8, fontSize: 20, fontWeight: 600 }}>{items.find((i) => i.key === active)?.label}</h2>
          <p style={{ margin: 0 }}>Selected section content goes here.</p>
        </div>
      </div>
    );
  },
};
