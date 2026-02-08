"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { Search } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/* =======================================================================
   🚀 MASTER COMMAND VARIANTS – EVERYTHING POSSIBLE HERE 
   =======================================================================*/
export const commandVariants = cva(
  "flex flex-col overflow-hidden transition-all font-medium select-none",
  {
    variants: {
      /* ---------------------- UI THEMES (15+) ---------------------- */
      theme: {
        default: "bg-white text-black border border-gray-200 shadow",
        dark: "bg-neutral-900 text-neutral-200 border border-neutral-700 shadow-xl",
        glass: "bg-white/10 text-white backdrop-blur-xl border border-white/20 shadow-lg",
        neon: "bg-black text-white border border-cyan-400 shadow-[0_0_15px_#00ffff]",
        minimal: "bg-transparent border-none shadow-none",
        bordered: "bg-white border border-gray-300 shadow-sm",
        matte: "bg-neutral-800 text-white border border-neutral-700",
        frosted: "bg-white/30 border border-white/40 backdrop-blur-xl",
        premiumGold:
          "bg-gradient-to-br from-amber-300 to-yellow-500 text-black border border-yellow-300 shadow-lg",
        premiumPurple:
          "bg-gradient-to-tr from-purple-600 to-pink-500 text-white shadow-xl",
        deepOcean:
          "bg-gradient-to-br from-blue-900 to-cyan-700 text-white border-cyan-400/40",
        sunset:
          "bg-gradient-to-r from-rose-500 to-orange-400 text-white shadow-lg",
        forest:
          "bg-gradient-to-r from-green-700 to-emerald-500 text-white shadow-lg",
        carbon:
          "bg-neutral-950 text-white border border-neutral-700 shadow-[0_0_20px_#444]",
        lava:
          "bg-gradient-to-br from-red-700 to-orange-600 text-white shadow-2xl",
      },

      /* ---------------------- SIZES ---------------------- */
      size: {
        xs: "text-xs h-[300px] w-[340px]",
        sm: "text-xs h-[380px] w-[350px]",
        md: "text-sm h-[450px] w-[500px]",
        lg: "text-base h-[550px] w-[650px]",
        xl: "text-lg h-[650px] w-[780px]",
      },

      /* ---------------------- ACCENT COLORS (20) ---------------------- */
      accent: {
        purple: "accent-purple-500 focus:ring-purple-500",
        pink: "accent-pink-500 focus:ring-pink-500",
        blue: "accent-blue-500 focus:ring-blue-500",
        sky: "accent-sky-500 focus:ring-sky-500",
        cyan: "accent-cyan-500 focus:ring-cyan-500",
        teal: "accent-teal-500 focus:ring-teal-500",
        green: "accent-green-500 focus:ring-green-500",
        emerald: "accent-emerald-500 focus:ring-emerald-500",
        lime: "accent-lime-500 focus:ring-lime-500",
        yellow: "accent-yellow-500 focus:ring-yellow-500",
        amber: "accent-amber-500 focus:ring-amber-500",
        orange: "accent-orange-500 focus:ring-orange-500",
        red: "accent-red-500 focus:ring-red-500",
        rose: "accent-rose-500 focus:ring-rose-500",
        indigo: "accent-indigo-500 focus:ring-indigo-500",
        violet: "accent-violet-500 focus:ring-violet-500",
        gold: "accent-yellow-400 focus:ring-yellow-400",
        white: "accent-white focus:ring-white",
        slate: "accent-slate-400 focus:ring-slate-400",
        none: "",
      },

      /* ---------------------- BORDER STYLES ---------------------- */
      borderStyle: {
        thin: "border",
        medium: "border-2",
        thick: "border-4",
        dashed: "border border-dashed",
        dotted: "border border-dotted",
        glowing: "border border-white/30 shadow-[0_0_20px_#fff5]",
      },

      /* ---------------------- BORDER RADIUS ---------------------- */
      radius: {
        none: "rounded-none",
        sm: "rounded-md",
        md: "rounded-lg",
        xl: "rounded-xl",
        full: "rounded-2xl",
      },

      /* ---------------------- SHADOW STRENGTH ---------------------- */
      shadow: {
        none: "shadow-none",
        sm: "shadow",
        md: "shadow-md",
        lg: "shadow-lg",
        xl: "shadow-xl",
        glow: "shadow-[0_0_30px_#ffffff40]",
      },

      /* ---------------------- DENSITY (Padding Influence) ---------------------- */
      density: {
        compact: "p-1",
        comfortable: "p-2",
        relaxed: "p-3",
        spacious: "p-4",
      },

      /* ---------------------- Motion / Open Animation ---------------------- */
      motion: {
        fade: "animate-in fade-in duration-200",
        scale: "animate-in zoom-in-75 duration-200",
        slideUp: "animate-in slide-in-from-bottom duration-200",
        slideDown: "animate-in slide-in-from-top duration-200",
        slideLeft: "animate-in slide-in-from-left duration-200",
        slideRight: "animate-in slide-in-from-right duration-200",
      },
    },

    defaultVariants: {
      theme: "default",
      size: "md",
      accent: "purple",
      borderStyle: "thin",
      radius: "xl",
      shadow: "md",
      density: "comfortable",
      motion: "scale",
    },
  }
);

/* =======================================================================
   📦 MAIN COMMAND COMPONENT
   =======================================================================*/
export type CommandProps = React.ComponentPropsWithoutRef<typeof CommandPrimitive> &
  VariantProps<typeof commandVariants>;

export const Command = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive>,
  CommandProps
>(({ className, ...props }, ref) => (
  <CommandPrimitive
    ref={ref}
    className={cn(commandVariants(props), className)}
    {...props}
  />
));
Command.displayName = "Command";

/* =======================================================================
   🏁 COMMAND DIALOG WRAPPER
   =======================================================================*/
export const CommandDialog = (props: CommandProps) => (
  <Dialog {...props}>
    <DialogContent className="overflow-hidden p-0 border-none shadow-2xl">
      <Command {...props}>{props.children}</Command>
    </DialogContent>
  </Dialog>
);

/* =======================================================================
   🔍 INPUT BOX
   =======================================================================*/
export const CommandInput = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Input>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Input>
>(({ className, ...props }, ref) => (
  <div className="flex items-center border-b px-3">
    <Search className="mr-2 h-4 w-4 opacity-50" />
    <CommandPrimitive.Input
      ref={ref}
      className={cn("h-12 w-full bg-transparent text-sm outline-none", className)}
      {...props}
    />
  </div>
));
CommandInput.displayName = "CommandInput";

/* ===== LIST, EMPTY, ITEM, SEPARATOR, GROUP, SHORTCUT (FULL) ===== */
export const CommandList = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.List>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.List ref={ref} className={cn("max-h-[420px] overflow-y-auto", className)} {...props} />
));
CommandList.displayName = "CommandList";

export const CommandEmpty = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Empty>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Empty>
>((props, ref) => <CommandPrimitive.Empty ref={ref} className="py-10 text-center text-sm opacity-60" {...props} />);
CommandEmpty.displayName = "CommandEmpty";

export const CommandGroup = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Group>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Group>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Group
    ref={ref}
    className={cn("px-3 py-2 text-sm [&_[cmdk-group-heading]]:mb-1", className)}
    {...props}
  />
));
CommandGroup.displayName = "CommandGroup";

export const CommandSeparator = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Separator ref={ref} className={cn("mx-1 my-2 h-px bg-border", className)} {...props} />
));
CommandSeparator.displayName = "CommandSeparator";

export const CommandItem = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Item>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Item
    ref={ref}
    className={cn(
      "flex w-full cursor-pointer items-center rounded-md px-2 py-2 text-sm outline-none",
      "data-[selected=true]:bg-accent data-[selected=true]:text-white",
      className
    )}
    {...props}
  />
));
CommandItem.displayName = "CommandItem";

export const CommandShortcut = (props: React.HTMLAttributes<HTMLSpanElement>) => (
  <span className="ml-auto text-xs opacity-60" {...props} />
);
CommandShortcut.displayName = "CommandShortcut";
