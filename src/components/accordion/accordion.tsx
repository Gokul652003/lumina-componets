import React, { createContext, useContext, useState, useCallback } from "react";
import styles from "./accordion.module.scss";

interface AccordionContextValue {
  type: "single" | "multiple";
  openValues: Set<string>;
  toggle: (value: string) => void;
  collapsible?: boolean;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

function useAccordion() {
  const ctx = useContext(AccordionContext);
  if (!ctx) throw new Error("Accordion sub-components must be used within <Accordion>");
  return ctx;
}

export interface AccordionProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  type?: "single" | "multiple";
  collapsible?: boolean;
  value?: string | string[];
  defaultValue?: string | string[];
  onChange?: (value: string | string[]) => void;
}

export const Accordion: React.FC<AccordionProps> = ({
  type = "single",
  collapsible,
  value: valueProp,
  defaultValue,
  onChange,
  children,
  className,
  style,
  ...rest
}) => {
  const isControlled = valueProp !== undefined;
  const initial = defaultValue !== undefined
    ? (Array.isArray(defaultValue) ? defaultValue : [defaultValue].filter(Boolean))
    : [];
  const [internalValues, setInternalValues] = useState<string[]>(initial);

  const currentValues = isControlled
    ? (Array.isArray(valueProp) ? valueProp : valueProp ? [valueProp] : [])
    : internalValues;

  const openValues = new Set(currentValues);

  const toggle = useCallback(
    (val: string) => {
      let next: string[];
      if (openValues.has(val)) {
        next = currentValues.filter((v) => v !== val);
      } else {
        if (type === "single") {
          next = [val];
        } else {
          next = [...currentValues, val];
        }
      }

      if (type === "single" && !collapsible && next.length === 0) {
        return;
      }

      if (!isControlled) {
        setInternalValues(next);
      }
      onChange?.(type === "single" ? next[0] || "" : next);
    },
    [currentValues, openValues, type, collapsible, isControlled, onChange]
  );

  // When the value prop is `undefined` (not provided), the Accordion is uncontrolled.
  // For "single" type, we track value as a string. For "multiple", we actually always
  // work with arrays internally but expose the API as documented.

  return (
    <AccordionContext.Provider value={{ type, openValues, toggle, collapsible }}>
      <div className={`${styles.accordion} ${className || ""}`} style={style} {...rest}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
};

Accordion.displayName = "Accordion";

export interface AccordionItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "value"> {
  value: string;
  disabled?: boolean;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  value,
  disabled,
  children,
  className,
  style,
  ...rest
}) => {
  const { openValues } = useAccordion();
  const isOpen = openValues.has(value);

  return (
    <div
      className={`${styles.item} ${isOpen ? styles.open : ""} ${disabled ? styles.disabled : ""} ${className || ""}`}
      style={style}
      data-state={isOpen ? "open" : "closed"}
      data-disabled={disabled ? "" : undefined}
      {...rest}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as React.ReactElement<{ itemValue?: string; itemDisabled?: boolean }>, {
            itemValue: value,
            itemDisabled: disabled,
          });
        }
        return child;
      })}
    </div>
  );
};

AccordionItem.displayName = "AccordionItem";

export interface AccordionTriggerProps
  extends Omit<React.ComponentPropsWithoutRef<"button">, "disabled"> {
  itemValue?: string;
  itemDisabled?: boolean;
}

export const AccordionTrigger: React.FC<AccordionTriggerProps> = ({
  children,
  itemValue,
  itemDisabled,
  className,
  style,
  ...rest
}) => {
  const { toggle, openValues } = useAccordion();
  const isOpen = itemValue ? openValues.has(itemValue) : false;

  const handleClick = () => {
    if (!itemDisabled && itemValue) {
      toggle(itemValue);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <button
      type="button"
      className={`${styles.trigger} ${itemDisabled ? styles.disabled : ""} ${className || ""}`}
      style={style}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      disabled={itemDisabled}
      aria-expanded={isOpen}
      {...rest}
    >
      {children}
      <svg
        className={styles.chevron}
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
};

AccordionTrigger.displayName = "AccordionTrigger";

export interface AccordionContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  itemValue?: string;
}

export const AccordionContent: React.FC<AccordionContentProps> = ({
  children,
  itemValue,
  className,
  style,
  ...rest
}) => {
  const { openValues } = useAccordion();
  const isOpen = itemValue ? openValues.has(itemValue) : false;

  return (
    <div
      className={`${styles.content} ${isOpen ? styles.open : ""} ${className || ""}`}
      style={style}
      role="region"
      hidden={!isOpen}
      {...rest}
    >
      <div className={styles.contentInner}>
        {children}
      </div>
    </div>
  );
};

AccordionContent.displayName = "AccordionContent";
