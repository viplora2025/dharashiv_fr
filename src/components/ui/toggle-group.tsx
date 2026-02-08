// import * as React from "react";
// import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
// import { type VariantProps } from "class-variance-authority";

// import { cn } from "@/lib/utils";
// import { toggleVariants } from "@/components/ui/Toggle"; // lowercase path — important!

// type ToggleContextType = Partial<VariantProps<typeof toggleVariants>> | undefined;

// const ToggleGroupContext = React.createContext<ToggleContextType>(undefined);

// const ToggleGroup = React.forwardRef<
//   React.ElementRef<typeof ToggleGroupPrimitive.Root>,
//   React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root> & VariantProps<typeof toggleVariants>
// >(({ className, variant, size, children, ...props }, ref) => {
//   const contextValue = React.useMemo(() => ({ variant, size }), [variant, size]);

//   return (
//     <ToggleGroupPrimitive.Root
//       ref={ref}
//       className={cn("flex items-center justify-center gap-1", className)}
//       {...props}
//     >
//       <ToggleGroupContext.Provider value={contextValue}>
//         {children}
//       </ToggleGroupContext.Provider>
//     </ToggleGroupPrimitive.Root>
//   );
// });

// ToggleGroup.displayName = "ToggleGroup";

// const ToggleGroupItem = React.forwardRef<
//   React.ElementRef<typeof ToggleGroupPrimitive.Item>,
//   React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item> & VariantProps<typeof toggleVariants>
// >(({ className, children, variant, size, ...props }, ref) => {
//   const context = React.useContext(ToggleGroupContext);

//   // Child props should override context values if provided
//   const finalVariant = variant ?? context?.variant;
//   const finalSize = size ?? context?.size;

//   return (
//     <ToggleGroupPrimitive.Item
//       ref={ref}
//       className={cn(
//         toggleVariants({
//           variant: finalVariant,
//           size: finalSize,
//         }),
//         className
//       )}
//       {...props}
//     >
//       {children}
//     </ToggleGroupPrimitive.Item>
//   );
// });

// ToggleGroupItem.displayName = "ToggleGroupItem";

// export { ToggleGroup, ToggleGroupItem };

// src/components/ui/ToggleGroup.tsx
import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const toggleGroupVariants = cva(
  "inline-flex rounded-md bg-gray-100 p-1",
  {
    variants: {
      variant: {
        default: "bg-gray-100",
        outline: "border border-gray-300 bg-white",
      },
      size: {
        sm: "h-8 w-8",
        md: "h-10 w-10",
        lg: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

const toggleItemVariants = cva(
  "inline-flex items-center justify-center rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-white hover:bg-blue-100 data-[state=on]:bg-blue-500 data-[state=on]:text-white",
        outline: "border border-gray-300 hover:bg-gray-100 data-[state=on]:bg-blue-500 data-[state=on]:text-white",
      },
      size: {
        sm: "h-8 w-8 text-xs",
        md: "h-10 w-10 text-sm",
        lg: "h-12 w-12 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
);

export type ToggleGroupProps = React.ComponentPropsWithoutRef<
  typeof ToggleGroupPrimitive.Root
> &
  VariantProps<typeof toggleGroupVariants>;

export type ToggleItemProps = React.ComponentPropsWithoutRef<
  typeof ToggleGroupPrimitive.Item
> &
  VariantProps<typeof toggleItemVariants>;

export const ToggleGroup = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitive.Root>,
  ToggleGroupProps
>(({ className, variant, size, ...props }, ref) => (
  <ToggleGroupPrimitive.Root
    ref={ref}
    className={cn(toggleGroupVariants({ variant, size, className }))}
    {...props}
  />
));

export const ToggleItem = React.forwardRef<
  React.ElementRef<typeof ToggleGroupPrimitive.Item>,
  ToggleItemProps
>(({ className, variant, size, ...props }, ref) => (
  <ToggleGroupPrimitive.Item
    ref={ref}
    className={cn(toggleItemVariants({ variant, size, className }))}
    {...props}
  />
));

ToggleGroup.displayName = "ToggleGroup";
ToggleItem.displayName = "ToggleItem";
