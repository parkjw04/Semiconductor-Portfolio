/* Shared data for the visual paper archive (papers.html) and process page CTAs */
const paperOrder = [
  "Wafer Manufacturing",
  "Oxidation",
  "Photolithography",
  "Etching",
  "Deposition & Ion Implantation",
  "Metallization",
  "Electrical Die Sorting",
  "Packaging"
];

const paperSlugs = {
  "Wafer Manufacturing": "wafer",
  "Oxidation": "oxidation",
  "Photolithography": "photolithography",
  "Etching": "etching",
  "Deposition & Ion Implantation": "deposition",
  "Metallization": "metallization",
  "Electrical Die Sorting": "eds",
  "Packaging": "packaging"
};

const paperProcessMeta = {
  "Wafer Manufacturing": { short: "웨이퍼 제조", badge: "01 · WAFER" },
  "Oxidation": { short: "산화", badge: "02 · OXIDATION" },
  "Photolithography": { short: "포토", badge: "03 · PHOTOLITHOGRAPHY" },
  "Etching": { short: "식각", badge: "04 · ETCHING" },
  "Deposition & Ion Implantation": { short: "증착·이온주입", badge: "05 · DEPOSITION & IMPLANT" },
  "Metallization": { short: "금속배선", badge: "06 · METALLIZATION" },
  "Electrical Die Sorting": { short: "EDS", badge: "07 · EDS" },
  "Packaging": { short: "패키징", badge: "08 · PACKAGING" }
};

const topicDeepDive = {
  "Wafer Manufacturing": {
    subtitle: "초크랄스키(CZ) 단결정 성장 & 300 mm 웨이퍼 평탄화 / COP·산소 석출",
    svg: `
      <svg viewBox="0 0 680 300" role="img" aria-label="초크랄스키 단결정 인상 개념도와 300 mm 웨이퍼의 COP·OSF 결함 및 CMP 평탄화 단면도">
        <!-- 좌측 패널: CZ 단결정 인상 -->
        <rect x="10" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="24" y="34" font-size="15" font-weight="bold" fill="#1e293b">① CZ 단결정 인상 (초크랄스키)</text>

        <rect x="120" y="48" width="10" height="38" fill="#94a3b8"/>
        <path d="M116 86 h18 l4 10 h-26 z" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
        <path d="M111 96 h28 l6 16 v52 h-40 v-52 z" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/>
        <path d="M62 150 h126 l-12 84 h-102 z" fill="#fef3c7" stroke="#64748b" stroke-width="1.4"/>
        <path d="M70 162 h110 l-8 64 h-94 z" fill="#fcd34d" stroke="#f59e0b" stroke-width="1.2"/>
        <ellipse cx="125" cy="162" rx="55" ry="7.5" fill="#fde68a" stroke="#f59e0b" stroke-width="1.2"/>
        <rect x="46" y="148" width="10" height="88" rx="2" fill="#fca5a5" stroke="#ef4444" stroke-width="1"/>
        <rect x="194" y="148" width="10" height="88" rx="2" fill="#fca5a5" stroke="#ef4444" stroke-width="1"/>

        <path d="M153 78 V52" stroke="#2563eb" stroke-width="2"/>
        <path d="M153 50 l-4 8 h8 z" fill="#2563eb"/>
        <text x="125" y="268" font-size="12" fill="#1e40af" text-anchor="middle">⟳ 도가니·잉곳 회전 (인상 ↑)</text>

        <text x="204" y="78" font-size="11.5" fill="#334155">종결정 (Seed)</text>
        <text x="204" y="116" font-size="11.5" fill="#334155">잉곳 (단결정 Si)</text>
        <text x="204" y="158" font-size="11.5" fill="#334155">석영 도가니</text>
        <text x="204" y="186" font-size="11.5" fill="#334155">용융 Si (~1420°C)</text>
        <text x="204" y="214" font-size="11.5" fill="#334155">히터 (가열)</text>
        <text x="204" y="242" font-size="11.5" fill="#1e40af">회전 ⟳ · 인상 ↑</text>
        <path d="M200 74 L140 90" stroke="#94a3b8" stroke-width="0.9"/>
        <path d="M200 112 L146 120" stroke="#94a3b8" stroke-width="0.9"/>
        <path d="M200 154 L184 162" stroke="#94a3b8" stroke-width="0.9"/>
        <path d="M200 182 L156 176" stroke="#94a3b8" stroke-width="0.9"/>
        <path d="M200 210 L198 190" stroke="#94a3b8" stroke-width="0.9"/>

        <!-- 우측 패널: COP/OSF & CMP 평탄화 -->
        <rect x="350" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="364" y="34" font-size="15" font-weight="bold" fill="#1e293b">② COP 결함 · CMP 평탄화</text>

        <circle cx="420" cy="108" r="48" fill="#eef2f7" stroke="#94a3b8" stroke-width="1.5"/>
        <circle cx="420" cy="108" r="24" fill="none" stroke="#f59e0b" stroke-width="1.6" stroke-dasharray="5 3"/>
        <circle cx="405" cy="94" r="3" fill="#b91c1c"/>
        <circle cx="438" cy="116" r="3" fill="#b91c1c"/>
        <circle cx="412" cy="126" r="2.6" fill="#b91c1c"/>
        <circle cx="432" cy="88" r="2.4" fill="#b91c1c"/>
        <text x="420" y="112" font-size="10.5" fill="#475569" text-anchor="middle">Wafer</text>

        <text x="486" y="80" font-size="11.5" font-weight="bold" fill="#b91c1c">● COP (Vacancy void)</text>
        <text x="486" y="104" font-size="11.5" font-weight="bold" fill="#b45309">◌ OSF ring</text>
        <text x="486" y="120" font-size="10" fill="#b45309">산화 유기 적층결함</text>
        <text x="486" y="144" font-size="11.5" font-weight="bold" fill="#1d4ed8">● O_i (침입형 산소)</text>

        <path d="M364 166 H654" stroke="#dce5ee" stroke-width="1.2"/>
        <text x="364" y="186" font-size="12.5" font-weight="bold" fill="#334155">CMP 평탄화 단면</text>

        <path d="M368 218 L390 206 L412 220 L434 204 L456 218 L478 205 L500 216 V262 H368 Z" fill="#dbeafe" stroke="#64748b" stroke-width="1.3"/>
        <text x="434" y="246" font-size="10.5" fill="#1e3a8a" text-anchor="middle">CMP 전 (요철·pit)</text>

        <path d="M511 240 h10 m-4 -5 l4 5 l-4 5" stroke="#475569" stroke-width="1.8" fill="none"/>

        <rect x="526" y="216" width="128" height="46" fill="#dbeafe" stroke="#64748b" stroke-width="1.3"/>
        <path d="M526 216 H654" stroke="#2563eb" stroke-width="2"/>
        <text x="590" y="246" font-size="10.5" fill="#1e3a8a" text-anchor="middle">CMP 후 (평탄)</text>
        <text x="364" y="283" font-size="10.5" fill="#64748b">목표: SFQRmax ≤ 100 nm (300 mm DSP)</text>
      </svg>
    `,
    tradeoff: "CZ 인상 속도(v)와 열구배(G)로 점결함(v/G)을 제어하면 COP·OSF를 줄일 수 있지만, 300 mm 대구경에서는 잉곳 인상이 느려지고 열응력 관리가 어려워진다. DSP 연마로 SFQR을 약 100 nm 이하로 맞추려면 재료 제거량과 나노토포그래피(edge roll-off) 사이의 균형 조정이 필요하다.",
    metrics: [
      { label: "CZ 단결정 직경", value: "300 mm (12인치)" },
      { label: "비교한 점결함 파라미터 세트", value: "12종 (V·I 경계)" },
      { label: "300 mm CZ 웨이퍼 초기 산소 농도", value: "25–36 ppma" },
      { label: "DSP 웨이퍼 SFQRmax", value: "≈ 100 nm 이하" }
    ],
    paperNote: "Siltronic 실측 300 mm CZ 결정에 12종 점결함 파라미터 세트를 적용해 V·I 경계를 비교한 결과, 열응력이 평형 점결함 농도에 미치는 효과를 포함한 모델만 shoulder·body 구간을 잘 재현했다(중심 공공 영역이 표면에 닿는 길이 L≈1,200 mm). 300 mm CZ 웨이퍼 초기 산소 농도는 25–36 ppma, 양면 연마(DSP) SFQRmax는 약 100 nm 이하 수준이다.",
    paper: {
      title: "Evaluation of the Performance of Published Point Defect Parameter Sets in Cone and Body Phase of a 300 mm Czochralski Silicon Crystal",
      meta: "Andrejs Sabanskis, Matīss Plāte, Andreas Sattler, Alfred Miller, Jānis Virbulis · Crystals 11(5):460 · 2021.04.21 · Open Access",
      links: [
        { label: "DOI · 10.3390/cryst11050460", url: "https://doi.org/10.3390/cryst11050460" },
        { label: "MDPI Open Access ↗", url: "https://www.mdpi.com/2073-4352/11/5/460" },
        { label: "참고: 300 mm CZ 산소 석출 (JES 1999)", url: "https://doi.org/10.1149/1.1392555" },
        { label: "참고: 300 mm DSP SFQR (MSSP 2002)", url: "https://doi.org/10.1016/S1369-8001(02)00125-7" }
      ]
    }
  },

  "Oxidation": {
    subtitle: "Deal-Grove 모델 & 초박막(<25 nm) Massoud 편차 → High-k(HfO₂) 전환",
    svg: `
      <svg viewBox="0 0 680 300" role="img" aria-label="SiO2 성장 단면의 실리콘 소비 44퍼센트와 상부 성장 56퍼센트, Deal-Grove 곡선과 초박막 Massoud 편차 및 HfO2 전환 개념도">
        <!-- 좌측 패널: SiO2 성장 단면 -->
        <rect x="10" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="24" y="34" font-size="15" font-weight="bold" fill="#1e293b">① SiO₂ 성장 단면 · 44 : 56</text>
        <text x="24" y="58" font-size="11.5" fill="#64748b">점선 = 원래 Si 표면 · SiO₂ 두께 x</text>

        <rect x="30" y="150" width="220" height="92" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="1"/>
        <rect x="62" y="100" width="156" height="89" fill="#c7d2fe" stroke="#6366f1" stroke-width="1.5"/>
        <path d="M30 150 H282" stroke="#1e293b" stroke-width="1.4" stroke-dasharray="5 3"/>

        <text x="140" y="128" font-size="12.5" font-weight="bold" fill="#1e3a8a" text-anchor="middle">상부 성장 56% (0.56x)</text>
        <text x="140" y="172" font-size="12.5" font-weight="bold" fill="#1e3a8a" text-anchor="middle">Si 소비 44% (0.44x)</text>
        <text x="252" y="118" font-size="10.5" fill="#64748b" text-anchor="end">SiO₂</text>
        <text x="140" y="226" font-size="13" font-weight="bold" fill="#475569" text-anchor="middle">Si 기판</text>
        <text x="24" y="254" font-size="11" fill="#334155">dry: Si + O₂ → SiO₂</text>
        <text x="24" y="274" font-size="11" fill="#334155">wet: Si + 2H₂O → SiO₂ + 2H₂</text>

        <!-- 우측 패널: 성장 곡선 vs Massoud 편차 -->
        <rect x="350" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="364" y="34" font-size="15" font-weight="bold" fill="#1e293b">② 성장 곡선 vs 초박막 편차</text>
        <text x="364" y="58" font-size="12.5" font-weight="bold" fill="#1e3a8a">x² + Ax = B(t + τ)  (Deal-Grove)</text>

        <path d="M400 240 V60" stroke="#94a3b8" stroke-width="1.2"/>
        <path d="M400 240 H648" stroke="#94a3b8" stroke-width="1.2"/>
        <text x="392" y="60" font-size="10.5" fill="#64748b" text-anchor="end">x</text>
        <text x="646" y="256" font-size="10.5" fill="#64748b" text-anchor="end">t</text>

        <path d="M400 240 C450 206 480 190 520 176 S600 158 648 148" fill="none" stroke="#2563eb" stroke-width="2.4"/>
        <text x="526" y="200" font-size="11" font-weight="bold" fill="#2563eb">Deal-Grove</text>

        <path d="M400 240 C414 212 432 190 460 170 S540 148 648 137" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="474" y="148" font-size="10.5" font-weight="bold" fill="#b91c1c">Massoud (초박막 가속)</text>

        <path d="M400 170 H648" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="4 3"/>
        <text x="648" y="164" font-size="10.5" fill="#b45309" text-anchor="end">≈ 250 Å (25 nm)</text>
        <text x="408" y="226" font-size="10.5" fill="#b45309">초박막 구간: 성장 속도 ↑</text>

        <text x="364" y="270" font-size="11" fill="#1e3a8a">EOT = d_HfO₂ · (κ_SiO₂ / κ_HfO₂)</text>
        <text x="364" y="285" font-size="10.5" fill="#334155">HfO₂: κ ≈ 22–25 (SiO₂ 3.9) · Eg ≈ 5.5–6 eV</text>
      </svg>
    `,
    tradeoff: "산화 시간·온도를 올리면 두께를 쉽게 키우고 균일도를 확보할 수 있지만, 초박막 영역(<25 nm)에서는 Deal-Grove 예측보다 빠르게 성장해 두께 제어가 어려워지고 터널링 누설이 급증한다. HfO₂ 같은 High-k로 전환하면 같은 EOT에서 물리 두께를 키워 누설을 줄이지만, 계면층·결정화·신뢰성 제어가 추가 공정 부담이 된다.",
    metrics: [
      { label: "Si 소비 / 상부 성장", value: "0.44x / 0.56x" },
      { label: "Massoud 가속 소멸 두께", value: "≈ 250 Å (25 nm)" },
      { label: "특성 감쇠 길이 L₂", value: "70 ± 10 Å" },
      { label: "HfO₂ 유전율 (SiO₂ 3.9)", value: "κ ≈ 22–25" }
    ],
    paperNote: "Massoud·Plummer·Irene(1985)은 800–1,000°C 건조 O₂에서 박막(<500 Å) 성장이 선형-포물선(Deal-Grove) 예측보다 빠르며, 속도 증가분이 두께에 대해 지수적으로 감쇠해 약 250 Å(25 nm) 이상에서 선형-포물선으로 돌아간다고 보고했다(감쇠 길이 L₂ = 70 ± 10 Å). 산화막 두께 x를 만들면 Si는 0.44x 소비되고 0.56x는 원래 표면 위로 성장하며, HfO₂는 κ≈22–25·Eg≈5.5–6 eV로 SiO₂(κ=3.9)를 대체한다.",
    paper: {
      title: "Thermal Oxidation of Silicon in Dry Oxygen: Growth-Rate Enhancement in the Thin Regime: II. Physical Mechanisms",
      meta: "Hisham Z. Massoud, James D. Plummer, Eugene A. Irene · J. Electrochem. Soc. 132(11):2693–2700 · 1985.11.01",
      links: [
        { label: "DOI · 10.1149/1.2113649", url: "https://doi.org/10.1149/1.2113649" },
        { label: "Part I (Experimental) DOI", url: "https://doi.org/10.1149/1.2113648" },
        { label: "참고: Hf-Based High-κ Review (2019)", url: "https://doi.org/10.12693/APhysPolA.136.873" }
      ]
    }
  },

  "Photolithography": {
    subtitle: "Rayleigh 한계 & EUV 확률론적 효과 (Stochastic Effect)",
    svg: `
      <svg viewBox="0 0 680 300" role="img" aria-label="ArF·KrF와 EUV의 광자 밀도 차이와 LWR에 의한 브릿지·단선 원리 개념도">
        <!-- 좌측 패널: 광자 밀도 비교 -->
        <rect x="10" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="24" y="34" font-size="15" font-weight="bold" fill="#1e293b">① 광자 밀도 비교 · Shot Noise</text>

        <text x="24" y="62" font-size="13.5" font-weight="bold" fill="#334155">ArF / KrF  (&lt; 10 eV)</text>
        <text x="316" y="62" font-size="11.5" fill="#64748b" text-anchor="end">광자 밀도 높음</text>
        <rect x="24" y="70" width="292" height="44" rx="6" fill="#fff9e8" stroke="#f0d27b" stroke-width="1"/>
        <g fill="#f59e0b">
          <circle cx="34" cy="81" r="2.6"/><circle cx="53" cy="81" r="2.6"/><circle cx="72" cy="81" r="2.6"/><circle cx="91" cy="81" r="2.6"/><circle cx="110" cy="81" r="2.6"/><circle cx="129" cy="81" r="2.6"/><circle cx="148" cy="81" r="2.6"/><circle cx="167" cy="81" r="2.6"/><circle cx="186" cy="81" r="2.6"/><circle cx="205" cy="81" r="2.6"/><circle cx="224" cy="81" r="2.6"/><circle cx="243" cy="81" r="2.6"/><circle cx="262" cy="81" r="2.6"/><circle cx="281" cy="81" r="2.6"/><circle cx="300" cy="81" r="2.6"/>
          <circle cx="40" cy="92" r="2.6"/><circle cx="59" cy="92" r="2.6"/><circle cx="78" cy="92" r="2.6"/><circle cx="97" cy="92" r="2.6"/><circle cx="116" cy="92" r="2.6"/><circle cx="135" cy="92" r="2.6"/><circle cx="154" cy="92" r="2.6"/><circle cx="173" cy="92" r="2.6"/><circle cx="192" cy="92" r="2.6"/><circle cx="211" cy="92" r="2.6"/><circle cx="230" cy="92" r="2.6"/><circle cx="249" cy="92" r="2.6"/><circle cx="268" cy="92" r="2.6"/><circle cx="287" cy="92" r="2.6"/><circle cx="306" cy="92" r="2.6"/>
          <circle cx="37" cy="103" r="2.6"/><circle cx="56" cy="103" r="2.6"/><circle cx="75" cy="103" r="2.6"/><circle cx="94" cy="103" r="2.6"/><circle cx="113" cy="103" r="2.6"/><circle cx="132" cy="103" r="2.6"/><circle cx="151" cy="103" r="2.6"/><circle cx="170" cy="103" r="2.6"/><circle cx="189" cy="103" r="2.6"/><circle cx="208" cy="103" r="2.6"/><circle cx="227" cy="103" r="2.6"/><circle cx="246" cy="103" r="2.6"/><circle cx="265" cy="103" r="2.6"/><circle cx="284" cy="103" r="2.6"/><circle cx="303" cy="103" r="2.6"/>
        </g>
        <rect x="24" y="120" width="292" height="14" rx="3" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.2"/>
        <text x="170" y="152" font-size="11.5" fill="#475569" text-anchor="middle">많은 광자가 균일하게 도달 → 선폭 산포 ↓</text>

        <text x="24" y="188" font-size="13.5" font-weight="bold" fill="#334155">EUV  (13.5 nm, 92 eV)</text>
        <text x="316" y="188" font-size="11.5" font-weight="bold" fill="#b45309" text-anchor="end">광자 14×↓ (1/14)</text>
        <rect x="24" y="196" width="292" height="32" rx="6" fill="#fff9e8" stroke="#f0d27b" stroke-width="1"/>
        <g fill="#f59e0b">
          <circle cx="64" cy="208" r="3.8"/>
          <circle cx="158" cy="218" r="3.8"/>
          <circle cx="262" cy="206" r="3.8"/>
        </g>
        <rect x="24" y="234" width="292" height="14" rx="3" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.2"/>
        <text x="170" y="266" font-size="11.5" fill="#b45309" text-anchor="middle">도달 위치·개수의 편차 → Shot Noise → LWR ↑</text>

        <!-- 우측 패널: LWR / 브릿지·단선 -->
        <rect x="350" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="364" y="34" font-size="15" font-weight="bold" fill="#1e293b">② LWR · 브릿지 / 단선(Break)</text>

        <text x="364" y="58" font-size="13" font-weight="bold" fill="#334155">Ideal · 균일한 선폭</text>
        <text x="654" y="58" font-size="11" fill="#64748b" text-anchor="end">깨끗한 에지 · 일정한 CD</text>
        <rect x="364" y="106" width="292" height="9" fill="#9aacc2"/>
        <rect x="432" y="66" width="50" height="40" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.5"/>
        <rect x="528" y="66" width="50" height="40" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.5"/>
        <text x="457" y="91" font-size="11" fill="#2e1a5e" text-anchor="middle">PR</text>
        <text x="553" y="91" font-size="11" fill="#2e1a5e" text-anchor="middle">PR</text>

        <text x="364" y="145" font-size="13" font-weight="bold" fill="#b45309">LWR · 거친 에지</text>
        <rect x="364" y="214" width="292" height="9" fill="#9aacc2"/>
        <path d="M432 154 L424 164 L430 174 L422 184 L428 194 L420 204 L426 214 L478 214 L486 204 L476 194 L494 184 L484 174 L490 164 L482 154 Z" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M528 154 L540 164 L518 174 L544 184 L520 194 L546 204 L522 214 L574 214 L584 204 L566 194 L582 184 L570 174 L576 164 L570 154 Z" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.5" stroke-linejoin="round"/>
        <rect x="480" y="164" width="62" height="12" rx="5" fill="#c9b6f0" stroke="#b91c1c" stroke-width="1.4" stroke-dasharray="4 2"/>
        <text x="508" y="151" font-size="11.5" font-weight="bold" fill="#b91c1c" text-anchor="middle">브릿지</text>
        <path d="M508 154 V162" stroke="#b91c1c" stroke-width="1.2"/>
        <rect x="408" y="195" width="90" height="11" fill="#f8fafc"/>
        <text x="366" y="200" font-size="11.5" font-weight="bold" fill="#b91c1c">단선</text>
        <text x="366" y="212" font-size="10" fill="#b91c1c">(Break)</text>
        <path d="M392 200 H410" stroke="#b91c1c" stroke-width="1.2"/>
        <path d="M414 200 L406 196 L406 204 Z" fill="#b91c1c"/>

        <rect x="364" y="232" width="292" height="50" rx="8" fill="#eef4fb" stroke="#d3e0ee" stroke-width="1"/>
        <text x="510" y="254" font-size="14.5" font-weight="bold" fill="#1e3a8a" text-anchor="middle">LWR ∝ k₄ / (NILS × Dose)</text>
        <text x="510" y="273" font-size="12.5" fill="#334155" text-anchor="middle">CD = k₁ · λ / NA  (Rayleigh 한계)</text>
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
      links: [
        { label: "DOI · 10.1038/s41598-025-29021-2", url: "https://doi.org/10.1038/s41598-025-29021-2" },
        { label: "PMC Open Access ↗", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12695894/" }
      ]
    }
  },

  "Etching": {
    subtitle: "고종횡비(HAR) ARDE(Aspect Ratio Dependent Etching) & 극저온 식각(Cryo Etching)",
    svg: `
      <svg viewBox="0 0 680 300" role="img" aria-label="등방성 언더컷과 이방성 수직 식각 프로파일, 그리고 고종횡비 홀의 ARDE와 극저온 패시베이션 개념도">
        <!-- 좌측 패널: 등방성 vs 이방성 -->
        <rect x="10" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="24" y="34" font-size="15" font-weight="bold" fill="#1e293b">① 등방성 언더컷 vs 이방성</text>

        <text x="88" y="56" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle">등방성 (Isotropic)</text>
        <rect x="24" y="80" width="144" height="124" fill="#dbeafe" stroke="#94a3b8" stroke-width="1.3"/>
        <rect x="24" y="64" width="42" height="16" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.2"/>
        <rect x="108" y="64" width="60" height="16" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.2"/>
        <text x="45" y="76" font-size="10" fill="#2e1a5e" text-anchor="middle">PR</text>
        <path d="M66 80 C42 104 42 150 88 158 C134 150 134 104 110 80 Z" fill="#f8fafc" stroke="#3b82f6" stroke-width="1.8"/>
        <path d="M48 128 H66" stroke="#b91c1c" stroke-width="1.4"/>
        <text x="30" y="122" font-size="10" font-weight="bold" fill="#b91c1c">언더컷</text>

        <text x="246" y="56" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle">이방성 (Anisotropic)</text>
        <rect x="176" y="80" width="140" height="124" fill="#dbeafe" stroke="#94a3b8" stroke-width="1.3"/>
        <rect x="176" y="64" width="38" height="16" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.2"/>
        <rect x="270" y="64" width="46" height="16" fill="#b6a1e8" stroke="#7c5fd3" stroke-width="1.2"/>
        <rect x="214" y="80" width="56" height="102" fill="#f8fafc" stroke="#3b82f6" stroke-width="1.8"/>
        <path d="M230 92 V126 M244 92 V132 M258 92 V126" stroke="#2563eb" stroke-width="1.6"/>
        <path d="M230 126 l-3 6 h6 z" fill="#2563eb"/>
        <path d="M244 132 l-3 6 h6 z" fill="#2563eb"/>
        <path d="M258 126 l-3 6 h6 z" fill="#2563eb"/>

        <text x="24" y="230" font-size="11" fill="#334155">등방성: 습식·화학 반응 지배 → 측벽 침식</text>
        <text x="24" y="252" font-size="11" fill="#334155">이방성: 이온 충돌 + 측벽 패시베이션</text>
        <text x="24" y="274" font-size="10.5" fill="#64748b">HAR에서는 하단 이온·중성종 플럭스가 급감</text>

        <!-- 우측 패널: HAR 홀 ARDE & 극저온 -->
        <rect x="350" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="364" y="34" font-size="15" font-weight="bold" fill="#1e293b">② HAR 홀 · ARDE와 극저온 패시베이션</text>

        <text x="411" y="74" font-size="10" fill="#475569" text-anchor="middle">Wide</text>
        <text x="472" y="74" font-size="10" fill="#475569" text-anchor="middle">Narrow</text>
        <rect x="370" y="82" width="150" height="168" rx="3" fill="#dbeafe" stroke="#94a3b8" stroke-width="1.3"/>
        <path d="M392 82 V196 Q392 206 411 206 Q430 206 430 196 V82 Z" fill="#f8fafc" stroke="#3b82f6" stroke-width="1.8"/>
        <path d="M460 82 V150 Q460 158 472 158 Q484 158 484 150 V82 Z" fill="#f8fafc" stroke="#3b82f6" stroke-width="1.8"/>
        <path d="M401 92 V108 M411 92 V112 M421 92 V108" stroke="#2563eb" stroke-width="1.5"/>
        <path d="M401 108 l-2.5 5 h5 z" fill="#2563eb"/>
        <path d="M411 112 l-2.5 5 h5 z" fill="#2563eb"/>
        <path d="M421 108 l-2.5 5 h5 z" fill="#2563eb"/>
        <path d="M472 92 V106" stroke="#2563eb" stroke-width="1.5"/>
        <path d="M472 106 l-2.5 5 h5 z" fill="#2563eb"/>

        <text x="532" y="96" font-size="11" font-weight="bold" fill="#1e40af">ARDE = RIE lag</text>
        <text x="532" y="114" font-size="10.5" fill="#334155">좁을수록 ↓느림</text>
        <text x="532" y="140" font-size="10.5" fill="#334155">보잉 (bowing)</text>
        <text x="532" y="158" font-size="10.5" fill="#334155">테이퍼링</text>
        <text x="532" y="176" font-size="10.5" fill="#334155">하부 notching</text>
        <text x="532" y="196" font-size="10.5" fill="#334155">Bosch: scallop</text>

        <rect x="528" y="214" width="128" height="66" rx="8" fill="#eef4fb" stroke="#d3e0ee" stroke-width="1"/>
        <text x="592" y="233" font-size="11.5" font-weight="bold" fill="#1e3a8a" text-anchor="middle">극저온 식각</text>
        <text x="592" y="251" font-size="11" fill="#334155" text-anchor="middle">≤ −100 °C</text>
        <text x="592" y="268" font-size="9.5" fill="#334155" text-anchor="middle">SiOₓF_y 패시베이션</text>

        <text x="370" y="272" font-size="10.5" font-weight="bold" fill="#b45309">AR 50:1 → 하단 도달 Flux 2.5%</text>
      </svg>
    `,
    tradeoff: "극저온 식각은 −100°C 이하에서 SiOₓFᵧ 측벽 패시베이션을 형성해 Bosch 공정의 scalloping·notching 없이 매끄러운 수직 측벽을 얻지만, 공정이 온도·O₂ 유량에 매우 민감해 윈도우가 좁다. HAR 홀에서 깊이가 깊어질수록 중성종·이온 플럭스가 줄어 ARDE(RIE lag)로 식각 속도가 떨어지므로, 폭이 다른 구조의 동시 식각에서는 시간·가스·압력의 정밀 제어가 필요하다.",
    metrics: [
      { label: "AR 50:1 실린더 하단 도달 플럭스", value: "2.5%" },
      { label: "극저온 식각 온도", value: "≤ −100 °C" },
      { label: "ARDE lag 예시 (제어 전)", value: "−10%" },
      { label: "ARDE 연구 트렌치 폭", value: "2.5–100 µm" }
    ],
    paperNote: "Kyongnam Kim의 2024 리뷰는 서로 다른 폭의 Si 트렌치에서 식각 속도가 폭에 따라 달라지는 ARDE(RIE lag)를 정리하고, 폭 2.5–100 µm 범위에서 정상 lag(−10%)·제거·역 lag가 공정 조건으로 제어될 수 있음을 보였다. 또한 AR 50:1 실린더에서는 유입 플럭스의 2.5%만 하단에 도달하며, −100°C 이하 극저온 식각은 SiOₓFᵧ 측벽 패시베이션으로 Bosch의 scalloping·notching을 줄이는 대안이라고 설명한다.",
    paper: {
      title: "Cryogenic Etching in Advanced Electronics Manufacturing: Applications and Challenges",
      meta: "Kyongnam Kim · Applied Science and Convergence Technology 33(5):108–116 · 2024.09.30 · Open Access",
      links: [
        { label: "DOI · 10.5757/ASCT.2024.33.5.108", url: "https://doi.org/10.5757/ASCT.2024.33.5.108" },
        { label: "무료 원문 (e-ASCT) ↗", url: "https://www.e-asct.org/journal/view.html?doi=10.5757/ASCT.2024.33.5.108" }
      ]
    }
  },

  "Deposition & Ion Implantation": {
    subtitle: "CVD 한계 vs ALD 자기제한적 Step Coverage & 이온주입 채널링·어닐링",
    svg: `
      <svg viewBox="0 0 680 300" role="img" aria-label="CVD 오버행과 ALD 등각 스텝 커버리지 단면 비교, 그리고 이온주입 7도 틸트와 어닐링 개념도">
        <!-- 좌측 패널: CVD vs ALD -->
        <rect x="10" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="24" y="34" font-size="15" font-weight="bold" fill="#1e293b">① CVD 오버행 vs ALD 등각 코팅</text>

        <text x="94" y="56" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle">CVD</text>
        <rect x="24" y="90" width="140" height="118" fill="#dbeafe" stroke="#94a3b8" stroke-width="1.3"/>
        <rect x="72" y="90" width="44" height="100" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
        <rect x="24" y="80" width="48" height="9" fill="#94a3b8"/>
        <rect x="116" y="80" width="48" height="9" fill="#94a3b8"/>
        <path d="M72 90 L86 90 L72 108 Z" fill="#94a3b8"/>
        <path d="M116 90 L102 90 L116 108 Z" fill="#94a3b8"/>
        <rect x="72" y="184" width="44" height="6" fill="#cbd5e1"/>
        <rect x="72" y="90" width="3" height="94" fill="#cbd5e1"/>
        <rect x="113" y="90" width="3" height="94" fill="#cbd5e1"/>
        <text x="94" y="66" font-size="10" fill="#b45309" text-anchor="middle">오버행</text>

        <text x="246" y="56" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle">ALD</text>
        <rect x="176" y="90" width="140" height="118" fill="#dbeafe" stroke="#94a3b8" stroke-width="1.3"/>
        <rect x="224" y="90" width="44" height="100" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
        <rect x="176" y="84" width="48" height="6" fill="#a5b4fc" stroke="#6366f1" stroke-width="0.8"/>
        <rect x="268" y="84" width="48" height="6" fill="#a5b4fc" stroke="#6366f1" stroke-width="0.8"/>
        <rect x="224" y="90" width="6" height="100" fill="#a5b4fc" stroke="#6366f1" stroke-width="0.8"/>
        <rect x="262" y="90" width="6" height="100" fill="#a5b4fc" stroke="#6366f1" stroke-width="0.8"/>
        <rect x="224" y="184" width="44" height="6" fill="#a5b4fc" stroke="#6366f1" stroke-width="0.8"/>
        <text x="246" y="66" font-size="10" fill="#1e40af" text-anchor="middle">등각 (conformal)</text>

        <text x="24" y="230" font-size="11" fill="#334155">CVD: 상부 과도 증착 → 입구 막힘·보이드</text>
        <text x="24" y="250" font-size="11" fill="#334155">ALD: 1 cycle = 자기제한 표면 반응</text>
        <text x="24" y="270" font-size="10.5" fill="#64748b">전구체 → 퍼지 → 반응 → 퍼지 (원자층 두께)</text>

        <!-- 우측 패널: 이온주입 -->
        <rect x="350" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="364" y="34" font-size="15" font-weight="bold" fill="#1e293b">② 이온주입: 채널링 · 어닐링</text>
        <text x="364" y="58" font-size="12" font-weight="bold" fill="#1e40af">7° tilt (100) Si — random 방향</text>

        <rect x="388" y="130" width="164" height="100" rx="2" fill="#dbeafe" stroke="#94a3b8" stroke-width="1.3"/>
        <path d="M410 130 V230 M440 130 V230 M470 130 V230 M500 130 V230 M530 130 V230" stroke="#93c5fd" stroke-width="1.1" stroke-dasharray="3 3"/>
        <path d="M382 80 L418 130" stroke="#2563eb" stroke-width="2.4"/>
        <path d="M418 130 l-8 -2 l5 -6 z" fill="#2563eb"/>
        <path d="M404 80 L440 130" stroke="#60a5fa" stroke-width="1.8"/>
        <path d="M440 130 l-8 -2 l5 -6 z" fill="#60a5fa"/>
        <text x="396" y="222" font-size="10" fill="#475569">Si (100)</text>
        <text x="382" y="74" font-size="10" fill="#1e40af">이온빔</text>
        <circle cx="433" cy="146" r="2.4" fill="#ef4444"/>
        <circle cx="457" cy="158" r="2.4" fill="#ef4444"/>
        <circle cx="447" cy="178" r="2.4" fill="#ef4444"/>
        <circle cx="426" cy="196" r="2.4" fill="#ef4444"/>
        <path d="M470 146 V204" stroke="#b91c1c" stroke-width="1.3" stroke-dasharray="3 3"/>
        <text x="476" y="206" font-size="9.5" fill="#b91c1c">channeling tail</text>

        <text x="560" y="96" font-size="11" fill="#334155">에너지 ↑</text>
        <text x="560" y="112" font-size="11" fill="#334155">→ 깊이 ↑</text>
        <text x="560" y="134" font-size="11" fill="#334155">도즈 ↑</text>
        <text x="560" y="150" font-size="11" fill="#334155">→ 농도 ↑</text>
        <text x="560" y="174" font-size="11" font-weight="bold" fill="#b91c1c">0°: 채널링</text>
        <text x="560" y="192" font-size="11" font-weight="bold" fill="#1e40af">7°: 억제</text>

        <rect x="364" y="242" width="290" height="40" rx="8" fill="#eef4fb" stroke="#d3e0ee" stroke-width="1"/>
        <text x="376" y="258" font-size="11" font-weight="bold" fill="#1e3a8a">어닐링: 격자 손상 회복 + 도펀트 활성화</text>
        <text x="376" y="274" font-size="10.5" fill="#334155">RTP 100–200 °C/s · 550→1050 °C 2단계 예</text>
      </svg>
    `,
    tradeoff: "ALD는 자기제한 반응으로 고종횡비 구조에도 원자층 단위 등각 코팅을 주지만, 1사이클당 두께가 작아 처리량이 낮고 전구체 비용이 높다. 이온주입은 에너지·도즈로 깊이와 농도를 독립 제어할 수 있지만, (100) Si 채널링과 격자 손상이 생기므로 7° 틸트와 어닐링(RTP)이 필요하며, 어닐링 과정의 확산이 접합 깊이를 키울 수 있다.",
    metrics: [
      { label: "ALD 시뮬레이션 Knudsen 수 범위", value: "10⁶ – 10⁻⁶" },
      { label: "ALD 채널 높이 / 압력 범위", value: "10⁻⁸–10⁻² m / 10⁻²–10⁴ Pa" },
      { label: "이온주입 회피 틸트 (100 Si)", value: "7°" },
      { label: "RTP 승온 속도", value: "100–200 °C/s" }
    ],
    paperNote: "Gonsalves 등(PCCP 2024)은 lateral HAR 채널에서 Knudsen 수 10⁶–10⁻⁶(자유분자류→연속류)을 Diffusion-Reaction 모델로 시뮬레이션해, 자유분자류에서는 일정 총노출(10 Pa·s, 523 K)에서 포화 프로파일이 채널 높이·압력에 무관하지만, 연속류로 갈수록 침투 깊이가 줄고 흡착 전선 경사가 커진다고 보고했다. 이온주입은 (100) Si에서 7° 틸트로 채널링을 억제하고, RTP(100–200°C/s)로 격자 손상 회복과 도펀트 활성화를 진행한다.",
    paper: {
      title: "Simulated conformality of atomic layer deposition in lateral channels: the impact of the Knudsen number on the saturation profile characteristics",
      meta: "Christine Gonsalves, Jorge A. Velasco, Jihong Yim, Jänis Järvilehto, Ville Vuorinen, Riikka L. Puurunen · Phys. Chem. Chem. Phys. 26:28431–28448 · 2024.11.20",
      links: [
        { label: "DOI · 10.1039/D4CP00131A", url: "https://doi.org/10.1039/D4CP00131A" },
        { label: "RSC 원문 ↗", url: "https://pubs.rsc.org/en/content/articlelanding/2024/cp/d4cp00131a" },
        { label: "참고: 이온주입 7° 틸트 (IIT 1999)", url: "https://doi.org/10.1109/IIT.1999.812068" }
      ]
    }
  },

  "Metallization": {
    subtitle: "배선 미세화 · 일렉트로마이그레이션(Black's Equation) · Cu → Co/Ru 전환",
    svg: `
      <svg viewBox="0 0 680 300" role="img" aria-label="Cu 다마신 배선 단면과 일렉트로마이그레이션 보이드·힐록, Black 방정식 및 Cu 대비 Co·Ru 대체 금속 비교 개념도">
        <!-- 좌측 패널: Cu 다마신 -->
        <rect x="10" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="24" y="34" font-size="15" font-weight="bold" fill="#1e293b">① Cu 다마신 단면 (배리어·Cu·CMP)</text>

        <text x="30" y="66" font-size="10.5" fill="#475569">ILD (low-k)</text>
        <text x="170" y="66" font-size="10.5" font-weight="bold" fill="#b91c1c" text-anchor="middle">Cu (CMP 후)</text>
        <text x="306" y="66" font-size="10" fill="#475569" text-anchor="end">배리어·라이너</text>

        <rect x="30" y="76" width="280" height="120" rx="3" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.3"/>
        <rect x="120" y="76" width="100" height="100" fill="#f8fafc"/>
        <rect x="124" y="76" width="92" height="98" fill="#fca5a5" stroke="#ef4444" stroke-width="1.2"/>
        <path d="M120 76 V176 H220 V76" fill="none" stroke="#64748b" stroke-width="4.5"/>
        <path d="M125 78 V171 H215 V78" fill="none" stroke="#f59e0b" stroke-width="2"/>
        <text x="170" y="130" font-size="14" font-weight="bold" fill="#7f1d1d" text-anchor="middle">Cu</text>
        <text x="62" y="140" font-size="11" fill="#475569">ILD</text>

        <circle cx="34" cy="222" r="5" fill="#64748b"/>
        <text x="46" y="226" font-size="11" fill="#334155">TaN 배리어: Cu 확산 차단</text>
        <circle cx="34" cy="244" r="5" fill="#f59e0b"/>
        <text x="46" y="248" font-size="11" fill="#334155">Co 라이너: 접착력·EM 수명 개선</text>
        <circle cx="34" cy="266" r="5" fill="#fca5a5" stroke="#ef4444" stroke-width="1"/>
        <text x="46" y="270" font-size="11" fill="#334155">Cu 도금 → CMP로 표면 평탄화</text>

        <!-- 우측 패널: EM & Cu→Co/Ru -->
        <rect x="350" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="364" y="34" font-size="15" font-weight="bold" fill="#1e293b">② EM 보이드 &amp; Cu → Co/Ru</text>

        <text x="480" y="56" font-size="10.5" fill="#475569" text-anchor="middle">e⁻ 흐름 ← (전자풍)</text>
        <rect x="380" y="66" width="200" height="28" rx="2" fill="#fca5a5" stroke="#ef4444" stroke-width="1.3"/>
        <circle cx="412" cy="80" r="9" fill="#f8fafc" stroke="#b91c1c" stroke-width="1.6"/>
        <path d="M548 66 Q556 54 564 66 Z" fill="#fca5a5" stroke="#b91c1c" stroke-width="1.4"/>
        <text x="388" y="110" font-size="10.5" font-weight="bold" fill="#b91c1c">보이드 (open)</text>
        <text x="560" y="110" font-size="10.5" font-weight="bold" fill="#b91c1c" text-anchor="middle">힐록 (short)</text>

        <rect x="364" y="122" width="290" height="58" rx="8" fill="#eef4fb" stroke="#d3e0ee" stroke-width="1"/>
        <text x="509" y="145" font-size="12.5" font-weight="bold" fill="#1e3a8a" text-anchor="middle">Black: MTTF = A · J⁻ⁿ · exp(Ea / kT)</text>
        <text x="509" y="165" font-size="10.5" fill="#334155" text-anchor="middle">n = 1.5 (10⁵–10⁶) / 2 / 4–5 (≥10⁶ A/cm²)</text>

        <text x="364" y="204" font-size="12" font-weight="bold" fill="#334155">Cu → Co / Ru 대체 포인트</text>
        <text x="364" y="226" font-size="11" fill="#7f1d1d">Cu: 1.68 µΩ·cm · λ 40.7 nm</text>
        <text x="364" y="246" font-size="11" fill="#b45309">Co: 5.1 µΩ·cm · λ 9.4 nm</text>
        <text x="364" y="266" font-size="11" fill="#1d4ed8">Ru: 5.7 µΩ·cm · λ 6.7 nm</text>
        <text x="364" y="284" font-size="9.5" fill="#64748b">배리어·라이너 최소 2–3 nm → Ru 배리어리스 유리</text>
      </svg>
    `,
    tradeoff: "Cu는 낮은 벌크 비저항으로 배선을 지배해 왔지만, 12–15 nm 선폭에서는 표면·입계 산란이 커지고 확산 방지를 위한 TaN/Co 배리어·라이너(2–3 nm 이하로 줄이기 어려움)가 단면적을 잠식해 유효 저항이 급증한다. Ru·Co는 벌크 비저항이 Cu보다 3배 이상 높지만 평균자유행로가 짧아(Co 9.4 nm, Ru 6.7 nm vs Cu 40.7 nm) 미세 선폭에서 저항 스케일링이 완만하고, Ru는 배리어리스 통합으로 실효 저항·EM 수명을 개선할 수 있다.",
    metrics: [
      { label: "Cu 벌크 비저항 / 평균자유행로", value: "1.68 µΩ·cm / 40.7 nm" },
      { label: "Co / Ru 벌크 비저항", value: "5.1 / 5.7 µΩ·cm" },
      { label: "Co / Ru 평균자유행로 λ", value: "9.4 / 6.7 nm" },
      { label: "배리어·라이너 최소 두께", value: "2–3 nm" }
    ],
    paperNote: "Cheng 등(Electronics 2025)은 Black 방정식 t_MTTF = A·J⁻ⁿ·exp(Ea/kBT)를 정리하며, 전류밀도 구간에 따라 n = 1.5(10⁵–10⁶ A/cm²), 2(5×10⁵–2.8×10⁶), 4–5(10⁶–2×10⁶ A/cm²)로 보고된 문헌을 비교했다. Cu는 동일 EM 수명 조건에서 Al의 약 5배 전류밀도를 견디고, 10 K 온도 상승 시 같은 MTTF를 유지하려면 전류를 50% 이상 줄여야 한다. Soulié 등(arXiv 2024)은 Cu 배리어·라이너 2–3 nm 한계와 Co(ρ₀ 5.1 µΩ·cm, λ 9.4 nm)·Ru(5.7 µΩ·cm, 6.7 nm)의 대체 기준을 제시한다.",
    paper: {
      title: "Electromigration Failures in Integrated Circuits: A Review of Physics-Based Models and Analytical Methods",
      meta: "Ping Cheng, Ling-Feng Mao, Wen-Hao Shen, Yu-Ling Yan · Electronics 14(15):3151 · 2025.08.07 · Open Access",
      links: [
        { label: "DOI · 10.3390/electronics14153151", url: "https://doi.org/10.3390/electronics14153151" },
        { label: "MDPI Open Access ↗", url: "https://www.mdpi.com/2079-9292/14/15/3151" },
        { label: "arXiv · Selecting Alternative Metals (2024)", url: "https://arxiv.org/abs/2406.09106" }
      ]
    }
  },

  "Electrical Die Sorting": {
    subtitle: "웨이퍼 맵 결함 패턴 분류(WM-811K) & 수율(Yield) 분석",
    svg: `
      <svg viewBox="0 0 680 300" role="img" aria-label="프로브 카드가 웨이퍼 다이에 접촉해 전기 검사하는 개념도와 웨이퍼 맵 결함 패턴 유형 및 패스 페일 분류 개념도">
        <defs>
          <clipPath id="waferClipEds"><circle cx="100" cy="155" r="72"/></clipPath>
        </defs>
        <!-- 좌측 패널: 프로브 카드 -->
        <rect x="10" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="24" y="34" font-size="15" font-weight="bold" fill="#1e293b">① 프로브 카드 → 다이 전기 검사</text>

        <rect x="44" y="36" width="112" height="24" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/>
        <text x="100" y="52" font-size="11" font-weight="bold" fill="#334155" text-anchor="middle">프로브 카드</text>
        <circle cx="100" cy="155" r="74" fill="#eef2f7" stroke="#94a3b8" stroke-width="1.5"/>
        <g clip-path="url(#waferClipEds)">
          <rect x="30" y="80" width="140" height="150" fill="#dbeafe"/>
          <path d="M30 98 H170 M30 116 H170 M30 134 H170 M30 152 H170 M30 170 H170 M30 188 H170 M30 206 H170 M30 224 H170" stroke="#cbd5e1" stroke-width="1"/>
          <path d="M48 80 V230 M66 80 V230 M84 80 V230 M102 80 V230 M120 80 V230 M138 80 V230 M156 80 V230" stroke="#cbd5e1" stroke-width="1"/>
          <rect x="84" y="98" width="16" height="16" fill="#fecaca" stroke="#ef4444" stroke-width="0.8"/>
          <rect x="120" y="152" width="16" height="16" fill="#fecaca" stroke="#ef4444" stroke-width="0.8"/>
          <rect x="66" y="170" width="16" height="16" fill="#fecaca" stroke="#ef4444" stroke-width="0.8"/>
          <rect x="102" y="134" width="16" height="16" fill="#bbf7d0" stroke="#22c55e" stroke-width="0.8"/>
        </g>
        <path d="M80 60 L89 100 M100 60 L95 100 M120 60 L101 100" stroke="#475569" stroke-width="1.5"/>
        <circle cx="89" cy="100" r="2.4" fill="#2563eb"/>
        <circle cx="95" cy="100" r="2.4" fill="#2563eb"/>
        <circle cx="101" cy="100" r="2.4" fill="#2563eb"/>
        <text x="100" y="236" font-size="10" fill="#64748b" text-anchor="middle">웨이퍼 (다이 그리드)</text>

        <rect x="188" y="44" width="128" height="34" rx="6" fill="#eef4fb" stroke="#d3e0ee" stroke-width="1"/>
        <text x="252" y="58" font-size="10.5" font-weight="bold" fill="#1e3a8a" text-anchor="middle">테스터 · 프로버</text>
        <text x="252" y="72" font-size="9.5" fill="#475569" text-anchor="middle">전기 신호 인가</text>

        <text x="188" y="108" font-size="10.5" fill="#334155">① 웨이퍼 정렬</text>
        <text x="188" y="130" font-size="10.5" fill="#334155">② 프로브 접촉</text>
        <text x="188" y="152" font-size="10.5" fill="#334155">③ Pass/Fail 판정</text>
        <text x="188" y="174" font-size="10.5" fill="#334155">④ 웨이퍼 맵 작성</text>
        <text x="188" y="196" font-size="10.5" font-weight="bold" fill="#1e40af">⑤ 수율 계산</text>
        <text x="188" y="222" font-size="9.5" fill="#b45309">프로브 접촉 불량 ≠</text>
        <text x="188" y="236" font-size="9.5" fill="#b45309">실제 소자 불량</text>

        <text x="24" y="264" font-size="10.5" fill="#1e40af">수율 = 양품 다이 ÷ 전체 다이 수</text>

        <!-- 우측 패널: 웨이퍼 맵 패턴 -->
        <rect x="350" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="364" y="34" font-size="15" font-weight="bold" fill="#1e293b">② 웨이퍼 맵 결함 패턴 (WM-811K)</text>

        <circle cx="398" cy="78" r="27" fill="#e8eef7" stroke="#94a3b8" stroke-width="1.3"/>
        <g fill="#ef4444">
          <rect x="389" y="69" width="5" height="5"/><rect x="396" y="69" width="5" height="5"/><rect x="403" y="69" width="5" height="5"/>
          <rect x="389" y="76" width="5" height="5"/><rect x="396" y="76" width="5" height="5"/><rect x="403" y="76" width="5" height="5"/>
          <rect x="389" y="83" width="5" height="5"/><rect x="396" y="83" width="5" height="5"/><rect x="403" y="83" width="5" height="5"/>
        </g>
        <text x="398" y="120" font-size="10" fill="#334155" text-anchor="middle">Center</text>

        <circle cx="469" cy="78" r="27" fill="#e8eef7" stroke="#94a3b8" stroke-width="1.3"/>
        <g fill="#ef4444">
          <rect x="466" y="62" width="5" height="5"/><rect x="478" y="66" width="5" height="5"/><rect x="482" y="76" width="5" height="5"/>
          <rect x="478" y="86" width="5" height="5"/><rect x="466" y="90" width="5" height="5"/><rect x="455" y="86" width="5" height="5"/>
          <rect x="452" y="76" width="5" height="5"/><rect x="455" y="66" width="5" height="5"/>
        </g>
        <text x="469" y="120" font-size="10" fill="#334155" text-anchor="middle">Donut</text>

        <circle cx="540" cy="78" r="27" fill="#e8eef7" stroke="#94a3b8" stroke-width="1.3"/>
        <g fill="#ef4444">
          <rect x="537" y="52" width="5" height="5"/><rect x="556" y="58" width="5" height="5"/><rect x="564" y="76" width="5" height="5"/>
          <rect x="556" y="94" width="5" height="5"/><rect x="537" y="100" width="5" height="5"/><rect x="518" y="94" width="5" height="5"/>
          <rect x="510" y="76" width="5" height="5"/><rect x="518" y="58" width="5" height="5"/>
        </g>
        <text x="540" y="120" font-size="10" fill="#334155" text-anchor="middle">Edge-Ring</text>

        <circle cx="611" cy="78" r="27" fill="#e8eef7" stroke="#94a3b8" stroke-width="1.3"/>
        <g fill="#ef4444">
          <rect x="592" y="60" width="5" height="5"/><rect x="598" y="66" width="5" height="5"/><rect x="604" y="72" width="5" height="5"/>
          <rect x="610" y="78" width="5" height="5"/><rect x="616" y="84" width="5" height="5"/><rect x="622" y="90" width="5" height="5"/>
          <rect x="626" y="95" width="5" height="5"/>
        </g>
        <text x="611" y="120" font-size="10" fill="#334155" text-anchor="middle">Scratch</text>

        <rect x="364" y="134" width="290" height="66" rx="8" fill="#eef4fb" stroke="#d3e0ee" stroke-width="1"/>
        <circle cx="378" cy="152" r="4" fill="#22c55e"/>
        <text x="386" y="156" font-size="10.5" fill="#334155">양품(Pass)</text>
        <circle cx="466" cy="152" r="4" fill="#ef4444"/>
        <text x="474" y="156" font-size="10.5" fill="#334155">불량(Fail) → 패턴 분류</text>
        <text x="376" y="176" font-size="10.5" fill="#1e3a8a">WM-811K: 811,457장 · 라벨 172,950장 (21.3%)</text>
        <text x="376" y="192" font-size="10.5" fill="#334155">CNN 정확도 98% · F1 89.5% (Shin &amp; Yoo)</text>

        <text x="364" y="226" font-size="11" font-weight="bold" fill="#334155">패턴 → 원인 공정·장비 추적 → 수율 분석</text>
        <text x="364" y="250" font-size="10.5" fill="#64748b">WM-811K: 46,293 lots · 결함 패턴 9종</text>
        <text x="364" y="272" font-size="10.5" fill="#64748b">Clustered(중심·가장자리) → 입자·식각 불균일</text>
        <text x="364" y="286" font-size="9.5" fill="#64748b">Source: Wang et al. (Appl. Sci. 2023) · Shin &amp; Yoo (Sensors 2023)</text>
      </svg>
    `,
    tradeoff: "웨이퍼 맵 패턴 분류는 불량 원인 공정·장비를 빠르게 좁혀 수율 개선에 바로 쓰이지만, WM-811K처럼 라벨링된 맵은 전체의 21.3%(172,950/811,457)에 불과해 지도학습은 라벨 부족에 취약하다. CNN은 정확도를 높이지만 연산·메모리 부담이 커서 양산 테스트 환경에서는 경량 모델과 저라벨 학습(대조학습·프로토타입 네트워크)이 필요하다.",
    metrics: [
      { label: "WM-811K 총 웨이퍼 맵", value: "811,457장" },
      { label: "전문가 라벨링 맵", value: "172,950장 (21.3%)" },
      { label: "WM-811K 결함 패턴 클래스", value: "9종" },
      { label: "경량 CNN 정확도 / F1", value: "98% / 89.5%" }
    ],
    paperNote: "Wang 등(Appl. Sci. 2023)은 WM-811K가 46,293개 로트에서 수집한 811,457장의 웨이퍼 맵으로 구성되며 전문가가 라벨링한 것은 172,950장(약 21.3%), 결함 유형은 9종(시스템 패턴 8종 + none)이라고 명시하고, 라벨이 적은 조건에서 모멘텀 대조학습+프로토타입 네트워크로 분류 성능을 높였다. Shin & Yoo(Sensors 2023)는 9개 패턴에 대해 MobileNetV3 기반 분류기가 ResNet 대비 파라미터 7.5분의 1, 학습 7.2배·추론 4.9배 빠르면서 정확도 98%·F1 89.5%를 달성했다고 보고했다.",
    paper: {
      title: "A Momentum Contrastive Learning Framework for Low-Data Wafer Defect Classification in Semiconductor Manufacturing",
      meta: "Yi Wang, Dong Ni, Zhenyu Huang · Applied Sciences 13(10):5894 · 2023.05.10 · Open Access",
      links: [
        { label: "DOI · 10.3390/app13105894", url: "https://doi.org/10.3390/app13105894" },
        { label: "MDPI Open Access ↗", url: "https://www.mdpi.com/2076-3417/13/10/5894" },
        { label: "참고: Shin & Yoo (Sensors 2023) PMC", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9960339/" },
        { label: "서베이 arXiv:2310.10705", url: "https://arxiv.org/abs/2310.10705" }
      ]
    }
  },

  "Packaging": {
    subtitle: "HBM 3D 적층 — Micro-bump vs Cu-Cu Hybrid Bonding & Warpage/열관리",
    svg: `
      <svg viewBox="0 0 680 300" role="img" aria-label="HBM 3D 적층의 베이스 다이와 TSV·마이크로 범프 구조, 그리고 마이크로 범프와 구리-구리 하이브리드 본딩 비교 개념도">
        <!-- 좌측 패널: HBM 3D 적층 -->
        <rect x="10" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="24" y="34" font-size="15" font-weight="bold" fill="#1e293b">① HBM 3D 적층 (Base Die + TSV)</text>

        <rect x="100" y="56" width="140" height="28" rx="2" fill="#c7d2fe" stroke="#6366f1" stroke-width="1.3"/>
        <rect x="100" y="90" width="140" height="28" rx="2" fill="#c7d2fe" stroke="#6366f1" stroke-width="1.3"/>
        <rect x="100" y="124" width="140" height="28" rx="2" fill="#c7d2fe" stroke="#6366f1" stroke-width="1.3"/>
        <text x="170" y="74" font-size="10.5" fill="#1e3a8a" text-anchor="middle">DRAM</text>
        <text x="170" y="108" font-size="10.5" fill="#1e3a8a" text-anchor="middle">DRAM</text>
        <text x="170" y="142" font-size="10.5" fill="#1e3a8a" text-anchor="middle">DRAM</text>

        <path d="M122 56 V198 M146 56 V198 M196 56 V198 M220 56 V198" stroke="#ef4444" stroke-width="1.6"/>
        <text x="24" y="100" font-size="10.5" font-weight="bold" fill="#b91c1c">TSV</text>
        <path d="M52 96 L120 96" stroke="#b91c1c" stroke-width="0.9" stroke-dasharray="3 2"/>

        <g fill="#94a3b8">
          <circle cx="122" cy="87" r="2.6"/><circle cx="146" cy="87" r="2.6"/><circle cx="170" cy="87" r="2.6"/><circle cx="196" cy="87" r="2.6"/><circle cx="220" cy="87" r="2.6"/>
          <circle cx="122" cy="121" r="2.6"/><circle cx="146" cy="121" r="2.6"/><circle cx="170" cy="121" r="2.6"/><circle cx="196" cy="121" r="2.6"/><circle cx="220" cy="121" r="2.6"/>
        </g>

        <rect x="100" y="164" width="140" height="34" rx="2" fill="#fde68a" stroke="#f59e0b" stroke-width="1.3"/>
        <text x="170" y="185" font-size="10.5" font-weight="bold" fill="#78350f" text-anchor="middle">Base Die (Logic)</text>
        <g fill="#94a3b8">
          <circle cx="116" cy="204" r="3"/><circle cx="140" cy="204" r="3"/><circle cx="170" cy="204" r="3"/><circle cx="200" cy="204" r="3"/><circle cx="224" cy="204" r="3"/>
          <circle cx="122" cy="158" r="2.6"/><circle cx="146" cy="158" r="2.6"/><circle cx="170" cy="158" r="2.6"/><circle cx="196" cy="158" r="2.6"/><circle cx="220" cy="158" r="2.6"/>
        </g>
        <rect x="80" y="210" width="180" height="20" rx="2" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.2"/>
        <text x="170" y="224" font-size="9.5" fill="#475569" text-anchor="middle">Substrate / Interposer</text>

        <text x="24" y="256" font-size="10.5" fill="#334155">TSV: 실리콘 관통 수직 배선</text>
        <text x="24" y="273" font-size="10.5" fill="#334155">Micro-bump: 층간 솔더 범프 접합</text>
        <text x="24" y="287" font-size="9.5" fill="#b45309">스택 내부 열 축적 → 열저항 ↑</text>

        <!-- 우측 패널: Micro-bump vs Hybrid Bonding -->
        <rect x="350" y="10" width="320" height="280" rx="12" fill="#f8fafc" stroke="#dce5ee" stroke-width="1.5"/>
        <text x="364" y="34" font-size="15" font-weight="bold" fill="#1e293b">② Micro-bump vs Cu-Cu Hybrid Bonding</text>

        <rect x="376" y="56" width="116" height="22" rx="2" fill="#c7d2fe" stroke="#6366f1" stroke-width="1.2"/>
        <rect x="376" y="118" width="116" height="22" rx="2" fill="#c7d2fe" stroke="#6366f1" stroke-width="1.2"/>
        <rect x="376" y="78" width="116" height="40" fill="#fef3c7"/>
        <ellipse cx="400" cy="98" rx="9" ry="11" fill="#fca5a5" stroke="#ef4444" stroke-width="1.2"/>
        <ellipse cx="434" cy="98" rx="9" ry="11" fill="#fca5a5" stroke="#ef4444" stroke-width="1.2"/>
        <ellipse cx="468" cy="98" rx="9" ry="11" fill="#fca5a5" stroke="#ef4444" stroke-width="1.2"/>
        <text x="434" y="162" font-size="11" font-weight="bold" fill="#1e3a8a" text-anchor="middle">Micro-bump</text>
        <text x="434" y="178" font-size="9.5" fill="#475569" text-anchor="middle">솔더 범프 + 언더필</text>
        <text x="434" y="194" font-size="9.5" fill="#475569" text-anchor="middle">피치 제한 · 계면 열저항 ↑</text>

        <rect x="528" y="56" width="116" height="22" rx="2" fill="#c7d2fe" stroke="#6366f1" stroke-width="1.2"/>
        <rect x="528" y="118" width="116" height="22" rx="2" fill="#c7d2fe" stroke="#6366f1" stroke-width="1.2"/>
        <rect x="528" y="78" width="116" height="40" fill="#e2e8f0"/>
        <rect x="540" y="78" width="22" height="20" fill="#fca5a5" stroke="#ef4444" stroke-width="1.2"/>
        <rect x="573" y="78" width="22" height="20" fill="#fca5a5" stroke="#ef4444" stroke-width="1.2"/>
        <rect x="606" y="78" width="22" height="20" fill="#fca5a5" stroke="#ef4444" stroke-width="1.2"/>
        <rect x="540" y="98" width="22" height="20" fill="#fca5a5" stroke="#ef4444" stroke-width="1.2"/>
        <rect x="573" y="98" width="22" height="20" fill="#fca5a5" stroke="#ef4444" stroke-width="1.2"/>
        <rect x="606" y="98" width="22" height="20" fill="#fca5a5" stroke="#ef4444" stroke-width="1.2"/>
        <text x="586" y="162" font-size="11" font-weight="bold" fill="#1e3a8a" text-anchor="middle">Hybrid Bonding</text>
        <text x="586" y="178" font-size="9.5" fill="#475569" text-anchor="middle">Cu-Cu 직접 접합 · 피치 ↓</text>
        <text x="586" y="194" font-size="9.5" fill="#475569" text-anchor="middle">계면 열저항 ↓</text>

        <text x="364" y="224" font-size="10.5" font-weight="bold" fill="#1e40af">HyB: 열저항 −22.8% (8-Hi) ~ −47% (16-Hi)</text>
        <text x="364" y="244" font-size="10.5" fill="#334155">스택 높이 −15%↑ · 수직 열전도 최대 3×</text>
        <text x="364" y="264" font-size="10.5" fill="#334155">Warpage: Cu/Si CTE 차이 → Cu 돌출·박리</text>
        <text x="364" y="284" font-size="10.5" fill="#334155">CMP: roughness &lt; 2 nm · dishing &lt; 5 nm</text>
      </svg>
    `,
    tradeoff: "Hybrid Bonding은 Micro-bump와 언더필을 Cu-Cu 직접 접합으로 바꿔 계면 열저항을 22.8%(8-Hi)~47%(16-Hi) 낮추고 스택 높이를 15% 이상 줄이지만, CMP 평탄도(roughness <2 nm, dishing <5 nm)와 표면 청정도·저온 본딩 조건을 동시에 만족해야 한다. Cu와 SiCN/유전체의 CTE 불일치는 Cu 돌출·박리·warpage를 유발하므로, Cu 커버리지 20% 이상과 열처리·구조 설계(staggered stack 등)를 함께 최적화해야 한다.",
    metrics: [
      { label: "HyB 열저항 감소 (vs Micro-bump)", value: "22.8% (8-Hi) ~ 47% (16-Hi)" },
      { label: "HyB 스택 높이 감소", value: "15% 이상" },
      { label: "CMP 요구 roughness / dishing", value: "< 2 nm / < 5 nm" },
      { label: "Cu 커버리지 임계값", value: "≥ 20%" }
    ],
    paperNote: "Lee 등(Electronics 2025)의 리뷰는 Hybrid Bonding에서 Cu 패드 밀도·계면·기계적 처리를 최적화하면 junction-to-junction 열저항이 22.8–47% 줄고 수직 열전도는 최대 3배, 스택 높이는 15% 이상 줄어든다고 정리했다. CMP는 Cu roughness <2 nm·dishing <5 nm를 요구하며(>10 nm면 저온 Cu-Cu 접합에서 보이드, >400°C에서 dishing <5 nm면 박리 위험), Cu 커버리지 20% 이상이 열·응력·신뢰성 균형의 임계값이다. CTE 불일치는 Cu 돌출(protrusion <5 nm로 CMP 제어)·박리·warpage로 이어진다.",
    paper: {
      title: "Thermal Issues Related to Hybrid Bonding of 3D-Stacked High Bandwidth Memory: A Comprehensive Review",
      meta: "Seung-Hoon Lee, Su-Jong Kim, Ji-Su Lee, Seok-Ho Rhi · Electronics 14(13):2682 · 2025.07.02 · Open Access",
      links: [
        { label: "DOI · 10.3390/electronics14132682", url: "https://doi.org/10.3390/electronics14132682" },
        { label: "MDPI Open Access ↗", url: "https://www.mdpi.com/2079-9292/14/13/2682" }
      ]
    }
  }
};
