"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";


// ===============================================
// ⭐ CARD VARIANTS
// ===============================================
const cardVariants = cva(
  "rounded-lg border transition-all duration-300 bg-card text-card-foreground",

  {
    variants: {
      variant: {
        default: "bg-white shadow-sm border-gray-200",

        // 🔹 Soft Cards
        soft: "bg-gray-100 border-gray-200 shadow-sm",
        softBlue: "bg-blue-50 border-blue-200",
        softGreen: "bg-green-50 border-green-200",
        softYellow: "bg-yellow-50 border-yellow-200",

        // 🔹 Outline Cards
        outline: "border border-gray-300 bg-transparent",
        outlineBlue: "border border-blue-500",
        outlineGreen: "border border-green-500",
        outlineRed: "border border-red-500",

        // 🔥 Glass & Blur Styled
        glass: "backdrop-blur-xl bg-white/20 border-white/30 shadow-lg",
        glassDark: "backdrop-blur-xl bg-black/25 border-white/20 text-white",

        // 🔥 Neumorphism
        neumorphic:
          "bg-gray-200 shadow-[5px_5px_15px_#b8b8b8,-5px_-5px_15px_#ffffff] hover:shadow-[2px_2px_10px_#b8b8b8,-2px_-2px_10px_#ffffff]",

        // 🟣 Gradient Cards
        gradientPurple:
          "bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white shadow-lg",
        gradientBlue:
          "bg-gradient-to-r from-blue-500 to-sky-400 text-white shadow-lg",
        gradientGreen:
          "bg-gradient-to-r from-green-500 to-emerald-400 text-white shadow-lg",
        gradientSunset:
          "bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg",

        // 🥇 Premium Cards
        premiumGold:
          "bg-gradient-to-r from-yellow-300 to-amber-500 text-black shadow-xl border-yellow-400",
        premiumSilver:
          "bg-gradient-to-r from-gray-200 to-gray-400 text-black shadow-xl border-gray-400",
      },

      shadow: {
        none: "shadow-none",
        sm: "shadow-sm",
        md: "shadow-md",
        lg: "shadow-lg",
        xl: "shadow-xl",
        glow: "shadow-[0_0_20px_rgba(0,0,0,0.25)]",
      },

      padding: {
        none: "p-0",
        sm: "p-3",
        default: "p-6",
        lg: "p-10",
      },

      radius: {
        none: "rounded-none",
        sm: "rounded-md",
        md: "rounded-lg",
        lg: "rounded-xl",
        full: "rounded-3xl",
      },
    },

    defaultVariants: {
      variant: "default",
      shadow: "sm",
      padding: "default",
      radius: "md",
    },
  }
);


// ===============================================
// CARD COMPONENT
// ===============================================
export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, shadow, padding, radius, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        cardVariants({ variant, shadow, padding, radius }),
        className
      )}
      {...props}
    />
  )
);

Card.displayName = "Card";


// ===============================================
// Sub Components
// ===============================================
export const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col space-y-1.5 p-6", className)} {...props} />
));
CardHeader.displayName = "CardHeader";

export const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3 ref={ref} className={cn("text-2xl font-semibold tracking-tight", className)} {...props} />
));
CardTitle.displayName = "CardTitle";

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));
CardDescription.displayName = "CardDescription";

export const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

export const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex items-center p-6 pt-0", className)} {...props} />
));
CardFooter.displayName = "CardFooter";

export { cardVariants };
