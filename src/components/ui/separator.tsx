import * as React from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";
import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";

// CVA Variants
const separatorVariants = cva("", {
  variants: {
    orientation: {
      horizontal: "w-full",
      vertical: "h-full",
    },
    color: {
      default: "bg-border",
      blue: "bg-blue-500",
      red: "bg-red-500",
      green: "bg-green-500",
      yellow: "bg-yellow-500",
      purple: "bg-purple-500",
      gray: "bg-gray-300",
    },
    thickness: {
      thin: "",
      medium: "",
      thick: "",
    },
    styleType: {
      line: "",
      dots: "bg-transparent [background-image:radial-gradient(currentColor, currentColor)] [background-size:4px_4px] [background-repeat:repeat-x]",
    },
  },
  defaultVariants: {
    orientation: "horizontal",
    color: "default",
    thickness: "thin",
    styleType: "line",
  },
});

// Separator Props
interface SeparatorProps extends React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root> {
  orientation?: "horizontal" | "vertical";
  variantColor?: "default" | "blue" | "red" | "green" | "yellow" | "purple" | "gray";
  thickness?: "thin" | "medium" | "thick";
  styleType?: "line" | "dots";
  decorative?: boolean;
}

// Separator Component
const Separator = React.forwardRef<React.ElementRef<typeof SeparatorPrimitive.Root>, SeparatorProps>(
  ({ className, orientation = "horizontal", variantColor = "default", thickness = "thin", styleType = "line", decorative = true, ...props }, ref) => {
    // Compute thickness classes
    let sizeClass = "";
    if (orientation === "horizontal") {
      sizeClass =
        thickness === "thin" ? "h-[1px]" : thickness === "medium" ? "h-[2px]" : "h-[4px]";
    } else {
      sizeClass =
        thickness === "thin" ? "w-[1px]" : thickness === "medium" ? "w-[2px]" : "w-[4px]";
    }

    // Base color for line style
    const baseColor = styleType === "line" ? `bg-${variantColor}-500` : "";

    return (
      <SeparatorPrimitive.Root
        ref={ref}
        decorative={decorative}
        orientation={orientation}
        className={cn(
          separatorVariants({ orientation, color: variantColor, thickness, styleType }),
          sizeClass,
          baseColor,
          className
        )}
        {...props}
      />
    );
  }
);

Separator.displayName = SeparatorPrimitive.Root.displayName;

export { Separator };



// 1.Orientation

// horizontal ✅ (full width)

// vertical ✅ (full height)

// 2. Variant Colors

// default (gray border)

// blue

// red

// green

// yellow

// purple

// gray

// 3. Thickness

// thin

// Horizontal: h-[1px]

// Vertical: w-[1px]

// medium

// Horizontal: h-[2px]

// Vertical: w-[2px]

// thick

// Horizontal: h-[4px]

// Vertical: w-[4px]

// 4. Style Type

// line (solid line)

// dots (dotted line using radial-gradient)



//Example to take classes in this like
// 1.Horizontal blue thick solid
// <div class="w-full h-[4px] bg-blue-500"></div>

//2.Vertical red medium dotted
//<div class="h-full w-[2px] bg-transparent text-red-500 [background-image:radial-gradient(currentCol