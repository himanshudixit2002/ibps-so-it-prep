"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useHydrated } from "@/lib/store";

const axis = { stroke: "var(--faint)", fontSize: 11, tickLine: false, axisLine: false } as const;
const tooltipStyle = {
  contentStyle: {
    background: "var(--surface-solid)",
    border: "1px solid var(--border-strong)",
    borderRadius: 12,
    fontSize: 12,
    color: "var(--fg)",
    boxShadow: "0 20px 40px -20px rgba(0,0,0,0.5)",
  },
  labelStyle: { color: "var(--muted)" },
  itemStyle: { color: "var(--fg)" },
  cursor: { fill: "var(--surface-2)", stroke: "var(--border-strong)" },
};

function Frame({ height, children }: { height: number; children: React.ReactElement }) {
  const hydrated = useHydrated();
  if (!hydrated) return <div style={{ height }} className="animate-pulse rounded-xl bg-surface-2/40" />;
  return (
    <div style={{ height }} className="w-full">
      <ResponsiveContainer width="100%" height="100%">
        {children}
      </ResponsiveContainer>
    </div>
  );
}

export interface SeriesDef {
  key: string;
  name: string;
  color: string;
}

export function LineTrend({ data, xKey, series, height = 280, yMax }: { data: Record<string, unknown>[]; xKey: string; series: SeriesDef[]; height?: number; yMax?: number }) {
  return (
    <Frame height={height}>
      <LineChart data={data} margin={{ top: 10, right: 10, left: -18, bottom: 0 }}>
        <CartesianGrid stroke="var(--grid)" vertical={false} />
        <XAxis dataKey={xKey} {...axis} />
        <YAxis {...axis} domain={[0, yMax ?? "auto"]} />
        <Tooltip {...tooltipStyle} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        {series.map((s) => (
          <Line key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={s.color} strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 6 }} connectNulls />
        ))}
      </LineChart>
    </Frame>
  );
}

export function AreaTrend({ data, xKey, dataKey, name, color = "#a78bfa", height = 240, yMax = 100 }: { data: Record<string, unknown>[]; xKey: string; dataKey: string; name: string; color?: string; height?: number; yMax?: number }) {
  const gid = `area-${dataKey}`;
  return (
    <Frame height={height}>
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.5} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="var(--grid)" vertical={false} />
        <XAxis dataKey={xKey} {...axis} />
        <YAxis {...axis} domain={[0, yMax]} />
        <Tooltip {...tooltipStyle} />
        <Area type="monotone" dataKey={dataKey} name={name} stroke={color} strokeWidth={2.5} fill={`url(#${gid})`} />
      </AreaChart>
    </Frame>
  );
}

export function Bars({ data, xKey, series, height = 280, stacked = false, yMax, layout = "horizontal" }: { data: Record<string, unknown>[]; xKey: string; series: SeriesDef[]; height?: number; stacked?: boolean; yMax?: number; layout?: "horizontal" | "vertical" }) {
  return (
    <Frame height={height}>
      <BarChart data={data} layout={layout} margin={{ top: 10, right: 10, left: layout === "vertical" ? 10 : -18, bottom: 0 }}>
        <CartesianGrid stroke="var(--grid)" vertical={layout === "vertical"} horizontal={layout === "horizontal"} />
        {layout === "horizontal" ? (
          <>
            <XAxis dataKey={xKey} {...axis} />
            <YAxis {...axis} domain={[0, yMax ?? "auto"]} />
          </>
        ) : (
          <>
            <XAxis type="number" {...axis} domain={[0, yMax ?? "auto"]} />
            <YAxis type="category" dataKey={xKey} {...axis} width={90} />
          </>
        )}
        <Tooltip {...tooltipStyle} />
        {series.length > 1 && <Legend wrapperStyle={{ fontSize: 12 }} />}
        {series.map((s, i) => (
          <Bar
            key={s.key}
            dataKey={s.key}
            name={s.name}
            fill={s.color}
            stackId={stacked ? "a" : undefined}
            radius={stacked ? (i === series.length - 1 ? [6, 6, 0, 0] : 0) : layout === "vertical" ? [0, 6, 6, 0] : [6, 6, 0, 0]}
            maxBarSize={42}
          />
        ))}
      </BarChart>
    </Frame>
  );
}

export function RadarSkills({ data, height = 300 }: { data: { subject: string; value: number }[]; height?: number }) {
  return (
    <Frame height={height}>
      <RadarChart data={data} outerRadius="72%">
        <PolarGrid stroke="var(--border-strong)" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: "var(--muted)", fontSize: 11 }} />
        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
        <Tooltip {...tooltipStyle} />
        <Radar dataKey="value" name="Score" stroke="#a78bfa" fill="#a78bfa" fillOpacity={0.35} strokeWidth={2} />
      </RadarChart>
    </Frame>
  );
}
