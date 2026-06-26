import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navigation, Compass, MapPin, Milestone, Info, Landmark } from 'lucide-react';
import { MapLocation } from '../types';

const locations: MapLocation[] = [
  {
    name: "제국 수도 엘도라도 (Eldorado)",
    coordinates: { x: 50, y: 65 },
    description: "제국 카이로스의 심장부이자 번영의 극치입니다. 황궁, 여신교 대성당, 근위대 사령부 및 길드 본부가 위치해 있습니다.",
    distanceFromStart: "변방 영지로부터 도보 약 35일 거리 (매우 먼 남쪽)",
    details: "대륙 중앙에 군림하는 초거대 수도로, 변방 영지가 '대도시'급으로 성장하면 황제의 알현 및 호출 공문이 떨어지는 전설적인 장소입니다."
  },
  {
    name: "북부 대도시 아이온 (Aion)",
    coordinates: { x: 50, y: 40 },
    description: "제국 북부 영토를 관할하는 최전방 방어 대도시입니다. 대규모 영지 기사단과 강력한 장벽을 지니고 있습니다.",
    distanceFromStart: "변방 영지로부터 도보 보름(15일) 거리 (남쪽)",
    details: "징세와 소도시 연합 관리를 관장하며, 변방 영지가 도시급으로 승격 시 직접적인 관여 및 교류를 선언해 오는 핵심 거점입니다."
  },
  {
    name: "북부 도시 앨리옴 (Alliom)",
    coordinates: { x: 65, y: 35 },
    description: "활기찬 대규모 정기 대시장과 용병 길드가 상설 운영되는 중형 도시 영지입니다.",
    distanceFromStart: "변방 영지로부터 도보 10일 거리 (남동쪽)",
    details: "중형 길드 지부를 거점으로 고난도 의뢰가 활발히 생성되며, 로덴 소도시를 관할 지부에 두고 세금을 걷고 있습니다."
  },
  {
    name: "북부 소도시 로덴 (Loden)",
    coordinates: { x: 55, y: 24 },
    description: "변방 영지와 문명 사회를 잇는 유일한 교두보이자 가장 가까운 소도시 영지입니다.",
    distanceFromStart: "변방 영지로부터 도보 3일 거리 (직속 남쪽)",
    details: "매우 밀접한 이웃으로 상설 여관과 C급 길드 지부가 있으며, 당신의 영지가 큰마을 이하일 때 영지 관리를 위해 징세관을 파견하는 조세 귀속지입니다."
  },
  {
    name: "변방 영지 (Border Territory)",
    coordinates: { x: 50, y: 18 },
    description: "당신(영주)이 부임한 황량하고 쓸쓸한 개척 영지입니다. 주변이 삼림과 평원으로 막혀 있어 고립된 상태입니다.",
    distanceFromStart: "개척의 중심지 (출발 거점)",
    details: "인구 20명의 조촐한 목재 가옥과 파손된 나무 울타리에서 시작하여, 황제조차 무시할 수 없는 독립 성역으로 개척해야 할 역사의 시작점입니다."
  },
  {
    name: "서쪽 대산림 (Great Forest)",
    coordinates: { x: 18, y: 35 },
    description: "수많은 기괴하고 신비로운 나무들이 하늘을 덮은 은둔한 엘프들의 왕국이자 영토입니다.",
    distanceFromStart: "변방 영지 바로 서쪽 경계 (진입 시 즉시 순찰대 대치)",
    details: "엘프 여왕 엘라리아가 통치하는 엘페드 왕도가 중심이며, 외지인을 극단적으로 경계하여 사전에 신뢰를 굳히지 않고 대산림 내부로 진입할 시 살벌한 요격이 시작됩니다."
  },
  {
    name: "단풍부락 (Maple Village)",
    coordinates: { x: 30, y: 18 },
    description: "서쪽 대산림에 인접한 순찰대 부락으로, 린시아 순찰대장이 관할하고 있습니다.",
    distanceFromStart: "변방 영지로부터 서쪽으로 인접 (도보 1~2시간 거리)",
    details: "주민 30명에 불과하나 단원 전원이 오러 유저급인 강력한 수림 방어 병력으로, 영주와 가장 가깝게 우호 또는 적대 관계를 구성하는 세력입니다."
  },
  {
    name: "동쪽 대평원 (Great Plains)",
    coordinates: { x: 82, y: 35 },
    description: "C급 이상의 흉포하고 거대한 마물들과 몬스터 부족들이 날뛰는 문명 외곽의 대평원입니다.",
    distanceFromStart: "변방 영지 동쪽 전역 (도보 수 시간 거리)",
    details: "야생 오우거와 오크 부락이 도처에 깔려 있어 일반 상인들이 기피하는 위험지대이나, 강력한 고등급 마석 채집의 보고입니다. 대마족 벨리아스의 은신 폐허도 이곳에 위치해 있습니다."
  },
  {
    name: "북쪽 대협곡 (Great Canyon)",
    coordinates: { x: 50, y: 6 },
    description: "제국의 최북단 국경마저 끝난 곳에 위치한, 깊이를 알 수 없는 거대 절벽 천연요새이자 악마 세력의 거주지입니다.",
    distanceFromStart: "변방 영지로부터 한참 북쪽 (대협곡 초입까지 약 3일 거리)",
    details: "대협곡 초입에서 험로를 헤치고 깊은 북부 최심부로 보름간 이동하면, 200년 전 봉인당한 마왕이 잠든 전설 속의 무너진 마왕성이 솟아 있습니다."
  }
];

export default function MapTab() {
  const [selectedLoc, setSelectedLoc] = useState<MapLocation>(locations[4]); // Start with Border Territory

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="grid grid-cols-1 xl:grid-cols-12 gap-8"
    >
      {/* 2D Stylized Continent Map Map (col-7) */}
      <div className="xl:col-span-7 flex flex-col space-y-4">
        <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-4 shadow-md flex items-center justify-between">
          <div className="flex items-center space-x-3 text-amber-500">
            <Compass className="h-5 w-5 animate-spin-slow" />
            <h3 className="font-sans font-medium text-stone-100">아스트라 대륙 북부 지리 지도책</h3>
          </div>
          <span className="text-xs font-mono text-stone-500">Scale: Realistic Foot Travel Days</span>
        </div>

        {/* Map Stage */}
        <div className="relative aspect-[4/3] rounded-xl border-2 border-stone-800/80 bg-stone-950/90 overflow-hidden shadow-inner flex items-center justify-center p-2">
          {/* Subtle grid background */}
          <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:30px_30px]" />
          
          {/* Compass Rose overlay */}
          <div className="absolute top-4 right-4 pointer-events-none opacity-20">
            <div className="text-stone-400 text-[10px] font-mono text-center">N</div>
            <div className="h-8 w-8 border border-stone-500 rounded-full flex items-center justify-center font-serif text-stone-500 text-xs">
              ✦
            </div>
            <div className="text-stone-400 text-[10px] font-mono text-center">S</div>
          </div>

          {/* Map Boundaries (Text representation of areas) */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-widest text-red-500/40 uppercase">
            [ 북쪽 대협곡 & 마왕의 영역 ]
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-widest text-stone-600 uppercase">
            [ 남쪽 제국 본방 영역 ]
          </div>
          <div className="absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 text-[9px] font-mono tracking-widest text-green-500/40 uppercase">
            [ 서쪽 대산림 - 엘프 왕국 ]
          </div>
          <div className="absolute right-2 top-1/2 -translate-y-1/2 rotate-90 text-[9px] font-mono tracking-widest text-orange-500/40 uppercase">
            [ 동쪽 대평원 - 마물의 평야 ]
          </div>

          {/* Simple dynamic SVG connection lines between locations for route routes */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            {/* Border to Loden (3 days) */}
            <line x1="50%" y1="18%" x2="55%" y2="24%" stroke="#78350f" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
            {/* Loden to Aion (12 days) */}
            <line x1="55%" y1="24%" x2="50%" y2="40%" stroke="#78350f" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
            {/* Aion to Capital (20 days) */}
            <line x1="50%" y1="40%" x2="50%" y2="65%" stroke="#44403c" strokeWidth="1" strokeDasharray="4 4" opacity="0.4" />
            {/* Border to Maple Village (2 hours) */}
            <line x1="50%" y1="18%" x2="30%" y2="18%" stroke="#15803d" strokeWidth="1.5" strokeDasharray="2 2" opacity="0.6" />
            {/* Border to Canyon (3 days) */}
            <line x1="50%" y1="18%" x2="50%" y2="6%" stroke="#991b1b" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />
          </svg>

          {/* Interactive Pins */}
          {locations.map((loc) => {
            const isSelected = selectedLoc.name === loc.name;
            return (
              <button
                key={loc.name}
                onClick={() => setSelectedLoc(loc)}
                style={{ left: `${loc.coordinates.x}%`, top: `${loc.coordinates.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 group z-10 transition-all duration-200"
              >
                {/* Ping animation for selected node */}
                {isSelected && (
                  <span className="absolute -inset-2 rounded-full bg-amber-500/20 animate-ping" />
                )}
                
                <div className={`p-1.5 rounded-full border transition-all ${
                  isSelected
                    ? "bg-amber-500 border-amber-400 text-stone-950 scale-125 shadow-lg shadow-amber-950/60"
                    : "bg-stone-900 border-stone-750 text-stone-400 hover:text-amber-400 hover:border-amber-500 hover:scale-115"
                }`}>
                  <MapPin className="h-3 w-3" />
                </div>

                {/* Mini tooltip on hover */}
                <span className="absolute left-1/2 -translate-x-1/2 -top-7 scale-0 group-hover:scale-100 transition-all duration-150 bg-stone-950 border border-stone-800 text-stone-200 text-[10px] font-sans px-2 py-0.5 rounded shadow-lg whitespace-nowrap pointer-events-none">
                  {loc.name.split(" (")[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Location Details (col-5) */}
      <div className="xl:col-span-5 space-y-6">
        <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-6 shadow-md h-full flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-amber-500 border-b border-stone-900 pb-3">
              <Navigation className="h-5 w-5" />
              <h3 className="font-sans font-medium text-stone-100">위치 세부 기록</h3>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedLoc.name}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <h4 className="font-sans text-lg font-medium text-stone-200 flex items-center">
                    <span className="text-amber-500 mr-2">•</span>
                    {selectedLoc.name}
                  </h4>
                  <p className="text-xs text-stone-400 leading-relaxed mt-2 bg-stone-900/40 p-3 rounded border border-stone-900/60">
                    {selectedLoc.description}
                  </p>
                </div>

                {/* Distance display card */}
                <div className="bg-amber-950/10 border border-amber-900/30 rounded-lg p-3">
                  <span className="text-[10px] text-amber-500 block uppercase font-mono tracking-wider flex items-center">
                    <Milestone className="h-3.5 w-3.5 mr-1" /> 이동 거리 및 소요 일수
                  </span>
                  <p className="text-xs font-mono font-medium text-stone-200 mt-1">
                    {selectedLoc.distanceFromStart}
                  </p>
                </div>

                {/* Local setting details */}
                <div className="space-y-1">
                  <span className="text-[10px] text-stone-500 block uppercase font-mono tracking-wider flex items-center">
                    <Info className="h-3.5 w-3.5 mr-1" /> 시뮬레이션 지리적 역동성
                  </span>
                  <p className="text-xs text-stone-400 leading-relaxed bg-stone-900/20 p-3 rounded border border-stone-900/40">
                    {selectedLoc.details}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="border-t border-stone-900 pt-4 mt-6 text-[11px] text-stone-500 leading-relaxed">
            🗺️ <strong>지도 조작 팁:</strong> 좌측 지도상에 표기된 고대 나침반 핀들을 클릭하면, 
            해당 구역의 설명과 당신의 변방 영지로부터 도보로 몇 일 가량이 소요되는지 시뮬레이션 상의 동적 연계 정보를 확인하실 수 있습니다.
          </div>
        </div>
      </div>
    </motion.div>
  );
}
