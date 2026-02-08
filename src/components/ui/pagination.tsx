import * as React from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { type ButtonProps, buttonVariants } from "./button"; // adjust path

// ================================
// Pagination Root
// ================================
export const Pagination = ({ className, ...props }: React.ComponentProps<"nav">) => (
  <nav
    role="navigation"
    aria-label="pagination"
    className={cn("mx-auto flex w-full justify-center flex-col items-center", className)}
    {...props}
  />
);

// ================================
// Pagination Content
// ================================
export const PaginationContent = React.forwardRef<HTMLUListElement, React.ComponentProps<"ul">>(
  ({ className, ...props }, ref) => (
    <ul ref={ref} className={cn("flex flex-row items-center gap-1", className)} {...props} />
  )
);
PaginationContent.displayName = "PaginationContent";

// ================================
// Pagination Item
// ================================
export const PaginationItem = React.forwardRef<HTMLLIElement, React.ComponentProps<"li">>(
  ({ className, ...props }, ref) => <li ref={ref} className={cn("", className)} {...props} />
);
PaginationItem.displayName = "PaginationItem";

// ================================
// Pagination Link
// ================================
export type PaginationLinkProps = {
  isActive?: boolean;
} & Partial<ButtonProps> &
  React.ComponentProps<"a">;

export const PaginationLink = React.forwardRef<HTMLAnchorElement, PaginationLinkProps>(
  (
    { className, isActive = false, variant = "ghost", size = "default", rounded = "xl", loading = false, ...props },
    ref
  ) => {
    const buttonVariant = isActive ? "primary" : variant;
    return (
      <a
        ref={ref}
        className={cn(buttonVariants({ variant: buttonVariant, size, rounded, loading }), className)}
        {...props}
      />
    );
  }
);
PaginationLink.displayName = "PaginationLink";

// ================================
// Previous / Next Buttons
// ================================
export const PaginationPrevious = React.forwardRef<HTMLAnchorElement, Partial<PaginationLinkProps> & React.ComponentProps<"a">>(
  ({ className, ...props }, ref) => (
    <PaginationLink
      ref={ref}
      size="default"
      rounded="xl"
      variant="secondary"
      className={cn("gap-1 pl-2.5", className)}
      {...props}
    >
      <ChevronLeft className="h-4 w-4" />
      <span>Previous</span>
    </PaginationLink>
  )
);
PaginationPrevious.displayName = "PaginationPrevious";

export const PaginationNext = React.forwardRef<HTMLAnchorElement, Partial<PaginationLinkProps> & React.ComponentProps<"a">>(
  ({ className, ...props }, ref) => (
    <PaginationLink
      ref={ref}
      size="default"
      rounded="xl"
      variant="secondary"
      className={cn("gap-1 pr-2.5", className)}
      {...props}
    >
      <span>Next</span>
      <ChevronRight className="h-4 w-4" />
    </PaginationLink>
  )
);
PaginationNext.displayName = "PaginationNext";

// ================================
// Ellipsis
// ================================
export const PaginationEllipsis = React.forwardRef<HTMLSpanElement, React.ComponentProps<"span">>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      aria-hidden
      className={cn("flex h-9 w-9 items-center justify-center", className)}
      {...props}
    >
      <MoreHorizontal className="h-4 w-4" />
      <span className="sr-only">More pages</span>
    </span>
  )
);
PaginationEllipsis.displayName = "PaginationEllipsis";
