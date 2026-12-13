/**
 * Pure mathematical models for interactive microeconomics SVG labs.
 * All domains are strictly bounded to avoid NaN, division by zero, or negative MC.
 */

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

// ============================================================================
// Ch.4: Budget Constraint & Cobb-Douglas Consumer Optimum
// U(X, Y) = X^0.5 * Y^0.5 => Optimal: X* = I / (2 * Px), Y* = I / (2 * Py)
// ============================================================================
export interface BudgetModelInput {
  income: number; // [60, 240]
  px: number;     // [4, 20]
  py: number;     // [4, 20]
}

export interface BudgetModelResult {
  income: number;
  px: number;
  py: number;
  maxX: number;
  maxY: number;
  slope: number; // -Px / Py
  optX: number;
  optY: number;
  utility: number;
  indifferencePoints: { x: number; y: number }[];
}

export function computeBudgetModel(raw: BudgetModelInput): BudgetModelResult {
  const income = clamp(raw.income, 60, 240);
  const px = clamp(raw.px, 4, 20);
  const py = clamp(raw.py, 4, 20);

  const maxX = income / px;
  const maxY = income / py;
  const optX = income / (2 * px);
  const optY = income / (2 * py);
  const utility = Math.sqrt(optX * optY);
  const k = optX * optY; // X * Y = k along U = sqrt(k)

  const indifferencePoints: { x: number; y: number }[] = [];
  const xStart = Math.max(1.2, k / 45);
  const xEnd = 45;
  const steps = 60;
  for (let i = 0; i <= steps; i++) {
    const x = xStart + ((xEnd - xStart) * i) / steps;
    const y = k / x;
    if (y <= 45 && y >= 0) {
      indifferencePoints.push({ x, y });
    }
  }

  return {
    income,
    px,
    py,
    maxX,
    maxY,
    slope: -(px / py),
    optX,
    optY,
    utility,
    indifferencePoints,
  };
}

// ============================================================================
// Ch.5 & Ch.6: Short-Run Cubic Cost Model
// TVC(Q) = 60Q - 12Q^2 + Q^3
// AVC(Q) = 60 - 12Q + Q^2         => min AVC = 24 at Q = 6
// MC(Q)  = 60 - 24Q + 3Q^2        => min MC  = 12 at Q = 4 (always >= 12 > 0)
// TC(Q)  = TFC + TVC(Q)
// When TFC = 256: min ATC = 60 at Q = 8 (exact integer intersection with MC!)
// ============================================================================
export interface CostPoint {
  q: number;
  tc: number;
  tvc: number;
  afc: number;
  avc: number;
  atc: number;
  mc: number;
}

export function evaluateCostAt(qRaw: number, tfcRaw: number): CostPoint {
  const q = clamp(qRaw, 0.5, 11);
  const tfc = clamp(tfcRaw, 64, 320);
  const tvc = 60 * q - 12 * q * q + q * q * q;
  const tc = tfc + tvc;
  const afc = tfc / q;
  const avc = 60 - 12 * q + q * q;
  const atc = tc / q;
  const mc = 60 - 24 * q + 3 * q * q;
  return { q, tc, tvc, afc, avc, atc, mc };
}

export function findMinAtcPoint(tfcRaw: number): { q: number; atc: number } {
  const tfc = clamp(tfcRaw, 64, 320);
  // Solve 2*Q^3 - 12*Q^2 - TFC = 0 via bisection on [6, 12]
  let lo = 6;
  let hi = 12;
  for (let i = 0; i < 40; i++) {
    const mid = (lo + hi) / 2;
    const val = 2 * mid * mid * mid - 12 * mid * mid - tfc;
    if (val < 0) lo = mid;
    else hi = mid;
  }
  const q = (lo + hi) / 2;
  const atc = evaluateCostAt(q, tfc).atc;
  return { q, atc };
}

export function generateCostSeries(tfcRaw: number): CostPoint[] {
  const tfc = clamp(tfcRaw, 64, 320);
  const pts: CostPoint[] = [];
  for (let i = 10; i <= 105; i += 2) {
    pts.push(evaluateCostAt(i / 10, tfc));
  }
  return pts;
}

// ============================================================================
// Ch.6: Competitive Firm Short-Run Decision (TFC = 256 fixed so minATC = 60, minAVC = 24)
// P = MC = 60 - 24Q + 3Q^2 => rising branch Q* = 4 + sqrt((P - 12) / 3)
// ============================================================================
export type CompetitiveStatus = 'shutdown' | 'loss_operate' | 'breakeven' | 'profit';

export interface CompetitiveDecision {
  price: number;
  qStar: number;
  atcAtQ: number;
  avcAtQ: number;
  revenue: number;
  totalCost: number;
  profit: number;
  status: CompetitiveStatus;
  statusLabel: string;
  explanation: string;
}

export function computeCompetitiveDecision(priceRaw: number): CompetitiveDecision {
  const TFC = 256;
  const MIN_AVC = 24;
  const MIN_ATC = 60;
  const price = clamp(priceRaw, 14, 110);

  if (price < MIN_AVC) {
    return {
      price,
      qStar: 0,
      atcAtQ: 0,
      avcAtQ: MIN_AVC,
      revenue: 0,
      totalCost: TFC,
      profit: -TFC,
      status: 'shutdown',
      statusLabel: '短期歇業（Shut Down）',
      explanation: `市場價格 P = $${price.toFixed(0)} 低於最小平均變動成本（min AVC = $24），每賣 1 單位連變動成本都賺不回來，最適策略為停產（Q* = 0），只承擔固定成本虧損 -$256。`,
    };
  }

  const qStar = 4 + Math.sqrt((price - 12) / 3);
  const c = evaluateCostAt(qStar, TFC);
  const revenue = price * qStar;
  const profit = revenue - c.tc;

  let status: CompetitiveStatus = 'profit';
  let statusLabel = '賺取超額經濟利潤（Profit > 0）';
  let explanation = `市場價格 P = $${price.toFixed(0)} 高於最低平均總成本（min ATC = $60），在 P = MC 處生產 Q* = ${qStar.toFixed(2)}，經濟利潤為 +$${profit.toFixed(1)}（長期將吸引新廠商進入）。`;

  if (Math.abs(price - MIN_ATC) < 0.8) {
    status = 'breakeven';
    statusLabel = '損益兩平點（Zero Economic Profit）';
    explanation = `市場價格 P = $${price.toFixed(0)} 恰好等於最小 ATC（$60），在 Q* = 8.00 處達到損益兩平，經濟利潤 = $0（正常利潤，長期均衡狀態）。`;
  } else if (price < MIN_ATC) {
    status = 'loss_operate';
    statusLabel = '虧損但繼續營業（Loss < TFC）';
    explanation = `市場價格 P = $${price.toFixed(0)} 介於 min AVC（$24）與 min ATC（$60）之間：總收益足以支付全部變動成本並補貼部分固定成本，繼續生產虧損 $${Math.abs(profit).toFixed(1)}，比歇業虧損 $256 少！`;
  }

  return {
    price,
    qStar,
    atcAtQ: c.atc,
    avcAtQ: c.avc,
    revenue,
    totalCost: c.tc,
    profit,
    status,
    statusLabel,
    explanation,
  };
}
