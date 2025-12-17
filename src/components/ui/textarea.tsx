// import * as React from "react";
// import { cn } from "@/lib/utils";

// export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

// const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(({ className, ...props }, ref) => {
//   return (
//     <textarea
//       ref={ref}
//       className={cn(
//         "flex min-h-[100px] w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-all duration-200 ease-in-out shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:shadow-lg hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 resize-y scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100",
//         className
//       )}
//       {...props}
//     />
//   );
// });

// Textarea.displayName = "Textarea";

// export { Textarea };

import * as React from "react";
import { cn } from "@/lib/utils";

type TextareaSize = "sm" | "md" | "lg";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  size?: TextareaSize;
}

const sizeClasses: Record<TextareaSize, string> = {
  sm: "px-3 py-2 text-sm min-h-[60px]",
  md: "px-4 py-3 text-sm min-h-[100px]",
  lg: "px-5 py-4 text-base min-h-[140px]",
};

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, size = "md", ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 shadow-sm transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 resize-y scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100",
          sizeClasses[size],
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };


