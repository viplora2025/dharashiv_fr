// // "use client";

// // import React from "react";
// // import { useTheme } from "next-themes";
// // import { Toaster as Sonner, toast as sonnerToast } from "sonner";

// // // Allowed Sonner theme types
// // type SonnerTheme = "system" | "light" | "dark";

// // export const Toaster = () => {
// //   const { theme } = useTheme(); // returns: string | undefined

// //   // Convert next-themes -> sonner theme type
// //   const sonnerTheme: SonnerTheme =
// //     theme === "light" ? "light" :
// //     theme === "dark" ? "dark" :
// //     "system";

// //   return (
// //     <Sonner
// //       theme={sonnerTheme}
// //       position="top-right"
// //       richColors
// //       closeButton
// //       duration={3000}
// //     />
// //   );
// // };

// // export const toast = sonnerToast;



// import { useTheme } from "next-themes";
// import { Toaster as Sonner, toast } from "sonner";

// type ToasterProps = React.ComponentProps<typeof Sonner>;

// const Toaster = ({ ...props }: ToasterProps) => {
//   const { theme = "system" } = useTheme();

//   return (
//     <Sonner
//       theme={theme as ToasterProps["theme"]}
//       className="toaster group"
//       toastOptions={{
//         classNames: {
//           toast:
//             "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
//           description: "group-[.toast]:text-muted-foreground",
//           actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
//           cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
//         },
//       }}
//       {...props}
//     />
//   );
// };

// export { Toaster, toast };



"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  );
};

export { Toaster, toast };

