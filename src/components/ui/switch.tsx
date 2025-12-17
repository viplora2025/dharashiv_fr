
import * as React from "react";
import * as SwitchPrimitives from "@radix-ui/react-switch";
import { cn } from "@/lib/utils";

type SwitchVariant = "blue" | "red" | "green" | "purple" | "yellow";
type SwitchSize = "sm" | "md" | "lg";

interface SwitchProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>,
    "onCheckedChange"
  > {
  variant?: SwitchVariant;
  colorClass?: string; // any Tailwind bg-* class (overrides variant)
  size?: SwitchSize; // small, medium (default), large
  thumbClass?: string; // extra classes for the thumb
  onCheckedChange?: (checked: boolean) => void;
}

const VARIANT_BG: Record<SwitchVariant, string> = {
  blue: "bg-blue-500",
  red: "bg-red-500",
  green: "bg-green-500",
  purple: "bg-purple-500",
  yellow: "bg-yellow-500",
};

// size maps: root sizes, thumb sizes, translate distance (tailwind translate-x-N)
const SIZE_MAP: Record<
  SwitchSize,
  { root: string; thumb: string; translateOn: string; translateOff: string }
> = {
  sm: {
    root: "h-5 w-10",
    thumb: "h-4 w-4",
    translateOn: "translate-x-5",
    translateOff: "translate-x-0",
  },
  md: {
    root: "h-6 w-12",
    thumb: "h-5 w-5",
    translateOn: "translate-x-6",
    translateOff: "translate-x-0",
  },
  lg: {
    root: "h-8 w-16",
    thumb: "h-7 w-7",
    translateOn: "translate-x-8",
    translateOff: "translate-x-0",
  },
};

const Switch = React.forwardRef<React.ElementRef<typeof SwitchPrimitives.Root>, SwitchProps>(
  ({ className, variant = "blue", colorClass, size = "md", thumbClass, onCheckedChange, ...props }, ref) => {
    const isControlled = typeof props.checked !== "undefined";

    const [internalChecked, setInternalChecked] = React.useState<boolean>(() => !!props.defaultChecked);

    const isChecked = isControlled ? !!props.checked : internalChecked;

    const handleCheckedChange = (value: boolean) => {
      if (!isControlled) setInternalChecked(value);
      onCheckedChange?.(value);
    };

    const chosenBg = colorClass ?? VARIANT_BG[variant];
    const sizeCfg = SIZE_MAP[size];

    return (
      <SwitchPrimitives.Root
        ref={ref}
        {...props}
        checked={isControlled ? props.checked : undefined}
        onCheckedChange={handleCheckedChange}
        className={cn(
          // base
          "inline-flex items-center rounded-full border-2 border-transparent transition-all duration-300 cursor-pointer",
          // size
          sizeCfg.root,
          // bg when checked or fallback
          isChecked ? chosenBg : "bg-gray-300",
          // focus ring (keeps blue ring default — can be overridden via className)
          "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
      >
        <SwitchPrimitives.Thumb
          className={cn(
            // size for thumb
            "block rounded-full bg-white shadow-md transition-transform duration-300 ease-in-out",
            sizeCfg.thumb,
            // translate depending on checked state (explicit classes)
            isChecked ? sizeCfg.translateOn : sizeCfg.translateOff,
            // allow custom thumb classes
            thumbClass
          )}
        />
      </SwitchPrimitives.Root>
    );
  }
);

Switch.displayName = "Switch";

export { Switch };
// variants
// colou
//✔ Unlimited color options
// <Switch colorClass="bg-yellow-500" /> -> this is class name

//size
// <Switch size="sm" />
{/* <Switch size="md" />
<Switch size="lg" /> */}

