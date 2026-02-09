"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell, ReferenceLine } from "recharts";

interface FinancialsChartProps {
    data: Array<{
        date: string;
        revenue: number;
        netIncome: number;
    }>;
}

export function FinancialsChart({ data }: FinancialsChartProps) {
    if (!data || data.length === 0) return <div className="text-muted-foreground text-xs p-8 text-center bg-white/5 rounded-xl border border-white/5">No historical financial data available</div>;

    const reversed = [...data].reverse();
    const maxAbsNetIncome = Math.max(
        ...reversed.map((item) => Math.abs(Number(item.netIncome) || 0)),
        0
    );

    const netIncomeDivisor = maxAbsNetIncome >= 1_000_000_000
        ? 1_000_000_000
        : maxAbsNetIncome >= 1_000_000
            ? 1_000_000
            : 1_000;
    const netIncomeUnit = netIncomeDivisor === 1_000_000_000 ? "B" : netIncomeDivisor === 1_000_000 ? "M" : "K";

    // Process data to show Revenue and Net Income over years
    const chartData = reversed.map(item => ({
        year: new Date(item.date).getFullYear().toString(),
        revenue: (Number(item.revenue) || 0) / 1_000_000_000, // Revenue always in Billions
        netIncome: (Number(item.netIncome) || 0) / netIncomeDivisor // Dynamic for visibility
    }));

    const netIncomeVals = chartData.map((d) => Number(d.netIncome)).filter((v) => Number.isFinite(v));
    const niMin = Math.min(...netIncomeVals, 0);
    const niMax = Math.max(...netIncomeVals, 0);
    const niRange = Math.abs(niMax - niMin);
    const niPad = niRange > 0
        ? Math.max(niRange * 0.2, Math.max(Math.abs(niMax), Math.abs(niMin)) * 0.1, 0.1)
        : Math.max(Math.abs(niMax) * 0.2, 0.1);
    const netIncomeDomain: [number, number] = [niMin - niPad, niMax + niPad];

    return (
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                    <ReferenceLine y={0} yAxisId="netIncome" stroke="#ffffff22" strokeDasharray="4 4" />
                    <XAxis
                        dataKey="year"
                        stroke="#ffffff40"
                        fontSize={10}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        yAxisId="revenue"
                        stroke="#ffffff40"
                        fontSize={10}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `$${value}B`}
                    />
                    <YAxis
                        yAxisId="netIncome"
                        orientation="right"
                        stroke="#ffffff50"
                        fontSize={10}
                        tickLine={false}
                        axisLine={false}
                        domain={netIncomeDomain}
                        tickFormatter={(value) => `${value.toFixed(1)}${netIncomeUnit}`}
                    />
                    <Tooltip
                        cursor={{ fill: "rgba(99,102,241,0.08)" }}
                        contentStyle={{ backgroundColor: "#050507", border: "1px solid #ffffff18", borderRadius: "12px", fontSize: "12px", color: "#e5e7eb" }}
                        labelStyle={{ color: "#e5e7eb", fontWeight: 700 }}
                        itemStyle={{ fontWeight: "bold" }}
                        formatter={(value: number, name: string) => {
                            if (name === "Revenue") return [`$${value.toFixed(2)}B`, name];
                            return [`${value.toFixed(2)}${netIncomeUnit}`, name];
                        }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: "10px", paddingTop: "20px" }} />
                    <Bar
                        name="Revenue"
                        yAxisId="revenue"
                        dataKey="revenue"
                        fill="var(--primary)"
                        radius={[4, 4, 0, 0]}
                        activeBar={false}
                        isAnimationActive={false}
                    />
                    <Bar
                        name="Net Income"
                        yAxisId="netIncome"
                        dataKey="netIncome"
                        radius={[4, 4, 0, 0]}
                        activeBar={false}
                        isAnimationActive={false}
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`ni-${index}`} fill={entry.netIncome >= 0 ? "#10b981" : "#ef4444"} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
