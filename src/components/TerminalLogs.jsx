import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal, 
  Trash2, 
  Copy, 
  Check, 
  ArrowDownCircle, 
  Filter, 
  Pause, 
  Play,
  Layers
} from 'lucide-react';

export default function TerminalLogs({
  logs,
  onClearLogs,
  isLiveStreaming,
  setIsLiveStreaming
}) {
  const [filterLevel, setFilterLevel] = useState('ALL');
  const [autoScroll, setAutoScroll] = useState(true);
  const [copied, setCopied] = useState(false);
  const logsContainerRef = useRef(null);

  // Auto-scroll when new logs arrive
  useEffect(() => {
    if (autoScroll && logsContainerRef.current) {
      logsContainerRef.current.scrollTop = logsContainerRef.current.scrollHeight;
    }
  }, [logs, autoScroll]);

  // Copy logs handler
  const handleCopyLogs = () => {
    const text = logs
      .map(l => `[${l.time}] [${l.level}] [${l.node}] [${l.protocol}] ${l.status} (${l.rtt}) - ${l.message}`)
      .join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredLogs = logs.filter(log => {
    if (filterLevel === 'ALL') return true;
    return log.level === filterLevel;
  });

  const getLevelBadge = (level) => {
    switch (level) {
      case 'SUCCESS':
        return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
      case 'INFO':
        return 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30';
      case 'WARN':
        return 'text-amber-400 bg-amber-500/10 border-amber-500/30';
      case 'ALERT':
      case 'ERROR':
        return 'text-rose-400 bg-rose-500/10 border-rose-500/30';
      default:
        return 'text-zinc-400 bg-zinc-800 border-zinc-700';
    }
  };

  return (
    <div className="glass-panel rounded-2xl border border-outline overflow-hidden font-mono text-xs shadow-2xl mb-6">
      
      {/* Terminal Top Window Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 bg-surface-container border-b border-outline">
        
        <div className="flex items-center gap-3">
          {/* macOS / Linux Terminal Window Controls */}
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 border border-rose-600"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-600"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600"></span>
          </div>

          <div className="flex items-center gap-2 pl-2 border-l border-outline text-zinc-300 font-bold font-sans text-xs">
            <Terminal className="w-3.5 h-3.5 text-primary" />
            <span>epulse_telemetry_stream.log</span>
            <span className="text-[10px] text-zinc-500 font-mono font-normal">
              ({logs.length} events)
            </span>
          </div>
        </div>

        {/* Action Controls & Filters */}
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Log Level Filter */}
          <div className="flex items-center p-0.5 bg-surface rounded-lg border border-outline text-[11px]">
            {['ALL', 'SUCCESS', 'INFO', 'WARN'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => setFilterLevel(lvl)}
                className={`px-2 py-0.5 rounded transition-all ${
                  filterLevel === lvl
                    ? 'bg-surface-container text-white font-bold border border-outline-variant/60 shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>

          {/* Auto-scroll Toggle */}
          <button
            onClick={() => setAutoScroll(!autoScroll)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] transition-all ${
              autoScroll
                ? 'bg-primary/10 text-primary border-primary/30'
                : 'bg-surface text-zinc-400 border-outline hover:text-white'
            }`}
            title="Toggle terminal auto-scrolling"
          >
            <ArrowDownCircle className="w-3 h-3" />
            <span>{autoScroll ? 'Auto-scroll ON' : 'Paused'}</span>
          </button>

          {/* Copy Button */}
          <button
            onClick={handleCopyLogs}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface border border-outline hover:border-zinc-500 text-zinc-300 hover:text-white text-[11px] transition-all"
            title="Copy logs"
          >
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          {/* Clear Logs */}
          <button
            onClick={onClearLogs}
            className="p-1.5 rounded-lg bg-surface border border-outline hover:border-rose-500/50 text-zinc-400 hover:text-rose-400 transition-all"
            title="Clear terminal buffer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>

        </div>

      </div>

      {/* Terminal Log Output Body */}
      <div
        ref={logsContainerRef}
        className="p-4 bg-background/95 max-h-80 overflow-y-auto space-y-1.5 font-mono selection:bg-primary/30"
      >
        {filteredLogs.length === 0 ? (
          <div className="text-zinc-600 text-center py-10">
            No telemetry log events in current buffer.
          </div>
        ) : (
          filteredLogs.map((log) => (
            <div
              key={log.id}
              className="flex items-start gap-2.5 hover:bg-surface-container/50 px-2 py-1 rounded transition-colors text-[11px] leading-relaxed group"
            >
              {/* Timestamp */}
              <span className="text-zinc-500 select-none whitespace-nowrap">
                {log.time}
              </span>

              {/* Log Level Pill */}
              <span
                className={`px-1.5 py-0.2 rounded border text-[10px] font-bold select-none whitespace-nowrap ${getLevelBadge(
                  log.level
                )}`}
              >
                {log.level}
              </span>

              {/* Edge Node Tag */}
              <span className="text-purple-400 bg-purple-500/10 px-1.5 py-0.2 rounded border border-purple-500/20 text-[10px] font-semibold whitespace-nowrap">
                {log.node}
              </span>

              {/* Protocol */}
              <span className="text-cyan-400 text-[10px] whitespace-nowrap">
                [{log.protocol}]
              </span>

              {/* Status Code */}
              <span className="text-emerald-400 font-semibold whitespace-nowrap">
                {log.status}
              </span>

              {/* Latency RTT */}
              <span className="text-zinc-400 font-bold whitespace-nowrap">
                {log.rtt}
              </span>

              {/* Message Payload */}
              <span className="text-zinc-300 group-hover:text-white transition-colors">
                {log.message}
              </span>
            </div>
          ))
        )}
      </div>

      {/* Terminal Bottom Status Bar */}
      <div className="px-4 py-2 bg-surface-container border-t border-outline flex items-center justify-between text-[11px] text-zinc-500 font-mono">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span>QUIC / TLS 1.3 Telemetry Ingestion Active</span>
        </div>
        <div>
          <span>Buffer: {filteredLogs.length} entries</span>
        </div>
      </div>

    </div>
  );
}
