import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { User as UserIcon, Mail, Building, Key, ShieldCheck, Copy, Eye, EyeOff } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { authService } from '../services/auth';
import type { User } from '../types';

export const Profile: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    const user = authService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setName(user.name);
      setCompany(user.company || '');
      setRole(user.role || '');
    }
  }, []);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Name cannot be blank.');
      return;
    }

    const updated = authService.updateCurrentUser({ name, company, role });
    setCurrentUser(updated);
    setIsEditing(false);
    toast.success('Profile details updated successfully!');
  };

  const handleCopyKey = () => {
    if (currentUser?.apiKey) {
      navigator.clipboard.writeText(currentUser.apiKey);
      toast.success('Developer API Key copied to clipboard!');
    }
  };

  if (!currentUser) return null;

  const creditsRemaining = currentUser.creditsLimit - currentUser.creditsUsed;


  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      
      {/* Visual Header Card */}
      <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-glass flex flex-col sm:flex-row gap-5 items-center justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-indigo/10 rounded-full blur-2xl" />
        
        <div className="flex items-center gap-4 flex-col sm:flex-row text-center sm:text-left">
          <img 
            src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120'} 
            alt="Profile Avatar" 
            className="h-16 w-16 rounded-full object-cover border-2 border-brand-indigo shadow-md bg-white/5"
          />
          <div>
            <h3 className="text-lg font-bold text-white tracking-wide">{currentUser.name}</h3>
            <p className="text-xs text-brand-textSecondary">{currentUser.role || 'Member'} at {currentUser.company || 'LeadForge User'}</p>
            <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-indigo/15 border border-brand-indigo/35 text-white">
              {currentUser.plan} Active
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1 text-right shrink-0">
          <span className="text-xs font-bold text-brand-textSecondary uppercase tracking-wider">Search Credits Status</span>
          <span className="text-2xl font-extrabold text-white tracking-tight">{creditsRemaining} / {currentUser.creditsLimit}</span>
          <span className="text-[10px] text-brand-textMuted font-medium">credits remaining this cycle</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Side: Edit profile form */}
        <div className="md:col-span-7 flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-glass flex flex-col gap-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-white/5">Update User Profile</h3>
            
            <form onSubmit={handleUpdateProfile} className="flex flex-col gap-4">
              <Input
                label="Full Name"
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                leftIcon={<UserIcon className="h-4 w-4" />}
                disabled={!isEditing}
              />
              
              <Input
                label="Email Address"
                type="email"
                value={currentUser.email}
                leftIcon={<Mail className="h-4 w-4" />}
                disabled={true}
                helperText="Email changes require support verification."
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Company Name"
                  type="text"
                  value={company}
                  onChange={e => setCompany(e.target.value)}
                  leftIcon={<Building className="h-4 w-4" />}
                  disabled={!isEditing}
                />
                <Input
                  label="Work Role"
                  type="text"
                  value={role}
                  onChange={e => setRole(e.target.value)}
                  leftIcon={<ShieldCheck className="h-4 w-4" />}
                  disabled={!isEditing}
                />
              </div>

              <div className="flex justify-end gap-2.5 mt-2">
                {isEditing ? (
                  <>
                    <Button variant="outline" size="sm" type="button" onClick={() => setIsEditing(false)}>Cancel</Button>
                    <Button variant="glow" size="sm" type="submit">Save Changes</Button>
                  </>
                ) : (
                  <Button variant="outline" size="sm" type="button" onClick={() => setIsEditing(true)}>Edit Details</Button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Right Side: Security API Key Panel */}
        <div className="md:col-span-5 flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-glass flex flex-col justify-between h-full gap-4">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-white/5 flex items-center gap-1.5">
                <Key className="h-4.5 w-4.5 text-brand-indigo" />
                <span>Developer Access Key</span>
              </h3>
              <p className="text-xs text-brand-textSecondary mt-3 leading-relaxed">
                Use your private credential key to trigger scraping pipelines directly from external automation scripts or n8n configurations.
              </p>

              {/* API Key value box */}
              <div className="mt-4 flex items-center gap-2 bg-brand-darker/60 border border-white/5 rounded-xl p-3 font-mono text-xs text-white">
                <span className="truncate flex-1">
                  {showKey ? currentUser.apiKey : '••••••••••••••••••••••••••••••••'}
                </span>
                <button
                  onClick={() => setShowKey(!showKey)}
                  className="text-brand-textMuted hover:text-white p-1 rounded transition-colors cursor-pointer"
                >
                  {showKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                </button>
                <button
                  onClick={handleCopyKey}
                  className="text-brand-textMuted hover:text-white p-1 rounded transition-colors cursor-pointer"
                  title="Copy Key"
                >
                  <Copy className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="p-3 bg-brand-indigo/5 border border-brand-indigo/20 rounded-xl text-[10px] text-brand-textSecondary leading-relaxed mt-2">
              <strong>Warning:</strong> Treat your access keys carefully. Never commit API secret keys to public version control packages.
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
export default Profile;
