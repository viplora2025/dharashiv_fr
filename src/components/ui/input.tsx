"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
import { Eye, EyeOff, X, Loader2 } from "lucide-react";

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** 👇 renamed to avoid clash */
  inputSize?: "xs" | "sm" | "md" | "lg" | "xl";
  variant?:
    | "default"
    | "bordered"
    | "ghost"
    | "faded"
    | "flat"
    | "underline"
    | "glass"
    | "shadow"
    | "monospace";
  radius?: "none" | "sm" | "md" | "lg" | "xl" | "full";
  state?: "none" | "success" | "warning" | "error";
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  clearable?: boolean;
  loading?: boolean;
  password?: boolean;
  textarea?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      variant = "default",
      inputSize = "md",
      radius = "md",
      state = "none",
      iconLeft,
      iconRight,
      clearable,
      loading,
      password,
      textarea,
      className,
      ...props
    },
    ref,
  ) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const [value, setValue] = React.useState(props.value ?? "");

    const sizes = {
      xs: "h-7 text-xs px-2",
      sm: "h-8 text-sm px-3",
      md: "h-10 text-base px-3",
      lg: "h-12 text-lg px-4",
      xl: "h-14 text-xl px-5",
    };

    const round = {
      none: "rounded-none",
      sm: "rounded-sm",
      md: "rounded-md",
      lg: "rounded-lg",
      xl: "rounded-xl",
      full: "rounded-full",
    };

    const variants = {
      default: "border border-input bg-background",
      bordered: "border border-primary/40 bg-background",
      ghost: "bg-transparent border-none",
      faded: "bg-muted/40 border border-muted",
      flat: "bg-primary/10 border-none",
      underline: "border-0 border-b-2 rounded-none bg-transparent",
      glass: "bg-white/10 backdrop-blur-md border border-white/40",
      shadow: "border border-input shadow-md",
      monospace: "font-mono border border-input bg-background",
    };

    const states = {
      none: "",
      success: "border-green-600 focus:ring-green-500",
      warning: "border-yellow-500 focus:ring-yellow-500",
      error: "border-red-600 focus:ring-red-600",
    };

    const Component: any = textarea ? "textarea" : "input";
    const type = password ? (showPassword ? "text" : "password") : props.type;

    return (
      <div className="relative flex w-full items-center">
        {iconLeft && (
          <span className="absolute left-3 text-muted-foreground">{iconLeft}</span>
        )}

        <Component
          ref={ref}
          {...props}
          type={type}
          value={value}
          onChange={(e: any) => {
            setValue(e.target.value);
            props.onChange?.(e);
          }}
          className={cn(
            "w-full transition-all file:border-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
            sizes[inputSize],
            round[radius],
            variants[variant],
            states[state],

            iconLeft ? "pl-10" : "",
            iconRight ? "pr-10" : "",
            loading ? "pr-10" : "",
            clearable && value ? "pr-10" : "",
            password ? "pr-12" : "",

            textarea ? "min-h-24 resize-none" : "",
            className,
          )}
        />

        {password && (
          <button
            type="button"
            className="absolute right-3 text-muted-foreground hover:text-foreground"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}

        {loading && (
          <Loader2 className="absolute right-3 animate-spin text-muted-foreground" size={18} />
        )}

        {clearable && value && !password && (
          <button
            className="absolute right-3 text-muted-foreground hover:text-foreground"
            onClick={() => setValue("")}
          >
            <X size={18} />
          </button>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
export default Input;
