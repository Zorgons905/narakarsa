"use client";

import { ReactNode, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface CarouselProps {
  children: ReactNode;
  totalDots?: number;
  orientation?: "horizontal" | "vertical";
  className?: string;
  viewportClassName?: string;
}

export function Carousel({
  children,
  totalDots = 4,
  orientation = "horizontal",
  className,
  viewportClassName,
}: CarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isVertical = orientation === "vertical";

  const handleScroll = () => {
    const el = viewportRef.current;
    if (!el || totalDots <= 1) return;

    const maxScroll = isVertical
      ? el.scrollHeight - el.clientHeight
      : el.scrollWidth - el.clientWidth;

    if (maxScroll <= 0) return;

    const currentScroll = isVertical ? el.scrollTop : el.scrollLeft;
    const index = Math.round((currentScroll / maxScroll) * (totalDots - 1));
    setActiveIndex(Math.min(Math.max(index, 0), totalDots - 1));
  };

  const scrollToDot = (index: number) => {
    const el = viewportRef.current;
    if (!el || totalDots <= 1) return;

    const maxScroll = isVertical
      ? el.scrollHeight - el.clientHeight
      : el.scrollWidth - el.clientWidth;

    const target = (index / (totalDots - 1)) * maxScroll;

    el.scrollTo({
      [isVertical ? "top" : "left"]: target,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  return (
    <div
      className={cn(
        "flex gap-3",
        isVertical ? "flex-row items-center" : "flex-col items-center",
        className
      )}
    >
      <div
        ref={viewportRef}
        onScroll={handleScroll}
        className={cn(
          "w-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          isVertical
            ? "flex flex-col gap-3 overflow-y-auto snap-y snap-mandatory"
            : "flex flex-row gap-3 overflow-x-auto snap-x snap-mandatory",
          viewportClassName
        )}
      >
        {children}
      </div>

      {totalDots > 1 && (
        <div
          className={cn(
            "flex shrink-0 items-center justify-center gap-1.5",
            isVertical ? "flex-col" : "flex-row"
          )}
        >
          {Array.from({ length: totalDots }).map((_, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => scrollToDot(i)}
                className={cn(
                  "rounded-full transition-all duration-300",
                  isActive
                    ? isVertical
                      ? "h-5 w-2 bg-primary"
                      : "h-2 w-6 bg-primary"
                    : "h-2 w-2 bg-outline-strong/30 hover:bg-outline-strong/60"
                )}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}