import type { ChapterData } from '../types/econ';

export const ch5Data: ChapterData = {
  id: 'ch5',
  code: 'Ch.5',
  title: '生產函數與生產成本',
  enTitle: 'The Cost of Production',
  mankiwRef: 'Mankiw Ch.13',
  badge: '期末必考核心',
  overview:
    '本章區分會計利潤與經濟利潤，並從短期「邊際報酬遞減法則」出發，推導所有短期成本曲線（TC, TFC, TVC, AC, AVC, AFC, MC）的數學與幾何關係，最後延伸至長期規模經濟。',
  terms: [
    { en: 'Explicit vs Implicit Cost', zh: '外顯成本 vs 隱藏成本', note: '實際現金支出 vs 自有資源的機會成本' },
    { en: 'Economic vs Accounting Profit', zh: '經濟利潤 vs 會計利潤', note: '經濟利潤 = TR - (外顯 + 隱藏)' },
    { en: 'Diminishing Marginal Product', zh: '邊際報酬遞減', note: '短期固定要素下，多雇員工的增量產出遞減' },
    { en: 'TC = TFC + TVC', zh: '總成本 = 總固定 + 總變動', note: 'Q=0 時 TC = TFC，TVC = 0' },
    { en: 'MC / ATC / AVC / AFC', zh: '邊際 / 平均總 / 平均變動 / 平均固定成本', note: 'MC 必從下方穿過 AVC 與 ATC 最低點' },
    { en: 'Economies / Diseconomies of Scale', zh: '規模經濟 / 規模不經濟', note: '長期平均成本 LRATC 隨產量下降 / 上升' },
  ],
  concepts: [
    {
      id: 'ch5-c1',
      title: '1. 機會成本、會計利潤與經濟利潤',
      summary: '經濟學家看重「總機會成本（外顯＋隱藏）」，會計師只記錄有實際金流的外顯成本。',
      analogy: '你辭掉年薪 60 萬的工作開咖啡店，年底帳面淨賺 50 萬：會計師恭喜你賺 50 萬，但經濟學家會拍拍你肩膀說「其實你虧了 10 萬（經濟利潤 = -10 萬），因為去上班賺更多！」',
      bullets: [
        '外顯成本（Explicit Cost）：實際掏錢支付的原料、租金、員工薪資、銀行借款利息。',
        '隱藏成本（Implicit Cost）：老闆放棄的原工作年薪、投入自有資金放棄的銀行利息、自有店面放棄的租金。',
        '正常利潤（Normal Profit）＝ 隱藏成本，也就是經濟利潤剛好為 0 時所賺到的會計利潤。',
      ],
      formula: '\\text{經濟利潤} = TR - (\\text{外顯成本} + \\text{隱藏成本}) = \\text{會計利潤} - \\text{隱藏成本}',
      walkthrough: {
        source: 'Ch.5 練習題 #3（Joe 買工廠的機會成本）',
        miniQuestion: 'Joe 用自有存款 $200,000（銀行原本年息 3%）加上銀行貸款 $200,000（年息 6%）買下工廠，問每年總機會成本？',
        mappings: [
          { clue: '銀行貸款 $200,000 × 6%（真掏錢）', symbol: '\\text{外顯成本}', value: '$12,000' },
          { clue: '自有資金 $200,000 × 3%（放棄利息）', symbol: '\\text{隱藏成本}', value: '$6,000' },
        ],
        substitutionLatex: '\\text{總機會成本} = 12,000 + 6,000 = \\$18,000',
        takeaway: '做利潤／成本題先把數字丟進「外顯（有付現金）」與「隱藏（自己資源放棄的報酬）」兩個籃子，相加絕不漏項！',
      },
      examTip: '算利息時切記區分「銀行借款利息 → 外顯成本」vs「自己存款放棄的利息 → 隱藏成本」（習題 #3、#28）。',
    },
    {
      id: 'ch5-c2',
      title: '2. 生產函數與邊際報酬遞減（短期）',
      summary: '短期內至少有一項固定要素（如廠房規模 \\(\\bar{K}\\)），只能調整變動要素（如勞工 \\(L\\)）。',
      analogy: '就像一間只有 1 台咖啡機的小店：請第 1、2 個店員出杯超快；但擠到第 8 個店員時，大家都在排隊等機器互撞，多請人的額外產量（MP）越來越少，每杯邊際成本（MC）自然飆高！',
      bullets: [
        '勞動邊際產量 \\(MP_L = \\Delta Q / \\Delta L\\) 為總產量曲線（TP）的切線斜率。',
        '邊際報酬遞減（Diminishing Marginal Product）：固定機器塞入過多員工，每位新員工帶來的額外產出遞減，TP 曲線呈凹向橫軸（concave）。',
        '成本與產量的倒數關係：\\(MC = \\Delta TVC / \\Delta Q = w / MP_L\\)，因此 \\(MP_L\\) 遞減是 \\(MC\\) 最終上升的根本原因！',
      ],
      formula: 'MC = \\frac{w}{MP_L}, \\qquad AVC = \\frac{w}{AP_L}',
      walkthrough: {
        source: 'Ch.5 練習題 #20 & #27（邊際產量與邊際成本）',
        miniQuestion: '雇用 12 位員工總產出 122 單位，雇用 13 位員工總產出 132 單位。求第 13 位員工的邊際產量 MP，以及當 MP 遞減時 MC 會怎麼變？',
        mappings: [
          { clue: '產量從 122 增加到 132', symbol: '\\Delta Q', value: '132 - 122 = 10' },
          { clue: '員工從 12 增加到 13', symbol: '\\Delta L', value: '13 - 12 = 1' },
        ],
        substitutionLatex: 'MP_{13} = \\frac{\\Delta Q}{\\Delta L} = \\frac{132 - 122}{13 - 12} = 10,\\qquad MP_L \\downarrow \\implies MC = \\frac{w}{MP_L} \\uparrow',
        takeaway: '記住 MC = w / MP_L：分母 MP_L 變小，分數 MC 一定變大！這一句可以直接解掉好幾題觀念選擇題。',
      },
      examTip: '牢記對應關係：MC 最低點對應 MP_L 最高點；AVC 最低點對應 AP_L 最高點！',
    },
    {
      id: 'ch5-c3',
      title: '3. 短期四大單位成本曲線關係（必考作圖）',
      summary: '將 TC 除以 Q 可得平均成本，斜率則決定邊際成本。',
      analogy: '把 MC 當成「你這次期末考分數」，ATC 當成「你原本的學期平均」：只要這次考得比原本平均低（MC < ATC），平均一定被往下拉；考得比平均高（MC > ATC），平均就被往上拉！',
      bullets: [
        '\\(AFC = TFC / Q\\)：隨產量增加單調遞減，永不上升。',
        '\\(ATC = AFC + AVC\\)：ATC 永遠在 AVC 上方，兩者垂直距離為 AFC（隨 Q 變大而越來越靠近）。',
        '拉動法則：當 \\(MC < ATC\\) 時，ATC 正在下降；當 \\(MC > ATC\\) 時，ATC 正在上升；故 **MC 必從下方精準穿過 AVC 與 ATC 的最低點**。',
        '順序陷阱：在 AVC 最低點時，MC = AVC，但因 AFC 仍在下降，此時 **ATC 仍在遞減階段**（還未到最低點）！',
      ],
      formula: 'MC = \\frac{dTC}{dQ} = \\frac{dTVC}{dQ}, \\quad ATC = AVC + AFC',
      walkthrough: {
        source: 'Ch.5 練習題 #10（Bert’s Bootery 算平均總成本）',
        miniQuestion: '生產 20 雙靴子的總成本 TC 為 $400，第 21 雙靴子的邊際成本 MC 為 $83。求 21 雙靴子的平均總成本 ATC？',
        mappings: [
          { clue: '20 雙的總成本 $400', symbol: 'TC_{20}', value: '400' },
          { clue: '第 21 雙的邊際成本 $83', symbol: 'MC_{21}', value: '83' },
          { clue: '新總產量 21 雙', symbol: 'Q', value: '21' },
        ],
        substitutionLatex: 'TC_{21} = TC_{20} + MC_{21} = 400 + 83 = 483 \\implies ATC_{21} = \\frac{483}{21} = \\$23',
        takeaway: 'MC 就是「多產 1 個的總成本增量」，所以遇到 TC(n) 與 MC(n+1)，直接相加得 TC(n+1)，再除以 (n+1) 就是 ATC！',
      },
      examTip: '固定成本（如廠房租金或資本利率）變動只會移動 TFC、AFC 與 ATC，對 TVC、AVC、MC 完全沒有影響！',
    },
    {
      id: 'ch5-c4',
      title: '4. 長期平均總成本（LRATC）與規模經濟',
      summary: '長期所有要素皆可調整（含廠房規模），LRATC 為各短期平均成本曲線（SRATC）的包絡線。',
      analogy: '公司剛變大時可以分工合作、大宗採購壓低成本（規模經濟）；但變成巨無霸大企業後，公文簽呈跑十層、溝通效率差，平均成本反而變高（規模不經濟）。',
      bullets: [
        '規模經濟（Economies of Scale）：產量增加、LRATC 下降（原因：專業分工）。',
        '規模報酬固定（Constant Returns to Scale）：產量增加、LRATC 水平不變。',
        '規模不經濟（Diseconomies of Scale）：產量過大、LRATC 上升（原因：官僚協調無效率）。',
      ],
      formula: 'LRATC = \\frac{LTC}{Q}',
      walkthrough: {
        source: 'Ch.5 練習題 #36（判斷規模報酬）',
        miniQuestion: '長期下 Firm A 生產 30 單位的總成本為 $1,200，生產 40 單位的總成本為 $1,600。請問 Firm A 呈現哪種規模報酬？',
        mappings: [
          { clue: '產量 30、總成本 $1,200', symbol: 'LRATC(30)', value: '1200 / 30 = $40' },
          { clue: '產量 40、總成本 $1,600', symbol: 'LRATC(40)', value: '1600 / 40 = $40' },
        ],
        substitutionLatex: 'LRATC(30) = 40 = LRATC(40) \\implies \\text{規模報酬固定（Constant Returns to Scale）}',
        takeaway: '看到長期總成本表，絕對不要直接看總成本上升！一律先除以 Q 算「每單位平均成本 LRATC」，再看它變大、變小或不變。',
      },
    },
  ],
  traps: [
    {
      id: 'ch5-t1',
      myth: '向銀行借錢付的利息屬於隱藏成本。',
      truth: '銀行貸款利息是「真的要掏現金付給銀行」，屬於外顯成本！只有「動用自己存款放棄的利息」才是隱藏成本。',
      source: 'Ch.5 練習題 #3、#28',
    },
    {
      id: 'ch5-t2',
      myth: '當 AVC 在最低點時，MC 和 ATC 也同時在最低點。',
      truth: '三大最低點由左到右依序是：MC 最低點 → AVC 最低點 → ATC 最低點。所以在 AVC 最低點時，MC 已在上升、ATC 還在下降！',
      source: 'Ch.5 問答題 #4',
    },
    {
      id: 'ch5-t3',
      myth: '廠房租金或銀行利率下降（固定成本減少），MC 也會跟著下降。',
      truth: 'MC 與 AVC 只看變動成本 TVC！固定成本變動只會移動 TFC、AFC 與 ATC，MC 和 AVC 紋絲不動。',
      source: 'Ch.5 問答題 #7',
    },
    {
      id: 'ch5-t4',
      myth: '產量增加時長期總成本 LTC 上升，代表規模不經濟。',
      truth: '產量變多總成本幾乎一定上升！判斷規模經濟／不經濟一定要算「長期平均成本 LRATC = LTC / Q」是下降還是上升。',
      source: 'Ch.5 練習題 #36、#38',
    },
  ],
  quizzes: [
    {
      id: 'ch5-q02',
      source: 'Ch.5 練習題 #2',
      question:
        'Joe wants to start his own business requiring a factory that costs $400,000. Joe currently has $500,000 in the bank earning 3 percent interest per year. If Joe purchases the factory with his own money, what is the annual implicit opportunity cost of purchasing the factory?',
      options: ['$0', '$3,000', '$12,000', '$15,000'],
      answerIndex: 2,
      explanation:
        '拿出自有資金 $400,000 買廠房，犧牲每年 3% 的銀行利息，故每年隱藏機會成本為 $400,000 × 3% = $12,000。',
    },
    {
      id: 'ch5-q03',
      source: 'Ch.5 練習題 #3',
      question:
        'Continuing the previous scenario: Suppose Joe purchases the $400,000 factory using $200,000 of his own money (earning 3% in bank) and $200,000 borrowed from a bank at 6% interest. What is Joe’s annual opportunity cost of purchasing the factory?',
      options: ['$3,000', '$6,000', '$15,000', '$18,000'],
      answerIndex: 3,
      explanation:
        '隱藏成本 = 自有資金放棄的利息 $200,000 × 3% = $6,000；外顯成本 = 銀行貸款利息 $200,000 × 6% = $12,000。總機會成本 = $6,000 + $12,000 = $18,000。',
    },
    {
      id: 'ch5-q06',
      source: 'Ch.5 練習題 #6',
      question: 'If marginal cost is equal to average total cost, then',
      options: [
        'marginal cost is minimized.',
        'average total cost is minimized.',
        'average variable cost is minimized.',
        'marginal cost is zero.',
      ],
      answerIndex: 1,
      explanation: '邊際成本曲線（MC）必通過平均總成本曲線（ATC）的最低點，因此當 MC = ATC 時，ATC 達到最小值。',
    },
    {
      id: 'ch5-q10',
      source: 'Ch.5 練習題 #10',
      question:
        'At Bert’s Bootery, the total cost of producing twenty pairs of boots is $400. The marginal cost of producing the twenty-first pair of boots is $83. We can conclude that the',
      options: [
        'average variable cost of 21 pairs of boots is $23.',
        'average total cost of 21 pairs of boots is $23.',
        'average total cost of 21 pairs of boots is $15.09.',
        'marginal cost of the 20th pair of boots is $20.',
      ],
      answerIndex: 1,
      explanation:
        '21 雙靴子的總成本 TC = $400 + $83 = $483，因此平均總成本 ATC = $483 / 21 = $23。因未知 TFC，無法求 AVC。',
    },
    {
      id: 'ch5-q14',
      source: 'Ch.5 練習題 #14',
      question:
        'If Franco’s Pizza Parlor knows that the marginal cost of the 500th pizza is $3.5 and that the average total cost of making 499 pizzas is $3.3, then',
      options: [
        'average total costs are rising at Q = 500.',
        'average total costs are falling at Q = 500.',
        'total costs are falling at Q = 500.',
        'average variable costs must be falling.',
      ],
      answerIndex: 0,
      explanation:
        '因第 500 個的 MC ($3.5) 大於原本的平均成本 ATC ($3.3)，邊際大於平均會把平均往上拉，故 ATC 在 Q = 500 處正在上升。',
    },
    {
      id: 'ch5-q18',
      source: 'Ch.5 練習題 #18',
      question:
        'Kevin quit his $65,000 a year corporate lawyer job to open up his own law practice. In Kevin’s first year in business his total revenue equaled $150,000, and his explicit cost totaled $85,000. What is his economic profit?',
      options: ['$0', '$20,000', '$65,000', '$85,000'],
      answerIndex: 0,
      explanation:
        '隱藏成本 = 放棄年薪 $65,000；經濟利潤 = $150,000 - $85,000 - $65,000 = $0（賺取剛好等於正常利潤的會計利潤）。',
    },
    {
      id: 'ch5-q23',
      source: 'Ch.5 練習題 #23',
      question: 'Refer to the cost schedule below. What is average variable cost when output is 50 units?',
      table: {
        headers: ['Output (Q)', '0', '10', '20', '30', '40', '50'],
        rows: [['Total Cost ($)', '$40', '$60', '$90', '$130', '$180', '$240']],
      },
      options: ['$3.6', '$4.0', '$4.4', '$4.8'],
      answerIndex: 1,
      explanation:
        '由 Q = 0 時 TC = $40 可知固定成本 TFC = $40。當 Q = 50 時，TVC = $240 - $40 = $200，故 AVC = $200 / 50 = $4.0。',
    },
    {
      id: 'ch5-q27',
      source: 'Ch.5 練習題 #27',
      question: 'The fundamental reason that marginal cost eventually rises as output increases is because of',
      options: [
        'economies of scale.',
        'diseconomies of scale.',
        'diminishing marginal product.',
        'rising average fixed cost.',
      ],
      answerIndex: 2,
      explanation:
        '因 \\(MC = w / MP_L\\)，短期內勞動邊際產量遞減（diminishing marginal product）導致每多產 1 單位所需追加的勞動與成本越來越高，故 MC 上升。',
    },
    {
      id: 'ch5-q28',
      source: 'Ch.5 練習題 #28',
      question:
        'Dolores quit a $40,000/yr teaching job to start a catering business. She withdrew $20,000 from savings (3% interest) and borrowed $30,000 from her uncle (3% interest). She paid $25,000 for ingredients and had revenue of $60,000. Louis the accountant and Greg the economist calculate her costs:',
      options: [
        'Louis says her costs are $25,900, and Greg says her costs are $66,500.',
        'Louis says her costs are $25,000, and Greg says her costs are $65,000.',
        'Louis says her profit is $66,500, and Greg says her costs are $66,500.',
        'Louis says her profit is $75,000, and Greg says her costs are $41,500.',
      ],
      answerIndex: 0,
      explanation:
        '會計成本（外顯）= 原料 $25,000 + 借款利息 ($30,000 × 3% = $900) = $25,900。經濟成本 = $25,900 + 年薪 $40,000 + 自有存款利息 ($20,000 × 3% = $600) = $66,500。',
    },
    {
      id: 'ch5-q36',
      source: 'Ch.5 練習題 #36',
      question:
        'In the long run Firm A incurs total costs of $1,200 when output is 30 units and $1,600 when output is 40 units. Firm A exhibits',
      options: [
        'diseconomies of scale because total cost is rising as output rises.',
        'constant returns to scale because average total cost is constant as output rises.',
        'diseconomies of scale because average total cost is rising as output rises.',
        'economies of scale because average total cost is falling as output rises.',
      ],
      answerIndex: 1,
      explanation:
        'Q = 30 時 LRATC = $1,200 / 30 = $40；Q = 40 時 LRATC = $1,600 / 40 = $40。長期平均總成本維持不變，屬於規模報酬固定（constant returns to scale）。',
    },
  ],
  workedExamples: [
    {
      id: 'ch5-w01',
      source: 'Ch.5 計算題 #1',
      title: '三次短期總成本函數微分求 AVC 最低點與 MC 交點',
      prompt:
        '設短期總成本函數為 \\(C^s(Q) = a + bQ - cQ^2 + dQ^3\\)，且 \\(a, b, c, d > 0\\)，試求出：(a) TVC 與 TFC；(b) AVC 函數與 AVC 最低點之產量；(c) MC 與 AVC 之交點產量。',
      hints: [
        '不含 Q 的常數項就是 TFC，其餘含 Q 的項就是 TVC。',
        '求 AVC 最低點：對 AVC 進行一階微分等於 0（F.O.C.），並檢查二階微分 > 0（S.O.C.）。',
      ],
      solutionSteps: [
        {
          label: '(a) TFC 與 TVC',
          content: '常數項為固定成本，隨產量變動的部分為變動成本：',
          formula: 'TFC = a, \\qquad TVC = bQ - cQ^2 + dQ^3',
        },
        {
          label: '(b) AVC 函數與最低點產量',
          content: '將 TVC 除以 Q 得 AVC，再以一階與二階微分求極小值：',
          formula: 'AVC = b - cQ + dQ^2 \\implies \\frac{dAVC}{dQ} = -c + 2dQ = 0 \\implies Q^* = \\frac{c}{2d}',
        },
        {
          label: '(c) MC 與 AVC 交點',
          content: '因 \\(d^2AVC/dQ^2 = 2d > 0\\) 確認為最低點。接著求 MC 並令 \\(MC = AVC\\)：',
          formula: 'MC = b - 2cQ + 3dQ^2 = b - cQ + dQ^2 \\implies Q(2dQ - c) = 0 \\implies Q^* = \\frac{c}{2d}\\text{ (或 }0\\text{)}',
        },
      ],
    },
    {
      id: 'ch5-w02',
      source: 'Ch.5 計算題 #5',
      title: '小林開軟體公司：外顯成本、隱藏成本與兩種利潤',
      prompt:
        '小林辭去原本年薪 $35,000 的軟體工作創業：動用自有銀行存款 $10,000（年利率 5%）買硬體；把自家地下室改辦公室（原可月租 $250）；租用辦公設備年租金 $3,600；雇兩名兼職設計師年薪共 $25,000；每月空調照明費 $50。年底總營收 $55,000，求外顯成本、隱藏成本、會計利潤與經濟利潤。',
      interactiveChecks: [
        {
          id: 'c5w2-exp',
          label: '每年外顯成本',
          unit: '美元',
          expected: 29200,
          specificMistakes: [
            { value: 28650, message: '空調照明費是「每月 $50」，要乘以 12 個月（$600）喔！' },
            { value: 39200, message: '用自己存款買硬體的 $10,000 不算當年度外顯成本，只算放棄的 5% 利息（隱藏成本）。' },
          ],
          genericHint: '設備年租金 3600 + 兼職年薪 25000 + 空調照明 (50×12)。',
        },
        {
          id: 'c5w2-imp',
          label: '每年隱藏成本',
          unit: '美元',
          expected: 38500,
          specificMistakes: [
            { value: 35750, message: '地下室租金是「每月 $250」，記得乘以 12 個月（$3,000）！' },
            { value: 38000, message: '別忘了自有存款 $10,000 放棄的 5% 利息（$500）！' },
          ],
          genericHint: '放棄年薪 35000 + 存款利息 (10000×5%) + 地下室年租 (250×12)。',
        },
        {
          id: 'c5w2-acc',
          label: '會計利潤',
          unit: '美元',
          expected: 25800,
          genericHint: '總營收 55,000 − 外顯成本 29,200。',
        },
        {
          id: 'c5w2-eco',
          label: '經濟利潤（可輸入負數）',
          unit: '美元',
          expected: -12700,
          specificMistakes: [
            { value: 12700, message: '這是虧損喔！55,000 − 29,200 − 38,500 記得加上負號（-12700）。' },
          ],
          genericHint: '會計利潤 25,800 − 隱藏成本 38,500。',
        },
      ],
      hints: [
        '注意「每月」費用（地下室租金 $250、空調照明 $50）一定要乘以 12 換算成年費！',
        '購買硬體的 $10,000 屬於自有資金投入，計算機會成本時算的是「放棄的 5% 利息 = $500」。',
      ],
      solutionSteps: [
        {
          label: '(a) 每年外顯成本',
          content: '設備年租金 + 兼職設計師年薪 + 空調照明年費：',
          formula: '3,600 + 25,000 + (50 \\times 12) = \\$29,200',
        },
        {
          label: '(b) 每年隱藏成本',
          content: '放棄年薪 + 自有存款利息 + 自家地下室年租金：',
          formula: '35,000 + (10,000 \\times 5\\%) + (250 \\times 12) = 35,000 + 500 + 3,000 = \\$38,500',
        },
        {
          label: '(c) 會計利潤與經濟利潤',
          content: '分別從總營收 $55,000 扣除：',
          formula: '\\text{會計利潤} = 55,000 - 29,200 = \\$25,800 \\\\ \\text{經濟利潤} = 25,800 - 38,500 = -\\$12,700',
        },
      ],
    },
    {
      id: 'ch5-w03',
      source: 'Ch.5 問答題 #4',
      title: '真偽評論：當 AVC 位於最低點時，這四句話對嗎？',
      prompt:
        '當某廠商目前產量正位於平均變動成本（AVC）最低點時，評論下列四敘述真偽：(a) MC 為極小值；(b) 平均產出 AP 為極大值；(c) ATC 為極小值；(d) MC 低於 ATC。',
      hints: [
        '在腦中（或到 Step 2 實驗室）畫出 MC、AVC、ATC 三條線，鎖定 MC 穿過 AVC 最低點那個產量 Q！',
      ],
      solutionSteps: [
        {
          label: '(a) 錯',
          content: 'MC 最低點比 AVC 最低點更早出現！AVC 最低點是與 MC 的「遞增區段」相交，此時 MC 已經在上升了。',
        },
        {
          label: '(b) 對',
          content: '因為 \\(AVC = w / AP_L\\)，分母越大分數越小，故 AVC 最低點精準對應 \\(AP_L\\) 的最高點（極大值）。',
        },
        {
          label: '(c) 錯',
          content: '因 \\(ATC = AVC + AFC\\)，在 AVC 最低點時 AFC 仍在下降，故 ATC 仍在遞減（ATC 最低點在更右邊）。',
        },
        {
          label: '(d) 對',
          content: '在 AVC 最低點時 \\(MC = AVC\\)，又因 \\(AVC < ATC\\) 恆成立，故此時 \\(MC < ATC\\)。',
        },
      ],
    },
    {
      id: 'ch5-w04',
      source: 'Ch.5 問答題 #7',
      title: '央行降息對短期四條成本曲線（MC, AC, AVC, AFC）的影響',
      prompt:
        '短期內勞動 L 為變動要素、資本 K 為固定要素（\\(STC = wL + r\\bar{K}\\)）。若央行降低利率 r，對 MC、AC、AVC、AFC 各自的影響為何？',
      hints: [
        '利率 r 是資本 K 的價格，屬於「固定成本 TFC = rK」。只要跟 TFC 無關的曲線就完全不動！',
      ],
      solutionSteps: [
        {
          label: '1. MC 與 AVC：完全不變',
          content:
            '因為 \\(MC = \\Delta TVC / \\Delta Q = \\Delta(wL)/\\Delta Q\\) 且 \\(AVC = wL/Q\\)，兩者皆與固定資本成本 \\(r\\bar{K}\\) 無關，故曲線不動。',
        },
        {
          label: '2. AFC 與 AC：整條向下移動',
          content:
            '利率下降使 \\(TFC = r\\bar{K}\\) 減少，故 \\(AFC = TFC/Q\\) 與 \\(AC = AVC + AFC\\) 在每一產量水準下皆減少，整條曲線下移（可到 Step 2 拖動 TFC 滑桿親眼驗證！）。',
        },
      ],
    },
  ],
};
