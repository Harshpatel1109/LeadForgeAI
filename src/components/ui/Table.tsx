import React from 'react';
import type { Lead } from '../../types';
import { Globe, Mail, Phone, ExternalLink, Bookmark, Check } from 'lucide-react';

interface TableProps {
  leads: Lead[];
  onSave?: (lead: Lead) => void;
  onUnsave?: (leadId: string) => void;
  savedLeadIds?: string[];
  isLoading?: boolean;
}

export const Table: React.FC<TableProps> = ({
  leads,
  onSave,
  onUnsave,
  savedLeadIds = [],
  isLoading = false
}) => {
  const getStatusBadge = (status: Lead['status']) => {
    const styles = {
      Qualified: 'bg-brand-emerald/10 text-brand-emerald border-brand-emerald/20',
      Nurturing: 'bg-brand-amber/10 text-brand-amber border-brand-amber/20',
      Unqualified: 'bg-white/5 text-brand-textMuted border-white/5',
      New: 'bg-brand-indigo/10 text-brand-indigo border-brand-indigo/20'
    };

    return (
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${styles[status]}`}>
        {status}
      </span>
    );
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return 'text-brand-emerald';
    if (score >= 75) return 'text-brand-indigo';
    if (score >= 60) return 'text-brand-amber';
    return 'text-brand-rose';
  };

  if (isLoading) {
    return (
      <div className="w-full flex flex-col gap-4 py-8 animate-pulse">
        <div className="h-10 bg-white/5 rounded-xl" />
        <div className="h-16 bg-white/5 rounded-xl" />
        <div className="h-16 bg-white/5 rounded-xl" />
        <div className="h-16 bg-white/5 rounded-xl" />
      </div>
    );
  }

  if (leads.length === 0) {
    return (
      <div className="text-center py-12 glass-panel rounded-2xl border border-white/5">
        <p className="text-brand-textSecondary text-sm">No business leads matching your search index.</p>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-white/10 glass-panel shadow-glass">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/10 bg-white/5 text-brand-textSecondary text-xs font-bold uppercase tracking-wider">
            <th className="px-6 py-4">Company Name</th>
            <th className="px-6 py-4">Industry</th>
            <th className="px-6 py-4">Location</th>
            <th className="px-6 py-4">Channels</th>
            <th className="px-6 py-4 text-center">AI Score</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5 text-sm text-brand-textPrimary font-medium">
          {leads.map((lead) => {
            const isSaved = savedLeadIds.includes(lead.id);
            return (
              <tr 
                key={lead.id} 
                className="hover:bg-white/[0.02] transition-colors group"
              >
                {/* Company & Desc */}
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-white font-bold group-hover:text-brand-indigo transition-colors">
                      {lead.name}
                    </span>
                    {lead.description && (
                      <span className="text-xs text-brand-textMuted max-w-sm truncate">
                        {lead.description}
                      </span>
                    )}
                  </div>
                </td>

                {/* Industry */}
                <td className="px-6 py-4 text-brand-textSecondary">
                  {lead.industry}
                </td>

                {/* Location */}
                <td className="px-6 py-4 text-brand-textSecondary">
                  {lead.location}
                </td>

                {/* Contacts / Channels */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {lead.website ? (
                      <a 
                        href={lead.website} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-1 rounded bg-white/5 hover:bg-brand-indigo/20 text-brand-textSecondary hover:text-brand-indigo transition-colors"
                        title="Website"
                      >
                        <Globe className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="p-1 rounded bg-white/5 opacity-30 text-brand-textMuted cursor-not-allowed" title="No Website">
                        <Globe className="h-3.5 w-3.5" />
                      </span>
                    )}

                    {lead.email ? (
                      <a 
                        href={`mailto:${lead.email}`}
                        className="p-1 rounded bg-white/5 hover:bg-brand-indigo/20 text-brand-textSecondary hover:text-brand-indigo transition-colors"
                        title={lead.email}
                      >
                        <Mail className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="p-1 rounded bg-white/5 opacity-30 text-brand-textMuted cursor-not-allowed" title="No Email">
                        <Mail className="h-3.5 w-3.5" />
                      </span>
                    )}

                    {lead.phone ? (
                      <a 
                        href={`tel:${lead.phone}`}
                        className="p-1 rounded bg-white/5 hover:bg-brand-indigo/20 text-brand-textSecondary hover:text-brand-indigo transition-colors"
                        title={lead.phone}
                      >
                        <Phone className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="p-1 rounded bg-white/5 opacity-30 text-brand-textMuted cursor-not-allowed" title="No Phone">
                        <Phone className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                </td>

                {/* Score */}
                <td className="px-6 py-4 text-center">
                  <div className="inline-flex flex-col items-center gap-1">
                    <span className={`text-base font-extrabold ${getScoreBadge(lead.score)}`}>
                      {lead.score}
                    </span>
                    <div className="w-12 h-1 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          lead.score >= 90 ? 'bg-brand-emerald' : 
                          lead.score >= 75 ? 'bg-brand-indigo' : 
                          lead.score >= 60 ? 'bg-brand-amber' : 'bg-brand-rose'
                        }`}
                        style={{ width: `${lead.score}%` }}
                      />
                    </div>
                  </div>
                </td>

                {/* Status */}
                <td className="px-6 py-4">
                  {getStatusBadge(lead.status)}
                </td>

                {/* Actions */}
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    {onSave && onUnsave && (
                      isSaved ? (
                        <button
                          onClick={() => onUnsave(lead.id)}
                          className="p-1.5 rounded-lg bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20 hover:bg-brand-rose/10 hover:text-brand-rose hover:border-brand-rose/20 transition-colors cursor-pointer"
                          title="Saved (Click to remove)"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => onSave(lead)}
                          className="p-1.5 rounded-lg bg-white/5 text-brand-textSecondary hover:text-white hover:bg-white/10 border border-white/5 transition-colors cursor-pointer"
                          title="Save Lead"
                        >
                          <Bookmark className="h-4 w-4" />
                        </button>
                      )
                    )}
                    {lead.website && (
                      <a
                        href={lead.website}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg bg-white/5 text-brand-textSecondary hover:text-white hover:bg-white/10 border border-white/5 transition-colors"
                        title="Open Site"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
export default Table;
