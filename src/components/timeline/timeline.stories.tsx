import type { Meta, StoryObj } from "@storybook/react-vite";
import { Timeline } from "./timeline";

const meta: Meta<typeof Timeline> = {
  title: "Components/Timeline",
  component: Timeline,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "alternating", "simple"],
    },
    lineStyle: {
      control: "select",
      options: ["solid", "dashed"],
    },
    dotVariant: {
      control: "select",
      options: ["filled", "outlined"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Timeline>;

export const Default: Story = {
  render: () => (
    <div style={{ maxWidth: 600, padding: 20 }}>
      <Timeline>
        <Timeline.Item
          title="Design Review"
          time="2 hours ago"
          description="Reviewed the new dashboard designs with the team. Made notes on the color palette and typography updates needed for the next iteration."
          status="active"
          dotColor="#3B82F6"
        />
        <Timeline.Item
          title="User Research Session"
          time="Yesterday"
          description="Conducted usability testing with 5 participants. Key findings include navigation confusion and slow load times on the reports page."
        />
        <Timeline.Item
          title="Sprint Planning"
          time="3 days ago"
          description="Planned the upcoming sprint with engineering team. Prioritized the search feature and notification system."
        />
        <Timeline.Item
          title="Project Kickoff"
          time="Last week"
          description="Initial project kickoff meeting with stakeholders. Defined scope, timeline, and success metrics for Q2 launch."
          status="pending"
          dotColor="#94A3B8"
        />
      </Timeline>
    </div>
  ),
};

export const Alternating: Story = {
  render: () => (
    <div style={{ maxWidth: 700, padding: 20 }}>
      <Timeline variant="alternating">
        <Timeline.Item
          title="Frontend Dev Complete"
          time="Week 4"
          description="All UI components built and integrated with the API."
          dotColor="#22C55E"
        />
        <Timeline.Item
          title="API Integration"
          time="Week 3"
          description="Connected frontend to the new REST API endpoints for data fetching."
          dotColor="#3B82F6"
        />
        <Timeline.Item
          title="UI Prototype Approved"
          time="Week 2"
          description="Stakeholders approved the interactive prototype. Feedback was minimal."
          dotColor="#EAB308"
        />
        <Timeline.Item
          title="Requirements Gathering"
          time="Week 1"
          description="Collected requirements from all departments and prioritized the feature set."
          dotColor="#A855F7"
        />
      </Timeline>
    </div>
  ),
};

export const Simple: Story = {
  render: () => (
    <div style={{ maxWidth: 500, padding: 20 }}>
      <Timeline variant="simple">
        <Timeline.Item
          title="Deployed to production"
          time="v2.4.0"
          dotColor="#22C55E"
          status="active"
        />
        <Timeline.Item
          title="Merged to main"
          time="v2.4.0-rc.1"
          dotColor="#3B82F6"
        />
        <Timeline.Item
          title="PR #142 approved"
          time="3 hours ago"
          dotColor="#94A3B8"
        />
        <Timeline.Item
          title="Opened PR #142"
          time="5 hours ago"
          dotColor="#94A3B8"
        />
      </Timeline>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div style={{ maxWidth: 600, padding: 20 }}>
      <Timeline dotVariant="outlined">
        <Timeline.Item
          title="Payment Received"
          time="$2,400"
          description="Invoice #2024-089 has been paid in full."
          dotColor="#22C55E"
          status="active"
          icon={
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          }
        />
        <Timeline.Item
          title="Invoice Sent"
          time="$2,400"
          description="Invoice #2024-089 sent to Acme Corp."
          dotColor="#3B82F6"
          icon={
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          }
        />
        <Timeline.Item
          title="Project Completed"
          time="2 days ago"
          description="Final deliverables submitted and approved."
          dotColor="#A855F7"
          icon={
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M9 12l2 2 4-4" />
              <circle cx="12" cy="12" r="10" />
            </svg>
          }
        />
        <Timeline.Item
          title="Task Assigned"
          time="3 days ago"
          dotColor="#94A3B8"
          status="pending"
          icon={
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
              <path d="M12 5v14M5 12h14" />
            </svg>
          }
        />
      </Timeline>
    </div>
  ),
};

export const DashedLine: Story = {
  render: () => (
    <div style={{ maxWidth: 600, padding: 20 }}>
      <Timeline lineStyle="dashed">
        <Timeline.Item
          title="Q4 Planning"
          time="Started"
          description="Quarterly planning session with department leads."
          status="active"
          dotColor="#3B82F6"
        />
        <Timeline.Item
          title="Budget Review"
          time="In progress"
          description="Annual budget review for the engineering department."
          dotColor="#EAB308"
        />
        <Timeline.Item
          title="Team Retrospective"
          time="Pending"
          description="End-of-sprint retrospective to discuss improvements."
          status="pending"
          dotColor="#94A3B8"
        />
      </Timeline>
    </div>
  ),
};

export const WithCustomContent: Story = {
  render: () => (
    <div style={{ maxWidth: 600, padding: 20 }}>
      <Timeline>
        <Timeline.Item
          title="Code Review"
          time="30 min ago"
          dotColor="#22C55E"
          status="active"
        >
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span style={{ padding: "2px 10px", borderRadius: 6, background: "#F1F5F9", color: "#475569", fontSize: 13, fontWeight: 500 }}>+12 additions</span>
            <span style={{ padding: "2px 10px", borderRadius: 6, background: "#FEF2F2", color: "#EF4444", fontSize: 13, fontWeight: 500 }}>-3 deletions</span>
            <span style={{ padding: "2px 10px", borderRadius: 6, background: "#F1F5F9", color: "#64748B", fontSize: 13 }}>src/components/</span>
          </div>
        </Timeline.Item>
        <Timeline.Item
          title="CI Pipeline"
          time="1 hour ago"
          dotColor="#EF4444"
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#EF4444", fontSize: 13, fontWeight: 500 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            Build failed — lint errors in 3 files
          </div>
        </Timeline.Item>
        <Timeline.Item
          title="PR Merged"
          time="2 hours ago"
          dotColor="#3B82F6"
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: "#22C55E", fontSize: 13, fontWeight: 500 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
            feat/dashboard — merged into main
          </div>
        </Timeline.Item>
      </Timeline>
    </div>
  ),
};
