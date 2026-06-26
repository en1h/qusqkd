import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, AlertTriangle, BookOpen, Crown } from 'lucide-react';

export default function UniverseTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      {/* Hero Header Section */}
      <div className="relative overflow-hidden rounded-2xl border border-amber-900/40 bg-gradient-to-b from-stone-900/90 to-stone-950/95 p-8 text-stone-200 shadow-2xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-amber-500/5 blur-3xl" />
        
        <div className="flex items-center space-x-3 text-amber-500 mb-4">
          <Crown className="h-6 w-6" id="title-crown" />
          <span className="font-mono text-xs uppercase tracking-widest text-amber-500/80">World Lore & History</span>
        </div>
        
        <h2 className="font-sans text-3xl font-medium tracking-tight text-stone-100 mb-4" id="universe-headline">
          영지 건설과 성장의 대서사시
        </h2>
        <p className="text-stone-400 leading-relaxed text-sm md:text-base max-w-4xl">
          제국 변방의 미개척지를 거점으로 하여, 끊임없는 마물의 위협 속에서 신뢰와 자원을 확보하고 외교와 전투를 전개해 나갑니다. 
          당신의 선택에 따라 수많은 주민과 영웅들이 모이고, 거대한 영지가 번영하거나 몰락할 수 있습니다. 
          이 비정하고도 매혹적인 세계관 속에서, 군주로서의 명운을 시험해 보십시오.
        </p>
      </div>

      {/* Grid: 200 Years Ago Lore & Imperial Policy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Lore Section: Hero Party Betrayal */}
        <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-6 shadow-md backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-4 text-amber-600">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <h3 className="font-sans text-lg font-medium text-stone-100">200년 전의 진실: 용사 파티와 황제의 배신</h3>
          </div>
          
          <div className="space-y-4 text-xs md:text-sm text-stone-400 leading-relaxed">
            <p>
              200년 전 대륙을 절반 가까이 불태웠던 마왕을 토벌하기 위해 전설적인 용사 파티가 일어났습니다. 
              용사(인간), 마법사(엘라리아, 현 엘프 여왕), 전위(드워프), 성녀(인간)로 이루어진 그들은 고난 끝에 마왕을 잠재우고 인류를 수호하는 데 성공했습니다.
            </p>
            <div className="border-l-2 border-red-900/60 pl-4 py-1 my-3 bg-red-950/10 text-stone-300">
              <span className="font-medium text-red-400">제국의 비열한 배신:</span><br />
              마왕을 토벌한 직후, 당시 제국 황제는 용사 일행이 가질 막강한 대중적 영향력과 군사적 위력을 시기하고 두려워했습니다. 황실은 이들의 공적을 대폭 가로채어 자신들의 업적으로 조작하였으며, 용사 파티에 제공될 보상을 축소하고 그들을 영토 구석구석으로 귀양 보내거나 교묘히 억압하여 무력화하려 들었습니다.
            </div>
            <p>
              이 황실의 부당하고 추악한 대우에 질려 크게 상처받은 용사 파티는 결국 흩어질 수밖에 없었습니다. 세월이 흘러 엘프인 <span className="text-green-400 font-medium">엘라리아</span>를 제외한 나머지 인간/드워프 동료들은 모진 삶의 풍파 속에 세상을 떠났고, 홀로 남은 엘라리아는 이때의 비극으로 인해 <strong>인간 세력에 대한 뿌리 깊은 불신과 경계심</strong>을 품은 채 대산림으로 돌아가 여왕으로 부임하게 됩니다.
            </p>
          </div>
        </div>

        {/* Territory Overview */}
        <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-6 shadow-md backdrop-blur-sm">
          <div className="flex items-center space-x-3 mb-4 text-amber-600">
            <Shield className="h-5 w-5 text-amber-500" />
            <h3 className="font-sans text-lg font-medium text-stone-100">변방 개척지의 가혹한 환경</h3>
          </div>
          
          <div className="space-y-4 text-xs md:text-sm text-stone-400 leading-relaxed">
            <p>
              제국 최북단에 위치한 변방 영지는 본래 이전 영주가 부재하여 방치되었던 미지의 척박한 개척지입니다. 
              주변 환경은 가용 자원이 많으나 마물의 출몰율 또한 매우 높으며, 계절에 따른 기후 변화가 대단히 극단적입니다.
            </p>
            <ul className="space-y-2 list-disc pl-5 text-stone-400">
              <li>
                <strong className="text-stone-300">서쪽 대산림:</strong> 신비로운 엘프 종족의 거주지로, 함부로 진입할 시 순찰대의 엄격한 경고와 화살이 날아옵니다.
              </li>
              <li>
                <strong className="text-stone-300">동쪽 대평원:</strong> 야생의 강대한 마물들이 군락을 이뤄 돌아다니는 지역으로, 수많은 인간 영지 폐허가 흩어져 있습니다.
              </li>
              <li>
                <strong className="text-stone-300">북쪽 대협곡:</strong> 깊이를 가늠할 수 없는 천연 요새이자, 마왕의 흔적이 깃든 무너진 마왕성이 잠든 암흑의 영역입니다.
              </li>
              <li>
                <strong className="text-stone-300">남쪽 로덴:</strong> 변방 영지와 가장 가까운 소도시 영지로, 유일하게 안전한 보급로이자 무역로의 시작점입니다.
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Quick Visual Section */}
      <div className="rounded-xl border border-amber-900/20 bg-gradient-to-r from-stone-950 to-amber-950/20 p-6">
        <div className="flex items-start space-x-4">
          <div className="p-3 rounded-lg bg-amber-500/10 text-amber-500">
            <Sparkles className="h-6 w-6" id="quick-sparkle" />
          </div>
          <div>
            <h4 className="font-sans font-medium text-stone-200 mb-2">시뮬레이션 전개의 핵심 메커니즘</h4>
            <p className="text-stone-400 text-xs md:text-sm leading-relaxed">
              본 세계관은 철저한 인과율과 정치적 현실에 입각해 흘러갑니다. 세금을 제때 납부하지 못하면 제국의 지원과 보호가 끊기며, 
              주변 세력인 단풍부락 엘프들과 우호 관계를 맺을지, 혹은 이들을 적대하여 숲의 노여움을 살지 모든 판단은 영주의 손에 달려 있습니다. 
              어두운 중세의 가혹함 속에서 위대한 군주가 되어 영지를 수호하십시오.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
