import React, { useEffect, useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  History, 
  CreditCard, 
  User, 
  Settings, 
  LogOut, 
  Zap, 
  Loader2 
} from 'lucide-react';
import { authService } from '../../services/auth';
import type { User as UserType } from '../../types';

export const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);

  useEffect(() => {
    // Read user details on mount and every page route transition
    setCurrentUser(authService.getCurrentUser());
  }, [location.pathname]);

  const handleLogout = () => {
    authService.logout();
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Lead History', path: '/history', icon: History },
    { name: 'Pricing', path: '/pricing', icon: CreditCard },
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  if (!currentUser) {
    return (
      <div className="w-64 border-r border-white/10 h-screen bg-brand-dark flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-brand-indigo" />
      </div>
    );
  }

  const creditsRemaining = currentUser.creditsLimit - currentUser.creditsUsed;
  const creditsPercentage = Math.round((currentUser.creditsUsed / currentUser.creditsLimit) * 100);

  return (
    <aside className="w-64 border-r border-white/10 bg-brand-dark/40 backdrop-blur-md h-screen flex flex-col justify-between shrink-0 sticky top-0">
      
      {/* Upper Section */}
      <div>
        {/* Header */}
        <div className="px-6 py-6 border-b border-white/5 flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-gradient-to-r from-brand-indigo to-brand-purple text-white shadow-neon-indigo">
            <Zap className="h-4.5 w-4.5" />
          </div>
          <span className="text-base font-extrabold text-white tracking-wider">
            LeadForge <span className="text-brand-indigo">AI</span>
          </span>
        </div>

        {/* Nav Links */}
        <nav className="px-4 py-6 flex flex-col gap-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 group
                  ${isActive 
                    ? 'bg-brand-indigo/15 text-white border border-brand-indigo/25 shadow-glass-glow' 
                    : 'text-brand-textSecondary hover:text-white hover:bg-white/5 border border-transparent'
                  }
                `}
              >
                <Icon className={`h-4.5 w-4.5 group-hover:scale-110 transition-transform ${isActive ? 'text-brand-indigo' : 'text-brand-textMuted group-hover:text-brand-indigo'}`} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Lower Section (Credits + Profile snippet) */}
      <div className="px-4 py-6 flex flex-col gap-6 border-t border-white/5 bg-brand-dark/25">
        
        {/* Credits usage meter */}
        <div className="p-4 rounded-xl border border-white/10 bg-brand-darker/60 flex flex-col gap-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-brand-indigo/5 rounded-full blur-xl" />
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
            <span className="text-brand-textSecondary">Credits Limit</span>
            <span className="text-brand-indigo">{creditsRemaining} left</span>
          </div>
          <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
            <div 
              className="h-full bg-gradient-to-r from-brand-indigo to-brand-purple rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, creditsPercentage)}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[10px] text-brand-textMuted font-semibold">
            <span>{currentUser.creditsUsed} / {currentUser.creditsLimit} Credits Used</span>
            {currentUser.plan === 'Free' && (
              <button 
                onClick={() => navigate('/pricing')}
                className="text-brand-cyan hover:underline font-bold"
              >
                Upgrade
              </button>
            )}
          </div>
        </div>

        {/* Profile Card */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80'} 
              alt="Avatar" 
              className="h-9 w-9 rounded-full border border-white/10 object-cover bg-white/5"
            />
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white truncate max-w-[100px]">{currentUser.name}</span>
              <span className="text-[10px] text-brand-indigo font-semibold uppercase tracking-wider">{currentUser.plan} Plan</span>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="p-1.5 rounded-lg text-brand-textMuted hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            title="Log Out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>

      </div>
    </aside>
  );
};
export default Sidebar;
