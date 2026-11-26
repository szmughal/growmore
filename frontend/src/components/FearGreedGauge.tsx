'use client';

import React from 'react';
import { useApp } from '@/context/ThemeContext';
import { Gauge, TrendingUp, ShieldCheck, Activity, Compass } from '@/components/Icons';
import Card3D from '@/components/Card3D';

export default function FearGreedGauge() {
  const { sentimentScore, lastTickTime, isMarketOpen, psxFeedTime } = useApp();
  const score = sentimentScore;
  
  const getVerdict = (s: number) => {
    if (s >= 75) return { label: 'Extreme Greed', color: 'text-cyan-500', bg: 'bg-cyan-50', border: 'border-cyan-200', gradient: 'from-emerald-500 to-cyan-500' };
    if (s >= 58) return { label: 'Greed', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', gradient: 'from-teal-500 to-emerald-500' };
    if (s >= 45) return { label: 'Neutral', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', gradient: 'from-amber-400 to-amber-500' };
    if (s >= 25) return { label: 'Fear', color: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-200', gradient: 'from-orange-500 to-rose-500' };
    return { label: 'Extreme Fear', color: 'text-rose-700', bg: 'bg-rose-100', border: 'border-rose-300', gradient: 'from-rose-600 to-rose-700' };
  };

  const verdict = getVerdict(score);

  // Needle angle: -90deg at 0 to +90deg at 100
  const needleAngle = -90 + (score / 100) * 180;

  const factors = [
    { name: 'Market Momentum (125-DMA)', value: 'Strong Bullish', score: 78, icon: TrendingUp, color: 'emerald' },
    { name: 'Stock Price Breadth (Adv/Dec)', value: 'Moderate Bullish', score: 64, icon: Activity, color: 'cyan' },
    { name: 'Volatility Index (PSXV)', value: 'Low Volatility', score: 72, icon: Compass, color: 'indigo' },
    { name: 'Safe Haven Demand', value: 'Risk On', score: 58, icon: ShieldCheck, color: 'amber' },
  ];

  return (
    <Card3D glowColor="indigo" className="p-4 flex flex-col justify-between h-full bg-gradient-to-b from-white to-slate-50/60 shadow-xs">
      <div>
        {/* Header with Live Beacon */}
        <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-600">
              <Gauge className="w-4 h-4" />
            </div>
            <div>
              <span className="text-sm font-bold text-slate-900 block leading-tight">Sentiment &amp; Risk Index</span>
              <span className="text-[10px] text-slate-500">PSX Market Psychology</span>
            </div>
          </div>
          <span className={`inline-flex items-center space-x-1 text-[10px] mono-num font-semibold px-2 py-0.5 rounded-full border ${isMarketOpen ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-600 border-slate-200'}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${isMarketOpen ? 'bg-emerald-600 live-beacon' : 'bg-slate-400'}`} />
            <span>{isMarketOpen ? `${psxFeedTime} PKT` : 'Final Close'}</span>
          </span>
        </div>

        {/* 3D Visual Speedometer Dial */}
        <div className="flex items-center justify-center my-2 relative">
          <div className="relative flex flex-col items-center">
            
            {/* Ambient Background Radial Glow */}
            <div className="absolute inset-0 -top-4 w-44 h-28 bg-gradient-to-b from-indigo-100/40 via-emerald-50/30 to-transparent blur-xl rounded-full pointer-events-none" />

            <svg className="w-48 h-28 overflow-visible relative z-10" viewBox="0 0 180 100">
              <defs>
                <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#EF4444" />
                  <stop offset="25%" stopColor="#F97316" />
                  <stop offset="50%" stopColor="#F59E0B" />
                  <stop offset="75%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
                <filter id="needleShadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#0F172A" floodOpacity="0.25" />
                </filter>
              </defs>

              {/* Background Arc Track */}
              <path
                d="M 20 90 A 70 70 0 0 1 160 90"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="12"
                strokeLinecap="round"
              />

              {/* Multi-Colored Gradient Active Arc */}
              <path
                d="M 20 90 A 70 70 0 0 1 160 90"
                fill="none"
                stroke="url(#gaugeGradient)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray="220"
                strokeDashoffset={220 - (220 * score) / 100}
                style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1)' }}
              />

              {/* Ticks on Arc */}
              {[0, 25, 50, 75, 100].map((val) => {
                const angle = -180 + (val / 100) * 180;
                const rad = (angle * Math.PI) / 180;
                const x1 = 90 + 56 * Math.cos(rad);
                const y1 = 90 + 56 * Math.sin(rad);
                const x2 = 90 + 50 * Math.cos(rad);
                const y2 = 90 + 50 * Math.sin(rad);
                return (
                  <line
                    key={val}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#94A3B8"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                );
              })}

              {/* 3D Pivot Jewel Center */}
              <circle cx="90" cy="90" r="9" fill="#0F172A" />
              <circle cx="90" cy="90" r="4" fill="#38BDF8" />

              {/* 3D Animated Needle */}
              <g
                style={{
                  transform: `rotate(${needleAngle}deg)`,
                  transformOrigin: '90px 90px',
                  transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                filter="url(#needleShadow)"
              >
                <polygon points="87,90 90,26 93,90" fill="#0F172A" />
                <polygon points="88.5,90 90,26 90,90" fill="#38BDF8" opacity="0.8" />
              </g>
            </svg>

            {/* Score Display Card */}
            <div className="text-center -mt-5 relative z-20">
              <div className="inline-flex items-baseline space-x-1 px-3 py-1 rounded-full bg-white border border-slate-200/80 shadow-xs">
                <span className="text-2xl font-black text-slate-900 mono-num tracking-tight">{score}</span>
                <span className="text-[10px] font-bold text-slate-400">/100</span>
              </div>
              <div className="pt-1">
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${verdict.bg} ${verdict.color} ${verdict.border}`}>
                  {verdict.label}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Point Scale Legend */}
        <div className="flex justify-between text-[10px] text-slate-400 px-3 mt-1 mono-num font-medium">
          <span className="text-rose-500 font-semibold">0 Fear</span>
          <span className="text-amber-500 font-semibold">50 Neutral</span>
          <span className="text-cyan-600 font-semibold">100 Greed</span>
        </div>

        {/* Visual Factor Meters */}
        <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-3">
          {factors.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.name} className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <div className="flex items-center space-x-1.5 text-slate-700">
                    <Icon className="w-3 h-3 text-indigo-500" />
                    <span className="font-medium">{f.name}</span>
                  </div>
                  <span className="text-slate-900 mono-num font-bold text-[11px]">
                    {f.value}
                  </span>
                </div>
                {/* Visual Progress Bar */}
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden flex">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      f.color === 'emerald'
                        ? 'bg-gradient-to-r from-teal-400 to-emerald-500'
                        : f.color === 'cyan'
                        ? 'bg-gradient-to-r from-cyan-400 to-sky-500'
                        : f.color === 'indigo'
                        ? 'bg-gradient-to-r from-indigo-400 to-purple-500'
                        : 'bg-gradient-to-r from-amber-400 to-amber-500'
                    }`}
                    style={{ width: `${f.score}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Benchmark Note */}
      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span>Previous PSX Session Close:</span>
        <span className="text-emerald-700 font-semibold mono-num bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
          65 (Greed)
        </span>
      </div>
    </Card3D>
  );
}
