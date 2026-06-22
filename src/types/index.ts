export interface Lead {
  id: string;
  name: string;
  industry: string;
  website: string;
  email: string;
  phone: string;
  location: string;
  score: number; // 0 to 100
  status: 'Qualified' | 'Nurturing' | 'Unqualified' | 'New';
  description?: string;
  socials?: {
    linkedin?: string;
    twitter?: string;
  };
}

export interface SearchLog {
  id: string;
  prompt: string;
  timestamp: string;
  leadsCount: number;
  averageScore: number;
  leads: Lead[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  creditsUsed: number;
  creditsLimit: number;
  plan: 'Free' | 'Pro' | 'Agency';
  company?: string;
  role?: string;
  apiKey?: string;
}

export interface SystemStats {
  totalLeads: number;
  generatedToday: number;
  creditsRemaining: number;
  successRate: number;
  monthlyGrowth: number;
}
