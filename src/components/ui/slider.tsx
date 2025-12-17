import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

type SliderVariants =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning"
  | "info";

type SliderSize = "sm" | "md" | "lg";
type SliderThickness = "thin" | "normal" | "thick";
type SliderRadius = "none" | "sm" | "md" | "full";

interface CustomSliderProps
  extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {
  variant?: SliderVariants;
  size?: SliderSize;
  thickness?: SliderThickness;
  radius?: SliderRadius;
  marks?: number[]; // optional tick marks
}

const variantColors: Record<SliderVariants, string> = {
  primary: "bg-primary border-primary",
  secondary: "bg-secondary border-secondary",
  success: "bg-green-500 border-green-600",
  danger: "bg-red-500 border-red-600",
  warning: "bg-yellow-500 border-yellow-600",
  info: "bg-blue-500 border-blue-600",
};

const sizes: Record<SliderSize, string> = {
  sm: "h-3",
  md: "h-4",
  lg: "h-5",
};

const thicknesses: Record<SliderThickness, string> = {
  thin: "h-1",
  normal: "h-2",
  thick: "h-3",
};

const radiusMap: Record<SliderRadius, string> = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  full: "rounded-full",
};

export const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  CustomSliderProps
>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      thickness = "normal",
      radius = "full",
      marks,
      ...props
    },
    ref
  ) => (
    <div className="w-full relative">
      <SliderPrimitive.Root
        ref={ref}
        className={cn("relative flex w-full items-center select-none", className)}
        {...props}
      >
        {/* Track */}
        <SliderPrimitive.Track
          className={cn(
            "relative w-full grow overflow-hidden bg-secondary",
            thicknesses[thickness],
            radiusMap[radius]
          )}
        >
          {/* Filled */}
          <SliderPrimitive.Range
            className={cn(
              "absolute h-full",
              variantColors[variant]
            )}
          />
        </SliderPrimitive.Track>

        {/* Thumb */}
        <SliderPrimitive.Thumb
          className={cn(
            "block rounded-full border-2 bg-background transition-colors",
            sizes[size],
            sizes[size],
            variantColors[variant],
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          )}
        />
      </SliderPrimitive.Root>

      {/* Marks (optional) */}
      {marks && marks.length > 0 && (
        <div className="absolute w-full top-full mt-1 flex justify-between text-xs text-muted-foreground">
          {marks.map((m, i) => (
            <span key={i} className="text-center w-5">
              {m}
            </span>
          ))}
        </div>
      )}
    </div>
  )
);

Slider.displayName = SliderPrimitive.Root.displayName;
export default Slider;




// #  Slider Component

//A Slider is a customizable, interactive input control for selecting numbers or ranges with visual
//  feedback,fully styleable, accessible, and responsive.

// #  1. Basic Usage

// ```tsx
// import { Slider } from '@/components/ui/slider';

// <Slider defaultValue={[50]} min={0} max={100} step={1} />
// ```

// * `defaultValue`: initial value (single or range)
// * `min` / `max`: range of values
// * `step`: step increments

// ---

// #  2. Variants (Color)

// | Variant   | Effect                          |
// | --------- | ------------------------------- |
// | primary   | bg-primary slider thumb & range |
// | secondary | bg-secondary                    |
// | success   | green slider                    |
// | danger    | red slider                      |
// | warning   | yellow slider                   |
// | info      | blue slider                     |

// ```tsx
// <Slider variant="success" />
// ```

// ---

// #  3. Size Variants (Thumb & Track)

// | Size | Thumb / Track    |
// | ---- | ---------------- |
// | sm   | small            |
// | md   | medium (default) |
// | lg   | large            |

// ```tsx
// <Slider size="lg" />
// ```

// ---

// #  4. Track Thickness

// | Thickness | Track Height |
// | --------- | ------------ |
// | thin      | 1px          |
// | normal    | 2px          |
// | thick     | 3px          |

// ```tsx
// <Slider thickness="thick" />
// ```

// ---

// #  5. Radius Variants

// | Radius | Style                   |
// | ------ | ----------------------- |
// | none   | square                  |
// | sm     | slightly rounded        |
// | md     | medium rounded          |
// | full   | fully rounded (default) |

// ```tsx
// <Slider radius="md" />
// ```

// ---

// #  6. Marks (Tick Indicators)

// ```tsx
// <Slider marks={[0, 25, 50, 75, 100]} />
// ```

// * Marks are optional labels/ticks below the track

// ---

// #  7. Disabled Slider

// ```tsx
// <Slider disabled defaultValue={[50]} />
// ```

// * Disables user interaction
// * Automatically adjusts opacity

// ---

// #  8. Range Slider (2 thumbs)

// ```tsx
// <Slider defaultValue={[20, 80]} min={0} max={100} />
// ```

// * Allows selecting a range (min & max)

// ---

// #  9. Example – Full Custom Slider

// ```tsx
// <Slider
//   defaultValue={[40]}
//   min={0}
//   max={100}
//   step={5}
//   variant="info"
//   size="lg"
//   thickness="thick"
//   radius="full"
//   marks={[0, 25, 50, 75, 100]}
// />
// ```

// ---

// #  10. Tailwind Classes Used

// * `bg-*` → track color
// * `h-*` → track/height
// * `w-*` → thumb size
// * `rounded-*` → track/ thumb radius
// * `border-*` → thumb border color
// * `focus-visible:ring-*` → focus state for accessibility

// ---



// #  11. Key Props

// | Prop         | Type     | Default | Description            |
// | ------------ | -------- | ------- | ---------------------- |
// | defaultValue | number[] | [0]     | Initial value(s)       |
// | min          | number   | 0       | Minimum value          |
// | max          | number   | 100     | Maximum value          |
// | step         | number   | 1       | Step increment         |
// | disabled     | boolean  | false   | Disable slider         |
// | variant      | string   | primary | Color variant          |
// | size         | string   | md      | Thumb/track size       |
// | thickness    | string   | normal  | Track thickness        |
// | radius       | string   | full    | Track & thumb radius   |
// | marks        | number[] | []      | Tick marks below track |

// ---

