import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, Database, Network } from 'lucide-react';

interface LoadingScreenProps {
  percent: number;
  message: string;
  step: 'searching' | 'analyzing' | 'scoring' | 'contacts' | 'preparing' | 'complete';
}

const TERMINAL_LOGS = {
  searching: [
    'Initializing LeadForge crawl engine...',
    'Querying local registers & index records...',
    'Matching keyword clusters across Google Maps metadata...',
    'Found matching domain records...'
  ],
  analyzing: [
    'Opening virtual HTTP request channels...',
    'Checking SSL certificates and header parameters...',
    'Parsing meta tags, headings, and schema structures...',
    'Evaluating page speed indexes & performance scores...'
  ],
  scoring: [
    'Running semantic score assessment formulas...',
    'Cross-referencing domain age & authority records...',
    'Scoring lead quality rating indicators (A+ to C)...',
    'Flagging business potential & outreach fit...'
  ],
  contacts: [
    'Extracting public email listings and generic forms...',
    'Scraping LinkedIn company identifiers & personnel indexes...',
    'Validating phone numbers against regional telecom registers...',
    'Verifying MX record status for email deliverables...'
  ],
  preparing: [
    'Packaging pipeline structures to memory layers...',
    'Compressing results dataset into relational JSON tables...',
    'Calculating search analytics indexes...'
  ]
};

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  percent,
  message,
  step
}) => {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    if (step === 'complete') return;
    
    // Pick log snippets based on active stage
    const currentList = TERMINAL_LOGS[step] || [];
    setLogs([]);
    
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < currentList.length) {
        setLogs(prev => [...prev, currentList[idx]]);
        idx++;
      } else {
        clearInterval(interval);
      }
    }, 450);

    return () => clearInterval(interval);
  }, [step]);

  const getStepIcon = (activeStep: string) => {
    switch (activeStep) {
      case 'searching': return <Database className="h-5 w-5 text-brand-indigo animate-pulse" />;
      case 'analyzing': return <Network className="h-5 w-5 text-brand-cyan animate-spin-slow" />;
      case 'scoring': return <Cpu className="h-5 w-5 text-brand-purple animate-bounce" />;
      default: return <Terminal className="h-5 w-5 text-brand-emerald" />;
    }
  };

  return (
    <div className="w-full glass-panel border border-white/10 rounded-2xl p-6 shadow-glass flex flex-col gap-6 relative overflow-hidden">
      {/* Background Aurora overlay */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-indigo/10 rounded-full blur-2xl" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-purple/10 rounded-full blur-2xl" />

      {/* Pipeline Status Indicator */}
      <div className="flex items-center justify-between border-b border-white/5 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-white/5">
            {getStepIcon(step)}
          </div>
          <div>
            <h4 className="text-white font-bold tracking-wide">LeadForge Pipeline Engine</h4>
            <p className="text-xs text-brand-textMuted uppercase tracking-wider font-semibold">Active State: {step}</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-2xl font-extrabold text-white text-gradient-neon">{percent}%</span>
        </div>
      </div>

      {/* Progress Bar Wrapper */}
      <div className="w-full bg-white/5 h-2.5 rounded-full overflow-hidden border border-white/5 relative">
        <motion.div 
          className="h-full bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-cyan rounded-full"
          initial={{ width: '0%' }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
      </div>

      {/* Pipeline Console Terminal */}
      <div className="bg-brand-darker/70 rounded-xl p-4 border border-white/5 font-mono text-xs text-brand-textSecondary flex flex-col gap-2 min-h-[160px] max-h-[180px] overflow-y-auto">
        <div className="flex items-center gap-2 text-brand-indigo font-bold pb-1">
          <Terminal className="h-3.5 w-3.5" />
          <span>CONSOLE LOG OUTPUT</span>
        </div>

        {logs.map((log, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-start gap-2 text-brand-textSecondary"
          >
            <span className="text-brand-textMuted select-none">&gt;</span>
            <span className={i === logs.length - 1 ? 'text-white' : ''}>{log}</span>
          </motion.div>
        ))}

        {step !== 'complete' && (
          <div className="flex items-center gap-2 text-brand-cyan animate-pulse">
            <span className="text-brand-textMuted select-none">&gt;</span>
            <span className="inline-block w-2 h-4 bg-brand-cyan" />
            <span>Processing pipeline...</span>
          </div>
        )}
      </div>

      {/* Current Task Description */}
      <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 text-center">
        <p className="text-sm font-semibold text-white">{message}</p>
      </div>
    </div>
  );
};
export default LoadingScreen;
