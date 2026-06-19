import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";
import { useState } from "react";
import { chartData, chartData7, chartData30, chartData90 } from "../data/data";
import ChartSkeleton from './ChartSkeleton'

const AnalyticsChart = ({ loading }) => {
    const [range, setRange] = useState("30");

    const data =
        range === "7"
            ? chartData7
            : range === "30"
                ? chartData30
                : range === "90"
                    ? chartData90
                    : chartData;

    const xKey =
        range === "7"
            ? "day"
            : range === "30"
                ? "week"
                : "month";

    if(loading) {
        return <ChartSkeleton />
    }

    return (
        <div className="chart-container">
            <div className="chart-top">
                <div className="chart-header">
                    <h2>Audience Growth</h2>
                    <p>Follower growth over the last 6 months</p>
                </div>

                <div className="chart-actions">
                    <button
                        className={range === "7" ? "active" : ""}
                        onClick={() => setRange("7")}
                    >
                        7 Days
                    </button>

                    <button
                        className={range === "30" ? "active" : ""}
                        onClick={() => setRange("30")}
                    >
                        30 Days
                    </button>

                    <button
                        className={range === "90" ? "active" : ""}
                        onClick={() => setRange("90")}
                    >
                        90 Days
                    </button>

                    <button
                        className={range === "all" ? "active" : ""}
                        onClick={() => setRange("all")}
                    >
                        All
                    </button>
                </div>
            </div>


            <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={data}>
                    <defs>
                        <linearGradient
                            id="followersGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="5%"
                                stopColor="#6366f1"
                                stopOpacity={0.4}
                            />
                            <stop
                                offset="95%"
                                stopColor="#6366f1"
                                stopOpacity={0}
                            />
                        </linearGradient>
                    </defs>

                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.08)"
                    />

                    <XAxis
                        dataKey={xKey}
                        tick={{ fill: "#94a3b8" }}
                        axisLine={false}
                        tickLine={false}
                    />

                    <YAxis
                        tick={{ fill: "#94a3b8" }}
                        axisLine={false}
                        tickLine={false}
                    />

                    <Tooltip
                        contentStyle={{
                            backgroundColor: "#111827",
                            borderRadius: "8px",
                            border: "1px solid rgba(255,255,255,0.1)",
                            color: "#f8fafc",
                        }}
                    />

                    <Area
                        type="monotone"
                        dataKey="followers"
                        stroke="#6366f1"
                        strokeWidth={3}
                        fill="url(#followersGradient)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}

export default AnalyticsChart
