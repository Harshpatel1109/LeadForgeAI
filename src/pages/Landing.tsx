import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Target, 
  ShieldCheck, 
  RefreshCw, 
  Download, 
  History, 
  BarChart3, 
  Layers, 
  Sparkles,
  ArrowRight,
  Play,
  CheckCircle2,
  Star
} from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { PricingCard } from '../components/ui/PricingCard';

const PROMPT_EXAMPLES = [
  'Find restaurants in Vadodara',
  'Find gyms in Ahmedabad',
  'Find businesses without websites',
  'Find salons needing a website redesign'
];

const MOCK_PREVIEWS: Record<string, any[]> = {
  'Find restaurants in Vadodara': [
    { name: 'The Spice Route', score: 94, location: 'Alkapuri', contact: 'info@spiceroute.com' },
    { name: 'Retro Cafe & Bistro', score: 87, location: 'Race Course Road', contact: 'contact@retrocafe.in' },
    { name: 'The Brew House', score: 82, location: 'Vasna Road', contact: 'hello@brewhouse.com' }
  ],
  'Find gyms in Ahmedabad': [
    { name: 'Alpha Fitness Club', score: 95, location: 'Sindhu Bhavan Road', contact: 'join@alphafitness.in' },
    { name: 'Iron Temple Gym', score: 88, location: 'Satellite', contact: 'irontempleahm@gmail.com' },
    { name: 'Pulse Cardio Studio', score: 65, location: 'C G Road', contact: 'contact@pulseahm.com' }
  ],
  'Find businesses without websites': [
    { name: 'Royal Oak Furnitures', score: 89, location: 'Gotri Road', contact: 'royaloak@gmail.com' },
    { name: 'Care & Cure Dental', score: 91, location: 'Bopal, Ahmedabad', contact: 'careandcure@outlook.com' },
    { name: 'Nisha Beauty Salon', score: 93, location: 'Bodakdev', contact: 'nishasalon@yahoo.com' }
  ],
  'Find salons needing a website redesign': [
    { name: 'Nisha Beauty Salon', score: 93, location: 'Bodakdev', contact: 'nishasalon@yahoo.com' },
    { name: 'Retro Cafe & Bistro', score: 87, location: 'Race Course Road', contact: 'contact@retrocafe.in' }
  ]
};

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPrompt, setSelectedPrompt] = useState(PROMPT_EXAMPLES[0]);
  const [typedPrompt, setTypedPrompt] = useState('');
  const [isPreviewLoading, setIsPreviewLoading] = useState(false);
  const [previewLeads, setPreviewLeads] = useState<any[]>(MOCK_PREVIEWS[PROMPT_EXAMPLES[0]]);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  // Typewriting effect simulator
  useEffect(() => {
    let timer: any;
    setIsPreviewLoading(true);
    setTypedPrompt('');
    
    let charIdx = 0;
    const typeChar = () => {
      if (charIdx < selectedPrompt.length) {
        setTypedPrompt(prev => prev + selectedPrompt.charAt(charIdx));
        charIdx++;
        timer = setTimeout(typeChar, 45);
      } else {
        // Complete typing, load previews
        setTimeout(() => {
          setIsPreviewLoading(false);
          setPreviewLeads(MOCK_PREVIEWS[selectedPrompt] || []);
        }, 600);
      }
    };

    timer = setTimeout(typeChar, 200);

    return () => clearTimeout(timer);
  }, [selectedPrompt]);

  const features = [
    {
      title: 'AI Lead Discovery',
      description: 'Describe target demographics naturally and watch algorithms query thousands of local directories.',
      icon: Search,
      color: 'indigo'
    },
    {
      title: 'Smart Lead Scoring',
      description: 'Assess business health, SEO value, and outreach viability scores instantly using custom weight layers.',
      icon: Target,
      color: 'purple'
    },
    {
      title: 'AI Lead Qualification',
      description: 'Automatically filter invalid leads, spam accounts, and outdated business directory records.',
      icon: ShieldCheck,
      color: 'cyan'
    },
    {
      title: 'CRM Integration',
      description: 'Push generated prospects into HubSpot, Salesforce, and Zoho with single-click mapping endpoints.',
      icon: RefreshCw,
      color: 'emerald'
    },
    {
      title: 'CSV Export',
      description: 'Download highly detailed search reports containing numbers, emails, websites, and scores.',
      icon: Download,
      color: 'rose'
    },
    {
      title: 'Search History',
      description: 'Audit logs of all query inputs to reload, filter, or re-run pipeline scrapers in the future.',
      icon: History,
      color: 'amber'
    },
    {
      title: 'Lead Analytics',
      description: 'Visualize conversions, campaign success charts, and demographic values inside reports.',
      icon: BarChart3,
      color: 'indigo'
    },
    {
      title: 'Workflow Automation',
      description: 'Integrate search processes directly into webhook targets like n8n or Make.',
      icon: Layers,
      color: 'purple'
    }
  ];

  return (
    <div className="min-h-screen bg-brand-dark overflow-hidden relative">
      <Navbar />

      {/* Floating Aurora background circles */}
      <div className="aurora-bg top-[10%] left-[-10%] bg-brand-indigo animate-aurora-slow" />
      <div className="aurora-bg top-[35%] right-[-10%] bg-brand-purple animate-aurora-fast" />
      <div className="aurora-bg bottom-[10%] left-[20%] bg-brand-cyan animate-aurora-slow" />

      {/* Background grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-100 pointer-events-none" />

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero text content */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-center lg:text-left">
            
            {/* Tag badge */}
            <div className="mx-auto lg:mx-0 w-fit flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 shadow-glass">
              <Sparkles className="h-3.5 w-3.5 text-brand-cyan" />
              <span className="text-xs font-bold text-brand-textSecondary tracking-wide uppercase">Next-Gen Prospecting Hub</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Generate High Quality <br />
              <span className="text-gradient-neon">Leads Using AI</span>
            </h1>

            <p className="text-base md:text-lg text-brand-textSecondary max-w-xl mx-auto lg:mx-0">
              Describe your ideal customers in plain English and let AI discover, score, and organize qualified business leads instantly.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-2">
              <Button 
                variant="glow" 
                size="lg" 
                rightIcon={<ArrowRight className="h-4.5 w-4.5" />}
                onClick={() => navigate('/register')}
              >
                Start Free Trial
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                leftIcon={<Play className="h-4 w-4" />}
                onClick={() => setIsDemoModalOpen(true)}
              >
                Watch Demo
              </Button>
            </div>

            {/* Micro Stats */}
            <div className="flex items-center justify-center lg:justify-start gap-6 mt-4 text-xs font-semibold text-brand-textMuted uppercase tracking-wider">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-brand-emerald" /> No credit card required</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-brand-emerald" /> 50 Free Credits</span>
            </div>

          </div>

          {/* Interactive AI Prompt Demo Card */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <motion.div 
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="glass-panel rounded-2xl border border-white/10 p-5 shadow-glass relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-indigo/10 rounded-full blur-xl" />
              
              {/* Card Header styling */}
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-brand-rose/60" />
                  <div className="w-3 h-3 rounded-full bg-brand-amber/60" />
                  <div className="w-3 h-3 rounded-full bg-brand-emerald/60" />
                </div>
                <span className="text-[10px] font-mono text-brand-textMuted uppercase tracking-widest">Interactive Playground</span>
              </div>

              {/* Simulation input bar */}
              <div className="mt-4 relative flex items-center">
                <Search className="absolute left-3.5 h-4 w-4 text-brand-textMuted" />
                <div className="w-full bg-brand-dark/50 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white font-mono min-h-[46px] flex items-center">
                  {typedPrompt}
                  <span className="inline-block w-1.5 h-4 bg-brand-indigo ml-1 animate-pulse" />
                </div>
              </div>

              {/* Prompt selection tags */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {PROMPT_EXAMPLES.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedPrompt(item)}
                    className={`
                      px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all duration-200 cursor-pointer
                      ${selectedPrompt === item 
                        ? 'bg-brand-indigo/15 border-brand-indigo/40 text-white' 
                        : 'bg-white/5 border-white/5 text-brand-textSecondary hover:bg-white/10 hover:text-white'
                      }
                    `}
                  >
                    {item}
                  </button>
                ))}
              </div>

              {/* Live Preview Results Terminal */}
              <div className="mt-5 bg-brand-darker/60 rounded-xl border border-white/5 p-4 font-mono text-xs min-h-[140px]">
                <div className="flex items-center justify-between text-brand-textMuted pb-2.5 border-b border-white/5 mb-2.5">
                  <span>PREVIEW PIPELINE</span>
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-ping" /> ONLINE</span>
                </div>

                <AnimatePresence mode="wait">
                  {isPreviewLoading ? (
                    <motion.div 
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col gap-2 py-4 items-center justify-center text-brand-textMuted"
                    >
                      <RefreshCw className="h-5 w-5 animate-spin text-brand-indigo" />
                      <span>Parsing queries & building dataset maps...</span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="results"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col gap-2"
                    >
                      {previewLeads.map((lead, i) => (
                        <div key={i} className="flex justify-between items-center py-1">
                          <div className="flex flex-col">
                            <span className="text-white font-bold">{lead.name}</span>
                            <span className="text-[10px] text-brand-textMuted">{lead.location} ● {lead.contact}</span>
                          </div>
                          <span className={`font-bold px-2 py-0.5 rounded bg-white/5 ${lead.score >= 90 ? 'text-brand-emerald' : 'text-brand-indigo'}`}>
                            Score: {lead.score}
                          </span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </motion.div>
          </div>

        </div>
      </section>

      {/* Features Grid Section */}
      <section id="features" className="relative z-10 py-20 border-t border-white/5 bg-brand-darker/45">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center flex flex-col gap-4 max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-brand-indigo uppercase tracking-widest">Platform Core Architecture</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Intelligent Outreach Features</h2>
            <p className="text-sm md:text-base text-brand-textSecondary">
              Everything you need to automate local directory scans, calculate qualified leads indexes, and synchronize CRM pipelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  className="glass-panel p-6 border border-white/5 rounded-2xl shadow-glass relative group transition-all duration-300 hover:border-brand-indigo/30 hover:shadow-neon-indigo"
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-white/5 rounded-full blur-lg" />
                  
                  <div className="p-3 rounded-xl bg-brand-indigo/10 text-brand-indigo border border-brand-indigo/20 w-fit group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white mt-4">{feat.title}</h3>
                  <p className="text-xs text-brand-textSecondary mt-2 leading-relaxed">{feat.description}</p>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative z-10 py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center flex flex-col gap-4 max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-brand-cyan uppercase tracking-widest font-semibold">Workflow Walkthrough</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Scrape Businesses in Minutes</h2>
          </div>

          {/* Timeline Process */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative">
            
            {/* Step 1 */}
            <div className="flex flex-col gap-4 glass-panel p-6 border border-white/5 rounded-2xl relative">
              <span className="text-5xl font-extrabold text-brand-indigo/25 absolute top-4 right-4">01</span>
              <div className="w-10 h-10 rounded-xl bg-brand-indigo/10 flex items-center justify-center text-brand-indigo border border-brand-indigo/20 font-bold">
                1
              </div>
              <h3 className="text-lg font-bold text-white mt-2">Describe Your Ideal Lead</h3>
              <p className="text-xs text-brand-textSecondary leading-relaxed">
                Input plain English instructions: "Find gyms on SG Highway, Ahmedabad without active websites".
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col gap-4 glass-panel p-6 border border-white/5 rounded-2xl relative">
              <span className="text-5xl font-extrabold text-brand-purple/25 absolute top-4 right-4">02</span>
              <div className="w-10 h-10 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple border border-brand-purple/20 font-bold">
                2
              </div>
              <h3 className="text-lg font-bold text-white mt-2">AI Searches & Scores</h3>
              <p className="text-xs text-brand-textSecondary leading-relaxed">
                The platform sweeps directories, checks site configurations, metadata, and calculates high-value scores.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col gap-4 glass-panel p-6 border border-white/5 rounded-2xl relative">
              <span className="text-5xl font-extrabold text-brand-cyan/25 absolute top-4 right-4">03</span>
              <div className="w-10 h-10 rounded-xl bg-brand-cyan/10 flex items-center justify-center text-brand-cyan border border-brand-cyan/20 font-bold">
                3
              </div>
              <h3 className="text-lg font-bold text-white mt-2">Review Results</h3>
              <p className="text-xs text-brand-textSecondary leading-relaxed">
                Inspect calculated results, contact channels (emails, numbers), ratings, and flag qualified leads.
              </p>
            </div>

            {/* Step 4 */}
            <div className="flex flex-col gap-4 glass-panel p-6 border border-white/5 rounded-2xl relative">
              <span className="text-5xl font-extrabold text-brand-emerald/25 absolute top-4 right-4">04</span>
              <div className="w-10 h-10 rounded-xl bg-brand-emerald/10 flex items-center justify-center text-brand-emerald border border-brand-emerald/20 font-bold">
                4
              </div>
              <h3 className="text-lg font-bold text-white mt-2">Export & Contact</h3>
              <p className="text-xs text-brand-textSecondary leading-relaxed">
                Export lead logs to a local CSV file, download charts, or stream directly to third-party webhooks.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 py-20 border-t border-white/5 bg-brand-darker/45">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col gap-4 max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-brand-purple uppercase tracking-widest">Startup Success Stories</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Trusted by Agencies Worldwide</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-brand-amber mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-sm text-brand-textSecondary italic leading-relaxed">
                  "LeadForge AI has revolutionized our agency's outreach. We queried restaurants in Vadodara with no web presence and closed three new redesign clients in under two weeks!"
                </p>
              </div>
              <div className="flex items-center gap-3 mt-6">
                <div className="w-9 h-9 rounded-full bg-brand-indigo/20 flex items-center justify-center text-brand-indigo font-bold text-xs uppercase">
                  AP
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Amit Patel</h4>
                  <p className="text-[10px] text-brand-textMuted">Founder, Apex Digital Vadodara</p>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-brand-amber mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-sm text-brand-textSecondary italic leading-relaxed">
                  "Finding local gyms and clinics with outdated sites on traditional listing directories takes hours. LeadForge aggregates this into custom spreadsheets with quality ratings in seconds."
                </p>
              </div>
              <div className="flex items-center gap-3 mt-6">
                <div className="w-9 h-9 rounded-full bg-brand-purple/20 flex items-center justify-center text-brand-purple font-bold text-xs uppercase">
                  KS
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Kunal Shah</h4>
                  <p className="text-[10px] text-brand-textMuted">Marketing Lead, Nirman Devs</p>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-brand-amber mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <p className="text-sm text-brand-textSecondary italic leading-relaxed">
                  "The UI feels premium, and the AI prompt crawler matches local searches exactly. Highly recommended for any consultant looking to scale local sales tunnels."
                </p>
              </div>
              <div className="flex items-center gap-3 mt-6">
                <div className="w-9 h-9 rounded-full bg-brand-cyan/20 flex items-center justify-center text-brand-cyan font-bold text-xs uppercase">
                  JM
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Jessica Miller</h4>
                  <p className="text-[10px] text-brand-textMuted">Outreach Manager, ScaleFlow</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative z-10 py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center flex flex-col gap-4 max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-brand-indigo uppercase tracking-widest">Simple Transparent Plans</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">Flexible Plans Built for Growth</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            <PricingCard
              name="Free Starter"
              price="$0"
              billingPeriod="forever"
              description="Basic exploration plan for solo entrepreneurs."
              features={[
                '50 leads queries limit',
                'Local search parameters',
                'Basic CSV exports',
                'Standard community support'
              ]}
              buttonText="Start Free Trial"
              onSelect={() => navigate('/register')}
            />

            <PricingCard
              name="Pro Business"
              price="$49"
              billingPeriod="mo"
              description="Scale output with higher limits and CRM tunnels."
              features={[
                '500 monthly search credits',
                'Intelligent AI lead rating',
                'Unlimited CSV spreadsheets exports',
                'CRM sync integrations (HubSpot, Salesforce)',
                'Priority email response'
              ]}
              isPopular={true}
              buttonText="Upgrade to Pro"
              onSelect={() => navigate('/register')}
            />

            <PricingCard
              name="Agency scale"
              price="$149"
              billingPeriod="mo"
              description="Dedicated crawlers for marketing agencies and outbound teams."
              features={[
                '2,500 monthly search credits',
                'Custom target webhook integrations',
                'Automated daily email alerts',
                'Dedicated account manager',
                'SLA agreement'
              ]}
              buttonText="Contact Sales"
              onSelect={() => navigate('/register')}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-10 border-t border-white/5 bg-brand-darker/80 text-center text-brand-textMuted text-xs font-semibold uppercase tracking-wider">
        <p>© 2026 LeadForge AI. Crafted for High Converting Outbounds. All rights reserved.</p>
      </footer>

      {/* Demo Video Modal */}
      <Modal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} title="LeadForge AI - Product Demo Walkthrough">
        <div className="flex flex-col gap-4">
          <div className="relative aspect-video rounded-xl overflow-hidden bg-brand-darker border border-white/10 flex items-center justify-center p-6">
            {/* Visual simulation of playing a demo video */}
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-indigo/10 to-brand-purple/10 pointer-events-none" />
            <div className="flex flex-col items-center gap-3 text-center z-10">
              <div className="p-4 rounded-full bg-white/10 text-white animate-pulse">
                <Play className="h-8 w-8 fill-current" />
              </div>
              <h4 className="text-white font-extrabold text-base">Watch Mock Demonstration</h4>
              <p className="text-xs text-brand-textSecondary max-w-sm">
                Watch our virtual pipeline crawler scan businesses in Ahmedabad, query meta targets, and download clean reports in 60 seconds.
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-2.5">
            <Button variant="outline" size="sm" onClick={() => setIsDemoModalOpen(false)}>Close Demo</Button>
            <Button variant="glow" size="sm" onClick={() => { setIsDemoModalOpen(false); navigate('/register'); }}>Get Started Now</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
export default Landing;
