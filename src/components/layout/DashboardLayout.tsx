import React, { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { motion } from 'framer-motion';
import { Bell, Sparkles, LayoutGrid } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../../services/auth';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [pageTitle, setPageTitle] = useState('Overview');
  const [showNotifications, setShowNotifications] = useState(false);

  // Authenticate user check
  useEffect(() => {
    if (!authService.isAuthenticated()) {
      navigate('/login');
    }
  }, [navigate]);

  useEffect(() => {
    const path = location.pathname;
    if (path.includes('history')) setPageTitle('Lead History Logs');
    else if (path.includes('pricing')) setPageTitle('Upgrade & Billing');
    else if (path.includes('profile')) setPageTitle('User Profile');
    else if (path.includes('settings')) setPageTitle('Platform Settings');
    else setPageTitle('AI Lead Dashboard');
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-brand-dark flex font-sans grid-bg-mesh">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar */}
        <header className="h-16 border-b border-white/10 bg-brand-dark/25 backdrop-blur-md px-8 flex items-center justify-between shrink-0 sticky top-0 z-30">
          <h2 className="text-lg font-bold text-white tracking-wide">{pageTitle}</h2>

          <div className="flex items-center gap-4">
            
            {/* Quick action button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/dashboard')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-indigo/10 border border-brand-indigo/35 text-brand-indigo text-xs font-bold hover:bg-brand-indigo hover:text-white transition-colors cursor-pointer"
            >
              <Sparkles className="h-3 w-3" />
              <span>Generate Leads</span>
            </motion.button>

            {/* Notification bell */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-lg text-brand-textSecondary hover:text-white hover:bg-white/5 transition-colors relative cursor-pointer"
              >
                <Bell className="h-4.5 w-4.5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-cyan rounded-full shadow-[0_0_10px_rgba(6,182,212,0.6)]" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2.5 w-80 glass-panel border border-white/10 rounded-2xl shadow-glass overflow-hidden z-40">
                  <div className="px-4 py-3 bg-white/5 border-b border-white/10 flex items-center justify-between">
                    <span className="text-xs font-bold text-white">Notifications</span>
                    <span className="text-[10px] text-brand-indigo font-bold cursor-pointer hover:underline" onClick={() => setShowNotifications(false)}>Dismiss</span>
                  </div>
                  <div className="divide-y divide-white/5 max-h-60 overflow-y-auto">
                    <div className="p-3 text-xs flex gap-2">
                      <div className="p-1.5 rounded bg-brand-emerald/10 text-brand-emerald shrink-0 h-fit">
                        <Sparkles className="h-3.5 w-3.5" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <p className="text-white font-semibold">Search Complete</p>
                        <p className="text-brand-textSecondary">Your query "Find gyms in Ahmedabad" completed. 3 leads score index resolved.</p>
                        <span className="text-[10px] text-brand-textMuted mt-1">10 minutes ago</span>
                      </div>
                    </div>
                    <div className="p-3 text-xs flex gap-2">
                      <div className="p-1.5 rounded bg-brand-indigo/10 text-brand-indigo shrink-0 h-fit">
                        <LayoutGrid className="h-3.5 w-3.5" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <p className="text-white font-semibold">Pro Subscription Active</p>
                        <p className="text-brand-textSecondary">Credit limits renewed. Current balance: 500 queries limit.</p>
                        <span className="text-[10px] text-brand-textMuted mt-1">Yesterday</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* Content Workspace with animated pages transitions */}
        <main className="flex-1 overflow-y-auto px-8 py-8 relative z-10">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="h-full"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
};
export default DashboardLayout;
