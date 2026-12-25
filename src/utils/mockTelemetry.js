// EPulse Mock Telemetry & Simulation Engine

export const INITIAL_REGIONS = [
  {
    id: 'fra-1',
    name: 'Frankfurt',
    regionCode: 'EU-CENTRAL',
    country: 'Germany',
    flag: '🇩🇪',
    baseLatency: 18.4,
    currentLatency: 18.8,
    jitter: '±0.8ms',
    packetLoss: '0.00%',
    status: 'optimal',
    uptime: '100.0%',
    activeConnections: '48.2k',
    isp: 'Equinix FR2 Direct Connect',
  },
  {
    id: 'lhr-1',
    name: 'London',
    regionCode: 'EU-WEST',
    country: 'United Kingdom',
    flag: '🇬🇧',
    baseLatency: 22.1,
    currentLatency: 22.9,
    jitter: '±1.1ms',
    packetLoss: '0.00%',
    status: 'optimal',
    uptime: '100.0%',
    activeConnections: '39.8k',
    isp: 'Telehouse North IXP',
  },
  {
    id: 'iad-1',
    name: 'New York / Ashburn',
    regionCode: 'US-EAST',
    country: 'United States',
    flag: '🇺🇸',
    baseLatency: 38.5,
    currentLatency: 39.2,
    jitter: '±1.6ms',
    packetLoss: '0.00%',
    status: 'optimal',
    uptime: '99.99%',
    activeConnections: '72.4k',
    isp: 'Equinix DC11 Metro',
  },
  {
    id: 'bom-1',
    name: 'Mumbai',
    regionCode: 'AP-SOUTH',
    country: 'India',
    flag: '🇮🇳',
    baseLatency: 24.8,
    currentLatency: 25.4,
    jitter: '±1.3ms',
    packetLoss: '0.00%',
    status: 'optimal',
    uptime: '100.0%',
    activeConnections: '61.5k',
    isp: 'Netmagic DC9 Tier IV',
  },
  {
    id: 'nrt-1',
    name: 'Tokyo',
    regionCode: 'AP-NORTHEAST',
    country: 'Japan',
    flag: '🇯🇵',
    baseLatency: 76.3,
    currentLatency: 78.1,
    jitter: '±2.4ms',
    packetLoss: '0.00%',
    status: 'optimal',
    uptime: '99.98%',
    activeConnections: '34.1k',
    isp: 'NTT Com Otemachi',
  },
  {
    id: 'sin-1',
    name: 'Singapore',
    regionCode: 'AP-SOUTHEAST',
    country: 'Singapore',
    flag: '🇸🇬',
    baseLatency: 44.2,
    currentLatency: 45.6,
    jitter: '±1.9ms',
    packetLoss: '0.00%',
    status: 'optimal',
    uptime: '100.0%',
    activeConnections: '52.7k',
    isp: 'Global Switch Tai Seng',
  },
  {
    id: 'syd-1',
    name: 'Sydney',
    regionCode: 'OC-EAST',
    country: 'Australia',
    flag: '🇦🇺',
    baseLatency: 112.4,
    currentLatency: 115.8,
    jitter: '±3.8ms',
    packetLoss: '0.00%',
    status: 'degraded',
    uptime: '99.94%',
    activeConnections: '18.9k',
    isp: 'NextDC S1 Global Subsea',
  },
  {
    id: 'gru-1',
    name: 'São Paulo',
    regionCode: 'SA-EAST',
    country: 'Brazil',
    flag: '🇧🇷',
    baseLatency: 128.2,
    currentLatency: 131.5,
    jitter: '±4.5ms',
    packetLoss: '0.02%',
    status: 'warning',
    uptime: '99.91%',
    activeConnections: '14.3k',
    isp: 'Ascenty SP4 Backbone',
  },
];

export const INITIAL_ENDPOINTS = [
  {
    id: 'ep-1',
    name: 'Core API Gateway',
    url: 'https://api.epulse.io/v1/health',
    protocol: 'HTTP/3 QUIC',
    status: 200,
    statusText: 'OK',
    rtt: 18.4,
    slaTarget: 50,
    nearestPop: 'fra-1',
    sslDaysLeft: 74,
    sslIssuer: "Let's Encrypt E6",
    tlsVersion: 'TLS 1.3 (0-RTT)',
    lastChecked: 'Just now',
    uptime24h: '100.0%',
  },
  {
    id: 'ep-2',
    name: 'Global Edge CDN Cache',
    url: 'https://cdn.epulse.io/dist/v2/app.bundle.js',
    protocol: 'HTTP/3 QUIC',
    status: 200,
    statusText: 'OK',
    rtt: 11.2,
    slaTarget: 30,
    nearestPop: 'bom-1',
    sslDaysLeft: 89,
    sslIssuer: 'DigiCert Global TLS',
    tlsVersion: 'TLS 1.3 (ChaCha20)',
    lastChecked: '2s ago',
    uptime24h: '100.0%',
  },
  {
    id: 'ep-3',
    name: 'OAuth Identity Broker',
    url: 'https://auth.epulse.io/oauth2/v2/token',
    protocol: 'TLS 1.3 / H2',
    status: 200,
    statusText: 'OK',
    rtt: 28.7,
    slaTarget: 80,
    nearestPop: 'iad-1',
    sslDaysLeft: 42,
    sslIssuer: 'Cloudflare Inc ECC',
    tlsVersion: 'TLS 1.3 (AES-256-GCM)',
    lastChecked: '4s ago',
    uptime24h: '99.99%',
  },
  {
    id: 'ep-4',
    name: 'GraphQL Mesh Gateway',
    url: 'https://mesh.epulse.io/graphql',
    protocol: 'HTTP/3 QUIC',
    status: 200,
    statusText: 'OK',
    rtt: 34.6,
    slaTarget: 90,
    nearestPop: 'fra-1',
    sslDaysLeft: 61,
    sslIssuer: "Let's Encrypt E6",
    tlsVersion: 'TLS 1.3 (0-RTT)',
    lastChecked: '1s ago',
    uptime24h: '99.97%',
  },
  {
    id: 'ep-5',
    name: 'Telemetry Ingest Pipeline',
    url: 'https://ingest.epulse.io/v1/traces',
    protocol: 'gRPC / HTTP/2',
    status: 200,
    statusText: 'OK',
    rtt: 21.9,
    slaTarget: 60,
    nearestPop: 'bom-1',
    sslDaysLeft: 104,
    sslIssuer: 'Google Trust Services',
    tlsVersion: 'TLS 1.3',
    lastChecked: '3s ago',
    uptime24h: '100.0%',
  },
  {
    id: 'ep-6',
    name: 'Edge Cache Invalidation',
    url: 'https://purge.epulse.io/api/v2/purge',
    protocol: 'TLS 1.3 / H2',
    status: 204,
    statusText: 'NO CONTENT',
    rtt: 48.3,
    slaTarget: 100,
    nearestPop: 'lhr-1',
    sslDaysLeft: 58,
    sslIssuer: "Let's Encrypt E6",
    tlsVersion: 'TLS 1.3',
    lastChecked: '6s ago',
    uptime24h: '99.95%',
  },
  {
    id: 'ep-7',
    name: 'EU Primary DB Proxy',
    url: 'https://eu-db.epulse.internal:6432/health',
    protocol: 'mTLS 1.3',
    status: 200,
    statusText: 'OK',
    rtt: 9.4,
    slaTarget: 25,
    nearestPop: 'fra-1',
    sslDaysLeft: 240,
    sslIssuer: 'EPulse Internal Vault CA',
    tlsVersion: 'TLS 1.3 (AES-256)',
    lastChecked: 'Just now',
    uptime24h: '100.0%',
  },
];

// Helper time formatters
export const formatHM = (date) => {
  const d = typeof date === 'number' ? new Date(date) : date;
  return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
};

export const formatHMS = (date) => {
  const d = typeof date === 'number' ? new Date(date) : date;
  return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`;
};

export const formatHMSMs = (date) => {
  const d = typeof date === 'number' ? new Date(date) : date;
  return `${formatHMS(d)}.${d.getMilliseconds().toString().padStart(3, '0')}`;
};

// Generate 48 status blocks representing 30m buckets across 24 hours
export const generateUptimeBlocks = () => {
  const blocks = [];
  const now = Date.now();
  for (let i = 47; i >= 0; i--) {
    const timestamp = new Date(now - i * 30 * 60 * 1000);
    const timeStr = formatHM(timestamp);
    
    // Simulate high uptime with 1 minor jitter block at index 14
    let status = 'operational';
    let uptime = 100.0;
    let latency = (26 + Math.random() * 6).toFixed(1);
    
    if (i === 14) {
      status = 'degraded';
      uptime = 98.4;
      latency = '89.4';
    } else if (i === 38) {
      status = 'operational';
      uptime = 99.9;
      latency = '42.1';
    }

    blocks.push({
      id: `block-${47 - i}`,
      time: timeStr,
      status, // 'operational' | 'degraded' | 'outage'
      uptime: `${uptime}%`,
      avgLatency: `${latency}ms`,
      events: status === 'degraded' ? 'Minor BGP route flap in SYD-1' : 'Zero packet loss',
    });
  }
  return blocks;
};

// Generate historical 1H chart data (60 points)
export const generate1HData = () => {
  const data = [];
  const now = Date.now();
  for (let i = 59; i >= 0; i--) {
    const time = new Date(now - i * 60 * 1000);
    const timeLabel = formatHM(time);
    
    const noise = Math.sin(i / 5) * 4 + (Math.random() * 4 - 2);
    const avg = Number((28.5 + noise).toFixed(1));
    const p50 = Number((avg - 4.2).toFixed(1));
    const p95 = Number((avg + 18.4 + Math.random() * 3).toFixed(1));
    const p99 = Number((avg + 42.1 + (i === 22 ? 25 : 0) + Math.random() * 4).toFixed(1));

    data.push({
      timestamp: timeLabel,
      avg: Math.max(12, avg),
      p50: Math.max(8, p50),
      p95: p95,
      p99: p99,
      sla: 120,
    });
  }
  return data;
};

// Generate historical 24H chart data (24 points)
export const generate24HData = () => {
  const data = [];
  const now = Date.now();
  for (let i = 23; i >= 0; i--) {
    const time = new Date(now - i * 3600 * 1000);
    const hourLabel = `${time.getHours().toString().padStart(2, '0')}:00`;
    
    const diurnal = Math.sin((i - 6) / 3.8) * 8; // Traffic peak curve
    const avg = Number((31.0 + diurnal + Math.random() * 3).toFixed(1));
    const p50 = Number((avg - 5.0).toFixed(1));
    const p95 = Number((avg + 24.0 + Math.random() * 5).toFixed(1));
    const p99 = Number((avg + 48.0 + (i === 7 ? 30 : 0) + Math.random() * 6).toFixed(1));

    data.push({
      timestamp: hourLabel,
      avg: Math.max(14, avg),
      p50: Math.max(10, p50),
      p95: p95,
      p99: p99,
      sla: 120,
    });
  }
  return data;
};

// Generate initial Live rolling data buffer (30 points)
export const generateInitialLiveData = () => {
  const data = [];
  const now = Date.now();
  for (let i = 29; i >= 0; i--) {
    const time = new Date(now - i * 2000);
    const timeLabel = formatHMS(time);
    
    const jitter = (Math.random() - 0.5) * 5;
    const avg = Number((27.4 + jitter).toFixed(1));
    const p50 = Number((avg - 3.8).toFixed(1));
    const p95 = Number((avg + 16.2 + Math.random() * 2).toFixed(1));
    const p99 = Number((avg + 38.5 + (Math.random() > 0.9 ? 18 : 0)).toFixed(1));

    data.push({
      timestamp: timeLabel,
      avg: Math.max(10, avg),
      p50: Math.max(6, p50),
      p95: p95,
      p99: p99,
      sla: 120,
    });
  }
  return data;
};

// Initial terminal log seed
export const INITIAL_LOGS = [
  {
    id: 1,
    time: '22:04:12.184',
    level: 'SUCCESS',
    node: 'FRA-1',
    protocol: 'HTTP/3',
    status: '200 OK',
    rtt: '18.4ms',
    message: 'Edge handshake verified. TLS 1.3 0-RTT session resumed successfully.',
  },
  {
    id: 2,
    time: '22:04:13.042',
    level: 'INFO',
    node: 'BOM-1',
    protocol: 'QUIC',
    status: '200 OK',
    rtt: '24.8ms',
    message: 'Telemetry batch ingested (640 metrics, 12 traces). Zero packet loss.',
  },
  {
    id: 3,
    time: '22:04:14.391',
    level: 'SUCCESS',
    node: 'IAD-1',
    protocol: 'HTTP/2',
    status: '200 OK',
    rtt: '38.2ms',
    message: 'OAuth token verification cache HIT. Local edge eval in 0.8ms.',
  },
  {
    id: 4,
    time: '22:04:15.820',
    level: 'INFO',
    node: 'LHR-1',
    protocol: 'TLS 1.3',
    status: '204 OK',
    rtt: '21.9ms',
    message: 'Periodic synthetic healthcheck: DNS resolve 1.2ms, TTFB 14.8ms.',
  },
  {
    id: 5,
    time: '22:04:17.119',
    level: 'WARN',
    node: 'SYD-1',
    protocol: 'HTTP/2',
    status: '200 OK',
    rtt: '118.2ms',
    message: 'Cross-pacific subsea cable transit latency elevated by +14.2ms.',
  },
  {
    id: 6,
    time: '22:04:18.450',
    level: 'SUCCESS',
    node: 'SIN-1',
    protocol: 'HTTP/3',
    status: '200 OK',
    rtt: '44.1ms',
    message: 'Global Mesh sync completed with 0 drift across 48 edge nodes.',
  },
  {
    id: 7,
    time: '22:04:19.902',
    level: 'SUCCESS',
    node: 'NRT-1',
    protocol: 'QUIC',
    status: '200 OK',
    rtt: '76.4ms',
    message: 'BGP Anycast routing converged to Tokyo IXP edge cluster.',
  },
];

const LOG_TEMPLATES = [
  { level: 'SUCCESS', node: 'FRA-1', protocol: 'HTTP/3', status: '200 OK', msg: 'TLS 1.3 0-RTT ping acknowledged. Clean jitter index.' },
  { level: 'INFO', node: 'BOM-1', protocol: 'QUIC', status: '200 OK', msg: 'Synthetic probe dispatched to apex DNS. Latency 24.2ms.' },
  { level: 'SUCCESS', node: 'IAD-1', protocol: 'HTTP/2', status: '200 OK', msg: 'Telemetry stream synced with primary TSDB replica.' },
  { level: 'INFO', node: 'LHR-1', protocol: 'TLS 1.3', status: '200 OK', msg: 'Edge worker memory usage: 38% (healthy headroom).' },
  { level: 'SUCCESS', node: 'SIN-1', protocol: 'HTTP/3', status: '200 OK', msg: 'BGP Anycast route verification: 0 hops dropped.' },
  { level: 'WARN', node: 'GRU-1', protocol: 'HTTP/2', status: '200 OK', msg: 'Subsea fiber route rerouted via Fortaleza landing station.' },
  { level: 'INFO', node: 'NRT-1', protocol: 'HTTP/3', status: '200 OK', msg: 'SSL Certificate chain verified valid for 61 more days.' },
  { level: 'SUCCESS', node: 'FRA-1', protocol: 'gRPC', status: '200 OK', msg: 'Keep-alive frame heartbeat acknowledged in 8.6ms.' },
];

export const generateNextLog = (counter) => {
  const now = new Date();
  const timeStr = formatHMSMs(now);
  const template = LOG_TEMPLATES[Math.floor(Math.random() * LOG_TEMPLATES.length)];
  const rtt = (15 + Math.random() * 45).toFixed(1) + 'ms';
  
  return {
    id: counter,
    time: timeStr,
    level: template.level,
    node: template.node,
    protocol: template.protocol,
    status: template.status,
    rtt,
    message: template.msg,
  };
};

// Asynchronous Synthetic Probe Simulator
export const executeSyntheticProbe = async (targetUrl, method = 'GET', targetRegion = 'all') => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1400));

  const probeRegions = targetRegion === 'all' 
    ? INITIAL_REGIONS 
    : INITIAL_REGIONS.filter(r => r.id === targetRegion || r.name.toLowerCase().includes(targetRegion.toLowerCase()));

  const probeResults = probeRegions.map(region => {
    const base = region.baseLatency;
    const dnsTime = Number((1.2 + Math.random() * 2.4).toFixed(1));
    const tcpTime = Number((base * 0.25 + Math.random() * 2).toFixed(1));
    const tlsTime = Number((base * 0.35 + Math.random() * 3).toFixed(1));
    const ttfbTime = Number((base * 0.35 + Math.random() * 4).toFixed(1));
    const downloadTime = Number((0.8 + Math.random() * 1.5).toFixed(1));
    const totalTime = Number((dnsTime + tcpTime + tlsTime + ttfbTime + downloadTime).toFixed(1));

    return {
      regionId: region.id,
      regionName: region.name,
      country: region.country,
      flag: region.flag,
      status: 200,
      statusText: 'OK',
      totalTime,
      breakdown: {
        dns: dnsTime,
        tcp: tcpTime,
        tls: tlsTime,
        ttfb: ttfbTime,
        download: downloadTime,
      },
      headers: {
        'server': 'cloudflare-quic/2.1',
        'content-type': 'application/json; charset=utf-8',
        'x-edge-pop': region.id.toUpperCase(),
        'x-edge-cache': 'HIT',
        'alt-svc': 'h3=":443"; ma=86400',
        'strict-transport-security': 'max-age=31536000; includeSubDomains; preload',
      },
      ip: `104.21.${Math.floor(Math.random() * 150) + 10}.${Math.floor(Math.random() * 250) + 1}`,
      tlsCipher: 'TLS_AES_256_GCM_SHA384 (X25519)',
      httpVersion: 'HTTP/3.0 (QUIC-v1)',
    };
  });

  const avgLatency = (probeResults.reduce((acc, r) => acc + r.totalTime, 0) / probeResults.length).toFixed(1);
  const minLatency = Math.min(...probeResults.map(r => r.totalTime)).toFixed(1);
  const maxLatency = Math.max(...probeResults.map(r => r.totalTime)).toFixed(1);

  return {
    url: targetUrl,
    method,
    timestamp: new Date().toISOString(),
    testedNodesCount: probeResults.length,
    avgLatency: `${avgLatency}ms`,
    minLatency: `${minLatency}ms`,
    maxLatency: `${maxLatency}ms`,
    successRate: '100%',
    results: probeResults,
  };
};
