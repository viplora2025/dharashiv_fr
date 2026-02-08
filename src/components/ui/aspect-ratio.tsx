"use client";

import * as React from "react";
import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// =======================================================
// VARIANTS FOR ASPECT RATIO CONTAINER
// =======================================================
const aspectRatioVariants = cva(
  "overflow-hidden relative",
  {
    variants: {
      variant: {
        default: "",
        card: "rounded-xl border bg-card shadow-sm",
        shadow: "rounded-xl shadow-lg",
        outline: "rounded-xl border",
        soft: "rounded-xl bg-muted/30",
        glass: "backdrop-blur-md bg-white/10 border border-white/20 rounded-xl",
        neumorphic:
          "rounded-xl bg-gray-200 shadow-[6px_6px_12px_#b3b3b3,-6px_-6px_12px_#ffffff]",
      },

      size: {
        sm: "max-w-[200px]",
        md: "max-w-[350px]",
        lg: "max-w-[500px]",
        xl: "max-w-[700px]",
        full: "w-full",
      },

      rounded: {
        none: "rounded-none",
        md: "rounded-md",
        lg: "rounded-lg",
        xl: "rounded-xl",
        full: "rounded-full",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "full",
      rounded: "xl",
    },
  }
);

// =======================================================
// TYPES
// =======================================================
export interface AspectRatioProps
  extends React.ComponentPropsWithoutRef<typeof AspectRatioPrimitive.Root>,
    VariantProps<typeof aspectRatioVariants> {
  className?: string;
}

// =======================================================
// COMPONENT
// =======================================================
export const AspectRatio = React.forwardRef<
  React.ElementRef<typeof AspectRatioPrimitive.Root>,
  AspectRatioProps
>(({ className, variant, size, rounded, ...props }, ref) => (
  <AspectRatioPrimitive.Root
    ref={ref}
    className={cn(aspectRatioVariants({ variant, size, rounded }), className)}
    {...props}
  />
));

AspectRatio.displayName = "AspectRatio";
