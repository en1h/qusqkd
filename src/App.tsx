import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Landmark, Swords, Users, Map, ShieldAlert, Sparkles } from 'lucide-react';

import UniverseTab from './components/UniverseTab';
import InfoTab from './components/InfoTab';
import PowersTab from './components/PowersTab';
import CharactersTab from './components/CharactersTab';
import MapTab from './components/MapTab';

type TabType = 'universe' | 'info' | 'powers' | 'characters' | 'map';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('universe');

  return (
    <div className="min-h-screen bg-stone-950 text-stone-300 font-sans selection:bg-amber-900/40 selection:text-amber-100 flex flex-col justify-between">
      {/* Decorative Top Border Accent */}
      <div className="h-1.5 bg-gradient-to-r from-amber-900 via-amber-500 to-amber-900 w-full" />

      {/* Medieval Styled Header */}
      <header className="border-b border-stone-900 bg-stone-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 md:py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Headline */}
          <div className="flex items-center space-x-3 text-center md:text-left">
            <div className="p-2.5 rounded-lg bg-gradient-to-b from-amber-950/40 to-stone-950 border border-amber-500/30 text-amber-500 shadow-lg shadow-amber-950/20">
              <BookOpen className="h-6 w-6 animate-pulse" id="header-book" />
            </div>
            <div>
              <h1 className="font-sans text-xl md:text-2xl font-semibold tracking-tight text-stone-100 flex items-center gap-2 justify-center md:justify-start">
                아스트라 제국 가이드 설정집
              </h1>
              <span className="text-[10px] md:text-xs text-amber-600 uppercase font-mono tracking-widest block mt-0.5">
                Imperial Dominion Simulation Codex
              </span>
            </div>
          </div>

          {/* Core System Warning Info */}
          <div className="hidden lg:flex items-center space-x-2 text-[11px] text-stone-500 bg-stone-900/30 px-3 py-1.5 rounded-lg border border-stone-900">
            <ShieldAlert className="h-4 w-4 text-amber-600/80" />
            <span>본 도감은 영지 건설 및 인물 간 신뢰·외교 시뮬레이션의 공식 규칙과 고대 설정을 기록합니다.</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 py-8">
        
        {/* Navigation Tabs (Medieval styling) */}
        <div className="flex flex-wrap justify-center md:justify-start gap-2 border-b border-stone-900 pb-4 mb-8">
          
          {/* Tab 1: 세계관 소개 */}
          <button
            onClick={() => setActiveTab('universe')}
            className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-200 flex items-center space-x-2 border ${
              activeTab === 'universe'
                ? 'bg-amber-950/30 border-amber-500/60 text-amber-400 shadow-md shadow-amber-950/40 font-semibold'
                : 'bg-stone-900/40 border-stone-850 text-stone-400 hover:text-stone-200 hover:border-stone-800'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>세계관 소개</span>
          </button>

          {/* Tab 2: 정보 */}
          <button
            onClick={() => setActiveTab('info')}
            className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-200 flex items-center space-x-2 border ${
              activeTab === 'info'
                ? 'bg-amber-950/30 border-amber-500/60 text-amber-400 shadow-md shadow-amber-950/40 font-semibold'
                : 'bg-stone-900/40 border-stone-850 text-stone-400 hover:text-stone-200 hover:border-stone-800'
            }`}
          >
            <Landmark className="h-4 w-4" />
            <span>정보 (조세/행정)</span>
          </button>

          {/* Tab 3: 능력 및 경지 */}
          <button
            onClick={() => setActiveTab('powers')}
            className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-200 flex items-center space-x-2 border ${
              activeTab === 'powers'
                ? 'bg-amber-950/30 border-amber-500/60 text-amber-400 shadow-md shadow-amber-950/40 font-semibold'
                : 'bg-stone-900/40 border-stone-850 text-stone-400 hover:text-stone-200 hover:border-stone-800'
            }`}
          >
            <Swords className="h-4 w-4" />
            <span>능력 및 경지</span>
          </button>

          {/* Tab 4: 등장인물 */}
          <button
            onClick={() => setActiveTab('characters')}
            className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-200 flex items-center space-x-2 border ${
              activeTab === 'characters'
                ? 'bg-amber-950/30 border-amber-500/60 text-amber-400 shadow-md shadow-amber-950/40 font-semibold'
                : 'bg-stone-900/40 border-stone-850 text-stone-400 hover:text-stone-200 hover:border-stone-800'
            }`}
          >
            <Users className="h-4 w-4" />
            <span>등장인물 도감</span>
          </button>

          {/* Tab 5: 지도 */}
          <button
            onClick={() => setActiveTab('map')}
            className={`px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-all duration-200 flex items-center space-x-2 border ${
              activeTab === 'map'
                ? 'bg-amber-950/30 border-amber-500/60 text-amber-400 shadow-md shadow-amber-950/40 font-semibold'
                : 'bg-stone-900/40 border-stone-850 text-stone-400 hover:text-stone-200 hover:border-stone-800'
            }`}
          >
            <Map className="h-4 w-4" />
            <span>영지 북부 지도</span>
          </button>

        </div>

        {/* Tab Route Content Area with AnimatePresence */}
        <div className="min-h-[500px]">
          {activeTab === 'universe' && <UniverseTab />}
          {activeTab === 'info' && <InfoTab />}
          {activeTab === 'powers' && <PowersTab />}
          {activeTab === 'characters' && <CharactersTab />}
          {activeTab === 'map' && <MapTab />}
        </div>

      </main>

      {/* Antique Footer */}
      <footer className="border-t border-stone-900 bg-stone-950/90 py-6 text-center text-xs text-stone-600 mt-12">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <div className="flex items-center justify-center space-x-2 text-[10px] uppercase font-mono tracking-widest text-amber-600/60">
            <Sparkles className="h-3 w-3" />
            <span>Imperial Frontier Administration Chronicles</span>
            <Sparkles className="h-3 w-3" />
          </div>
          <p>© 제국력 345년 편찬. 아스트라 북방 영지 개발 총괄 지침 보존.</p>
        </div>
      </footer>
    </div>
  );
}
