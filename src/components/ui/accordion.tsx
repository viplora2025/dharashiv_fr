import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// --------------------------------------------------
// VARIANTS
// --------------------------------------------------
const accordionVariants = cva("w-full transition-all", {
  variants: {
    variant: {
      default: "",
      bordered: "border rounded-md",
      shadow: "rounded-md shadow-md bg-white dark:bg-neutral-900",
      minimal: "border-none shadow-none",
      rounded: "rounded-xl border",
      elevated: "border rounded-lg shadow-sm bg-card",
      highlight:
        "border rounded-md bg-muted/40 dark:bg-muted/20",
    },
    size: {
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
    },
    animation: {
      none: "",
      fade:
        "data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out",
      slide:
        "data-[state=open]:animate-slide-down data-[state=closed]:animate-slide-up",
      soft:
        "data-[state=open]:animate-soft-open data-[state=closed]:animate-soft-close",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
    animation: "slide",
  },
});

// --------------------------------------------------
// ROOT
// --------------------------------------------------
export type AccordionProps =
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root> &
    VariantProps<typeof accordionVariants> & {
      className?: string;
    };

export const Accordion = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Root>,
  AccordionProps
>(({ className, variant, size, animation, ...props }, ref) => (
  <AccordionPrimitive.Root
    ref={ref}
    className={cn(accordionVariants({ variant, size, animation }), className)}
    {...props}
  />
));
Accordion.displayName = "Accordion";

// --------------------------------------------------
// ITEM
// --------------------------------------------------
export const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      "border-b last:border-none px-4", // FIX ➜ Clean spacing + consistent border
      className
    )}
    {...props}
  />
));
AccordionItem.displayName = "AccordionItem";

// --------------------------------------------------
// TRIGGER
// --------------------------------------------------
export const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
));
AccordionTrigger.displayName = "AccordionTrigger";

// --------------------------------------------------
// CONTENT
// --------------------------------------------------
export const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className={cn(
      "overflow-hidden text-sm transition-all data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up px-4 pb-4",
      className
    )}
    {...props}
  >
    <div className="pt-0">{children}</div>
  </AccordionPrimitive.Content>
));
AccordionContent.displayName = "AccordionContent";
