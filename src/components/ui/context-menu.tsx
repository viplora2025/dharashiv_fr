"use client";

import * as React from "react";
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
import { Check, ChevronRight, Circle } from "lucide-react";

import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

// ============================================================================
// 🔥 MASTER VARIANT SYSTEM (5+ Colors in Each Set)
// ============================================================================

export const contextMenuVariants = cva(
  "z-50 min-w-[8rem] overflow-hidden p-1 transition-all select-none border",
  {
    variants: {
      variant: {
        solid: "",
        soft: "bg-opacity-20",
        outline: "bg-transparent border-2",
        ghost: "border-none shadow-none bg-transparent",
        glass: "backdrop-blur-lg border-white/20 text-white shadow-md",
        gradient: "text-white font-semibold shadow-xl",
      },

      // 🎨 MINIMUM 5+ COLORS
      color: {
        // Neutral
        gray: "bg-gray-200 text-gray-900 border-gray-300",
        slate: "bg-slate-200 text-slate-900 border-slate-300",
        zinc: "bg-zinc-200 text-zinc-900 border-zinc-300",
        neutral: "bg-neutral-200 text-neutral-900 border-neutral-300",
        stone: "bg-stone-200 text-stone-900 border-stone-300",

        // Blue Family
        blue: "bg-blue-500 text-white border-blue-600",
        indigo: "bg-indigo-500 text-white border-indigo-600",
        cyan: "bg-cyan-500 text-white border-cyan-600",
        sky: "bg-sky-500 text-white border-sky-600",
        teal: "bg-teal-500 text-white border-teal-600",

        // Warm Colors
        red: "bg-red-500 text-white border-red-600",
        rose: "bg-rose-500 text-white border-rose-600",
        orange: "bg-orange-500 text-white border-orange-600",
        amber: "bg-amber-500 text-white border-amber-600",
        yellow: "bg-yellow-400 text-black border-yellow-500",

        // Green Family
        green: "bg-green-500 text-white border-green-600",
        lime: "bg-lime-500 text-black border-lime-600",
        emerald: "bg-emerald-500 text-white border-emerald-600",
        ivy: "bg-emerald-700 text-white border-emerald-900",
        mint: "bg-green-300 text-black border-green-400",

        // Purple & Pinks
        purple: "bg-purple-500 text-white border-purple-600",
        fuchsia: "bg-fuchsia-500 text-white border-fuchsia-600",
        violet: "bg-violet-500 text-white border-violet-600",
        pink: "bg-pink-500 text-white border-pink-600",
        mauve: "bg-purple-300 text-purple-900 border-purple-400",
      },

      size: {
        sm: "text-xs py-0.5",
        md: "text-sm py-1",
        lg: "text-base py-1.5",
      },

      radius: {
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        xl: "rounded-xl",
        full: "rounded-full",
      },
    },

    defaultVariants: {
      variant: "solid",
      color: "gray",
      size: "md",
      radius: "md",
    },
  }
);

export type ContextMenuStyleProps = VariantProps<typeof contextMenuVariants>;

// ============================================================================
// BASE COMPONENT EXPORTS WITH VARIANT SUPPORT
// ============================================================================

const ContextMenu = ContextMenuPrimitive.Root;
const ContextMenuTrigger = ContextMenuPrimitive.Trigger;
const ContextMenuGroup = ContextMenuPrimitive.Group;
const ContextMenuPortal = ContextMenuPrimitive.Portal;
const ContextMenuSub = ContextMenuPrimitive.Sub;
const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;

// === MENU CONTENT ===========================================================

const ContextMenuContent = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Content> &
    ContextMenuStyleProps
>(({ className, variant, color, size, radius, ...props }, ref) => (
  <ContextMenuPrimitive.Portal>
    <ContextMenuPrimitive.Content
      ref={ref}
      className={cn(
        contextMenuVariants({ variant, color, size, radius }),
        "animate-in",
        className
      )}
      {...props}
    />
  </ContextMenuPrimitive.Portal>
));
ContextMenuContent.displayName = "ContextMenuContent";

// === SUB MENU ===============================================================

const ContextMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubTrigger>
>(({ className, children, ...props }, ref) => (
  <ContextMenuPrimitive.SubTrigger
    ref={ref}
    className={cn(
      "flex items-center cursor-default px-2 py-1.5 rounded-sm hover:bg-accent",
      className
    )}
    {...props}
  >
    {children}
    <ChevronRight className="ml-auto h-4 w-4" />
  </ContextMenuPrimitive.SubTrigger>
));

const ContextMenuSubContent = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubContent> &
    ContextMenuStyleProps
>(({ className, variant, color, size, radius, ...props }, ref) => (
  <ContextMenuPrimitive.SubContent
    ref={ref}
    className={cn(
      contextMenuVariants({ variant, color, size, radius }),
      "shadow-lg",
      className
    )}
    {...props}
  />
));

// === ITEMS =================================================================

const ContextMenuItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Item>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Item
    ref={ref}
    className={cn(
      "cursor-pointer px-2 py-1.5 rounded-sm hover:bg-accent focus:bg-accent",
      className
    )}
    {...props}
  />
));

const ContextMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.CheckboxItem>
>(({ children, checked, ...props }, ref) => (
  <ContextMenuPrimitive.CheckboxItem ref={ref} checked={checked} {...props}>
    <Check />
    {children}
  </ContextMenuPrimitive.CheckboxItem>
));

const ContextMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.RadioItem>
>(({ children, ...props }, ref) => (
  <ContextMenuPrimitive.RadioItem ref={ref} {...props}>
    <Circle />
    {children}
  </ContextMenuPrimitive.RadioItem>
));

const ContextMenuLabel = ContextMenuPrimitive.Label;
const ContextMenuSeparator = ContextMenuPrimitive.Separator;
const ContextMenuShortcut = ({ children }: { children: string }) => (
  <span className="ml-auto opacity-60 text-xs">{children}</span>
);

// ============================================================================
// EXPORT ALL 🔥
// ============================================================================
export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
};
