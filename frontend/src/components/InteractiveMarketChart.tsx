'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/ThemeContext';
import Card3D from '@/components/Card3D';

const timeRanges = ['1D', '1W', '1M', '3M', '1Y', '5Y'] as const;
type TimeRangeKey = typeof timeRanges[number];

const rangeSeriesMap: Record<TimeRangeKey, {
  basePrice: number;
  minPrice: number;
  maxPrice: number;
  axisLabels: [string, string, string, string];
  points: { time: string; price: number; vol: number }[];
}> = {
  '1D': {
    basePrice: 177874,
    minPrice: 177800,
    maxPrice: 179800,
    axisLabels: ['09:30 AM (Open)', '11:30 AM', '01:30 PM', 'Live Stream'],
    points: [
      { time: '09:30', price: 177874, vol: 18 },
      { time: '10:00', price: 178120, vol: 32 },
      { time: '10:30', price: 178050, vol: 24 },
      { time: '11:00', price: 178490, vol: 45 },
      { time: '11:30', price: 178350, vol: 29 },
      { time: '12:00', price: 178710, vol: 52 },
      { time: '12:30', price: 178580, vol: 34 },
      { time: '13:00', price: 178950, vol: 61 },
      { time: '13:30', price: 178820, vol: 40 },
      { time: 'Live', price: 178183, vol: 48 },
    ],
  },
  '1W': {
    basePrice: 174200,
    minPrice: 173500,
    maxPrice: 179800,
    axisLabels: ['Mon', 'Tue', 'Thu', 'Live'],
    points: [
      { time: 'Mon AM', price: 174200, vol: 42 },
      { time: 'Mon PM', price: 174950, vol: 38 },
      { time: 'Tue AM', price: 175480, vol: 31 },
      { time: 'Tue PM', price: 176310, vol: 54 },
      { time: 'Wed AM', price: 176890, vol: 49 },
      { time: 'Wed PM', price: 176640, vol: 36 },
      { time: 'Thu AM', price: 177410, vol: 58 },
      { time: 'Thu PM', price: 177820, vol: 44 },
      { time: 'Fri AM', price: 178050, vol: 51 },
      { time: 'Live', price: 178183, vol: 63 },
    ],
  },
  '1M': {
    basePrice: 168400,
    minPrice: 167500,
    maxPrice: 180000,
    axisLabels: ['Week 1', 'Week 2', 'Week 3', 'Live'],
    points: [
      { time: 'Oct 15', price: 168400, vol: 35 },
      { time: 'Oct 19', price: 169850, vol: 41 },
      { time: 'Oct 22', price: 169280, vol: 28 },
      { time: 'Oct 26', price: 171420, vol: 52 },
      { time: 'Oct 30', price: 172910, vol: 60 },
      { time: 'Nov 03', price: 174450, vol: 47 },
      { time: 'Nov 06', price: 175890, vol: 55 },
      { time: 'Nov 10', price: 176400, vol: 49 },
      { time: 'Nov 12', price: 177520, vol: 58 },
      { time: 'Live', price: 178183, vol: 64 },
    ],
  },
  '3M': {
    basePrice: 154200,
    minPrice: 152500,
    maxPrice: 181000,
    axisLabels: ['Aug 2026', 'Sep 2026', 'Oct 2026', 'Live'],
    points: [
      { time: 'Aug 15', price: 154200, vol: 30 },
      { time: 'Aug 25', price: 156900, vol: 36 },
      { time: 'Sep 05', price: 159400, vol: 42 },
      { time: 'Sep 15', price: 162100, vol: 48 },
      { time: 'Sep 25', price: 166800, vol: 53 },
      { time: 'Oct 05', price: 170200, vol: 45 },
      { time: 'Oct 15', price: 173400, vol: 51 },
      { time: 'Oct 25', price: 175100, vol: 59 },
      { time: 'Nov 05', price: 176900, vol: 62 },
      { time: 'Live', price: 178183, vol: 65 },
    ],
  },
  '1Y': {
    basePrice: 114500,
    minPrice: 112000,
    maxPrice: 181500,
    axisLabels: ['Q1 2026', 'Q2 2026', 'Q3 2026', 'Live'],
    points: [
      { time: 'Dec 25', price: 114500, vol: 26 },
      { time: 'Jan 26', price: 121200, vol: 34 },
      { time: 'Feb 26', price: 128900, vol: 39 },
      { time: 'Apr 26', price: 136400, vol: 44 },
      { time: 'May 26', price: 144800, vol: 50 },
      { time: 'Jul 26', price: 152600, vol: 46 },
      { time: 'Aug 26', price: 161200, vol: 52 },
      { time: 'Sep 26', price: 169500, vol: 57 },
      { time: 'Oct 26', price: 174900, vol: 61 },
      { time: 'Live', price: 178183, vol: 65 },
    ],
  },
  '5Y': {
    basePrice: 48200,
    minPrice: 45000,
    maxPrice: 182000,
    axisLabels: ['2022', '2023', '2024', 'Live'],
    points: [
      { time: '2022 H1', price: 48200, vol: 20 },
      { time: '2022 H2', price: 46800, vol: 19 },
      { time: '2023 H1', price: 54600, vol: 25 },
      { time: '2023 H2', price: 68200, vol: 38 },
      { time: '2024 H1', price: 89800, vol: 46 },
      { time: '2024 H2', price: 112400, vol: 52 },
      { time: '2025 H1', price: 138900, vol: 55 },
      { time: '2025 H2', price: 158100, vol: 58 },
      { time: '2026 H1', price: 172800, vol: 62 },
      { time: 'Live', price: 178183, vol: 65 },
    ],
  },
};

export default function InteractiveMarketChart() {
  const { region, indices, lastTickTime, isMarketOpen, psxFeedTime } = useApp();
  const [activeRange, setActiveRange] = useState<TimeRangeKey>('1D');
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const liveIdx = indices[region] || indices.KSE100;
  const series = rangeSeriesMap[activeRange];
  const multiplier = region === 'KMI30' ? 1.557 : region === 'KSE30' ? 0.315 : 1;

  // Use live intraday points for 1D, or inject live current index value at the tip of historical ranges
  const chartPoints =
    activeRange === '1D'
      ? liveIdx.intradayPoints
      : series.points.map((p, i) => ({
          time: i === series.points.length - 1 ? lastTickTime : p.time,
          price: i === series.points.length - 1 ? Math.round(liveIdx.value) : Math.round(p.price * multiplier),
          vol: p.vol,
        }));

  const prices = chartPoints.map((p) => p.price);
  const minPrice = Math.min(...prices) - 40;
  const maxPrice = Math.max(...prices) + 40;
  const basePrice = activeRange === '1D' ? Math.round(liveIdx.prevClose) : Math.round(series.basePrice * multiplier);

  const height = 180;
  const width = 600;

  const coords = chartPoints.map((pt, i) => {
    const x = (i / (chartPoints.length - 1)) * width;
    const y = height - ((pt.price - minPrice) / Math.max(1, maxPrice - minPrice)) * height;
    return { x, y, pt };
  });

  const pathD = coords.reduce((acc, c, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`, '');
  const activePoint = hoverIndex !== null && coords[hoverIndex] ? coords[hoverIndex] : coords[coords.length - 1];
  const pctReturn = (((activePoint.pt.price - basePrice) / basePrice) * 100).toFixed(2);
  const isPosReturn = Number(pctReturn) >= 0;
  const lastCoord = coords[coords.length - 1];

  return (
    <Card3D glowColor="cyan" className="terminal-card p-4 relative overflow-hidden">
      {/* Top Bar: Title & Metrics */}
      <div className="flex flex-wrap items-center justify-between pb-3 mb-3 border-b border-slate-100 gap-2 relative z-10 translate-z-20">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <span className={`w-2.5 h-2.5 rounded-full ${isMarketOpen ? 'bg-emerald-500 live-beacon animate-pulse' : 'bg-slate-400'}`} />
            <span className="text-sm font-bold text-slate-900 tracking-tight">
              {region === 'KSE100' ? 'KSE 100' : region === 'KMI30' ? 'KMI 30' : 'KSE 30'} Index Trajectory
            </span>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-cyan-50 text-cyan-800 border border-cyan-200">
              {activeRange}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-xs mono-num">
            <span className="text-slate-500 font-medium">
              {isMarketOpen ? `At ${activePoint.pt.time}:` : `At Close (${psxFeedTime} PKT):`}
            </span>
            <span className="text-slate-900 font-black text-sm">{activePoint.pt.price.toLocaleString()}</span>
            <span className={`px-1.5 py-0.5 rounded font-bold text-[11px] border ${
              isPosReturn 
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                : 'bg-rose-50 text-rose-700 border-rose-200'
            }`}>
              {isPosReturn ? '+' : ''}{pctReturn}%
            </span>
          </div>
        </div>

        {/* Range Buttons with 3D Pill Design */}
        <div className="flex items-center space-x-1 bg-slate-100/90 p-1 rounded-lg border border-slate-200/80 shadow-inner">
          {timeRanges.map((range) => (
            <button
              key={range}
              onClick={() => {
                setActiveRange(range);
                setHoverIndex(null);
              }}
              className={`px-2.5 py-1 text-xs font-bold rounded-md transition-all duration-200 mono-num ${
                activeRange === range
                  ? 'bg-white text-slate-900 shadow-xs border border-slate-200/60 scale-[1.02]'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Chart Surface with Dual Gradients & Floating Holographic Tooltip */}
      <div className="relative w-full h-48 select-none z-10 translate-z-10">
        <svg 
          className="w-full h-full overflow-visible" 
          viewBox={`0 0 ${width} ${height + 40}`} 
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="mainAreaGreen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.30" />
              <stop offset="60%" stopColor="#06B6D4" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="mainAreaRed" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F43F5E" stopOpacity="0.30" />
              <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.10" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.0" />
            </linearGradient>
            <filter id="chartGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor={isPosReturn ? '#10B981' : '#F43F5E'} floodOpacity="0.3" />
            </filter>
          </defs>

          {/* Grid Lines */}
          <line x1="0" y1="45" x2={width} y2="45" stroke="#e2e8f0" strokeDasharray="3 3" opacity="0.8" />
          <line x1="0" y1="90" x2={width} y2="90" stroke="#e2e8f0" strokeDasharray="3 3" opacity="0.8" />
          <line x1="0" y1="135" x2={width} y2="135" stroke="#e2e8f0" strokeDasharray="3 3" opacity="0.8" />

          {/* Graphic Volume Histogram Bars */}
          {coords.map((c, i) => {
            const isLatest = i === coords.length - 1;
            const barH = (c.pt.vol / 65) * 28;
            return (
              <rect
                key={`vol-${i}`}
                x={c.x - 7}
                y={height + 12 + (28 - barH)}
                width="14"
                height={barH}
                rx="2"
                fill={isLatest ? '#10B981' : i % 2 === 0 ? '#38BDF8' : '#94A3B8'}
                opacity={isLatest ? 0.9 : 0.6}
              />
            );
          })}

          {/* Smooth Gradient Area Fill */}
          <path
            d={`${pathD} L ${width} ${height} L 0 ${height} Z`}
            fill={isPosReturn ? "url(#mainAreaGreen)" : "url(#mainAreaRed)"}
          />

          {/* Precision Trajectory Line */}
          <path
            d={pathD}
            fill="none"
            stroke={isPosReturn ? "#059669" : "#E11D48"}
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            filter="url(#chartGlow)"
          />

          {/* Live Tip Halo Beacon */}
          {lastCoord && (
            <g>
              <circle cx={lastCoord.x} cy={lastCoord.y} r="8" fill={isPosReturn ? "rgba(16, 185, 129, 0.25)" : "rgba(244, 63, 94, 0.25)"} />
              <circle cx={lastCoord.x} cy={lastCoord.y} r="4" fill={isPosReturn ? "#059669" : "#E11D48"} stroke="#ffffff" strokeWidth="2" />
            </g>
          )}

          {/* Interactive Hover Guides & Cursor */}
          {coords.map((c, i) => (
            <g
              key={i}
              className="cursor-pointer"
              onMouseEnter={() => setHoverIndex(i)}
              onMouseLeave={() => setHoverIndex(null)}
            >
              <rect x={c.x - 15} y="0" width="30" height={height + 40} fill="transparent" />
              {hoverIndex === i && (
                <>
                  <line
                    x1={c.x}
                    y1="0"
                    x2={c.x}
                    y2={height}
                    stroke="#64748B"
                    strokeWidth="1.2"
                    strokeDasharray="2 2"
                  />
                  <circle cx={c.x} cy={c.y} r="6" fill={isPosReturn ? "rgba(16, 185, 129, 0.3)" : "rgba(244, 63, 94, 0.3)"} />
                  <circle cx={c.x} cy={c.y} r="3.5" fill={isPosReturn ? "#059669" : "#E11D48"} stroke="#ffffff" strokeWidth="2" />
                </>
              )}
            </g>
          ))}
        </svg>

        {/* Floating 3D Holographic Tooltip on Hover */}
        {hoverIndex !== null && coords[hoverIndex] && (
          <div 
            className="absolute pointer-events-none z-30 transition-all duration-150 transform -translate-x-1/2 -translate-y-full"
            style={{ 
              left: `${(coords[hoverIndex].x / width) * 100}%`, 
              top: `${Math.max(10, coords[hoverIndex].y - 12)}px` 
            }}
          >
            <div className="bg-slate-900/90 backdrop-blur-md text-white px-2.5 py-1.5 rounded-lg shadow-xl border border-white/20 text-center min-w-[110px]">
              <div className="text-[10px] text-slate-300 font-mono">{coords[hoverIndex].pt.time}</div>
              <div className="text-xs font-black mono-num text-emerald-400">
                {coords[hoverIndex].pt.price.toLocaleString()}
              </div>
              <div className="text-[10px] text-cyan-300 font-mono">
                Vol: {coords[hoverIndex].pt.vol}M
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Axis Footer */}
      <div className="flex justify-between items-center text-[10px] text-slate-500 pt-2.5 border-t border-slate-100 mono-num font-medium relative z-10 translate-z-10">
        <span>{series.axisLabels[0]}</span>
        <span>{series.axisLabels[1]}</span>
        <span>{series.axisLabels[2]}</span>
        <span className="text-emerald-700 font-bold flex items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse" />
          Live Stream ({lastTickTime})
        </span>
      </div>
    </Card3D>
  );
}
