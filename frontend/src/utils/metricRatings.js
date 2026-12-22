export const RATING_STYLES = {
  good: {
    key: 'good',
    label: 'Good',
    text: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/25',
    badgeBg: 'bg-emerald-500/20',
    dot: 'bg-emerald-400',
    hex: '#34d399',
  },
  normal: {
    key: 'normal',
    label: 'Normal',
    text: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/25',
    badgeBg: 'bg-amber-500/20',
    dot: 'bg-amber-400',
    hex: '#fbbf24',
  },
  bad: {
    key: 'bad',
    label: 'Bad',
    text: 'text-red-400',
    bg: 'bg-red-500/10',
    border: 'border-red-500/25',
    badgeBg: 'bg-red-500/20',
    dot: 'bg-red-400',
    hex: '#f87171',
  },
  neutral: {
    key: 'neutral',
    label: 'N/A',
    text: 'text-slate-400',
    bg: 'bg-slate-800/50',
    border: 'border-slate-700/60',
    badgeBg: 'bg-slate-700/40',
    dot: 'bg-slate-500',
    hex: '#94a3b8',
  },
};

const toFiniteNumber = (val) => {
  if (val === null || val === undefined || val === '') return null;
  const num = Number(val);
  return Number.isFinite(num) ? num : null;
};

export const rateSharpeRatio = (val) => {
  const num = toFiniteNumber(val);
  if (num === null) return RATING_STYLES.neutral;
  if (num >= 1.0) return RATING_STYLES.good;
  if (num >= 0.5) return RATING_STYLES.normal;
  return RATING_STYLES.bad;
};

export const ratePERatio = (val) => {
  const num = toFiniteNumber(val);
  if (num === null) return RATING_STYLES.neutral;
  if (num <= 0) return RATING_STYLES.bad;
  if (num < 20) return RATING_STYLES.good;
  if (num < 35) return RATING_STYLES.normal;
  return RATING_STYLES.bad;
};

// Expects percentage units (e.g. 3.2 for 3.2%)
export const rateDividendYield = (val) => {
  const num = toFiniteNumber(val);
  if (num === null) return RATING_STYLES.neutral;
  if (num >= 3.0) return RATING_STYLES.good;
  if (num >= 1.0) return RATING_STYLES.normal;
  return RATING_STYLES.bad;
};

export const rateBeta = (val) => {
  const num = toFiniteNumber(val);
  if (num === null) return RATING_STYLES.neutral;
  if (num < 0.8) return RATING_STYLES.good;
  if (num <= 1.4) return RATING_STYLES.normal;
  return RATING_STYLES.bad;
};

export const rateMarketCap = (val) => {
  const num = toFiniteNumber(val);
  if (num === null || num <= 0) return RATING_STYLES.neutral;
  if (num >= 10e9) return RATING_STYLES.good;
  if (num >= 2e9) return RATING_STYLES.normal;
  return RATING_STYLES.bad;
};

export const rateAvgVolume = (val) => {
  const num = toFiniteNumber(val);
  if (num === null || num <= 0) return RATING_STYLES.neutral;
  if (num >= 1e6) return RATING_STYLES.good;
  if (num >= 2e5) return RATING_STYLES.normal;
  return RATING_STYLES.bad;
};

export const rate52WHigh = (high, currentPrice) => {
  const highNum = toFiniteNumber(high);
  const priceNum = toFiniteNumber(currentPrice);
  if (highNum === null || priceNum === null || highNum <= 0) {
    return RATING_STYLES.neutral;
  }
  const ratio = priceNum / highNum;
  if (ratio >= 0.9) return RATING_STYLES.good;
  if (ratio >= 0.75) return RATING_STYLES.normal;
  return RATING_STYLES.bad;
};

export const rate52WLow = (low, currentPrice) => {
  const lowNum = toFiniteNumber(low);
  const priceNum = toFiniteNumber(currentPrice);
  if (lowNum === null || priceNum === null || lowNum <= 0) {
    return RATING_STYLES.neutral;
  }
  const ratio = priceNum / lowNum;
  if (ratio >= 1.25) return RATING_STYLES.good;
  if (ratio >= 1.1) return RATING_STYLES.normal;
  return RATING_STYLES.bad;
};

// Volatility score rises with beta (higher = more volatile = worse);
// all other radar stats treat higher 0-100 score as healthier.
export const rateRadarStat = (statName, score) => {
  const num = toFiniteNumber(score);
  if (num === null) return RATING_STYLES.neutral;
  if (statName === 'Volatility') {
    if (num < 40) return RATING_STYLES.good;
    if (num <= 70) return RATING_STYLES.normal;
    return RATING_STYLES.bad;
  }
  if (num >= 70) return RATING_STYLES.good;
  if (num >= 40) return RATING_STYLES.normal;
  return RATING_STYLES.bad;
};

// Expects daily VaR as negative decimal (e.g. -0.025)
export const rateVaR = (val) => {
  const num = toFiniteNumber(val);
  if (num === null) return RATING_STYLES.neutral;
  if (num >= -0.02) return RATING_STYLES.good;
  if (num >= -0.04) return RATING_STYLES.normal;
  return RATING_STYLES.bad;
};

// Expects daily CVaR as negative decimal (e.g. -0.032)
export const rateCVaR = (val) => {
  const num = toFiniteNumber(val);
  if (num === null) return RATING_STYLES.neutral;
  if (num >= -0.03) return RATING_STYLES.good;
  if (num >= -0.05) return RATING_STYLES.normal;
  return RATING_STYLES.bad;
};

// Expects daily volatility decimal; annualizes via sqrt(252)
export const rateAnnualizedVolatility = (dailyVol) => {
  const num = toFiniteNumber(dailyVol);
  if (num === null) return RATING_STYLES.neutral;
  const annVol = num * Math.sqrt(252);
  if (annVol < 0.2) return RATING_STYLES.good;
  if (annVol <= 0.35) return RATING_STYLES.normal;
  return RATING_STYLES.bad;
};

// Expects daily mean return decimal; annualizes via * 252
export const rateAnnualizedReturn = (dailyMean) => {
  const num = toFiniteNumber(dailyMean);
  if (num === null) return RATING_STYLES.neutral;
  const annRet = num * 252;
  if (annRet >= 0.1) return RATING_STYLES.good;
  if (annRet >= 0.0) return RATING_STYLES.normal;
  return RATING_STYLES.bad;
};

export const rateCorrelation = (val, isDiagonal = false) => {
  if (isDiagonal) return RATING_STYLES.neutral;
  const num = toFiniteNumber(val);
  if (num === null) return RATING_STYLES.neutral;
  if (num < 0.3) return RATING_STYLES.good;
  if (num <= 0.7) return RATING_STYLES.normal;
  return RATING_STYLES.bad;
};
