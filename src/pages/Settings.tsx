import React, { useState } from 'react';
import { toast } from 'sonner';
import { 
  Cpu, 
  Bell, 
  Save 
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export const Settings: React.FC = () => {
  const [geminiKey, setGeminiKey] = useState('AIzaSyD-mock-gemini-key-192837bcde');
  const [n8nWebhook, setN8nWebhook] = useState('https://n8n.company.com/webhook/leadforge-outbound-sync');
  const [mongoUri, setMongoUri] = useState('mongodb+srv://admin:••••••••@leadforge-cluster.mongodb.net');
  const [crmTarget, setCrmTarget] = useState('hubspot');
  
  // Notification states
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifySuccessOnly, setNotifySuccessOnly] = useState(false);

  const handleSaveIntegrations = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Integrations configurations saved in index.');
  };

  const handleSaveNotifications = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Notification preferences updated.');
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Left Side: Integrations (Gemini, n8n, MongoDB) */}
        <div className="md:col-span-7 flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-glass flex flex-col gap-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-white/5 flex items-center gap-1.5">
              <Cpu className="h-4.5 w-4.5 text-brand-indigo" />
              <span>Third Party API Integrations</span>
            </h3>
            
            <form onSubmit={handleSaveIntegrations} className="flex flex-col gap-4">
              
              {/* Gemini Key */}
              <div className="flex flex-col gap-1">
                <Input
                  label="Gemini API Key"
                  type="password"
                  value={geminiKey}
                  onChange={e => setGeminiKey(e.target.value)}
                  placeholder="Enter Google Gemini AI Access Token"
                  helperText="TODO: Connect real-time prompt generation in services/aiService.ts using this token."
                />
              </div>

              {/* n8n Webhook */}
              <div className="flex flex-col gap-1">
                <Input
                  label="n8n Pipeline Webhook"
                  type="text"
                  value={n8nWebhook}
                  onChange={e => setN8nWebhook(e.target.value)}
                  placeholder="https://n8n.yourdomain.com/webhook/..."
                  helperText="TODO: Trigger POST request payload inside leadService.ts upon successful lead scraping."
                />
              </div>

              {/* MongoDB Atlas URI */}
              <div className="flex flex-col gap-1">
                <Input
                  label="MongoDB Atlas Connection URI"
                  type="password"
                  value={mongoUri}
                  onChange={e => setMongoUri(e.target.value)}
                  placeholder="mongodb+srv://..."
                  helperText="TODO: Connect Node server database controller to write scraped query logs in backend/src/server.ts."
                />
              </div>

              {/* CRM targets */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-brand-textSecondary uppercase tracking-wider">CRM Sync Target</label>
                <div className="grid grid-cols-3 gap-2 text-xs font-bold">
                  {['hubspot', 'salesforce', 'zoho'].map((crm) => (
                    <button
                      key={crm}
                      type="button"
                      onClick={() => setCrmTarget(crm)}
                      className={`
                        py-2.5 rounded-lg border uppercase tracking-wider transition-all cursor-pointer
                        ${crmTarget === crm 
                          ? 'bg-brand-indigo/15 border-brand-indigo/35 text-white' 
                          : 'bg-white/5 border-transparent text-brand-textSecondary hover:bg-white/10'
                        }
                      `}
                    >
                      {crm}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end mt-2">
                <Button
                  type="submit"
                  variant="glow"
                  size="sm"
                  leftIcon={<Save className="h-4 w-4" />}
                >
                  Save Integrations
                </Button>
              </div>

            </form>
          </div>
        </div>

        {/* Right Side: Notifications & Account details */}
        <div className="md:col-span-5 flex flex-col gap-6">
          
          {/* Notifications panel */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-glass flex flex-col gap-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-white/5 flex items-center gap-1.5">
              <Bell className="h-4.5 w-4.5 text-brand-cyan" />
              <span>Notification Preferences</span>
            </h3>

            <form onSubmit={handleSaveNotifications} className="flex flex-col gap-4">
              
              <div className="flex items-center justify-between py-1">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white">Email Scrape Reports</span>
                  <span className="text-[10px] text-brand-textSecondary mt-0.5">Send a details report list after every scan.</span>
                </div>
                <button
                  type="button"
                  onClick={() => setNotifyEmail(!notifyEmail)}
                  className={`
                    w-11 h-6 rounded-full transition-all relative flex items-center px-1 border border-white/10 cursor-pointer
                    ${notifyEmail ? 'bg-brand-indigo' : 'bg-white/5'}
                  `}
                >
                  <span className={`w-4.5 h-4.5 bg-white rounded-full transition-transform ${notifyEmail ? 'translate-x-5' : 'translate-x-0'}`} />
                </button>
              </div>

              <div className="flex items-center justify-between py-1 border-t border-white/5 pt-3">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white">Success Actions Only</span>
                  <span className="text-[10px] text-brand-textSecondary mt-0.5">Alert only when leads score above threshold.</span>
                </div>
                <button
                  type="button"
                  onClick={() => setNotifySuccessOnly(!notifySuccessOnly)}
                  className={`
                    w-11 h-6 rounded-full transition-all relative flex items-center px-1 border border-white/10 cursor-pointer
                    ${notifySuccessOnly ? 'bg-brand-indigo' : 'bg-white/5'}
                  `}
                >
                  <span className={`w-4.5 h-4.5 bg-white rounded-full transition-transform ${notifySuccessOnly ? 'translate-x-5' : 'translate-x-0'}`} />
                </button>
              </div>

              <div className="flex justify-end mt-2 border-t border-white/5 pt-4">
                <Button
                  type="submit"
                  variant="outline"
                  size="sm"
                  leftIcon={<Save className="h-3.5 w-3.5" />}
                >
                  Save Settings
                </Button>
              </div>

            </form>
          </div>

          {/* Platform Meta Details */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-glass flex flex-col gap-3 font-medium text-brand-textSecondary">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">System Metadata</h4>
            <div className="flex justify-between text-xs py-1 border-b border-white/5">
              <span>SDK Version</span>
              <span className="font-mono text-white">v1.4.2-beta</span>
            </div>
            <div className="flex justify-between text-xs py-1">
              <span>Environment</span>
              <span className="font-mono text-brand-indigo font-bold">CLIENT DEMO MVP</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
export default Settings;
