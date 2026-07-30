import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./breadcrumb.module.scss";

const breadcrumbVariants = cva(styles.breadcrumb, {
  variants: {
    size: {
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export interface BreadcrumbItem {
  label: React.ReactNode;
  href?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

export interface BreadcrumbProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof breadcrumbVariants> {
  items: BreadcrumbItem[];
  separator?: React.ReactNode;
  maxItems?: number;
  color?: string;
}

const defaultSeparator = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.sepIcon}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export const Breadcrumb = React.forwardRef<HTMLElement, BreadcrumbProps>(
  ({ items, separator = defaultSeparator, size = "md", maxItems, color, className, style, ...props }, ref) => {
    const breadcrumbStyle: React.CSSProperties = color
      ? ({ ...style, "--breadcrumb-accent": color } as React.CSSProperties)
      : { ...style };

    const visibleItems = (() => {
      if (!maxItems || items.length <= maxItems) return items;

      const first = items.slice(0, 1);
      const last = items.slice(-(maxItems - 2));
      return [
        ...first,
        { label: "...", disabled: true } as BreadcrumbItem,
        ...last,
      ];
    })();

    return (
      <nav
        ref={ref}
        className={`${breadcrumbVariants({ size })} ${className || ""}`}
        style={breadcrumbStyle}
        aria-label="breadcrumb"
        {...props}
      >
        <ol className={styles.list}>
          {visibleItems.map((item, index) => {
            const isLast = index === visibleItems.length - 1;

            return (
              <React.Fragment key={index}>
                <li className={`${styles.item} ${item.disabled ? styles.disabled : ""} ${isLast ? styles.active : ""}`}>
                  {item.icon && <span className={styles.itemIcon}>{item.icon}</span>}
                  {isLast || (!item.href && !item.onClick) ? (
                    <span
                      className={styles.label}
                      aria-current={isLast ? "page" : undefined}
                    >
                      {item.label}
                    </span>
                  ) : (
                    <a
                      href={item.disabled ? undefined : item.href}
                      className={styles.link}
                      onClick={(e) => {
                        if (item.disabled) {
                          e.preventDefault();
                          return;
                        }
                        if (item.onClick) {
                          e.preventDefault();
                          item.onClick();
                        }
                      }}
                      aria-current={isLast ? "page" : undefined}
                      aria-disabled={item.disabled || undefined}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
                {!isLast && (
                  <li className={styles.separator} aria-hidden="true">
                    {separator}
                  </li>
                )}
              </React.Fragment>
            );
          })}
        </ol>
      </nav>
    );
  }
);

Breadcrumb.displayName = "Breadcrumb";
