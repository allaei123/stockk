"use client";

import {
    Radar,
    RadarChart as RechartsRadarChart,
    PolarGrid,
    PolarAngleAxis,
    ResponsiveContainer,
} from "recharts";

type DataPoint = {
    subject: string;
    A: number;
    fullMark: number;
};

const defaultData: DataPoint[] = [
    { subject: "Growth", A: 120, fullMark: 150 },
    { subject: "Value", A: 98, fullMark: 150 },
    { subject: "Risk", A: 86, fullMark: 150 },
    { subject: "Sentiment", A: 99, fullMark: 150 },
    { subject: "Efficiency", A: 85, fullMark: 150 },
];

export function RadarChart({ data = defaultData }: { data?: DataPoint[] }) {
    return (
        <div className="w-full h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
                <RechartsRadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                    <PolarGrid stroke="rgba(255,255,255,0.05)" />
                    <PolarAngleAxis
                        dataKey="subject"
                        tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10, fontWeight: 500 }}
                    />
                    <Radar
                        name="Stock"
                        dataKey="A"
                        stroke="oklch(0.6 0.25 285)"
                        fill="oklch(0.6 0.25 285)"
                        fillOpacity={0.3}
                    />
                </RechartsRadarChart>
            </ResponsiveContainer>
        </div>
    );
}
