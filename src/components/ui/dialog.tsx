import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

/* ────────────────────────────── ROOT EXPORTS ────────────────────────────── */
export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogPortal = DialogPrimitive.Portal;
export const DialogClose = DialogPrimitive.Close;
export const DialogTitle = DialogPrimitive.Title;
export const DialogDescription = DialogPrimitive.Description;

/* ───────────── OVERLAY ───────────── */
export const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 bg-black/70 backdrop-blur-sm z-40",
      "data-[state=open]:animate-fade-in data-[state=closed]:animate-fade-out",
      className
    )}
    {...props}
  />
));
DialogOverlay.displayName = "DialogOverlay";


/* ───────────── MAIN CONTENT BOX — ALL VARIANTS ADDED ───────────── */
export const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    /** UI VARIANTS */
    variant?:
      | "default"
      | "glass"
      | "dark"
      | "success"
      | "danger"
      | "warning"
      | "info"
      | "neon"
      | "gradientBlue"
      | "gradientPink"
      | "premiumGold";

    /** SIZE */
    size?: "xs" | "sm" | "md" | "lg" | "xl" | "full";

    /** SHAPE */
    radius?: "sm" | "md" | "lg" | "xl" | "full";

    /** SHADOW */
    shadow?: "none" | "soft" | "medium" | "strong";
  }
>(
  (
    {
      children,
      className,
      variant = "default",
      size = "md",
      radius = "lg",
      shadow = "medium",
      ...props
    },
    ref
  ) => (
    <DialogPortal>
      <DialogOverlay />

      <DialogPrimitive.Content
        ref={ref}
        {...props}
        className={cn(
          "fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
          "z-50 w-[92%] p-6 border backdrop-blur-md transition-all",
          "data-[state=open]:animate-zoom-in data-[state=closed]:animate-zoom-out",

          /* ───── SIZE ───── */
          size === "xs" && "max-w-xs",
          size === "sm" && "max-w-sm",
          size === "md" && "max-w-md",
          size === "lg" && "max-w-lg",
          size === "xl" && "max-w-3xl",
          size === "full" && "w-full h-full rounded-none",

          /* ───── RADIUS ───── */
          radius === "sm" && "rounded-md",
          radius === "md" && "rounded-lg",
          radius === "lg" && "rounded-xl",
          radius === "xl" && "rounded-3xl",
          radius === "full" && "rounded-[32px]",

          /* ───── SHADOW ───── */
          shadow === "none" && "shadow-none",
          shadow === "soft" && "shadow-md",
          shadow === "medium" && "shadow-xl",
          shadow === "strong" && "shadow-2xl shadow-black/70",

          /* ───── VARIANTS ───── */
          variant === "default" && "bg-white text-black",
          variant === "glass" && "bg-white/20 backdrop-blur-xl border-white/30 text-white shadow-xl",
          variant === "dark" && "bg-neutral-900 text-white border-neutral-700 shadow-xl",
          variant === "success" && "bg-green-50 text-green-800 border-green-300",
          variant === "danger" && "bg-red-50 text-red-700 border-red-300",
          variant === "warning" && "bg-orange-50 text-orange-700 border-orange-300",
          variant === "info" && "bg-blue-50 text-blue-700 border-blue-300",
          variant === "neon" &&
            "bg-black text-lime-400 shadow-[0_0_20px_#39FF14] border-lime-400",
          variant === "gradientBlue" &&
            "bg-gradient-to-br from-blue-600 to-cyan-400 text-white border-0 shadow-2xl",
          variant === "gradientPink" &&
            "bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 text-white shadow-xl",
          variant === "premiumGold" &&
            "bg-gradient-to-br from-amber-200 to-yellow-400 text-black border-yellow-600 shadow-[0_0_25px_gold]",

          className
        )}
      >
        {children}

        {/* CLOSE BUTTON */}
        <DialogPrimitive.Close className="absolute right-4 top-4 opacity-60 hover:opacity-100">
          <X className="w-5 h-5" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPortal>
  )
);
DialogContent.displayName = "DialogContent";


/* ───────────── Sub Components ───────────── */
export const DialogHeader = ({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("mb-3 space-y-1.5 text-left", className)} {...p} />
);
export const DialogFooter = ({ className, ...p }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("mt-6 flex gap-3 justify-end", className)} {...p} />
);
