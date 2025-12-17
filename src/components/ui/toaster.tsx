// src/components/ui/Toaster.tsx
import * as React from "react";
import { useToast } from "@/hooks/use-toast";
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast";

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider>
      {toasts.map(({ id, title, description, action, variant = "default", ...props }) => (
        <Toast
          key={id}
          {...props}
          className={`group pointer-events-auto mb-2 w-full max-w-sm rounded-md border p-4 shadow-lg
            ${
              variant === "success" ? "bg-green-600 text-white" :
              variant === "error" ? "bg-red-600 text-white" :
              variant === "warning" ? "bg-yellow-400 text-black" :
              "bg-gray-800 text-white"
            }`}
        >
          <div className="flex justify-between items-start gap-4">
            <div className="flex flex-col space-y-1">
              {title && <ToastTitle className="font-semibold">{title}</ToastTitle>}
              {description && <ToastDescription>{description}</ToastDescription>}
            </div>
            {action}
            <ToastClose className="ml-auto text-white hover:text-gray-300" />
          </div>
        </Toast>
      ))}
      <ToastViewport className="fixed bottom-0 right-0 z-50 m-4 flex flex-col items-end" />
    </ToastProvider>
  );
}
