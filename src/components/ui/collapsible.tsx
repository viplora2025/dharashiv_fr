"use client";

import * as CollapsiblePrimitive from "@radix-ui/react-collapsible";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";        // <-- must have a cn() util

// Core required component bindings
const Collapsible = CollapsiblePrimitive.Root;
const CollapsibleTrigger = CollapsiblePrimitive.Trigger;
const CollapsibleContentBase = CollapsiblePrimitive.Content;

/* ---------------------------------------------------------
   🎨 Variants for Collapsible
   Includes: size + animation speed + border styles + rounded
---------------------------------------------------------- */
const collapsibleVariants = cva(
  "data-[state=open]:animate-slideDown data-[state=closed]:animate-slideUp overflow-hidden",
  {
    variants: {
      size: {
        sm: "text-sm p-2",
        md: "text-base p-3",
        lg: "text-lg p-4",
      },
      speed: {
        slow: "duration-500",
        normal: "duration-300",
        fast: "duration-200",
      },
      border: {
        none: "",
        subtle: "border border-border/50",
        solid: "border border-border",
      },
      rounded: {
        none: "",
        sm: "rounded-md",
        md: "rounded-lg",
        lg: "rounded-2xl",
      },
    },
    defaultVariants: {
      size: "md",
      speed: "normal",
      border: "subtle",
      rounded: "md",
    },
  }
);

export interface CollapsibleContentProps
  extends React.ComponentPropsWithoutRef<typeof CollapsibleContentBase>,
    VariantProps<typeof collapsibleVariants> {}

/* ---------------------------------------------------------
   👉 CollapsibleContent with variant support
---------------------------------------------------------- */
const CollapsibleContent = ({
  size,
  speed,
  border,
  rounded,
  className,
  ...props
}: CollapsibleContentProps) => (
  <CollapsibleContentBase
    className={cn(
      collapsibleVariants({ size, speed, border, rounded }),
      className
    )}
    {...props}
  />
);

export {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
  collapsibleVariants, // optional export if you want to reuse class
};
