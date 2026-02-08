"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* -----------------------------------------------------------
   🚀 Super Label Variants (ALL POSSIBLE STYLES)
----------------------------------------------------------- */
const labelVariants = cva(
  "leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-60 select-none",
  {
    variants: {
      size: {
        xs: "text-[10px]",
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base",
        xl: "text-lg",
        "2xl": "text-xl font-medium",
      },

      weight: {
        light: "font-light",
        normal: "font-normal",
        medium: "font-medium",
        semibold: "font-semibold",
        bold: "font-bold",
      },

      variant: {
        default: "text-foreground",
        muted: "text-muted-foreground",
        subtle: "text-gray-500",
        dim: "text-zinc-400",

        primary: "text-primary",
        secondary: "text-secondary",
        accent: "text-accent-foreground",

        success: "text-green-600",
        warning: "text-amber-600",
        danger: "text-red-600",
        info: "text-blue-600",

        // Typography forms
        form: "text-sm font-medium",
        caption: "text-xs text-muted-foreground",
        helper: "text-[11px] text-gray-500 italic",
        overline: "uppercase tracking-wider text-[11px] font-semibold opacity-80",
        badge: "text-[11px] px-1.5 py-0.5 rounded bg-muted",
      },

      required: {
        true: "after:content-['*'] after:text-red-500 after:ml-0.5",
        false: "",
      },

      underline: {
        true: "underline underline-offset-2",
        false: "",
      },

      uppercase: {
        true: "uppercase tracking-wide",
        false: "",
      },

      italic: {
        true: "italic",
        false: "",
      },

      truncate: {
        true: "truncate max-w-[180px]",
        false: "",
      },
    },

    defaultVariants: {
      size: "md",
      weight: "medium",
      variant: "default",
      required: false,
    },
  }
);

/* -----------------------------------------------------------
   💡 Label Component
----------------------------------------------------------- */
const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> & VariantProps<typeof labelVariants>
>(({ className, size, variant, weight, required, underline, uppercase, italic, truncate, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn(labelVariants({ size, variant, weight, required, underline, uppercase, italic, truncate }), className)}
    {...props}
  />
));

Label.displayName = LabelPrimitive.Root.displayName;

export { Label };
