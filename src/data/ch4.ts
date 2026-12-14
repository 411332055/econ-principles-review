import type { ChapterData } from '../types/econ';

export const ch4Data: ChapterData = {
  id: 'ch4',
  code: 'Ch.4',
  title: '消費者選擇與需求曲線',
  enTitle: 'The Logic of Consumer Choice and Demand Curve',
  mankiwRef: 'Mankiw Ch.21',
  badge: '期末必考核心',
  overview:
    '本章從「預算限制線（買得起什麼）」與「無異曲線（喜歡什麼）」切入，推導消費者效用極大化條件，並用替代效果與所得效果拆解價格變動如何形成需求曲線。',
  terms: [
    { en: 'Budget Constraint', zh: '預算限制線', note: '斜率為 -Px/Py，代表市場交換比率' },
    { en: 'Indifference Curve (IC)', zh: '無異曲線', note: '同線上效用相同；越往右上方效用越高' },
    { en: 'Marginal Rate of Substitution (MRS)', zh: '邊際替代率', note: '無異曲線切線斜率絕對值 = MUx / MUy' },
    { en: 'Perfect Substitutes / Complements', zh: '完全替代品 / 完全互補品', note: '直線無異曲線 vs L 型無異曲線' },
    { en: 'Substitution Effect (SE)', zh: '替代效果', note: '維持同效用，買相對變便宜的商品' },
    { en: 'Income Effect (IE)', zh: '所得效果', note: '實質購買力變動引起的消費變化' },
    { en: 'Normal / Inferior / Giffen Good', zh: '正常財 / 劣等財 / 季芬財', note: '區分 IE 方向與是否壓過 SE' },
  ],
  concepts: [
    {
      id: 'ch4-c1',
      title: '1. 消費者效用極大化條件（Consumer Optimum）',
      summary: '在預算花完的前提下，花在每一種商品的「最後 1 塊錢」所帶來的邊際效用必須相等。',
      analogy: '白話就是「CP 值要相等」！如果你花最後 1 塊錢買珍珠奶茶的爽度（MU/P）比買雞排高，那你一定會把買雞排的錢挪去買珍奶，直到兩邊最後 1 塊錢的 CP 值完全一樣才停手。',
      bullets: [
        '圖形意義：預算限制線與最高可及無異曲線「相切」，即兩者斜率相等（\\(MRS = P_X / P_Y\\)）。',
        '若 \\(MU_X / P_X > MU_Y / P_Y\\)（即 \\(MRS > P_X / P_Y\\)）：最後 1 元買 X 較划算，應多買 X、少買 Y。',
        '若 \\(MU_X / P_X < MU_Y / P_Y\\)（即 \\(MRS < P_X / P_Y\\)）：最後 1 元買 Y 較划算，應少買 X、多買 Y。',
      ],
      formula: '\\frac{MU_X}{P_X} = \\frac{MU_Y}{P_Y} \\quad \\Longleftrightarrow \\quad MRS = \\frac{MU_X}{MU_Y} = \\frac{P_X}{P_Y}',
      formulaNote: '搭配預算限制式 P_X·X + P_Y·Y = I 聯立求解最適組合 (X*, Y*)。',
      walkthrough: {
        source: 'Ch.4 練習題 #2（Wendy 吃漢堡）',
        miniQuestion: '漢堡單價 $4，吃第 1~5 個的邊際效用依序為 20, 16, 12, 8, 4；花在其他商品最後 1 元的邊際效用皆為 3。為達效用極大，Wendy 應吃幾個漢堡？',
        mappings: [
          { clue: '漢堡單價 $4', symbol: 'P_X', value: '4' },
          { clue: '其他商品最後 1 元邊際效用 = 3', symbol: 'MU_Y / P_Y', value: '3' },
          { clue: '要找的未知數（漢堡邊際效用）', symbol: 'MU_X', value: '待求' },
        ],
        substitutionLatex: '\\frac{MU_X}{4} = 3 \\implies MU_X = 12 \\implies \\text{查表對應第 } 3 \\text{ 個漢堡！}',
        takeaway: '看到「最後 1 元邊際效用 = k」，直接把它當成公式右邊的 MU_Y/P_Y = k，反推 MU_X = k × P_X 再查表就秒殺！',
      },
      examTip: '老師最愛考「比較 MRS 與 Px/Py 大小，判斷要多買 X 還是多買 Y」（如習題 #20、#28）。',
    },
    {
      id: 'ch4-c2',
      title: '2. 無異曲線四大特性與特殊偏好形狀',
      summary: '無異曲線的橫縱軸代表「兩種商品的消費數量」（不是效用值！）。',
      analogy: '無異曲線就像「地圖上的等高線」：同一條線代表「一樣爽」的不同餐點組合；往右上方爬等高線（買更多東西）就越爽；而兩條不同高度的等高線當然不可能相交！',
      bullets: [
        '四大特性：(1) 越往右上方（東北方）效用越高；(2) 負斜率；(3) 任兩條無異曲線絕不相交；(4) 一般財貨因 MRS 遞減，曲線凸向原點（bowed inward）。',
        '完全替代品（Perfect Substitutes）：MRS 為常數，無異曲線為負斜率直線，常出現角解（全買性價比高的那一種）。',
        '完全互補品（Perfect Complements）：如 1 杯咖啡配 2 顆糖（\\(U = \\min(X, Y/2)\\)），無異曲線為 L 型，折點連線為 \\(Y = 2X\\)。',
        '中立財（Neutral Good）：不產生效用（如素食者眼中的牛肉），無異曲線為水平線或垂直線。',
      ],
      formula: 'MRS = \\left|\\frac{dY}{dX}\\right| = \\frac{MU_X}{MU_Y}',
      walkthrough: {
        source: 'Ch.4 練習題 #28（蘋果與蓮霧）',
        miniQuestion: '放棄 1 個蓮霧（Y），必須補 2 個蘋果（X）才能維持原效用。蘋果 $15、蓮霧 $25，消費者該怎麼調整？',
        mappings: [
          { clue: '放棄 1 個蓮霧', symbol: '\\Delta Y', value: '-1' },
          { clue: '補 2 個蘋果', symbol: '\\Delta X', value: '+2' },
          { clue: '蘋果 $15、蓮霧 $25', symbol: 'P_X / P_Y', value: '15 / 25 = 0.6' },
        ],
        substitutionLatex: 'MRS = \\left|\\frac{-1}{2}\\right| = 0.5 < \\frac{P_X}{P_Y} = \\frac{15}{25} = 0.6 \\implies \\frac{MU_X}{P_X} < \\frac{MU_Y}{P_Y}',
        takeaway: '算出 MRS（主觀願意換的比例）後，直接跟市場價格比 Px/Py 比大小：MRS < Px/Py 代表 X 偏貴 → 少買蘋果 X、多買蓮霧 Y！',
      },
      examTip: '完全互補品遇到價格變動時，「替代效果永遠為 0」，總效果全部來自所得效果！',
    },
    {
      id: 'ch4-c3',
      title: '3. 預算限制線移動與特殊分段收費',
      summary: '預算限制式 \\(P_X X + P_Y Y = I\\) 決定消費者的可及集合。',
      analogy: '預算線就是「你錢包的邊界」：加薪（I 上升）整條牆往外推；單一商品打折（Px 下降）就像牆的一端往外張開，讓你用同樣的錢能買到更多打折品。',
      bullets: [
        '所得 \\(I\\) 增加（或 \\(P_X, P_Y\\) 同比例下降）：預算線平行外移，斜率不變。',
        '單一商品價格 \\(P_X\\) 下降：Y 軸截距 \\(I/P_Y\\) 不變，X 軸截距 \\(I/P_X\\) 變大，預算線繞 Y 截距向外旋轉變平緩。',
        '分段收費（如東華 KTV 題）：先寫出各區間的支出方程式，分段找折點與截距即可精準作圖。',
      ],
      formula: 'P_X X + P_Y Y = I \\quad \\Longrightarrow \\quad Y = \\frac{I}{P_Y} - \\frac{P_X}{P_Y} X',
      walkthrough: {
        source: 'Ch.4 練習題 #15（完全替代品角解）',
        miniQuestion: '2 單位 x 等價於 1 單位 y（完全替代），Px = $1、Py = $3、所得 I = $30，如何分配預算？',
        mappings: [
          { clue: '2 單位 x 抵 1 單位 y', symbol: 'MU_x : MU_y', value: '1 : 2' },
          { clue: 'x 價格 $1、y 價格 $3', symbol: 'P_x, P_y', value: '1, 3' },
          { clue: '總預算 $30', symbol: 'I', value: '30' },
        ],
        substitutionLatex: '\\frac{MU_x}{P_x} = \\frac{1}{1} = 1 > \\frac{MU_y}{P_y} = \\frac{2}{3} \\implies \\text{全買 } x:\\; X^* = \\frac{I}{P_x} = \\frac{30}{1} = 30,\\; Y^* = 0',
        takeaway: '完全替代品先比 CP 值（MU/P），贏的那一邊直接用預算線截距 I / P 全買光！',
      },
    },
    {
      id: 'ch4-c4',
      title: '4. 替代效果（SE）與所得效果（IE）分解',
      summary: '當 \\(P_X\\) 下降時，總效果（TE）可拆成沿原無異曲線移動的 SE，與跳到新無異曲線的 IE。',
      analogy: '手搖飲突然半價時，你多買兩杯有兩個心理原因：(1) 替代效果「它變便宜了，改喝它少買咖啡」；(2) 所得效果「省下來的錢讓我感覺變有錢，整個人更大方了」。',
      bullets: [
        '替代效果（SE）：永遠與價格變動「反方向」（\\(P_X \\downarrow \\Rightarrow X \\uparrow\\)）。',
        '正常財（Normal Good）：\\(P_X \\downarrow\\) 實質所得上升，IE 使 \\(X \\uparrow\\)（與 SE 同向）。',
        '一般劣等財（Inferior Good）：\\(P_X \\downarrow\\) 使 IE 讓 \\(X \\downarrow\\)，但 \\(|SE| > |IE|\\)，故總需求量仍上升。',
        '季芬財（Giffen Good）：極端劣等財，\\(|IE| > |SE|\\)，導致 \\(P_X \\downarrow\\) 反而買更少（違反需求法則）。',
      ],
      formula: 'TE = SE + IE',
      walkthrough: {
        source: 'Ch.4 練習題 #16（用正負號秒判財貨類型）',
        miniQuestion: '當 x 降價時：總需求量上升（TE > 0）；替代效果使購買量增加（SE > 0），但所得效果卻使購買量減少（IE < 0）。請問 x 是什麼財？',
        mappings: [
          { clue: '降價 → 實質所得上升，IE 卻買更少', symbol: 'IE', value: '< 0（反向）' },
          { clue: '降價 → 總需求量仍上升', symbol: 'TE = SE + IE', value: '> 0（符合需求法則）' },
        ],
        substitutionLatex: 'IE < 0 \\text{ (劣等財)},\\quad \\text{且 } |SE| > |IE| \\implies TE > 0 \\text{ (非季芬財)}',
        takeaway: '判題兩步驟：(1) 先看 IE 方向決定正常/劣等財；(2) 再看 TE 有沒有違反需求法則決定是不是季芬財！',
      },
      examTip: '注意「高所得家庭子女數較少」不能直接推論子女是劣等財，因為養育的機會成本上升屬於替代效果！',
    },
  ],
  traps: [
    {
      id: 'ch4-t1',
      myth: '無異曲線圖的橫軸與縱軸代表「兩種商品的效用水準」。',
      truth: '橫縱軸代表的是「兩種商品的消費數量（X, Y）」！效用水準是由「哪一條無異曲線（越往右上方越高）」來表示。',
      source: 'Ch.4 練習題 #10',
    },
    {
      id: 'ch4-t2',
      myth: '同一條無異曲線上的兩點，因為效用一樣，所以邊際替代率（MRS）也一樣。',
      truth: '錯！一般凸向原點的無異曲線斜率一直在變，越往右下越平緩，代表 MRS 遞減。',
      source: 'Ch.4 練習題 #8',
    },
    {
      id: 'ch4-t3',
      myth: '價格下跌時，只要所得效果讓人少買（劣等財），就一定違反需求法則。',
      truth: '一般劣等財雖然 IE 讓人少買，但只要 |SE| > |IE|，總需求量仍會上升！只有極端到 |IE| > |SE| 才是季芬財。',
      source: 'Ch.4 練習題 #16',
    },
    {
      id: 'ch4-t4',
      myth: '完全互補品（如咖啡配奶精）降價時，也會有替代效果。',
      truth: '完全互補品的 L 型曲線沒有平滑彎弧，價格變動時「替代效果永遠為 0（SE = 0）」，總效果 100% 來自所得效果。',
      source: 'Ch.4 計算題 #7、#11',
    },
  ],
  quizzes: [
    {
      id: 'ch4-q01',
      source: 'Ch.4 練習題 #1',
      question: 'Which of the following represents a consumer’s optimum?',
      options: [
        '\\(\\frac{MU_x}{MU_y} = \\frac{P_y}{P_x}\\)',
        '\\(\\frac{MU_x}{P_y} = \\frac{MU_y}{P_x}\\)',
        '\\(\\frac{MU_x}{P_x} = \\frac{MU_y}{P_y}\\)',
        '\\(\\frac{MU_y}{MU_x} = \\frac{P_x}{P_y}\\)',
      ],
      answerIndex: 2,
      explanation:
        '消費者最適選擇代表花在各種物品的最後 1 塊錢邊際效用必須相等，即 \\(MU_x / P_x = MU_y / P_y\\)，同時滿足預算限制式。',
    },
    {
      id: 'ch4-q02',
      source: 'Ch.4 練習題 #2',
      question:
        'Wendy receives 3 units of utility from the last dollar spent on each of the other goods she consumes. If hamburgers cost $4 each, how many hamburgers will she consume per month if she maximizes utility?',
      table: {
        headers: ['Hamburgers', '1', '2', '3', '4', '5', '6'],
        rows: [['Marginal Utility', '20', '16', '12', '8', '4', '0']],
      },
      options: ['2', '3', '4', '5'],
      answerIndex: 1,
      explanation:
        '漢堡單價 $4，計算各數量的 \\(MU/P\\) 依序為 5, 4, 3, 2, 1, 0。當消費 3 個漢堡時，\\(MU/P = 12/4 = 3\\)，恰好等於其他商品最後 1 元的邊際效用 3，達到效用極大。',
    },
    {
      id: 'ch4-q03',
      source: 'Ch.4 練習題 #3',
      question:
        'Beer and pretzels are normal goods. When the price of beer falls, the substitution effect causes',
      options: [
        'the consumer to feel richer, so the consumer buys more pretzels.',
        'the consumer to feel richer, so the consumer buys less pretzels.',
        'pretzels to be relatively more expensive, so the consumer buys less pretzels.',
        'pretzels to be relatively less expensive, so the consumer buys more pretzels.',
      ],
      answerIndex: 2,
      explanation:
        '替代效果是「用相對便宜的商品替代相對變貴的商品」。Beer 降價使 pretzels 相對變貴，故替代效果會使消費者少買 pretzels（感覺變有錢則是所得效果）。',
    },
    {
      id: 'ch4-q04',
      source: 'Ch.4 練習題 #4',
      question:
        'Amy spends all of her income on jewelry and jeans, and the price of a pair of jeans is three times the price of jewelry. In order to maximize total utility, Amy should',
      options: [
        'buy three times as much jewelry as pairs of jeans.',
        'buy three times as many pairs of jeans as jewelry.',
        'buy both items until the marginal utility of jewelry is three times the marginal utility of a pair of jeans.',
        'buy both items until the marginal utility of a pair of jeans is three times the marginal utility of jewelry.',
      ],
      answerIndex: 3,
      explanation:
        '由 \\(P_{jeans} = 3 P_{jewelry}\\) 與效用極大條件 \\(MU_{jewelry}/P_{jewelry} = MU_{jeans}/(3P_{jewelry})\\)，可得 \\(MU_{jeans} = 3 MU_{jewelry}\\)。',
    },
    {
      id: 'ch4-q10',
      source: 'Ch.4 練習題 #10',
      question: 'Each of the following are characteristics of an indifference curve map except',
      options: [
        'moving northeast to a new indifference curve will increase utility.',
        'points on the same indifference curve yield equal utility.',
        'the axes represent levels of utility for each of the goods.',
        'indifference curves cannot cross.',
      ],
      answerIndex: 2,
      explanation:
        '無異曲線圖的橫軸與縱軸代表的是「兩種商品的消費數量」，而不是效用水準！因此 (C) 是錯誤敘述。',
    },
    {
      id: 'ch4-q15',
      source: 'Ch.4 練習題 #15',
      question:
        'Suppose a consumer has preferences over two goods, x and y, which are perfect substitutes. In particular, two units of x is equivalent to one unit of y. If the price of x is $1, the price of y is $3, and the consumer has $30 of income, how much of each good should the consumer purchase to maximize satisfaction?',
      options: [
        'Thirty units of x and zero units of y.',
        'Zero units of x and ten units of y.',
        'Fifteen units of x and five units of y.',
        'Twelve units of x and six units of y.',
      ],
      answerIndex: 0,
      explanation:
        '完全替代品 \\(MRS = MU_x/MU_y = 1/2\\)，而價格比 \\(P_x/P_y = 1/3\\)。因 \\(MU_x/P_x = 1/1 = 1 > MU_y/P_y = 2/3\\)，花在 x 永遠更划算，故 $30 全部買 x（30 單位 x、0 單位 y）。',
    },
    {
      id: 'ch4-q16',
      source: 'Ch.4 練習題 #16',
      question:
        'Suppose the price of good x falls. As a result, the quantity demanded for good x increases. For this consumer, the substitution effect induced the consumer to purchase more x while the income effect induced the consumer to purchase less x. We can infer that',
      options: [
        'x is a normal good.',
        'x is an inferior good.',
        'x is a Giffen good.',
        'x is a luxury good.',
      ],
      answerIndex: 1,
      explanation:
        '價格下跌使實質所得增加，所得效果卻導致買更少 x，表示 x 為劣等財（Inferior good）；又因總需求量仍上升（符合需求法則，\\(|SE| > |IE|\\)），所以不是季芬財。',
    },
    {
      id: 'ch4-q18',
      source: 'Ch.4 練習題 #18',
      question:
        'Alicia is a vegetarian, so beef provides no additional utility to Alicia. She loves potatoes, however. If we draw beef on the horizontal axis and potatoes on the vertical axis, her indifference curves will',
      options: [
        'slope downward.',
        'be vertical straight lines.',
        'slope upward.',
        'be horizontal straight lines.',
      ],
      answerIndex: 3,
      explanation:
        '橫軸（牛肉）為中立財，無論牛肉數量怎麼增減都不影響效用，只要縱軸（馬鈴薯）數量固定，效用就一樣，故無異曲線為水平直線。',
    },
    {
      id: 'ch4-q20',
      source: 'Ch.4 練習題 #20',
      question:
        'At the consumer’s current consumption bundle (X on horizontal axis, Y on vertical axis), the consumer is spending all available income, and the marginal rate of substitution is less than the slope of the budget constraint. We can conclude that the consumer',
      options: [
        'is currently maximizing satisfaction.',
        'could increase satisfaction by consuming more X and less Y.',
        'could increase satisfaction by consuming less X and more Y.',
        'could purchase more X and more Y and increase total satisfaction.',
      ],
      answerIndex: 2,
      explanation:
        '\\(MRS = MU_X/MU_Y < P_X/P_Y \\Rightarrow MU_X/P_X < MU_Y/P_Y\\)。最後 1 元買 Y 帶來的效用大於買 X，故應「減少 X、增加 Y」以提高總效用。',
    },
    {
      id: 'ch4-q28',
      source: 'Ch.4 練習題 #28',
      question:
        '假設消費者現有 2 個蘋果和 3 個蓮霧，如果要該名消費者放棄 1 個蓮霧，他必須要再取得 2 個蘋果才能維持原來的效用。現在蘋果的市價是 15 元，蓮霧是 25 元。請問消費者會做什麼決定？',
      options: [
        '多消費蘋果，少消費蓮霧',
        '少消費蘋果，多消費蓮霧',
        '維持原狀',
        '不能確定',
      ],
      answerIndex: 1,
      explanation:
        '設蘋果為 X、蓮霧為 Y。\\(MRS = |\\Delta Y / \\Delta X| = |-1/2| = 1/2 = MU_X / MU_Y\\)，故 \\(MU_X : MU_Y = 1 : 2\\)。比較每元邊際效用：\\(MU_X / 15 = 1/15 < MU_Y / 25 = 2/25\\)，因此應「少消費蘋果，多消費蓮霧」。',
    },
  ],
  workedExamples: [
    {
      id: 'ch4-w01',
      source: 'Ch.4 計算題 #2',
      title: '阿忠的效用極大化（離散表格法）',
      prompt:
        '假設阿忠的所得為 14 元，財貨 X 的價格為 3 元，財貨 Y 的價格為 2 元，財貨 X 及 Y 的總效用如下表。請問阿忠如何支配所得方能獲得最大滿足（求最適數量 X、Y 與剩餘所得 I）？總效用為多少？',
      table: {
        headers: ['數量 Q', '0', '1', '2', '3', '4', '5'],
        rows: [
          ['財貨 X 總效用 (TUx)', '0', '25', '43', '55', '60', '60'],
          ['財貨 Y 總效用 (TUy)', '0', '16', '24', '30', '34', '34'],
        ],
      },
      interactiveChecks: [
        { id: 'c4w1-x', label: '最適 X 數量', unit: '單位', expected: 3, genericHint: '找 MUx/Px = MUy/Py 且總支出 ≤ 14 的組合。' },
        { id: 'c4w1-y', label: '最適 Y 數量', unit: '單位', expected: 2, genericHint: '當 Y = 2 時，MUy = 24 - 16 = 8，MUy/Py = 8/2 = 4。' },
        { id: 'c4w1-i', label: '剩餘所得 I*', unit: '元', expected: 1, specificMistakes: [{ value: 0, message: '再算一次總支出：3×3 + 2×2 = 13 元，14 元扣掉 13 元還剩 1 元喔！' }], genericHint: '總所得 14 元減去 (3·X* + 2·Y*)。' },
        { id: 'c4w1-tu', label: '最大總效用 TU', unit: '單位', expected: 79, genericHint: '查表將 TUx(X=3) 與 TUy(Y=2) 相加：55 + 24。' },
      ],
      hints: [
        '先由總效用相減求出各單位的邊際效用 \\(MU_X\\) 與 \\(MU_Y\\)。',
        '再各自除以價格（\\(P_X=3, P_Y=2\\)），算出每塊錢的邊際效用 \\(MU_X/P_X\\) 與 \\(MU_Y/P_Y\\)。',
        '從最高 \\(MU/P\\) 開始依序購買，並檢查總支出不可超過 14 元！',
      ],
      solutionSteps: [
        {
          label: 'Step 1：計算 MU 與 MU/P',
          content:
            'X 的 \\(MU_X\\) 為 25, 18, 12, 5, 0 → \\(MU_X/3\\) 為 8.33, 6, 4, 1.67, 0。\nY 的 \\(MU_Y\\) 為 16, 8, 6, 4, 0 → \\(MU_Y/2\\) 為 8, 4, 3, 2, 0。',
        },
        {
          label: 'Step 2：尋找均衡點並檢驗預算',
          content:
            '當 \\(X = 3, Y = 2\\) 時，\\(MU_X/P_X = 12/3 = 4\\)，且 \\(MU_Y/P_Y = 8/2 = 4\\)，兩者相等！',
          formula: '3(3) + 2(2) = 9 + 4 = 13 \\le 14',
        },
        {
          label: 'Step 3：得出最適組合與總效用',
          content:
            '剩下 1 元不足以再購買任何一單位 X 或 Y，故最適選擇為 \\(X^* = 3, Y^* = 2\\)，剩餘所得 \\(I^* = 1\\) 元。',
          formula: 'TU = TU_X(3) + TU_Y(2) = 55 + 24 = 79',
        },
      ],
    },
    {
      id: 'ch4-w02',
      source: 'Ch.4 計算題 #10',
      title: '「東華 KTV」分段收費預算限制線',
      prompt:
        '小林有現金 1500 元，想帶朋友去「東華 KTV」唱歌。收費方式為「包廂費 300 元，免費歡唱 3 個小時，3 個小時後若想繼續唱則每小時收費 150 元」。請寫出並說明小林的預算限制線（X 為唱歌小時數，Y 為其他商品）。',
      interactiveChecks: [
        { id: 'c4w2-rem', label: '扣完包廂費剩餘預算', unit: '元', expected: 1200, genericHint: '1500 元先扣除 300 元固定包廂費。' },
        { id: 'c4w2-max', label: '最多可唱幾小時（X 截距）', unit: '小時', expected: 11, specificMistakes: [{ value: 8, message: '8 小時是 1200÷150 續唱的時數，別忘了加上原本免費歡唱的 3 小時！' }, { value: 10, message: '記得先扣 300 元包廂費，再用剩下的 1200 元 ÷ 150 元 + 免費 3 小時！' }], genericHint: '免費 3 小時 + (1200 ÷ 150) 續唱小時。' },
      ],
      hints: [
        '只要進場唱歌（\\(0 < X \\le 3\\)），就必須先付 300 元包廂費，剩下 1200 元可買其他商品 Y。',
        '超過 3 小時後（\\(X \\ge 3\\)），多唱的 \\((X - 3)\\) 小時每小時要再付 150 元。',
      ],
      solutionSteps: [
        {
          label: 'Step 1：列出分段預算限制式',
          content: '將總預算 1500 元扣除 300 元包廂費後剩 1200 元：',
          formula: '\\begin{cases} P_Y Y = 1200 & \\text{if } 0 < X \\le 3 \\\\ 150(X - 3) + P_Y Y = 1200 & \\text{if } X \\ge 3 \\end{cases}',
        },
        {
          label: 'Step 2：找出關鍵折點與截距',
          content:
            '在 \\(0 \\le X \\le 3\\) 區間內，預算線為高度 \\(Y = 1200/P_Y\\) 的水平線（不花額外費用）；超過 \\(X = 3\\) 開始向右下方傾斜，當 \\(Y = 0\\) 時 \\(150(X-3)=1200 \\Rightarrow X = 11\\) 小時（X 軸截距為 11）。',
        },
      ],
    },
    {
      id: 'ch4-w03',
      source: 'Ch.4 計算題 #9',
      title: '完全互補品三財貨最適消費（咖啡 + 糖 + 奶精）',
      prompt:
        '小林喝咖啡固定比例為：1 杯咖啡（X）、2 顆糖（Y）、3 顆奶精（Z）。市場價格 \\(P_X = 40\\) 元、\\(P_Y = 2\\) 元、\\(P_Z = 3\\) 元，總預算 265 元，求小林最適消費數量 X、Y、Z。',
      interactiveChecks: [
        { id: 'c4w3-x', label: '咖啡 X', unit: '杯', expected: 5, genericHint: '1 組套組成本 = 40×1 + 2×2 + 3×3 = 53 元，用 265 ÷ 53。' },
        { id: 'c4w3-y', label: '糖 Y', unit: '顆', expected: 10, genericHint: '每杯咖啡配 2 顆糖，Y = 2X。' },
        { id: 'c4w3-z', label: '奶精 Z', unit: '顆', expected: 15, genericHint: '每杯咖啡配 3 顆奶精，Z = 3X。' },
      ],
      hints: [
        '完全互補品一定會消費在固定比例線上：\\(Y = 2X\\)、\\(Z = 3X\\)。',
        '把一組「完整咖啡套組」的成本算出來，直接除以總預算！',
      ],
      solutionSteps: [
        {
          label: 'Step 1：建立比例關係',
          content: '因為只有依固定比例沖調才有效用，故最適點必滿足：',
          formula: 'X = \\frac{Y}{2} = \\frac{Z}{3} \\quad \\Longrightarrow \\quad Y = 2X,\\; Z = 3X',
        },
        {
          label: 'Step 2：代入預算限制式求解',
          content: '每「1 組」的成本為 \\(40(1) + 2(2) + 3(3) = 40 + 4 + 9 = 53\\) 元。',
          formula: '40X + 2(2X) + 3(3X) = 265 \\implies 53X = 265 \\implies X = 5,\\; Y = 10,\\; Z = 15',
        },
      ],
    },
    {
      id: 'ch4-w04',
      source: 'Ch.4 問答題 #8',
      title: '觀念評論：「所得提高、生育率下降」代表子女是劣等財嗎？',
      prompt:
        '根據「貧窮家庭的子女數比富裕家庭多」，可否推論「子女為劣等物品（inferior goods）」？請以替代效果與所得效果評論。',
      hints: [
        '所得提高時，不只是荷包變厚，父母「時間的機會成本（養育子女的相對價格）」也同時上升了！',
      ],
      solutionSteps: [
        {
          label: 'Step 1：結論（敘述錯誤）',
          content:
            '不能單純推論子女為劣等財！經濟發展過程中生育率下降，是「替代效果」與「所得效果」共同作用的結果。',
        },
        {
          label: 'Step 2：拆解兩個效果',
          content:
            '(1) 替代效果：所得提高代表父母時間的機會成本提高，養兒育女的相對價格上升，促使家庭減少生育。\n(2) 所得效果：假設子女為正常財，實質所得增加會使家庭想多生。\n當「替代效果（減少生育）大於所得效果（增加生育）」時，即使子女是正常財，總生育數仍會下降！',
        },
      ],
    },
  ],
};
