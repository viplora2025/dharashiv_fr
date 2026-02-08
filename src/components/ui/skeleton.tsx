import { cn } from "@/lib/utils";

type SkeletonVariant =
  | "gray"
  | "blue"
  | "red"
  | "green"
  | "yellow"
  | "purple"
  | "custom";

type SkeletonShape =
  | "rectangle"
  | "circle"
  | "square"
  | "pill"
  | "rounded";

type SkeletonSize = "sm" | "md" | "lg";

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  customColorClass?: string; // for custom color
  shape?: SkeletonShape;
  size?: SkeletonSize;        // new: predefined sizes
}

const VARIANT_COLORS: Record<Exclude<SkeletonVariant, "custom">, string> = {
  gray: "bg-gray-300",
  blue: "bg-blue-300",
  red: "bg-red-300",
  green: "bg-green-300",
  yellow: "bg-yellow-300",
  purple: "bg-purple-300",
};

const SHAPE_CLASSES: Record<SkeletonShape, string> = {
  rectangle: "rounded-md",
  circle: "rounded-full",
  square: "rounded-none",
  pill: "rounded-full",
  rounded: "rounded-lg",
};

const SIZE_CLASSES: Record<SkeletonSize, string> = {
  sm: "h-4 w-20",
  md: "h-6 w-32",
  lg: "h-8 w-48",
};

function Skeleton({
  variant = "gray",
  customColorClass,
  shape = "rectangle",
  size = "md",
  className,
  ...props
}: SkeletonProps) {
  const colorClass =
    variant === "custom"
      ? customColorClass || "bg-gray-300"
      : VARIANT_COLORS[variant];

  const shapeClass = SHAPE_CLASSES[shape];
  const sizeClass = SIZE_CLASSES[size];

  return (
    <div
      className={cn(
        "animate-pulse",
        colorClass,
        shapeClass,
        sizeClass,
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };


//VARIANTS
// Component Features:

// Shapes: rectangle, circle, pill, square, rounded

// Sizes: sm, md, lg (with optional custom width/height)

// Variants: gray, blue, red, green, yellow, purple, or any custom Tailwind color

// Animation: pulsing effect (animate-pulse)

// Custom Colors: variant="custom" + customColorClass="bg-..."



// take the class like this
{/* <Skeleton shape="rectangle" size="sm" />
<Skeleton shape="rectangle" size="md" variant="blue" />
<Skeleton shape="rectangle" size="lg" variant="custom" customColorClass="bg-amber-400" /> */}



