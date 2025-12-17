import * as React from "react";
import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* ===================== VARIANTS ===================== */

const hoverCardVariants = cva(
  "z-50 p-4 text-sm bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out " +
  "data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 " +
  "shadow-sm border outline-none",
  {
    variants: {
      size: {
        sm: "w-48 p-3 text-xs",
        md: "w-64 p-4 text-sm",
        lg: "w-80 p-5 text-base",
      },
      theme: {
        default: "bg-popover border shadow",
        bordered: "border bg-background",
        outline: "border-2 border-primary/60",
        ghost: "bg-transparent border-none shadow-none backdrop-blur-sm",
      },
      shadow: {
        none: "shadow-none",
        sm: "shadow",
        md: "shadow-md",
        lg: "shadow-lg",
      },
      rounded: {
        sm: "rounded-md",
        md: "rounded-lg",
        lg: "rounded-xl",
        full: "rounded-full",
      },
    },
    defaultVariants: {
      size: "md",
      theme: "default",
      shadow: "md",
      rounded: "md",
    },
  }
);

export interface HoverCardContentProps 
  extends React.ComponentPropsWithoutRef<typeof HoverCardPrimitive.Content>,
    VariantProps<typeof hoverCardVariants> {}

/* ===================== COMPONENT ===================== */

const HoverCard = HoverCardPrimitive.Root;
const HoverCardTrigger = HoverCardPrimitive.Trigger;

const HoverCardContent = React.forwardRef<
  React.ElementRef<typeof HoverCardPrimitive.Content>,
  HoverCardContentProps
>(({ className, size, theme, shadow, rounded, sideOffset = 6, align = "center", ...props }, ref) => (
  <HoverCardPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    align={align}
    className={cn(hoverCardVariants({ size, theme, shadow, rounded }), className)}
    {...props}
  />
));

HoverCardContent.displayName = HoverCardPrimitive.Content.displayName;

export { HoverCard, HoverCardTrigger, HoverCardContent, hoverCardVariants };
