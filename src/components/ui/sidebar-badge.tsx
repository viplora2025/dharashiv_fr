// =================== BADGE WITH VARIANTS =================== //
import React from "react";

type BadgeVariant = "default" | "destructive" | "success" | "warning" | "outline";

export function SidebarMenuBadge({
  children,
  variant = "default",
  className = "",
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  const styles: Record<BadgeVariant, string> = {
    default: "bg-muted text-foreground",
    destructive: "bg-red-600 text-white",
    success: "bg-green-600 text-white",
    warning: "bg-yellow-400 text-black",
    outline: "border border-foreground/40 text-foreground",
  };

  return (
    <span
      className={`px-2 py-[2px] text-xs rounded font-semibold whitespace-nowrap ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
