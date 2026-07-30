import React, { createContext, useContext, useState, useCallback, useId } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./radio.module.scss";

type RadioSize = "sm" | "md" | "lg";

interface RadioGroupContextValue {
  name?: string;
  value?: string;
  disabled?: boolean;
  size?: RadioSize;
  error?: boolean;
  onChange?: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue>({});

const radioVariants = cva(styles.radioWrapper, {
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

interface RadioProps extends VariantProps<typeof radioVariants> {
  value: string;
  label?: string;
  disabled?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  error?: boolean;
  color?: string;
  className?: string;
  style?: React.CSSProperties;
  onChange?: (value: string) => void;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      value,
      label,
      disabled: disabledProp,
      size: sizeProp,
      error: errorProp,
      color,
      checked: checkedProp,
      defaultChecked,
      className,
      style,
      onChange: onChangeProp,
    },
    ref
  ) => {
    const group = useContext(RadioGroupContext);
    const isChecked =
      checkedProp ?? (group.value !== undefined ? group.value === value : undefined);
    const [internalChecked, setInternalChecked] = useState(!!defaultChecked);
    const effectiveChecked = isChecked ?? internalChecked;
    const effectiveDisabled = disabledProp ?? group.disabled;
    const effectiveSize = sizeProp ?? group.size;
    const effectiveError = errorProp ?? group.error;
    const effectiveOnChange = onChangeProp ?? group.onChange;

    const handleChange = useCallback(() => {
      if (!effectiveDisabled) {
        if (checkedProp === undefined && group.value === undefined) {
          setInternalChecked(true);
        }
        effectiveOnChange?.(value);
      }
    }, [effectiveDisabled, checkedProp, group.value, effectiveOnChange, value]);

    const controlStyle: React.CSSProperties = color
      ? {
          "--radio-accent": color,
          "--radio-hover": color,
        } as React.CSSProperties
      : {};

    const wrapperClass = `${radioVariants({ size: effectiveSize })} ${
      effectiveDisabled ? styles.disabled : ""
    } ${className || ""}`;

    return (
      <label className={wrapperClass} style={style}>
        <input
          ref={ref}
          type="radio"
          className={styles.radioInput}
          name={group.name}
          value={value}
          checked={effectiveChecked}
          disabled={effectiveDisabled}
          onChange={handleChange}
          aria-checked={effectiveChecked}
        />
        <span
          className={`${styles.radioControl} ${effectiveError ? styles.error : ""}`}
          style={controlStyle}
        />
        {label && <span className={styles.label}>{label}</span>}
      </label>
    );
  }
);

Radio.displayName = "Radio";

interface RadioGroupProps {
  name?: string;
  value?: string;
  defaultValue?: string;
  label?: string;
  disabled?: boolean;
  size?: RadioSize;
  error?: boolean;
  direction?: "horizontal" | "vertical";
  className?: string;
  style?: React.CSSProperties;
  onChange?: (value: string) => void;
  children: React.ReactNode;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  name: nameProp,
  value: valueProp,
  defaultValue,
  label,
  disabled,
  size = "md",
  error,
  direction = "vertical",
  className,
  style,
  onChange,
  children,
}) => {
  const generatedName = useId();
  const name = nameProp || generatedName;
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const isControlled = valueProp !== undefined;
  const effectiveValue = isControlled ? valueProp : internalValue;

  const handleChange = useCallback(
    (val: string) => {
      if (!isControlled) {
        setInternalValue(val);
      }
      onChange?.(val);
    },
    [isControlled, onChange]
  );

  const contextValue: RadioGroupContextValue = {
    name,
    value: effectiveValue,
    disabled,
    size,
    error,
    onChange: handleChange,
  };

  const groupClass = `${styles.radioGroup} ${direction === "horizontal" ? styles.horizontal : ""} ${className || ""}`;

  return (
    <fieldset className={groupClass} style={style}>
      {label && <legend className={styles.groupLabel}>{label}</legend>}
      <RadioGroupContext.Provider value={contextValue}>
        {children}
      </RadioGroupContext.Provider>
    </fieldset>
  );
};

RadioGroup.displayName = "RadioGroup";
