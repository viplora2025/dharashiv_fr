// src/components/ui/Tooltip.tsx
import * as React from "react";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";

// If you DON'T have the @ alias configured, change the import to:
// import { cn } from "../../lib/utils";
import { cn } from "@/lib/utils";

export const TooltipProvider = TooltipPrimitive.Provider;
export const Tooltip = TooltipPrimitive.Root;
export const TooltipTrigger = TooltipPrimitive.Trigger;
export const TooltipPortal = TooltipPrimitive.Portal;
export const TooltipArrow = TooltipPrimitive.Arrow;

export type TooltipContentProps = React.ComponentPropsWithoutRef<
  typeof TooltipPrimitive.Content
> & {
  variant?: "default" | "error" | "success" | "warning" | "info";
  size?: "sm" | "md" | "lg";
};

const variantStyles: Record<NonNullable<TooltipContentProps["variant"]>, string> = {
  default: "bg-popover text-popover-foreground border",
  error: "bg-red-600 text-white border-red-700",
  success: "bg-green-600 text-white border-green-700",
  warning: "bg-yellow-400 text-black border-yellow-500",
  info: "bg-blue-600 text-white border-blue-700",
};

const sizeStyles: Record<NonNullable<TooltipContentProps["size"]>, string> = {
  sm: "px-2 py-1 text-xs",
  md: "px-3 py-1.5 text-sm",
  lg: "px-4 py-2 text-sm",
};

export const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(({ className = "", sideOffset = 4, variant = "default", size = "md", children, ...props }, ref) => {
  return (
    <TooltipPortal>
      <TooltipPrimitive.Content
        ref={ref}
        sideOffset={sideOffset}
        className={cn(
          "z-50 overflow-hidden rounded-md shadow-md",
          "animate-in fade-in-0 zoom-in-95",
          "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
          "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2",
          "data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {children}
        <TooltipArrow className="fill-current" />
      </TooltipPrimitive.Content>
    </TooltipPortal>
  );
});

TooltipContent.displayName = "TooltipContent";
