import type { ChapterData } from '../types/econ';

export const ch6Data: ChapterData = {
  id: 'ch6',
  code: 'Ch.6',
  title: '完全競爭市場的廠商決策',
  enTitle: 'Firms in Competitive Markets',
  mankiwRef: 'Mankiw Ch.14',
  badge: '期末進度預習',
  overview:
    '承接 Ch.5 的成本曲線，本章分析「價格接受者（Price Taker）」在短期如何決定產量與是否歇業，以及長期自由進出如何使市場趨於零經濟利潤均衡。',
  terms: [
    { en: 'Price Taker', zh: '價格接受者', note: '個別廠商面對水平需求線，P = AR = MR' },
    { en: 'Profit Maximization (MR = MC)', zh: '利潤極大化條件', note: '完全競爭下為 P = MC（且 MC 位於上升段）' },
    { en: 'Shutdown Point', zh: '短期歇業點', note: 'P < min AVC 時停產，只賠固定成本' },
    { en: 'Sunk Cost', zh: '沉沒成本', note: '已發生無法回收的成本（如短期 TFC），不影響決策' },
    { en: 'Exit / Entry (Long Run)', zh: '長期退出 / 進入', note: 'P < min ATC 退出；P > min ATC 吸引新廠商進入' },
    { en: 'Zero Economic Profit', zh: '長期零經濟利潤', note: '長期均衡 P = MC = min ATC（有效率規模）' },
  ],
  concepts: [
    {
      id: 'ch6-c1',
      title: '1. 完全競爭市場特徵與收益結構',
      summary: '買賣雙方眾多、商品同質、長期可自由進出，個別廠商無法影響市場價格。',
      analogy: '就像菜市場裡賣高麗菜的小農：市場行情一顆 50 元，你漲到 55 元就沒人買、降到 45 元又虧自己，所以你只能乖乖照 50 元賣，每多賣一顆就是多賺 50 元（MR = P）。',
      bullets: [
        '個別廠商面對「完全彈性（水平）」的需求曲線：多賣一單位永遠只能賣市價 P。',
        '因此對完全競爭廠商而言：\\(P = AR = MR\\) 恆成立。',
        '利潤極大化黃金法則：在 \\(MR = MC\\)（即 \\(P = MC\\) 且 MC 遞增段）決定產量 \\(Q^*\\)。',
      ],
      formula: 'P = AR = MR = MC',
      walkthrough: {
        source: 'Ch.6 經典計算 #1（三次成本求最適產量）',
        miniQuestion: '已知成本函數 TC(Q) = 256 + 60Q − 12Q² + Q³，市場價格 P = $87，求利潤極大化產量 Q*？',
        mappings: [
          { clue: '對 TC 微分求邊際成本', symbol: 'MC(Q)', value: '60 - 24Q + 3Q²' },
          { clue: '完全競爭價格 P = MR', symbol: 'P', value: '87' },
        ],
        substitutionLatex: '60 - 24Q + 3Q^2 = 87 \\implies 3Q^2 - 24Q - 27 = 0 \\implies (Q - 9)(Q + 1) = 0 \\implies Q^* = 9',
        takeaway: '完全競爭題目只要給成本函數 TC(Q) 和市價 P，第一步無腦對 TC 微分得 MC，令 MC = P 解出正根（上升段）即可！',
      },
    },
    {
      id: 'ch6-c2',
      title: '2. 短期決策：虧損就要關門嗎？（歇業點 vs 損益兩平點）',
      summary: '短期內固定成本 TFC 是「沉沒成本」，即使停產也要付，所以只要營業能賺回變動成本就該繼續撐！',
      analogy: '你簽了一年店租（月租 3 萬，不開門也要付）。如果開門賣飲料，營收能蓋過茶葉與工讀生薪水還多剩 1 萬來貼補房租，那開門只虧 2 萬，總比關門虧 3 萬好！',
      bullets: [
        '\\(P > \\min ATC\\)：賺取正經濟利潤（超額利潤）。',
        '\\(P = \\min ATC\\)：損益兩平點，經濟利潤 = 0（剛好賺到正常利潤）。',
        '\\(\\min AVC \\le P < \\min ATC\\)：雖有虧損，但 \\(TR \\ge TVC\\)，多賺的錢可補貼部分固定成本，**繼續營業虧得比停產少**！',
        '\\(P < \\min AVC\\)：連變動成本都賺不回來，賣越多虧越多，應立即**短期歇業（Q = 0）**。',
      ],
      formula: '\\text{短期歇業條件：} P < \\min AVC \\quad (\\text{即 } TR < TVC)',
      walkthrough: {
        source: 'Ch.6 核心精選 #4（虧損要不要關門？）',
        miniQuestion: '某廠商產量 Q = 100、市價 P = $10、平均總成本 ATC = $12、平均變動成本 AVC = $8。短期應該繼續營業還是立刻歇業？',
        mappings: [
          { clue: '市價 P = $10 vs AVC = $8', symbol: 'P \\ge AVC', value: '10 ≥ 8（繼續營業！）' },
          { clue: '繼續營業利潤 (P - ATC) × Q', symbol: '\\pi_{operate}', value: '(10 - 12) × 100 = -$200' },
          { clue: '固定成本 (ATC - AVC) × Q', symbol: 'TFC', value: '(12 - 8) × 100 = $400' },
        ],
        substitutionLatex: '\\text{繼續營業虧 } \\$200 < \\text{歇業虧固定成本 } \\$400 \\implies \\text{短期應繼續營業！}',
        takeaway: '考場秒殺法：根本不用先算總金額，只要先比 P 和 AVC——只要 P ≥ AVC 就繼續開門營業！',
      },
      examTip: '完全競爭廠商的「短期供給曲線」＝ 位於 AVC 最低點以上的 MC 曲線！',
    },
    {
      id: 'ch6-c3',
      title: '3. 長期均衡：自由進出與零經濟利潤',
      summary: '長期所有成本皆可變動（無固定成本），只要虧損就永久退出，只要有超額利潤就吸引新廠商進入。',
      analogy: '只要大家看到「蛋塔店暴賺」，滿街都會開蛋塔店把價格殺回剛好只夠付成本；這時經濟利潤歸零，但老闆其實還是領得到跟去上班一樣的正常報酬！',
      bullets: [
        '長期退出條件：\\(P < \\min ATC\\)；長期供給曲線＝位於 ATC 最低點以上的 MC 曲線。',
        '長期均衡點：所有留在市場的廠商皆賺取「零經濟利潤（但會計利潤為正）」，且生產在最低平均總成本（有效率規模）。',
      ],
      formula: 'P = MC = \\min ATC \\quad \\Longrightarrow \\quad \\text{Economic Profit} = 0',
      walkthrough: {
        source: 'Ch.6 長期均衡推導（銜接 Step 2 實驗室）',
        miniQuestion: '若典型廠商的成本函數為 TC = 256 + 60Q − 12Q² + Q³，請問長期自由進出後的均衡市場價格 P* 與單廠產量 Q* 為何？',
        mappings: [
          { clue: '長期必在 ATC 最低點（MC = ATC）', symbol: 'MC = ATC', value: '60 - 24Q + 3Q² = 256/Q + 60 - 12Q + Q²' },
          { clue: '化簡求解', symbol: 'Q^*', value: '8 單位' },
        ],
        substitutionLatex: '2Q^3 - 12Q^2 = 256 \\implies Q^* = 8,\\qquad P^* = ATC(8) = \\$60',
        takeaway: '看到「長期均衡（long-run equilibrium）」，就聯想到三個等號一次成立：P = MC = min ATC，而且經濟利潤必等於 0！',
      },
    },
  ],
  traps: [
    {
      id: 'ch6-t1',
      myth: '只要公司虧錢（P < ATC），短期就應該立刻關門歇業。',
      truth: '錯！短期固定成本是沉沒成本，只要 P ≥ min AVC（營收蓋得過變動成本），繼續營業虧得比歇業還少！',
      source: 'Ch.6 核心精選 #4',
    },
    {
      id: 'ch6-t2',
      myth: '完全競爭廠商的短期供給曲線是整條 MC 曲線。',
      truth: '只有位於「AVC 最低點以上」的那段 MC 才是短期供給曲線！價格低於 min AVC 時供給量直接掉到 0。',
      source: 'Ch.6 核心精選 #3',
    },
    {
      id: 'ch6-t3',
      myth: '長期均衡「經濟利潤為 0」代表會計利潤也是 0，老闆白忙一場。',
      truth: '經濟利潤已扣掉老闆原本的薪水與資金利息，所以經濟利潤 = 0 時「會計利潤為正」，老闆其實過得跟去上班一樣好！',
      source: 'Ch.6 觀念辨析 #2',
    },
  ],
  quizzes: [
    {
      id: 'ch6-q01',
      source: 'Ch.6 核心精選 #1',
      question: 'For a firm in a perfectly competitive market, the price of the good is always equal to',
      options: [
        'average revenue and marginal revenue.',
        'total revenue divided by marginal cost.',
        'marginal cost at all levels of output.',
        'average total cost in the short run.',
      ],
      answerIndex: 0,
      explanation: '完全競爭廠商為價格接受者，每多賣 1 單位都以相同市價 P 成交，故 P = AR = MR 恆成立。',
    },
    {
      id: 'ch6-q02',
      source: 'Ch.6 核心精選 #2',
      question: 'A competitive firm should shut down in the short run if market price falls below',
      options: [
        'minimum average total cost (ATC).',
        'minimum average variable cost (AVC).',
        'average fixed cost (AFC).',
        'marginal cost (MC).',
      ],
      answerIndex: 1,
      explanation: '短期內 TFC 為沉沒成本；只要 P < min AVC（即 TR < TVC），繼續生產的虧損會超過 TFC，故應短期歇業。',
    },
    {
      id: 'ch6-q03',
      source: 'Ch.6 核心精選 #3',
      question:
        'A competitive firm’s short-run supply curve is the portion of its marginal cost curve that lies above',
      options: [
        'average total cost.',
        'average fixed cost.',
        'average variable cost.',
        'zero.',
      ],
      answerIndex: 2,
      explanation: '當 P ≥ min AVC 時廠商沿著 P = MC 決定供給量；當 P < min AVC 時供給量為 0，故短期供給曲線為 AVC 最低點以上的 MC 曲線。',
    },
    {
      id: 'ch6-q04',
      source: 'Ch.6 核心精選 #4',
      question:
        'Suppose a competitive firm produces 100 units at a market price of $10. Its ATC is $12 and its AVC is $8. In the short run, this firm should',
      options: [
        'shut down immediately because it is losing $200.',
        'continue to operate in the short run because price exceeds AVC.',
        'raise its price to $12 to break even.',
        'expand output until ATC falls below $10.',
      ],
      answerIndex: 1,
      explanation:
        '繼續生產虧損 ($10 - $12) × 100 = -$200；但固定成本 TFC = ($12 - $8) × 100 = $400，若歇業會虧 -$400！因為 P ($10) > AVC ($8)，繼續營業較划算。',
    },
    {
      id: 'ch6-q05',
      source: 'Ch.6 核心精選 #5',
      question:
        'In the long-run equilibrium of a competitive market with free entry and exit, firms are operating at',
      options: [
        'the minimum of their average variable cost curve.',
        'positive economic profit and positive accounting profit.',
        'their efficient scale (minimum of ATC) with zero economic profit.',
        'zero accounting profit.',
      ],
      answerIndex: 2,
      explanation: '自由進出最終會使價格回到 min ATC，廠商在有效率規模生產，經濟利潤為 0（但會計利潤為正，足以支付隱藏成本）。',
    },
    {
      id: 'ch6-q06',
      source: 'Ch.6 核心精選 #6',
      question:
        'When a competitive firm currently produces where MR > MC, the firm can increase its profit by',
      options: [
        'decreasing output.',
        'increasing output.',
        'increasing its selling price.',
        'shutting down.',
      ],
      answerIndex: 1,
      explanation: '當 MR > MC，代表多生產 1 單位增加的收益大於增加的成本，因此「增加產量」可以提高總利潤，直到 MR = MC。',
    },
  ],
  workedExamples: [
    {
      id: 'ch6-w01',
      source: 'Ch.6 經典計算 #1',
      title: '由三次成本函數求完全競爭廠商的歇業價與最適產量',
      prompt:
        '某完全競爭廠商短期總成本為 \\(TC(Q) = 256 + 60Q - 12Q^2 + Q^3\\)。(a) 求短期歇業價格；(b) 若市價 \\(P = 87\\)，求最適產量 \\(Q^*\\) 與經濟利潤。',
      interactiveChecks: [
        { id: 'c6w1-sd', label: '短期歇業價格 (min AVC)', unit: '美元', expected: 24, genericHint: 'AVC = 60 - 12Q + Q²，最低點在 Q = 6，代回 AVC(6)。' },
        { id: 'c6w1-q', label: 'P = 87 時最適產量 Q*', unit: '單位', expected: 9, genericHint: '令 MC = 60 - 24Q + 3Q² = 87，解 Q² - 8Q - 9 = 0 取正根。' },
        { id: 'c6w1-pi', label: '經濟利潤 π', unit: '美元', expected: 230, genericHint: 'TR = 87×9 = 783，TC(9) = 256 + 540 - 972 + 729 = 553，相減即可。' },
      ],
      hints: [
        '歇業價格 = AVC 最低點，先求 \\(AVC(Q)\\) 再微分找最低點。',
        '令 \\(P = MC(Q)\\) 解二次方程式，取 MC 遞增段（較大的根）！',
      ],
      solutionSteps: [
        {
          label: '(a) 求短期歇業價格（min AVC）',
          content: '由 \\(TVC = 60Q - 12Q^2 + Q^3\\) 得 \\(AVC = 60 - 12Q + Q^2\\)。令 \\(dAVC/dQ = -12 + 2Q = 0 \\Rightarrow Q = 6\\)。',
          formula: '\\min AVC = 60 - 12(6) + 6^2 = 24 \\quad (P < 24\\text{ 即歇業})',
        },
        {
          label: '(b) 市價 P = 87 時的最適產量與利潤',
          content: '令 \\(MC = 60 - 24Q + 3Q^2 = 87 \\Rightarrow 3Q^2 - 24Q - 27 = 0 \\Rightarrow Q^2 - 8Q - 9 = 0\\)，解得 \\(Q^* = 9\\)（負根不合）。',
          formula: 'TR = 87 \\times 9 = 783, \\quad TC(9) = 256 + 540 - 972 + 729 = 553 \\implies \\pi = 783 - 553 = +\\$230',
        },
      ],
    },
    {
      id: 'ch6-w02',
      source: 'Ch.6 觀念辨析 #2',
      title: '為何完全競爭長期「經濟利潤為零」，廠商還願意留在市場？',
      prompt:
        '既然完全競爭市場長期均衡時每家廠商的經濟利潤都等於 0，為什麼老闆不乾脆收掉去上班？',
      hints: ['回想 Ch.5 的定義：經濟利潤已經扣掉了什麼成本？'],
      solutionSteps: [
        {
          label: '核心關鍵：零經濟利潤 = 正的會計利潤（正常利潤）',
          content:
            '經濟成本已包含老闆放棄原工作的薪水與自有資金利息（隱藏成本）。因此經濟利潤 = 0 代表老闆從公司賺到的「會計利潤」剛好完全彌補他的所有機會成本，繼續經營與去上班同樣划算，故無誘因退出。',
        },
      ],
    },
  ],
};
