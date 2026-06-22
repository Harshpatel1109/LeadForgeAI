import type { Lead, SearchLog } from '../types';
import { MOCK_LEADS } from '../mock/data';
import { leadService } from './leadService';
import { authService } from './auth';

export interface WorkflowProgress {
  step: 'searching' | 'analyzing' | 'scoring' | 'contacts' | 'preparing' | 'complete';
  message: string;
  percent: number;
}

export const aiService = {
  // Query matching simulation
  searchLeads(
    prompt: string,
    onProgress: (progress: WorkflowProgress) => void
  ): Promise<Lead[]> {
    return new Promise((resolve) => {
      const promptLower = prompt.toLowerCase();
      let matchedLeads: Lead[] = [];

      // Parse keywords
      if (promptLower.includes('restaurant') || promptLower.includes('vadodara') || promptLower.includes('cafe')) {
        matchedLeads = MOCK_LEADS.filter(l => l.industry === 'Restaurant' || l.location.includes('Vadodara'));
      } else if (promptLower.includes('gym') || promptLower.includes('fitness') || promptLower.includes('ahmedabad')) {
        matchedLeads = MOCK_LEADS.filter(l => l.industry === 'Gym' || l.location.includes('Ahmedabad'));
      } else if (promptLower.includes('no website') || promptLower.includes('without website') || promptLower.includes('needs a website')) {
        matchedLeads = MOCK_LEADS.filter(l => !l.website);
      } else if (promptLower.includes('real estate') || promptLower.includes('properties') || promptLower.includes('agent')) {
        matchedLeads = MOCK_LEADS.filter(l => l.industry === 'Real Estate');
      } else if (promptLower.includes('salon') || promptLower.includes('spa') || promptLower.includes('redesign')) {
        matchedLeads = MOCK_LEADS.filter(l => l.industry.toLowerCase().includes('salon') || l.industry.toLowerCase().includes('beauty') || !l.website);
      } else {
        // Fallback: pick 4 random leads
        const shuffled = [...MOCK_LEADS].sort(() => 0.5 - Math.random());
        matchedLeads = shuffled.slice(0, Math.min(5, shuffled.length));
      }

      // If no matching, default to 3 random leads
      if (matchedLeads.length === 0) {
        matchedLeads = MOCK_LEADS.slice(0, 3);
      }

      // Simulating AI pipeline stages with progress callbacks
      const stages: { step: WorkflowProgress['step']; msg: string; duration: number }[] = [
        { step: 'searching', msg: 'Searching local directory indexes & business registries...', duration: 900 },
        { step: 'analyzing', msg: 'Analyzing domain structures, metadata & SEO performance metrics...', duration: 1100 },
        { step: 'scoring', msg: 'Calculating intelligent lead score using LeadForge Rank Algorithm...', duration: 800 },
        { step: 'contacts', msg: 'Discovering verified emails, LinkedIn profiles & phone numbers...', duration: 1000 },
        { step: 'preparing', msg: 'Finalizing formatting & compiling reports...', duration: 700 }
      ];

      let currentStageIdx = 0;

      const runStage = () => {
        if (currentStageIdx >= stages.length) {
          onProgress({
            step: 'complete',
            message: 'Lead pipeline successfully finalized!',
            percent: 100
          });

          // Deduct credits and save history
          const currentUser = authService.getCurrentUser();
          if (currentUser) {
            const cost = matchedLeads.length;
            const updatedCreditsUsed = Math.min(currentUser.creditsLimit, currentUser.creditsUsed + cost);
            authService.updateCurrentUser({ creditsUsed: updatedCreditsUsed });
          }

          // Append to log history
          const totalScores = matchedLeads.reduce((sum, l) => sum + l.score, 0);
          const avgScore = Math.round(totalScores / matchedLeads.length);
          const newLog: SearchLog = {
            id: 'h_' + Math.random().toString(36).substr(2, 9),
            prompt,
            timestamp: new Date().toISOString(),
            leadsCount: matchedLeads.length,
            averageScore: avgScore,
            leads: matchedLeads
          };
          leadService.addSearchLog(newLog);

          resolve(matchedLeads);
          return;
        }

        const stage = stages[currentStageIdx];
        onProgress({
          step: stage.step,
          message: stage.msg,
          percent: Math.min(95, Math.round((currentStageIdx / stages.length) * 100) + 5)
        });

        setTimeout(() => {
          currentStageIdx++;
          runStage();
        }, stage.duration);
      };

      runStage();
    });
  }
};
