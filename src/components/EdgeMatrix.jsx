import React from 'react';
import { 
  Globe, 
  Wifi, 
  ArrowUpRight, 
  Zap, 
  Activity, 
  ShieldCheck, 
  Server,
  Sparkles
} from 'lucide-react';

export default function EdgeMatrix({
  regions,
  onProbeSpecificRegion,
  selectedRegion,
  onSelectRegion
}) {
  // Color helper according to latency thresholds
  const getLatencyBadgeClass = (latency) => {
    if (latency < 30) {
      return 'bg-primary/10 text-primary border-primary/30 shadow-glow-primary';
    } else if (latency < 60) {
      return 'bg-secondary/10 text-secondary border-secondary/30 shadow-glow-secondary';
    } else if (latency < 100) {
      return 'bg-tertiary/10 text-tertiary border-tertiary/30';
    } else {
      return 'bg-error/10 text-error border-error/30';
    }
  };

  return (
    <div className="glass-panel rounded-2xl p-5 border border-outline mb-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-primary" />
            <h2 className="text-base font-bold font-sans text-white tracking-tight">
              Regional Edge Matrix & Probe Nodes
            </h2>
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-surface-container border border-outline text-zinc-300">
              {regions.length} Active PoPs
            </span>
          </div>
          <p className="text-xs text-zinc-400 font-mono mt-0.5">
            Distributed edge clusters monitoring global latency, jitter variance, and packet loss
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-primary"></span> &lt;30ms
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-secondary"></span> &lt;60ms
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-tertiary"></span> &lt;100ms
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-error"></span> &gt;100ms
          </span>
        </div>
      </div>

      {/* Grid of Regional Probe Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {regions.map((region) => {
          const isSelected = selectedRegion === region.id;
          const badgeClass = getLatencyBadgeClass(region.currentLatency);

          return (
            <div
              key={region.id}
              onClick={() => onSelectRegion(isSelected ? 'all' : region.id)}
              className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden group ${
                isSelected
                  ? 'bg-surface-container border-primary/60 shadow-glow-primary ring-1 ring-primary/40'
                  : 'bg-surface/90 border-outline hover:border-zinc-500 hover:bg-surface-container/70'
              }`}
            >
              {/* Radar pulse beacon on top right */}
              <div className="absolute top-3 right-3 flex items-center justify-center">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                </span>
              </div>

              {/* Node City & Region */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl leading-none">{region.flag}</span>
                <div>
                  <h3 className="text-sm font-bold text-white font-sans flex items-center gap-1.5">
                    {region.name}
                  </h3>
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
                    {region.id} • {region.regionCode}
                  </span>
                </div>
              </div>

              {/* Main Latency Badge Display */}
              <div className="flex items-center justify-between my-3 p-2.5 rounded-lg bg-surface-container/90 border border-outline/60">
                <span className="text-xs text-zinc-400 font-mono">RTT Ping:</span>
                <span className={`text-sm font-mono font-bold px-2.5 py-0.5 rounded-md border ${badgeClass}`}>
                  {region.currentLatency.toFixed(1)} ms
                </span>
              </div>

              {/* Node Specs Breakdown */}
              <div className="space-y-1 text-[11px] font-mono text-zinc-400">
                <div className="flex items-center justify-between">
                  <span>Jitter:</span>
                  <span className="text-zinc-200">{region.jitter}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Packet Loss:</span>
                  <span className={region.packetLoss === '0.00%' ? 'text-primary' : 'text-tertiary'}>
                    {region.packetLoss}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>ISP Direct:</span>
                  <span className="text-zinc-300 truncate max-w-[120px]" title={region.isp}>
                    {region.isp}
                  </span>
                </div>
              </div>

              {/* Bottom Card Action */}
              <div className="mt-3 pt-2.5 border-t border-outline/50 flex items-center justify-between">
                <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-primary" />
                  {region.uptime} Up
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onProbeSpecificRegion(region.id);
                  }}
                  className="flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-1 rounded bg-surface border border-outline hover:border-primary text-zinc-300 hover:text-primary transition-colors"
                >
                  <Zap className="w-2.5 h-2.5 text-primary fill-primary" />
                  Probe Node
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
