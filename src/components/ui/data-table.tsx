"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ChevronLeft, ChevronRight, Filter, X, Columns } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuCheckboxItem,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

// 🔥 Your Column Type Extended
export interface Column<T> {
  key: string;
  label: string;
  render?: (row: T) => React.ReactNode;
  sortable?: boolean;
  filterable?: boolean;
  visible?: boolean; // NEW column hide support
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  searchable?: boolean;
  searchPlaceholder?: string;
  onRowClick?: (row: T) => void;
  className?: string;
  itemsPerPage?: number;
}

// 💥 FULL TABLE WITH ALL VARIANTS ENABLED
export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  searchable = false,
  searchPlaceholder = "Search...",
  onRowClick,
  className,
  itemsPerPage = 10,
}: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [currentPage, setCurrentPage] = React.useState(1);
  const [filters, setFilters] = React.useState<Record<string, Set<string>>>({});
  const [filterModalOpen, setFilterModalOpen] = React.useState(false);
  const [activeFilterColumn, setActiveFilterColumn] = React.useState<string | null>(null);

  // ---------------------- NEW VARIANT STATES ----------------------
  const [rowSelection, setRowSelection] = React.useState<Record<number, boolean>>({});
  const [hiddenColumns, setHiddenColumns] = React.useState<Set<string>>(new Set());
  const [density, setDensity] = React.useState<"compact" | "default" | "comfortable">("default");
  const [striped, setStriped] = React.useState(false);
  const [pageSize, setPageSize] = React.useState(itemsPerPage);

  const rowSizeClasses = {
    compact: "py-1 text-sm",
    default: "py-2",
    comfortable: "py-3 text-lg",
  };

  // -------------------- UNIQUE FILTER VALUES --------------------
  const getUniqueValues = (columnKey: string): string[] => {
    const values = new Set<string>();
    data.forEach((row) => {
      const value = String(row[columnKey] || "");
      if (value) values.add(value);
    });
    return Array.from(values).sort();
  };

  const openFilterModal = (columnKey: string) => {
    setActiveFilterColumn(columnKey);
    setFilterModalOpen(true);
  };

  const toggleFilterValue = (columnKey: string, value: string) => {
    setFilters((prev) => {
      const newFilters = { ...prev };
      if (!newFilters[columnKey]) newFilters[columnKey] = new Set();
      newFilters[columnKey].has(value)
        ? newFilters[columnKey].delete(value)
        : newFilters[columnKey].add(value);
      if (newFilters[columnKey].size === 0) delete newFilters[columnKey];
      return newFilters;
    });
  };

  const clearColumnFilter = (columnKey: string) => {
    setFilters((prev) => {
      const updated = { ...prev };
      delete updated[columnKey];
      return updated;
    });
  };

  const clearAllFilters = () => setFilters({});

  // ---------------------- FILTER + SEARCH ----------------------
  const filteredData = React.useMemo(() => {
    let result = data;

    if (searchQuery) {
      result = result.filter((row) =>
        Object.values(row).some((value) =>
          String(value).toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }

    Object.keys(filters).forEach((columnKey) => {
      if (filters[columnKey].size > 0) {
        result = result.filter((row) =>
          filters[columnKey].has(String(row[columnKey] || ""))
        );
      }
    });

    return result;
  }, [data, searchQuery, filters]);

  // ---------------------- PAGINATION ----------------------
  const totalPages = Math.ceil(filteredData.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  React.useEffect(() => setCurrentPage(1), [searchQuery]);

  const activeFiltersCount = Object.keys(filters).length;
  const allSelected = paginatedData.every((_, i) => rowSelection[startIndex + i]);

  return (
    <div className={cn("space-y-4", className)}>

      {/* 🔍 Search + Filters */}
      {searchable && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Clear All */}
          {activeFiltersCount > 0 && (
            <Button variant="outline" size="sm" onClick={clearAllFilters}>
              Clear All Filters ({activeFiltersCount}) <X className="ml-2 h-4 w-4" />
            </Button>
          )}

          {/* 📁 Column Hide Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Columns className="h-4 w-4 mr-2" /> Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {columns.map((col) => (
                <DropdownMenuCheckboxItem
                  key={col.key}
                  checked={!hiddenColumns.has(col.key)}
                  onCheckedChange={() => {
                    setHiddenColumns((prev) => {
                      const copy = new Set(prev);
                      copy.has(col.key) ? copy.delete(col.key) : copy.add(col.key);
                      return copy;
                    });
                  }}
                >
                  {col.label}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* 🟦 Density */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">Density</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {["compact", "default", "comfortable"].map(size => (
                <DropdownMenuCheckboxItem
                  key={size}
                  checked={density === size}
                  onCheckedChange={() => setDensity(size as any)}>
                  {size}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Striped */}
          <Button variant={striped ? "default" : "outline"} size="sm" onClick={() => setStriped(!striped)}>
            {striped ? "Striped: ON" : "Striped: OFF"}
          </Button>
        </div>
      )}

      {/* 🔥 Active Filter Badges */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {Object.entries(filters).map(([columnKey, values]) => {
            const column = columns.find((c) => c.key === columnKey);
            return Array.from(values).map((value) => (
              <Badge key={`${columnKey}-${value}`} variant="secondary" className="gap-1">
                {column?.label}: {value}
                <button onClick={() => toggleFilterValue(columnKey, value)}>
                  <X className="ml-1 h-3 w-3 hover:text-red-500" />
                </button>
              </Badge>
            ));
          })}
        </div>
      )}

      {/* 🖥 Desktop Table */}
      <div className="hidden md:block rounded-md border bg-card overflow-hidden">
        <div className="max-h-[600px] overflow-auto">
          <Table>
            <TableHeader className="sticky top-0 bg-card z-10">
              <TableRow>

                {/* 🔥 Select All Checkbox */}
                <TableHead className="w-[50px] text-center">
                  <Checkbox
                    checked={allSelected}
                    onCheckedChange={() => {
                      setRowSelection((prev) => {
                        const updated = { ...prev };
                        paginatedData.forEach((_, i) => {
                          updated[startIndex + i] = !allSelected;
                        });
                        return updated;
                      });
                    }}
                    className="mx-auto"
                  />
                </TableHead>

                {columns.filter(c => !hiddenColumns.has(c.key)).map((column) => (
                  <TableHead key={column.key} className="bg-card text-center">
                    <div className="flex items-center justify-center gap-2">
                      {column.label}
                      {column.filterable !== false && (
                        <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => openFilterModal(column.key)}>
                          <Filter className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>

            <TableBody>
              {paginatedData.length === 0 ? (
                <TableRow><TableCell colSpan={100} className="text-center py-10">No results found.</TableCell></TableRow>
              ) : (
                paginatedData.map((row, i) => (
                  <TableRow key={i}
                    onClick={() => onRowClick?.(row)}
                    className={cn(
                      onRowClick && "cursor-pointer hover:bg-muted/50",
                      striped && i % 2 === 0 && "bg-muted/40",
                      rowSizeClasses[density]
                    )}
                  >

                    {/* Row Checkbox */}
                    <TableCell className="w-[50px]">
                      <Checkbox
                        checked={rowSelection[startIndex + i] ?? false}
                        onCheckedChange={(v) => {
                          setRowSelection((prev) => ({ ...prev, [startIndex + i]: !!v }));
                        }}
                      />
                    </TableCell>

                    {columns
                      .filter(c => !hiddenColumns.has(c.key))
                      .map(c => (
                        <TableCell key={c.key}>
                          {c.render ? c.render(row) : row[c.key]}
                        </TableCell>
                      ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* 📱 Mobile Cards */}
      <div className="md:hidden space-y-4">
        {paginatedData.length === 0 ? (
          <Card><CardContent className="p-6 text-center">No results found.</CardContent></Card>
        ) : (
          paginatedData.map((row, i) => (
            <Card key={i} onClick={() => onRowClick?.(row)}
              className={cn("p-3", onRowClick && "active:scale-[.98] transition")}>
              <CardContent className="space-y-3">

                {/* Checkbox */}
                <Checkbox
                  checked={rowSelection[startIndex + i] ?? false}
                  onCheckedChange={(v) => setRowSelection(prev => ({ ...prev, [startIndex + i]: !!v }))}
                />

                {columns.filter(c => c.key !== "actions" && !hiddenColumns.has(c.key)).map(col => (
                  <div key={col.key} className="flex justify-between">
                    <span className="text-sm font-semibold text-muted-foreground">{col.label}</span>
                    <span className="text-sm">{col.render ? col.render(row) : row[col.key]}</span>
                  </div>
                ))}

                {columns.find(c => c.key === "actions")?.render?.(row)}
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* 🔻 Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-2">
          <div className="text-sm text-muted-foreground">
            Showing {startIndex + 1} to {Math.min(endIndex, filteredData.length)} of {filteredData.length}
          </div>

          <div className="flex gap-2 items-center">

            {/* Page Size */}
            <select className="border rounded p-1 text-sm"
              value={pageSize}
              onChange={e => { setPageSize(+e.target.value); setCurrentPage(1); }}>
              {[5, 10, 20, 30, 50].map(n => <option key={n} value={n}>{n}</option>)}
            </select>

            <Button variant="outline" size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}>
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <span>Page {currentPage} / {totalPages}</span>

            <Button variant="outline" size="sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Filter Modal */}
      <Dialog open={filterModalOpen} onOpenChange={setFilterModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader><DialogTitle>
            Filter by {activeFilterColumn && columns.find(c => c.key === activeFilterColumn)?.label}
          </DialogTitle></DialogHeader>

          <ScrollArea className="max-h-[400px]">
            <div className="space-y-2 p-4">
              {activeFilterColumn && getUniqueValues(activeFilterColumn).map(v => (
                <div key={v} className="flex items-center gap-2">
                  <Checkbox
                    checked={filters[activeFilterColumn]?.has(v) || false}
                    onCheckedChange={() => toggleFilterValue(activeFilterColumn, v)}
                  />
                  <label>{v}</label>
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => activeFilterColumn && clearColumnFilter(activeFilterColumn)}>Clear</Button>
            <Button onClick={() => setFilterModalOpen(false)}>Done</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
