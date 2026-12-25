import React, { useState } from 'react';
import { 
  Server, 
  Search, 
  ExternalLink, 
  ShieldCheck, 
  Lock, 
  Zap, 
  CheckCircle2, 
  AlertCircle,
  Filter,
  ArrowRight
} from 'lucide-react';

export default function EndpointsTable({
  endpoints,
  onProbeUrl
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredEndpoints = endpoints.filter(ep => {
    const matchesSearch = 
      ep.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ep.url.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ep.protocol.toLowerCase().includes(searchQuery.toLowerCase());

    if (statusFilter === 'HEALTHY') return matchesSearch && ep.status === 200;
    if (statusFilter === 'WARN') return matchesSearch && ep.status !== 200;
    return matchesSearch;
  });

  return (
    <div className="glass-panel rounded-2xl p-5 border border-outline mb-6">
      
      {/* Header & Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-tertiary" />
            <h2 className="text-base font-bold font-sans text-white tracking-tight">
              Monitored Critical Cloud Endpoints
            </h2>
            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-surface-container border border-outline text-zinc-300">
              {filteredEndpoints.length} of {endpoints.length} Active
            </span>
          </div>
          <p className="text-xs text-zinc-400 font-mono mt-0.5">
            Continuous synthetic health probing, TLS certificate auditing, and latency SLAs
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter endpoint or URL..."
              className="bg-surface-container border border-outline focus:border-primary text-xs font-mono rounded-xl pl-9 pr-3 py-1.5 text-zinc-200 placeholder-zinc-500 focus:outline-none w-48 sm:w-60 transition-colors"
            />
          </div>

          {/* Status Filter Tabs */}
          <div className="flex items-center p-1 bg-surface-container rounded-xl border border-outline text-xs font-mono">
            <button
              onClick={() => setStatusFilter('ALL')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                statusFilter === 'ALL'
                  ? 'bg-surface text-white font-bold border border-outline shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              All ({endpoints.length})
            </button>
            <button
              onClick={() => setStatusFilter('HEALTHY')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                statusFilter === 'HEALTHY'
                  ? 'bg-primary/20 text-primary font-bold border border-primary/30'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Healthy
            </button>
          </div>
        </div>
      </div>

      {/* Endpoints Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left font-mono text-xs border-collapse">
          <thead>
            <tr className="border-b border-outline text-zinc-400 bg-surface-container/40">
              <th className="py-3 px-4 font-medium uppercase tracking-wider text-[11px]">Endpoint & URL</th>
              <th className="py-3 px-4 font-medium uppercase tracking-wider text-[11px]">Protocol</th>
              <th className="py-3 px-4 font-medium uppercase tracking-wider text-[11px]">HTTP Status</th>
              <th className="py-3 px-4 font-medium uppercase tracking-wider text-[11px]">RTT Latency</th>
              <th className="py-3 px-4 font-medium uppercase tracking-wider text-[11px]">PoP / SSL Valid</th>
              <th className="py-3 px-4 font-medium uppercase tracking-wider text-[11px] text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline/50">
            {filteredEndpoints.map((ep) => {
              const rttRatio = Math.min(100, Math.round((ep.rtt / ep.slaTarget) * 100));

              return (
                <tr 
                  key={ep.id}
                  className="hover:bg-surface-container/60 transition-colors group"
                >
                  {/* Name and URL */}
                  <td className="py-3.5 px-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-sans font-bold text-white group-hover:text-primary transition-colors text-sm">
                        {ep.name}
                      </span>
                      <span className="text-[11px] text-zinc-400 hover:text-zinc-300 truncate max-w-xs sm:max-w-sm flex items-center gap-1 font-mono">
                        {ep.url}
                      </span>
                    </div>
                  </td>

                  {/* Protocol Badge */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded-md bg-surface border border-outline text-zinc-300 text-[11px] font-semibold">
                      {ep.protocol}
                    </span>
                  </td>

                  {/* HTTP Status Code Badge */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {ep.status === 200 ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/30 font-semibold shadow-glow-primary">
                        <CheckCircle2 className="w-3 h-3" />
                        200 OK
                      </span>
                    ) : ep.status === 204 ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary/10 text-secondary border border-secondary/30 font-semibold">
                        <CheckCircle2 className="w-3 h-3" />
                        204 NO CONTENT
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-error/10 text-error border border-error/30 font-semibold">
                        <AlertCircle className="w-3 h-3" />
                        {ep.status} {ep.statusText}
                      </span>
                    )}
                  </td>

                  {/* RTT Latency with Mini Bar */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex flex-col gap-1 w-28">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-white">{ep.rtt.toFixed(1)} ms</span>
                        <span className="text-[10px] text-zinc-500 font-mono">/ {ep.slaTarget}ms</span>
                      </div>
                      <div className="w-full h-1.5 bg-surface rounded-full overflow-hidden border border-outline/50">
                        <div
                          className={`h-full rounded-full ${
                            rttRatio > 80 ? 'bg-tertiary' : 'bg-primary'
                          }`}
                          style={{ width: `${rttRatio}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* PoP & SSL Cert Expiry */}
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex flex-col gap-0.5 text-[11px]">
                      <span className="text-zinc-200 font-semibold flex items-center gap-1">
                        <Lock className="w-3 h-3 text-emerald-400" />
                        {ep.sslDaysLeft}d remaining
                      </span>
                      <span className="text-zinc-500 text-[10px]">
                        via {ep.nearestPop.toUpperCase()} • {ep.lastChecked}
                      </span>
                    </div>
                  </td>

                  {/* Action Button */}
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <button
                      onClick={() => onProbeUrl(ep.url)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface border border-outline hover:border-primary text-zinc-300 hover:text-primary font-sans font-medium text-xs transition-all active:scale-95"
                    >
                      <Zap className="w-3 h-3 text-primary fill-primary" />
                      Probe
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
}
