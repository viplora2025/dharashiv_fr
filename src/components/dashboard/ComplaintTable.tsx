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

interface Complaint {
    _id: string;
    complaintId: string;
    subject: string;
    status: string;
    createdAt: string;
    department?: {
        name: {
            en: string;
        }
    } | null;
}

interface Props {
    complaints: any[]; // Using any to match the prop passed in parent, but casting inside for safety
}

const statusColors: Record<string, string> = {
    open: "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-700",
    "in-progress": "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/40 dark:text-blue-300 dark:border-blue-700",
    resolved: "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-700",
    closed: "bg-rose-100 text-rose-700 border-rose-300 dark:bg-rose-900/40 dark:text-rose-300 dark:border-rose-700",
};

export const ComplaintTable: React.FC<Props> = ({ complaints }) => {
    // Sort by date desc
    const sortedComplaints = [...complaints].sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    return (
        <Card className="col-span-1 shadow-sm bg-white dark:bg-slate-900/50 rounded-xl border border-gray-100 dark:border-[#094C4C]">
            <CardHeader className="pb-3 border-b border-gray-100 dark:border-white/5 mb-2">
                <CardTitle className="text-sm font-bold uppercase tracking-wider text-gray-500">
                    Recent Complaints
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <div className="overflow-auto max-h-[500px]">
                    <Table className="w-full">
                        <TableHeader className="bg-white dark:bg-slate-900 sticky top-0 z-10 shadow-sm">
                            <TableRow className="hover:bg-transparent border-none">
                                <TableHead
                                    className="w-[100px] font-bold text-xs uppercase pl-6"
                                    bgColor="bg-transparent"
                                    textColor="text-gray-400"
                                    borderHorizontal="none"
                                    borderVertical="none"
                                >
                                    ID
                                </TableHead>
                                <TableHead
                                    className="font-bold text-xs uppercase"
                                    bgColor="bg-transparent"
                                    textColor="text-gray-400"
                                    borderHorizontal="none"
                                    borderVertical="none"
                                >
                                    Subject
                                </TableHead>
                                <TableHead
                                    className="font-bold text-xs uppercase"
                                    bgColor="bg-transparent"
                                    textColor="text-gray-400"
                                    borderHorizontal="none"
                                    borderVertical="none"
                                >
                                    Department
                                </TableHead>
                                <TableHead
                                    className="w-[120px] font-bold text-xs uppercase"
                                    bgColor="bg-transparent"
                                    textColor="text-gray-400"
                                    borderHorizontal="none"
                                    borderVertical="none"
                                >
                                    Status
                                </TableHead>
                                <TableHead
                                    className="w-[120px] font-bold text-xs uppercase text-right pr-6"
                                    bgColor="bg-transparent"
                                    textColor="text-gray-400"
                                    borderHorizontal="none"
                                    borderVertical="none"
                                    align="right"
                                >
                                    Date
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sortedComplaints.slice(0, 50).map((c) => (
                                <TableRow
                                    key={c._id}
                                    className="hover:bg-gray-50/50 dark:hover:bg-slate-800/50 transition-colors border-current"
                                >
                                    <TableCell
                                        className="font-mono text-xs text-gray-500 pl-6 py-4"
                                        borderHorizontal="none"
                                        borderVertical="none"
                                    >
                                        #{c.complaintId?.slice(-6) || c._id.slice(-6)}
                                    </TableCell>
                                    <TableCell
                                        className="font-medium text-sm text-gray-700 dark:text-gray-200 py-4"
                                        borderHorizontal="none"
                                        borderVertical="none"
                                    >
                                        <div className="line-clamp-1" title={c.subject}>
                                            {c.subject}
                                        </div>
                                    </TableCell>
                                    <TableCell
                                        className="text-xs text-gray-500 py-4"
                                        borderHorizontal="none"
                                        borderVertical="none"
                                    >
                                        {c.department?.name?.en || "Unassigned"}
                                    </TableCell>
                                    <TableCell
                                        className="py-4"
                                        borderHorizontal="none"
                                        borderVertical="none"
                                    >
                                        <div className={cn(
                                            "inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide border",
                                            statusColors[c.status] || 'bg-gray-100 text-gray-800 border-gray-200'
                                        )}>
                                            {c.status}
                                        </div>
                                    </TableCell>
                                    <TableCell
                                        className="text-xs text-gray-400 text-right tabular-nums pr-6 py-4"
                                        borderHorizontal="none"
                                        borderVertical="none"
                                        align="right"
                                    >
                                        {new Date(c.createdAt).toLocaleDateString()}
                                    </TableCell>
                                </TableRow>
                            ))}
                            {sortedComplaints.length === 0 && (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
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
            </CardContent>
        </Card>
    );
};
