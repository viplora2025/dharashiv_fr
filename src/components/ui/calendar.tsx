import * as React from "react";
import { DayPicker, type DayPickerProps, type Matcher } from "react-day-picker";
import "react-day-picker/dist/style.css";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

/* ──────────────────────────────────────────────
   STYLING-ONLY VARIANTS (NOT Mapping to DayPicker mode)
───────────────────────────────────────────────*/
export type CalendarVariant = "compact" | "bordered" | "rounded";

export interface CalendarProps
  extends Omit<DayPickerProps, "classNames" | "mode"> {

  /** DayPicker valid modes (not styling) */
  mode?: "single" | "multiple" | "range";

  /** UI visual styling only */
  variant?: CalendarVariant;

  /** FIX → include missing props */
  selected?: any;
  onSelect?: (val: any) => void;

  className?: string;
  classNames?: Partial<DayPickerProps["classNames"]>;

  /** Extended optional calendar features */
  showWeekNumbers?: boolean;
  disabledBeforeToday?: boolean;
  disableWeekends?: boolean;
  withTime?: boolean;
}

/* ──────────────────────────────────────────────
   FULLY FIXED & SAFE COMPONENT
───────────────────────────────────────────────*/
export function Calendar({
  mode = "single",
  variant,
  className,
  classNames,
  showOutsideDays = true,
  showWeekNumbers = false,
  disabledBeforeToday = false,
  disableWeekends = false,
  withTime = false,
  selected,
  onSelect,
  ...props
}: CalendarProps) {
  const today = new Date();

  const disabled: Matcher[] = [];

  if (disabledBeforeToday) {
    disabled.push((date) => {
      const d = new Date(date.setHours(0, 0, 0, 0));
      const t = new Date(today.setHours(0, 0, 0, 0));
      return d < t;
    });
  }

  if (disableWeekends) {
    disabled.push((date) => {
      const day = date.getDay();
      return day === 0 || day === 6;
    });
  }

  return (
    <div className="space-y-3">
      <DayPicker
        mode={mode}
        selected={selected}
        onSelect={onSelect}
        showOutsideDays={showOutsideDays}
        showWeekNumber={showWeekNumbers}
        disabled={disabled.length ? disabled : undefined}
        className={cn(
          "p-3 rounded-lg border bg-background text-foreground shadow-sm",
          variant === "compact" && "scale-90",
          className
        )}
        classNames={{
          months: "flex flex-col sm:flex-row gap-4",
          month: "space-y-4",
          caption: "flex justify-between items-center",
          caption_label: "text-sm font-semibold",
          nav: "flex gap-1 items-center",
          table: "w-full border-collapse space-y-1",
          head_row: "flex",
          head_cell: "w-9 text-xs text-muted-foreground",
          row: "flex w-full",
          cell: cn(
            "relative h-9 w-9 p-0 text-center",
            variant === "bordered" && "border",
            variant === "rounded" && "rounded-full overflow-hidden"
          ),
          day: cn(buttonVariants({ variant: "ghost" }), "h-8 w-8 p-0 text-sm"),
          day_selected: "bg-primary text-primary-foreground",
          day_today: "bg-accent text-accent-foreground",
          day_outside: "opacity-50 text-muted-foreground",
          day_disabled: "opacity-40 cursor-not-allowed",
          ...classNames,
        }}
        {...props}
      />

      {withTime && (
        <div className="flex justify-center gap-2 pt-1">
          <select className="border rounded-md px-2 py-1">
            {Array.from({ length: 24 }).map((_, i) => (
              <option key={i}>{String(i).padStart(2, "0")}:00</option>
            ))}
          </select>

          <select className="border rounded-md px-2 py-1">
            {[0, 15, 30, 45].map((m) => (
              <option key={m}>{String(m).padStart(2, "0")}</option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}
