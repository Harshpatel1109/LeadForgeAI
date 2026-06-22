import type { Lead } from '../types';

export const exportService = {
  exportToCSV(leads: Lead[], filename: string = 'leadforge_leads.csv'): void {
    if (!leads || leads.length === 0) {
      console.warn('No leads available to export');
      return;
    }

    const headers = [
      'Business Name',
      'Industry',
      'Website',
      'Email',
      'Phone',
      'Location',
      'Lead Score',
      'Status',
      'Description'
    ];

    const rows = leads.map(l => [
      `"${(l.name || '').replace(/"/g, '""')}"`,
      `"${(l.industry || '').replace(/"/g, '""')}"`,
      `"${(l.website || '').replace(/"/g, '""')}"`,
      `"${(l.email || '').replace(/"/g, '""')}"`,
      `"${(l.phone || '').replace(/"/g, '""')}"`,
      `"${(l.location || '').replace(/"/g, '""')}"`,
      l.score,
      `"${l.status}"`,
      `"${(l.description || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
};
