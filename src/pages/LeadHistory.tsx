import React, { useState, useEffect } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { 
  Search, 
  History, 
  Calendar, 
  Trash2, 
  Download, 
  ChevronRight,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { toast } from 'sonner';
import { leadService } from '../services/leadService';
import type { SearchLog, Lead } from '../types';
import { Table } from '../components/ui/Table';
import { Button } from '../components/ui/Button';

export const LeadHistory: React.FC = () => {
  const [historyLogs, setHistoryLogs] = useState<SearchLog[]>([]);
  const [selectedLog, setSelectedLog] = useState<SearchLog | null>(null);
  const [savedLeadIds, setSavedLeadIds] = useState<string[]>([]);
  const [filterQuery, setFilterQuery] = useState('');

  const loadHistoryLogs = () => {
    const logs = leadService.getSearchHistory();
    setHistoryLogs(logs);
    if (logs.length > 0 && !selectedLog) {
      setSelectedLog(logs[0]);
    }
    const saved = leadService.getSavedLeads();
    setSavedLeadIds(saved.map(s => s.id));
  };

  useEffect(() => {
    loadHistoryLogs();
  }, []);

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear search history?')) {
      leadService.clearSearchHistory();
      setHistoryLogs([]);
      setSelectedLog(null);
      toast.success('Search log history cleared.');
    }
  };

  const handleSaveLead = (lead: Lead) => {
    leadService.saveLead(lead);
    loadHistoryLogs();
    toast.success(`Saved "${lead.name}" to prospects.`);
  };

  const handleUnsaveLead = (leadId: string) => {
    leadService.unsaveLead(leadId);
    loadHistoryLogs();
    toast.info('Removed prospect.');
  };

  // Filter history list
  const filteredLogs = historyLogs.filter(log => 
    log.prompt.toLowerCase().includes(filterQuery.toLowerCase())
  );

  // Format Recharts data (map logs chronologically)
  const chartData = [...historyLogs]
    .reverse()
    .map(log => ({
      name: log.prompt.length > 20 ? `${log.prompt.substring(0, 17)}...` : log.prompt,
      leads: log.leadsCount,
      score: log.averageScore,
      date: new Date(log.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
    }));

  const handleExportLog = (log: SearchLog) => {
    import('../services/exportService').then(({ exportService }) => {
      exportService.exportToCSV(log.leads, `leadforge_export_${log.id}.csv`);
      toast.success('Spreadsheet successfully exported!');
    });
  };

  return (
    <div className="flex flex-col gap-8">
      
      {/* Analytics Visualization Section */}
      {historyLogs.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Average Quality score chart */}
          <div className="lg:col-span-7 glass-panel p-5 rounded-2xl border border-white/5 shadow-glass flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white tracking-wide uppercase flex items-center gap-1.5">
                  <TrendingUp className="h-4.5 w-4.5 text-brand-indigo" />
                  <span>Pipeline Quality over Searches</span>
                </h3>
                <p className="text-[10px] text-brand-textMuted mt-0.5">Average AI Lead Rating Index</p>
              </div>
            </div>

            <div className="h-56 w-full text-xs font-mono">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                  <XAxis dataKey="date" stroke="rgba(255,255,255,0.3)" />
                  <YAxis domain={[0, 100]} stroke="rgba(255,255,255,0.3)" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0c0b25', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                    labelStyle={{ color: '#fff', fontWeight: 'bold' }}
                    itemStyle={{ color: '#6366f1' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#6366f1" fillOpacity={1} fill="url(#colorScore)" strokeWidth={2} name="AI Score Index" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Leads count per search chart */}
          <div className="lg:col-span-5 glass-panel p-5 rounded-2xl border border-white/5 shadow-glass flex flex-col gap-4">
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide uppercase flex items-center gap-1.5">
                <Cpu className="h-4.5 w-4.5 text-brand-cyan" />
                <span>Leads Discovery Rate</span>
              </h3>
              <p className="text-[10px] text-brand-textMuted mt-0.5">Total verified matches generated</p>
            </div>

            <div className="h-56 w-full text-xs font-mono">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                  <XAxis dataKey="date" stroke="rgba(255,255,255,0.3)" />
                  <YAxis stroke="rgba(255,255,255,0.3)" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0c0b25', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px' }}
                    labelStyle={{ color: '#fff', fontWeight: 'bold' }}
                    itemStyle={{ color: '#06b6d4' }}
                  />
                  <Bar dataKey="leads" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Leads Count" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Main split dashboard view */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Historical Logs List */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="glass-panel border border-white/10 rounded-2xl p-5 shadow-glass flex flex-col gap-4">
            
            {/* Search filter and Clear action */}
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Scrape Queries Logs</span>
              {historyLogs.length > 0 && (
                <button
                  onClick={handleClearHistory}
                  className="text-brand-rose hover:underline text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Clear All</span>
                </button>
              )}
            </div>

            {/* Filter Search Input */}
            <div className="relative flex items-center">
              <Search className="absolute left-3.5 h-4 w-4 text-brand-textMuted" />
              <input
                type="text"
                placeholder="Search history prompts..."
                value={filterQuery}
                onChange={e => setFilterQuery(e.target.value)}
                className="w-full bg-brand-dark/50 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-xs text-white transition-all outline-none focus:border-brand-indigo"
              />
            </div>

            {/* List logs */}
            <div className="flex flex-col gap-2 max-h-96 overflow-y-auto pr-1">
              {filteredLogs.length === 0 ? (
                <p className="text-center py-6 text-xs text-brand-textMuted">No queries stored in index.</p>
              ) : (
                filteredLogs.map((log) => (
                  <button
                    key={log.id}
                    onClick={() => setSelectedLog(log)}
                    className={`
                      text-left p-3.5 rounded-xl border transition-all flex items-center justify-between group cursor-pointer
                      ${selectedLog?.id === log.id 
                        ? 'bg-brand-indigo/10 border-brand-indigo/35 text-white' 
                        : 'bg-white/5 border-transparent text-brand-textSecondary hover:bg-white/10'
                      }
                    `}
                  >
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="text-xs font-bold truncate pr-3 group-hover:text-white transition-colors">{log.prompt}</span>
                      <span className="text-[9px] text-brand-textMuted flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(log.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="text-xs font-extrabold px-1.5 py-0.5 rounded bg-white/5 text-brand-indigo">{log.leadsCount}</span>
                      <ChevronRight className="h-3.5 w-3.5 text-brand-textMuted group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                ))
              )}
            </div>

          </div>
        </div>

        {/* Right Column: Detailed Leads Inspections table */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          {selectedLog ? (
            <div className="flex flex-col gap-4 h-full">
              <div className="flex justify-between items-center px-1">
                <div className="flex flex-col">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wide">Inspection Log Results</h3>
                  <p className="text-[10px] text-brand-textMuted mt-0.5 font-mono italic truncate max-w-lg">Prompt: "{selectedLog.prompt}"</p>
                </div>
                <Button
                  variant="glass"
                  size="sm"
                  leftIcon={<Download className="h-4 w-4" />}
                  onClick={() => handleExportLog(selectedLog)}
                >
                  Export CSV
                </Button>
              </div>

              <Table
                leads={selectedLog.leads}
                onSave={handleSaveLead}
                onUnsave={handleUnsaveLead}
                savedLeadIds={savedLeadIds}
              />
            </div>
          ) : (
            <div className="glass-panel border border-white/5 rounded-2xl p-16 text-center flex flex-col items-center justify-center gap-3 h-full">
              <History className="h-10 w-10 text-brand-textMuted opacity-35" />
              <div>
                <h4 className="text-white font-bold text-sm">Select query results to inspect</h4>
                <p className="text-xs text-brand-textMuted mt-1">Review verified directory profiles, locations, and scores.</p>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
export default LeadHistory;
