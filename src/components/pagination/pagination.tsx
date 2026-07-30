import React, { useCallback } from "react";
import { cva } from "class-variance-authority";
import { usePagination } from "./usePaginationLogic";
import { PaginationItem } from "./PaginationItem";
import styles from "./pagination.module.scss";

export interface PaginationProps {
  count: number;
  page?: number;
  defaultPage?: number;
  onChange?: (page: number, event?: React.MouseEvent | React.KeyboardEvent | React.ChangeEvent) => void;
  size?: "sm" | "md" | "lg";
  variant?: "text" | "outlined";
  shape?: "circular" | "rounded";
  boundaryCount?: number;
  siblingCount?: number;
  hidePrevButton?: boolean;
  hideNextButton?: boolean;
  showFirstButton?: boolean;
  showLastButton?: boolean;
  showQuickJumper?: boolean | { goButton: React.ReactNode };
  showSizeChanger?: boolean;
  showTotal?: boolean | ((total: number, range: [number, number]) => string);
  total?: number;
  pageSize?: number;
  pageSizeOptions?: (string | number)[];
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  slots?: {
    previous?: React.ReactNode;
    next?: React.ReactNode;
    first?: React.ReactNode;
    last?: React.ReactNode;
  };
}

const paginationVariants = cva(styles.wrapper, {
  variants: {
    size: {
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg,
    },
    variant: {
      text: styles.text,
      outlined: styles.outlined,
    },
    shape: {
      circular: styles.circular,
      rounded: styles.rounded,
    },
  },
  defaultVariants: {
    size: "md",
    variant: "text",
    shape: "circular",
  },
});

export const Pagination: React.FC<PaginationProps> = ({
  count,
  page,
  defaultPage = 1,
  onChange,
  size = "md",
  variant = "text",
  shape = "circular",
  boundaryCount = 1,
  siblingCount = 1,
  hidePrevButton = false,
  hideNextButton = false,
  showFirstButton = false,
  showLastButton = false,
  showQuickJumper = false,
  showSizeChanger = false,
  showTotal = false,
  total,
  pageSize,
  pageSizeOptions = [10, 20, 50, 100],
  disabled = false,
  className,
  style,
  slots,
}) => {
  const isControlled = page !== undefined;
  const [internalPage, setInternalPage] = React.useState(defaultPage);
  const currentPage = isControlled ? page : internalPage;

  const totalItems = total ?? count;
  const maxPage = Math.max(1, Math.ceil(totalItems / (pageSize || 10)));

  const handlePageChange = useCallback((
    newPage: number,
    event?: React.MouseEvent | React.KeyboardEvent | React.ChangeEvent
  ) => {
    if (newPage < 1 || newPage > maxPage) return;

    if (!isControlled) {
      setInternalPage(newPage);
    }

    onChange?.(newPage, event);
  }, [isControlled, maxPage, onChange]);

  const { items, firstPage, lastPage } = usePagination({
    count: maxPage,
    page: currentPage,
    boundaryCount,
    siblingCount,
  });

  const renderQuickJumper = () => {
    if (!showQuickJumper) return null;

    const isButton = typeof showQuickJumper === "object" && showQuickJumper.goButton;
    const goButtonText = isButton ? showQuickJumper.goButton : "Go";

    return (
      <div className={styles.jumperContainer}>
        <input
          type="text"
          placeholder="Page"
          className={styles.jumperInput}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              const value = parseInt((e.target as HTMLInputElement).value, 10);
              if (!isNaN(value) && value >= 1 && value <= maxPage) {
                handlePageChange(value, e);
                (e.target as HTMLInputElement).value = "";
              }
            }
          }}
        />
        {isButton && (
          <button
            type="button"
            className={styles.jumperButton}
            onClick={(e) => {
              const input = e.currentTarget.previousElementSibling as HTMLInputElement;
              const value = parseInt(input.value, 10);
              if (!isNaN(value) && value >= 1 && value <= maxPage) {
                handlePageChange(value, e);
                input.value = "";
              }
            }}
          >
            {goButtonText}
          </button>
        )}
      </div>
    );
  };

  const renderSizeChanger = () => {
    if (!showSizeChanger) return null;

    return (
      <div className={styles.sizeChangerContainer}>
        <select
          value={pageSize || 10}
          onChange={(e) => {
            const newSize = parseInt(e.target.value, 10);
            const newMaxPage = Math.ceil(totalItems / newSize);
            const newPage = Math.min(currentPage, newMaxPage) || 1;
            handlePageChange(newPage, e);
          }}
          className={styles.sizeChanger}
          disabled={disabled}
        >
          {pageSizeOptions.map((option) => (
            <option key={option} value={option}>
              {option} / page
            </option>
          ))}
        </select>
      </div>
    );
  };

  const renderTotal = () => {
    if (!showTotal) return null;

    const start = Math.min(currentPage * (pageSize || 10) - (pageSize || 10) + 1, totalItems);
    const end = Math.min(currentPage * (pageSize || 10), totalItems);

    if (typeof showTotal === "function") {
      return (
        <div className={styles.totalContainer}>
          {showTotal(totalItems, [start, end])}
        </div>
      );
    }

    return (
      <div className={styles.totalContainer}>
        Total {totalItems} items
      </div>
    );
  };

  const getItemAriaLabel = (
    type: string,
    page: number | null,
    selected: boolean
  ) => {
    if (type === "page") {
      return selected
        ? `Page ${page} is selected`
        : `Go to page ${page}`;
    }
    if (type === "previous") return `Go to previous page`;
    if (type === "next") return `Go to next page`;
    if (type === "first") return `Go to first page`;
    if (type === "last") return `Go to last page`;
    return "More pages";
  };

  const wrapperClass = `${paginationVariants({ size, variant, shape })} ${disabled ? styles.disabled : ""} ${className || ""}`;

  return (
    <div className={wrapperClass} style={style} role="navigation" aria-label="pagination navigation">
      {renderTotal()}

      <ul className={styles.list}>
        {showFirstButton && (
          <li>
            <PaginationItem
              type="first"
              page={firstPage}
              selected={currentPage === firstPage}
              disabled={currentPage === firstPage || disabled}
              aria-label={getItemAriaLabel("first", firstPage, currentPage === firstPage)}
              onClick={() => handlePageChange(firstPage)}
              shape={shape}
              variant={variant}
              size={size}
              slots={slots}
            />
          </li>
        )}

        {!hidePrevButton && (
          <li>
            <PaginationItem
              type="previous"
              page={null}
              selected={false}
              disabled={currentPage === 1 || disabled}
              aria-label={getItemAriaLabel("previous", null, false)}
              onClick={() => handlePageChange(currentPage - 1)}
              shape={shape}
              variant={variant}
              size={size}
              slots={slots}
            />
          </li>
        )}

        {items.map((item, index) => {
          const isEllipsis = item === "ellipsis";
          return (
            <li key={index} className={isEllipsis ? styles.ellipsisItem : ""}>
              <PaginationItem
                type={isEllipsis ? "start-ellipsis" : "page"}
                 page={!isEllipsis ? item : null}
                 selected={!isEllipsis ? currentPage === item : false}
                 disabled={isEllipsis ? true : disabled}
                 aria-label={getItemAriaLabel(isEllipsis ? "start-ellipsis" : "page", !isEllipsis ? item : null, !isEllipsis ? currentPage === item : false)}
                 onClick={() => {
                    if (!isEllipsis) {
                      handlePageChange(item);
                    }
                  }}
                  shape={shape}
                variant={variant}
                size={size}
                slots={slots}
              />
            </li>
          );
        })}

        {!hideNextButton && (
          <li>
            <PaginationItem
              type="next"
              page={null}
              selected={false}
              disabled={currentPage === maxPage || disabled}
              aria-label={getItemAriaLabel("next", null, false)}
              onClick={() => handlePageChange(currentPage + 1)}
              shape={shape}
              variant={variant}
              size={size}
              slots={slots}
            />
          </li>
        )}

        {showLastButton && (
          <li>
            <PaginationItem
              type="last"
              page={lastPage}
              selected={currentPage === lastPage}
              disabled={currentPage === lastPage || disabled}
              aria-label={getItemAriaLabel("last", lastPage, currentPage === lastPage)}
              onClick={() => handlePageChange(lastPage)}
              shape={shape}
              variant={variant}
              size={size}
              slots={slots}
            />
          </li>
        )}
      </ul>

      {renderQuickJumper()}
      {renderSizeChanger()}
    </div>
  );
};

Pagination.displayName = "Pagination";