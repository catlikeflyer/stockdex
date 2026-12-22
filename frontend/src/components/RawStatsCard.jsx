import React from 'react';
import { motion } from 'framer-motion';
import {
  RATING_STYLES,
  rateSharpeRatio,
  ratePERatio,
  rateDividendYield,
  rateBeta,
  rateMarketCap,
  rateAvgVolume,
  rate52WHigh,
  rate52WLow,
} from '../utils/metricRatings';

const formatNumber = (num) => {
  if (num === null || num === undefined || num === '') return 'N/A';
  const n = Number(num);
  if (!Number.isFinite(n) || n === 0) return 'N/A';
  if (n >= 1e12) return (n / 1e12).toFixed(2) + 'T';
  if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  return n.toLocaleString();
};

const isFiniteNum = (val) => val !== null && val !== undefined && val !== '' && Number.isFinite(Number(val));

const metricDefinitions = {
  'Sharpe Ratio': {
    desc: 'Annualized risk-adjusted return above a 4% risk-free rate.',
    guide: 'Good: >= 1.0 | Normal: 0.5–1.0 | Bad: < 0.5',
  },
  'P/E Ratio': {
    desc: "Ratio of a company's share price to its earnings per share.",
    guide: 'Good: < 20 | Normal: 20–35 | Bad: >= 35 or <= 0',
  },
  'Div Yield': {
    desc: "Annual dividend payments as a percentage of the stock's price.",
    guide: 'Good: >= 3.0% | Normal: 1.0–3.0% | Bad: < 1.0%',
  },
  Beta: {
    desc: 'Measure of volatility compared to the overall market (1.0 = market).',
    guide: 'Good: < 0.8 | Normal: 0.8–1.4 | Bad: > 1.4',
  },
  'Market Cap': {
    desc: "Total market value of all a company's outstanding shares.",
    guide: 'Good: >= 10B | Normal: 2B–10B | Bad: < 2B',
  },
  'Avg Vol': {
    desc: 'Average number of shares traded per day (liquidity proxy).',
    guide: 'Good: >= 1M | Normal: 200K–1M | Bad: < 200K',
  },
  '52W High': {
    desc: 'Highest trading price in the last 52 weeks (momentum vs current price).',
    guide: 'Good: >= 90% of high | Normal: 75–90% | Bad: < 75%',
  },
  '52W Low': {
    desc: 'Lowest trading price in the last 52 weeks (cushion vs current price).',
    guide: 'Good: >= 25% above | Normal: 10–25% | Bad: < 10%',
  },
};

const RawStatsCard = ({ stats, currentPrice, compact = false }) => {
  if (!stats) return null;

  const items = [
    {
      label: 'Sharpe Ratio',
      value: isFiniteNum(stats.sharpe_ratio) ? Number(stats.sharpe_ratio).toFixed(2) : 'N/A',
      rating: rateSharpeRatio(stats.sharpe_ratio),
    },
    {
      label: 'P/E Ratio',
      value: isFiniteNum(stats.pe_ratio) ? Number(stats.pe_ratio).toFixed(2) : 'N/A',
      rating: ratePERatio(stats.pe_ratio),
    },
    {
      label: 'Div Yield',
      value: isFiniteNum(stats.dividend_yield) ? `${Number(stats.dividend_yield).toFixed(2)}%` : 'N/A',
      rating: rateDividendYield(stats.dividend_yield),
    },
    {
      label: 'Beta',
      value: isFiniteNum(stats.beta) ? Number(stats.beta).toFixed(2) : 'N/A',
      rating: rateBeta(stats.beta),
    },
    {
      label: 'Market Cap',
      value: formatNumber(stats.market_cap),
      rating: rateMarketCap(stats.market_cap),
    },
    {
      label: 'Avg Vol',
      value: formatNumber(stats.avg_volume),
      rating: rateAvgVolume(stats.avg_volume),
    },
    {
      label: '52W High',
      value: isFiniteNum(stats.fifty_two_week_high) ? `$${Number(stats.fifty_two_week_high).toFixed(2)}` : 'N/A',
      rating: rate52WHigh(stats.fifty_two_week_high, currentPrice),
    },
    {
      label: '52W Low',
      value: isFiniteNum(stats.fifty_two_week_low) ? `$${Number(stats.fifty_two_week_low).toFixed(2)}` : 'N/A',
      rating: rate52WLow(stats.fifty_two_week_low, currentPrice),
    },
  ];

  const legendItems = [RATING_STYLES.good, RATING_STYLES.normal, RATING_STYLES.bad];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-fin-card backdrop-blur-md border border-fin-border rounded-xl p-5 w-full h-full flex flex-col justify-center"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 className="text-fin-text-secondary text-xs uppercase tracking-wider font-semibold">Key Metrics</h3>
        <div className="flex items-center gap-2.5 text-[10px] font-medium">
          {legendItems.map((style) => (
            <span key={style.key} className={`flex items-center gap-1 ${style.text}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`}></span>
              {style.label}
            </span>
          ))}
        </div>
      </div>

      <div className={`grid ${compact ? 'grid-cols-2 gap-2.5' : 'grid-cols-2 lg:grid-cols-4 gap-3'}`}>
        {items.map((item) => {
          const def = metricDefinitions[item.label];
          const { rating } = item;
          return (
            <div
              key={item.label}
              className={`flex flex-col justify-between p-3 rounded-lg border ${rating.bg} ${rating.border} transition-colors`}
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <div className="group relative w-fit cursor-help">
                  <span className="text-fin-text-secondary text-[11px] font-medium border-b border-dotted border-fin-text-secondary/40">
                    {item.label}
                  </span>
                  <div className="absolute bottom-full left-0 sm:left-1/2 sm:-translate-x-1/2 mb-2 w-52 p-2.5 bg-slate-900 border border-slate-700 rounded-lg shadow-xl text-xs text-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 pointer-events-none">
                    <p className="mb-1">{def.desc}</p>
                    <p className="text-[10px] text-slate-400 border-t border-slate-700/80 pt-1">{def.guide}</p>
                    <div className="absolute top-full left-6 sm:left-1/2 sm:-translate-x-1/2 -mt-1 border-4 border-transparent border-t-slate-700"></div>
                  </div>
                </div>
                {rating.key !== 'neutral' && (
                  <span className={`text-[9px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded ${rating.badgeBg} ${rating.text}`}>
                    {rating.label}
                  </span>
                )}
              </div>
              <span className={`${compact ? 'text-base' : 'text-lg'} font-bold font-mono ${rating.text}`}>
                {item.value}
              </span>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default RawStatsCard;
