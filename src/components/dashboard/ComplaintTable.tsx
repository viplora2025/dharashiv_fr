import React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Eye, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";


// Update Interface
interface Complainer {
    name: string;
    phone: string;
    taluka?: { name: { en: string; mr?: string } };
    village?: { name: { en: string; mr?: string } };
}

interface Complaint {
    _id: string;
    complaintId: string;
    subject: string;
    status: string;
    createdAt: string;
    complainer?: Complainer | null;
    department?: {
        name: {
            en: string;
        }
    } | null;
}

interface Props {
    complaints: any[]; // Using any to match the prop passed in parent, but casting inside for safety
    currentPage?: number;
    totalPages?: number;
    itemsPerPage?: number;
    onPageChange?: (page: number) => void;
    onViewComplaint?: (id: string) => void;
}

const statusColors: Record<string, string> = {
    open: "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-700",
    "in-progress": "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-700",
    resolved: "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-700",
    closed: "bg-rose-100 text-rose-700 border-rose-300 dark:bg-rose-900/40 dark:text-rose-300 dark:border-rose-700",
};

export const ComplaintTable: React.FC<Props> = ({ complaints, currentPage = 1, totalPages = 1, itemsPerPage = 20, onPageChange, onViewComplaint }) => {
    // Sort by date desc (if needed, or rely on API)
    const sortedComplaints = [...complaints].sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return (
        <Card className="col-span-1 shadow-sm bg-white dark:bg-slate-900/50 rounded-xl border border-gray-100 dark:border-[#094C4C] flex flex-col h-full overflow-hidden">
            <CardHeader className="pb-3 border-b border-gray-100 dark:border-white/5 mb-2">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-gray-500">
                    Recent Complaints
                </CardTitle>
            </CardHeader>
            <CardContent className="!p-0 flex-1 flex flex-col">
                <div className="overflow-auto max-h-[500px] rounded-2xl">
                    <Table className="w-full min-w-[1000px]">
                        <TableHeader className="bg-orange-500 sticky top-0 z-10 dark:bg-gray-800">
                            <TableRow className="text-white hover:bg-transparent">
                                <TableHead className="w-[80px] bg-orange-500 text-white dark:bg-slate-800 px-6 border-l border-gray-100 dark:border-transparent last:border-r-0 font-semibold text-[12px] uppercase text-center">
                                    Sr No
                                </TableHead>
                                <TableHead className="bg-orange-500 text-white dark:bg-slate-800 px-6 border-r border-gray-100 dark:border-transparent last:border-r-0 font-semibold text-[12px] uppercase text-center">
                                    Name
                                </TableHead>
                                <TableHead className="bg-orange-500 text-white dark:bg-slate-800 px-6 border-r border-gray-100 dark:border-transparent last:border-r-0 font-semibold text-[12px] uppercase text-center">
                                    Address
                                </TableHead>
                                <TableHead className="bg-orange-500 text-white dark:bg-slate-800 px-6 border-r border-gray-100 dark:border-transparent last:border-r-0 font-semibold text-[12px] uppercase text-center">
                                    Phone
                                </TableHead>
                                <TableHead className="bg-orange-500 text-white dark:bg-slate-800 px-6 border-r border-gray-100 dark:border-transparent last:border-r-0 font-semibold text-[12px] uppercase text-center">
                                    Complaint
                                </TableHead>
                                <TableHead className="w-[120px] bg-orange-500 text-white dark:bg-slate-800 px-6 border-r border-gray-100 dark:border-transparent last:border-r-0 font-semibold text-[12px] uppercase text-center">
                                    Date
                                </TableHead>
                                <TableHead className="w-[120px] bg-orange-500 text-white dark:bg-slate-800 px-6 border-r border-gray-100 dark:border-transparent last:border-r-0 font-semibold text-[12px] uppercase text-center">
                                    Action
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sortedComplaints.map((c, index) => {
                                return (
                                    <TableRow
                                        key={c._id}
                                        className="hover:bg-orange-50/50 dark:hover:bg-white/5 transition-colors border-b border-gray-100 dark:border-white/5 group"
                                    >
                                        <TableCell className="font-bold text-gray-600 dark:text-gray-300 px-6 py-4 border-r border-gray-100 dark:border-white/5 whitespace-nowrap">
                                            {(currentPage - 1) * itemsPerPage + index + 1}
                                        </TableCell>
                                        <TableCell className="font-bold text-gray-700 dark:text-gray-200 px-6 py-4 border-r border-gray-100 dark:border-white/5 max-w-[150px] truncate" title={c.complainer?.name}>
                                            {c.complainer?.name || "-"}
                                        </TableCell>
                                        <TableCell className="px-6 py-4 border-r border-gray-100 dark:border-white/5 max-w-[200px]">
                                            {c.complainer ? (
                                                <div className="flex items-center gap-2">
                                                    <MapPin size={14} className="text-orange-400 shrink-0" />
                                                    <div className="flex flex-col truncate">
                                                        <span className="text-sm font-bold text-gray-700 dark:text-gray-200 truncate" title={c.complainer.taluka?.name?.en}>
                                                            {c.complainer.taluka?.name?.en || "-"}
                                                        </span>
                                                        <span className="text-[10px] font-bold text-orange-500 dark:text-white uppercase truncate" title={c.complainer.village?.name?.en}>
                                                            {c.complainer.village?.name?.en || "-"}
                                                        </span>
                                                    </div>
                                                </div>
                                            ) : (
                                                "-"
                                            )}
                                        </TableCell>
                                        <TableCell className="text-gray-600 dark:text-gray-400 px-6 py-4 font-medium border-r border-gray-100 dark:border-white/5 whitespace-nowrap">
                                            {c.complainer?.phone || "-"}
                                        </TableCell>
                                        <TableCell className="text-gray-600 dark:text-gray-400 px-6 py-4 font-medium border-r border-gray-100 dark:border-white/5 max-w-[200px] truncate">
                                            <div title={c.subject} className="truncate">
                                                {c.subject}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-gray-600 dark:text-gray-400 px-6 py-4 font-medium tabular-nums border-r border-gray-100 dark:border-white/5 whitespace-nowrap">
                                            {new Date(c.createdAt).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell className="px-6 py-4 font-medium tabular-nums border-r border-gray-100 dark:border-white/5 text-center whitespace-nowrap">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => onViewComplaint?.(c._id)}
                                                className="mx-auto rounded-xl border border-orange-500 bg-white text-orange-600 hover:bg-orange-50 hover:text-orange-600 dark:bg-blue-700/60 dark:text-white dark:border-white/20 dark:hover:bg-blue-600 h-8 px-4 font-bold text-xs"
                                            >
                                                <Eye size={14} className='mr-1' /> View
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                            {sortedComplaints.length === 0 && (
                                <TableRow>
                                    <TableCell
                                        colSpan={7}
                                        className="h-24 text-center text-xs text-muted-foreground"
                                    >
                                        No complaints found.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>

                {/* Pagination Controls */}
                {onPageChange && (
                    <div className="p-4 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                        <div className="text-xs text-gray-500">
                            Page {currentPage} of {totalPages}
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => onPageChange(currentPage - 1)}
                                disabled={currentPage <= 1}
                                className="px-3 py-1 text-xs font-medium rounded-md border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed dark:border-gray-700 dark:hover:bg-slate-800"
                            >
                                Previous
                            </button>
                            <button
                                onClick={() => onPageChange(currentPage + 1)}
                                disabled={currentPage >= totalPages}
                                className="px-3 py-1 text-xs font-medium rounded-md border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed dark:border-gray-700 dark:hover:bg-slate-800"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};
