;


// src/components/ui/radio-group.tsx
import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";

// Sizes for radio buttons
const sizeMap = {
  small: { outer: "w-4 h-4", inner: "w-1.5 h-1.5" },
  normal: { outer: "w-5 h-5", inner: "w-2.5 h-2.5" },
  large: { outer: "w-6 h-6", inner: "w-3 h-3" },
} as const;

// Extended Tailwind color map for named colors
const tailwindColors: Record<string, string> = {
  blue: "data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 data-[state=checked]:ring-blue-200",
  red: "data-[state=checked]:border-red-600 data-[state=checked]:bg-red-600 data-[state=checked]:ring-red-200",
  green: "data-[state=checked]:border-green-600 data-[state=checked]:bg-green-600 data-[state=checked]:ring-green-200",
  yellow: "data-[state=checked]:border-yellow-600 data-[state=checked]:bg-yellow-600 data-[state=checked]:ring-yellow-200",
  purple: "data-[state=checked]:border-purple-600 data-[state=checked]:bg-purple-600 data-[state=checked]:ring-purple-200",
  pink: "data-[state=checked]:border-pink-600 data-[state=checked]:bg-pink-600 data-[state=checked]:ring-pink-200",
  indigo: "data-[state=checked]:border-indigo-600 data-[state=checked]:bg-indigo-600 data-[state=checked]:ring-indigo-200",
  orange: "data-[state=checked]:border-orange-600 data-[state=checked]:bg-orange-600 data-[state=checked]:ring-orange-200",
  teal: "data-[state=checked]:border-teal-600 data-[state=checked]:bg-teal-600 data-[state=checked]:ring-teal-200",
};

// Check if string is hex
const isHex = (v?: string) => !!v && /^#([0-9A-F]{3}|[0-9A-F]{6})$/i.test(v || "");

// Export the RadioGroup container
export const RadioGroup = RadioGroupPrimitive.Root;

// RadioGroupItem component
export const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item> & {
    variantColor?: string; // Tailwind color name or hex
    size?: keyof typeof sizeMap;
    className?: string;
  }
>(({ variantColor = "blue", size = "normal", className, ...props }, ref) => {
  const sizes = sizeMap[size];
  const hex = isHex(variantColor);

  // Tailwind classes for named colors
  const twClasses = !hex && variantColor ? tailwindColors[variantColor] : "";

  // Inline styles for hex colors
  const outerStyle = hex ? { borderColor: variantColor } : undefined;
  const indicatorStyle = hex ? { backgroundColor: variantColor } : undefined;

  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      {...props}
      className={[
        "rounded-full flex items-center justify-center border-2 border-gray-400",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ring",
        sizes.outer,
        twClasses,
        className || "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={outerStyle}
    >
      <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
        <span
          className={`block rounded-full ${sizes.inner}`}
          style={indicatorStyle}
          aria-hidden
        />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
});

RadioGroupItem.displayName = "RadioGroupItem";



//features

// Custom Border & Tick Colors (Tailwind or Hex)

//  Multiple Sizes: small, normal, large
//  Inline style for Hex colors
// use class like this  ->RadioGroupItem value="option1" variantColor="blue" size="small"/>