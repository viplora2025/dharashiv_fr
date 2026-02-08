// import * as React from "react";
// import * as TogglePrimitive from "@radix-ui/react-toggle";
// import { cva, type VariantProps } from "class-variance-authority";
// import { cn } from "@/lib/utils";

// export const toggleVariants = cva(
//   "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
//   {
//     variants: {
//       variant: {
//         default: "bg-transparent hover:bg-muted",
//         outline: "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground",
//       },
//       size: {
//         default: "h-10 px-3",
//         sm: "h-9 px-2.5",
//         lg: "h-11 px-5",
//       },
//     },
//     defaultVariants: {
//       variant: "default",
//       size: "default",
//     },
//   }
// );

// interface SmartToggleProps extends React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root>, VariantProps<typeof toggleVariants> {}

// export const Toggle = React.forwardRef<React.ElementRef<typeof TogglePrimitive.Root>, SmartToggleProps>(({ className, size, ...props }, ref) => {
//   const [isOutline, setIsOutline] = React.useState(false);
//   return (
//     <TogglePrimitive.Root
//       ref={ref}
//       onClick={() => setIsOutline((p) => !p)}
//       className={cn(toggleVariants({ variant: isOutline ? "outline" : "default", size }), className)}
//       {...props}
//     >
//       {isOutline ? "OFF" : "ON"}
//     </TogglePrimitive.Root>
//   );
// });

// Toggle.displayName = "Toggle";


// src/components/ui/Toggle.tsx
import * as React from "react";
import * as TogglePrimitive from "@radix-ui/react-toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const toggleVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-blue-500 text-white hover:bg-blue-600",
        outline: "border border-gray-300 bg-white hover:bg-gray-100",
      },
      size: {
        sm: "h-8 px-2 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

const Toggle = React.forwardRef<
  React.ElementRef<typeof TogglePrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants> & {
    onIcon?: React.ReactNode;
    offIcon?: React.ReactNode;
  }
>(({ className, variant, size, onIcon, offIcon, ...props }, ref) => (
  <TogglePrimitive.Root
    ref={ref}
    className={cn(toggleVariants({ variant, size, className }))}
    {...props}
  >
    {props["aria-pressed"] ? onIcon : offIcon}
  </TogglePrimitive.Root>
));

Toggle.displayName = "Toggle";

export { Toggle, toggleVariants };
