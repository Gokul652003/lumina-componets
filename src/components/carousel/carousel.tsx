import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./carousel.module.scss";

const carouselVariants = cva(styles.carousel, {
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

export interface CarouselProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange">,
    VariantProps<typeof carouselVariants> {
  children: React.ReactNode[];
  defaultPage?: number;
  page?: number;
  onChange?: (page: number) => void;
  autoPlay?: boolean;
  interval?: number;
  infinite?: boolean;
  pauseOnHover?: boolean;
  showArrows?: boolean;
  showIndicators?: boolean;
  color?: string;
  height?: number | string;
}

export const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      children,
      defaultPage = 0,
      page: pageProp,
      onChange,
      autoPlay = false,
      interval = 3000,
      infinite = false,
      pauseOnHover = false,
      showArrows = true,
      showIndicators = true,
      size = "md",
      color,
      height,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const isControlled = pageProp !== undefined;
    const [internalPage, setInternalPage] = React.useState(defaultPage);
    const currentPage = isControlled ? pageProp : internalPage;
    const totalSlides = React.Children.count(children);
    const maxIndex = Math.max(0, totalSlides - 1);
    const timerRef = React.useRef<ReturnType<typeof setInterval> | null>(null);
    const [isPaused, setIsPaused] = React.useState(false);

    const goTo = React.useCallback(
      (index: number) => {
        let next = index;
        if (infinite) {
          if (index < 0) next = maxIndex;
          else if (index > maxIndex) next = 0;
        } else {
          next = Math.max(0, Math.min(index, maxIndex));
        }
        if (!isControlled) setInternalPage(next);
        onChange?.(next);
      },
      [infinite, maxIndex, isControlled, onChange]
    );

    const prev = React.useCallback(() => goTo(currentPage - 1), [goTo, currentPage]);
    const next = React.useCallback(() => goTo(currentPage + 1), [goTo, currentPage]);

    React.useEffect(() => {
      if (!autoPlay || isPaused || totalSlides <= 1) return;
      timerRef.current = setInterval(next, interval);
      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }, [autoPlay, isPaused, interval, next, totalSlides]);

    const carouselStyle: React.CSSProperties = color
      ? ({ ...style, "--carousel-accent": color } as React.CSSProperties)
      : { ...style };

    const canPrev = infinite || currentPage > 0;
    const canNext = infinite || currentPage < maxIndex;

    return (
      <div
        ref={ref}
        className={`${carouselVariants({ size })} ${className || ""}`}
        style={carouselStyle}
        role="region"
        aria-roledescription="carousel"
        aria-label="Image carousel"
        onMouseEnter={() => pauseOnHover && setIsPaused(true)}
        onMouseLeave={() => pauseOnHover && setIsPaused(false)}
        {...props}
      >
        <div className={styles.viewport}>
          <div
            className={styles.track}
            style={{ transform: `translateX(-${currentPage * 100}%)` }}
          >
            {React.Children.map(children, (child, index) => (
              <div
                className={styles.slide}
                style={height ? { minHeight: typeof height === "number" ? height : height } : undefined}
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} of ${totalSlides}`}
                aria-hidden={index !== currentPage}
              >
                {child}
              </div>
            ))}
          </div>
        </div>

        {showArrows && totalSlides > 1 && (
          <>
            <button
              type="button"
              className={`${styles.arrow} ${styles.arrowPrev}`}
              onClick={prev}
              disabled={!canPrev}
              aria-label="Previous slide"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              className={`${styles.arrow} ${styles.arrowNext}`}
              onClick={next}
              disabled={!canNext}
              aria-label="Next slide"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </>
        )}

        {showIndicators && totalSlides > 1 && (
          <div className={styles.indicators} role="tablist" aria-label="Slides">
            {Array.from({ length: totalSlides }, (_, i) => (
              <button
                key={i}
                type="button"
                className={`${styles.dot} ${i === currentPage ? styles.dotActive : ""}`}
                onClick={() => goTo(i)}
                role="tab"
                aria-selected={i === currentPage}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    );
  }
);

Carousel.displayName = "Carousel";
