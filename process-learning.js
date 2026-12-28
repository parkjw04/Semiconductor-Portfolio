const processTopics = [
  {
    title: "웨이퍼 제조",
    en: "Wafer Manufacturing",
    image: "wafer.jpg",
    purpose: "반도체 회로를 만들기 위한 실리콘 기판을 준비합니다.",
    explanation: "고순도 실리콘으로 단결정 잉곳을 만들고 얇게 절단한 뒤 표면을 연마합니다. 표면이 고르고 깨끗해야 이후 공정을 안정적으로 진행할 수 있습니다.",
    steps: ["실리콘 정제", "잉곳 성장", "절단", "연마"],
    variables: "결정 결함, 웨이퍼 두께, 표면 거칠기",
    defects: "스크래치나 입자가 있으면 후속 패턴 형성에 영향을 줄 수 있습니다.",
    equipment: ["단결정 성장 장비", "웨이퍼 절단기", "연마 장비"],
keyTech: "초고순도 실리콘 제조, 단결정 성장 제어, 웨이퍼 표면 평탄화",
  },
  {
    title: "산화 공정",
    en: "Oxidation",
    image: "oxidation.jpg",
    purpose: "실리콘 표면에 산화막을 형성합니다.",
    explanation: "실리콘을 산소 또는 수증기와 반응시켜 SiO₂를 형성합니다. 산화막은 절연이나 표면 보호 등에 사용됩니다.",
    steps: ["웨이퍼 준비", "산화 분위기", "열처리", "산화막 확인"],
    variables: "온도, 시간, 산화 분위기, 막 두께",
    defects: "막 두께 불균일은 전기적 특성의 편차를 일으킬 수 있습니다.",
    equipment: ["산화로(Furnace)", "급속 열처리 장비(RTP)"],
keyTech: "산화 온도 및 시간 제어, 산화막 두께 균일도 관리",
equipmentDetails: [
  {
    name: "열산화로 (Thermal Oxidation Furnace)",
    image: "furnace.jpg",
    principle: "웨이퍼를 석영 튜브 내부에 배치하고 고온으로 가열합니다. 산소(O₂) 또는 수증기(H₂O)를 공급하면 실리콘 표면에서 화학 반응이 일어나 SiO₂ 산화막이 형성됩니다.",
    control: "공정 온도, 산화 시간, 산소 및 수증기 공급량, 온도 균일도"
  }
],
  },
  {
    title: "포토 공정",
    en: "Photolithography",
    image: "photolithography.jpg",
    purpose: "빛을 이용해 웨이퍼 위 감광막에 회로 패턴을 만듭니다.",
    explanation: "감광액(PR)을 바르고 마스크를 통해 노광한 뒤 현상합니다. 양성 PR은 빛을 받은 부분이 현상 과정에서 제거됩니다.",
    steps: ["PR 도포", "정렬·노광", "현상", "패턴 확인"],
    variables: "노광량, 초점, PR 두께, 정렬 오차",
    defects: "패턴 끊김, 브리징, 정렬 불량 등이 발생할 수 있습니다.",
    equipment: ["코터(Coater)", "디벨로퍼(Developer)", "노광 장비(Stepper·Scanner)"],
keyTech: "미세 패턴 형성, 노광량 제어, 오버레이(Overlay) 정밀도 관리",
  },
  {
    title: "식각 공정",
    en: "Etching",
    image: "etching.jpg",
    purpose: "필요하지 않은 물질을 선택적으로 제거합니다.",
    explanation: "포토 공정으로 만든 패턴을 이용해 노출된 막을 제거합니다. 습식 식각과 건식 식각은 제거 방식과 형상 제어 특성이 다릅니다.",
    steps: ["마스크 준비", "노출막 식각", "잔여물 제거", "형상 검사"],
    variables: "식각 속도, 선택비, 균일도, 측벽 형상",
    defects: "과식각이나 미식각으로 목표 치수와 깊이가 달라질 수 있습니다.",
    equipment: ["건식 식각 장비(Plasma Etcher)", "습식 식각 장비"],
keyTech: "식각 선택비, 식각 균일도, 측벽 형상 및 식각 깊이 제어",
  },
  {
    title: "증착 및 이온 주입",
    en: "Deposition & Ion Implantation",
    image: "deposition.jpg",
    purpose: "필요한 박막을 만들고 반도체의 전기적 특성을 조절합니다.",
    explanation: "증착은 표면에 물질을 쌓는 과정이며, 이온 주입은 도펀트를 주입해 농도 분포를 조절하는 별개의 공정입니다.",
    steps: ["표면 준비", "박막 형성", "필요 시 이온 주입", "특성 확인"],
    variables: "막 두께, 증착 온도, 주입 에너지와 선량",
    defects: "막 두께 편차나 주입 불균일이 소자 특성에 영향을 줄 수 있습니다.",
    equipment: ["CVD·PVD·ALD 장비", "이온 주입 장비(Ion Implanter)"],
keyTech: "박막 두께 및 조성 제어, 증착 균일도, 이온 주입 에너지와 선량 제어",
  },
  {
    title: "금속 배선",
    en: "Metallization",
    image: "metallization.jpg",
    purpose: "소자 사이에 전기적 연결을 형성합니다.",
    explanation: "금속 배선과 층간 연결을 통해 소자들이 회로로 동작하도록 합니다. 구리 배선에서는 절연막에 홈을 만든 뒤 금속을 채우고 평탄화하는 방식이 사용됩니다.",
    steps: ["배선 구조 형성", "금속 채움", "평탄화", "연결 검사"],
    variables: "배선 저항, 금속 두께, 접합 상태",
    defects: "빈 공간이나 단선이 생기면 배선 저항이 증가하거나 연결이 끊길 수 있습니다.",
    equipment: ["PVD 장비", "전해 도금 장비", "CMP 장비"],
keyTech: "금속 박막 형성, 배선 저항 관리, 금속 충진 및 평탄화",
  },
  {
    title: "EDS 검사",
    en: "Electrical Die Sorting",
    image: "eds.jpg",
    purpose: "웨이퍼 상태에서 각 다이의 전기적 특성을 검사합니다.",
    explanation: "프로브를 이용해 다이의 전기적 동작을 검사하고 결과를 웨이퍼 맵으로 정리합니다. 이 데이터는 수율 분석에도 활용됩니다.",
    steps: ["웨이퍼 정렬", "프로빙", "전기 검사", "결과 분류"],
    variables: "접촉 상태, 검사 조건, 합격 기준",
    defects: "프로브 접촉 불량과 실제 소자 불량을 구분해야 합니다.",
    equipment: ["웨이퍼 프로버(Wafer Prober)", "반도체 테스트 장비(Tester)"],
keyTech: "전기적 특성 측정, 불량 다이 분류, 웨이퍼 맵 및 수율 분석",
  },
  {
    title: "패키징",
    en: "Packaging",
    image: "packaging.jpg",
    purpose: "다이를 보호하고 외부 회로와 연결합니다.",
    explanation: "다이를 분리하고 기판에 연결해 전기적·기계적 보호를 제공합니다. 와이어 본딩, 플립칩, 2.5D·3D 패키징 등 다양한 방식이 있습니다.",
    steps: ["다이 분리", "다이 부착", "전기 연결", "보호·검사"],
    variables: "접합 온도, 정렬, 열팽창, 연결 신뢰성",
    defects: "접합 불량, 휨, 박리 등이 발생할 수 있습니다.",
    equipment: ["다이 본더(Die Bonder)", "와이어 본더(Wire Bonder)", "몰딩 장비"],
keyTech: "다이 접합, 와이어 본딩, 플립칩 연결, 열·기계적 신뢰성 관리",
  }
];
const topicJobs = {
  "Wafer Manufacturing": [
    "공정기술: 웨이퍼 품질 및 제조 조건 관리",
    "장비기술: 잉곳 성장 및 연마 장비 관리",
    "품질관리: 웨이퍼 결함 및 표면 품질 검사"
  ],

  "Oxidation": [
    "공정기술: 산화막 두께 및 공정 조건 최적화",
    "장비기술: 산화로 및 열처리 장비 관리",
    "품질관리: 산화막 균일도 및 결함 분석"
  ],

  "Photolithography": [
    "공정기술: 노광 조건 및 패턴 정밀도 관리",
    "장비기술: 노광 장비 및 트랙 장비 유지보수",
    "품질관리: 패턴 결함 및 정렬 오차 분석"
  ],

  "Etching": [
    "공정기술: 식각 속도 및 선택비 최적화",
    "장비기술: 플라즈마 식각 장비 관리",
    "품질관리: 식각 형상 및 공정 불량 분석"
  ],

  "Deposition & Ion Implantation": [
    "공정기술: 박막 특성 및 도핑 조건 최적화",
    "장비기술: 증착 및 이온 주입 장비 관리",
    "품질관리: 막 두께 및 전기적 특성 분석"
  ],

  "Metallization": [
    "공정기술: 금속 배선 형성 및 저항 관리",
    "장비기술: 증착·도금·CMP 장비 관리",
    "품질관리: 배선 결함 및 연결 신뢰성 검사"
  ],

  "Electrical Die Sorting": [
    "테스트기술: 다이별 전기적 특성 검사",
    "품질관리: 불량 원인 및 수율 분석",
    "제품기술: 검사 데이터 기반 제품 특성 분석"
  ],

  "Packaging": [
    "패키지 공정기술: 다이 접합 및 패키징 조건 최적화",
    "장비기술: 본딩 및 몰딩 장비 관리",
    "품질관리: 접합 불량 및 패키지 신뢰성 평가"
  ]
};
const topicTerms = {
  "Wafer Manufacturing": [
    ["잉곳(Ingot)", "단결정 실리콘을 원통 형태로 성장시킨 소재"],
    ["슬라이싱(Slicing)", "잉곳을 얇은 웨이퍼로 절단하는 과정"],
    ["CMP", "화학적·기계적 연마를 통해 표면을 평탄화하는 기술"]
  ],

  "Oxidation": [
    ["산화막(SiO₂)", "실리콘 표면에 형성되는 절연막"],
    ["건식 산화", "산소를 이용해 산화막을 형성하는 방식"],
    ["습식 산화", "수증기를 이용해 산화막을 형성하는 방식"]
  ],

  "Photolithography": [
    ["PR(Photoresist)", "빛에 반응하는 감광 물질"],
    ["노광(Exposure)", "빛을 이용해 PR에 패턴을 전달하는 과정"],
    ["오버레이(Overlay)", "여러 층의 회로 패턴을 정확히 정렬하는 기술"]
  ],

  "Etching": [
    ["건식 식각", "플라즈마 등의 반응을 이용해 물질을 제거하는 방식"],
    ["습식 식각", "화학 용액을 이용해 물질을 제거하는 방식"],
    ["선택비(Selectivity)", "식각 대상 물질과 다른 물질 사이의 식각 속도 비율"]
  ],

  "Deposition & Ion Implantation": [
    ["CVD", "기체 화학 반응으로 박막을 형성하는 기술"],
    ["ALD", "표면 반응을 순차적으로 진행해 원자층 단위로 박막을 형성하는 기술"],
    ["도핑(Doping)", "반도체에 불순물을 넣어 전기적 특성을 조절하는 과정"]
  ],

  "Metallization": [
    ["PVD", "물리적인 방법으로 금속 박막을 형성하는 기술"],
    ["CMP", "화학적·기계적 방법으로 표면을 평탄화하는 기술"],
    ["다마신(Damascene)", "절연막에 홈을 만든 뒤 금속을 채워 배선을 형성하는 방식"]
  ],

  "Electrical Die Sorting": [
    ["프로빙(Probing)", "프로브를 이용해 웨이퍼의 다이에 전기적으로 접촉하는 과정"],
    ["웨이퍼 맵(Wafer Map)", "다이별 검사 결과를 웨이퍼 위치에 표시한 지도"],
    ["수율(Yield)", "전체 생산량 중 기준을 만족하는 제품의 비율"]
  ],

  "Packaging": [
    ["와이어 본딩", "가는 금속선을 이용해 다이와 기판을 연결하는 기술"],
    ["플립칩(Flip Chip)", "다이를 뒤집어 범프를 통해 기판과 연결하는 방식"],
    ["TSV", "실리콘 내부를 관통하는 전극으로 칩 사이를 연결하는 기술"]
  ]
};
const equipmentImages = {
  "Wafer Manufacturing": {
    src: "images/wafer.jpg",
    alt: "웨이퍼 제조 관련 사진"
  },
  "Deposition & Ion Implantation": {
    src: "images/deposition.jpg",
    alt: "박막 증착 관련 사진"
  },
  "Metallization": {
    src: "images/metallization.jpg",
    alt: "금속 배선 관련 사진"
  },
  "Electrical Die Sorting": {
    src: "images/eds.jpg",
    alt: "웨이퍼 전기 검사 관련 사진"
  },
  "Packaging": {
    src: "images/packaging.jpg",
    alt: "반도체 패키징 관련 사진"
  },
  "Oxidation": {
    src: "images/furnace.jpg",
    alt: "반도체 산화 공정용 산화로"
  },
  "Photolithography": {
    src: "images/stepper.jpg",
    alt: "반도체 포토 공정용 노광 장비"
  },
  "Etching": {
    src: "images/etcher.jpg",
    alt: "반도체 플라즈마 식각 장비"
  }
};
const equipmentDiagrams = {
  "Wafer Manufacturing": `
    <div class="equipment-cutaway">
      <h5>CZ 단결정 성장 장비 구조</h5>
      <svg viewBox="0 0 700 440" role="img" aria-label="초크랄스키 단결정 성장 장비의 단면 구조도">
        <defs>
          <linearGradient id="cz-furnace" x1="0" x2="1">
            <stop offset="0%" stop-color="#e2e8f0"/>
            <stop offset="50%" stop-color="#f8fafc"/>
            <stop offset="100%" stop-color="#cbd5e1"/>
          </linearGradient>
          <linearGradient id="cz-melt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fbbf24"/>
            <stop offset="100%" stop-color="#d97706"/>
          </linearGradient>
        </defs>

        <rect x="220" y="35" width="260" height="350" rx="18"
          fill="url(#cz-furnace)" stroke="#64748b" stroke-width="3"/>

        <rect x="315" y="5" width="70" height="40" rx="5"
          fill="#94a3b8" stroke="#475569" stroke-width="2"/>
        <text x="350" y="27" text-anchor="middle" font-size="12" fill="#ffffff">인상 장치</text>

        <rect x="344" y="45" width="12" height="90"
          fill="#64748b"/>
        <path d="M350 135 L330 170 L370 170 Z"
          fill="#93c5fd" stroke="#2563eb" stroke-width="2"/>

        <path d="M330 170 Q350 185 370 170 L370 270 L330 270 Z"
          fill="#94a3b8" stroke="#475569" stroke-width="2"/>

        <path d="M280 275 L420 275 L400 345 L300 345 Z"
          fill="url(#cz-melt)" stroke="#b45309" stroke-width="3"/>

        <path d="M300 275 Q350 265 400 275"
          fill="none" stroke="#fef3c7" stroke-width="3"/>

        <path d="M270 350 L430 350 L410 380 L290 380 Z"
          fill="#64748b" stroke="#334155" stroke-width="2"/>

        <path d="M245 200 Q225 220 245 240"
          fill="none" stroke="#ef4444" stroke-width="8"/>
        <path d="M455 200 Q475 220 455 240"
          fill="none" stroke="#ef4444" stroke-width="8"/>

        <g font-size="13" fill="#334155" stroke="#64748b" stroke-width="1.5">
          <path d="M370 20 L520 20 L520 10"/>
          <text x="530" y="14" stroke="none">인상 장치</text>

          <path d="M370 110 L520 110"/>
          <text x="530" y="114" stroke="none">인상 축</text>

          <path d="M370 190 L520 190"/>
          <text x="530" y="194" stroke="none">씨앗 결정 및 성장 잉곳</text>

          <path d="M410 305 L520 305"/>
          <text x="530" y="309" stroke="none">용융 실리콘</text>

          <path d="M430 365 L520 365"/>
          <text x="530" y="369" stroke="none">도가니</text>

          <path d="M245 220 L120 220"/>
          <text x="30" y="215" stroke="none">히터</text>
          <text x="30" y="232" stroke="none">(가열 장치)</text>
        </g>

        <text x="350" y="415" text-anchor="middle"
          font-size="13" fill="#475569">
          CZ 단결정 성장 장비 개념 단면도
        </text>
      </svg>

      <p class="equipment-diagram-caption">
        실리콘 용융액에 씨앗 결정을 접촉시킨 뒤 회전과 인상을 통해
        단결정 잉곳을 성장시키는 원리를 나타낸 개념도입니다.
        실제 장비의 형상과 부품 배치는 제조사에 따라 다를 수 있습니다.
      </p>
    </div>
  `,

  "Etching": `
    <div class="equipment-cutaway">
      <h5>플라즈마 식각 장비의 구조와 이온 이동</h5>

      <svg viewBox="0 0 700 470" role="img" aria-label="플라즈마 식각 장비의 챔버, 전극, 플라즈마 및 이온 이동 개념도">
        <defs>
          <marker id="etch-arrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
            <path d="M0 0 L6 3 L0 6" fill="#dc2626"/>
          </marker>
        </defs>

        <!-- 챔버 -->
        <rect x="145" y="65" width="410" height="300" rx="22"
          fill="#e2e8f0" stroke="#475569" stroke-width="3"/>

        <!-- 상부 전극 -->
        <rect x="245" y="85" width="210" height="28" rx="5"
          fill="#64748b" stroke="#334155" stroke-width="2"/>

        <!-- 하부 전극 -->
        <rect x="245" y="300" width="210" height="28" rx="5"
          fill="#64748b" stroke="#334155" stroke-width="2"/>

        <!-- 웨이퍼 -->
        <rect x="275" y="282" width="150" height="15"
          fill="#93c5fd" stroke="#2563eb" stroke-width="2"/>

        <!-- 플라즈마 -->
        <ellipse cx="350" cy="205" rx="120" ry="78"
          fill="#c4b5fd" opacity="0.65"
          stroke="#7c3aed" stroke-width="2"/>

        <g fill="#7c3aed">
          <circle cx="285" cy="180" r="5"/>
          <circle cx="330" cy="155" r="5"/>
          <circle cx="390" cy="185" r="5"/>
          <circle cx="420" cy="225" r="5"/>
          <circle cx="310" cy="230" r="5"/>
          <circle cx="365" cy="245" r="5"/>
        </g>

        <!-- 전자 -->
        <g fill="#2563eb">
          <circle cx="300" cy="205" r="4"/>
          <circle cx="350" cy="180" r="4"/>
          <circle cx="400" cy="210" r="4"/>
        </g>

        <!-- 이온 이동 -->
        <g stroke="#dc2626" stroke-width="3" fill="none"
          marker-end="url(#etch-arrow)">
          <path d="M300 245 L300 275"/>
          <path d="M350 250 L350 275"/>
          <path d="M400 245 L400 275"/>
        </g>

        <!-- 반응 가스 -->
        <path d="M30 150 H145"
          stroke="#0284c7" stroke-width="4" stroke-dasharray="7 5"/>
        <path d="M555 150 H660"
          stroke="#0284c7" stroke-width="4" stroke-dasharray="7 5"/>

        <!-- 배기 -->
        <path d="M555 330 H620 V390"
          stroke="#64748b" stroke-width="4" fill="none"/>

        <!-- 라벨 -->
        <g font-size="13" fill="#334155" stroke="#64748b" stroke-width="1.2">
          <path d="M350 85 V35"/>
          <text x="350" y="25" text-anchor="middle" stroke="none">상부 전극</text>

          <path d="M460 205 H580"/>
          <text x="590" y="210" stroke="none">플라즈마</text>

          <path d="M425 290 L520 270"/>
          <text x="525" y="270" stroke="none">웨이퍼</text>

          <path d="M245 315 L150 400"/>
          <text x="35" y="410" stroke="none">하부 전극 / 척</text>

          <path d="M30 150 L30 115"/>
          <text x="30" y="105" text-anchor="middle" stroke="none">가스 공급</text>

          <path d="M660 150 L660 115"/>
          <text x="660" y="105" text-anchor="middle" stroke="none">가스 유입·분배</text>

          <path d="M620 390 H670"/>
          <text x="675" y="395" stroke="none">배기</text>
        </g>

        <text x="350" y="450" text-anchor="middle"
          font-size="12" fill="#64748b">
          플라즈마 식각 장비의 구조 및 이온 이동 개념도
        </text>
      </svg>

      <p class="equipment-diagram-caption">
        RF 전력으로 형성된 플라즈마에서 생성된 양이온이 웨이퍼 방향으로
        이동하고, 이온 충돌과 활성 라디칼의 화학 반응으로 표면 물질이
        제거되는 원리를 나타냅니다. 실제 전극 배치와 플라즈마 분포는
        식각 장비의 구조에 따라 달라집니다.
      </p>
    </div>
  `,
  "Deposition & Ion Implantation": `
    <div class="equipment-cutaway">
      <h5>CVD / ALD 증착 장비 구조와 박막 형성 원리</h5>

      <svg viewBox="0 0 700 440" role="img" aria-label="CVD 및 ALD 증착 장비의 전구체 공급과 박막 형성 개념도">
        <defs>
          <marker id="dep-arrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
            <path d="M0 0 L6 3 L0 6" fill="#0284c7"/>
          </marker>
        </defs>

        <!-- 챔버 -->
        <rect x="150" y="75" width="400" height="270" rx="20"
          fill="#e2e8f0" stroke="#475569" stroke-width="3"/>

        <!-- 가스 공급 -->
        <rect x="265" y="30" width="170" height="35" rx="7"
          fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="350" y="52" text-anchor="middle" font-size="13" fill="#1e40af">전구체 공급부</text>

        <path d="M350 65 V120"
          stroke="#0284c7" stroke-width="4"
          marker-end="url(#dep-arrow)"/>

        <!-- 웨이퍼 -->
        <rect x="245" y="275" width="210" height="15" rx="3"
          fill="#94a3b8" stroke="#475569" stroke-width="2"/>

        <!-- 박막 -->
        <rect x="245" y="267" width="210" height="8"
          fill="#fbbf24" stroke="#d97706" stroke-width="1"/>

        <!-- 표면 반응 입자 -->
        <g fill="#0284c7">
          <circle cx="280" cy="155" r="7"/>
          <circle cx="330" cy="175" r="7"/>
          <circle cx="390" cy="145" r="7"/>
          <circle cx="420" cy="190" r="7"/>
          <circle cx="300" cy="220" r="7"/>
        </g>

        <!-- 표면 흡착 -->
        <g stroke="#d97706" stroke-width="2">
          <path d="M280 245 V260"/>
          <path d="M330 245 V260"/>
          <path d="M380 245 V260"/>
          <path d="M420 245 V260"/>
        </g>

        <!-- 배기 -->
        <path d="M550 315 H620 V370"
          stroke="#64748b" stroke-width="4" fill="none"/>

        <!-- 히터 -->
        <rect x="235" y="300" width="230" height="22" rx="5"
          fill="#ef4444" opacity="0.8"/>

        <!-- 설명 -->
        <g font-size="13" fill="#334155" stroke="#64748b" stroke-width="1.2">
          <path d="M150 160 H65"/>
          <text x="20" y="150" stroke="none">반응 챔버</text>

          <path d="M455 270 L550 230"/>
          <text x="555" y="225" stroke="none">박막</text>

          <path d="M455 285 L550 290"/>
          <text x="555" y="295" stroke="none">웨이퍼</text>

          <path d="M465 310 L520 350"/>
          <text x="525" y="355" stroke="none">히터</text>

          <path d="M620 370 H670"/>
          <text x="675" y="375" stroke="none">배기</text>
        </g>

        <text x="350" y="405" text-anchor="middle"
          font-size="12" fill="#64748b">
          증착 장비의 박막 형성 원리 개념도
        </text>
      </svg>

      <p class="equipment-diagram-caption">
        전구체가 챔버에 공급되고 웨이퍼 표면에 도달하여 흡착 또는
        화학 반응을 거쳐 박막을 형성하는 과정을 나타냅니다.
        CVD는 기상 화학 반응이 중요하며, ALD는 표면의 자기 제한적
        반응을 반복하여 박막 두께를 제어합니다.
      </p>
    </div>
  `,
  "Metallization": `
    <div class="equipment-cutaway">
      <h5>금속 배선 공정의 주요 장비와 웨이퍼 변화</h5>

      <svg viewBox="0 0 700 430" role="img"
        aria-label="PVD, 구리 전해도금, CMP 공정의 웨이퍼 단면 변화">

        <defs>
          <marker id="metal-arrow" markerWidth="9" markerHeight="9"
            refX="6" refY="3" orient="auto">
            <path d="M0 0 L6 3 L0 6" fill="#2563eb"/>
          </marker>
        </defs>

        <text x="350" y="30" text-anchor="middle"
          font-size="18" font-weight="bold" fill="#1e293b">
          Metallization Process
        </text>

        <!-- 1. PVD -->
        <rect x="25" y="65" width="195" height="270"
          rx="12" fill="#f1f5f9" stroke="#94a3b8"/>
        <text x="122" y="95" text-anchor="middle"
          font-size="15" font-weight="bold" fill="#334155">1. PVD</text>
        <text x="122" y="118" text-anchor="middle"
          font-size="11" fill="#64748b">금속 박막 형성</text>

        <rect x="55" y="205" width="135" height="55"
          fill="#cbd5e1" stroke="#64748b"/>
        <rect x="55" y="190" width="135" height="15"
          fill="#f59e0b" stroke="#b45309"/>
        <rect x="85" y="165" width="18" height="25"
          fill="#94a3b8"/>
        <rect x="145" y="165" width="18" height="25"
          fill="#94a3b8"/>
        <path d="M95 155 L95 135 M124 155 L124 135 M153 155 L153 135"
          stroke="#d97706" stroke-width="3"
          marker-end="url(#metal-arrow)"/>
        <text x="122" y="285" text-anchor="middle"
          font-size="11" fill="#475569">기판 위 금속막</text>

        <!-- 화살표 1 -->
        <path d="M225 200 H245" stroke="#2563eb"
          stroke-width="3" marker-end="url(#metal-arrow)"/>

        <!-- 2. Electroplating -->
        <rect x="250" y="65" width="195" height="270"
          rx="12" fill="#f1f5f9" stroke="#94a3b8"/>
        <text x="347" y="95" text-anchor="middle"
          font-size="15" font-weight="bold" fill="#334155">2. Electroplating</text>
        <text x="347" y="118" text-anchor="middle"
          font-size="11" fill="#64748b">구리 충전</text>

        <rect x="280" y="205" width="135" height="55"
          fill="#cbd5e1" stroke="#64748b"/>
        <rect x="280" y="190" width="135" height="15"
          fill="#f59e0b" stroke="#b45309"/>
        <rect x="305" y="155" width="28" height="50"
          fill="#b45309"/>
        <rect x="362" y="155" width="28" height="50"
          fill="#b45309"/>
        <rect x="305" y="145" width="28" height="10"
          fill="#d97706"/>
        <rect x="362" y="145" width="28" height="10"
          fill="#d97706"/>
        <text x="347" y="285" text-anchor="middle"
          font-size="11" fill="#475569">구리 충전 구조</text>

        <!-- 화살표 2 -->
        <path d="M450 200 H470" stroke="#2563eb"
          stroke-width="3" marker-end="url(#metal-arrow)"/>

        <!-- 3. CMP -->
        <rect x="475" y="65" width="200" height="270"
          rx="12" fill="#f1f5f9" stroke="#94a3b8"/>
        <text x="575" y="95" text-anchor="middle"
          font-size="15" font-weight="bold" fill="#334155">3. CMP</text>
        <text x="575" y="118" text-anchor="middle"
          font-size="11" fill="#64748b">표면 평탄화</text>

        <rect x="510" y="205" width="130" height="55"
          fill="#cbd5e1" stroke="#64748b"/>
        <rect x="535" y="165" width="25" height="40"
          fill="#b45309"/>
        <rect x="590" y="165" width="25" height="40"
          fill="#b45309"/>
        <rect x="510" y="190" width="130" height="15"
          fill="#f59e0b" stroke="#b45309"/>
        <rect x="510" y="145" width="130" height="12"
          rx="4" fill="#64748b"/>
        <path d="M575 160 V180" stroke="#2563eb"
          stroke-width="2" marker-end="url(#metal-arrow)"/>
        <text x="575" y="285" text-anchor="middle"
          font-size="11" fill="#475569">평탄화된 배선</text>

        <text x="350" y="375" text-anchor="middle"
          font-size="13" fill="#334155">
          금속막 증착 → 도금으로 충전 → CMP로 평탄화
        </text>
        <text x="350" y="400" text-anchor="middle"
          font-size="11" fill="#64748b">
          공정별 웨이퍼 단면의 변화를 단순화한 개념도
        </text>
      </svg>

      <p class="equipment-diagram-caption">
        PVD는 금속 씨앗층 또는 박막을 형성하고, 전해도금은
        전기화학 반응으로 구리를 채웁니다. CMP는 화학적 반응과
        기계적 연마를 이용해 표면을 평탄화합니다.
        실제 배선 공정의 순서와 구조는 배선 방식에 따라 달라집니다.
      </p>
    </div>
`,
  "Electrical Die Sorting": `
    <div class="equipment-cutaway">
      <h5>웨이퍼 프로버와 전기 검사 흐름</h5>
      <svg viewBox="0 0 700 410" role="img" aria-label="프로브 카드가 웨이퍼 다이에 접촉하고 ATE가 검사 결과를 웨이퍼 맵에 기록하는 개념도">
        <rect x="35" y="45" width="365" height="280" rx="14" fill="#f1f5f9" stroke="#64748b"/>
        <rect x="105" y="95" width="220" height="30" rx="5" fill="#a7f3d0" stroke="#047857"/>
        <text x="215" y="83" text-anchor="middle" font-size="16" fill="#334155">프로브 카드</text>
        <g stroke="#b45309" stroke-width="4">
          <path d="M145 125 L160 185 M185 125 L195 185 M245 125 L235 185 M285 125 L270 185"/>
        </g>
        <rect x="95" y="185" width="240" height="18" fill="#93c5fd" stroke="#2563eb"/>
        <rect x="85" y="203" width="260" height="40" rx="5" fill="#94a3b8"/>
        <text x="215" y="173" text-anchor="middle" font-size="14" fill="#334155">웨이퍼</text>
        <text x="215" y="228" text-anchor="middle" font-size="14" fill="#0f172a">이동식 척</text>
        <path d="M145 270 H285 M145 270 L155 264 M145 270 L155 276 M285 270 L275 264 M285 270 L275 276" stroke="#475569" stroke-width="2" fill="none"/>
        <text x="215" y="300" text-anchor="middle" font-size="13" fill="#334155">스테이지 위치 이동</text>
        <path d="M325 110 H450" stroke="#2563eb" stroke-width="3"/>
        <rect x="450" y="65" width="205" height="80" rx="10" fill="#dbeafe" stroke="#2563eb"/>
        <text x="552" y="95" text-anchor="middle" font-size="17" fill="#1e3a8a">ATE 검사기</text>
        <text x="552" y="120" text-anchor="middle" font-size="13" fill="#1e3a8a">신호 인가 · 응답 측정</text>
        <path d="M552 145 V185" stroke="#2563eb" stroke-width="3"/>
        <path d="M545 177 L552 187 L559 177" fill="none" stroke="#2563eb" stroke-width="3"/>
        <circle cx="552" cy="253" r="60" fill="#e2e8f0" stroke="#64748b"/>
        <g fill="#86efac" stroke="#64748b">
          <rect x="520" y="221" width="20" height="20"/>
          <rect x="542" y="221" width="20" height="20"/>
          <rect x="564" y="221" width="20" height="20"/>
          <rect x="520" y="243" width="20" height="20"/>
          <rect x="564" y="243" width="20" height="20"/>
          <rect x="542" y="265" width="20" height="20"/>
        </g>
        <rect x="542" y="243" width="20" height="20" fill="#fca5a5" stroke="#64748b"/>
        <text x="552" y="338" text-anchor="middle" font-size="15" fill="#334155">웨이퍼 맵</text>
        <text x="350" y="380" text-anchor="middle" font-size="14" fill="#475569">접촉 → 전기 측정 → 다이별 판정 기록</text>
      </svg>
      <p class="equipment-diagram-caption">
        프로브 카드의 바늘이 다이의 패드에 접촉하면 ATE가 전기적 응답을 측정합니다.
        웨이퍼 맵의 색은 합격·불합격 판정의 예시이며 실제 측정 데이터는 아닙니다.
      </p>
    </div>
  `,
  "Packaging": `
    <div class="equipment-cutaway">
      <h5>플립칩 본딩과 언더필 구조</h5>
      <svg viewBox="0 0 700 410" role="img"
        aria-label="플립칩 본딩 헤드와 가열 스테이지, 접합 후 범프 사이를 채운 언더필의 단면 개념도">
        <rect x="15" y="35" width="320" height="315" rx="12" fill="#f1f5f9" stroke="#94a3b8"/>
        <rect x="365" y="35" width="320" height="315" rx="12" fill="#f1f5f9" stroke="#94a3b8"/>
        <g font-size="16" text-anchor="middle" fill="#334155">
          <text x="175" y="65">1. 정렬 및 본딩</text>
          <text x="525" y="65">2. 접합 후 언더필</text>
        </g>
        <rect x="115" y="85" width="120" height="45" rx="5" fill="#64748b"/>
        <text x="175" y="112" text-anchor="middle" font-size="14" fill="white">본딩 헤드</text>
        <rect x="90" y="130" width="170" height="30" fill="#93c5fd" stroke="#2563eb"/>
        <text x="175" y="150" text-anchor="middle" font-size="14" fill="#1e3a8a">다이</text>
        <g fill="#d97706">
          <circle cx="105" cy="173" r="8"/><circle cx="140" cy="173" r="8"/>
          <circle cx="175" cy="173" r="8"/><circle cx="210" cy="173" r="8"/>
          <circle cx="245" cy="173" r="8"/>
        </g>
        <path d="M175 190 V214 M167 206 L175 214 L183 206" fill="none" stroke="#dc2626" stroke-width="3"/>
        <rect x="65" y="225" width="220" height="30" fill="#86b6a0" stroke="#477765"/>
        <text x="175" y="245" text-anchor="middle" font-size="14" fill="#173e30">패키지 기판</text>
        <rect x="50" y="260" width="250" height="38" rx="4" fill="#94a3b8"/>
        <text x="175" y="284" text-anchor="middle" font-size="14" fill="#0f172a">가열 스테이지</text>
        <text x="175" y="325" text-anchor="middle" font-size="13" fill="#475569">위치 정렬 · 열과 압력</text>
        <rect x="435" y="135" width="180" height="35" fill="#93c5fd" stroke="#2563eb"/>
        <text x="525" y="157" text-anchor="middle" font-size="14" fill="#1e3a8a">다이</text>
        <rect x="435" y="170" width="180" height="45" fill="#c4b5fd" stroke="#8b5cf6"/>
        <g fill="#d97706">
          <rect x="445" y="170" width="15" height="45" rx="6"/>
          <rect x="485" y="170" width="15" height="45" rx="6"/>
          <rect x="525" y="170" width="15" height="45" rx="6"/>
          <rect x="565" y="170" width="15" height="45" rx="6"/>
          <rect x="595" y="170" width="15" height="45" rx="6"/>
        </g>
        <rect x="410" y="215" width="230" height="35" fill="#86b6a0" stroke="#477765"/>
        <text x="525" y="237" text-anchor="middle" font-size="14" fill="#173e30">패키지 기판</text>
        <path d="M472 192 L410 280 H390" fill="none" stroke="#7c3aed" stroke-width="2"/>
        <text x="395" y="298" font-size="13" fill="#6d28d9">언더필</text>
        <path d="M572 192 L615 280 H645" fill="none" stroke="#b45309" stroke-width="2"/>
        <text x="645" y="298" text-anchor="end" font-size="13" fill="#92400e">범프</text>
        <text x="525" y="325" text-anchor="middle" font-size="13" fill="#475569">접합부 보호 및 응력 분산</text>
        <text x="350" y="385" text-anchor="middle" font-size="13" fill="#64748b">열압착 본딩과 접합 후 언더필의 개념 단면도</text>
      </svg>
      <p class="equipment-diagram-caption">
        본딩 헤드는 다이의 범프와 기판 패드를 정렬하고 열과 압력을 가합니다.
        접합 후 언더필은 범프 사이 공간을 채워 열팽창 차이로 인한 응력을 분산합니다.
        실제 장비 배치와 언더필 적용 순서는 공정 방식에 따라 달라집니다.
      </p>
    </div>
  `,
};
const equipmentDetails = {
  "Wafer Manufacturing": {
    title: "초크랄스키(CZ) 단결정 성장 장비",
    operation: "고순도 실리콘을 석영 도가니에서 녹인 뒤 씨앗 결정을 용융액에 접촉시킵니다. 씨앗 결정을 회전시키면서 천천히 끌어올리면 용융 실리콘이 씨앗 결정의 결정 구조를 따라 응고되어 단결정 잉곳이 성장합니다.",
    components: [
      ["도가니(Crucible)", "고순도 실리콘 원료를 담아 용융시키는 용기입니다."],
      ["히터(Heater)", "실리콘의 용융 상태를 유지하도록 온도를 제어합니다."],
      ["씨앗 결정(Seed Crystal)", "성장할 단결정의 결정 방향을 결정하는 기준입니다."],
      ["인상 장치(Pulling Shaft)", "씨앗 결정을 일정한 속도로 끌어올려 잉곳을 성장시킵니다."],
      ["회전 장치(Rotation System)", "도가니와 씨앗 결정을 회전시켜 용융액과 결정의 온도 및 성장 환경을 조절합니다."]
    ],
    flow: "실리콘 용융 → 씨앗 결정 접촉 → 결정 성장 → 잉곳 인상"
  },
  "Oxidation": `
    <div class="equipment-cutaway">
      <h5>열산화로 구조 및 산화 가스 흐름</h5>

      <svg viewBox="0 0 700 430" role="img" aria-label="열산화로 내부 구조와 산화 가스 흐름 개념도">
        <defs>
          <linearGradient id="ox-tube" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stop-color="#e0f2fe"/>
            <stop offset="100%" stop-color="#bae6fd"/>
          </linearGradient>
          <marker id="ox-arrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
            <path d="M0 0 L6 3 L0 6" fill="#0284c7"/>
          </marker>
        </defs>

        <!-- 반응관 -->
        <rect x="150" y="100" width="390" height="210" rx="35"
          fill="url(#ox-tube)" stroke="#64748b" stroke-width="3"/>

        <!-- 히터 -->
        <path d="M175 85 L175 325 M205 85 L205 325"
          stroke="#ef4444" stroke-width="9" stroke-linecap="round"/>
        <path d="M485 85 L485 325 M515 85 L515 325"
          stroke="#ef4444" stroke-width="9" stroke-linecap="round"/>

        <!-- 웨이퍼 보트 -->
        <path d="M235 260 L455 260 L440 280 L250 280 Z"
          fill="#64748b" stroke="#334155" stroke-width="2"/>

        <!-- 웨이퍼 -->
        <g stroke="#334155" stroke-width="2" fill="#f8fafc">
          <rect x="255" y="205" width="10" height="50" rx="2"/>
          <rect x="285" y="205" width="10" height="50" rx="2"/>
          <rect x="315" y="205" width="10" height="50" rx="2"/>
          <rect x="345" y="205" width="10" height="50" rx="2"/>
          <rect x="375" y="205" width="10" height="50" rx="2"/>
          <rect x="405" y="205" width="10" height="50" rx="2"/>
        </g>

        <!-- 가스 흐름 -->
        <path d="M30 170 L190 170 L250 170 L320 170 L420 170 L590 170"
          fill="none" stroke="#0284c7" stroke-width="4"
          stroke-dasharray="8 5" marker-end="url(#ox-arrow)"/>

        <!-- 가스 공급 및 배기 -->
        <path d="M30 170 L30 130" fill="none" stroke="#0284c7" stroke-width="3"/>
        <path d="M590 170 L590 130" fill="none" stroke="#0284c7" stroke-width="3"/>

        <!-- 산화막 표시 -->
        <g fill="#fbbf24">
          <rect x="254" y="201" width="12" height="4"/>
          <rect x="284" y="201" width="12" height="4"/>
          <rect x="314" y="201" width="12" height="4"/>
          <rect x="344" y="201" width="12" height="4"/>
          <rect x="374" y="201" width="12" height="4"/>
          <rect x="404" y="201" width="12" height="4"/>
        </g>

        <!-- 설명 라벨 -->
        <g font-size="13" fill="#334155" stroke="#64748b" stroke-width="1.3">
          <path d="M175 85 L100 55"/>
          <text x="25" y="48" stroke="none">히터</text>

          <path d="M350 100 L350 55"/>
          <text x="350" y="43" text-anchor="middle" stroke="none">반응관</text>

          <path d="M30 130 L30 90 L90 90"/>
          <text x="95" y="94" stroke="none">산화 가스 공급</text>

          <path d="M590 130 L590 90 L640 90"/>
          <text x="645" y="94" stroke="none">배기부</text>

          <path d="M350 230 L350 350"/>
          <text x="350" y="370" text-anchor="middle" stroke="none">웨이퍼 보트 및 웨이퍼</text>

          <path d="M420 203 L510 355"/>
          <text x="515" y="375" stroke="none">표면 산화막</text>
        </g>

        <text x="350" y="410" text-anchor="middle"
          font-size="12" fill="#64748b">
          열산화로 내부 구조 및 가스 흐름 개념도
        </text>
      </svg>

      <p class="equipment-diagram-caption">
        산화 가스가 반응관 내부로 공급되고 고온의 웨이퍼 표면에서
        실리콘과 반응하여 산화막을 형성하는 원리를 나타냅니다.
        실제 장비의 구조와 가스 흐름은 장비 방식에 따라 다를 수 있습니다.
      </p>
    </div>
  `,
  "Oxidation": {
    title: "열산화로(Thermal Oxidation Furnace)",
    operation: "웨이퍼를 석영 보트에 넣고 고온의 반응관 내부로 이동시킵니다. 산소(O₂) 또는 수증기(H₂O)가 웨이퍼 표면에 도달해 실리콘과 반응하면서 SiO₂ 산화막을 형성합니다.",
    components: [
      ["반응관(Process Tube)", "웨이퍼가 놓이는 공간으로, 고온의 공정 분위기를 유지합니다."],
      ["히터(Heater)", "반응관 내부의 온도를 일정하게 유지합니다."],
      ["웨이퍼 보트(Wafer Boat)", "여러 장의 웨이퍼를 일정한 간격으로 고정합니다."],
      ["가스 공급부(Gas Inlet)", "산소 또는 수증기를 반응관 내부로 공급합니다."],
      ["배기부(Exhaust)", "반응 후 남은 가스와 부산물을 외부로 배출합니다."]
    ],
    flow: "웨이퍼 장입 → 온도 안정화 → 산화 가스 공급 → SiO₂ 성장 → 냉각 및 배출"
  },
  "Photolithography": `
    <div class="equipment-cutaway">
      <h5>스테퍼·스캐너의 노광 원리와 구조</h5>

      <svg viewBox="0 0 700 430" role="img" aria-label="스테퍼와 스캐너의 광학계 및 노광 경로 개념도">
        <defs>
          <marker id="photo-arrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto">
            <path d="M0 0 L6 3 L0 6" fill="#eab308"/>
          </marker>
        </defs>

        <!-- 광원 -->
        <rect x="45" y="45" width="110" height="65" rx="8"
          fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="100" y="72" text-anchor="middle" font-size="14" fill="#92400e">광원</text>
        <text x="100" y="91" text-anchor="middle" font-size="11" fill="#92400e">Light Source</text>

        <!-- 레티클 -->
        <rect x="210" y="45" width="90" height="65" rx="5"
          fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <path d="M230 55 V100 M250 55 V100 M270 55 V100"
          stroke="#1e40af" stroke-width="4"/>
        <text x="255" y="130" text-anchor="middle" font-size="13" fill="#334155">레티클</text>

        <!-- 투영 광학계 -->
        <path d="M355 55 Q385 75 355 95 Q385 115 415 95 Q385 75 415 55 Z"
          fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
        <text x="385" y="135" text-anchor="middle" font-size="13" fill="#334155">투영 광학계</text>

        <!-- 광 경로 -->
        <path d="M155 78 H205 M300 78 H345 M425 78 H555"
          fill="none" stroke="#eab308" stroke-width="4"
          marker-end="url(#photo-arrow)"/>

        <!-- 웨이퍼 -->
        <rect x="535" y="205" width="120" height="22" rx="4"
          fill="#94a3b8" stroke="#475569" stroke-width="2"/>
        <rect x="535" y="197" width="120" height="8"
          fill="#fbbf24" stroke="#d97706" stroke-width="1"/>
        <text x="595" y="250" text-anchor="middle" font-size="13" fill="#334155">감광액(PR)</text>
        <text x="595" y="270" text-anchor="middle" font-size="13" fill="#334155">웨이퍼</text>

        <!-- 빛 투영 -->
        <path d="M555 78 L575 190 M575 78 L615 190 M595 78 L595 190"
          stroke="#eab308" stroke-width="2" stroke-dasharray="6 4"/>

        <!-- 스테이지 -->
        <rect x="520" y="285" width="150" height="25" rx="5"
          fill="#64748b"/>
        <text x="595" y="328" text-anchor="middle" font-size="13" fill="#334155">웨이퍼 스테이지</text>

        <!-- 라벨 -->
        <g font-size="12" fill="#475569">
          <text x="100" y="25" text-anchor="middle">빛 발생</text>
          <text x="255" y="25" text-anchor="middle">회로 패턴</text>
          <text x="385" y="25" text-anchor="middle">패턴 축소 투영</text>
          <text x="595" y="175" text-anchor="middle">노광</text>
        </g>

        <text x="350" y="385" text-anchor="middle" font-size="12" fill="#64748b">
          포토 공정 노광 장비의 광학 경로 개념도
        </text>
      </svg>

      <p class="equipment-diagram-caption">
        레티클의 회로 패턴이 투영 광학계를 통과해 감광액이 도포된
        웨이퍼에 전사되는 과정을 나타낸 개념도입니다.
        실제 노광 장비의 광학계와 스테이지 구조는 장비 종류에 따라 다릅니다.
      </p>
    </div>
  `,
  "Photolithography": {
    title: "스테퍼 및 스캐너(Stepper / Scanner)",
    operation: "감광액이 도포된 웨이퍼에 회로 패턴이 형성된 마스크의 빛 이미지를 투영합니다. 노광된 감광액은 현상 과정에서 선택적으로 제거되며, 그 결과 웨이퍼 표면에 미세한 패턴이 형성됩니다.",
    components: [
      ["광원(Light Source)", "감광액을 반응시키는 노광용 빛을 발생시킵니다."],
      ["레티클(Reticle)", "웨이퍼에 전사할 회로 패턴을 담고 있는 원판입니다."],
      ["투영 광학계(Projection Optics)", "레티클의 패턴을 축소하여 웨이퍼 표면에 초점을 맞춥니다."],
      ["웨이퍼 스테이지(Wafer Stage)", "웨이퍼를 정밀하게 이동시켜 노광 위치를 맞춥니다."],
      ["정렬 시스템(Alignment System)", "기존에 형성된 패턴과 새로운 패턴의 위치를 정렬합니다."]
    ],
    flow: "광원 발생 → 레티클 통과 → 광학계 투영 → 웨이퍼 노광 → 현상"
  },
  "Etching": {
    title: "플라즈마 식각 장비(Plasma Etcher)",
    operation: "반응 가스를 챔버 내부에 공급하고 RF 전력으로 플라즈마를 생성합니다. 플라즈마에서 생성된 이온과 활성 라디칼이 웨이퍼 표면의 물질과 물리적 또는 화학적으로 반응하여 선택적으로 제거합니다.",
    components: [
      ["진공 챔버(Chamber)", "식각 반응이 일어나는 밀폐 공간으로, 공정 압력을 유지합니다."],
      ["가스 공급부(Gas Delivery)", "식각에 필요한 반응 가스를 정량적으로 공급합니다."],
      ["RF 전원(RF Power)", "전자에 에너지를 전달해 가스를 이온화하고 플라즈마를 형성합니다."],
      ["전극 및 웨이퍼 척(Electrode / Chuck)", "전기장을 형성하고 웨이퍼를 고정합니다."],
      ["진공 펌프(Vacuum Pump)", "챔버 압력을 조절하고 반응 부산물을 배출합니다."]
    ],
    flow: "웨이퍼 장입 → 진공 형성 → 반응 가스 공급 → 플라즈마 생성 → 표면 식각 → 배기"
  },
  "Deposition & Ion Implantation": {
    title: "증착 장비(CVD / ALD) 및 이온 주입 장비",
    operation: "증착 장비는 기체 전구체를 웨이퍼 표면에 공급하여 화학 반응 또는 표면 흡착을 통해 박막을 형성합니다. 이온 주입 장비는 도펀트를 이온화하고 가속해 실리콘 내부에 주입함으로써 전기적 특성을 조절합니다.",
    components: [
      ["전구체 공급부(Precursor Delivery)", "박막 형성에 필요한 반응 물질을 기체 형태로 공급합니다."],
      ["반응 챔버(Process Chamber)", "웨이퍼 표면에서 증착 반응이 일어나는 공간입니다."],
      ["온도 제어부(Temperature Control)", "표면 반응과 박막 성장 속도에 영향을 주는 온도를 조절합니다."],
      ["이온 소스(Ion Source)", "도펀트 원자를 이온화하여 이온 빔을 생성합니다."],
      ["질량 분석기(Mass Analyzer)", "자기장을 이용해 원하는 질량 대 전하비의 이온을 선택합니다."],
      ["가속부(Acceleration System)", "이온에 에너지를 부여하여 실리콘 내부로 주입되도록 합니다."]
    ],
    flow: "증착: 전구체 공급 → 표면 반응 → 박막 성장 / 이온 주입: 이온 생성 → 질량 분석 → 가속 → 웨이퍼 주입"
  },

  "Metallization": {
    title: "금속 배선 형성 장비(PVD / Electroplating / CMP)",
    operation: "PVD는 금속 원자를 웨이퍼 표면에 증착하고, 전해 도금은 전기화학 반응으로 금속을 채웁니다. 이후 CMP는 웨이퍼 표면을 화학적·기계적으로 연마하여 불필요한 금속과 단차를 제거합니다.",
    components: [
      ["스퍼터링 타깃(Target)", "PVD에서 방출되어 웨이퍼에 증착될 금속 재료입니다."],
      ["플라즈마 및 전원부(Plasma / Power)", "타깃 표면의 금속 원자를 방출시키는 에너지를 공급합니다."],
      ["도금액 공급부(Plating Bath)", "금속 이온을 포함한 용액을 공급하여 금속을 성장시킵니다."],
      ["연마 패드(Polishing Pad)", "웨이퍼 표면과 접촉하여 기계적 연마를 수행합니다."],
      ["슬러리 공급부(Slurry Delivery)", "CMP 과정에서 화학적 반응과 연마를 돕는 슬러리를 공급합니다."]
    ],
    flow: "금속 증착 또는 도금 → 금속 충진 → CMP 연마 → 표면 평탄화"
  },

  "Electrical Die Sorting": {
    title: "웨이퍼 프로버(Wafer Prober)",
    operation: "웨이퍼 위의 각 다이에 프로브 카드를 접촉시켜 전기적 신호를 인가하고 측정합니다. 측정된 전압, 전류 및 회로 응답을 기준값과 비교하여 정상 다이와 불량 다이를 구분합니다.",
    components: [
      ["프로브 카드(Probe Card)", "미세한 프로브를 통해 다이의 전극 패드와 전기적으로 접촉합니다."],
      ["웨이퍼 척(Wafer Chuck)", "웨이퍼를 고정하고 필요에 따라 온도를 제어합니다."],
      ["정렬 시스템(Alignment System)", "프로브와 웨이퍼의 패드 위치를 정밀하게 맞춥니다."],
      ["테스트 장비(ATE)", "전기 신호를 인가하고 다이의 전기적 응답을 측정합니다."],
      ["프로브 스테이지(Probe Stage)", "웨이퍼를 이동시켜 각 다이를 순차적으로 검사합니다."]
    ],
    flow: "웨이퍼 고정 → 패드 정렬 → 프로브 접촉 → 전기적 측정 → 양품 및 불량 판정"
  },

  "Packaging": {
    title: "플립칩 본더 및 열압착 본딩 장비",
    operation: "다이를 정밀하게 정렬한 뒤 범프와 기판의 접합부를 맞춥니다. 열과 압력을 가해 접합을 형성하며, 필요에 따라 언더필을 주입해 다이와 기판 사이의 공간을 채우고 접합부의 기계적 신뢰성을 높입니다.",
    components: [
      ["다이 정렬 시스템(Die Alignment)", "다이의 범프 위치와 기판의 접합 패드를 정밀하게 맞춥니다."],
      ["본딩 헤드(Bonding Head)", "다이를 고정하고 정해진 압력으로 기판에 접합합니다."],
      ["가열 스테이지(Heating Stage)", "접합에 필요한 온도를 유지합니다."],
      ["기판 고정부(Substrate Holder)", "기판을 움직이지 않도록 고정합니다."],
      ["언더필 디스펜서(Underfill Dispenser)", "다이와 기판 사이에 수지를 공급합니다."]
    ],
    flow: "다이 정렬 → 범프 접촉 → 열·압력 본딩 → 언더필 주입 → 검사"
  }
};
const topicPrinciples = {
      "Wafer Manufacturing": {
    mechanism: "실리콘을 녹인 뒤 씨앗 결정을 접촉시켜 천천히 끌어올리면 단결정 잉곳이 자랍니다. 잉곳을 얇게 절단하고 연마해 웨이퍼를 만듭니다. 결정 방향은 표면 원자의 배열을 결정하며, 도펀트는 전자나 정공의 농도를 바꿉니다.",
    model: "균일한 반도체의 비저항은 ρ = 1 / [q(nμₙ + pμₚ)]로 나타냅니다. q는 기본 전하량, n과 p는 전자와 정공의 농도, μₙ과 μₚ는 각각의 이동도입니다.",
    interpretation: "한 종류의 운반자가 지배적이고 이동도가 일정하다면 운반자 농도가 높을수록 비저항은 낮아집니다. 다만 도핑 농도가 높아지면 산란으로 이동도가 낮아질 수 있어 비저항이 농도에 단순히 반비례하지는 않습니다.",
    control: "결정 성장 중 온도와 인상 속도를 관리하고, 완성된 웨이퍼의 두께·평탄도·비저항 분포를 확인합니다. 표면의 높이 편차는 이후 노광의 초점 오차로 이어질 수 있습니다."
  },
      "Packaging": {
    mechanism: "패키징은 다이의 미세한 전극을 외부 회로에 연결하고 칩을 보호하며 열을 내보내는 공정입니다. 와이어 본딩은 가는 금속선으로 다이와 기판을 연결합니다. 플립칩은 다이를 뒤집어 범프를 통해 연결하므로 신호 경로를 짧게 만들 수 있습니다. 언더필은 다이와 기판 사이를 채워 접합부에 집중되는 응력을 줄이는 데 쓰입니다.",
    model: "단순한 정상상태 열 모델에서 온도 상승은 ΔT ≈ P × Rθ입니다. P는 발열량(W), Rθ는 기준 지점까지의 열저항(K/W)입니다. 두 재료의 자유 열팽창 차이는 Δε ≈ (α₁ − α₂) × ΔT로 근사합니다. α는 열팽창계수이며, 실제 접합부 응력은 재료의 강성과 형상에도 좌우됩니다.",
    interpretation: "같은 전력을 소비해도 열저항이 크면 칩 온도가 더 높아집니다. 실리콘과 기판의 열팽창계수가 다르면 가열과 냉각을 반복할 때 접합부에 변형이 누적될 수 있습니다. 특히 범프나 솔더 접합부의 피로 균열을 살펴봐야 합니다.",
    control: "접합 온도와 압력, 범프 정렬, 언더필의 빈 공간을 확인합니다. 열 특성은 정해진 전력과 냉각 조건에서 측정하고, 접합 신뢰성은 온도 사이클 전후의 전기 저항과 단면을 비교해 평가합니다."
  },
      "Electrical Die Sorting": {
    mechanism: "EDS는 웨이퍼를 칩 단위로 검사하는 공정입니다. 프로브 카드의 탐침이 각 다이의 패드에 접촉하면 테스터가 전압이나 전류를 인가하고 응답을 측정합니다. 검사 항목에 따라 누설 전류, 동작 속도, 기능 등이 규격을 만족하는지 판정하고 결과를 웨이퍼 맵에 기록합니다.",
    model: "다이 수율(%) = 합격 다이 수 / 검사한 유효 다이 수 × 100입니다. 예를 들어 유효 다이 500개 중 475개가 합격하면 수율은 95%입니다. 검사 항목별 측정값은 규격 상·하한과 비교하며, 불량 유형은 별도의 bin으로 분류할 수 있습니다.",
    interpretation: "웨이퍼 가장자리에 불량이 몰리면 위치에 따른 공정 편차를 의심할 수 있습니다. 특정 행이나 열에 반복되는 불량은 프로브 접촉이나 검사 조건도 확인해야 합니다. 맵의 모양만으로 원인을 확정하지 않고 측정값과 공정 이력을 함께 비교합니다.",
    control: "프로브 접촉 상태, 검사 온도, 인가 전압과 판정 기준을 관리합니다. 접촉 불량으로 오판정이 의심되면 재검 결과를 비교합니다. 전체 수율뿐 아니라 위치별·불량 유형별 비율을 보면 어떤 문제부터 조사할지 정하는 데 도움이 됩니다."
  },
      "Metallization": {
    mechanism: "금속 배선은 트랜지스터 사이에 전류가 흐를 길을 만듭니다. 구리 다마신 공정에서는 절연막에 홈과 비아를 만든 뒤 확산 방지막과 시드층을 형성하고, 구리로 채운 다음 CMP로 표면을 평탄하게 만듭니다. 비아는 서로 다른 배선층을 연결합니다.",
    model: "배선 저항은 R = ρL / (w × t)로 근사합니다. ρ는 비저항, L은 길이, w는 폭, t는 두께입니다. 배선의 기생 정전용량을 C라 하면 RC는 신호 지연의 규모를 가늠하는 값입니다. 실제 지연은 배선 구조와 구동 회로에도 좌우됩니다.",
    interpretation: "비저항과 길이가 같을 때 폭이 절반으로 줄면 저항은 두 배가 됩니다. 미세 배선에서는 표면과 결정립 경계에서 전자가 산란해 비저항 자체도 커질 수 있습니다. 인접 배선 사이의 정전용량까지 고려해야 신호 지연을 설명할 수 있습니다.",
    control: "홈과 비아가 제대로 채워지지 않으면 빈 공간이 생겨 저항이 커질 수 있습니다. CMP로 구리가 과도하게 제거돼도 배선 단면적이 줄어듭니다. 단면 형상과 배선·비아 저항을 함께 확인하고, 높은 전류 밀도에서 원자가 이동하는 전자이동 현상도 신뢰성 평가에 포함합니다."
  },
      "Deposition & Ion Implantation": {
    mechanism: "증착은 웨이퍼 표면에 박막을 형성하는 공정입니다. PVD는 고체 재료에서 원자를 방출시켜 표면에 쌓고, CVD는 기체 전구체의 화학 반응으로 막을 만듭니다. ALD는 전구체를 번갈아 공급하고 표면 반응을 포화시켜 한 사이클씩 막을 성장시킵니다. 이온 주입은 가속한 불순물 이온을 실리콘 내부에 넣는 공정이며, 이후 열처리로 결정 손상을 줄이고 도펀트를 활성화합니다.",
    model: "일정한 증착 속도 r에서 막 두께는 d ≈ r × t입니다. ALD에서는 d ≈ GPC × N으로 나타내며, GPC는 사이클당 성장 두께, N은 사이클 수입니다. 이온 주입에서 선량은 단위 면적당 주입한 이온 수이고, 에너지는 주입 깊이에 주로 영향을 줍니다.",
    interpretation: "PVD는 입자의 이동 방향 때문에 깊은 구조의 측벽을 균일하게 덮기 어려울 수 있습니다. ALD는 표면 반응이 충분히 포화되면 복잡한 구조에도 균일한 막을 형성하기 유리합니다. 이온 주입 에너지가 높아지면 일반적으로 평균 주입 깊이가 증가하지만, 열처리 중 확산으로 최종 도핑 분포는 달라질 수 있습니다.",
    control: "증착에서는 온도, 압력, 가스 유량 또는 전구체 공급 시간을 조절하고 막 두께와 측벽 피복률을 확인합니다. 이온 주입에서는 에너지·선량·입사각과 열처리 조건을 관리하고, 시트 저항과 도핑 깊이 분포를 확인합니다."
  },
      "Etching": {
    mechanism: "식각은 노출된 막을 제거해 패턴을 아래층으로 옮기는 공정입니다. 습식 식각은 용액과 막의 화학 반응을 이용하며, 대체로 옆 방향으로도 진행됩니다. 플라즈마 건식 식각에서는 반응성 입자가 표면과 반응하고, 전기장에 의해 가속된 이온이 주로 수직 방향의 식각을 돕습니다.",
    model: "식각 속도 = 제거된 막 두께 / 식각 시간. 선택비 = 목표 막의 식각 속도 / 보호할 막의 식각 속도입니다. 선택비가 10이면 같은 조건에서 목표 막이 보호할 막보다 10배 빠르게 제거됩니다.",
    interpretation: "수직 방향 식각이 옆 방향보다 빠르면 깊고 좁은 패턴을 만들기 유리합니다. 하지만 이온 충돌이 강해지면 마스크나 하부막도 손상될 수 있어 방향성과 선택비를 함께 봐야 합니다.",
    control: "가스 조성은 표면 반응과 측벽 보호막 형성에, 압력은 입자 충돌과 이동 방향에, 바이어스는 이온 에너지에 영향을 줍니다. 단면에서 측벽이 깎였는지, 바닥에 잔막이 남았는지 확인하며 조건을 조절합니다."
  },
      "Photolithography": {
    mechanism: "마스크의 패턴을 광학계를 통해 웨이퍼의 PR에 전달합니다. 빛의 회절과 간섭으로 PR 위에 밝고 어두운 분포가 형성되고, 노광에 따른 PR의 화학적 변화가 현상 후 패턴으로 남습니다.",
    model: "대표적인 광학 해상도 식은 R = k₁λ / NA이며, 초점심도는 DOF ≈ k₂λ / NA²로 나타냅니다. λ는 노광 파장, NA는 개구수, k₁과 k₂는 공정 및 평가 조건에 따른 계수입니다.",
    interpretation: "파장이 짧거나 NA가 크면 더 작은 패턴을 분해할 수 있습니다. 하지만 NA를 높이면 초점심도가 줄어 웨이퍼 높이와 초점 오차에 더 민감해집니다. 실제 패턴 크기는 PR 특성과 노광·현상 조건에도 영향을 받습니다.",
    control: "노광량과 초점을 바꿨을 때 선폭(CD)이 얼마나 변하는지 확인합니다. 노광량이 부족하거나 초점이 벗어나면 패턴이 끊기거나 인접 패턴이 붙을 수 있으므로, 목표 선폭을 만족하는 조건 범위를 관리합니다.",
    
  },
  "Oxidation": {
    mechanism: "산화제는 먼저 산화막 표면에 도달하고, 이미 형성된 SiO₂를 통과해 Si–SiO₂ 계면으로 이동합니다. 계면에서 실리콘과 반응하면서 산화막이 성장합니다. 이때 실리콘 기판 일부가 소모됩니다.",
    reactions: [
      "건식 산화: Si + O₂ → SiO₂",
      "습식 산화: Si + 2H₂O → SiO₂ + 2H₂"
    ],
    model: "Deal–Grove 모델: x² + Ax = B(t + τ). x는 산화막 두께, t는 산화 시간, τ는 초기 산화막을 반영하는 시간 보정값입니다. A와 B는 온도와 산화 조건에 따라 달라지는 모델 계수입니다.",
    interpretation: "얇은 막에서는 계면 반응의 영향이 상대적으로 크고, 두꺼워질수록 산화제가 막을 통과하는 확산의 영향이 커집니다. 따라서 같은 시간만큼 산화해도 두꺼운 막에서는 추가 성장량이 작아집니다. 아주 얇은 막에서는 이 모델과 실험값 사이에 차이가 날 수 있습니다.",
    control: "온도는 반응과 확산 속도에 영향을 주고, 시간은 최종 두께에 영향을 줍니다. 목표 두께뿐 아니라 웨이퍼 내 두께 분포도 확인해야 합니다.",
        diagram: `
  <div class="principle-diagram">
    <h4>열산화 공정의 산화막 성장 원리</h4>
    <svg viewBox="0 0 700 390" role="img"
         aria-label="산소가 산화막을 확산하여 실리콘 계면에서 반응하는 과정">

      <rect x="50" y="65" width="600" height="105"
            fill="#dceeff" stroke="#4b91c8" stroke-width="2"/>
      <text x="350" y="95" text-anchor="middle"
            font-size="20" fill="#24577d">SiO₂ 산화막</text>

      <rect x="50" y="170" width="600" height="165"
            fill="#b9c7d8" stroke="#68798d" stroke-width="2"/>
      <text x="350" y="255" text-anchor="middle"
            font-size="24" fill="#26384d">Si 실리콘 기판</text>

      <line x1="50" y1="170" x2="650" y2="170"
            stroke="#e07835" stroke-width="4"/>
      <text x="350" y="195" text-anchor="middle"
            font-size="15" fill="#a34c1c">Si–SiO₂ 계면 (반응 위치)</text>

      <g fill="#2679c9" stroke="#ffffff" stroke-width="2">
        <circle cx="180" cy="35" r="13"/>
        <circle cx="350" cy="35" r="13"/>
        <circle cx="520" cy="35" r="13"/>
      </g>
      <g fill="#ffffff" font-size="12" text-anchor="middle">
        <text x="180" y="39">O₂</text>
        <text x="350" y="39">O₂</text>
        <text x="520" y="39">O₂</text>
      </g>

      <g stroke="#2679c9" stroke-width="3" fill="none"
         stroke-linecap="round">
        <path d="M180 52 V145 M172 137 L180 147 L188 137"/>
        <path d="M350 52 V145 M342 137 L350 147 L358 137"/>
        <path d="M520 52 V145 M512 137 L520 147 L528 137"/>
      </g>

      <g fill="#e07835">
        <circle cx="180" cy="160" r="6"/>
        <circle cx="350" cy="160" r="6"/>
        <circle cx="520" cy="160" r="6"/>
      </g>

      <text x="350" y="365" text-anchor="middle"
            font-size="17" fill="#334155">
        계면에서 실리콘과 산화제가 반응하여 SiO₂가 성장
      </text>
    </svg>
    <p class="diagram-caption">
      산화제(O₂)는 기존 SiO₂를 통과해 실리콘 계면에 도달하고,
      계면 반응을 통해 새로운 산화막을 형성한다.
    </p>
  </div>
`,
  }
};

const topicVariables = {
  "Wafer Manufacturing": [
    ["결정 성장 온도", "온도 변화", "실리콘의 용융 상태와 결정 성장 조건이 달라져 결정 결함 및 성장 안정성에 영향을 줍니다."],
    ["인상 속도", "속도 증가", "일반적으로 결정 성장 시간이 짧아지지만 과도하면 열적 불안정과 결정 결함이 증가할 수 있습니다."],
    ["회전 속도", "회전 조건 변화", "용융 실리콘 내부의 열과 도펀트 분포가 달라져 결정 및 비저항 균일도에 영향을 줍니다."],
    ["도핑 농도", "농도 증가", "전하 운반자 농도가 증가해 일반적으로 비저항이 감소하지만 이동도 변화도 고려해야 합니다."]
  ],

  "Oxidation": [
    ["산화 온도", "온도 상승", "계면 반응과 산화제 확산이 빨라져 산화막 성장 속도가 증가합니다."],
    ["산화 시간", "시간 증가", "산화막 두께가 증가하지만 성장 후반으로 갈수록 추가 성장 속도는 감소합니다."],
    ["산화 분위기", "건식 O₂에서 습식 H₂O로 변경", "일반적으로 습식 산화의 성장 속도가 더 빠르지만 산화막의 전기적 특성과 밀도도 고려해야 합니다."],
    ["산화제 분압", "분압 증가", "산화막 표면에 공급되는 산화제 농도가 증가해 성장 속도에 영향을 줍니다."]
  ],

  "Photolithography": [
    ["노광량", "노광량 증가", "PR의 화학적 변화 정도가 달라져 현상 후 패턴 선폭과 형상이 변합니다."],
    ["초점 위치", "초점 이탈", "웨이퍼 표면의 이미지 선명도가 저하되어 패턴 선폭 변화와 패턴 붕괴 가능성이 커집니다."],
    ["노광 파장", "파장 감소", "광학 해상도가 개선되어 더 미세한 패턴 형성에 유리합니다."],
    ["현상 시간", "시간 증가", "PR 제거가 진행되지만 과도하면 패턴 손실이나 선폭 편차가 발생할 수 있습니다."]
  ],

  "Etching": [
    ["RF Bias Power", "전력 증가", "웨이퍼에 입사하는 이온 에너지가 증가해 이방성 식각에 유리할 수 있지만 표면 손상도 커질 수 있습니다."],
    ["챔버 압력", "압력 증가", "입자 충돌이 증가해 이온의 방향성이 달라지며 식각 형상과 균일도에 영향을 줍니다."],
    ["가스 조성", "반응성 가스 비율 변화", "라디칼 생성과 표면 반응이 달라져 식각 속도와 선택비가 변합니다."],
    ["식각 시간", "시간 증가", "제거되는 막의 양이 증가하지만 과도하면 하부막 손상과 과식각이 발생할 수 있습니다."]
  ],

  "Deposition & Ion Implantation": [
    ["증착 온도", "온도 상승", "표면 반응과 원자 이동성이 변해 막의 밀도, 결정성 및 증착 속도에 영향을 줍니다."],
    ["공정 압력", "압력 변화", "기체의 평균 자유 행로와 반응물 공급 상태가 달라져 막 두께와 균일도가 변합니다."],
    ["전구체 공급 시간", "공급 시간 증가", "CVD에서는 반응물 공급량에 영향을 주며, ALD에서는 표면 반응 포화 여부가 중요합니다."],
    ["이온 주입 에너지", "에너지 증가", "일반적으로 이온의 평균 주입 깊이가 증가합니다."],
    ["이온 주입 선량", "선량 증가", "도펀트 농도가 증가하지만 격자 손상과 활성화 한계도 고려해야 합니다."]
  ],

  "Metallization": [
    ["금속 배선 폭", "폭 감소", "배선 단면적이 줄어 저항이 증가하고 RC 지연 및 발열에 영향을 줍니다."],
    ["금속 두께", "두께 감소", "전류가 흐르는 단면적이 감소해 배선 저항과 전류 밀도가 증가합니다."],
    ["CMP 제거량", "제거량 증가", "표면 평탄도는 개선될 수 있지만 과도하면 금속 손실과 배선 단면적 감소가 발생합니다."],
    ["전류 밀도", "전류 밀도 증가", "전자이동에 의한 원자 이동이 촉진되어 배선 열화와 단선 위험이 커질 수 있습니다."]
  ],

  "Electrical Die Sorting": [
    ["검사 온도", "온도 변화", "트랜지스터 특성과 누설 전류 등이 변해 검사 결과에 영향을 줄 수 있습니다."],
    ["인가 전압", "전압 증가", "소자의 전기적 응답이 달라지며 과도한 전압은 소자 손상 위험을 높일 수 있습니다."],
    ["프로브 접촉 저항", "접촉 저항 증가", "측정 전압과 전류에 오차가 발생해 정상 칩을 불량으로 판정할 가능성이 있습니다."],
    ["검사 판정 기준", "기준 범위 변경", "합격 다이 비율은 달라질 수 있으므로 실제 소자 성능과 규격을 함께 고려해야 합니다."]
  ],

  "Packaging": [
    ["본딩 온도", "온도 변화", "접합 형성과 재료의 열적 변형에 영향을 주며 과도한 열은 패키지 손상을 유발할 수 있습니다."],
    ["본딩 압력", "압력 증가", "접합 강도에 영향을 주지만 과도하면 범프 변형이나 칩 손상이 발생할 수 있습니다."],
    ["범프 정렬 오차", "오차 증가", "전극 간 연결 불량이나 단락 위험이 증가합니다."],
    ["언더필 충전 상태", "빈 공간 증가", "응력 분산이 불균일해져 접합부의 열적·기계적 신뢰성이 저하될 수 있습니다."],
    ["열저항", "열저항 증가", "같은 전력에서 칩의 온도 상승이 커져 열적 신뢰성이 저하됩니다."]
  ]
};


const topicDefects = {
  "Wafer Manufacturing": [
    ["결정 결함 (Crystal Defect)", "결정 성장 중 열적 불안정이나 불순물에 의해 전위, 적층 결함 등이 발생할 수 있습니다.", "결정 성장 조건과 X-ray 회절 분석, 결함 검사"],
    ["슬립 (Slip)", "냉각 과정에서 발생한 열응력이 결정 내부에 전위를 이동시켜 결정 결함을 만들 수 있습니다.", "냉각 속도, 온도 분포 및 결정 결함 검사"],
    ["표면 스크래치 (Scratch)", "절단·연마·세정 과정에서 입자나 장비 접촉으로 표면이 손상될 수 있습니다.", "표면 검사, 광학 현미경 및 표면 거칠기 측정"]
  ],

  "Oxidation": [
    ["산화막 두께 불균일", "웨이퍼 위치별 온도나 산화제 공급 차이로 산화 속도가 달라질 수 있습니다.", "산화로 온도 분포와 타원계측을 통한 막 두께 측정"],
    ["계면 결함 (Interface Trap)", "Si와 SiO₂ 계면의 결합 불완전이나 오염으로 전기적으로 활성화된 결함이 형성될 수 있습니다.", "C-V 측정 및 계면 트랩 밀도 분석"],
    ["산화막 핀홀 (Pin hole)", "표면 오염이나 국부적인 막 형성 불균일로 절연막에 약한 부분이 생길 수 있습니다.", "누설 전류 측정과 절연 파괴 전압 평가"]
  ],

  "Photolithography": [
    ["패턴 끊김 (Open)", "노광 부족, PR 도포 불균일 또는 현상 조건 문제로 패턴 일부가 형성되지 않을 수 있습니다.", "CD-SEM 및 광학 현미경을 통한 패턴 검사"],
    ["브리징 (Bridging)", "인접 패턴 사이의 PR이 충분히 제거되지 않거나 패턴 간격이 좁아져 연결될 수 있습니다.", "노광량, 초점, 현상 조건 및 CD 측정"],
    ["오버레이 불량 (Overlay Error)", "웨이퍼와 마스크의 정렬 오차로 이전 층과 현재 패턴의 위치가 어긋날 수 있습니다.", "Overlay 계측 장비를 통한 층간 정렬 오차 측정"]
  ],

  "Etching": [
    ["과식각 (Over Etch)", "필요한 막이 제거된 뒤에도 식각이 진행되어 하부막이 손상될 수 있습니다.", "식각 시간, 종말점 검출 및 단면 분석"],
    ["미식각 (Under Etch)", "반응물 공급 부족이나 불충분한 식각 시간으로 막이 완전히 제거되지 않을 수 있습니다.", "식각 속도, 가스 유량 및 잔류막 두께 측정"],
    ["측벽 프로파일 불량", "이온 방향성이나 측벽 보호막 형성이 적절하지 않으면 패턴 측벽이 기울거나 거칠어질 수 있습니다.", "RF Bias, 압력, 가스 조성 및 SEM 단면 분석"]
  ],

  "Deposition & Ion Implantation": [
    ["박막 두께 불균일", "가스 공급, 온도 또는 웨이퍼 위치에 따라 증착 속도가 달라질 수 있습니다.", "막 두께 맵과 웨이퍼 내 균일도 측정"],
    ["박막 공극 및 단차 피복 불량", "깊고 좁은 구조에서 반응물 공급이나 입자 이동이 제한되어 내부에 빈 공간이 생길 수 있습니다.", "단면 SEM 및 TEM 분석"],
    ["이온 주입 채널링 (Channeling)", "이온이 결정 방향과 일치하는 경로로 깊게 침투해 예상보다 깊은 도핑 분포가 형성될 수 있습니다.", "주입 입사각, 에너지 및 SIMS 깊이 분석"],
    ["결정 손상", "고에너지 이온 충돌로 실리콘 결정 격자가 손상될 수 있으며 열처리가 부족하면 결함이 남을 수 있습니다.", "열처리 조건, 시트 저항 및 결정 결함 분석"]
  ],

  "Metallization": [
    ["보이드 (Void)", "구리 도금 과정에서 홈이나 비아 내부가 완전히 채워지지 않으면 빈 공간이 남을 수 있습니다.", "도금 조건 및 FIB-SEM 단면 분석"],
    ["디싱 (Dishing)", "CMP 과정에서 패턴 내부의 구리가 주변보다 과도하게 제거될 수 있습니다.", "CMP 압력, 슬러리 조건 및 표면 단차 측정"],
    ["전자이동 (Electromigration)", "높은 전류 밀도에서 전자와 원자의 운동량 전달로 금속 원자가 이동해 보이드나 돌출부가 발생할 수 있습니다.", "전류 밀도, 온도 및 가속 수명 시험"]
  ],

  "Electrical Die Sorting": [
    ["접촉 불량 (Contact Failure)", "프로브와 패드 사이의 접촉 저항 증가로 실제 소자 특성과 다른 측정 결과가 나올 수 있습니다.", "프로브 상태, 접촉 저항 및 재검 결과 비교"],
    ["누설 전류 불량", "절연막 결함이나 접합부 결함으로 의도하지 않은 전류 경로가 형성될 수 있습니다.", "전압별 누설 전류 측정 및 I-V 특성 분석"],
    ["기능 및 속도 불량", "트랜지스터 특성 편차나 배선 저항·정전용량 차이로 회로가 요구 성능을 만족하지 못할 수 있습니다.", "기능 검사, 타이밍 테스트 및 전기적 특성 분석"]
  ],

  "Packaging": [
    ["접합 보이드 (Bonding Void)", "범프 접합 과정에서 산화막, 오염 또는 접합 조건 문제로 빈 공간이 형성될 수 있습니다.", "접합 온도·압력 및 X-ray, 단면 분석"],
    ["박리 (Delamination)", "재료 사이의 접착력 부족이나 열팽창 차이로 계면이 분리될 수 있습니다.", "언더필 상태, 초음파 검사 및 단면 분석"],
    ["패키지 휨 (Warpage)", "실리콘, 기판, 몰딩 재료 사이의 열팽창계수 차이와 잔류응력으로 패키지가 휘어질 수 있습니다.", "재료 특성, 공정 온도 및 휨 측정"],
    ["열 피로 균열", "온도 변화가 반복되면서 접합부에 열응력이 누적되어 균열이 발생할 수 있습니다.", "온도 사이클 시험 및 전기 저항 변화 측정"]
  ]
};


const topicDeepDive = {
  "Photolithography": {
    subtitle: "Rayleigh 한계 & EUV 확률론적 효과 (Stochastic Effect)",
    svg: `
      <svg viewBox="0 0 680 300" role="img" aria-label="ArF·KrF와 EUV의 광자 밀도 차이와 LWR에 의한 브릿지·단선 원리 개념도">
        <!-- 좌측 패널: 광자 밀도 비교 -->
        <rect x="10" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="24" y="34" font-size="13.5" font-weight="bold" fill="#1e293b">① 광자 밀도 비교 · Shot Noise</text>

        <text x="24" y="62" font-size="12" font-weight="bold" fill="#334155">ArF / KrF  (&lt; 10 eV)</text>
        <text x="316" y="62" font-size="10.5" fill="#64748b" text-anchor="end">광자 밀도 높음</text>
        <rect x="24" y="70" width="292" height="44" rx="6" fill="#fff9e8" stroke="#f0d27b" stroke-width="1"/>
        <g fill="#f59e0b">
          <circle cx="34" cy="81" r="2.6"/><circle cx="53" cy="81" r="2.6"/><circle cx="72" cy="81" r="2.6"/><circle cx="91" cy="81" r="2.6"/><circle cx="110" cy="81" r="2.6"/><circle cx="129" cy="81" r="2.6"/><circle cx="148" cy="81" r="2.6"/><circle cx="167" cy="81" r="2.6"/><circle cx="186" cy="81" r="2.6"/><circle cx="205" cy="81" r="2.6"/><circle cx="224" cy="81" r="2.6"/><circle cx="243" cy="81" r="2.6"/><circle cx="262" cy="81" r="2.6"/><circle cx="281" cy="81" r="2.6"/><circle cx="300" cy="81" r="2.6"/>
          <circle cx="40" cy="92" r="2.6"/><circle cx="59" cy="92" r="2.6"/><circle cx="78" cy="92" r="2.6"/><circle cx="97" cy="92" r="2.6"/><circle cx="116" cy="92" r="2.6"/><circle cx="135" cy="92" r="2.6"/><circle cx="154" cy="92" r="2.6"/><circle cx="173" cy="92" r="2.6"/><circle cx="192" cy="92" r="2.6"/><circle cx="211" cy="92" r="2.6"/><circle cx="230" cy="92" r="2.6"/><circle cx="249" cy="92" r="2.6"/><circle cx="268" cy="92" r="2.6"/><circle cx="287" cy="92" r="2.6"/><circle cx="306" cy="92" r="2.6"/>
          <circle cx="37" cy="103" r="2.6"/><circle cx="56" cy="103" r="2.6"/><circle cx="75" cy="103" r="2.6"/><circle cx="94" cy="103" r="2.6"/><circle cx="113" cy="103" r="2.6"/><circle cx="132" cy="103" r="2.6"/><circle cx="151" cy="103" r="2.6"/><circle cx="170" cy="103" r="2.6"/><circle cx="189" cy="103" r="2.6"/><circle cx="208" cy="103" r="2.6"/><circle cx="227" cy="103" r="2.6"/><circle cx="246" cy="103" r="2.6"/><circle cx="265" cy="103" r="2.6"/><circle cx="284" cy="103" r="2.6"/><circle cx="303" cy="103" r="2.6"/>
        </g>
        <rect x="24" y="120" width="292" height="14" rx="3" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.2"/>
        <text x="170" y="152" font-size="10.5" fill="#475569" text-anchor="middle">많은 광자가 균일하게 도달 → 선폭 산포 ↓</text>

        <text x="24" y="188" font-size="12" font-weight="bold" fill="#334155">EUV  (13.5 nm, 92 eV)</text>
        <text x="316" y="188" font-size="10.5" font-weight="bold" fill="#b45309" text-anchor="end">광자 14×↓ (1/14)</text>
        <rect x="24" y="196" width="292" height="32" rx="6" fill="#fff9e8" stroke="#f0d27b" stroke-width="1"/>
        <g fill="#f59e0b">
          <circle cx="64" cy="208" r="3.8"/>
          <circle cx="158" cy="218" r="3.8"/>
          <circle cx="262" cy="206" r="3.8"/>
        </g>
        <rect x="24" y="234" width="292" height="14" rx="3" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.2"/>
        <text x="170" y="266" font-size="10.5" fill="#b45309" text-anchor="middle">도달 위치·개수의 편차 → Shot Noise → LWR ↑</text>

        <!-- 우측 패널: LWR / 브릿지·단선 -->
        <rect x="350" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="364" y="34" font-size="13.5" font-weight="bold" fill="#1e293b">② LWR · 브릿지 / 단선(Break)</text>

        <text x="364" y="58" font-size="11.5" font-weight="bold" fill="#334155">Ideal · 균일한 선폭</text>
        <text x="654" y="58" font-size="9.5" fill="#64748b" text-anchor="end">깨끗한 에지 · 일정한 CD</text>
        <rect x="364" y="106" width="292" height="9" fill="#9aacc2"/>
        <rect x="432" y="66" width="50" height="40" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.5"/>
        <rect x="528" y="66" width="50" height="40" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.5"/>
        <text x="457" y="90" font-size="9.5" fill="#2e1a5e" text-anchor="middle">PR</text>
        <text x="553" y="90" font-size="9.5" fill="#2e1a5e" text-anchor="middle">PR</text>

        <text x="364" y="145" font-size="11.5" font-weight="bold" fill="#b45309">LWR · 거친 에지</text>
        <rect x="364" y="214" width="292" height="9" fill="#9aacc2"/>
        <path d="M432 154 L424 164 L430 174 L422 184 L428 194 L420 204 L426 214 L478 214 L486 204 L476 194 L494 184 L484 174 L490 164 L482 154 Z" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M528 154 L540 164 L518 174 L544 184 L520 194 L546 204 L522 214 L574 214 L584 204 L566 194 L582 184 L570 174 L576 164 L570 154 Z" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.5" stroke-linejoin="round"/>
        <!-- 브릿지: 인접 선 연결 -->
        <rect x="480" y="164" width="62" height="12" rx="5" fill="#c9b6f0" stroke="#b91c1c" stroke-width="1.4" stroke-dasharray="4 2"/>
        <text x="508" y="151" font-size="10" font-weight="bold" fill="#b91c1c" text-anchor="middle">브릿지</text>
        <path d="M508 154 V162" stroke="#b91c1c" stroke-width="1.2"/>
        <!-- 단선: 패턴 일부 끊김 -->
        <rect x="408" y="195" width="90" height="11" fill="#f8fafc"/>
        <text x="366" y="200" font-size="10.5" font-weight="bold" fill="#b91c1c">단선</text>
        <text x="366" y="211" font-size="8.5" fill="#b91c1c">(Break)</text>
        <path d="M392 200 H410" stroke="#b91c1c" stroke-width="1.2"/>
        <path d="M414 200 L406 196 L406 204 Z" fill="#b91c1c"/>

        <rect x="364" y="232" width="292" height="50" rx="8" fill="#eef4fb" stroke="#d3e0ee" stroke-width="1"/>
        <text x="510" y="254" font-size="13" font-weight="bold" fill="#1e3a8a" text-anchor="middle">LWR ∝ k₄ / (NILS × Dose)</text>
        <text x="510" y="273" font-size="11.5" fill="#334155" text-anchor="middle">CD = k₁ · λ / NA  (Rayleigh 한계)</text>
      </svg>
    `,
    tradeoff: "Dose를 높이면 photon shot noise(PSN)와 LWR은 줄어들지만, 노광 시간이 길어져 처리량(Throughput)이 떨어지고 EUV 전력·장비 비용이 상승한다. 또한 목표 CD와 패턴 마진이 흔들릴 수 있어 Dose·NILS·PR 소재를 함께 최적화해야 한다.",
    metrics: [
      { label: "EUV 파장", value: "13.5 nm" },
      { label: "광자 에너지", value: "92 eV" },
      { label: "ArF·KrF 대비 광자 밀도", value: "1/14 수준" },
      { label: "PR 소재 개선 무결함 마진", value: "+2.5 nm 확대" }
    ],
    paperNote: "삼성전자 반도체연구소의 2025년 시뮬레이션 연구는 마스크 거칠기·광학·PR 소재 확률론(Stochastic) 중 PR 소재 확률론이 패턴 단선(Break) 위험에 가장 큰 영향을 주며, PR 소재 개선으로 무결함(failure-free) 마진이 2.5 nm 넓어졌다고 보고했다. 광학 확률론이나 마스크 거칠기에서 비롯된 광자 분산은 소재 열화에 의한 패턴 열화를 일부 상쇄할 수 있다.",
    paper: {
      title: "Unraveling the relative impact of material and optical stochastic effects on EUV LWR",
      meta: "Ji Young Park et al., Samsung Electronics Semiconductor R&D Center · Scientific Reports 15:43476 · 2025.12.09 · Open Access",
      doiUrl: "https://doi.org/10.1038/s41598-025-29021-2",
      pmcUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12695894/"
    }
  }
};

const list = document.querySelector("#learning-list");

if (list) {
  processTopics.forEach((topic, index) => {
    const article = document.createElement("article");
    article.className = "learning-card";

    article.innerHTML = `
      <img src="images/${topic.image}" alt="${topic.en}">
      <div class="learning-body">
        <span class="learning-number">
          ${String(index + 1).padStart(2, "0")} · ${topic.en}
        </span>
        <h3>${topic.title}</h3>
        <p>${topic.purpose}</p>
        <details>
          <summary>상세 학습 보기</summary>
          <h4>쉽게 이해하기</h4>
          <p>${topic.explanation}</p>
          ${topicPrinciples[topic.en] ? `
  <section class="topic-principles">
  ${topicPrinciples[topic.en].diagram || ""}
    <h4>전공 핵심 원리</h4>
    <p>${topicPrinciples[topic.en].mechanism}</p>
    ${topicPrinciples[topic.en].reactions
      ? `<ul>${topicPrinciples[topic.en].reactions
          .map(reaction => `<li>${reaction}</li>`).join("")}</ul>`
      : ""}
    <h4>핵심 모델</h4>
    <p>${topicPrinciples[topic.en].model}</p>
    <h4>모델의 의미</h4>
    <p>${topicPrinciples[topic.en].interpretation}</p>
    <h4>공정 조건과 결과</h4>
    <p>${topicPrinciples[topic.en].control}</p>
        ${topicVariables[topic.en] ? `
      <h4>핵심 공정 변수 분석</h4>
      <div class="variable-table-wrap">
        <table class="variable-table">
          <thead>
            <tr>
              <th>핵심 변수</th>
              <th>조건 변화</th>
              <th>공정 결과 및 영향</th>
            </tr>
          </thead>
          <tbody>
            ${topicVariables[topic.en].map(([variable, change, effect]) => `
              <tr>
                <td>${variable}</td>
                <td>${change}</td>
                <td>${effect}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    ` : ""}
  </section>
` : ""}
${topic.en === "Oxidation" ? `
  <figure class="oxidation-diagram">
    <figcaption>산화 공정 전후 단면도</figcaption>
    <div class="oxidation-stages">
      <div class="oxidation-stage">
        <span>산화 전</span>
        <div class="oxidation-si">Si</div>
      </div>
      <div class="oxidation-arrow">→</div>
      <div class="oxidation-stage">
        <span>산화 후</span>
        <div class="oxidation-oxide">SiO₂</div>
        <div class="oxidation-si">Si</div>
      </div>
    </div>
    <p>실리콘 표면이 산소 또는 수증기와 반응해 산화막이 형성됩니다. 실제로는 실리콘 일부가 소모됩니다.</p>
  </figure>
` : ""}
${topic.en === "Photolithography" ? `
  <figure class="photo-diagram">
    <figcaption>포토 공정 단계별 단면도 · 양성 PR 기준</figcaption>
    <div class="photo-stages">
      <div class="photo-stage">
        <strong>① PR 도포</strong>
        <div class="photo-space"></div>
        <div class="photo-pr">PR</div>
        <div class="photo-si">기판</div>
      </div>
      <div class="photo-stage">
        <strong>② 노광</strong>
        <div class="photo-space">
          <div class="photo-mask"></div>
          <div class="photo-light">↓</div>
        </div>
        <div class="photo-pr exposed">PR</div>
        <div class="photo-si">기판</div>
      </div>
      <div class="photo-stage">
        <strong>③ 현상</strong>
        <div class="photo-space"></div>
        <div class="photo-pr patterned"></div>
        <div class="photo-si">기판</div>
      </div>
    </div>
    <p>노광된 PR이 현상액에 녹으면서 기판 일부가 드러납니다.</p>
  </figure>
` : ""}
${topic.en === "Etching" ? `
  <figure class="photo-diagram">
    <figcaption>식각 전후 단면도 · 건식 식각 예시</figcaption>
    <div class="photo-stages etch-stages">
      <div class="photo-stage">
        <strong>① 식각 전</strong>
        <div class="photo-pr patterned"></div>
        <div class="etch-film"></div>
        <div class="photo-si">기판</div>
      </div>
      <div class="photo-stage">
        <strong>② 식각 후</strong>
        <div class="photo-pr patterned"></div>
        <div class="etch-film etched"></div>
        <div class="photo-si">기판</div>
      </div>
    </div>
    <p>PR로 덮이지 않은 가운데 막이 제거되고, PR 아래의 막은 남습니다.</p>
  </figure>
` : ""}
${topic.en === "Deposition & Ion Implantation" ? `
  <figure class="deposition-diagram">
    <figcaption>증착 공정 전후 단면도</figcaption>
    <div class="deposition-stages">
      <div class="deposition-stage">
        <strong>① 증착 전</strong>
        <div class="deposition-space"></div>
        <div class="deposition-si">실리콘 기판</div>
      </div>
      <div class="deposition-arrow">→</div>
      <div class="deposition-stage">
        <strong>② 증착 후</strong>
        <div class="deposition-film">박막</div>
        <div class="deposition-si">실리콘 기판</div>
      </div>
    </div>
    <p>증착 장비를 이용해 웨이퍼 표면에 필요한 물질을 얇은 막 형태로 형성합니다.</p>
  </figure>

  <figure class="deposition-diagram">
    <figcaption>이온 주입 원리</figcaption>
    <div class="implant-stage">
      <div class="implant-arrows">↓　↓　↓　↓</div>
      <div class="implant-si">
        <span class="implant-ion">●</span>
        <span class="implant-ion">●</span>
        <span class="implant-ion">●</span>
        <span class="implant-ion">●</span>
        실리콘 기판
      </div>
    </div>
    <p>도펀트 이온을 실리콘 내부에 주입하여 반도체의 전기적 특성을 조절합니다. 이후 활성화를 위한 열처리가 진행될 수 있습니다.</p>
  </figure>
` : ""}
${topic.en === "Metallization" ? `
  <figure class="metal-diagram">
    <figcaption>금속 배선 형성 과정 · 다마신 공정 예시</figcaption>
    <div class="metal-stages">
      <div class="metal-stage">
        <strong>① 절연막 형성</strong>
        <div class="metal-insulator">절연막</div>
        <div class="metal-base">기판</div>
      </div>
      <div class="metal-arrow">→</div>
      <div class="metal-stage">
        <strong>② 홈 형성</strong>
        <div class="metal-insulator grooved">
          <div class="metal-groove"></div>
        </div>
        <div class="metal-base">기판</div>
      </div>
      <div class="metal-arrow">→</div>
      <div class="metal-stage">
        <strong>③ 금속 채움</strong>
        <div class="metal-insulator filled">
          <div class="metal-copper"></div>
        </div>
        <div class="metal-base">기판</div>
      </div>
    </div>
    <p>절연막에 배선 홈을 만든 뒤 구리 등의 금속을 채우고, CMP로 표면을 평탄화하여 배선을 형성합니다.</p>
  </figure>
` : ""}
${topic.en === "Electrical Die Sorting" ? `
  <figure class="eds-diagram">
    <figcaption>EDS 검사 및 웨이퍼 맵</figcaption>
    <div class="eds-probe">
      <div class="eds-needle">↓</div>
      <div class="eds-wafer">
        <span class="eds-die good"></span>
        <span class="eds-die good"></span>
        <span class="eds-die bad"></span>
        <span class="eds-die good"></span>
        <span class="eds-die good"></span>
        <span class="eds-die good"></span>
        <span class="eds-die bad"></span>
        <span class="eds-die good"></span>
        <span class="eds-die good"></span>
      </div>
      <span class="eds-label">프로브를 이용한 전기적 검사</span>
    </div>
    <div class="eds-legend">
      <span><i class="eds-good"></i> 양품</span>
      <span><i class="eds-bad"></i> 불량</span>
    </div>
    <p>프로브 카드로 각 다이에 전기 신호를 인가하고 측정 결과를 분석하여 양품과 불량품을 구분합니다.</p>
  </figure>
` : ""}
${topic.en === "Packaging" ? `
  <figure class="package-diagram">
    <figcaption>반도체 패키징 기본 구조</figcaption>
    <div class="package-structure">
      <div class="package-wire">
        <span></span>
        <span></span>
      </div>
      <div class="package-die">반도체 다이</div>
      <div class="package-substrate">패키지 기판</div>
      <div class="package-balls">
        <i></i><i></i><i></i><i></i><i></i>
      </div>
    </div>
    <div class="package-legend">
      <span>① 반도체 다이</span>
      <span>② 전기적 연결</span>
      <span>③ 패키지 기판</span>
      <span>④ 외부 연결 단자</span>
    </div>
    <p>다이를 기판에 부착하고 와이어 본딩 또는 플립칩 등의 방식으로 전기적으로 연결한 뒤 보호 구조를 형성합니다.</p>
  </figure>
` : ""}
          <h4>대표적인 흐름</h4>
          <div class="learning-flow">
            ${topic.steps.map(step => `<span>${step}</span>`).join("")}
          </div>
          <h4>주요 변수</h4>
          <p>${topic.variables}</p>
          <h4>대표 불량 및 확인 사항</h4>
          <p>${topic.defects}</p>
                    ${topicDefects[topic.en] ? `
            <h4>주요 불량 유형 및 원인 분석</h4>
            <div class="defect-analysis-list">
              ${topicDefects[topic.en].map(([name, cause, inspection]) => `
                <div class="defect-analysis-item">
                  <h5>${name}</h5>
                  <p><strong>발생 원인</strong></p>
                  <p>${cause}</p>
                  <p><strong>검사 및 분석 방법</strong></p>
                  <p>${inspection}</p>
                </div>
              `).join("")}
            </div>
          ` : ""}
          <h4>대표 장비</h4>
<div class="learning-flow">
  ${topic.equipment.map(item => `<span>${item}</span>`).join("")}
</div>
${equipmentImages[topic.en] ? `
  <div class="equipment-image">
    <img
      src="${equipmentImages[topic.en].src}"
      alt="${equipmentImages[topic.en].alt}"
      loading="lazy"
    >
  </div>
` : ""}
${equipmentDetails[topic.en] ? `
  <section class="equipment-detail">
    <h4>장비 작동 원리 및 구조</h4>
    <h5>${equipmentDetails[topic.en].title}</h5>
    ${equipmentDiagrams[topic.en] || ""}
    <div class="equipment-structure-diagram">
  <div class="equipment-structure-core">
    <span>SEMICONDUCTOR EQUIPMENT</span>
    <strong>${equipmentDetails[topic.en].title}</strong>
  </div>

  <div class="equipment-structure-parts">
    ${equipmentDetails[topic.en].components.map(([name, role], index) => `
      <div class="equipment-structure-part">
        <span class="equipment-part-number">${String(index + 1).padStart(2, "0")}</span>
        <strong>${name}</strong>
        <p>${role}</p>
      </div>
    `).join("")}
  </div>

  <p class="equipment-diagram-caption">
    ※ 장비의 주요 구성 요소와 기능적 관계를 이해하기 위한 개념 구조도입니다.
    실제 장비의 배치와 구조는 장비 종류 및 제조사에 따라 다를 수 있습니다.
  </p>
</div>
    <p>${equipmentDetails[topic.en].operation}</p>

    <h5>주요 구성 요소와 역할</h5>
    <div class="equipment-component-list">
      ${equipmentDetails[topic.en].components.map(([name, role]) => `
        <div class="equipment-component">
          <strong>${name}</strong>
          <p>${role}</p>
        </div>
      `).join("")}
    </div>

    <h5>장비 내부 공정 흐름</h5>
    <div class="equipment-operation-flow">
      ${equipmentDetails[topic.en].flow}
    </div>
  </section>
` : ""}
<h4>핵심 기술</h4>
<p>${topic.keyTech}</p>
${topicDeepDive[topic.en] ? `
  <section class="deep-dive-card">
    <span class="deep-dive-kicker">ENGINEERING DEEP DIVE</span>
    <h4 class="deep-dive-title">${topicDeepDive[topic.en].subtitle}</h4>
    <div class="deep-dive-svg">
      ${topicDeepDive[topic.en].svg}
    </div>
    <div class="deep-dive-tradeoff">
      <strong>트레이드오프</strong>
      <p>${topicDeepDive[topic.en].tradeoff}</p>
    </div>
    <div class="deep-dive-metrics">
      ${topicDeepDive[topic.en].metrics.map(({ label, value }) => `
        <div class="deep-dive-metric">
          <span>${label}</span>
          <strong>${value}</strong>
        </div>
      `).join("")}
    </div>
    <div class="deep-dive-paper">
      <p class="deep-dive-paper-note">${topicDeepDive[topic.en].paperNote}</p>
      <p class="deep-dive-paper-title">${topicDeepDive[topic.en].paper.title}</p>
      <p class="deep-dive-paper-meta">${topicDeepDive[topic.en].paper.meta}</p>
      <div class="deep-dive-paper-links">
        <a href="${topicDeepDive[topic.en].paper.doiUrl}" target="_blank" rel="noopener noreferrer">DOI · 10.1038/s41598-025-29021-2</a>
        <a href="${topicDeepDive[topic.en].paper.pmcUrl}" target="_blank" rel="noopener noreferrer">PMC Open Access ↗</a>
      </div>
    </div>
  </section>
` : ""}
<h4>핵심 용어</h4>
<div class="learning-terms">
  ${(topicTerms[topic.en] || []).map(([term, meaning]) => `
    <div class="learning-term">
      <strong>${term}</strong>
      <p>${meaning}</p>
    </div>
  `).join("")}
</div>
<h4>관련 직무</h4>
<div class="learning-flow">
  ${(topicJobs[topic.en] || []).map(job => `<span>${job}</span>`).join("")}
</div>
        </details>
      </div>
    `;

    list.appendChild(article);
  });
}