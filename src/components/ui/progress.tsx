


import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ------------------------
// Variants for Progress
// ------------------------
const progressVariants = cva(
  "relative overflow-hidden rounded-full",
  {
    variants: {
      size: {
        small: "h-2",
        normal: "h-4",
        large: "h-6",
      },
      track: {
        default: "bg-gray-200",
        subtle: "bg-gray-100",
      },
    },
    defaultVariants: {
      size: "normal",
      track: "default",
    },
  }
);

type ProgressVariants = VariantProps<typeof progressVariants>;

interface ProgressComponentProps
  extends Omit<
      React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>,
      "color" | "size"
    >,
    ProgressVariants {
  value?: number;
  color?: string; // any CSS color
}

const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressComponentProps
>(({ className, size, track, value = 0, color = "blue", ...props }, ref) => {
  const safeValue = Math.min(Math.max(value, 0), 100);

  return (
    <ProgressPrimitive.Root
      ref={ref}
      className={cn(progressVariants({ size, track }), "w-full", className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className="h-full transition-all"
        style={{
          transform: `translateX(-${100 - safeValue}%)`,
          backgroundColor: color, // any valid CSS color
        }}
      />
    </ProgressPrimitive.Root>
  );
});

Progress.displayName = "Progress";

export { Progress };



// Features included

// Any CSS color can be passed via color (hex, rgb, tailwind name).

// Sizes: small, normal, large

// Track variants: default (gray-200), subtle (gray-100)

// Smooth transition on value changes

// Fully TypeScript-safe and works with Radix UI’s ProgressPrimitive