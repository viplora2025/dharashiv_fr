"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ===========================================================================
// BUTTON VARIANTS (EXPANDED WITH COLOR + PREMIUM + SECONDARY)
// ===========================================================================
export const buttonVariants = cva(
  "inline-flex items-center justify-center font-medium rounded-xl transition-all active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        // ---------------- SOLID BASE ----------------
        default: "bg-orange-500 text-white hover:bg-orange-600 shadow-md hover:shadow-lg",

        defaultBlue: "bg-blue-600 text-white hover:bg-blue-700 shadow-md",
        defaultGreen: "bg-green-600 text-white hover:bg-green-700 shadow-md",
        defaultYellow: "bg-yellow-500 text-black hover:bg-yellow-600 shadow-md",
        defaultRed: "bg-red-600 text-white hover:bg-red-700 shadow-md",
        defaultOrange: "bg-orange-500 text-white hover:bg-orange-600 shadow-md",
        defaultPink: "bg-pink-500 text-white hover:bg-pink-600 shadow-md",
        defaultTeal: "bg-teal-500 text-white hover:bg-teal-600 shadow-md",

        // ---------------- PRIMARY FAMILY ----------------
        primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg",
        primaryIndigo: "bg-indigo-600 text-white hover:bg-indigo-700",
        primarySky: "bg-sky-500 text-white hover:bg-sky-600",
        primaryCyan: "bg-cyan-500 text-white hover:bg-cyan-600",
        primaryViolet: "bg-violet-600 text-white hover:bg-violet-700",
        primaryTeal: "bg-teal-600 text-white hover:bg-teal-700",

        // ---------------- SUCCESS FAMILY ----------------
        success: "bg-green-600 text-white hover:bg-green-700 shadow-md hover:shadow-lg",
        successEmerald: "bg-emerald-500 text-white hover:bg-emerald-600",
        successLime: "bg-lime-500 text-black hover:bg-lime-600",
        successMint: "bg-green-300 text-black hover:bg-green-400",
        successCyan: "bg-cyan-600 text-white hover:bg-cyan-700",

        // ---------------- WARNING FAMILY ----------------
        warning: "bg-yellow-500 text-black hover:bg-yellow-600 shadow-md hover:shadow-lg",
        warningAmber: "bg-amber-500 text-black hover:bg-amber-600",
        warningOrange: "bg-orange-500 text-white hover:bg-orange-600",
        warningGold: "bg-yellow-400 text-black hover:bg-yellow-500",

        // ---------------- DANGER FAMILY ----------------
        danger: "bg-red-500 text-white hover:bg-red-600 shadow-md hover:shadow-lg",
        dangerRose: "bg-rose-500 text-white hover:bg-rose-600",
        dangerPink: "bg-pink-600 text-white hover:bg-pink-700",
        dangerOrange: "bg-orange-600 text-white hover:bg-orange-700",
        destructive: "bg-red-600 text-white hover:bg-red-700 shadow-md",

        muted: "bg-gray-100 text-gray-700 hover:bg-gray-200",
        iconRounded: "rounded-full px-4 py-2 shadow-sm hover:bg-gray-100",
        // ===========================================================
        // 🔥 SECONDARY BUTTONS (ADDED — FIXES YOUR ERROR)
        // ===========================================================
        secondary: "bg-gray-600 text-white hover:bg-gray-700 shadow-sm hover:shadow-md",
        secondarySoft: "bg-gray-200 text-gray-800 hover:bg-gray-300",
        secondaryOutline: "border border-gray-400 text-gray-700 hover:bg-gray-100",

        // ---------------- OUTLINE ----------------
        outline: "border border-gray-300 text-gray-900 hover:bg-gray-100",
        outlineBlue: "border border-blue-500 text-blue-600 hover:bg-blue-100",
        outlineGreen: "border border-green-500 text-green-600 hover:bg-green-100",
        outlineYellow: "border border-yellow-500 text-yellow-600 hover:bg-yellow-100",
        outlineRed: "border border-red-500 text-red-600 hover:bg-red-100",
        outlinePurple: "border border-purple-500 text-purple-600 hover:bg-purple-100",
        outlineOrange: "border border-orange-500 text-orange-600 hover:bg-orange-100",

        // ---------------- GHOST ----------------
        ghost: "text-gray-900 hover:bg-gray-100 border border-transparent",
        ghostBlue: "text-blue-600 hover:bg-blue-100",
        ghostGreen: "text-green-600 hover:bg-green-100",
        ghostYellow: "text-yellow-600 hover:bg-yellow-100",
        ghostRed: "text-red-600 hover:bg-red-100",
        ghostPurple: "text-purple-600 hover:bg-purple-100",
        ghostOrange: "text-orange-600 hover:bg-orange-100",

        // ---------------- SOFT ----------------
        soft: "bg-purple-100 text-purple-700 hover:bg-purple-200",
        softBlue: "bg-blue-100 text-blue-700 hover:bg-blue-200",
        softGreen: "bg-green-100 text-green-700 hover:bg-green-200",
        softYellow: "bg-yellow-100 text-yellow-700 hover:bg-yellow-200",
        softRed: "bg-red-100 text-red-700 hover:bg-red-200",
        softOrange: "bg-orange-100 text-orange-700 hover:bg-orange-200",

        // ---------------- SUBTLE ----------------
        subtle: "bg-gray-100 text-gray-900 hover:bg-gray-200",
        subtleBlue: "bg-blue-50 text-blue-700 hover:bg-blue-100",
        subtleGreen: "bg-green-50 text-green-700 hover:bg-green-100",
        subtleRed: "bg-red-50 text-red-700 hover:bg-red-100",
        subtleYellow: "bg-yellow-50 text-yellow-700 hover:bg-yellow-100",
        subtleOrange: "bg-orange-50 text-orange-700 hover:bg-orange-100",

        // ---------------- LINK ----------------
        link: "text-purple-600 underline-offset-4 hover:underline p-0 h-auto",
        linkBlue: "text-blue-600 hover:underline",
        linkGreen: "text-green-600 hover:underline",
        linkRed: "text-red-600 hover:underline",
        linkOrange: "text-orange-600 hover:underline",
        linkPink: "text-pink-600 hover:underline",

        // ---------------- GRADIENT ----------------
        gradient: "bg-gradient-to-r from-fuchsia-500 via-purple-500 to-pink-500 text-white hover:opacity-90",
        gradientBlue: "bg-gradient-to-r from-blue-500 to-cyan-400 text-white",
        gradientGreen: "bg-gradient-to-r from-green-500 to-emerald-400 text-white",
        gradientSunset: "bg-gradient-to-r from-orange-500 to-red-500 text-white",
        gradientRoyal: "bg-gradient-to-r from-indigo-500 to-violet-600 text-white",
        gradientOcean: "bg-gradient-to-r from-teal-400 to-blue-600 text-white",
        gradientCandy: "bg-gradient-to-r from-pink-500 to-yellow-500 text-white",

        // PREMIUM GOLD BUTTONS
        premium: "bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 text-black font-semibold shadow-md hover:shadow-lg hover:brightness-110",
        premiumGold: "bg-gradient-to-r from-amber-400 via-yellow-500 to-yellow-600 text-black font-bold shadow-xl hover:brightness-110 border border-yellow-300",

        // Special Designs
        neumorphic: "bg-gray-200 text-gray-900 shadow-[4px_4px_10px_#b9b9b9,-4px_-4px_10px_#ffffff] hover:shadow-[2px_2px_5px_#b9b9b9,-2px_-2px_5px_#ffffff]",
        glass: "bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30",
      },

      size: {
        default: "h-10 px-5 text-sm",
        sm: "h-8 px-4 text-xs",
        lg: "h-12 px-6 text-base",
        xl: "h-14 px-10 text-lg font-semibold",
        icon: "h-10 w-10 p-0",
        block: "w-full h-11 px-5",
      },

      rounded: {
        none: "rounded-none",
        md: "rounded-md",
        lg: "rounded-lg",
        xl: "rounded-xl",
        full: "rounded-full",
      },

      loading: {
        true: "opacity-60 pointer-events-none",
        false: "",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "default",
      rounded: "xl",
      loading: false,
    },
  }
);

// ===========================================================================
// BUTTON COMPONENT
// ===========================================================================
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, rounded, asChild = false, loading = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, rounded, loading }), className)}
        {...props}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-t-transparent border-white"></span>
            Loading...
          </span>
        ) : (
          children
        )}
      </Comp>
    );
  }
);

Button.displayName = "Button";
