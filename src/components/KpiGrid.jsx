import React, { useState } from 'react';
import { 
  Activity, 
  CheckCircle2, 
  Server, 
  ShieldAlert, 
  TrendingDown, 
  ArrowDownRight, 
  Sparkles,
  Zap,
  Globe2
} from 'lucide-react';

export default function KpiGrid({ 
  avgLatency, 
  p99Latency, 
  uptimeBlocks, 
  totalNodes = 48,
  activeNodes = 48,
  sparklineData = [] 
}) {
  const [hoveredBlock, setHoveredBlock] = useState(null);

  // Normalize sparkline points into SVG polyline coordinate points
  const getSparklinePoints = () => {
    if (!sparklineData || sparklineData.length === 0) {
      return "0,20 15,18 30,12 45,15 60,8 75,14 90,6 105,10 120,4";
    }
    const values = sparklineData.map(d => (typeof d === 'number' ? d : d.avg || 25));
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;
    const width = 120;
    const height = 28;

    return values.map((val, idx) => {
      const x = (idx / (values.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 6) - 3;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
  };

  const slaThreshold = 120.0;
  const p99Headroom = (slaThreshold - p99Latency).toFixed(1);
  const p99Percentage = Math.min(100, Math.round((p99Latency / slaThreshold) * 100));

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      
      {/* 1. Global Average Latency Card */}
      <div className="glass-panel glass-panel-hover rounded-2xl p-5 border border-outline relative overflow-hidden transition-all group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-all pointer-events-none"></div>
        
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider font-mono">
            Global Avg Latency
          </span>
          <div className="p-2 rounded-xl bg-surface-container border border-primary/20 text-primary group-hover:shadow-glow-primary transition-all">
            <Activity className="w-4 h-4" />
          </div>
        </div>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl font-bold font-mono text-white tracking-tight">
            {avgLatency}
          </span>
          <span className="text-sm font-mono text-zinc-400">ms</span>
          
          <div className="ml-auto flex items-center gap-1 text-[11px] font-mono font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">
            <TrendingDown className="w-3 h-3" />
            <span>-2.8ms</span>
          </div>
        </div>

        {/* Mini Sparkline Visualization */}
        <div className="flex items-center justify-between pt-2 border-t border-outline/50">
          <div className="flex flex-col">
            <span className="text-[10px] text-zinc-500 font-mono">Realtime Trend</span>
            <span className="text-[11px] font-medium text-emerald-400 font-mono">Optimal</span>
          </div>
          
          <div className="w-28 h-7">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 120 28">
              <polyline
                fill="none"
                stroke="#4edea3"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={getSparklinePoints()}
                className="drop-shadow-[0_0_6px_rgba(78,222,163,0.6)]"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* 2. 24h System Uptime Heatmap Card */}
      <div className="glass-panel glass-panel-hover rounded-2xl p-5 border border-outline relative overflow-hidden transition-all group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-2xl group-hover:bg-secondary/10 transition-all pointer-events-none"></div>

        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider font-mono">
            24h Uptime Heatmap
          </span>
          <div className="p-2 rounded-xl bg-surface-container border border-secondary/20 text-secondary group-hover:shadow-glow-secondary transition-all">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl font-bold font-mono text-white tracking-tight">
            99.985%
          </span>
          <div className="ml-auto flex items-center gap-1 text-[11px] font-mono text-zinc-300 bg-surface-container px-2 py-0.5 rounded-full border border-outline">
            <span>0 Outages</span>
          </div>
        </div>

        {/* 48-Slot Status Blocks Matrix */}
        <div className="pt-2 border-t border-outline/50 relative">
          <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono mb-1.5">
            <span>24h ago</span>
            <span className="text-zinc-400">48 buckets (30m)</span>
            <span>Now</span>
          </div>

          <div className="grid grid-flow-col auto-cols-fr gap-0.5 h-3.5 bg-surface-container/60 p-0.5 rounded border border-outline/40">
            {uptimeBlocks.map((block, i) => {
              const isDegraded = block.status === 'degraded';
              return (
                <div
                  key={block.id || i}
                  onMouseEnter={() => setHoveredBlock(block)}
                  onMouseLeave={() => setHoveredBlock(null)}
                  className={`h-full rounded-[1px] transition-all cursor-pointer hover:scale-125 hover:z-10 ${
                    isDegraded 
                      ? 'bg-tertiary shadow-[0_0_6px_#ffb95f]' 
                      : 'bg-primary hover:bg-emerald-300'
                  }`}
                  title={`${block.time}: ${block.uptime} (${block.events})`}
                />
              );
            })}
          </div>

          {/* Hovered Block Tooltip */}
          {hoveredBlock && (
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 z-20 px-2.5 py-1 bg-surface-high border border-outline text-[11px] font-mono text-white rounded shadow-xl whitespace-nowrap pointer-events-none">
              <span className="text-primary font-bold">{hoveredBlock.time}</span>: {hoveredBlock.uptime} • {hoveredBlock.avgLatency}
            </div>
          )}
        </div>
      </div>

      {/* 3. Active Edge Nodes Card */}
      <div className="glass-panel glass-panel-hover rounded-2xl p-5 border border-outline relative overflow-hidden transition-all group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-all pointer-events-none"></div>

        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider font-mono">
            Active Edge Nodes
          </span>
          <div className="p-2 rounded-xl bg-surface-container border border-primary/20 text-emerald-400 group-hover:shadow-glow-primary transition-all">
            <Globe2 className="w-4 h-4" />
          </div>
        </div>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl font-bold font-mono text-white tracking-tight">
            {activeNodes}
          </span>
          <span className="text-sm font-mono text-zinc-400">/ {totalNodes} POPs</span>
          
          <div className="ml-auto flex items-center gap-1 text-[11px] font-mono text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            100% UP
          </div>
        </div>

        {/* Global Dispersal Tags */}
        <div className="flex items-center justify-between pt-2 border-t border-outline/50 text-[10px] font-mono">
          <span className="text-zinc-400">Global PoPs:</span>
          <div className="flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 rounded bg-surface-container border border-outline text-zinc-300">EU: 14</span>
            <span className="px-1.5 py-0.5 rounded bg-surface-container border border-outline text-zinc-300">NA: 16</span>
            <span className="px-1.5 py-0.5 rounded bg-surface-container border border-outline text-zinc-300">AP: 14</span>
            <span className="px-1.5 py-0.5 rounded bg-surface-container border border-outline text-zinc-300">SA: 4</span>
          </div>
        </div>
      </div>

      {/* 4. P99 Latency & SLA Warning Card */}
      <div className="glass-panel glass-panel-hover rounded-2xl p-5 border border-outline relative overflow-hidden transition-all group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary/5 rounded-full blur-2xl group-hover:bg-tertiary/10 transition-all pointer-events-none"></div>

        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider font-mono">
            P99 Tail SLA Latency
          </span>
          <div className="p-2 rounded-xl bg-surface-container border border-tertiary/20 text-tertiary group-hover:shadow-lg transition-all">
            <ShieldAlert className="w-4 h-4" />
          </div>
        </div>

        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-3xl font-bold font-mono text-white tracking-tight">
            {p99Latency}
          </span>
          <span className="text-sm font-mono text-zinc-400">ms</span>
          
          <div className="ml-auto text-[11px] font-mono px-2 py-0.5 rounded-full border border-primary/20 bg-primary/10 text-primary font-medium">
            Safe (+{p99Headroom}ms)
          </div>
        </div>

        {/* SLA Progress Gauge */}
        <div className="pt-2 border-t border-outline/50">
          <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 mb-1">
            <span>SLA Target: 120ms</span>
            <span className={p99Percentage > 85 ? 'text-tertiary font-bold' : 'text-primary'}>
              {p99Percentage}% of limit
            </span>
          </div>
          
          <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden border border-outline/60 p-[1px] relative">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                p99Percentage > 80 
                  ? 'bg-gradient-to-r from-secondary to-tertiary shadow-[0_0_8px_#ffb95f]' 
                  : 'bg-gradient-to-r from-secondary to-primary shadow-glow-secondary'
              }`}
              style={{ width: `${p99Percentage}%` }}
            />
          </div>
        </div>

      </div>

    </div>
  );
}
