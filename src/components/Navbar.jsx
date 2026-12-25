import React from 'react';
import { 
  Activity, 
  Globe, 
  Server, 
  Terminal, 
  Zap, 
  Pause, 
  Play, 
  RefreshCw, 
  Radio,
  ChevronDown
} from 'lucide-react';

export default function Navbar({
  activeTab,
  setActiveTab,
  isLiveStreaming,
  setIsLiveStreaming,
  onOpenProbeModal,
  selectedRegion,
  setSelectedRegion,
  regions,
  onManualRefresh,
  isRefreshing
}) {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-outline bg-background/80 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-surface-container border border-primary/30 shadow-glow-primary overflow-hidden">
              {/* Radar Sweeper Animation */}
              <div className="absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_center,_rgba(78,222,163,0.3)_0%,_transparent_70%)] animate-pulse-slow"></div>
              <svg 
                className="w-5 h-5 text-primary relative z-10 drop-shadow-[0_0_8px_rgba(78,222,163,0.8)]" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-white font-sans flex items-center gap-1.5">
                  E<span className="text-primary text-glow-emerald">Pulse</span>
                </span>
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/25 font-semibold tracking-wider">
                  v2.4
                </span>
              </div>
              <span className="text-xs text-zinc-400 font-mono flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                Cloud Telemetry Engine
              </span>
            </div>
          </div>

          {/* Navigation View Tabs */}
          <nav className="hidden md:flex items-center p-1 bg-surface rounded-xl border border-outline shadow-inner">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'overview'
                  ? 'bg-surface-container text-white border border-outline-variant/60 shadow-sm text-glow-emerald'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-surface-container/50'
              }`}
            >
              <Activity className="w-3.5 h-3.5 text-primary" />
              Overview
            </button>

            <button
              onClick={() => setActiveTab('matrix')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'matrix'
                  ? 'bg-surface-container text-white border border-outline-variant/60 shadow-sm text-glow-cyan'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-surface-container/50'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-secondary" />
              Edge Matrix
            </button>

            <button
              onClick={() => setActiveTab('endpoints')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'endpoints'
                  ? 'bg-surface-container text-white border border-outline-variant/60 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-surface-container/50'
              }`}
            >
              <Server className="w-3.5 h-3.5 text-tertiary" />
              Endpoints
            </button>

            <button
              onClick={() => setActiveTab('logs')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'logs'
                  ? 'bg-surface-container text-white border border-outline-variant/60 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-surface-container/50'
              }`}
            >
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              Live Stream
            </button>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2.5">
            
            {/* Region Selector */}
            <div className="relative hidden lg:block">
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="appearance-none bg-surface border border-outline hover:border-zinc-600 text-zinc-300 text-xs font-mono rounded-lg pl-3 pr-8 py-2 focus:outline-none focus:border-primary transition-colors cursor-pointer"
              >
                <option value="all">🌍 Global (All Nodes)</option>
                {regions.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.flag} {r.name} ({r.regionCode})
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Edge Active Heartbeat Badge */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface border border-primary/20 shadow-glow-primary">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-[11px] font-mono font-semibold text-primary tracking-wide">
                EDGE ACTIVE
              </span>
            </div>

            {/* Live Streaming Toggle */}
            <button
              onClick={() => setIsLiveStreaming(!isLiveStreaming)}
              title={isLiveStreaming ? "Pause real-time streaming" : "Resume real-time streaming"}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                isLiveStreaming
                  ? 'bg-primary/10 text-primary border-primary/30 hover:bg-primary/20'
                  : 'bg-surface-container text-zinc-400 border-outline hover:text-white'
              }`}
            >
              {isLiveStreaming ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-primary" />
                  <span className="hidden sm:inline">Stream ON</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-zinc-400" />
                  <span className="hidden sm:inline">Stream Paused</span>
                </>
              )}
            </button>

            {/* Manual Refresh Button */}
            <button
              onClick={onManualRefresh}
              disabled={isRefreshing}
              title="Force Telemetry Sync"
              className="p-2 rounded-lg bg-surface border border-outline hover:border-zinc-600 text-zinc-400 hover:text-white transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-primary' : ''}`} />
            </button>

            {/* On-Demand Synthetic Probe Action Button */}
            <button
              onClick={onOpenProbeModal}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-primary to-emerald-400 text-zinc-950 hover:brightness-110 shadow-glow-primary transition-all active:scale-95"
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>Probe URL</span>
            </button>
          </div>

        </div>

        {/* Mobile Sub-Navigation Bar */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-outline/50">
          <button
            onClick={() => setActiveTab('overview')}
            className={`text-xs px-2.5 py-1 rounded font-medium ${
              activeTab === 'overview' ? 'bg-surface-container text-primary font-bold' : 'text-zinc-400'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('matrix')}
            className={`text-xs px-2.5 py-1 rounded font-medium ${
              activeTab === 'matrix' ? 'bg-surface-container text-secondary font-bold' : 'text-zinc-400'
            }`}
          >
            Edge Matrix
          </button>
          <button
            onClick={() => setActiveTab('endpoints')}
            className={`text-xs px-2.5 py-1 rounded font-medium ${
              activeTab === 'endpoints' ? 'bg-surface-container text-white font-bold' : 'text-zinc-400'
            }`}
          >
            Endpoints
          </button>
          <button
            onClick={() => setActiveTab('logs')}
            className={`text-xs px-2.5 py-1 rounded font-medium ${
              activeTab === 'logs' ? 'bg-surface-container text-emerald-400 font-bold' : 'text-zinc-400'
            }`}
          >
            Live Logs
          </button>
        </div>
      </div>
    </header>
  );
}
