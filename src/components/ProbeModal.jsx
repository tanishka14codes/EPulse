import React, { useState } from 'react';
import { 
  X, 
  Zap, 
  Globe, 
  ShieldCheck, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  Loader2, 
  Server,
  Layers,
  Code2
} from 'lucide-react';
import { executeSyntheticProbe } from '../utils/mockTelemetry';
import { supabase } from '../lib/supabaseClient';

export default function ProbeModal({
  isOpen,
  onClose,
  defaultUrl = 'https://api.epulse.io/v1/health',
  regions = []
}) {
  const [url, setUrl] = useState(defaultUrl);
  const [method, setMethod] = useState('GET');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [probeResult, setProbeResult] = useState(null);
  const [supabaseSynced, setSupabaseSynced] = useState(false);
  const [activeResultTab, setActiveResultTab] = useState('waterfall'); // 'waterfall' | 'headers' | 'security'

  if (!isOpen) return null;

  const handleRunProbe = async (e) => {
    e?.preventDefault();
    if (!url.trim()) return;

    setIsLoading(true);
    setProbeResult(null);
    setSupabaseSynced(false);

    try {
      const result = await executeSyntheticProbe(url, method, selectedRegion);
      setProbeResult(result);

      // Insert into Supabase table 'probe_logs'
      if (supabase && result?.results?.length) {
        const rowsToInsert = result.results.map((r) => ({
          endpoint_url: url,
          region: r.regionId || r.regionName,
          status_code: r.status,
          latency_ms: r.totalTime,
          dns_time_ms: r.breakdown?.dns ?? 0,
          tls_time_ms: r.breakdown?.tls ?? 0,
          ttfb_ms: r.breakdown?.ttfb ?? 0,
        }));

        const { error } = await supabase.from('probe_logs').insert(rowsToInsert);
        if (error) {
          console.warn('Supabase insert notice (table might be initializing):', error.message);
        } else {
          setSupabaseSynced(true);
        }
      }
    } catch (err) {
      console.error('Probe execution error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md overflow-y-auto">
      
      {/* Modal Card */}
      <div className="relative w-full max-w-3xl bg-surface border border-outline rounded-2xl shadow-2xl overflow-hidden transition-all my-8">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-outline bg-surface-container">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/10 border border-primary/20 text-primary">
              <Zap className="w-5 h-5 fill-primary" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white font-sans">
                On-Demand Global Synthetic Probe
              </h2>
              <p className="text-xs text-zinc-400 font-mono">
                Execute distributed multi-region HTTP/3 & TLS 1.3 synthetic latency tests
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-surface border border-transparent hover:border-outline transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleRunProbe} className="p-6 border-b border-outline/70 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* HTTP Method */}
            <div className="w-full sm:w-28">
              <label className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                Method
              </label>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="w-full bg-surface-container border border-outline focus:border-primary text-xs font-mono rounded-xl px-3 py-2.5 text-zinc-200 focus:outline-none"
              >
                <option value="GET">GET</option>
                <option value="HEAD">HEAD</option>
                <option value="POST">POST</option>
              </select>
            </div>

            {/* Target URL */}
            <div className="flex-1">
              <label className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                Target URL
              </label>
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://api.example.com/v1/health"
                required
                className="w-full bg-surface-container border border-outline focus:border-primary text-xs font-mono rounded-xl px-3.5 py-2.5 text-zinc-200 placeholder-zinc-500 focus:outline-none transition-colors"
              />
            </div>

            {/* Target Probe Region */}
            <div className="w-full sm:w-48">
              <label className="block text-[11px] font-mono text-zinc-400 mb-1.5">
                Probe Agents
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full bg-surface-container border border-outline focus:border-primary text-xs font-mono rounded-xl px-3 py-2.5 text-zinc-200 focus:outline-none"
              >
                <option value="all">🌍 All Global Nodes ({regions.length})</option>
                {regions.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.flag} {r.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-zinc-500">Presets:</span>
            <button
              type="button"
              onClick={() => setUrl('https://api.epulse.io/v1/health')}
              className="px-2 py-0.5 rounded bg-surface-container border border-outline hover:border-primary/50 text-zinc-300 text-[11px]"
            >
              EPulse API
            </button>
            <button
              type="button"
              onClick={() => setUrl('https://cdn.epulse.io/dist/v2/app.bundle.js')}
              className="px-2 py-0.5 rounded bg-surface-container border border-outline hover:border-primary/50 text-zinc-300 text-[11px]"
            >
              EPulse CDN
            </button>
            <button
              type="button"
              onClick={() => setUrl('https://cloudflare.com/cdn-cgi/trace')}
              className="px-2 py-0.5 rounded bg-surface-container border border-outline hover:border-primary/50 text-zinc-300 text-[11px]"
            >
              Cloudflare Trace
            </button>
          </div>

          {/* Submit Action Button */}
          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-gradient-to-r from-primary to-emerald-400 text-zinc-950 hover:brightness-110 shadow-glow-primary transition-all disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Probing Worldwide Nodes...</span>
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 fill-current" />
                  <span>Dispatch Synthetic Probe</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Probe Execution Results */}
        <div className="p-6 bg-background/50 max-h-[460px] overflow-y-auto">
          {isLoading && (
            <div className="py-12 flex flex-col items-center justify-center gap-4 text-center">
              <div className="relative">
                <div className="w-14 h-14 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
                <Globe className="w-6 h-6 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <div>
                <h3 className="font-sans font-bold text-white text-sm">
                  Probing Edge Clusters Across 6 Continents...
                </h3>
                <p className="text-xs font-mono text-zinc-400 mt-1">
                  Resolving DNS, TLS 1.3 Handshake, and measuring TTFB latency
                </p>
              </div>
            </div>
          )}

          {!isLoading && !probeResult && (
            <div className="py-12 text-center text-zinc-500 font-mono text-xs">
              Enter a target URL and click <strong className="text-zinc-300">Dispatch Synthetic Probe</strong> to test multi-region latency.
            </div>
          )}

          {!isLoading && probeResult && (
            <div className="space-y-5">
              
              {/* Summary Metric Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
                <div className="p-3 rounded-xl bg-surface-container border border-outline">
                  <span className="text-zinc-400 block text-[11px]">Average RTT:</span>
                  <span className="text-base font-bold text-secondary text-glow-cyan">{probeResult.avgLatency}</span>
                </div>
                <div className="p-3 rounded-xl bg-surface-container border border-outline">
                  <span className="text-zinc-400 block text-[11px]">Fastest Region:</span>
                  <span className="text-base font-bold text-primary">{probeResult.minLatency}</span>
                </div>
                <div className="p-3 rounded-xl bg-surface-container border border-outline">
                  <span className="text-zinc-400 block text-[11px]">Slowest Region:</span>
                  <span className="text-base font-bold text-tertiary">{probeResult.maxLatency}</span>
                </div>
                <div className="p-3 rounded-xl bg-surface-container border border-outline">
                  <span className="text-zinc-400 block text-[11px]">Tested Nodes:</span>
                  <span className="text-base font-bold text-white">{probeResult.testedNodesCount} PoPs (100%)</span>
                </div>
              </div>

              {/* Result Sub-Tabs */}
              <div className="flex items-center justify-between border-b border-outline pb-2">
                <div className="flex items-center gap-2 font-mono text-xs">
                  <button
                    onClick={() => setActiveResultTab('waterfall')}
                    className={`px-3 py-1 rounded-lg transition-all ${
                      activeResultTab === 'waterfall'
                        ? 'bg-primary/20 text-primary font-bold border border-primary/30'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Regional Latency Breakdown
                  </button>
                  <button
                    onClick={() => setActiveResultTab('headers')}
                    className={`px-3 py-1 rounded-lg transition-all ${
                      activeResultTab === 'headers'
                        ? 'bg-secondary/20 text-secondary font-bold border border-secondary/30'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Response Headers
                  </button>
                  <button
                    onClick={() => setActiveResultTab('security')}
                    className={`px-3 py-1 rounded-lg transition-all ${
                      activeResultTab === 'security'
                        ? 'bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    TLS & Security
                  </button>
                </div>
              </div>

              {/* Tab 1: Regional Waterfall Breakdown */}
              {activeResultTab === 'waterfall' && (
                <div className="space-y-3">
                  {probeResult.results.map((r) => (
                    <div
                      key={r.regionId}
                      className="p-3 rounded-xl bg-surface-container/70 border border-outline font-mono text-xs space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 font-bold text-white font-sans">
                          <span>{r.flag}</span>
                          <span>{r.regionName} ({r.regionId.toUpperCase()})</span>
                          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-primary/10 text-primary border border-primary/20">
                            {r.status} {r.statusText}
                          </span>
                        </div>
                        <span className="font-bold text-secondary text-sm">
                          {r.totalTime} ms
                        </span>
                      </div>

                      {/* Waterfall visual segments */}
                      <div className="space-y-1">
                        <div className="flex h-2.5 rounded-full overflow-hidden bg-surface border border-outline/60">
                          <div
                            style={{ width: `${(r.breakdown.dns / r.totalTime) * 100}%` }}
                            className="bg-blue-400"
                            title={`DNS: ${r.breakdown.dns}ms`}
                          />
                          <div
                            style={{ width: `${(r.breakdown.tcp / r.totalTime) * 100}%` }}
                            className="bg-indigo-400"
                            title={`TCP Connect: ${r.breakdown.tcp}ms`}
                          />
                          <div
                            style={{ width: `${(r.breakdown.tls / r.totalTime) * 100}%` }}
                            className="bg-purple-400"
                            title={`TLS Handshake: ${r.breakdown.tls}ms`}
                          />
                          <div
                            style={{ width: `${(r.breakdown.ttfb / r.totalTime) * 100}%` }}
                            className="bg-secondary"
                            title={`TTFB: ${r.breakdown.ttfb}ms`}
                          />
                          <div
                            style={{ width: `${(r.breakdown.download / r.totalTime) * 100}%` }}
                            className="bg-primary"
                            title={`Download: ${r.breakdown.download}ms`}
                          />
                        </div>

                        {/* Waterfall Legend Numbers */}
                        <div className="flex flex-wrap items-center justify-between text-[10px] text-zinc-400 pt-0.5">
                          <span className="text-blue-400">DNS: {r.breakdown.dns}ms</span>
                          <span className="text-indigo-400">TCP: {r.breakdown.tcp}ms</span>
                          <span className="text-purple-400">TLS: {r.breakdown.tls}ms</span>
                          <span className="text-secondary">TTFB: {r.breakdown.ttfb}ms</span>
                          <span className="text-primary">DL: {r.breakdown.download}ms</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 2: Response Headers */}
              {activeResultTab === 'headers' && (
                <div className="p-4 rounded-xl bg-surface-container border border-outline font-mono text-xs text-zinc-300 space-y-1.5">
                  {Object.entries(probeResult.results[0].headers).map(([k, v]) => (
                    <div key={k} className="flex items-start gap-2">
                      <span className="text-primary font-semibold">{k}:</span>
                      <span className="text-zinc-200 break-all">{v}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 3: Security & TLS Certificate */}
              {activeResultTab === 'security' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                  <div className="p-3.5 rounded-xl bg-surface-container border border-outline space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400 font-bold">
                      <ShieldCheck className="w-4 h-4" />
                      <span>TLS 1.3 Encryption</span>
                    </div>
                    <p className="text-zinc-400 text-[11px]">
                      0-RTT Session Resumption Enabled. Cipher: <code className="text-primary">TLS_AES_256_GCM_SHA384</code>
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-surface-container border border-outline space-y-2">
                    <div className="flex items-center gap-2 text-secondary font-bold">
                      <Zap className="w-4 h-4" />
                      <span>HTTP/3 QUIC Protocol</span>
                    </div>
                    <p className="text-zinc-400 text-[11px]">
                      Multiplexed transport over UDP with zero head-of-line blocking.
                    </p>
                  </div>
                </div>
              )}

            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between px-6 py-3.5 bg-surface-container border-t border-outline text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="text-zinc-500">EPulse Synthetic Runner v2.4</span>
            {supabaseSynced && (
              <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold">
                <CheckCircle2 className="w-3 h-3" />
                Synced to Supabase
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-surface border border-outline hover:border-zinc-500 text-zinc-300 hover:text-white transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
