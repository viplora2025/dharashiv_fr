
import React from 'react';
import { KPICard } from './KPICard';
import { StatusDonut } from './StatusDonut';
import { ComplaintTable } from './ComplaintTable';
import { Inbox, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface DashboardStats {
    total: number;
    open: number;
    "in-progress": number;
    resolved: number;
    closed: number;
}

interface Props {
    complaints: any[];
    stats?: DashboardStats;
    currentPage?: number;
    totalPages?: number;
    itemsPerPage?: number;
    onPageChange?: (page: number) => void;
    onViewComplaint?: (id: string) => void;
}

export const DashboardOverview: React.FC<Props> = ({ complaints, stats, currentPage = 1, totalPages = 1, itemsPerPage = 20, onPageChange, onViewComplaint }) => {

    // 1. Map stats to cards (Default to 0 if undefined)
    const { total, open, "in-progress": inProgress, resolved, closed } = stats || {
        total: 0,
        open: 0,
        "in-progress": 0,
        resolved: 0,
        closed: 0
    };

    // 2. Prepare Donut Data from Stats
    const donutData = [
        { name: 'Pending', value: open, color: '#f59e0b' },      // Amber
        { name: 'In Progress', value: inProgress, color: '#3b82f6' }, // Blue
        { name: 'Resolved', value: resolved, color: '#10b981' }, // Emerald
        { name: 'Closed', value: closed, color: '#be123c' },     // Rose
    ].filter(d => d.value > 0);

    return (
        <div className="space-y-6 mb-8 animate-in slide-in-from-top-4 duration-700">

            {/* 1. KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <KPICard
                    title="Total Complaints"
                    value={total}
                    trend="neutral"
                    change=""
                    icon={<Inbox />}
                    color="text-purple-600 dark:text-purple-400"
                />
                <KPICard
                    title="Pending"
                    value={open}
                    trend="neutral"
                    change=""
                    icon={<AlertCircle />}
                    color="text-amber-500 dark:text-amber-400"
                />
                <KPICard
                    title="In-Progress"
                    value={inProgress}
                    trend="neutral"
                    change=""
                    icon={<Clock />}
                    color="text-blue-500 dark:text-blue-400"
                />
                <KPICard
                    title="Resolved"
                    value={resolved}
                    trend="neutral"
                    change=""
                    icon={<CheckCircle />}
                    color="text-emerald-500 dark:text-emerald-400"
                />
            </div>

            {/* 2. Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-7 gap-6">



                {/* Secondary Chart (Donut) */}
                <div className="lg:col-span-3">
                    <StatusDonut data={donutData} />
                </div>
            </div>

            {/* 3. Recent Complaints Table */}
            <div className="mt-2">
                <ComplaintTable
                    complaints={complaints}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    itemsPerPage={itemsPerPage}
                    onPageChange={onPageChange}
                    onViewComplaint={onViewComplaint}
                />
            </div>

        </div>
    );
};
