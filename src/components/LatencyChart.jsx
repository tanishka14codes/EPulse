import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Line
} from 'recharts';
import { 
  Clock, 
  Activity, 
  Layers, 
  Radio, 
  Maximize2, 
  AlertTriangle,
  Zap
} from 'lucide-react';

// Custom Dark Mode Recharts Tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface-high/95 backdrop-blur-md border border-outline p-3.5 rounded-xl shadow-2xl font-mono text-xs z-50">
        <div className="flex items-center justify-between gap-4 pb-2 mb-2 border-b border-outline/70">
          <span className="text-zinc-400 font-semibold">{label}</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
            TLS 1.3
          </span>
        </div>
        
        <div className="space-y-1.5">
          {payload.map((entry, index) => {
            let labelName = entry.name;
            if (entry.dataKey === 'avg') labelName = 'Global Avg';
            if (entry.dataKey === 'p50') labelName = 'P50 Median';
            if (entry.dataKey === 'p95') labelName = 'P95 Percentile';
            if (entry.dataKey === 'p99') labelName = 'P99 Tail SLA';

            return (
              <div key={`item-${index}`} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-sm shadow-sm"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-zinc-300">{labelName}:</span>
                </div>
                <span className="font-bold text-white tracking-tight">
                  {entry.value} <span className="text-[10px] text-zinc-400 font-normal">ms</span>
                </span>
              </div>
            );
          })}

          <div className="pt-1.5 mt-1 border-t border-outline/50 flex items-center justify-between text-[11px] text-zinc-400">
            <span>SLA Target:</span>
            <span className="text-emerald-400 font-medium">120.0 ms (Passed)</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export default function LatencyChart({
  timeRange,
  setTimeRange,
  data,
  isLiveStreaming
}) {
  const [showP50, setShowP50] = useState(false);
  const [showP95, setShowP95] = useState(false);
  const [showP99, setShowP99] = useState(true);
  const [showAvg, setShowAvg] = useState(true);

  // Compute live summary stats
  const values = data.map(d => d.avg).filter(Boolean);
  const minVal = values.length ? Math.min(...values).toFixed(1) : '18.2';
  const maxVal = values.length ? Math.max(...values).toFixed(1) : '48.6';
  const currentVal = values.length ? values[values.length - 1].toFixed(1) : '24.5';
  const avgVal = values.length ? (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1) : '28.1';

  return (
    <div className="glass-panel rounded-2xl p-5 border border-outline mb-6 relative overflow-hidden">
      
      {/* Glow background accent */}
      <div className="absolute -top-12 -left-12 w-64 h-64 bg-secondary/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Chart Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-bold font-sans text-white tracking-tight flex items-center gap-2">
              <Activity className="w-4 h-4 text-secondary" />
              Real-Time Latency & Tail SLA Telemetry
            </h2>
            {timeRange === 'LIVE' && isLiveStreaming && (
              <span className="flex items-center gap-1.5 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-secondary/10 text-secondary border border-secondary/30">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-ping"></span>
                STREAMING
              </span>
            )}
          </div>
          <p className="text-xs text-zinc-400 font-mono mt-0.5">
            Dynamic round-trip-time (RTT) across global edge network (SLA Limit: 120ms)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          
          {/* Metrics Multi-Toggle */}
          <div className="flex items-center p-1 bg-surface-container rounded-xl border border-outline text-xs font-mono">
            <button
              onClick={() => setShowAvg(!showAvg)}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                showAvg 
                  ? 'bg-secondary/20 text-secondary font-semibold border border-secondary/30' 
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              Avg
            </button>
            <button
              onClick={() => setShowP50(!showP50)}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                showP50 
                  ? 'bg-emerald-500/20 text-emerald-400 font-semibold border border-emerald-500/30' 
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              P50
            </button>
            <button
              onClick={() => setShowP95(!showP95)}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                showP95 
                  ? 'bg-purple-500/20 text-purple-400 font-semibold border border-purple-500/30' 
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              P95
            </button>
            <button
              onClick={() => setShowP99(!showP99)}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                showP99 
                  ? 'bg-tertiary/20 text-tertiary font-semibold border border-tertiary/30' 
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              P99 SLA
            </button>
          </div>

          {/* Time Range Tabs */}
          <div className="flex items-center p-1 bg-surface-container rounded-xl border border-outline text-xs font-mono">
            <button
              onClick={() => setTimeRange('LIVE')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg font-medium transition-all ${
                timeRange === 'LIVE'
                  ? 'bg-primary text-zinc-950 font-bold shadow-glow-primary'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Radio className="w-3 h-3" />
              LIVE
            </button>
            <button
              onClick={() => setTimeRange('1H')}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                timeRange === '1H'
                  ? 'bg-surface text-white border border-outline font-bold shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              1H
            </button>
            <button
              onClick={() => setTimeRange('24H')}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                timeRange === '24H'
                  ? 'bg-surface text-white border border-outline font-bold shadow-sm'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              24H
            </button>
          </div>

        </div>

      </div>

      {/* Main Interactive Recharts Telemetry Area */}
      <div className="w-full h-72 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              {/* Cyan Area Gradient for Avg Latency */}
              <linearGradient id="cyanGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4cd7f6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#4cd7f6" stopOpacity={0.0} />
              </linearGradient>

              {/* Primary Emerald Gradient for P50 */}
              <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4edea3" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#4edea3" stopOpacity={0.0} />
              </linearGradient>

              {/* Amber Gradient for P99 */}
              <linearGradient id="amberGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ffb95f" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#ffb95f" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#27272a"
              vertical={false}
            />

            <XAxis
              dataKey="timestamp"
              stroke="#52525b"
              tick={{ fill: '#71717a', fontSize: 10, fontFamily: 'JetBrains Mono' }}
              tickLine={false}
              axisLine={{ stroke: '#27272a' }}
              minTickGap={25}
            />

            <YAxis
              stroke="#52525b"
              tick={{ fill: '#71717a', fontSize: 10, fontFamily: 'JetBrains Mono' }}
              tickLine={false}
              axisLine={{ stroke: '#27272a' }}
              domain={[0, 140]}
              tickFormatter={(v) => `${v}ms`}
            />

            <Tooltip content={<CustomTooltip />} />

            {/* 120ms SLA Reference Threshold Line */}
            <ReferenceLine
              y={120}
              stroke="#ffb4ab"
              strokeDasharray="4 4"
              strokeWidth={1.5}
              label={{
                value: 'SLA LIMIT: 120ms',
                fill: '#ffb4ab',
                fontSize: 10,
                fontFamily: 'JetBrains Mono',
                position: 'insideTopRight',
              }}
            />

            {/* P50 Median Area */}
            {showP50 && (
              <Area
                type="monotone"
                dataKey="p50"
                name="p50"
                stroke="#4edea3"
                strokeWidth={1.5}
                fillOpacity={1}
                fill="url(#emeraldGradient)"
                isAnimationActive={false}
              />
            )}

            {/* Global Avg Latency Area (Main Hero Flow) */}
            {showAvg && (
              <Area
                type="monotone"
                dataKey="avg"
                name="avg"
                stroke="#4cd7f6"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#cyanGradient)"
                isAnimationActive={false}
              />
            )}

            {/* P95 Line */}
            {showP95 && (
              <Line
                type="monotone"
                dataKey="p95"
                name="p95"
                stroke="#a855f7"
                strokeWidth={1.5}
                strokeDasharray="2 2"
                dot={false}
                isAnimationActive={false}
              />
            )}

            {/* P99 Tail Latency Line */}
            {showP99 && (
              <Line
                type="monotone"
                dataKey="p99"
                name="p99"
                stroke="#ffb95f"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Statistical Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 mt-2 border-t border-outline/60 text-xs font-mono">
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container/60 border border-outline/50">
          <span className="text-zinc-400">Current Ping:</span>
          <span className="font-bold text-secondary text-glow-cyan">{currentVal} ms</span>
        </div>

        <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container/60 border border-outline/50">
          <span className="text-zinc-400">Window Min:</span>
          <span className="font-bold text-primary">{minVal} ms</span>
        </div>

        <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container/60 border border-outline/50">
          <span className="text-zinc-400">Window Max:</span>
          <span className="font-bold text-tertiary">{maxVal} ms</span>
        </div>

        <div className="flex items-center justify-between p-2.5 rounded-xl bg-surface-container/60 border border-outline/50">
          <span className="text-zinc-400">Mean Jitter:</span>
          <span className="font-bold text-white">±1.4 ms</span>
        </div>
      </div>

    </div>
  );
}
