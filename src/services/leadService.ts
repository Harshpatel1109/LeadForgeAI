import type { Lead, SearchLog } from '../types';
import { MOCK_LEADS, MOCK_HISTORY } from '../mock/data';

const SAVED_LEADS_KEY = 'leadforge_saved_leads';
const SEARCH_HISTORY_KEY = 'leadforge_search_history';

export const leadService = {
  // Get all leads (initially from mock, and merge with localStorage modifications)
  getSavedLeads(): Lead[] {
    const stored = localStorage.getItem(SAVED_LEADS_KEY);
    if (!stored) {
      // Pick some qualified leads to start as "saved"
      const initialSaved = MOCK_LEADS.filter(l => l.score > 90);
      localStorage.setItem(SAVED_LEADS_KEY, JSON.stringify(initialSaved));
      return initialSaved;
    }
    return JSON.parse(stored);
  },

  saveLead(lead: Lead): void {
    const saved = this.getSavedLeads();
    if (!saved.find(l => l.id === lead.id)) {
      saved.push(lead);
      localStorage.setItem(SAVED_LEADS_KEY, JSON.stringify(saved));
    }
  },

  unsaveLead(leadId: string): void {
    let saved = this.getSavedLeads();
    saved = saved.filter(l => l.id !== leadId);
    localStorage.setItem(SAVED_LEADS_KEY, JSON.stringify(saved));
  },

  // Get queries history
  getSearchHistory(): SearchLog[] {
    const stored = localStorage.getItem(SEARCH_HISTORY_KEY);
    if (!stored) {
      localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(MOCK_HISTORY));
      return MOCK_HISTORY;
    }
    return JSON.parse(stored);
  },

  addSearchLog(log: SearchLog): void {
    const history = this.getSearchHistory();
    // Add to top of the history list
    history.unshift(log);
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history));
  },

  clearSearchHistory(): void {
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify([]));
  }
};
