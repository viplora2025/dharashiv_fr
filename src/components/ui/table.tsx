// // src/components/ui/table.tsx
// import * as React from "react";
// import { cn } from "@/lib/utils";
// import { Edit2, Trash2 } from "lucide-react";

// // ------------------- Types -------------------
// type Align = "left" | "center" | "right";
// type BorderStyle = "none" | "single" | "double";

// interface TableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
//   align?: Align;
//   borderHorizontal?: BorderStyle;
//   borderVertical?: BorderStyle;
//   bgColor?: string;   // Tailwind class for background color
//   textColor?: string; // Tailwind class for text color
// }

// interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
//   align?: Align;
//   borderHorizontal?: BorderStyle;
//   borderVertical?: BorderStyle;
// }

// // ------------------- Helper: Map border style to Tailwind classes -------------------
// const getBorderClass = (border: BorderStyle | undefined, direction: "horizontal" | "vertical") => {
//   if (!border || border === "none") return "border-0";

//   if (direction === "horizontal") {
//     return border === "double"
//       ? "border-t-4 border-b-4 border-double border-gray-600"
//       : "border-t border-b border-gray-300";
//   }

//   return border === "double"
//     ? "border-l-4 border-r-4 border-double border-gray-600"
//     : "border-l border-r border-gray-300";
// };

// // ------------------- Table -------------------
// const Table = React.forwardRef<
//   HTMLTableElement,
//   React.HTMLAttributes<HTMLTableElement>
// >(({ className, ...props }, ref) => (
//   <table ref={ref} className={cn("w-full border-collapse", className)} {...props} />
// ));
// Table.displayName = "Table";

// const TableHeader = React.forwardRef<
//   HTMLTableSectionElement,
//   React.HTMLAttributes<HTMLTableSectionElement>
// >(({ className, ...props }, ref) => (
//   <thead ref={ref} className={cn("bg-gray-900 text-white", className)} {...props} />
// ));
// TableHeader.displayName = "TableHeader";

// const TableBody = React.forwardRef<
//   HTMLTableSectionElement,
//   React.HTMLAttributes<HTMLTableSectionElement>
// >(({ className, ...props }, ref) => (
//   <tbody ref={ref} className={cn("", className)} {...props} />
// ));
// TableBody.displayName = "TableBody";

// const TableRow = React.forwardRef<
//   HTMLTableRowElement,
//   React.HTMLAttributes<HTMLTableRowElement>
// >(({ className, ...props }, ref) => (
//   <tr ref={ref} className={cn("", className)} {...props} />
// ));
// TableRow.displayName = "TableRow";

// // ------------------- TableHead -------------------
// const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
//   ({
//     className,
//     align = "left",
//     borderHorizontal = "single",
//     borderVertical = "single",
//     bgColor = "",
//     textColor = "",
//     ...props
//   }, ref) => {
//     const alignment =
//       align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left";

//     const borderClass = `${getBorderClass(borderHorizontal, "horizontal")} ${getBorderClass(borderVertical, "vertical")}`;

//     return (
//       <th
//         ref={ref}
//         className={cn("px-6 py-3 font-semibold", alignment, borderClass, bgColor, textColor, className)}
//         {...props}
//       />
//     );
//   }
// );
// TableHead.displayName = "TableHead";

// // ------------------- TableCell -------------------
// const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
//   ({ className, align = "left", borderHorizontal = "single", borderVertical = "single", ...props }, ref) => {
//     const alignment =
//       align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left";

//     const borderClass = `${getBorderClass(borderHorizontal, "horizontal")} ${getBorderClass(borderVertical, "vertical")}`;

//     return (
//       <td
//         ref={ref}
//         className={cn("px-6 py-3 align-middle", alignment, borderClass, className)}
//         {...props}
//       />
//     );
//   }
// );
// TableCell.displayName = "TableCell";

// // ------------------- TableActions -------------------
// interface TableActionsProps {
//   onEdit?: () => void;
//   onDelete?: () => void;
//   align?: "start" | "center" | "end"; // alignment for action buttons
// }

// const TableActions: React.FC<TableActionsProps> = ({ onEdit, onDelete, align = "center" }) => {
//   const justifyClass =
//     align === "start" ? "justify-start" : align === "end" ? "justify-end" : "justify-center";

//   return (
//     <div className={cn("flex gap-2", justifyClass)}>
//       {onEdit && (
//         <button onClick={onEdit} className="text-blue-500 hover:text-blue-700">
//           <Edit2 size={18} />
//         </button>
//       )}
//       {onDelete && (
//         <button onClick={onDelete} className="text-red-500 hover:text-red-700">
//           <Trash2 size={18} />
//         </button>
//       )}
//     </div>
//   );
// };

// // ------------------- Export -------------------
// export {
//   Table,
//   TableHeader,
//   TableBody,
//   TableRow,
//   TableHead,
//   TableCell,
//   TableActions,
// };

// //Basic Usage
// //import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableActions } from "@/components/ui/table";

// // 2️⃣ Alignment Options

// // align="left" → Text aligned to left (default)

// // align="center" → Text aligned to center

// // align="right" → Text aligned to right

// // <TableCell align="center">Centered Text</TableCell>
// // <TableHead align="right">Right Text</TableHead>

// // 3️⃣ Border Styles

// // borderHorizontal: "none" | "single" | "double" → Controls top & bottom borders

// // borderVertical: "none" | "single" | "double" → Controls left & right borders

// // <TableHead borderHorizontal="double" borderVertical="single">Header</TableHead>
// // <TableCell borderHorizontal="none" borderVertical="double">Data</TableCell>

// // 4️⃣ Table Actions
// // <TableActions
// //   onEdit={() => console.log("Edit clicked")}
// //   onDelete={() => console.log("Delete clicked")}
// // />


// // align can be applied via wrapping div using Tailwind classes:
// // justify-start | justify-center | justify-end

// // Buttons use default styles:

// // Edit: text-blue-500 hover:text-blue-700

// // Delete: text-red-500 hover:text-red-700

// // 5️⃣ Position Options (Flex for Actions)

// // Default: justify-center

// // Optional: justify-start | justify-end

// // <div className="flex justify-end gap-2">
// //   <TableActions onEdit={...} onDelete={...} />
// // </div>

// // 6️⃣ Size & Padding (Cells & Headers)
// // Component	Classes	Notes
// // <TableHead>	px-6 py-3	Default padding
// // <TableCell>	px-6 py-3 align-middle	Default padding
// // <TableRow>	Optional: p-2 p-3 hover:bg-gray-100	Row spacing & hover effect

// // 7️⃣ Styling Classes (Tailwind helpers)
// // Table container
// // w-full border-collapse bg-white rounded-lg shadow-lg overflow-x-auto

// // TableHeader
// // bg-gray-900 text-white font-semibold uppercase px-6 py-3

// // TableRow
// // hover:bg-gray-50 hover:bg-gray-100

// // TableHead / TableCell Borders

// // Horizontal borders: border-t border-b or border-t-4 border-b-4 border-double border-gray-600

// // Vertical borders: border-l border-r or border-l-4 border-r-4 border-double border-gray-600

// // Remove border: border-0

// // TableActions
// // flex gap-2 justify-center
// // text-blue-500 hover:text-blue-700  // Edit
// // text-red-500 hover:text-red-700    // Delete



// // 9.for color
// // Background Color: Use the bgColor prop with any Tailwind background class.

// // bgColor="bg-yellow-200"


// // Text Color: Use the textColor prop with any Tailwind text color class.

// // textColor="text-yellow-800"

// {/* <TableHead bgColor="bg-red-200" textColor="text-red-800" className="uppercase tracking-wide">
//   Name
// </TableHead> */}



/// src/components/ui/table.tsx
import * as React from "react";
import { cn } from "@/lib/utils";
import { Edit2, Trash2 } from "lucide-react";

type Align = "left" | "center" | "right";
type BorderStyle = "none" | "single" | "double";

interface TableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  align?: Align;
  borderHorizontal?: BorderStyle;
  borderVertical?: BorderStyle;
  bgColor?: string;
  textColor?: string;
}

interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  align?: Align;
  borderHorizontal?: BorderStyle;
  borderVertical?: BorderStyle;
}

const getBorderClass = (border: BorderStyle | undefined, direction: "horizontal" | "vertical") => {
  if (!border || border === "none") return "border-0";
  if (direction === "horizontal") {
    return border === "double"
      ? "border-t-4 border-b-4 border-double border-gray-600"
      : "border-t border-b border-gray-300";
  }
  return border === "double"
    ? "border-l-4 border-r-4 border-double border-gray-600"
    : "border-l border-r border-gray-300";
};

// SCROLL CONTAINER — this must be the element that actually scrolls
// use this TableContainer (no top padding inside)
const TableContainer = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { maxHeightClass?: string }
>(({ children, className, maxHeightClass = "max-h-[60vh]", ...props }, ref) => {
  return (
    // no padding here! only overflow and max height.
    <div
      ref={ref}
      {...props}
      className={cn("w-full relative overflow-auto", maxHeightClass, className)}
      style={{ paddingTop: 0 }} // ensure no top padding from inline style
    >
      {children}
    </div>
  );
});
TableContainer.displayName = "TableContainer";

const Table = React.forwardRef<HTMLTableElement, React.HTMLAttributes<HTMLTableElement>>(
  ({ className, ...props }, ref) => (
    <table ref={ref} className={cn("w-full border-collapse table-fixed", className)} {...props} />
  )
);
Table.displayName = "Table";

const TableHeader = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <thead ref={ref} className={cn("", className)} {...props} />
);
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <tbody ref={ref} className={cn("", className)} {...props} />
);
TableBody.displayName = "TableBody";

const TableRow = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => <tr ref={ref} className={cn("", className)} {...props} />
);
TableRow.displayName = "TableRow";

const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
  ({
    className,
    align = "left",
    borderHorizontal = "single",
    borderVertical = "single",
    bgColor = "bg-gray-900",
    textColor = "text-white",
    ...props
  }, ref) => {
    const alignment = align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left";
    const borderClass = `${getBorderClass(borderHorizontal, "horizontal")} ${getBorderClass(borderVertical, "vertical")}`;

    // sticky top-0, high z-index, and explicit background to avoid bleed-through.
    return (
      <th
        ref={ref}
        className={cn(
          "px-6 py-3 font-semibold sticky top-0 z-30",
          alignment,
          borderClass,
          bgColor,
          textColor,
          className
        )}
        {...props}
      />
    );
  }
);
TableHead.displayName = "TableHead";

const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  ({ className, align = "left", borderHorizontal = "single", borderVertical = "single", ...props }, ref) => {
    const alignment = align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left";
    const borderClass = `${getBorderClass(borderHorizontal, "horizontal")} ${getBorderClass(borderVertical, "vertical")}`;
    return <td ref={ref} className={cn("px-6 py-3 align-middle", alignment, borderClass, className)} {...props} />;
  }
);
TableCell.displayName = "TableCell";

interface TableActionsProps {
  onEdit?: () => void;
  onDelete?: () => void;
  align?: "start" | "center" | "end";
}
const TableActions: React.FC<TableActionsProps> = ({ onEdit, onDelete, align = "center" }) => {
  const justifyClass = align === "start" ? "justify-start" : align === "end" ? "justify-end" : "justify-center";
  return (
    <div className={cn("flex gap-2", justifyClass)}>
      {onEdit && (
        <button onClick={onEdit} className="text-blue-500 hover:text-blue-700">
          <Edit2 size={18} />
        </button>
      )}
      {onDelete && (
        <button onClick={onDelete} className="text-red-500 hover:text-red-700">
          <Trash2 size={18} />
        </button>
      )}
    </div>
  );
};

export {
  TableContainer,
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableActions,
};
