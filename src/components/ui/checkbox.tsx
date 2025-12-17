import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { cva, type VariantProps } from "class-variance-authority";
import {
  Check,
  ShieldCheck,
  X,
  Heart,
  Star,
  ThumbsUp,
  Smile,
  Sparkles,
  Moon,
  Sun,
  ShieldAlert,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ----------------------------------------------------------
   ALL POSSIBLE CHECKBOX VARIANTS — 30+ VARIETIES 🔥
-----------------------------------------------------------*/
const checkboxVariants = cva(
  "peer shrink-0 flex items-center justify-center transition-all duration-200 select-none",
  {
    variants: {
      variant: {
        /* Basic UI */
        default: "border border-primary rounded-sm",
        outline: "border-2 border-gray-600 rounded-sm hover:border-primary",
        ghost: "border border-transparent hover:border-primary/60",
        solid: "bg-primary text-primary-foreground border-none",

        /* Status Types */
        success: "border-green-600 data-[state=checked]:bg-green-600 text-white",
        danger: "border-red-600 data-[state=checked]:bg-red-600 text-white",
        warning:
          "border-yellow-500 data-[state=checked]:bg-yellow-400 text-black",
        info: "border-blue-400 data-[state=checked]:bg-blue-500 text-white",

        /* Premium UI */
        soft: "bg-muted/60 hover:bg-muted border border-gray-300 rounded-md",
        subtle:
          "bg-gray-200 text-gray-900 dark:bg-neutral-700 rounded-md border-none",
        glass:
          "backdrop-blur-xl bg-white/10 border border-white/30 shadow-lg text-white rounded-md",
        frosted:
          "bg-white/20 border border-white/40 shadow-sm backdrop-blur-md rounded-md",
        gradient:
          "bg-gradient-to-r from-purple-600 to-blue-600 text-white border-none shadow-md rounded-md",
        neon:
          "border border-purple-500 shadow-[0_0_10px_#d946ef] hover:shadow-[0_0_18px_#c084fc] text-white rounded-md",
        glow:
          "border border-blue-400 shadow-[0_0_12px_#60a5fa] data-[state=checked]:bg-blue-500 text-white rounded-md",
        pulse:
          "border border-pink-500 data-[state=checked]:animate-pulse bg-pink-500 text-white rounded-md",

        /* Shapes */
        circle: "rounded-full border border-primary",
        pill: "rounded-full border border-primary shadow-sm",
        square: "rounded-none border border-gray-500",
        tile: "rounded-sm border border-gray-400 shadow-sm hover:shadow-md",

        /* UI Framework Inspired */
        ios:
          "rounded-full border border-gray-400 bg-white data-[state=checked]:bg-green-500",
        material:
          "rounded-sm border border-gray-400 bg-white data-[state=checked]:bg-blue-600 text-white",
        win11:
          "rounded-md bg-neutral-200 hover:bg-neutral-300 dark:bg-neutral-700 border-none",
        minimal:
          "border border-gray-400 bg-transparent hover:bg-gray-100 rounded-sm",

        /* Decorative */
        emoji: "rounded-md border border-gray-300 text-xl",
        heartBox:
          "rounded-md border border-pink-500 data-[state=checked]:bg-pink-500 text-white",
        starBox:
          "rounded-md border border-yellow-500 data-[state=checked]:bg-yellow-400 text-black",
        luxe:
          "border border-amber-400 shadow-[0_0_15px_#facc15] text-amber-200 rounded-md",
        metallic:
          "border border-gray-400 bg-gradient-to-b from-slate-200 to-slate-400 shadow-inner rounded-md",

        /* Hybrid (Switch Inspired) */
        toggleSoft:
          "rounded-full bg-gray-200 hover:bg-gray-300 data-[state=checked]:bg-blue-500",
        toggleNeon:
          "rounded-full border border-purple-500 shadow-[0_0_10px_#c084fc] data-[state=checked]:bg-purple-600",

        /* Outlined UI */
        dashed: "border border-dashed border-gray-400 rounded-sm",
        dotted: "border border-dotted border-gray-400 rounded-sm",
        thick: "border-4 border-primary/80 rounded-sm",
      },

      /* Sizing */
      size: {
        sm: "h-4 w-4",
        md: "h-5 w-5",
        lg: "h-7 w-7",
        xl: "h-10 w-10",
      },
    },

    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

/* ----------------------------------------------------------
   ICON PACK — user can change icons easily 🧩
-----------------------------------------------------------*/
const icons = {
  check: <Check className="h-4 w-4" />,
  cross: <X className="h-4 w-4" />,
  heart: <Heart className="h-4 w-4" />,
  star: <Star className="h-4 w-4" />,
  shield: <ShieldCheck className="h-4 w-4" />,
  danger: <ShieldAlert className="h-4 w-4" />,
  like: <ThumbsUp className="h-4 w-4" />,
  sparkle: <Sparkles className="h-4 w-4" />,
  smile: <Smile className="h-4 w-4" />,
  moon: <Moon className="h-4 w-4" />,
  sun: <Sun className="h-4 w-4" />,
};

/* ----------------------------------------------------------
   COMPONENT
-----------------------------------------------------------*/
export interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>,
    VariantProps<typeof checkboxVariants> {
  icon?:
    | "check"
    | "cross"
    | "heart"
    | "star"
    | "shield"
    | "danger"
    | "like"
    | "sparkle"
    | "smile"
    | "moon"
    | "sun";
}

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, variant, icon = "check", size, ...props }, ref) => (
  <CheckboxPrimitive.Root
    ref={ref}
    className={cn(
      checkboxVariants({ variant, size }),
      "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator className="flex items-center justify-center">
      {icons[icon]}
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
));
Checkbox.displayName = "Checkbox";

export { Checkbox, checkboxVariants };
