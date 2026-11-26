'use client';

import React from 'react';
import { useApp } from '@/context/ThemeContext';
import { ArrowUpRight, ArrowDownRight } from '@/components/Icons';
import Card3D from '@/components/Card3D';

export default function MarketOverviewCards() {
  const { region, indices, stocks, liveTrades, tickCount, isMarketOpen, psxFeedTime, psxFeedDateTime } = useApp();
  const data = indices[region] || indices.KSE100;

  const isPositive = data.change >= 0;
  const flashClass = isMarketOpen
    ? data.lastDirection === 'up'
      ? 'tick-flash-up'
      : data.lastDirection === 'down'
      ? 'tick-flash-down'
      : ''
    : '';

  const totalIssues = data.advances + data.declines + data.unchanged;
  const bullPct = Math.round((data.advances / totalIssues) * 100);
  const bearPct = Math.round((data.declines / totalIssues) * 100);
  const flatPct = 100 - bullPct - bearPct;
  const advDecRatio = (data.advances / Math.max(1, data.declines)).toFixed(2);

  // Build live sparkline from intradayPoints
  const pts = data.intradayPoints;
  const minP = Math.min(...pts.map((p) => p.price)) - 20;
  const maxP = Math.max(...pts.map((p) => p.price)) + 20;
  const lastPt = pts[pts.length - 1];
  const lastY = 26 - ((lastPt.price - minP) / Math.max(1, maxP - minP)) * 22;

  const sparkD = pts
    .map((pt, i) => {
      const x = (i / (pts.length - 1)) * 100;
      const y = 26 - ((pt.price - minP) / Math.max(1, maxP - minP)) * 22;
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  const sparkAreaD = `${sparkD} L 100 28 L 0 28 Z`;

  // Top 4 point contributors computed dynamically from live stock changes
  const topContributors = [...stocks]
    .slice(0, 4)
    .map((st) => {
      const impact = Math.round(st.change * 38);
      return {
        symbol: st.symbol,
        price: st.price.toFixed(2),
        pts: `${impact >= 0 ? '+' : ''}${impact} pts`,
        pos: impact >= 0,
        dir: st.lastDirection,
        absImpact: Math.min(100, Math.max(15, Math.abs(impact) * 1.8)),
      };
    });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      
      {/* 1. Primary PSX Index Live Streaming Card */}
      <Card3D 
        glowColor={isPositive ? 'emerald' : 'rose'} 
        className={`terminal-card p-4 flex flex-col justify-between relative overflow-hidden ${flashClass}`}
      >
        {/* Subtle 3D background watermark badge */}
        <div className="absolute -right-4 -bottom-4 text-7xl font-black text-slate-100 select-none pointer-events-none translate-z-10 opacity-60">
          {region === 'KSE100' ? '100' : region === 'KMI30' ? '30' : 'KSE'}
        </div>

        <div className="relative z-10 translate-z-20">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-semibold text-slate-800 tracking-tight">{data.title}</span>
            <span 
              title={`Official PSX Timestamp: ${psxFeedDateTime}`}
              className={`inline-flex items-center space-x-1.5 text-[10px] mono-num font-semibold px-2 py-0.5 rounded-full border shadow-xs whitespace-nowrap shrink-0 ${
                isMarketOpen 
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                  : 'bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isMarketOpen ? 'bg-emerald-500 live-beacon animate-pulse' : 'bg-slate-400'}`} />
              <span className="whitespace-nowrap">{isMarketOpen ? `LIVE • ${psxFeedTime} PKT` : `Close • ${psxFeedTime} PKT`}</span>
            </span>
          </div>

          <div className="flex flex-wrap items-baseline gap-1.5 mt-1.5">
            <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mono-num">
              {data.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span
              className={`text-[11px] sm:text-xs font-bold px-1.5 py-0.5 rounded flex items-center mono-num whitespace-nowrap shrink-0 ${
                isPositive 
                  ? 'text-emerald-700 bg-emerald-50 border border-emerald-200/60' 
                  : 'text-rose-700 bg-rose-50 border border-rose-200/60'
              }`}
            >
              {isPositive ? (
                <ArrowUpRight className="w-3.5 h-3.5 mr-0.5 text-emerald-600" />
              ) : (
                <ArrowDownRight className="w-3.5 h-3.5 mr-0.5 text-rose-600" />
              )}
              {isPositive ? '+' : ''}
              {data.change.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ({isPositive ? '+' : ''}{data.changePercent.toFixed(2)}%)
            </span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1 mono-num flex items-center space-x-1.5">
            <span>vs</span>
            <span className="font-semibold text-slate-700">{data.prevClose.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
            <span>prev close</span>
          </div>
        </div>

        {/* Multi-gradient Graphic Sparkline with perfectly circular apex beacon */}
        <div className="my-3 h-10 w-full relative z-10 translate-z-10">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 100 28" preserveAspectRatio="none">
            <defs>
              <linearGradient id="sparkGradientEmerald" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="sparkGradientRose" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            <path
              d={sparkAreaD}
              fill={isPositive ? "url(#sparkGradientEmerald)" : "url(#sparkGradientRose)"}
            />
            <path
              d={sparkD}
              fill="none"
              stroke={isPositive ? "#059669" : "#E11D48"}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Distortion-free round apex beacon positioned at exact endpoint */}
          <div 
            className="absolute right-0 pointer-events-none transform translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
            style={{ top: `${(lastY / 28) * 100}%` }}
          >
            <span className={`w-3.5 h-3.5 rounded-full animate-ping absolute ${isPositive ? 'bg-emerald-400 opacity-60' : 'bg-rose-400 opacity-60'}`} />
            <span className={`w-2.5 h-2.5 rounded-full border-2 border-white shadow-xs ${isPositive ? 'bg-emerald-500' : 'bg-rose-500'}`} />
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100/90 flex items-center justify-between text-xs text-slate-600 mono-num relative z-10 translate-z-10">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-semibold tracking-wider">Live Volume</span>
            <span className="text-slate-900 font-bold">{data.volumeM.toFixed(2)}M</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-semibold tracking-wider">Traded Value</span>
            <span className="text-slate-900 font-bold text-emerald-800">PKR {data.valueB.toFixed(2)}B</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-semibold tracking-wider">52W High</span>
            <span className="text-slate-900 font-bold">{data.high52w}</span>
          </div>
        </div>
      </Card3D>

      {/* 2. Market Breadth with 3D Segmented Bar */}
      <Card3D glowColor="cyan" className="terminal-card p-4 flex flex-col justify-between relative overflow-hidden">
        <div className="relative z-10 translate-z-20">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-semibold text-slate-800 tracking-tight">Market Breadth Ratio</span>
            <span className="text-[10px] font-bold text-cyan-800 bg-cyan-50 border border-cyan-200/60 px-1.5 py-0.5 rounded mono-num">
              {data.activeCount}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-2.5">
            <div className="bg-emerald-50/70 border border-emerald-100 p-2 rounded-lg text-center">
              <span className="text-base font-black text-emerald-700 mono-num">{data.advances}</span>
              <span className="text-[10px] text-emerald-800/80 font-bold block uppercase tracking-tight">Advances</span>
            </div>
            <div className="bg-rose-50/70 border border-rose-100 p-2 rounded-lg text-center">
              <span className="text-base font-black text-rose-700 mono-num">{data.declines}</span>
              <span className="text-[10px] text-rose-800/80 font-bold block uppercase tracking-tight">Declines</span>
            </div>
            <div className="bg-slate-50 border border-slate-200/80 p-2 rounded-lg text-center">
              <span className="text-base font-black text-slate-700 mono-num">{data.unchanged}</span>
              <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-tight">Flat</span>
            </div>
          </div>
        </div>

        {/* 3D Segmented Visual Breadth Bar */}
        <div className="my-3 relative z-10 translate-z-10">
          <div className="h-2.5 w-full rounded-full bg-slate-100 flex overflow-hidden p-0.5 shadow-inner border border-slate-200/60">
            <div 
              style={{ width: `${bullPct}%` }} 
              className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-l-full transition-all duration-500 shadow-xs" 
            />
            <div 
              style={{ width: `${bearPct}%` }} 
              className="bg-gradient-to-r from-rose-500 to-amber-500 h-full transition-all duration-500" 
            />
            <div 
              style={{ width: `${flatPct}%` }} 
              className="bg-slate-300 h-full rounded-r-full transition-all duration-500" 
            />
          </div>
          <div className="flex justify-between text-[10px] text-slate-500 mt-1.5 mono-num font-semibold">
            <span className="text-emerald-700 flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1" />
              {bullPct}% Bullish
            </span>
            <span className="text-rose-700 flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mr-1" />
              {bearPct}% Bearish
            </span>
            <span className="text-slate-500 flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400 mr-1" />
              {flatPct}% Flat
            </span>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 relative z-10 translate-z-10">
          <span className="text-slate-500 text-[11px] font-medium">Adv / Dec Momentum</span>
          <span className="text-cyan-800 bg-cyan-50 border border-cyan-200 px-2 py-0.5 rounded mono-num font-bold">
            {advDecRatio}x
          </span>
        </div>
      </Card3D>

      {/* 3. Live Index Point Contributors with graphic mini meters */}
      <Card3D glowColor="amber" className="terminal-card p-4 flex flex-col justify-between relative overflow-hidden">
        <div className="relative z-10 translate-z-20">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span className="font-semibold text-slate-800 tracking-tight">Live Point Movers</span>
            <span className="text-[10px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">{data.title}</span>
          </div>

          <div className="space-y-2 my-1 text-xs">
            {topContributors.map((c) => (
              <div
                key={`${c.symbol}-${tickCount}`}
                className={`p-1.5 rounded-lg border border-slate-100 bg-slate-50/60 transition-all ${
                  c.dir === 'up' ? 'tick-flash-up' : c.dir === 'down' ? 'tick-flash-down' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-slate-900 font-bold">{c.symbol}</span>
                    <span className="text-slate-500 mono-num text-[10px]">PKR {c.price}</span>
                  </div>
                  <span className={`mono-num font-bold text-xs ${c.pos ? 'text-emerald-700' : 'text-rose-600'}`}>
                    {c.pts}
                  </span>
                </div>
                {/* Visual weight meter bar */}
                <div className="w-full bg-slate-200/70 h-1 rounded-full mt-1 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-300 ${
                      c.pos 
                        ? 'bg-gradient-to-r from-emerald-500 to-cyan-400' 
                        : 'bg-gradient-to-r from-rose-500 to-amber-400'
                    }`}
                    style={{ width: `${c.absImpact}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 relative z-10 translate-z-10">
          <span className="text-slate-500 text-[11px] font-medium">Net Leader Impact</span>
          <span className="text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded mono-num font-bold">
            +370 pts
          </span>
        </div>
      </Card3D>

      {/* 4. Real-Time Executed Order-Book Trade Stream */}
      <Card3D glowColor="indigo" className="terminal-card p-4 flex flex-col justify-between relative overflow-hidden">
        <div className="relative z-10 translate-z-20">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <div className="flex items-center space-x-1.5">
              <span className={`w-2 h-2 rounded-full ${isMarketOpen ? 'bg-emerald-500 live-beacon animate-pulse' : 'bg-slate-400'}`} />
              <span className="font-semibold text-slate-800 tracking-tight">{isMarketOpen ? 'Live Executed Trades' : 'Official Closing Trades'}</span>
            </div>
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded mono-num ${isMarketOpen ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-100 text-slate-600'}`}>
              {isMarketOpen ? `Tick #${tickCount}` : 'Session Closed'}
            </span>
          </div>

          <div className="space-y-1.5 my-1 text-xs mono-num">
            {liveTrades.slice(0, 4).map((tr, i) => (
              <div
                key={tr.id}
                className={`flex items-center justify-between px-1.5 py-1 rounded-md border border-slate-100 bg-slate-50/50 ${
                  i === 0 && isMarketOpen ? (tr.side === 'BUY' ? 'tick-flash-up' : 'tick-flash-down') : ''
                }`}
              >
                <div className="flex items-center space-x-1.5 min-w-0">
                  <span className="text-[10px] text-slate-400 font-mono shrink-0">{tr.time.slice(0, 5)}</span>
                  <span className="font-bold text-slate-900 truncate">{tr.symbol}</span>
                </div>
                <div className="flex items-center space-x-1.5 shrink-0 ml-1">
                  <span className="text-slate-600 text-[10px] whitespace-nowrap">{tr.shares.toLocaleString()} sh</span>
                  <span
                    className={`font-bold px-1.5 py-0.5 rounded text-[10px] border whitespace-nowrap ${
                      tr.side === 'BUY'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-rose-50 text-rose-700 border-rose-200'
                    }`}
                  >
                    @{tr.price.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 relative z-10 translate-z-10">
          <span className="text-slate-500 text-[11px] font-medium">Foreign Net (NCCPL)</span>
          <span className="text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded mono-num font-bold">
            +$2.12M USD
          </span>
        </div>
      </Card3D>

    </div>
  );
}
