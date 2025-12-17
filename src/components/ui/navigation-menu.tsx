import * as React from "react";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { cva } from "class-variance-authority";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

// --------------------------------------------------
// Helper types for trigger variants/sizes
// --------------------------------------------------
type TriggerVariant = "default" | "primary" | "outline" | "subtle";
type TriggerSize = "default" | "sm" | "lg";

// --------------------------------------------------
// Root
// --------------------------------------------------
const NavigationMenu = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Root
    ref={ref}
    className={cn(
      "relative z-50 flex items-center justify-start w-max", // keeps trigger + dropdown aligned
      className
    )}
    {...props}
  >
    {children}
  </NavigationMenuPrimitive.Root>
));
NavigationMenu.displayName = NavigationMenuPrimitive.Root.displayName;

// --------------------------------------------------
// List
// --------------------------------------------------
const NavigationMenuList = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.List>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.List
    ref={ref}
    className={cn("flex list-none items-center justify-start space-x-2", className)}
    {...props}
  />
));
NavigationMenuList.displayName = NavigationMenuPrimitive.List.displayName;

// --------------------------------------------------
// Item
// --------------------------------------------------
const NavigationMenuItem = NavigationMenuPrimitive.Item;

// --------------------------------------------------
// Trigger Button Styling (cva)
// --------------------------------------------------
const navigationMenuTriggerStyle = cva(
  "group inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-all",
  {
    variants: {
      variant: {
        default: "bg-white hover:bg-gray-100 text-gray-900",
        primary: "bg-indigo-600 text-white hover:bg-indigo-700",
        outline: "border border-gray-300 bg-white hover:bg-gray-100 text-gray-900",
        subtle: "bg-gray-50 text-gray-900 hover:bg-gray-100",
      },
      size: {
        default: "h-10",
        sm: "h-8 px-3",
        lg: "h-12 px-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

// --------------------------------------------------
// Trigger
//  - Omit 'variant' from Radix props to avoid type conflict
// --------------------------------------------------
const NavigationMenuTrigger = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Trigger>,
  // remove any existing 'variant' on Radix Trigger, then add our own strongly-typed props
  Omit<React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Trigger>, "variant"> & {
    variant?: TriggerVariant;
    size?: TriggerSize;
  }
>(({ className, children, variant = "default", size = "default", ...props }, ref) => (
  <NavigationMenuPrimitive.Trigger
    ref={ref}
    className={cn(navigationMenuTriggerStyle({ variant, size }), className)}
    {...props}
  >
    {children}
    <ChevronDown className="ml-2 h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180" />
  </NavigationMenuPrimitive.Trigger>
));
NavigationMenuTrigger.displayName = NavigationMenuPrimitive.Trigger.displayName;

// --------------------------------------------------
// Content Panel (DROPDOWN PANEL) — opens below trigger
// --------------------------------------------------
const NavigationMenuContent = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Content
    ref={ref}
    className={cn(
      "absolute left-0 top-full mt-2 w-64 rounded-md border bg-white shadow-lg p-4",
      "data-[state=closed]:opacity-0 data-[state=open]:opacity-100 transition-all",
      className
    )}
    {...props}
  >
    {children}
  </NavigationMenuPrimitive.Content>
));
NavigationMenuContent.displayName = NavigationMenuPrimitive.Content.displayName;

// --------------------------------------------------
// Link
// --------------------------------------------------
const NavigationMenuLink = NavigationMenuPrimitive.Link;

// --------------------------------------------------
// Indicator
// --------------------------------------------------
const NavigationMenuIndicator = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Indicator>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Indicator>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Indicator
    ref={ref}
    className={cn("z-50 flex h-1.5 items-end justify-center overflow-hidden transition-all", className)}
    {...props}
  >
    <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-gray-300 shadow-md" />
  </NavigationMenuPrimitive.Indicator>
));
NavigationMenuIndicator.displayName = NavigationMenuPrimitive.Indicator.displayName;

// --------------------------------------------------
// Viewport (hidden — we open panels directly below trigger)
// included for completeness
// --------------------------------------------------
const NavigationMenuViewport = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Viewport>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Viewport>
>(({ className, ...props }, ref) => (
  <NavigationMenuPrimitive.Viewport ref={ref} className={cn("hidden", className)} {...props} />
));
NavigationMenuViewport.displayName = NavigationMenuPrimitive.Viewport.displayName;

// --------------------------------------------------
// Exports
// --------------------------------------------------
export {
  navigationMenuTriggerStyle,
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
};
