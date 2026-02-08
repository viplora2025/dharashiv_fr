
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface KPIProps {
    title: string;
    value: string | number;
    change?: string;
    trend?: 'up' | 'down' | 'neutral';
    icon: React.ReactNode;
    color: string; // Expecting a text color class, e.g., "text-orange-500"
}

export const KPICard: React.FC<KPIProps> = ({ title, value, change, trend, icon, color }) => {
    return (
        <Card className="shadow-sm bg-white dark:bg-slate-900/50 rounded-xl border border-gray-100 dark:border-[#094C4C]">
            <CardContent className="p-6 ">
                <div className="flex items-center gap-3 mb-3 ">
                    {/* Icon Wrapper - Cloning the icon to force size/color if needed, or just relying on parent color class */}
                    <div className={`${color} [&>svg]:w-8 [&>svg]:h-8`}>
                        {icon}
                    </div>
                    <div className={`text-3xl font-bold ${color}`}>
                        {value}
                    </div>
                </div>

                <div className="flex justify-between items-end">
                    <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                        {title}
                    </p>
                    {/* Optional: Keep trend but make it subtle? User image didn't show it but it's useful data. 
                 I'll hide it for now to match exactly the requested look, 
                 or maybe put it very small next to title. 
                 Let's stick to the requested "look" -> Just Title. 
             */}
                </div>
            </CardContent>
        </Card>
    );
};
