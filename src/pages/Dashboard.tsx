import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Sparkles, 
  Database, 
  Target, 
  Zap, 
  Download, 
  History,
  BookmarkCheck,
  CheckCircle2
} from 'lucide-react';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';
import { StatsCard } from '../components/ui/StatsCard';
import { Table } from '../components/ui/Table';
import { LoadingScreen } from '../components/ui/LoadingScreen';
import { Button } from '../components/ui/Button';
import { leadService } from '../services/leadService';
import { aiService } from '../services/aiService';
import type { WorkflowProgress } from '../services/aiService';
import { authService } from '../services/auth';
import type { Lead, User } from '../types';

const PROMPT_SUGGESTIONS = [
  'Find restaurants in Vadodara',
  'Find gyms in Ahmedabad',
  'Find businesses without websites',
  'Find salons needing a website redesign'
];

export const Dashboard: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  // Scraper pipeline states
  const [isScraping, setIsScraping] = useState(false);
  const [scrapeProgress, setScrapeProgress] = useState<WorkflowProgress>({
    step: 'searching',
    message: '',
    percent: 0
  });

  // Results tables states
  const [results, setResults] = useState<Lead[]>([]);
  const [savedLeadIds, setSavedLeadIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'generate' | 'saved'>('generate');
  const [savedLeads, setSavedLeads] = useState<Lead[]>([]);

  const loadUserStateAndSavedLeads = () => {
    const user = authService.getCurrentUser();
    setCurrentUser(user);
    const saved = leadService.getSavedLeads();
    setSavedLeads(saved);
    setSavedLeadIds(saved.map(l => l.id));
  };

  useEffect(() => {
    loadUserStateAndSavedLeads();
  }, []);

  const handleSuggestClick = (suggestion: string) => {
    setPrompt(suggestion);
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      toast.error('Please enter a lead search description prompt.');
      return;
    }

    if (currentUser && currentUser.creditsUsed >= currentUser.creditsLimit) {
      toast.error('Query limit reached! Please upgrade your account in the Pricing tab.');
      return;
    }

    setIsScraping(true);
    setResults([]);
    setScrapeProgress({ step: 'searching', message: 'Initializing crawlers...', percent: 0 });

    try {
      const data = await aiService.searchLeads(prompt, (progress) => {
        setScrapeProgress(progress);
      });
      
      setResults(data);
      loadUserStateAndSavedLeads(); // update credits limits visuals
      
      // Trigger success notifications and confetti
      toast.success(`Success! Found ${data.length} high-scoring business leads.`);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#6366f1', '#a855f7', '#06b6d4']
      });

    } catch (err: any) {
      toast.error(err.message || 'Scraper failed to execute.');
    } finally {
      setIsScraping(false);
    }
  };

  const handleSaveLead = (lead: Lead) => {
    leadService.saveLead(lead);
    loadUserStateAndSavedLeads();
    toast.success(`Saved "${lead.name}" to prospects folder.`);
  };

  const handleUnsaveLead = (leadId: string) => {
    leadService.unsaveLead(leadId);
    loadUserStateAndSavedLeads();
    toast.info('Removed lead from prospects.');
  };

  const handleExportResults = (leadsToExport: Lead[]) => {
    if (leadsToExport.length === 0) {
      toast.error('No leads available to export.');
      return;
    }
    const name = activeTab === 'saved' ? 'leadforge_prospects.csv' : 'leadforge_leads.csv';
    
    // Confetti effect on download
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0 }
    });
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 1 }
    });

    import('../services/exportService').then(({ exportService }) => {
      exportService.exportToCSV(leadsToExport, name);
      toast.success('Spreadsheet report successfully exported to CSV!');
    });
  };

  const creditsRemaining = currentUser ? (currentUser.creditsLimit - currentUser.creditsUsed) : 0;
  const successRate = currentUser ? (currentUser.plan === 'Free' ? 88 : (currentUser.plan === 'Pro' ? 94 : 98)) : 0;

  return (
    <div className="flex flex-col gap-8">
      
      {/* Overview Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatsCard
          title="Total Scraped Leads"
          value={currentUser ? (currentUser.creditsUsed * 4 + 18) : 0}
          icon={Database}
          growth={18}
          color="indigo"
        />
        <StatsCard
          title="Scrapes Completed Today"
          value={currentUser ? (currentUser.creditsUsed > 0 ? 3 : 0) : 0}
          icon={History}
          growth={100}
          growthLabel="vs yesterday"
          color="purple"
        />
        <StatsCard
          title="Search Credits Left"
          value={creditsRemaining}
          icon={Zap}
          growth={Math.round((creditsRemaining / (currentUser?.creditsLimit || 1)) * 100)}
          growthLabel="available limit"
          color="cyan"
        />
        <StatsCard
          title="Outbound Success Rate"
          value={`${successRate}%`}
          icon={Target}
          growth={1.5}
          growthLabel="quality rating"
          color="emerald"
        />
      </div>

      {/* Tabs selector */}
      <div className="flex border-b border-white/10 pb-1 gap-6 text-sm font-bold">
        <button
          onClick={() => setActiveTab('generate')}
          className={`pb-2.5 transition-colors border-b-2 cursor-pointer ${activeTab === 'generate' ? 'text-brand-indigo border-brand-indigo font-extrabold' : 'text-brand-textSecondary border-transparent hover:text-white'}`}
        >
          Generate Leads
        </button>
        <button
          onClick={() => setActiveTab('saved')}
          className={`pb-2.5 transition-colors border-b-2 cursor-pointer ${activeTab === 'saved' ? 'text-brand-indigo border-brand-indigo font-extrabold' : 'text-brand-textSecondary border-transparent hover:text-white'}`}
        >
          Saved Prospects ({savedLeads.length})
        </button>
      </div>

      {/* Main Workspace Workspace */}
      <div className="grid grid-cols-1 gap-6">
        {activeTab === 'generate' ? (
          <>
            {/* Search prompt input panel */}
            <div className="glass-panel border border-white/10 rounded-2xl p-6 shadow-glass relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-indigo/5 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="text-base font-bold text-white flex items-center gap-2 mb-1.5">
                <Sparkles className="h-4.5 w-4.5 text-brand-indigo" />
                <span>Describe the businesses you want to target</span>
              </h3>
              <p className="text-xs text-brand-textSecondary mb-5">
                Our model crawls local directories, parses metadata indicators, checks online reservation APIs, and rates prospect values.
              </p>

              <form onSubmit={handleGenerate} className="flex flex-col gap-4">
                
                {/* Large Text input */}
                <div className="relative flex items-center">
                  <Search className="absolute left-4 h-5 w-5 text-brand-textMuted" />
                  <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Find restaurants in Vadodara without websites..."
                    disabled={isScraping}
                    className="w-full bg-brand-dark/50 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-sm text-white transition-all outline-none focus:border-brand-indigo focus:ring-1 focus:ring-brand-indigo/35 placeholder:text-brand-textMuted/40 font-medium"
                  />
                </div>

                {/* Suggestions items */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <span className="text-xs font-bold text-brand-textMuted uppercase tracking-wider">Examples:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {PROMPT_SUGGESTIONS.map((sug, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleSuggestClick(sug)}
                        disabled={isScraping}
                        className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/5 text-xs text-brand-textSecondary hover:bg-white/10 hover:text-white transition-colors cursor-pointer disabled:opacity-40"
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Scraper Trigger */}
                <div className="flex justify-end mt-2">
                  <Button
                    type="submit"
                    variant="glow"
                    isLoading={isScraping}
                    leftIcon={<Sparkles className="h-4 w-4" />}
                  >
                    Generate Leads
                  </Button>
                </div>

              </form>
            </div>

            {/* Scrape load state or result logs */}
            <AnimatePresence mode="wait">
              {isScraping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  key="loading"
                >
                  <LoadingScreen
                    percent={scrapeProgress.percent}
                    message={scrapeProgress.message}
                    step={scrapeProgress.step}
                  />
                </motion.div>
              )}

              {!isScraping && results.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  key="results"
                  className="flex flex-col gap-4"
                >
                  <div className="flex justify-between items-center px-2">
                    <div className="flex items-center gap-2 text-sm text-brand-textSecondary font-semibold">
                      <CheckCircle2 className="h-4.5 w-4.5 text-brand-emerald" />
                      <span>Scraper Pipeline Results ({results.length} matched leads)</span>
                    </div>
                    <Button
                      variant="glass"
                      size="sm"
                      leftIcon={<Download className="h-4 w-4" />}
                      onClick={() => handleExportResults(results)}
                    >
                      Export CSV Report
                    </Button>
                  </div>

                  <Table 
                    leads={results}
                    onSave={handleSaveLead}
                    onUnsave={handleUnsaveLead}
                    savedLeadIds={savedLeadIds}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          /* Saved Prospects tab */
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center px-2">
              <span className="text-sm text-brand-textSecondary font-semibold">Saved business prospect channels</span>
              {savedLeads.length > 0 && (
                <Button
                  variant="glass"
                  size="sm"
                  leftIcon={<Download className="h-4 w-4" />}
                  onClick={() => handleExportResults(savedLeads)}
                >
                  Export Saved (.CSV)
                </Button>
              )}
            </div>

            {savedLeads.length === 0 ? (
              <div className="text-center py-16 glass-panel rounded-2xl border border-white/5 flex flex-col items-center gap-3">
                <BookmarkCheck className="h-10 w-10 text-brand-textMuted opacity-40" />
                <div>
                  <h4 className="text-white font-bold text-sm">No saved prospects yet</h4>
                  <p className="text-xs text-brand-textMuted mt-1">Run queries in the generator and save high-scoring lead listings.</p>
                </div>
              </div>
            ) : (
              <Table 
                leads={savedLeads}
                onSave={handleSaveLead}
                onUnsave={handleUnsaveLead}
                savedLeadIds={savedLeadIds}
              />
            )}
          </div>
        )}
      </div>

    </div>
  );
};
export default Dashboard;
