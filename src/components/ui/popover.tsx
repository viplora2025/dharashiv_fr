


import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Variants for size, rounding, shadow
const popoverVariants = cva(
  "z-50 p-4 outline-none shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out",
  {
    variants: {
      size: {
        small: "w-48",
        normal: "w-72",
        large: "w-96",
      },
      rounded: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        full: "rounded-full",
      },
      shadow: {
        none: "shadow-none",
        sm: "shadow-sm",
        md: "shadow-md",
        lg: "shadow-lg",
        xl: "shadow-xl",
      },
    },
    defaultVariants: {
      size: "normal",
      rounded: "md",
      shadow: "md",
    },
  }
);

type PopoverContentVariants = VariantProps<typeof popoverVariants>;

const Popover = PopoverPrimitive.Root;
const PopoverTrigger = PopoverPrimitive.Trigger;

interface PopoverContentComponentProps
  extends Omit<
      React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>,
      "color" | "size"
    >,
    PopoverContentVariants {
  color?: string; // now any CSS color
}

const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  PopoverContentComponentProps
>(({ className, align = "center", sideOffset = 4, size, rounded, shadow, color = "white", ...props }, ref) => (
  <PopoverPrimitive.Portal>
    <PopoverPrimitive.Content
      ref={ref}
      align={align}
      sideOffset={sideOffset}
      className={cn(
        popoverVariants({ size, rounded, shadow }),
        "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        className
      )}
      style={{
        backgroundColor: color, // allow any CSS color
      }}
      {...props}
    />
  </PopoverPrimitive.Portal>
));

PopoverContent.displayName = "PopoverContent";

export { Popover, PopoverTrigger, PopoverContent };



// Size variants: small, normal, large

// Rounded variants: none, sm, md, lg, full

// Shadow variants: none, sm, md, lg, xl

// Custom background color: any valid CSS color (hex, rgb, hsl, Tailwind color names)

// Radix animations: slide, fade, zoom

// Custom className: for extra styling

//<PopoverContent
//     size="normal"
//     rounded="md"
//     shadow="md"
//     color="white" // custom RGB color
//   > like this take the class