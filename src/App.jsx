import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import KpiGrid from './components/KpiGrid';
import LatencyChart from './components/LatencyChart';
import EdgeMatrix from './components/EdgeMatrix';
import EndpointsTable from './components/EndpointsTable';
import TerminalLogs from './components/TerminalLogs';
import ProbeModal from './components/ProbeModal';

import {
  INITIAL_REGIONS,
  INITIAL_ENDPOINTS,
  INITIAL_LOGS,
  generateUptimeBlocks,
  generate1HData,
  generate24HData,
  generateInitialLiveData,
  generateNextLog,
  formatHMS,
  formatHMSMs,
} from './utils/mockTelemetry';
import { supabase, isSupabaseConfigured } from './lib/supabaseClient';

export default function App() {
  // Navigation & Filter State
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'matrix' | 'endpoints' | 'logs'
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [timeRange, setTimeRange] = useState('LIVE'); // 'LIVE' | '1H' | '24H'
  const [isLiveStreaming, setIsLiveStreaming] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Telemetry Data State
  const [regions, setRegions] = useState(INITIAL_REGIONS);
  const [endpoints, setEndpoints] = useState(INITIAL_ENDPOINTS);
  const [uptimeBlocks, setUptimeBlocks] = useState(generateUptimeBlocks());
  const [history1H, setHistory1H] = useState(generate1HData());
  const [history24H, setHistory24H] = useState(generate24HData());
  const [liveData, setLiveData] = useState(generateInitialLiveData());
  const [logs, setLogs] = useState(INITIAL_LOGS);

  // Synthetic Probe Modal State
  const [isProbeModalOpen, setIsProbeModalOpen] = useState(false);
  const [probeModalUrl, setProbeModalUrl] = useState('https://api.epulse.io/v1/health');

  const logCounterRef = useRef(INITIAL_LOGS.length + 1);

  // Real-time Streaming Telemetry Engine
  useEffect(() => {
    if (!isLiveStreaming) return;

    const interval = setInterval(() => {
      const now = new Date();
      const timeLabel = formatHMS(now);

      // 1. Update Regions with slight jitter
      setRegions((prev) =>
        prev.map((r) => {
          const jitterDelta = (Math.random() - 0.5) * 2.2;
          const nextLatency = Math.max(8, Number((r.baseLatency + jitterDelta).toFixed(1)));
          return {
            ...r,
            currentLatency: nextLatency,
          };
        })
      );

      // 2. Push next Live time-series point
      setLiveData((prev) => {
        const jitter = (Math.random() - 0.5) * 4.8;
        const avg = Number((27.2 + jitter).toFixed(1));
        const p50 = Number((avg - 3.8).toFixed(1));
        const p95 = Number((avg + 15.5 + Math.random() * 2).toFixed(1));
        const p99 = Number((avg + 36.8 + (Math.random() > 0.88 ? 16 : 0)).toFixed(1));

        const nextPoint = {
          timestamp: timeLabel,
          avg: Math.max(10, avg),
          p50: Math.max(6, p50),
          p95,
          p99,
          sla: 120,
        };

        return [...prev.slice(1), nextPoint];
      });

      // 3. Append to Terminal Log Stream
      if (Math.random() > 0.3) {
        logCounterRef.current += 1;
        const newLog = generateNextLog(logCounterRef.current);
        setLogs((prev) => [...prev.slice(-45), newLog]);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isLiveStreaming]);

  // Supabase Realtime Subscription on 'probe_logs' table
  useEffect(() => {
    if (!supabase) return;

    // 1. Initial fetch of latest persisted probe logs
    const fetchInitialLogs = async () => {
      try {
        const { data, error } = await supabase
          .from('probe_logs')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(8);

        if (!error && data && data.length > 0) {
          const fetchedLogs = data.map((row, idx) => ({
            id: `sb-init-${row.id || idx}`,
            time: row.created_at ? formatHMS(new Date(row.created_at)) : formatHMS(new Date()),
            level: row.status_code === 200 ? 'SUCCESS' : 'INFO',
            node: (row.region || 'PROBE').toUpperCase(),
            protocol: 'SUPABASE',
            status: `${row.status_code || 200} OK`,
            rtt: `${row.latency_ms || 20}ms`,
            message: `[Supabase Storage] ${row.endpoint_url || 'Endpoint'} (TTFB: ${row.ttfb_ms || 0}ms, TLS: ${row.tls_time_ms || 0}ms)`,
          }));

          setLogs((prev) => [...prev, ...fetchedLogs].slice(-45));
        }
      } catch (err) {
        console.warn('Initial Supabase fetch notice:', err);
      }
    };

    fetchInitialLogs();

    // 2. Set up realtime channel subscription
    const channel = supabase
      .channel('realtime_probe_logs_channel')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'probe_logs' },
        (payload) => {
          const row = payload.new;
          if (!row) return;

          const now = new Date();
          const timeLabel = formatHMS(now);
          const latency = Number(row.latency_ms) || 25;

          // Automatically update Edge Matrix
          setRegions((prev) =>
            prev.map((r) => {
              if (
                r.id.toLowerCase() === (row.region || '').toLowerCase() ||
                r.name.toLowerCase().includes((row.region || '').toLowerCase())
              ) {
                return { ...r, currentLatency: latency };
              }
              return r;
            })
          );

          // Automatically feed Live Latency Chart
          setLiveData((prev) => {
            const avg = latency;
            const p50 = Number(Math.max(5, avg * 0.85).toFixed(1));
            const p95 = Number((avg * 1.25).toFixed(1));
            const p99 = Number((avg * 1.6).toFixed(1));

            const newPoint = {
              timestamp: timeLabel,
              avg,
              p50,
              p95,
              p99,
              sla: 120,
            };
            return [...prev.slice(1), newPoint];
          });

          // Automatically feed Terminal Log Stream
          logCounterRef.current += 1;
          const realtimeLog = {
            id: logCounterRef.current,
            time: formatHMSMs(now),
            level: row.status_code === 200 ? 'SUCCESS' : 'WARN',
            node: (row.region || 'PROBE').toUpperCase(),
            protocol: 'SUPABASE-RT',
            status: `${row.status_code || 200} OK`,
            rtt: `${latency}ms`,
            message: `[Supabase Realtime] Ingested synthetic probe for ${row.endpoint_url || 'Target'} (DNS: ${row.dns_time_ms || 0}ms, TLS: ${row.tls_time_ms || 0}ms)`,
          };
          setLogs((prev) => [...prev.slice(-45), realtimeLog]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Compute Current Latency Summary
  const filteredRegions = selectedRegion === 'all'
    ? regions
    : regions.filter((r) => r.id === selectedRegion);

  const currentAvgLatency = (
    filteredRegions.reduce((sum, r) => sum + r.currentLatency, 0) / (filteredRegions.length || 1)
  ).toFixed(1);

  const currentP99Latency = (Number(currentAvgLatency) * 2.1 + 18.4).toFixed(1);

  // Active chart dataset based on selected timeRange
  const activeChartData = timeRange === 'LIVE' 
    ? liveData 
    : timeRange === '1H' 
    ? history1H 
    : history24H;

  // Handlers
  const handleOpenProbeModal = (urlToProbe) => {
    if (typeof urlToProbe === 'string') {
      setProbeModalUrl(urlToProbe);
    } else {
      setProbeModalUrl('https://api.epulse.io/v1/health');
    }
    setIsProbeModalOpen(true);
  };

  const handleManualRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setHistory1H(generate1HData());
      setHistory24H(generate24HData());
      setUptimeBlocks(generateUptimeBlocks());
      setIsRefreshing(false);
    }, 600);
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  return (
    <div className="min-h-screen bg-background text-zinc-200 font-sans flex flex-col selection:bg-primary/20 selection:text-primary relative bg-grid-pattern">
      
      {/* Top Fixed Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isLiveStreaming={isLiveStreaming}
        setIsLiveStreaming={setIsLiveStreaming}
        onOpenProbeModal={() => handleOpenProbeModal()}
        selectedRegion={selectedRegion}
        setSelectedRegion={setSelectedRegion}
        regions={regions}
        onManualRefresh={handleManualRefresh}
        isRefreshing={isRefreshing}
      />

      {/* Main Dashboard Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Dynamic Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-black font-sans text-white tracking-tight flex items-center gap-2.5">
              <span>Cloud Latency & Global Telemetry</span>
              <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-surface-container border border-outline text-zinc-300">
                {selectedRegion === 'all' ? '🌍 All Global Regions' : `📍 Node: ${selectedRegion.toUpperCase()}`}
              </span>
            </h1>
            <p className="text-xs text-zinc-400 font-mono mt-1">
              Low-latency edge monitoring • Real-time HTTP/3 & TLS 1.3 synthetic telemetry stream
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            {isSupabaseConfigured && (
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-container border border-primary/30 text-primary">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                Supabase Realtime: <strong>Active</strong>
              </span>
            )}
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-container border border-outline">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              SLA: <strong className="text-white">99.98% / 120ms</strong>
            </span>
          </div>
        </div>

        {/* 1. KPI Metric Summary Grid (Always visible across views for high observability) */}
        <KpiGrid
          avgLatency={currentAvgLatency}
          p99Latency={currentP99Latency}
          uptimeBlocks={uptimeBlocks}
          totalNodes={48}
          activeNodes={48}
          sparklineData={liveData.slice(-12)}
        />

        {/* View Tab 1: Overview (Main Chart, Regional Edge Matrix, Endpoints, and Live Stream Logs) */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <LatencyChart
              timeRange={timeRange}
              setTimeRange={setTimeRange}
              data={activeChartData}
              isLiveStreaming={isLiveStreaming}
            />

            <EdgeMatrix
              regions={filteredRegions}
              onProbeSpecificRegion={(rId) => {
                const node = regions.find(r => r.id === rId);
                handleOpenProbeModal(`https://${node?.id || 'fra-1'}.epulse.io/ping`);
              }}
              selectedRegion={selectedRegion}
              onSelectRegion={setSelectedRegion}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <EndpointsTable
                endpoints={endpoints}
                onProbeUrl={handleOpenProbeModal}
              />
              <TerminalLogs
                logs={logs}
                onClearLogs={handleClearLogs}
                isLiveStreaming={isLiveStreaming}
                setIsLiveStreaming={setIsLiveStreaming}
              />
            </div>
          </div>
        )}

        {/* View Tab 2: Edge Matrix Only */}
        {activeTab === 'matrix' && (
          <div className="space-y-6">
            <EdgeMatrix
              regions={filteredRegions}
              onProbeSpecificRegion={(rId) => {
                const node = regions.find(r => r.id === rId);
                handleOpenProbeModal(`https://${node?.id || 'fra-1'}.epulse.io/ping`);
              }}
              selectedRegion={selectedRegion}
              onSelectRegion={setSelectedRegion}
            />
            <LatencyChart
              timeRange={timeRange}
              setTimeRange={setTimeRange}
              data={activeChartData}
              isLiveStreaming={isLiveStreaming}
            />
          </div>
        )}

        {/* View Tab 3: Endpoints Table Only */}
        {activeTab === 'endpoints' && (
          <div className="space-y-6">
            <EndpointsTable
              endpoints={endpoints}
              onProbeUrl={handleOpenProbeModal}
            />
          </div>
        )}

        {/* View Tab 4: Live Stream Terminal Logs Only */}
        {activeTab === 'logs' && (
          <div className="space-y-6">
            <TerminalLogs
              logs={logs}
              onClearLogs={handleClearLogs}
              isLiveStreaming={isLiveStreaming}
              setIsLiveStreaming={setIsLiveStreaming}
            />
          </div>
        )}

      </main>

      {/* Synthetic Probe Modal Dialog */}
      <ProbeModal
        isOpen={isProbeModalOpen}
        onClose={() => setIsProbeModalOpen(false)}
        defaultUrl={probeModalUrl}
        regions={regions}
      />

      {/* Footer Bar */}
      <footer className="w-full border-t border-outline bg-surface/80 backdrop-blur-md py-4 text-xs font-mono text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            <span className="text-zinc-400 font-semibold">EPulse Network Engine</span>
            <span>•</span>
            <span>Zero-Trust Anycast Infrastructure</span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span>Latency Target: &lt;50ms Global P50</span>
            <span>TLS 1.3 0-RTT Active</span>
            <span className="text-zinc-400">© 2026 EPulse Systems Inc.</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
