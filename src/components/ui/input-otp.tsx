"use client";
import React, { forwardRef, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

export interface InputOTPProps {
  value: string;
  onChange: (v: string) => void;
  maxLength: number;
  variant?: "default" | "shadow" | "underline" | "rounded";
  className?: string;
  containerClassName?: string;
  onComplete?: (otp: string) => void;
}

export const InputOTP = forwardRef<HTMLInputElement, InputOTPProps>(
  ({ value, onChange, maxLength, variant = "default", className, containerClassName, onComplete }, ref) => {

    const inputRefs = useRef<HTMLInputElement[]>([]);

    // Auto trigger when complete
    useEffect(() => {
      if (value.length === maxLength && onComplete) onComplete(value);
    }, [value]);

    const handleChange = (char: string, index: number) => {
      char = char.replace(/[^0-9]/g, ""); // only digits allowed

      const newOtp = value.split("");
      newOtp[index] = char;
      const updated = newOtp.join("");
      onChange(updated);

      // Move forward after typing a number
      if (char && index < maxLength - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    };

    const handleBackspace = (index: number) => {
      if(index > 0 && !value[index]) {
        inputRefs.current[index - 1]?.focus();
      }
    };

    return (
      <div className={cn("flex gap-2", containerClassName)}>
        {Array.from({ length: maxLength }).map((_, index) => (
          <input
            key={index}
            ref={(el) => { inputRefs.current[index] = el! }} // FIXED ✔ no TS return
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={value[index] ?? ""}
            className={cn(
              "w-12 h-14 text-xl text-center border outline-none transition-all",
              variant === "shadow" && "shadow-md rounded-md border-gray-300",
              variant === "underline" && "border-b-2 rounded-none",
              variant === "rounded" && "rounded-full border-2",
              className
            )}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e) => e.key === "Backspace" && handleBackspace(index)}
          />
        ))}
      </div>
    );
  }
);

InputOTP.displayName = "InputOTP";
