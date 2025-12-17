import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils";

const alertVariants = cva(
  "relative w-full rounded-lg border p-4 transition-all [&>svg~*]:pl-7 \n   [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 \n   [&>svg]:top-4 [&>svg]:text-foreground",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground border-border",

        destructive:
          "bg-red-50 text-red-700 border-red-300 dark:bg-red-900/20 dark:text-red-400 \n           dark:border-red-800 [&>svg]:text-red-600 dark:[&>svg]:text-red-400",

        success:
          "bg-green-50 text-green-700 border-green-300 dark:bg-green-900/20 dark:text-green-400\n           dark:border-green-800 [&>svg]:text-green-600 dark:[&>svg]:text-green-400",

        info:
          "bg-blue-50 text-blue-700 border-blue-300 dark:bg-blue-900/20 dark:text-blue-400\n           dark:border-blue-800 [&>svg]:text-blue-600 dark:[&>svg]:text-blue-400",

        warning:
          "bg-yellow-50 text-yellow-700 border-yellow-300 dark:bg-yellow-900/20 dark:text-yellow-400 \n           dark:border-yellow-800 [&>svg]:text-yellow-600 dark:[&>svg]:text-yellow-400",

        purple:
          "bg-purple-50 text-purple-700 border-purple-300 dark:bg-purple-900/20 dark:text-purple-400 \n           dark:border-purple-800 [&>svg]:text-purple-600 dark:[&>svg]:text-purple-400",

        muted:
          "bg-muted text-foreground border-border opacity-90",

        outline:
          "bg-transparent border-2 border-foreground/20 text-foreground dark:border-foreground/30",

        soft:
          "bg-gray-100 text-gray-800 border-gray-300 dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700",

        gradient:
          "bg-gradient-to-r from-purple-500/15 to-pink-500/15 border-purple-300 text-purple-700 \n           dark:from-purple-700/20 dark:to-pink-700/20 dark:text-purple-300 dark:border-purple-800",

        elevated:
          "bg-white dark:bg-gray-900 text-foreground border border-gray-200 shadow-md dark:border-gray-700",

        dark:
          "bg-black text-white border-gray-800 [&>svg]:text-white",

        light:
          "bg-white text-black border-gray-300 [&>svg]:text-gray-700 dark:bg-gray-100",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface AlertProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof alertVariants> {}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      role="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    />
  )
)
Alert.displayName = "Alert"

export const AlertTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h5
    ref={ref}
    className={cn("mb-1 font-medium leading-none tracking-tight", className)}
    {...props}
  />
))
AlertTitle.displayName = "AlertTitle"

export const AlertDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-sm [&_p]:leading-relaxed", className)}
    {...props}
  />
))
AlertDescription.displayName = "AlertDescription"