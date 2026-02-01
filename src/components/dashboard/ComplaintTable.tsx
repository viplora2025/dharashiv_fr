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
    onPageChange?: (page: number) => void;
    onViewComplaint?: (id: string) => void;
}

const statusColors: Record<string, string> = {
    open: "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-700",
    "in-progress": "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-700",
    resolved: "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-700",
    closed: "bg-rose-100 text-rose-700 border-rose-300 dark:bg-rose-900/40 dark:text-rose-300 dark:border-rose-700",
};

export const ComplaintTable: React.FC<Props> = ({ complaints, currentPage = 1, totalPages = 1, onPageChange, onViewComplaint }) => {
    // Sort by date desc (if needed, or rely on API)
    const sortedComplaints = [...complaints].sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return (
        <Card className="col-span-1 shadow-sm bg-white dark:bg-slate-900/50 rounded-xl border border-gray-100 dark:border-[#094C4C] flex flex-col h-full">
            <CardHeader className="pb-3 border-b border-gray-100 dark:border-white/5 mb-2">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-gray-500">
                    Recent Complaints
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0 flex-1 flex flex-col">
                <div className="overflow-auto max-h-[500px]">
                    <Table className="w-full">
                        <TableHeader className="bg-orange-500 text-white dark:bg-slate-900 sticky top-0 z-10 shadow-sm">
                            <TableRow className="hover:bg-transparent border-none">
                                <TableHead className="w-[80px] pl-6 font-semibold text-[12px] text-white uppercase" bgColor="bg-transparent" >
                                    Sr No
                                </TableHead>
                                <TableHead className="font-semibold text-[12px] text-white uppercase" bgColor="bg-transparent" >
                                    Name
                                </TableHead>
                                <TableHead className="font-semibold text-[12px] text-white uppercase" bgColor="bg-transparent" >
                                    Address
                                </TableHead>
                                <TableHead className="font-semibold text-[12px] text-white uppercase" bgColor="bg-transparent" >
                                    Phone
                                </TableHead>
                                <TableHead className="font-semibold text-[12px] text-white uppercase" bgColor="bg-transparent" >
                                    Complaint
                                </TableHead>
                                <TableHead className="w-[120px] font-semibold text-[12px] text-white uppercase" bgColor="bg-transparent" >
                                    Date
                                </TableHead>
                                <TableHead className="w-[100px] font-semibold text-[12px] text-white uppercase text-center pr-6" bgColor="bg-transparent" >
                                    Action
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sortedComplaints.map((c, index) => (
                                <TableRow
                                    key={c._id}
                                    className="hover:bg-gray-50/50 dark:hover:bg-slate-800/50 transition-colors border-current"
                                >
                                    <TableCell className="font-mono text-xs text-gray-500 pl-6 py-4" >
                                        {(currentPage - 1) * 10 + index + 1}
                                    </TableCell>
                                    <TableCell className="font-medium text-sm text-gray-700 dark:text-gray-200 py-4" >
                                        {c.complainer?.name || "-"}
                                    </TableCell>
                                    <TableCell className="text-xs text-gray-500 py-4" >
                                        {c.complainer
                                            ? `${c.complainer.village?.name?.en || ""} ${c.complainer.taluka?.name?.en ? `, ${c.complainer.taluka?.name?.en}` : ""}`
                                            : "-"}
                                    </TableCell>
                                    <TableCell className="text-xs text-gray-500 py-4" >
                                        {c.complainer?.phone || "-"}
                                    </TableCell>
                                    <TableCell className="text-xs text-gray-500 py-4" >
                                        <div className="line-clamp-1" title={c.subject}>
                                            {c.subject}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-xs text-gray-400 tabular-nums py-4" >
                                        {new Date(c.createdAt).toLocaleDateString()}
                                    </TableCell>
                                    <TableCell className="py-4 pr-6 ">
                                        <button
                                            onClick={() => onViewComplaint?.(c._id)}
                                            className="text-blue-600 hover:text-blue-800 text-xs font-bold uppercase">
                                            View
                                        </button>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {sortedComplaints.length === 0 && (
                                <TableRow>
                                    <TableCell
                                        colSpan={7}
                                        className="h-24 text-center text-xs text-muted-foreground"
                                        borderHorizontal="none"
                                        borderVertical="none"
                                        align="center"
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
