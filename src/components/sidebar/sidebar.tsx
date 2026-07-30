import React from "react";
import styles from "./sidebar.module.scss";

export interface SidebarItemProps {
  icon?: React.ReactNode;
  label: React.ReactNode;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  badge?: React.ReactNode;
  className?: string;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({
  icon,
  label,
  active,
  disabled,
  onClick,
  badge,
  className,
}) => {
  return (
    <button
      type="button"
      className={`${styles.item} ${active ? styles.active : ""} ${disabled ? styles.disabled : ""} ${className || ""}`}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      aria-current={active ? "page" : undefined}
    >
      {icon && <span className={styles.itemIcon}>{icon}</span>}
      <span className={styles.itemLabel}>{label}</span>
      {badge && <span className={styles.badge}>{badge}</span>}
    </button>
  );
};

SidebarItem.displayName = "SidebarItem";

export interface SidebarProps {
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  hoverable?: boolean;
  hoverDelay?: number;
  width?: number;
  collapsedWidth?: number;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  toggleButton?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  hoverable = false,
  hoverDelay = 300,
  width = 260,
  collapsedWidth = 60,
  header,
  footer,
  children,
  className,
  style,
  toggleButton = true,
}) => {
  const isControlled = collapsedProp !== undefined;
  const [internalCollapsed, setInternalCollapsed] = React.useState(defaultCollapsed);
  const collapsed = isControlled ? collapsedProp : internalCollapsed;

  const [isHovered, setIsHovered] = React.useState(false);
  const leaveTimer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  const showExpanded = collapsed && hoverable && isHovered;
  const visuallyCollapsed = collapsed && !showExpanded;

  const toggle = React.useCallback(() => {
    const next = !collapsed;
    if (!isControlled) setInternalCollapsed(next);
    onCollapsedChange?.(next);
  }, [collapsed, isControlled, onCollapsedChange]);

  const handleMouseEnter = React.useCallback(() => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    setIsHovered(true);
  }, []);

  const handleMouseLeave = React.useCallback(() => {
    leaveTimer.current = setTimeout(() => setIsHovered(false), hoverDelay);
  }, [hoverDelay]);

  return (
    <aside
      className={`${styles.sidebar} ${visuallyCollapsed ? styles.collapsed : ""} ${showExpanded ? styles.hoverExpanded : ""} ${styles.bordered} ${className || ""}`}
      style={{ ...style, width: visuallyCollapsed ? collapsedWidth : width }}
      aria-label="Sidebar"
      onMouseEnter={hoverable ? handleMouseEnter : undefined}
      onMouseLeave={hoverable ? handleMouseLeave : undefined}
    >
      <div className={styles.inner}>
        {header && <div className={styles.header}>{header}</div>}
        <nav className={styles.nav}>{children}</nav>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
      {toggleButton && (
        <button
          type="button"
          className={styles.toggleBtn}
          onClick={toggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.toggleIcon}
            style={{ transform: collapsed ? "rotate(180deg)" : "rotate(0deg)" }}
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      )}
    </aside>
  );
};

Sidebar.displayName = "Sidebar";
