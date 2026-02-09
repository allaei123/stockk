"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";

type RatiosChartProps = {
    data: Array<{
        date: string;
        returnOnEquity?: number;
        operatingProfitMargin?: number;
        grossProfitMargin?: number;
    }>;
};

export function RatiosChart({ data }: RatiosChartProps) {
    if (!data || data.length === 0) {
        return (
            <div className="text-muted-foreground text-xs p-8 text-center bg-white/5 rounded-xl border border-white/5">
                No ratio history available
            </div>
        );
    }

    const chartData = [...data].reverse().map((item) => ({
        year: new Date(item.date).getFullYear().toString(),
        roe: item.returnOnEquity ? item.returnOnEquity * 100 : 0,
        opm: item.operatingProfitMargin ? item.operatingProfitMargin * 100 : 0,
        gpm: item.grossProfitMargin ? item.grossProfitMargin * 100 : 0,
    }));

    return (
        <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <XAxis dataKey="year" stroke="#ffffff40" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis
                        stroke="#ffffff40"
                        fontSize={10}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(v) => `${v.toFixed(0)}%`}
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: "#0a0a0a", border: "1px solid #ffffff10", borderRadius: "12px", fontSize: "12px" }}
                        itemStyle={{ fontWeight: "bold" }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: "10px", paddingTop: "8px" }} />
                    <Line name="ROE" type="monotone" dataKey="roe" stroke="var(--primary)" strokeWidth={2} dot={false} />
                    <Line name="Op Margin" type="monotone" dataKey="opm" stroke="#10b981" strokeWidth={2} dot={false} />
                    <Line name="Gross Margin" type="monotone" dataKey="gpm" stroke="#f59e0b" strokeWidth={2} dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
