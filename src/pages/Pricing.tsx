import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { ShieldQuestion } from 'lucide-react';
import { PricingCard } from '../components/ui/PricingCard';
import { authService } from '../services/auth';
import type { User } from '../types';

export const Pricing: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoadingPlan, setIsLoadingPlan] = useState<string | null>(null);

  useEffect(() => {
    setCurrentUser(authService.getCurrentUser());
  }, []);

  const handleSelectPlan = (planName: 'Free' | 'Pro' | 'Agency', limit: number) => {
    setIsLoadingPlan(planName);
    toast.info(`Configuring checkout pipeline for ${planName} subscription...`);

    setTimeout(() => {
      const updated = authService.updateCurrentUser({ plan: planName, creditsLimit: limit });
      setCurrentUser(updated);
      setIsLoadingPlan(null);
      toast.success(`Success! Your plan was upgraded to ${planName}. Limits set to ${limit} queries.`);
    }, 1200);
  };

  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto">
      
      {/* Visual Header */}
      <div className="text-center flex flex-col gap-3 py-4">
        <h2 className="text-2xl font-extrabold text-white tracking-wide uppercase">Upgrade Your Leads Generator</h2>
        <p className="text-sm text-brand-textSecondary max-w-lg mx-auto">
          Increase crawl depth, activate third-party automation webhooks, and scale verified contact scraping.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        
        {/* Free Plan */}
        <PricingCard
          name="Free Starter"
          price="$0"
          billingPeriod="mo"
          description="Test queries on local business registries."
          features={[
            '50 queries credits limit',
            'Directory matching index',
            'Basic CSV download reports',
            'Community email support'
          ]}
          buttonText="Downgrade to Free"
          currentPlan={currentUser?.plan === 'Free'}
          isLoading={isLoadingPlan === 'Free'}
          onSelect={() => handleSelectPlan('Free', 50)}
        />

        {/* Pro Plan */}
        <PricingCard
          name="Pro Creator"
          price="$49"
          billingPeriod="mo"
          description="Ideal for consultants, agencies, and sales outreach teams."
          features={[
            '500 monthly search credits',
            'Intelligent AI lead rating analysis',
            'Unlimited CSV spreadsheet exports',
            'CRM sync (HubSpot, Salesforce)',
            'Priority support queue'
          ]}
          isPopular={true}
          currentPlan={currentUser?.plan === 'Pro'}
          isLoading={isLoadingPlan === 'Pro'}
          onSelect={() => handleSelectPlan('Pro', 500)}
          buttonText="Upgrade to Pro"
        />

        {/* Agency Plan */}
        <PricingCard
          name="Agency Custom"
          price="$149"
          billingPeriod="mo"
          description="For high-frequency outbound sales and agencies."
          features={[
            '2,500 monthly search credits',
            'Multiple API token keys',
            'Custom n8n Webhook targets',
            'Automated email reports scheduling',
            'Dedicated client support manager'
          ]}
          currentPlan={currentUser?.plan === 'Agency'}
          isLoading={isLoadingPlan === 'Agency'}
          onSelect={() => handleSelectPlan('Agency', 2500)}
          buttonText="Upgrade to Agency"
        />

      </div>

      {/* FAQ Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-glass flex flex-col gap-4 mt-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <ShieldQuestion className="h-4.5 w-4.5 text-brand-indigo" />
          <span>Billing & Account Limits FAQ</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-brand-textSecondary mt-2">
          <div className="flex flex-col gap-1">
            <h4 className="font-bold text-white">How do search credits calculate?</h4>
            <p className="leading-relaxed">Each business lead returned in a prompt deducts 1 credit. For example, a search producing 4 gym listings costs 4 credits.</p>
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-bold text-white">Can I change my plan subscription?</h4>
            <p className="leading-relaxed">Yes, upgrade or downgrade instantly. Limits will sync to your profile dashboard immediately.</p>
          </div>
        </div>
      </div>

    </div>
  );
};
export default Pricing;
