import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Zap, Flame, ShieldAlert, Key } from 'lucide-react';

const auraTiers = [
  {
    name: "오러 비기너 (Aura Beginner)",
    description: "마나의 흐름에 감응하여 스스로의 기운을 다듬고 몸 밖으로 흐릿하게 표출하기 시작하는 하급 무사들의 경지입니다.",
    subTiers: {
      low: "마나 감응력 활성화. 기초 단전 형성.",
      mid: "무기에 마나를 둘러 단단함을 극대화함.",
      high: "마나를 무기 표면에 희미한 광색(오러블레이드 초기형)으로 유지 가능."
    },
    awakenCondition: "오러의 흐름을 전신 기혈에 완전히 고정하고 무구와 완벽한 동조를 이룰 때 오러 유저로 승급합니다."
  },
  {
    name: "오러 유저 (Aura User)",
    description: "본격적으로 강력한 오러를 무구에 휘감아 강도를 대폭 상승시키고, 신체 강화 효과를 상시 유지하는 중견 전사의 반열입니다.",
    subTiers: {
      low: "오러의 피막을 안정적으로 형성. 일반 철갑옷을 종잇장처럼 베는 위력.",
      mid: "신체 강화 발동 시 마하의 속도에 근접하거나 투사체 격추 가능.",
      high: "오러의 외경이 날카롭게 연마되어 충격파를 방출하는 수준."
    },
    awakenCondition: "오러를 기체나 액체 상태에서 초고밀도의 고체 광선, 즉 '검강(劍罡)'의 경지로 물질화하는 순간 오러 마스터로 승급합니다."
  },
  {
    name: "오러 마스터 (Aura Master)",
    description: "오러를 완전히 자유자재로 다루며 초고밀도 검강을 형성하고, 오러 무구를 공중에 생성해 투사할 수 있는 대륙적 강자의 반열입니다.",
    subTiers: {
      low: "검강(오러블레이드완성형) 형성. 성벽조차 단숨에 절단할 수 있는 강도.",
      mid: "다양한 속성(중력, 자성, 화염, 빙결 등)의 특이 오러 변환 기능 발동.",
      high: "무구 없이 맨몸으로 오러를 방출하여 지형지물을 초토화하는 위력."
    },
    awakenCondition: "물질의 한계를 넘고 공간 자체를 베거나, 자신의 오러로 고유한 '법칙 영역'을 재정의하는 신화적인 깨달음을 얻어 그랜드 마스터로 승급합니다."
  },
  {
    name: "그랜드 마스터 (Grand Master)",
    description: "더 이상 무기나 물리적 법칙에 얽매이지 않고 공간을 재단하며 자연 마나와 자아를 융합하는 신화적인 절대자의 영역입니다.",
    subTiers: {
      low: "공간 참격 가능. 압도적인 질량의 순수 마나 오러를 천재지변처럼 뿜어냄.",
      mid: "무구 투사 및 초재생력을 가지며 마법적 영역의 결계를 단신으로 붕괴함.",
      high: "존재 자체로 기후를 바꾸며, 신과 마족의 정점에 필적하는 대륙 파괴의 힘."
    },
    awakenCondition: "대륙 최강의 불멸자로서 역사서와 전설 속에 불멸의 이름으로 새겨집니다."
  }
];

const circleMagics = [
  {
    circle: 1,
    strength: "개인 신체 보조 및 조작",
    magicName: "라이트 (Light)",
    magicDesc: "허공에 작은 마나 빛무리를 소환하여 어둠을 밝힙니다.",
    divineName: "홀리 라이트 (Holy Light)",
    divineDesc: "희미한 신성빛으로 하급 마기를 소독하고 눈부심을 유도합니다."
  },
  {
    circle: 2,
    strength: "단일 대상 살상 및 구호",
    magicName: "파이어볼트 (Fire Bolt)",
    magicDesc: "화염 화살을 날려 단일 대상을 연소시키고 불태웁니다.",
    divineName: "큐어 운즈 (Cure Wounds)",
    divineDesc: "가벼운 골절이나 외상을 신속히 봉합하고 소독합니다."
  },
  {
    circle: 3,
    strength: "소규모 분대 제압 화력",
    magicName: "라이트닝 볼트 (Lightning Bolt)",
    magicDesc: "강한 전류 줄기를 발사하여 다수의 무장병을 마비·감전시킵니다.",
    divineName: "힐링 가든 (Healing Garden)",
    divineDesc: "원형 영역 안에 화사한 치유의 잔디를 돋워 다수를 천천히 치유합니다."
  },
  {
    circle: 4,
    strength: "전술 대열 파괴 및 정화",
    magicName: "파이어 스톰 (Fire Storm)",
    magicDesc: "거대한 불길 소용돌이를 소환해 소형 요새나 적의 전열을 무너뜨립니다.",
    divineName: "성광 결계 (Holy Barrier)",
    divineDesc: "물리 및 하급 공격 마법을 한동안 무력화하는 정화의 장벽입니다."
  },
  {
    circle: 5,
    strength: "대규모 영지 방어 및 군단 타격",
    magicName: "블리자드 (Blizzard)",
    magicDesc: "혹독한 눈보라와 얼음 송곳을 비처럼 내려 백 명 단위의 군대를 빙결·섬멸시킵니다.",
    divineName: "대신성 정화 (Grand Purify)",
    divineDesc: "광범위하게 깔린 독기, 흑마법의 저주, 역병을 일시에 씻어냅니다."
  },
  {
    circle: 6,
    strength: "공성 파괴 마법 및 기적 구현",
    magicName: "미티어 스트라이크 (Meteor Strike)",
    magicDesc: "상공에서 타오르는 거대 바위를 자유 낙하시켜 아성이나 성곽을 완파합니다.",
    divineName: "기적의 구원 (Miraculous Salvation)",
    divineDesc: "심장이 정지되기 직전의 빈사자 여럿을 즉각 회생시키고 뼈를 맞춥니다."
  },
  {
    circle: 7,
    strength: "국가 경계 전술 병기",
    magicName: "썬더스톰 클래스 (Thunderstorm)",
    magicDesc: "도시급 영토 전체에 천둥과 낙뢰를 쉬지 않고 떨어뜨리는 국지 기상 이변을 일으킵니다.",
    divineName: "성천의 결계 (Aegis of Heavens)",
    divineDesc: "도시 전체 영토를 아우르는 천상의 방막을 씌워 최상급 공격을 견뎌냅니다."
  },
  {
    circle: 8,
    strength: "전략급 천재지변 유도",
    magicName: "아포칼립스 (Apocalypse)",
    magicDesc: "공간 내 원소들을 과부하시켜 살아있는 모든 것을 먼지로 만드는 대멸종 마법입니다.",
    divineName: "신벌의 심판 (Divine Judgement)",
    divineDesc: "하늘이 갈라지며 백색 신성 레이저 포격이 떨어져 흑마법과 마물을 증발시킵니다."
  },
  {
    circle: 9,
    strength: "반신(Demi-god)의 생태계 개조",
    magicName: "드래곤 하트 공명 (Heart Resonance)",
    magicDesc: "대지의 마나 맥을 직접 폭주시켜 지각 자체를 융기시키거나 가라앉힙니다.",
    divineName: "여신 강림 (Advent of Goddess)",
    divineDesc: "성 사제의 몸을 매개로 천상의 화신을 실체화하여 일시적 무적 성역을 구축합니다."
  },
  {
    circle: 10,
    strength: "시공간 간섭 및 전설의 경지",
    magicName: "크로노스 리버스 (Chronos Reverse)",
    magicDesc: "자연의 영겁 법칙을 비틀어, 시전 주위의 시공간을 과거로 강제 역행시킵니다.",
    divineName: "천국의 도래 (Heavenly Genesis)",
    divineDesc: "빛과 어둠의 원초를 재정의하여 아군은 완전히 치유 부활시키고 적대는 소멸시킵니다."
  }
];

export default function PowersTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      {/* Grimoire Style Introduction */}
      <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-6 shadow-md text-stone-300">
        <div className="flex items-center space-x-3 text-amber-500 mb-4">
          <Sparkles className="h-5 w-5" />
          <h3 className="font-sans font-medium text-lg text-stone-100">마나의 이원론: 육체의 무기와 신성한 은총</h3>
        </div>
        <p className="text-xs md:text-sm text-stone-400 leading-relaxed">
          대륙의 강자들은 마나를 다루는 방식에 따라 극단적으로 갈라집니다. 
          자신의 내부 기혈을 단련해 검을 두르는 <span className="text-amber-500 font-semibold">오러(Aura)</span>의 전사들과, 
          자연의 원소 마나를 구조화하여 구현하는 <span className="text-teal-400 font-semibold font-mono">마법(Magic)</span>, 
          그리고 여신의 신앙과 의지를 통해 기적을 내리는 <span className="text-purple-400 font-semibold">신성력(Divine Power)</span>이 존재합니다. 
          특히 신성력은 기존 마법과 동일하게 <strong>서클(Circle) 체계의 단계와 마나 공명</strong>을 공유하는 신비한 은총입니다.
        </p>
      </div>

      {/* Grid: Aura Tiers */}
      <div className="space-y-6">
        <div className="flex items-center space-x-3 text-amber-500 border-b border-stone-900 pb-3">
          <Zap className="h-5 w-5" />
          <h3 className="font-sans text-lg font-medium text-stone-100">오러의 위계와 승급 법칙 (하 / 중 / 상 세부분류)</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {auraTiers.map((aura, index) => (
            <div key={aura.name} className="rounded-xl border border-stone-800 bg-stone-950/40 p-6 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-sans font-medium text-amber-400 text-base">{aura.name}</h4>
                  <span className="text-[10px] bg-amber-950/30 text-amber-500 border border-amber-900 px-2 py-0.5 rounded font-mono">
                    Tier {index + 1}
                  </span>
                </div>
                <p className="text-xs text-stone-400 leading-relaxed mb-4">{aura.description}</p>
                
                {/* Sub-tier list */}
                <div className="space-y-2 border-t border-stone-900/80 pt-3">
                  <div className="text-xs flex justify-between">
                    <span className="text-stone-500">하 (Low)</span>
                    <span className="text-stone-300 text-right max-w-[70%]">{aura.subTiers.low}</span>
                  </div>
                  <div className="text-xs flex justify-between border-t border-stone-900/30 pt-1.5">
                    <span className="text-stone-500">중 (Mid)</span>
                    <span className="text-stone-300 text-right max-w-[70%]">{aura.subTiers.mid}</span>
                  </div>
                  <div className="text-xs flex justify-between border-t border-stone-900/30 pt-1.5">
                    <span className="text-stone-500">상 (High)</span>
                    <span className="text-amber-500/80 text-right max-w-[70%] font-medium">{aura.subTiers.high}</span>
                  </div>
                </div>
              </div>

              {/* Advanced Criteria */}
              <div className="bg-stone-950/80 rounded border border-amber-950/40 p-3 mt-2">
                <span className="text-[10px] text-amber-600 block uppercase font-mono tracking-wider mb-1">
                  💡 {aura.name.split(" ")[0]} 탈피 및 다음 경지 승급 조항
                </span>
                <p className="text-[11px] text-stone-400 leading-relaxed">
                  {aura.awakenCondition}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Circle Magic & Divine Power Table */}
      <div className="space-y-4">
        <div className="flex items-center space-x-3 text-teal-400 border-b border-stone-900 pb-3">
          <Flame className="h-5 w-5" />
          <h3 className="font-sans text-lg font-medium text-stone-100">마법 / 신성 서클별 권능 지도책 (1 ~ 10서클)</h3>
        </div>

        <div className="overflow-x-auto rounded-xl border border-stone-800 bg-stone-950/40 shadow-xl">
          <table className="w-full text-left text-xs md:text-sm text-stone-300 min-w-[700px]">
            <thead>
              <tr className="bg-stone-950 text-stone-400 font-sans border-b border-stone-800">
                <th className="p-4 w-16 text-center font-mono text-amber-500">서클</th>
                <th className="p-4 w-44">파괴/전술적 강함</th>
                <th className="p-4 bg-teal-950/10 text-teal-400 border-r border-stone-800">일반 원소 마법 예시</th>
                <th className="p-4 bg-purple-950/10 text-purple-400">여신교 신성력 예시</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-900">
              {circleMagics.map((magic) => (
                <tr key={magic.circle} className="hover:bg-stone-900/30 transition-colors">
                  <td className="p-4 text-center font-mono font-bold text-amber-500 bg-stone-950/20">{magic.circle}</td>
                  <td className="p-4 font-medium text-stone-200">{magic.strength}</td>
                  <td className="p-4 bg-teal-950/5 border-r border-stone-800">
                    <span className="text-xs font-semibold text-teal-400 font-mono block">{magic.magicName}</span>
                    <span className="text-[11px] text-stone-400 mt-1 block">{magic.magicDesc}</span>
                  </td>
                  <td className="p-4 bg-purple-950/5">
                    <span className="text-xs font-semibold text-purple-400 font-mono block">{magic.divineName}</span>
                    <span className="text-[11px] text-stone-400 mt-1 block">{magic.divineDesc}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
