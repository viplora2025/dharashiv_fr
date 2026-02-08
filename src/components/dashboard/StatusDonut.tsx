
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface DataPoint {
    name: string;
    value: number;
    color: string;
}

interface Props {
    data: DataPoint[];
}

export const StatusDonut: React.FC<Props> = ({ data }) => {
    const total = data.reduce((acc, curr) => acc + curr.value, 0);

    return (
        <div className="h-[300px] w-full bg-white dark:bg-slate-900/50 p-4 rounded-xl border border-gray-100 dark:border-[#094C4C] flex flex-col">
            <h3 className="text-sm font-bold mb-2 text-gray-500 uppercase tracking-wider">Status Overview</h3>
            <div className="flex-1 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                        <Legend verticalAlign="bottom" height={36} />
                    </PieChart>
                </ResponsiveContainer>
                {/* Center Text */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none pb-8">
                    <span className="text-3xl font-black text-gray-800 dark:text-white">{total}</span>
                    <p className="text-[10px] uppercase text-gray-400 font-bold">Total</p>
                </div>
            </div>
        </div>
    );
};
