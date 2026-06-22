import React from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  growth?: number; // e.g. 12 means +12%
  growthLabel?: string; // e.g. "from last month"
  color?: 'indigo' | 'purple' | 'cyan' | 'emerald' | 'amber';
}

export const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  icon: Icon,
  growth,
  growthLabel = 'vs yesterday',
  color = 'indigo'
}) => {
  const colorMap = {
    indigo: 'from-brand-indigo/10 to-brand-indigo/5 border-brand-indigo/25 text-brand-indigo',
    purple: 'from-brand-purple/10 to-brand-purple/5 border-brand-purple/25 text-brand-purple',
    cyan: 'from-brand-cyan/10 to-brand-cyan/5 border-brand-cyan/25 text-brand-cyan',
    emerald: 'from-brand-emerald/10 to-brand-emerald/5 border-brand-emerald/25 text-brand-emerald',
    amber: 'from-brand-amber/10 to-brand-amber/5 border-brand-amber/25 text-brand-amber'
  };

  const glowShadowMap = {
    indigo: 'group-hover:shadow-neon-indigo',
    purple: 'group-hover:shadow-neon-purple',
    cyan: 'group-hover:shadow-neon-cyan',
    emerald: 'group-hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]',
    amber: 'group-hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]'
  };

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className={`
        glass-panel relative overflow-hidden group rounded-2xl p-6 border border-white/5 
        shadow-glass transition-all duration-300 ${glowShadowMap[color]}
      `}
    >
      {/* Background radial highlight */}
      <div className="absolute -top-12 -right-12 w-28 h-28 bg-white/5 rounded-full blur-xl group-hover:scale-125 transition-transform duration-500" />

      <div className="flex items-center justify-between">
        {/* Title */}
        <span className="text-sm font-bold text-brand-textSecondary tracking-wide uppercase">{title}</span>
        
        {/* Icon container */}
        <div className={`p-2.5 rounded-xl border bg-gradient-to-br ${colorMap[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>

      {/* Value */}
      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold text-white tracking-tight">{value}</span>
      </div>

      {/* Growth */}
      {growth !== undefined && (
        <div className="mt-3 flex items-center gap-1.5 text-xs">
          <span className={`px-2 py-0.5 rounded-full font-bold ${growth >= 0 ? 'bg-brand-emerald/10 text-brand-emerald' : 'bg-brand-rose/10 text-brand-rose'}`}>
            {growth >= 0 ? `+${growth}%` : `${growth}%`}
          </span>
          <span className="text-brand-textMuted font-medium">{growthLabel}</span>
        </div>
      )}
    </motion.div>
  );
};
export default StatsCard;
