import React from 'react';
import { motion } from 'framer-motion';
import { rateSharpeRatio, ratePERatio, rateDividendYield } from '../utils/metricRatings';

const MetricItem = ({ label, value, type }) => {
    const hasValue = value !== null && value !== undefined && Number.isFinite(Number(value));
    const numVal = hasValue ? Number(value) : null;

    let rating;
    if (type === 'sharpe') {
        rating = rateSharpeRatio(numVal);
    } else if (type === 'pe') {
        rating = ratePERatio(numVal);
    } else if (type === 'div') {
        rating = rateDividendYield(numVal);
    } else {
        rating = rateSharpeRatio(null);
    }

    return (
        <div className={`flex flex-col p-3 rounded-lg border ${rating.bg} ${rating.border}`}>
            <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs text-fin-text-secondary uppercase tracking-wider font-semibold truncate">{label}</span>
                {rating.key !== 'neutral' && (
                    <span className={`text-[9px] font-semibold uppercase tracking-wide px-1.5 py-0.5 rounded ${rating.badgeBg} ${rating.text}`}>
                        {rating.label}
                    </span>
                )}
            </div>
            <span className={`text-2xl font-bold font-mono ${rating.text}`}>
               {numVal === null ? 'N/A' : (type === 'div' ? `${numVal.toFixed(2)}%` : numVal.toFixed(2))}
            </span>
        </div>
    );
};

const TeamMetricsCard = ({ metrics }) => {
  if (!metrics) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-fin-card border border-fin-border rounded-xl p-4 w-full h-full flex flex-col justify-center"
    >
        <h3 className="text-sm text-fin-text-primary font-bold mb-3 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-fin-text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
            Portfolio Metrics
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <MetricItem label="Avg Sharpe Ratio" value={metrics.sharpe_ratio} type="sharpe" />
            <MetricItem label="Avg P/E Ratio" value={metrics.pe_ratio} type="pe" />
            <MetricItem label="Avg Div. Yield" value={metrics.dividend_yield} type="div" />
        </div>
    </motion.div>
  );
};

export default TeamMetricsCard;
