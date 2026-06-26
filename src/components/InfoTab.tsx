import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, Coins, Swords, HelpCircle, Landmark, TreePine } from 'lucide-react';

const tiers = [
  {
    name: "마을 (Village)",
    population: "100명 이하",
    military: "50 이하 (주민 위병 수준)",
    facilities: ["여신교 시설 없음", "모험가 길드 지부 없음", "고정 상점/시장 없음 (주기적 보따리 상인 방문)"],
    taxInfo: "직속 세금 부과 대상 제외 (혹은 단순 지방 공납)",
    description: "가장 기본적인 영지 형태입니다. 제대로 된 방어 시설이 없이 조잡한 나무 울타리로 간신히 야생 동물이나 하급 마물을 막아내며 생존하는 단계입니다.",
    details: [
      "오러 및 마법 능력자 부재",
      "마물의 소규모 습격에도 심각한 영지 존망의 위기 발생",
      "자경단 위주의 최소한의 치안 유지"
    ]
  },
  {
    name: "큰마을 (Large Village)",
    population: "100명 ~ 500명",
    military: "50 ~ 200 (자경단 수준, 소수의 오러비기너 하급 포함)",
    facilities: ["교회 설립 (신부 상주 및 기초 치유 제공)", "길드 지부 설립 (지부장 파견)", "소규모 가판 시장 형성"],
    taxInfo: "가까운 소도시 영지에 총 보유 자원 및 쿠퍼의 10% 세금 납부",
    description: "행정과 경제 체계가 싹트기 시작하는 단계입니다. 모험가 길드 지부장과 여신교 신부가 상주하여 외부 위협과 주민들의 질병에 대응합니다.",
    details: [
      "나무 울타리 보강 및 정문 경비병 24시간 상주",
      "길드 지부를 통한 D급 수준의 기본적인 몬스터 의뢰 활성화",
      "소수이지만 영지 내에 무력을 지닌 인재가 유입되기 시작함"
    ]
  },
  {
    name: "소도시 (Small Town)",
    population: "500명 ~ 3000명",
    military: "200 ~ 1000 (자체 영지군 보유, 오러비기너 다수, 3서클 마법사 소수)",
    facilities: ["여신교 성당 설립 (주교 주기적 방문 및 신부 관리)", "길드 지부 (C급 의뢰 상설)", "상설시장, 여관 및 주점 거리 활성화"],
    taxInfo: "가까운 도시 영지에 총 보유 자원 및 쿠퍼의 20% 세금 납부",
    description: "본격적인 군사적 자립을 이룩하는 단계입니다. 견고한 성벽 규제 하에 방어력이 급격히 강화되며 자체적인 무장 세력을 통솔합니다.",
    details: [
      "성벽 정식 건설 (높이 3m, 두께 1m 이내 제한)",
      "소규모 아카데미를 통한 마을 아이들의 기초 교육 및 신앙 전파",
      "성벽 경비 및 주기적인 근방 마물 소탕 순찰 전개 가능"
    ]
  },
  {
    name: "도시 (City)",
    population: "3000명 ~ 15000명",
    military: "1000 ~ 5000 (영지군: 오러유저 지휘관 보유, 4서클 마법사 소수, 3서클 다수)",
    facilities: ["여신교 성당 (제국 대성당에서 주교 직접 파견 및 상주, 근처 소영지 주기적 순회 관리)", "길드 중형지부 (C~B급 의뢰)", "대시장 (전문 대장간, 마법상점, 서점 등 입점)"],
    taxInfo: "가까운 대도시 영지에 총 보유 자원 및 쿠퍼의 30% 세금 납부",
    description: "상업과 문화의 중심지로 발돋움하는 대단위 거점입니다. 성벽이 비약적으로 보강되며 마법 결계나 대공 방어 시설 설치가 허용됩니다.",
    details: [
      "성벽 강화 규제 완화 (높이 7m, 두께 3m) 및 전술 마법 보강",
      "영지 전속 대형 상단 유치 가능 및 타 지역과의 유통 거점 역할",
      "오러 유저와 중견 마법사를 앞세운 상설 기사 조직 운영"
    ]
  },
  {
    name: "대도시 (Metropolis)",
    population: "15000명 초과",
    military: "5000 초과 (전원 오러유저급 자체 기사단 + 영지군 + 고위 마법사 및 오러마스터 보유)",
    facilities: ["여신교 대성당 설립 (대주교 상주)", "길드 대형지부 (A급 이상 초강력 의뢰)", "거대상단 본거지 및 명품 거리 형성"],
    taxInfo: "제국 수도 엘도라도로 직접 총 보유 자원 및 쿠퍼의 30% 세금 납부",
    description: "제국 전역에서 손에 꼽히는 거대한 요새이자 번영의 극치입니다. 대주교와 길드 총관에 준하는 거물들이 포진하며 독자적인 정예 기사단을 움직입니다.",
    details: [
      "광범위 도시 방어용 전술 마법 결계 구축",
      "대장장이 명장(드워프 거장 등) 및 상위 랭커 모험가 다수 기거",
      "제국 황실 및 수도와 직접적인 외교적 발언권을 갖는 영주로서의 최고 위상"
    ]
  }
];

const monsters = [
  { rank: "D급 마물", value: "100 ~ 300 쿠퍼", examples: "슬라임, 고블린, 코볼트 등", threat: "하 (일반 병사 3~5명 또는 오러비기너 하급 1명 수준)" },
  { rank: "C급 마물", value: "500 ~ 1,000 쿠퍼", examples: "오크, 마나울프, 고블린 홉 등", threat: "중하 (오러비기너 중급 + 2서클 마법사 3명 파티 또는 오러유저 하급 단독 수준)" },
  { rank: "B급 마물", value: "3,000 ~ 10,000 쿠퍼", examples: "오우거, 와이번, 트롤(하급) 등", threat: "중 (오러유저 중급 + 4서클 마법사 5명 협동 또는 오러유저 상급 단독 수준)" },
  { rank: "A급 마물", value: "30,000 쿠퍼 이상", examples: "히드라, 트롤(거대), 리치 등", threat: "중상 (오러유저 상급 + 5서클 마법사 5명 연합 또는 오러마스터 하/중급 단독 수준)" },
  { rank: "S급 마물", value: "100,000 쿠퍼 이상", examples: "드래곤, 상급 뱀파이어, 바실리스크 등", threat: "상 (오러마스터 상급 + 6서클 대마법사 연합 또는 그랜드마스터 단독 수준)" },
];

export default function InfoTab() {
  const [activeTier, setActiveTier] = useState(0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      {/* Introduction Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Taxes Card */}
        <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-6 shadow-md">
          <div className="flex items-center space-x-3 text-amber-500 mb-3">
            <Coins className="h-5 w-5" />
            <h3 className="font-sans font-medium text-stone-100">제국의 조세 및 관세</h3>
          </div>
          <p className="text-xs text-stone-400 leading-relaxed mb-3">
            제국 카이로스는 영지 등급에 따라 보유 쿠퍼와 자원에 대한 세금을 정기적으로 징수합니다.
          </p>
          <div className="text-xs space-y-2 text-stone-300">
            <div className="flex justify-between border-b border-stone-900 pb-1">
              <span>큰마을 이하 (→ 가까운 소도시)</span>
              <span className="text-amber-400 font-mono">10%</span>
            </div>
            <div className="flex justify-between border-b border-stone-900 pb-1">
              <span>소도시 (→ 가까운 도시)</span>
              <span className="text-amber-400 font-mono">20%</span>
            </div>
            <div className="flex justify-between border-b border-stone-900 pb-1">
              <span>도시 (→ 가까운 대도시)</span>
              <span className="text-amber-400 font-mono">30%</span>
            </div>
            <div className="flex justify-between pb-1">
              <span>대도시 (→ 제국 수도)</span>
              <span className="text-amber-400 font-mono">30%</span>
            </div>
            <div className="bg-red-950/10 border border-red-900/30 p-2 rounded text-red-400 mt-2">
              <strong>⚠️ 미납 페널티:</strong> 3개월 주기로 징세관이 정기 방문하며, 2회 이상 미납 시 제국의 군사/행정적 지원이 영구 중단됩니다.
            </div>
          </div>
        </div>

        {/* Military Strength Table Card */}
        <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-6 shadow-md md:col-span-2 overflow-hidden">
          <div className="flex items-center space-x-3 text-red-500 mb-3">
            <Swords className="h-5 w-5" />
            <h3 className="font-sans font-medium text-stone-100">군사력 산정 기준표</h3>
          </div>
          <p className="text-xs text-stone-400 leading-relaxed mb-4">
            영지의 총체적인 무력을 측정하는 기준으로, 무력과 마법 경지에 따른 환산 수치는 아래와 같습니다.
          </p>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-stone-300">
              <thead>
                <tr className="border-b border-stone-800 text-stone-400">
                  <th className="py-2">개인 무력 경지</th>
                  <th className="py-2">마법/신성 서클</th>
                  <th className="py-2 text-right">환산 군사력 수치</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-900 font-mono">
                <tr>
                  <td className="py-2 text-stone-400">일반병 (마나 미보유)</td>
                  <td className="py-2">-</td>
                  <td className="py-2 text-right text-stone-300">1</td>
                </tr>
                <tr>
                  <td className="py-2 text-amber-500/80">오러비기너 (하 / 중 / 상)</td>
                  <td className="py-2 text-teal-400">1 ~ 3 서클</td>
                  <td className="py-2 text-right text-amber-500">10 / 20 / 50</td>
                </tr>
                <tr>
                  <td className="py-2 text-amber-500">오러유저 (하·중 / 상)</td>
                  <td className="py-2 text-teal-400">4 ~ 5 서클</td>
                  <td className="py-2 text-right text-amber-500">100 ~ 300 / 500</td>
                </tr>
                <tr>
                  <td className="py-2 text-amber-400 font-bold">오러마스터 (하 / 중 / 상)</td>
                  <td className="py-2 text-teal-400 font-bold">6초입 / 6서클 / 7서클</td>
                  <td className="py-2 text-right text-amber-400">1000 ~ 1500 / 2000 / 3000 ~ 5000</td>
                </tr>
                <tr>
                  <td className="py-2 text-purple-400 font-bold">그랜드마스터 (하·중 / 상)</td>
                  <td className="py-2 text-teal-400 font-bold">8서클 / 9 ~ 10서클</td>
                  <td className="py-2 text-right text-purple-400">10000 ~ 30000 / 50000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Main Interactive: Territory Upgrade Criteria */}
      <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-6 shadow-md">
        <div className="flex items-center justify-between mb-6 border-b border-stone-900 pb-4">
          <div className="flex items-center space-x-3 text-amber-500">
            <Landmark className="h-5 w-5" />
            <h3 className="font-sans font-medium text-stone-100">영지 등급 및 승급 세부 조건</h3>
          </div>
          <span className="text-[10px] uppercase font-mono tracking-widest text-stone-500 bg-stone-900 px-2 py-1 rounded">
            Check Upgrade Limits
          </span>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tiers.map((tier, idx) => (
            <button
              key={tier.name}
              onClick={() => setActiveTier(idx)}
              className={`px-3 py-2 text-xs font-medium rounded-lg transition-all duration-200 border ${
                activeTier === idx
                  ? "bg-amber-950/40 border-amber-500/80 text-amber-400 shadow-md shadow-amber-950/50"
                  : "bg-stone-900/60 border-stone-800 text-stone-400 hover:text-stone-200 hover:border-stone-700"
              }`}
            >
              {tier.name.split(" ")[0]}
            </button>
          ))}
        </div>

        {/* Selected Tier View */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 bg-stone-900/40 rounded-xl p-6 border border-stone-800/60">
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-sans text-xl text-stone-100 font-medium">{tiers[activeTier].name}</h4>
            <p className="text-xs md:text-sm text-stone-400 leading-relaxed">{tiers[activeTier].description}</p>
            
            <div className="space-y-3">
              <span className="text-xs font-semibold text-stone-300 block">영지 승급 기준 및 제한 사항</span>
              <ul className="space-y-2">
                {tiers[activeTier].details.map((detail, index) => (
                  <li key={index} className="text-xs text-stone-400 flex items-start space-x-2">
                    <span className="text-amber-500 mt-0.5">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4 border-t lg:border-t-0 lg:border-l border-stone-800/80 pt-4 lg:pt-0 lg:pl-6">
            <span className="text-xs font-semibold text-amber-500 block">최소 승급 조건 (셋 중 하나라도 누락 시 승급 불가)</span>
            
            <div className="space-y-3">
              <div className="bg-stone-950/50 p-3 rounded-lg border border-stone-800">
                <span className="text-[10px] text-stone-500 block uppercase font-mono">최소 상주 인구수</span>
                <span className="text-sm font-mono text-stone-200 font-semibold">{tiers[activeTier].population}</span>
              </div>

              <div className="bg-stone-950/50 p-3 rounded-lg border border-stone-800">
                <span className="text-[10px] text-stone-500 block uppercase font-mono">가용 기준 군사력</span>
                <span className="text-sm font-mono text-stone-200 font-semibold">{tiers[activeTier].military}</span>
              </div>

              <div className="bg-stone-950/50 p-3 rounded-lg border border-stone-800">
                <span className="text-[10px] text-stone-500 block uppercase font-mono">기초 정착 시설 조건</span>
                <div className="space-y-1 mt-1">
                  {tiers[activeTier].facilities.map((fac, idx) => (
                    <div key={idx} className="text-[11px] text-stone-400 flex items-center space-x-1">
                      <span className="text-amber-600/80">✔</span>
                      <span>{fac}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monster Hunting Core economy */}
      <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-6 shadow-md">
        <div className="flex items-center space-x-3 text-amber-500 mb-4">
          <TreePine className="h-5 w-5" />
          <h3 className="font-sans font-medium text-stone-100">마석(Mana Core) 가치 및 전리품 가이드</h3>
        </div>
        <p className="text-xs text-stone-400 leading-relaxed mb-4">
          마나의 순환 과정에서 태어나는 마물을 사냥하여 획득할 수 있는 마석의 제국 공정 시장 가격표입니다. (E급은 원칙상 채집 불가능으로 제외)
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {monsters.map((monster) => (
            <div key={monster.rank} className="rounded-lg border border-stone-900 bg-stone-900/20 p-4 flex flex-col justify-between space-y-3">
              <div>
                <span className="text-xs font-bold text-amber-400 block mb-1">{monster.rank}</span>
                <span className="text-[10px] text-stone-500 block mb-2">{monster.examples}</span>
              </div>
              <div className="border-t border-stone-900/60 pt-2">
                <span className="text-xs font-mono font-medium text-stone-200 block">{monster.value}</span>
                <span className="text-[9px] text-stone-500 block mt-1">{monster.threat}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
