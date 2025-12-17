"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface LoaderProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "logo" | "text" | "ring" | "dots" | "bar" | "pulse" | "spinner" | "ripple" | "blob";
  size?: "sm" | "md" | "lg";
  text?: string;
  speed?: "slow" | "normal" | "fast";
  color?: string; // tailwind class — "text-primary", "text-white", "text-red-500"
}

export const Loader = React.forwardRef<HTMLDivElement, LoaderProps>(
  (
    {
      className,
      variant = "logo",
      size = "md",
      text = "Loading...",
      speed = "normal",
      color = "text-primary",
      ...props
    },
    ref
  ) => {

    /* -------------------------------------------- Sizes -------------------------------------------- */
    const sizeMap = {
      sm: "h-4 w-4",
      md: "h-8 w-8",
      lg: "h-14 w-14",
    };

    const dotSizeMap = {
      sm: "h-2 w-2",
      md: "h-3 w-3",
      lg: "h-4 w-4",
    };

    const textSize = {
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
    };

    /* -------------------------------------------- Speeds -------------------------------------------- */
    const speedMap = {
      slow: "animate-spin-slow",
      normal: "animate-spin",
      fast: "animate-spin-fast",
    };

    /* ------------------------------------------------------------------
       1) LOGO SPINNER
    ------------------------------------------------------------------ */
    if (variant === "logo")
      return (
        <div ref={ref} className={cn("flex items-center justify-center", className)} {...props}>
          <Loader2 className={cn(color, sizeMap[size], speedMap[speed])} />
        </div>
      );

    /* ------------------------------------------------------------------
       2) TEXT LOADER
    ------------------------------------------------------------------ */
    if (variant === "text")
      return (
        <div ref={ref} className={cn("flex items-center gap-2", textSize[size], className)} {...props}>
          <Loader2 className={cn(color, sizeMap[size], speedMap[speed])} />
          <span>{text}</span>
        </div>
      );

    /* ------------------------------------------------------------------
       3) RING LOADER
    ------------------------------------------------------------------ */
    if (variant === "ring")
      return (
        <div
          ref={ref}
          className={cn("rounded-full border-4 border-transparent border-t-primary animate-spin", sizeMap[size], className)}
          {...props}
        />
      );

    /* ------------------------------------------------------------------
       4) DOTS LOADER
    ------------------------------------------------------------------ */
    if (variant === "dots")
      return (
        <div ref={ref} className={cn("flex items-center space-x-1", className)} {...props}>
          <span className={cn(color, dotSizeMap[size], "rounded-full animate-bounce")} />
          <span className={cn(color, dotSizeMap[size], "rounded-full animate-bounce200")} />
          <span className={cn(color, dotSizeMap[size], "rounded-full animate-bounce400")} />
        </div>
      );

    /* ------------------------------------------------------------------
       5) BAR LOADER
    ------------------------------------------------------------------ */
    if (variant === "bar")
      return (
        <div ref={ref} className={cn("w-full h-1.5 bg-muted overflow-hidden rounded", className)}>
          <div className="h-full w-1/2 bg-primary animate-loader-bar rounded" />
        </div>
      );

    /* ------------------------------------------------------------------
       6) PULSE CIRCLE
    ------------------------------------------------------------------ */
    if (variant === "pulse")
      return (
        <div
          ref={ref}
          className={cn(
            "rounded-full bg-primary animate-pulse",
            size === "sm" && "h-3 w-3",
            size === "md" && "h-5 w-5",
            size === "lg" && "h-8 w-8",
            className
          )}
        />
      );

    /* ------------------------------------------------------------------
       7) SPINNER BORDER (fallback default)
    ------------------------------------------------------------------ */
    if (variant === "spinner")
      return (
        <div ref={ref} className={cn("rounded-full border-4 border-muted border-t-primary animate-spin", sizeMap[size], className)} />
      );

    /* ------------------------------------------------------------------
       8) 🔥 NEW — RIPPLE LOADER
    ------------------------------------------------------------------ */
    if (variant === "ripple")
      return (
        <div ref={ref} className={cn("relative flex items-center justify-center", sizeMap[size], className)}>
          <span className="absolute rounded-full border-2 border-primary animate-ripple" />
          <span className="absolute rounded-full border-2 border-primary animate-ripple2" />
        </div>
      );

    /* ------------------------------------------------------------------
       9) 🔥 NEW — BLOB / WAVES LOADER
    ------------------------------------------------------------------ */
    if (variant === "blob")
      return (
        <div ref={ref} className={cn("flex items-center space-x-2", className)}>
          <span className={cn(color, "h-2 w-2 rounded-full animate-blob")} />
          <span className={cn(color, "h-2 w-2 rounded-full animate-blob200")} />
          <span className={cn(color, "h-2 w-2 rounded-full animate-blob400")} />
        </div>
      );

    return null;
  }
);

Loader.displayName = "Loader";
