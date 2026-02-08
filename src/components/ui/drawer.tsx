"use client";

import * as React from "react";
import { Drawer as DrawerPrimitive } from "vaul";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// ============================================================
// 🔥 Drawer Variants (Position + Size + Overlay Style)
// ============================================================

const drawerVariants = cva(
  "fixed z-50 flex flex-col rounded-t-[14px] bg-background border shadow-xl transition-all duration-300",
  {
    variants: {
      side: {
        bottom: "inset-x-0 bottom-0 rounded-t-[14px] border-t",
        top: "inset-x-0 top-0 rounded-b-[14px] border-b",
        left: "left-0 top-0 bottom-0 w-[300px] rounded-r-[14px] border-r",
        right: "right-0 top-0 bottom-0 w-[300px] rounded-l-[14px] border-l",
      },
      size: {
        sm: "h-[30%] max-h-[350px]",
        md: "h-[50%] max-h-[500px]",
        lg: "h-[80%] max-h-[750px]",
        full: "h-screen rounded-none",
      },
      overlay: {
        soft: "bg-black/40 backdrop-blur-sm",
        dark: "bg-black/80",
        invisible: "bg-transparent pointer-events-none",
      },
    },
    defaultVariants: {
      side: "bottom",
      size: "md",
      overlay: "dark",
    },
  }
);

// ============================================================
// ROOT
// ============================================================

const Drawer = ({
  shouldScaleBackground = true,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Root>) => (
  <DrawerPrimitive.Root shouldScaleBackground={shouldScaleBackground} {...props} />
);
Drawer.displayName = "Drawer";

// ============================================================
// TRIGGER + PORTAL + CLOSE
// ============================================================

const DrawerTrigger = DrawerPrimitive.Trigger;
const DrawerPortal = DrawerPrimitive.Portal;
const DrawerClose = DrawerPrimitive.Close;

// ============================================================
// 🔥 Overlay With Variant Styles
// ============================================================

const DrawerOverlay = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Overlay> &
    VariantProps<typeof drawerVariants>
>(({ className, overlay, ...props }, ref) => (
  <DrawerPrimitive.Overlay
    ref={ref}
    className={cn(
      drawerVariants({ overlay }),
      "fixed inset-0 z-[40]",
      className
    )}
    {...props}
  />
));
DrawerOverlay.displayName = "DrawerOverlay";

// ============================================================
// 🔥 Content + Variants
// ============================================================

const DrawerContent = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Content> &
    VariantProps<typeof drawerVariants>
>(({ className, children, side, size, ...props }, ref) => (
  <DrawerPortal>
    <DrawerOverlay />

    <DrawerPrimitive.Content
      ref={ref}
      className={cn(
        drawerVariants({ side, size }),
        "z-[50] p-4 flex gap-4",
        className
      )}
      {...props}
    >
      {/* Draggable Handle */}
      {side === "bottom" || side === "top" ? (
        <div className="mx-auto h-1.5 w-[100px] rounded-full bg-muted" />
      ) : null}

      {children}
    </DrawerPrimitive.Content>
  </DrawerPortal>
));
DrawerContent.displayName = "DrawerContent";

// ============================================================
// HEADER / FOOTER / TITLE / DESCRIPTION
// ============================================================

const DrawerHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("grid gap-1.5 px-4 pt-2 text-center sm:text-left", className)} {...props} />
);

const DrawerFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("mt-auto flex flex-col gap-3 p-4", className)} {...props} />
);

const DrawerTitle = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DrawerPrimitive.Title ref={ref} className={cn("text-xl font-semibold", className)} {...props} />
));

const DrawerDescription = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DrawerPrimitive.Description ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
));

// ============================================================
// EXPORT
// ============================================================

export {
  Drawer,
  DrawerTrigger,
  DrawerPortal,
  DrawerOverlay,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
};
