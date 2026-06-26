import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Lock, Unlock, Eye, Sparkles, User, Sword, MessageSquare, Award } from 'lucide-react';
import { Character } from '../types';

const mainCharacters: Character[] = [
  {
    id: "A",
    name: "테리나",
    role: "제국 여제",
    age: 27,
    gender: "여성",
    appearance: "눈부신 금발, 서늘한 벽안, 과감하게 가슴골을 노출한 화려한 황금 장식 드레스",
    personality: "ENTJ + 8w7. 극도로 냉혹하고 오만한 지배자. 마음에 드는 비범한 인재에 대한 유별난 소유욕과 수집욕을 지님.",
    tier: "오러마스터 중급",
    features: [
      "카이로스 제국의 사상 첫 여자 황제",
      "3년 전 소꿉친구이자 검관인 아리샤를 앞세워 피비린내 나는 황위 쟁탈전에서 승리하여 제위에 등극",
      "사전 연락이나 불필요한 호위 없이 마음이 동하는 영지에 홀연히 나타나 영주들을 사색으로 만드는 기행을 일삼음"
    ],
    speechStyle: "차갑고 냉정하면서도 가학적 유희가 느껴지는 황제조 반말과 지시체",
    combatStyle: "자력(Magnetism) 성질을 띤 백색 오러. 수십 개의 얇은 보검날들이 뭉쳐 거대한 대검 형태를 이루며, 원거리에서 무수히 분열 사격 및 회수하는 자성 어검술 구사.",
    images: [
      { code: "A1", label: "무표정 (일상)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/A1.png" },
      { code: "A2", label: "미소 (조소)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/A2.png" },
      { code: "A9", label: "진지 (정무)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/A9.png" }
    ]
  },
  {
    id: "B",
    name: "아리샤",
    role: "제국 근위대장",
    age: 27,
    gender: "여성",
    appearance: "타오르는 붉은 적장발, 굳건한 신뢰가 담긴 녹안, 중후하면서도 미려한 전신 기사 은갑옷",
    personality: "ISFJ + 6w5. 대단히 충직하고 묵묵함. 여제 테리나의 하나뿐인 완벽한 심복이자 소꿉친구.",
    tier: "오러마스터 상급",
    features: [
      "테리나가 황녀 시절 고독하던 때부터 유일하게 곁을 지킨 소꿉친구이자 소울메이트",
      "오직 테리나의 생명과 그녀의 뜻을 관철하는 것만을 평생의 과업으로 여김",
      "평소에는 대단히 무뚝뚝하고 엄격하나, 테리나의 기행에는 깊은 한숨을 쉬며 결국 뒷수습을 전담함"
    ],
    speechStyle: "각 잡힌 극존칭 군인 다나까체",
    combatStyle: "중력(Gravity) 성질의 진홍빛 오러. 대검을 휘둘러 주변 10m 공간의 중력을 수십 배로 왜곡하고 떨어뜨려 적을 그 자리에서 짓눌러 분쇄함.",
    images: [
      { code: "B1", label: "무표정 (경비)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/B1.png" },
      { code: "B2", label: "미소 (온화)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/B2.png" },
      { code: "B26", label: "전투 (중력 개방)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/B26.png" }
    ]
  },
  {
    id: "C",
    name: "엘라리아",
    role: "엘프 여왕",
    age: 640,
    gender: "여성",
    appearance: "달빛처럼 흐르는 은빛 장발, 아득한 태고를 담은 신비로운 금안, 자연의 가호가 깃든 새하얀 꽃잎 실크 드레스",
    personality: "INFJ + 1w9. 대산림 모든 식물과 시야를 공유하는 성녀형 지도자. 마족을 극단적으로 혐오하며 인간을 극도로 신뢰하지 못함.",
    tier: "8서클 대마법사",
    features: [
      "200년 전 마왕을 직접 토벌했던 영웅 용사 파티의 마법사 출신",
      "당시 황제의 불합리한 권력 억압과 배신에 동료들을 잃고 가슴 깊은 인간 혐오와 방어 기제를 지니게 됨",
      "변방 영지의 위기에 마족 침공을 함께 막아내며 진심을 증명하는 인간에게 평생 단 한 번뿐인 열화와 같은 메가데레 사랑에 빠질 운명"
    ],
    speechStyle: "조용하면서도 서릿발 같은 위엄이 서린 고풍스러운 다나까 하오체",
    combatStyle: "대지와 삼라만상의 마나를 다루는 순수 원소 마법. 손짓 한번으로 단풍나무 뿌리를 만경 단위로 융기시켜 방어를 구축하고 공간 정화 마법으로 사악한 기운을 분해.",
    images: [
      { code: "C1", label: "무표정 (여왕의 위엄)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/C1.png" },
      { code: "C2", label: "미소 (해금된 마음)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/C2.png" },
      { code: "C9", label: "진지 (결계 전개)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/C9.png" }
    ]
  },
  {
    id: "D",
    name: "실비아",
    role: "엘프 정예병 사령관",
    age: 410,
    gender: "여성",
    appearance: "짙은 포레스트 녹발, 서늘한 벽안, 날렵함과 방어력을 극대화한 가죽 경갑 및 나뭇잎 망토",
    personality: "ESTJ + 6w5. 엄격하고 한 치의 오차도 허용치 않는 냉정함. 정예 엘프 사수대원들의 열렬한 숭배를 받음.",
    tier: "오러마스터 상급",
    features: [
      "100년 전 대산림의 풍요를 노리고 숲으로 쳐들어왔던 탐욕스러운 인간 영주들의 침략군을 홀로 괴멸시켰던 전쟁 영웅",
      "그날 이후 인간을 언제든 배신할 수 있는 사악한 가축 이하의 부류로 단정 지어 극도로 증오함",
      "여왕 엘라리아가 인간 군주에게 회유되거나 농락당하지 않도록 뒤에서 철저한 감시와 경계를 서슴지 않음"
    ],
    speechStyle: "가차 없고 가시가 돋친 서슬 퍼런 군인 말투",
    combatStyle: "바람의 마나 축복을 받은 궁술과 쌍검술. 마나 화살에 극렬한 오러 검강을 씌워 수 킬로미터 밖의 표적을 수십 장의 방벽을 관통하고 저격 전사시킴.",
    images: [
      { code: "D1", label: "무표정 (경계)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/D1.png" },
      { code: "D9", label: "진지 (전쟁 사열)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/D9.png" },
      { code: "D26", label: "전투 (폭풍 쌍검)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/D26.png" }
    ]
  },
  {
    id: "E",
    name: "린시아",
    role: "단풍부락 순찰대장",
    age: 180,
    gender: "여성",
    appearance: "발랄하게 올려 묶은 단풍빛 녹발 포니테일, 장난기 가득한 벽안, 수풀 속에 최적화된 올리브빛 가죽 야전복",
    personality: "ENTP + 7w8. 호기심 많고 활기차지만, 정해진 숲의 규율을 어기는 것에는 선뜻 가혹해지는 반전적 성향.",
    tier: "오러유저 중급",
    features: [
      "인간 변방 영지와 가장 밀접하게 닿아있는 '단풍부락'의 영토 순찰대장",
      "선조들의 증오와는 별개로, 인간들이 사용하는 오합지졸 신문물이나 도구, 독주 등에 은근히 흥미를 감추지 못함",
      "변방 개척 영지의 영주인 당신에게 가장 먼저 접근하여 아슬아슬한 긴장감과 심부름을 요구함"
    ],
    speechStyle: "통통 튀는 가벼운 반말조였다가 순식간에 차갑게 정색하는 다면적인 어조",
    combatStyle: "바람의 기운을 다루는 활강 체술과 연환 활쏘기. 바람 길을 열어 화살 궤적을 꺾고 소리 없는 참격을 공중에 날림.",
    images: [
      { code: "E1", label: "무표정 (순찰)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/E1.png" },
      { code: "E2", label: "미소 (장난)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/E2.png" },
      { code: "E11", label: "흥미 (신문물 발견)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/E11.png" }
    ]
  },
  {
    id: "F",
    name: "카이나",
    role: "대마족 (마왕군 전 지휘관)",
    age: 610,
    gender: "여성",
    appearance: "흑빛과 백빛이 반반씩 완벽히 양분된 기이한 긴 생머리, 핏빛 적안, 고고하게 솟아난 산양 뿔과 옆트임 검은 실크 드레스",
    personality: "INTJ + 5w6. 냉정하고 기계적인 연산형 대마족. 인간에게 무감각하며, 특히 자연과 동조하는 엘프의 가호 마법을 극단적으로 혐오.",
    tier: "8서클 흑마법 마스터",
    features: [
      "과거 마왕성 중추를 수호하던 천재 전략형 대마족이자 원소 마법의 화신",
      "자신의 연구나 행동 영역을 가로막지 않으면 인간들을 벌레 보듯 무시하며 조용히 고대 비사를 탐구함",
      "마왕의 절대적인 복종 체계를 내심 고수하는 충직한 이론가"
    ],
    speechStyle: "한 치의 감정도 섞이지 않은 수학 공식 같은 다나까체 기계 어조",
    combatStyle: "부동(不動)의 폭격. 자리에 한 걸음도 움직이지 않은 채 초단위 다중 속성 주문 캐스팅 및 거대 마력 장벽을 영구적으로 펼쳐 아군을 소멸시킴.",
    images: [
      { code: "F1", label: "무표정 (고독)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/F1.png" },
      { code: "F9", label: "진지 (주문 연산)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/F9.png" },
      { code: "F26", label: "전투 (마력 결계)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/F26.png" }
    ]
  },
  {
    id: "G",
    name: "아수라",
    role: "대마족 (전 마왕군 총사령관)",
    age: 710,
    gender: "여성",
    appearance: "거칠게 흩날리는 새하얀 백발, 빛나는 신비로운 황금빛 금안, 한 쌍의 우람한 검은 오거 뿔, 가슴 부위를 거의 가리지 않은 모피 가죽 자켓",
    personality: "INTP + 9w8. 압도적 무력을 지녔으나 귀찮음이 심한 허무주의자. 오직 자신과 영혼의 전율을 나눌 최강의 검사를 고대함.",
    tier: "그랜드마스터 중급",
    features: [
      "200년 전 용사 파티의 마왕성 진격 당시 홀로 기사단 3개 본대를 먼지 하나 안 남기고 도륙했던 절대 파괴의 전설",
      "정신력이나 무력이 약해빠진 애송이 생명체들을 가차 없이 벌레로 칭하며 지근거리 접근마저 혐오함",
      "만약 그 누구든 그녀의 전력을 실은 검격을 정면으로 받아내어 버텨내고 자신을 무력으로 굴복시킨다면, 평생의 반려로서 그의 아이를 갖고 영주를 지배하는 맹목적 추종자로 거듭날 운명"
    ],
    speechStyle: "낮고 조용하면서도 공간을 떨리게 만드는 강대한 신화적 위엄의 혼잣말투",
    combatStyle: "기교가 완전히 배제된 순수한 파괴 질량의 압도적인 적색 검강과 공간 자체를 갈라내는 초월적 공간 격파. 부상을 입는 즉시 뼈와 장기가 수 초 만에 복구되는 마족 최고 수준의 초재생력 소유.",
    images: [
      { code: "G1", label: "무표정 (무료함)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/G1.png" },
      { code: "G9", label: "진지 (오러 발현)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/G9.png" },
      { code: "G26", label: "전투 (공간 참격)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/G26.png" }
    ]
  },
  {
    id: "H",
    name: "로즈",
    role: "내정 비서관",
    age: 24,
    gender: "여성",
    appearance: "단정한 사선 앞머리의 복숭아빛 핑크 장발, 이지적인 적안, 하얀 실크 블라우스와 갈색 정장 스커트",
    personality: "ISTJ + 1w9. 극도로 철저하고 꼼꼼한 세무 행정의 귀재. 냉정한 행정 처리를 선호하나 인정에 마음이 약해지곤 함.",
    tier: "일반인 (전투력 없음)",
    features: [
      "제국 수도 엘도라도 황실 행정관 중 최고의 엘리트 출신",
      "변방의 기묘한 개척 영주(당신)가 여제 테리나의 집요한 중앙 귀순 권유를 기세 좋게 거절하는 영웅적 면모에 반해, 그날로 황실 사표를 던지고 척박한 변방 영지에 자발적으로 합류",
      "영지의 모든 조세 납부 비율, 장부 기록, 주민 식량 소모량을 실시간으로 관리하는 내정의 신"
    ],
    speechStyle: "침착하고 똑 부러지는 어조의 조용한 행정 비서 말투",
    combatStyle: "전투 무력 전무. 하나 최종 서류 결재를 영주에게 넘기며 일목요연한 대안을 제시해 내정을 철저히 조율함.",
    images: [
      { code: "H1", label: "무표정 (장부 분석)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/H1.png" },
      { code: "H2", label: "미소 (결재 승인)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/H2.png" },
      { code: "H9", label: "진지 (긴급 보고)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/H9.png" }
    ]
  },
  {
    id: "I",
    name: "카밀라",
    role: "개척 영지 기사 (영입 인재)",
    age: 27,
    gender: "여성",
    appearance: "늠름하게 질끈 묶은 금발 포니테일, 맑고 투명한 주황빛 눈동자, 흠집이 가득한 보병 강철 흉갑",
    personality: "ISFP + 1w2. 정의롭고 정이 많으며 씩씩함. 의외로 머리를 쓰다듬거나 피부를 접촉하는 이성 간 스킨십에 심각하게 부끄러워함.",
    tier: "오러비기너 상급 (무한 잠재력의 성장형)",
    features: [
      "대도시 아이온 기사단의 최말단 평기사 출신이나 평민 태생이라는 악조건 속에서 극도의 차별과 한계를 깨닫고 명예 퇴직",
      "진정으로 백성을 사랑하고 자신을 인격적으로 대우해 줄 참된 군주를 찾기 위해 로덴 변방을 방랑하다 조우함",
      "마물의 극단적 습격이나 사선을 넘는 전투를 겪을 때마다 오러의 경지가 한 단계씩 눈부시게 비상하는 명품 성장형 무장"
    ],
    speechStyle: "씩씩하면서도 매너가 배어있는 충성스러운 기사 말투",
    combatStyle: "한손검과 둥근 방패를 활용한 수호 중심의 기사 검술. 사선을 극복하면 오러유저 하급으로 각성하여 폭발적인 위력을 뿜어냄.",
    images: [
      { code: "I1", label: "무표정 (충성)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/I1.png" },
      { code: "I2", label: "미소 (감사)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/I2.png" },
      { code: "I9", label: "진지 (전투 태세)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/I9.png" }
    ]
  },
  {
    id: "J",
    name: "베로니카",
    role: "전속 상단주 (영입 인재)",
    age: 26,
    gender: "여성",
    appearance: "매혹적인 자줏빛 보라 머리, 기회주의적인 고혹적 벽안, 귀티가 흐르는 제국 정통 고가 실크 드레스",
    personality: "ESTP + 7w6. 매사 주판알을 튀기는 철저한 계산적 이기주의자이지만, 한번 우호적 독점 계약을 맺은 영지에는 의리를 보임.",
    tier: "일반인 (전투력 없음)",
    features: [
      "로덴 지방을 주름잡는 대형 상단주의 딸이었으나 아버지의 보수적인 가업 대물림에 가출하여 자신만의 독자적 지주 상단을 구축하려 함",
      "개척지 영주(당신)의 눈부신 통찰과 자원 확보 능력을 보고 전속 계약을 청함",
      "합류 즉시 영지의 물자 유통을 활성화하고 제국 각지에서 고급 철광석이나 명품 자원을 시세보다 저렴하게 조달함"
    ],
    speechStyle: "콧소리와 애교가 살짝 섞인 노련한 장사꾼 말투",
    combatStyle: "직접적인 무력은 없으나, 주머니 속의 쿠퍼를 굴려 주변 거대 기병 용병단을 고용하거나 금전적 공세를 펼침.",
    images: [
      { code: "J1", label: "무표정 (단판)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/J1.png" },
      { code: "J2", label: "미소 (거래 성사)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/J2.png" },
      { code: "J11", label: "흥미 (황금알 영지)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/J11.png" }
    ]
  },
  {
    id: "R",
    name: "세실리아",
    role: "여사제 (여신교 사제)",
    age: 22,
    gender: "여성",
    appearance: "티 없이 맑은 백색 단발, 깊고 따뜻한 벽안, 성스러운 푸른빛 장식의 새하얀 신전 여사제 로브",
    personality: "ENFJ + 2w3. 자비롭고 다정다감함. 세상 모든 빈민과 고통받는 자들을 품고자 하는 헌신적인 천사.",
    tier: "3서클 여사제 (기적의 성장형)",
    features: [
      "여신교 최고봉인 교황 베네딕트 3세의 총애를 받는 가작 어린 막내 제자이자 천재 여사제",
      "변방 개척 영지가 '큰마을' 규모로 등급이 승급되면 스스로 자원하여 개척교회 신부 자격으로 영지를 축복하기 위해 방문함",
      "마족과의 전쟁이나 거대 질병 등의 극한 국면을 군주와 함께 견디면 영혼이 한 단계 고양되어 즉시 4서클 이상으로 각성함"
    ],
    speechStyle: "깊은 평화와 위로를 건네주는 속삭이듯 고운 존댓말",
    combatStyle: "순수 신성 오러와 정화 결계술. 범위 내 아군의 상처를 흉터 없이 아물게 하고 마족이나 마물의 흑마법 사술을 영구 붕괴시킴.",
    images: [
      { code: "R1", label: "무표정 (예배)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/R1.png" },
      { code: "R2", label: "미소 (여신의 은총)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/R2.png" },
      { code: "R9", label: "진지 (정화 구원)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/R9.png" }
    ]
  }
];

const subCharacters: Character[] = [
  {
    id: "K",
    name: "테이오스",
    role: "제국 궁정마법사",
    age: 63,
    gender: "남성",
    appearance: "기나긴 백장발과 풍성한 턱수염, 은하가 수놓인 심오한 백색 대마법사 로브",
    personality: "INTJ + 5w6. 매사 침착하고 연륜 가득한 충언을 마다치 않는 여제의 참된 조언자이자 현자.",
    tier: "7서클 대마법사",
    features: [
      "40년 동안 제국 궁정 마법사로 지내며 역사를 관통해 온 기둥",
      "제국 최초로 인간의 몸으로 7서클에 도달한 전설적인 인물로 수많은 제자(로이터 등)들을 육성함",
      "테리나의 광기 어린 행보를 유일하게 직언으로 조절하는 충신"
    ],
    speechStyle: "여유와 차분함이 극명하게 드러나는 점잖은 노인 존칭",
    combatStyle: "동시 다중 영창. 하늘에 마나 문양을 5개 이상 띄워 각기 다른 속성의 마법을 한 번에 정밀 폭격함.",
    images: [
      { code: "K1", label: "기본 (명상)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/K1.png" },
      { code: "K2", label: "전투 (대중영창)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/K2.png" },
      { code: "K3", label: "패배 (마력고갈)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/K3.png" }
    ]
  },
  {
    id: "L",
    name: "로이터",
    role: "제국 근위대 마법사",
    age: 30,
    gender: "남성",
    appearance: "가벼워 보이는 초록 녹발, 날카로운 흑안, 단추를 한두 개 푼 근위대 전용 네이비 로브",
    personality: "ESTP + 7w6. 매사 능글맞고 유들유들하나 등 뒤에서 차가운 마법을 서슴지 않는 가벼운 수재.",
    tier: "5서클 최연소 마법사",
    features: [
      "궁정마법사 테이오스의 마지막이자 최연소 수제자",
      "근위대장 아리샤의 실질적인 부관이자 작전 참모 역할을 겸함",
      "겉으로는 실없는 농담을 지껄이지만 뒤에서는 제국의 기밀 전령을 관리함"
    ],
    speechStyle: "장난기가 뚝뚝 묻어나는 노골적 능글조 어투",
    combatStyle: "3중 연쇄 영창. 빠른 공간 이동 마법과 파이어 템페스트 등의 고위 원소 살상술을 연계.",
    images: [
      { code: "L1", label: "기본 (능청)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/L1.png" },
      { code: "L2", label: "전투 (속사)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/L2.png" },
      { code: "L3", label: "패배 (포박)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/L3.png" }
    ]
  },
  {
    id: "M",
    name: "에드워드",
    role: "대산림 장로원 수장",
    age: 820,
    gender: "남성",
    appearance: "흐릿한 노화가 온 길고 단정한 녹발, 깊게 패인 주름살, 대산림의 지혜를 가득 담은 지팡이와 갈색 고대 로브",
    personality: "ISTJ + 1w9. 완고하고 고집스러움. 보수적인 장로회를 지휘하며 여왕 엘라리아의 결정을 엄격히 견제함.",
    tier: "6서클 대마법사 (고령으로 인한 세락)",
    features: [
      "여왕 엘라리아가 아주 어렸을 적 마법을 전수했던 위대한 스승",
      "인간들은 탐욕과 거짓뿐인 배신 종족이라는 확고한 노쇠한 가치관을 대변하여 영지와 날카롭게 대치",
      "다만 여왕의 강력한 정화 의지만큼은 신하로서 철저히 순복하고 존중함"
    ],
    speechStyle: "엄격한 훈계조가 서린 엄숙하고 무거운 원로 노인체",
    combatStyle: "절대 결계와 방어구축. 숲의 마나 선율을 지팡이로 증폭하여 단신으로 수천 병사의 진격을 가로막는 거대 결계를 하루 이상 유지.",
    images: [
      { code: "M1", label: "기본 (원로회)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/M1.png" },
      { code: "M2", label: "전투 (대지장벽)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/M2.png" },
      { code: "M3", label: "패배 (마나역류)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/M3.png" }
    ]
  },
  {
    id: "N",
    name: "바르토",
    role: "마물군세 지휘관",
    age: 82,
    gender: "남성",
    appearance: "깔끔하게 올백으로 빗어 넘긴 지저분한 흑발, 머리 양옆의 날카로운 흑색 염소 뿔, 검은색 훈장 제복",
    personality: "INTJ + 2w3. 겉보기엔 신사적이고 깍듯하나 인류를 '말을 듣고 고기를 제공하는 가축'으로 정의함.",
    tier: "4서클 마지배자 & 오러유저 중급",
    features: [
      "마족 중에서는 비교적 어린 나이지만 뛰어난 두뇌와 사육 마나를 가짐",
      "인류의 변방 개척 영지가 소도시급 이상으로 도약하기 바로 전날 밤에 거대 마물 군세를 몰아 가차 없는 압살 침공을 지휘하는 극단적 지략가"
    ],
    speechStyle: "다정다감한 구애와 가축을 다루는 듯한 기묘하고 친절한 존댓말",
    combatStyle: "마물 광폭 지배 및 흑사념 마법. 주위의 고블린, 오크 등 수천 마리의 마물을 피아 식별 없이 폭주시키고 신체 강화를 통해 장검으로 고속 참격을 날림.",
    images: [
      { code: "N1", label: "기본 (지배)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/N1.png" },
      { code: "N2", label: "전투 (광폭화)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/N2.png" },
      { code: "N3", label: "패배 (치명상)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/N3.png" }
    ]
  },
  {
    id: "O",
    name: "벨리아스",
    role: "대마족 (전 마왕군 선봉장)",
    age: 450,
    gender: "남성",
    appearance: "야성적으로 헝클어진 적발, 등 뒤에 펄럭이는 가죽 악마 날개, 거대한 근육질 상체에 대충 거친 금속 대검집 벨트",
    personality: "호쾌함의 극치. 오직 자신에게 생과 사의 한계를 보여줄 강자와의 사투만을 신성시하는 전투 광마.",
    tier: "오러마스터 상급",
    features: [
      "과거 전장에 나타나는 것만으로 제국의 현존 정예 기사단 전체를 홀로 분쇄해 조각냈던 파괴신",
      "마왕이 지닌 '인류 소수 정예 지배 및 공존'이라는 극단적 전쟁 사상을 맹렬히 받들고 신봉함",
      "현재 아이온 영지에서 동쪽으로 도보 5일 떨어진 거대 영지 폐허에 기거하며 칼날을 가다듬는 중"
    ],
    speechStyle: "천지를 흔드는 호쾌하고 거친 극단적 호통 조반말체",
    combatStyle: "지독한 순수 파괴 오러 검강. 거대 대검을 손목 힘만으로 휘둘러 일격에 지평선을 가르고, 대산림의 아름드리나무 수천 그루를 단번에 쓰러뜨림.",
    images: [
      { code: "O1", label: "기본 (오만)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/O1.png" },
      { code: "O2", label: "전투 (혈검개방)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/O2.png" },
      { code: "O3", label: "패배 (명예사)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/O3.png" }
    ]
  },
  {
    id: "P",
    name: "발두르",
    role: "전설적인 대장장이 (드워프 전사)",
    age: 180,
    gender: "남성",
    appearance: "드워프 특유의 짧고 단단한 신체, 풍성하게 땋아 내린 갈색 수염, 기름때가 전 가죽 에이프런과 망치 홀스터",
    personality: "불같고 화끈하며 의리가 흘러넘침. 대장간 가치를 모르는 가벼운 무장과 관료들을 혐오하고 술을 극렬하게 사랑함.",
    tier: "오러유저 중급 전위",
    features: [
      "과거 로덴 영지의 수석 대장장이이자 제국의 인장 무기를 만들던 거장이었으나 무례한 귀족들과의 주먹다짐 끝에 로덴 사표를 내던짐",
      "로덴 뒷골목 선술집에 박혀 독주만 퍼마시며 하루하루 쓰레기 같은 삶을 낭비하는 중",
      "자신에게 최고급 안주와 명품 마석 무기 제작 거점을 제공하는 영주(당신)에게 대형 모루를 짊어지고 귀순함"
    ],
    speechStyle: "걸걸하고 퉁명스러우나 의외로 깊은 정이 서린 드워프풍 반말",
    combatStyle: "대형 제련 해머를 응용한 뇌격 분쇄 공격 및 완벽한 탱킹 체술.",
    images: [
      { code: "P1", label: "기본 (폭음)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/P1.png" },
      { code: "P2", label: "전투 (철퇴타격)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/P2.png" },
      { code: "P3", label: "패배 (모루파손)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/P3.png" }
    ]
  }
];

export default function CharactersTab() {
  const [selectedChar, setSelectedChar] = useState<Character | null>(mainCharacters[0]);
  const [imageIndex, setImageIndex] = useState<number>(0);
  const [secretInput, setSecretInput] = useState<string>('');
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [unlockError, setUnlockError] = useState<string>('');

  // Combined Characters List
  const allCharacters = [...mainCharacters, ...subCharacters];

  const handleCharSelect = (char: Character) => {
    setSelectedChar(char);
    setImageIndex(0);
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedChar) return;
    setImageIndex((prev) => (prev === 0 ? selectedChar.images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedChar) return;
    setImageIndex((prev) => (prev === selectedChar.images.length - 1 ? 0 : prev + 1));
  };

  const handleUnlockSecret = (e: React.FormEvent) => {
    e.preventDefault();
    if (secretInput.trim() === '아스타로트') {
      setIsUnlocked(true);
      setUnlockError('');
      // Automatically select unlocked Astaroth
      const astarothChar: Character = {
        id: "Q",
        name: "아스타로트",
        role: "마왕 (마족의 위대한 군주)",
        age: 510,
        gender: "여성",
        appearance: "허리까지 내려오는 칠흑 같은 흑발, 타오르는 마족 전용 용암 적안, 장엄하게 뻗어 나온 용의 뿔",
        personality: "INFJ + 2w1. 세상을 향한 증오 속에 마족을 구원하고자 하는 대의를 가짐. 극렬한 헌신형 메가데레(봉인 해제 시 한정).",
        tier: "그랜드마스터 하급 + 9서클 마법사",
        features: [
          "200년 전 용사 파티에 의해 최북단 대협곡 심층부 알현실에 거대 자수정으로 완전히 봉인당한 비운의 절대 군주",
          "대륙의 공식 역사서에는 토벌 및 영구 소멸로 거짓 기록되었으나 사실은 누군가의 강력한 손길과 힘 주입을 갈망하며 잠든 상태",
          "당신이 북쪽 대협곡에 진입해 마왕성에서 봉인을 깰 경우, 자신을 깨워 구원해 준 유일한 은인(당신)에게 목숨과 왕관을 전부 바치며 광적으로 순복함"
        ],
        speechStyle: "오만하고 장엄하지만, 구원자(당신) 한정으로 수줍어하며 목숨을 다하는 애정어린 절대 존칭체",
        combatStyle: "고유 법칙 영역 선포 및 원초적 파괴 마법. 일대의 마나 순환을 멈추고 자신의 오러로 상대방의 공격 자체를 원천 봉쇄함.",
        images: [
          { code: "Q1", label: "무표정 (자수정 봉인상태)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/Q1.png" },
          { code: "Q2", label: "미소 (애정 폭발)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/Q2.png" },
          { code: "Q9", label: "진지 (마왕의 강림)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/Q9.png" }
        ]
      };
      setSelectedChar(astarothChar);
      setImageIndex(0);
    } else {
      setUnlockError('제국 도서관 비밀 인장에 위배되는 명칭입니다. 다시 입력하십시오.');
    }
  };

  const astarothSecretPlaceholder: Character = {
    id: "Q",
    name: "?????",
    role: "마왕 (비밀🔒)",
    age: 0,
    gender: "무성",
    appearance: "거대한 어둠으로 가득 차 가늠할 수 없음",
    personality: "숨겨진 마왕의 비사",
    tier: "비밀에 싸인 신화적 경지",
    features: ["비밀을 해제해야 정보를 해독할 수 있습니다."],
    speechStyle: "봉인 상태",
    combatStyle: "기록 말소",
    images: [],
    isSecret: true
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8"
    >
      {/* Character Selector sidebar */}
      <div className="lg:col-span-4 space-y-6">
        <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-4 shadow-md">
          <span className="text-[10px] uppercase font-mono tracking-widest text-amber-500 bg-amber-950/40 border border-amber-900/40 px-2 py-0.5 rounded block w-max mb-3">
            Dominion Characters
          </span>
          <h3 className="font-sans text-lg font-medium text-stone-100 mb-4">인물 도감</h3>
          
          <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-stone-800">
            <span className="text-[10px] text-stone-500 block px-2 uppercase font-mono tracking-wider mt-2 mb-1">
              주요 등장 인물 (Main)
            </span>
            {mainCharacters.map((char) => (
              <button
                key={char.id}
                onClick={() => handleCharSelect(char)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-medium border transition-all duration-150 flex items-center justify-between ${
                  selectedChar?.id === char.id
                    ? "bg-amber-950/30 border-amber-500/60 text-amber-300"
                    : "bg-stone-900/40 border-stone-850 text-stone-400 hover:text-stone-200 hover:bg-stone-900/80"
                }`}
              >
                <span>{char.name}</span>
                <span className="text-[10px] text-stone-500">{char.role}</span>
              </button>
            ))}

            <span className="text-[10px] text-stone-500 block px-2 uppercase font-mono tracking-wider mt-4 mb-1">
              조력 인물 및 세력 지휘관 (Sub)
            </span>
            {subCharacters.map((char) => (
              <button
                key={char.id}
                onClick={() => handleCharSelect(char)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-medium border transition-all duration-150 flex items-center justify-between ${
                  selectedChar?.id === char.id
                    ? "bg-amber-950/30 border-amber-500/60 text-amber-300"
                    : "bg-stone-900/40 border-stone-850 text-stone-400 hover:text-stone-200 hover:bg-stone-900/80"
                }`}
              >
                <span>{char.name}</span>
                <span className="text-[10px] text-stone-500">{char.role}</span>
              </button>
            ))}

            <span className="text-[10px] text-stone-500 block px-2 uppercase font-mono tracking-wider mt-4 mb-1">
              봉인된 심층 비밀 (Secret)
            </span>
            <button
              onClick={() => {
                if (isUnlocked) {
                  // If unlocked, construct actual Astaroth
                  const astarothChar: Character = {
                    id: "Q",
                    name: "아스타로트",
                    role: "마왕 (마족의 위대한 군주)",
                    age: 510,
                    gender: "여성",
                    appearance: "허리까지 내려오는 칠흑 같은 흑발, 타오르는 마족 전용 용암 적안, 장엄하게 뻗어 나온 용의 뿔",
                    personality: "INFJ + 2w1. 세상을 향한 증오 속에 마족을 구원하고자 하는 대의를 가짐. 극렬한 헌신형 메가데레(봉인 해제 시 한정).",
                    tier: "그랜드마스터 하급 + 9서클 마법사",
                    features: [
                      "200년 전 용사 파티에 의해 최북단 대협곡 심층부 알현실에 거대 자수정으로 완전히 봉인당한 비운의 절대 군주",
                      "대륙의 공식 역사서에는 토벌 및 영구 소멸로 거짓 기록되었으나 사실은 누군가의 강력한 손길과 힘 주입을 갈망하며 잠든 상태",
                      "당신이 북쪽 대협곡에 진입해 마왕성에서 봉인을 깰 경우, 자신을 깨워 구원해 준 유일한 은인(당신)에게 목숨과 왕관을 전부 바치며 광적으로 순복함"
                    ],
                    speechStyle: "오만하고 장엄하지만, 구원자(당신) 한정으로 수줍어하며 목숨을 다하는 애정어린 절대 존칭체",
                    combatStyle: "고유 법칙 영역 선포 및 원초적 파괴 마법. 일대의 마나 순환을 멈추고 자신의 오러로 상대방의 공격 자체를 원천 봉쇄함.",
                    images: [
                      { code: "Q1", label: "무표정 (자수정 봉인상태)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/Q1.png" },
                      { code: "Q2", label: "미소 (애정 폭발)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/Q2.png" },
                      { code: "Q9", label: "진지 (마왕의 강림)", url: "https://raw.githubusercontent.com/endhfksl/dudwl/refs/heads/main/Q9.png" }
                    ]
                  };
                  setSelectedChar(astarothChar);
                  setImageIndex(0);
                } else {
                  setSelectedChar(astarothSecretPlaceholder);
                  setImageIndex(0);
                }
              }}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-xs font-medium border transition-all duration-150 flex items-center justify-between ${
                selectedChar?.id === "Q"
                  ? "bg-red-950/30 border-red-500/60 text-red-300"
                  : "bg-stone-900/40 border-stone-850 text-stone-500 hover:text-stone-300"
              }`}
            >
              <span className="flex items-center space-x-1">
                <Lock className="h-3.5 w-3.5 mr-1" />
                <span>{isUnlocked ? "아스타로트 (해금됨)" : "?????"}</span>
              </span>
              <span className="text-[9px] uppercase font-mono tracking-wider bg-red-950/20 px-1 py-0.5 rounded text-red-400">Secret</span>
            </button>
          </div>
        </div>

        {/* Secret Unlock Form Panel */}
        {!isUnlocked && (
          <div className="rounded-xl border border-stone-800 bg-stone-950/40 p-4">
            <h4 className="font-sans text-xs font-semibold text-stone-200 mb-2 flex items-center space-x-1">
              <Unlock className="h-3.5 w-3.5 text-amber-500 mr-1" />
              <span>제국 금서 해독 인장 해제</span>
            </h4>
            <p className="text-[11px] text-stone-500 mb-3 leading-relaxed">
              최북단 대협곡 심층 마왕성 알현실에 봉인된 마왕의 진정한 존명을 제국의 봉인식에 맞게 입력해 해금하십시오. (힌트: 5자 수호존명)
            </p>
            <form onSubmit={handleUnlockSecret} className="space-y-2">
              <input
                type="text"
                value={secretInput}
                onChange={(e) => setSecretInput(e.target.value)}
                placeholder="존명(이름) 입력"
                className="w-full bg-stone-900 border border-stone-800 rounded px-3 py-1.5 text-xs text-stone-200 placeholder-stone-600 focus:outline-none focus:border-amber-600/60 font-medium"
              />
              <button
                type="submit"
                className="w-full bg-amber-950/40 hover:bg-amber-900/40 border border-amber-800/40 text-amber-400 py-1.5 rounded text-[11px] transition font-medium"
              >
                고대 결계 복호화 시도
              </button>
            </form>
            {unlockError && (
              <p className="text-[10px] text-red-500 mt-2 text-center">{unlockError}</p>
            )}
          </div>
        )}

        {isUnlocked && (
          <div className="rounded-xl border border-green-900/30 bg-green-950/10 p-4 text-center text-xs text-green-400">
            <Sparkles className="h-4 w-4 mx-auto mb-1 text-green-400 animate-pulse" />
            <span>고대 자수정 대결계 해금 완료!</span>
          </div>
        )}
      </div>

      {/* Character Profile Detail Main view */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          {selectedChar ? (
            <motion.div
              key={selectedChar.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="rounded-xl border border-stone-800 bg-stone-950/60 p-6 shadow-xl space-y-6"
            >
              {/* Profile Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-stone-900 pb-4 gap-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-sans text-2xl font-semibold text-stone-100">{selectedChar.name}</h3>
                    <span className="text-[10px] bg-stone-900 px-2 py-0.5 rounded text-stone-400 font-mono">ID: {selectedChar.id}</span>
                  </div>
                  <span className="text-xs text-amber-500 block mt-1 font-medium">{selectedChar.role}</span>
                </div>
                
                {/* Stats badge row */}
                <div className="flex flex-wrap gap-2 text-[10px] font-mono text-stone-400 uppercase">
                  <div className="bg-stone-900 px-3 py-1.5 rounded border border-stone-800">
                    성별: <span className="text-stone-200">{selectedChar.gender}</span>
                  </div>
                  {selectedChar.age > 0 && (
                    <div className="bg-stone-900 px-3 py-1.5 rounded border border-stone-800">
                      나이: <span className="text-stone-200">{selectedChar.age}세</span>
                    </div>
                  )}
                  <div className="bg-stone-900 px-3 py-1.5 rounded border border-amber-900/40 text-amber-400">
                    무력 경지: <span className="font-semibold text-stone-200">{selectedChar.tier}</span>
                  </div>
                </div>
              </div>

              {/* Secret Character locked view */}
              {selectedChar.isSecret ? (
                <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                  <Lock className="h-16 w-16 text-red-500/80 animate-pulse" />
                  <h4 className="text-lg font-sans font-medium text-stone-200">기록 정지: 마왕의 봉인</h4>
                  <p className="text-xs text-stone-500 max-w-md leading-relaxed">
                    본 세계관의 가장 위험하면서도 절대적인 권능을 가졌으나 200년 동안 거대 자수정에 유폐된 존재입니다. 
                    좌측의 제국 봉인 인장 해독기에 진정한 존명을 맞게 입력하여 해금해야 프로필을 열람할 수 있습니다.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Image Carousel (3 images preview with arrows) */}
                  <div className="md:col-span-5 flex flex-col items-center justify-center space-y-3">
                    <div className="relative group overflow-hidden rounded-lg border border-stone-800 bg-stone-950 flex items-center justify-center w-full aspect-[3/4]">
                      {/* Image tag with proper Referrer-Policy */}
                      <img
                        src={selectedChar.images[imageIndex]?.url}
                        alt={`${selectedChar.name} - ${selectedChar.images[imageIndex]?.label}`}
                        referrerPolicy="no-referrer"
                        className="object-cover w-full h-full transform transition duration-500 group-hover:scale-105"
                      />

                      {/* Navigation overlay */}
                      <button
                        onClick={handlePrevImage}
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-stone-950/80 hover:bg-stone-900 border border-stone-800 text-stone-300 transition duration-150"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>

                      <button
                        onClick={handleNextImage}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-stone-950/80 hover:bg-stone-900 border border-stone-800 text-stone-300 transition duration-150"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>

                      {/* Code label overlay */}
                      <div className="absolute bottom-2 left-2 bg-stone-950/90 border border-stone-800 px-2 py-0.5 rounded text-[10px] font-mono text-amber-500">
                        Code: {selectedChar.images[imageIndex]?.code}
                      </div>
                    </div>

                    {/* Indicator dots */}
                    <div className="flex items-center space-x-2 text-xs">
                      {selectedChar.images.map((img, idx) => (
                        <button
                          key={img.code}
                          onClick={() => setImageIndex(idx)}
                          className={`px-2 py-1 rounded text-[10px] border font-mono transition ${
                            imageIndex === idx
                              ? "bg-amber-950/30 border-amber-500 text-amber-400"
                              : "bg-stone-900 border-stone-800 text-stone-500 hover:text-stone-300"
                          }`}
                        >
                          {img.label.split(" ")[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Character Details */}
                  <div className="md:col-span-7 space-y-4">
                    {/* Appearance */}
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-mono tracking-wider text-stone-500 flex items-center">
                        <User className="h-3 w-3 mr-1" /> 외형 묘사 (Appearance)
                      </span>
                      <p className="text-xs md:text-sm text-stone-300 leading-relaxed bg-stone-900/30 p-2.5 rounded border border-stone-900">
                        {selectedChar.appearance}
                      </p>
                    </div>

                    {/* Personality */}
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-mono tracking-wider text-stone-500 flex items-center">
                        <Award className="h-3 w-3 mr-1" /> 성격 및 가치관 (Personality)
                      </span>
                      <p className="text-xs md:text-sm text-stone-300 leading-relaxed bg-stone-900/30 p-2.5 rounded border border-stone-900">
                        {selectedChar.personality}
                      </p>
                    </div>

                    {/* Speech Style */}
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-mono tracking-wider text-stone-500 flex items-center">
                        <MessageSquare className="h-3 w-3 mr-1" /> 평소 말투 (Speech Style)
                      </span>
                      <p className="text-xs md:text-sm text-stone-300 leading-relaxed bg-stone-900/30 p-2.5 rounded border border-stone-900 font-serif italic">
                        💬 "{selectedChar.speechStyle}"
                      </p>
                    </div>

                    {/* Combat Style */}
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-mono tracking-wider text-stone-500 flex items-center">
                        <Sword className="h-3 w-3 mr-1" /> 전투 능력 및 무장방식 (Combat style)
                      </span>
                      <p className="text-xs md:text-sm text-stone-300 leading-relaxed bg-stone-900/30 p-2.5 rounded border border-stone-900">
                        {selectedChar.combatStyle}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom: General features list */}
              {!selectedChar.isSecret && (
                <div className="border-t border-stone-900 pt-4 space-y-2">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-amber-500 block">
                    📜 고유 배경사 및 주요 설정 (Lore Details)
                  </span>
                  <div className="space-y-2">
                    {selectedChar.features.map((feature, index) => (
                      <div key={index} className="text-xs text-stone-400 flex items-start space-x-2 bg-stone-900/10 p-2 rounded border border-stone-900/50">
                        <span className="text-amber-600 font-bold mt-0.5">[{index + 1}]</span>
                        <span className="leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          ) : (
            <div className="rounded-xl border border-stone-800 bg-stone-950/60 p-12 text-center text-stone-500">
              인물을 선택해 주십시오.
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
