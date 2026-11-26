'use client';

import React from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import MarketTickerTape from '@/components/MarketTickerTape';
import MarketOverviewCards from '@/components/MarketOverviewCards';
import InteractiveMarketChart from '@/components/InteractiveMarketChart';
import FearGreedGauge from '@/components/FearGreedGauge';
import MarketDataTable from '@/components/MarketDataTable';
import MobileBottomNav from '@/components/MobileBottomNav';
import Card3D from '@/components/Card3D';
import { Calendar, Building2, ArrowRight, Layers, Activity } from '@/components/Icons';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex relative overflow-x-hidden bg-grid-pattern">
      {/* Ambient Floating 3D Mesh Gradient Orbs */}
      <div className="fixed top-12 left-1/4 w-96 h-96 ambient-glow-cyan pointer-events-none z-0 float-slow opacity-60" />
      <div className="fixed top-1/2 right-10 w-[32rem] h-[32rem] ambient-glow-emerald pointer-events-none z-0 float-reverse opacity-40" />
      <div className="fixed bottom-10 left-1/3 w-80 h-80 ambient-glow-purple pointer-events-none z-0 float-slow opacity-30" />

      {/* 1. Left Fixed Sidebar */}
      <Sidebar />

      {/* 2. Main Content Canvas */}
      <div className="flex-1 lg:pl-60 pl-0 flex flex-col min-w-0 w-full pb-16 lg:pb-0 relative z-10">
        <Header />
        <MarketTickerTape />

        <main className="p-4 sm:p-6 space-y-6 max-w-[1520px] w-full mx-auto">
          
          {/* Brand Identity & Institutional Terminal Bar with 3D Depth */}
          <Card3D glowColor="cyan" className="terminal-card p-4 sm:p-5 bg-white/90 backdrop-blur-md border-slate-200/80 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative overflow-hidden">
            <div className="space-y-1 relative z-10 translate-z-20">
              <div className="flex items-center space-x-2">
                <span className="px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-md bg-gradient-to-r from-slate-900 to-indigo-950 text-white shadow-xs">
                  Grow more Terminal
                </span>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Know Where You Stand, Financially</span>
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight pt-1">
                Pakistan Stock Exchange (KSE 100) Live Intelligence
              </h1>
              <p className="text-xs text-slate-600 font-medium">
                Institutional valuation models, automated technical decision levels, smart money NCCPL flows, and multi-asset wealth tracking.
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-2.5 shrink-0 relative z-10 translate-z-20">
              <Link
                href="/fundamentals"
                className="px-3.5 py-2 rounded-lg text-xs font-bold text-slate-800 bg-slate-100/90 hover:bg-slate-200 border border-slate-200/80 flex items-center space-x-2 shadow-2xs hover:shadow-sm transition-all"
              >
                <Layers className="w-4 h-4 text-indigo-600" />
                <span>GM Valuation Engine</span>
              </Link>
              <Link
                href="/technicals"
                className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 hover:from-slate-800 hover:to-indigo-900 flex items-center space-x-2 shadow-sm hover:shadow transition-all"
              >
                <Activity className="w-4 h-4 text-emerald-400" />
                <span>Levels To Play</span>
                <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
              </Link>
            </div>
          </Card3D>

          {/* KPI Summary Cards with 3D Tilt */}
          <MarketOverviewCards />

          {/* Chart & Sentiment Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <InteractiveMarketChart />
            </div>
            <div className="lg:col-span-1">
              <FearGreedGauge />
            </div>
          </div>

          {/* Market Data Table */}
          <MarketDataTable />

          {/* Bottom Grid: Corporate Calendar & Sector Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Corporate Disclosures & Calendar with 3D Tilt */}
            <Card3D glowColor="indigo" className="terminal-card p-4 relative overflow-hidden">
              <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-slate-100 relative z-10 translate-z-20">
                <div className="flex items-center space-x-2">
                  <div className="p-1.5 rounded-md bg-indigo-50 border border-indigo-100 text-indigo-700">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold text-slate-900">Corporate Calendar &amp; Filings</span>
                </div>
                <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/60 px-2 py-0.5 rounded uppercase tracking-wider">
                  Upcoming PSX Events
                </span>
              </div>

              <div className="space-y-2.5 text-xs relative z-10 translate-z-10">
                <div className="flex items-start justify-between p-2.5 rounded-lg bg-slate-50/80 border border-slate-200/80 hover:border-indigo-200 transition-colors">
                  <div>
                    <div className="font-bold text-slate-900">ENGRO — Board Meeting</div>
                    <div className="text-[11px] text-slate-600">Consideration of Q3 Financial Results &amp; Interim Cash Dividend</div>
                  </div>
                  <span className="mono-num text-[11px] font-bold text-emerald-700 px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 shrink-0 ml-2">
                    Nov 18
                  </span>
                </div>

                <div className="flex items-start justify-between p-2.5 rounded-lg bg-slate-50/80 border border-slate-200/80 hover:border-indigo-200 transition-colors">
                  <div>
                    <div className="font-bold text-slate-900">MEBL — Dividend Book Closure</div>
                    <div className="text-[11px] text-slate-600">Entitlement for PKR 7.00/share Interim Cash Dividend</div>
                  </div>
                  <span className="mono-num text-[11px] font-bold text-amber-800 px-2.5 py-0.5 rounded-md bg-amber-50 border border-amber-200 shrink-0 ml-2">
                    Nov 21
                  </span>
                </div>

                <div className="flex items-start justify-between p-2.5 rounded-lg bg-slate-50/80 border border-slate-200/80 hover:border-indigo-200 transition-colors">
                  <div>
                    <div className="font-bold text-slate-900">HUBC — Analyst Briefing</div>
                    <div className="text-[11px] text-slate-600">Corporate Briefing on Tariff Structure &amp; Capital Allocation</div>
                  </div>
                  <span className="mono-num text-[11px] font-bold text-cyan-800 px-2.5 py-0.5 rounded-md bg-cyan-50 border border-cyan-200 shrink-0 ml-2">
                    Nov 24
                  </span>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs relative z-10 translate-z-10">
                <Link href="/announcements" className="text-indigo-600 hover:text-indigo-800 hover:underline font-bold flex items-center">
                  <span>View all 14 official PSX disclosures</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>
            </Card3D>

            {/* Sector Performance Distribution with Multi-tone Gradients & 3D Tilt */}
            <Card3D glowColor="emerald" className="terminal-card p-4 relative overflow-hidden">
              <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-slate-100 relative z-10 translate-z-20">
                <div className="flex items-center space-x-2">
                  <div className="p-1.5 rounded-md bg-emerald-50 border border-emerald-100 text-emerald-700">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-bold text-slate-900">Sector Relative Performance</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded uppercase tracking-wider">
                  1D Weighted Return
                </span>
              </div>

              <div className="space-y-3 text-xs relative z-10 translate-z-10">
                <div>
                  <div className="flex justify-between text-xs mb-1 font-semibold">
                    <span className="text-slate-800">Oil &amp; Gas Exploration</span>
                    <span className="text-emerald-700 mono-num font-bold">+2.84%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden p-0.5 shadow-inner">
                    <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full transition-all duration-500" style={{ width: '74%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1 font-semibold">
                    <span className="text-slate-800">Commercial Banks</span>
                    <span className="text-cyan-700 mono-num font-bold">+1.42%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden p-0.5 shadow-inner">
                    <div className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full transition-all duration-500" style={{ width: '58%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1 font-semibold">
                    <span className="text-slate-800">Fertilizer &amp; Agritech</span>
                    <span className="text-amber-700 mono-num font-bold">+0.88%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden p-0.5 shadow-inner">
                    <div className="bg-gradient-to-r from-amber-500 to-yellow-400 h-full rounded-full transition-all duration-500" style={{ width: '48%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1 font-semibold">
                    <span className="text-slate-800">Technology &amp; Communication</span>
                    <span className="text-rose-600 mono-num font-bold">-0.92%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden p-0.5 shadow-inner">
                    <div className="bg-gradient-to-r from-rose-500 to-pink-500 h-full rounded-full transition-all duration-500" style={{ width: '35%' }} />
                  </div>
                </div>
              </div>

              <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 relative z-10 translate-z-10">
                <span className="font-semibold text-slate-500">Leading Outperformer</span>
                <span className="text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded mono-num font-bold">
                  Refinery (+4.10%)
                </span>
              </div>
            </Card3D>

          </div>

        </main>
        <MobileBottomNav />
      </div>
    </div>
  );
}
