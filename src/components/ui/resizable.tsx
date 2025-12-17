import * as React from "react";
import { GripVertical } from "lucide-react";
import * as ResizablePrimitive from "react-resizable-panels";
import { cn } from "@/lib/utils";

// ------------------------
// Variants & Sizes
// ------------------------
const handleVariants = {
  gray: "bg-gray-200 after:bg-gray-400",
  dark: "bg-neutral-800 after:bg-neutral-600",
  primary: "bg-blue-200 after:bg-blue-500",
};

const handleSizes = {
  thin: "w-px h-full data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full",
  normal: "w-1 h-full data-[panel-group-direction=vertical]:h-1 data-[panel-group-direction=vertical]:w-full",
  thick: "w-2 h-full data-[panel-group-direction=vertical]:h-2 data-[panel-group-direction=vertical]:w-full",
};

// ------------------------
// PanelGroup
// ------------------------
type ResizablePanelGroupProps = React.ComponentProps<typeof ResizablePrimitive.PanelGroup>;

export const ResizablePanelGroup = ({
  className,
  direction = "horizontal", // default to horizontal
  ...props
}: ResizablePanelGroupProps) => (
  <ResizablePrimitive.PanelGroup
    direction={direction} // required by type
    className={cn(
      "flex h-full w-full data-[panel-group-direction=vertical]:flex-col",
      className
    )}
    {...props}
  />
);

// ------------------------
// Panel
// ------------------------
export const ResizablePanel = ResizablePrimitive.Panel;

// ------------------------
// Resize Handle
// ------------------------
type ResizableHandleProps = React.ComponentProps<typeof ResizablePrimitive.PanelResizeHandle> & {
  withHandle?: boolean;
  variant?: keyof typeof handleVariants;
  size?: keyof typeof handleSizes;
};

export const ResizableHandle = ({
  withHandle,
  className,
  variant = "gray",
  size = "normal",
  ...props
}: ResizableHandleProps) => {
  const v = handleVariants[variant];
  const s = handleSizes[size];

  return (
    <ResizablePrimitive.PanelResizeHandle
      className={cn(
        "relative flex items-center justify-center after:absolute after:inset-0 after:translate-x-0 after:translate-y-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1",
        v,
        s,
        className
      )}
      {...props}
    >
      {withHandle && (
        <div className="z-10 flex h-4 w-3 items-center justify-center rounded-sm border bg-border">
          <GripVertical className="h-2.5 w-2.5" />
        </div>
      )}
    </ResizablePrimitive.PanelResizeHandle>
  );
};




// Resizable Panel system lets you split your page into multiple sections (panels) and drag the
//  dividers (handles) to resize each section interactively.

// Horizontal & vertical panel groups.

// Fully resizable handles.

// Color variants (gray, dark, primary).

// Size variants (thin, normal, thick).

// Optional draggable Grip icon.

// Tailwind styling support.
