
import React from 'react';
import { KPICard } from './KPICard';
import { StatusDonut } from './StatusDonut';
import { ComplaintTable } from './ComplaintTable';
import { Inbox, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface Props {
    complaints: any[];
}

export const DashboardOverview: React.FC<Props> = ({ complaints }) => {
    // 1. Calculate KPIs
    const total = complaints.length;
    const resolved = complaints.filter(c => c.status === 'resolved' || c.status === 'closed').length;
    const pending = complaints.filter(c => c.status === 'open' || c.status === 'in-progress').length;
    const resolutionRate = total > 0 ? Math.round((resolved / total) * 100) : 0;

    // 2. Prepare Donut Data
    const statusCounts = {
        open: complaints.filter(c => c.status === 'open').length,
        progress: complaints.filter(c => c.status === 'in-progress').length,
        resolved: complaints.filter(c => c.status === 'resolved').length,
        closed: complaints.filter(c => c.status === 'closed').length,
    };

    const donutData = [
        { name: 'Pending', value: statusCounts.open, color: '#f59e0b' },      // Amber
        { name: 'In Progress', value: statusCounts.progress, color: '#3b82f6' }, // Blue
        { name: 'Resolved', value: statusCounts.resolved, color: '#10b981' }, // Emerald
        { name: 'Closed', value: statusCounts.closed, color: '#be123c' },     // Rose
    ].filter(d => d.value > 0);

    // 3. Prepare Treemap Data (By Department)
    const deptCounts: Record<string, number> = {};
    complaints.forEach(c => {
        const deptName = c.department?.name?.en || "Unassigned";
        deptCounts[deptName] = (deptCounts[deptName] || 0) + 1;
    });

    // Color palette for departments
    const colors = ['#8884d8', '#83a6ed', '#8dd1e1', '#82ca9d', '#a4de6c', '#d0ed57', '#ffc658'];

    const treemapData = Object.keys(deptCounts).map((name, i) => ({
        name,
        size: deptCounts[name],
        fill: colors[i % colors.length]
    }));

    // 4. Heatmap Dates
    const dates = complaints.map(c => c.createdAt);

    return (
        <div className="space-y-6 mb-8 animate-in slide-in-from-top-4 duration-700">

            {/* 1. KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <KPICard
                    title="Total Complaints"
                    value={total}
                    trend="up"
                    change="+12%"
                    icon={<Inbox />}
                    color="text-purple-600 dark:text-purple-400"
                />
                <KPICard
                    title="Pending Attention"
                    value={pending}
                    trend="down"
                    change="-5%"
                    icon={<AlertCircle />}
                    color="text-amber-500 dark:text-amber-400"
                />
                <KPICard
                    title="Resolved Cases"
                    value={resolved}
                    trend="up"
                    change="+8%"
                    icon={<CheckCircle />}
                    color="text-emerald-500 dark:text-emerald-400"
                />
                <KPICard
                    title="Resolution Rate"
                    value={`${resolutionRate}%`}
                    trend="neutral"
                    icon={<Clock />}
                    color="text-blue-500 dark:text-blue-400"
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
            <div className="mt-8">
                <ComplaintTable complaints={complaints} />
            </div>

        </div>
    );
};
