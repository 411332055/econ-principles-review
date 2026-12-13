export interface CheatSheetSection {
  id: string;
  chapter: string;
  title: string;
  items: {
    heading: string;
    formula?: string;
    points: string[];
  }[];
}

export const midtermCheatSheet: CheatSheetSection[] = [
  {
    id: 'cs-ch1',
    chapter: 'Ch.1 導論與比較利益（Mankiw Ch.1–2）',
    title: '機會成本與專業分工原則',
    items: [
      {
        heading: '絕對利益 vs 比較利益',
        formula: '\\text{生產 1 單位 X 的機會成本} = \\frac{\\text{放棄的 Y 產量}}{\\text{增加的 X 產量}}',
        points: [
          '絕對利益（Absolute Advantage）：用較少投入就能產出同樣數量（或同樣投入產出更多）。',
          '比較利益（Comparative Advantage）：生產該財貨的「機會成本較低」者具比較利益；貿易與分工永遠依據比較利益。',
        ],
      },
      {
        heading: '生產可能曲線（PPF）',
        points: [
          '線上代表有效率、線內代表資源未充分利用、線外目前不可及。',
          '技術進步或資源增加使 PPF 外移；機會成本遞增使 PPF 凹向原點（bowed outward）。',
        ],
      },
    ],
  },
  {
    id: 'cs-ch2',
    chapter: 'Ch.2 市場供需與均衡（Mankiw Ch.4）',
    title: '均衡價格、剩餘／短缺與曲線移動',
    items: [
      {
        heading: '點移動 vs 線移動',
        formula: 'Q_d = Q_s \\implies (P^*, Q^*)',
        points: [
          '自身價格變動 → 沿著同一條曲線「點移動」（需求量／供給量變動）。',
          '所得、相關品價格（替代品／互補品）、預期、偏好、投入成本變動 → 整條曲線「線移動」。',
        ],
      },
      {
        heading: '價格管制：剩餘與短缺',
        points: [
          '有效價格下限（\\(P_f > P^*\\)）→ \\(Q_s > Q_d\\)，產生市場剩餘（Surplus）。',
          '有效價格上限（\\(P_c < P^*\\)）→ \\(Q_d > Q_s\\)，產生市場短缺（Shortage）。',
        ],
      },
    ],
  },
  {
    id: 'cs-ch3',
    chapter: 'Ch.3 彈性與市場應用（Mankiw Ch.5）',
    title: '需求價格彈性、總支出與租稅／補貼歸宿',
    items: [
      {
        heading: '需求彈性與總支出（TE / TR）關係（期中考大題！）',
        formula: 'E_d = \\left|\\frac{\\%\\Delta Q_d}{\\%\\Delta P}\\right|, \\qquad \\frac{dTE}{dP} = Q(1 - E_d)',
        points: [
          '缺乏彈性（\\(E_d < 1\\)）：\\(P \\uparrow \\Rightarrow TE \\uparrow\\)（同向變動）。',
          '富有彈性（\\(E_d > 1\\)）：\\(P \\uparrow \\Rightarrow TE \\downarrow\\)（反向變動）。',
          '單一彈性（\\(E_d = 1\\)）：總支出達到極大值。',
        ],
      },
      {
        heading: '租稅與補貼歸宿原則',
        points: [
          '誰的彈性越「小」（越沒退路），就負擔越多的稅，也拿走越多的補貼！',
          '極端例子（期中考 #6）：房屋供給完全無彈性（\\(\\varepsilon^s = 0\\)，垂直線）時，政府發房租補貼 \\(t\\) 元，房租會恰好上漲 \\(t\\) 元，補貼全歸房東。',
        ],
      },
    ],
  },
];
