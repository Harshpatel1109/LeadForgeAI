import React from 'react';
import { Check } from 'lucide-react';
import { Button } from './Button';

interface PricingCardProps {
  name: string;
  price: string;
  billingPeriod: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  buttonText: string;
  onSelect: () => void;
  isLoading?: boolean;
  currentPlan?: boolean;
}

export const PricingCard: React.FC<PricingCardProps> = ({
  name,
  price,
  billingPeriod,
  description,
  features,
  isPopular = false,
  buttonText,
  onSelect,
  isLoading = false,
  currentPlan = false
}) => {
  return (
    <div 
      className={`
        glass-panel relative rounded-2xl p-8 flex flex-col justify-between border transition-all duration-300
        ${isPopular 
          ? 'border-brand-indigo shadow-[0_0_30px_rgba(99,102,241,0.15)] md:scale-105 z-10' 
          : 'border-white/10 hover:border-white/20'
        }
      `}
    >
      {/* Popular badge */}
      {isPopular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-indigo to-brand-purple text-white px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
          Most Popular
        </span>
      )}

      {/* Plan Header */}
      <div>
        <h4 className="text-xl font-bold text-white tracking-wide">{name}</h4>
        <p className="text-xs text-brand-textMuted mt-1.5 min-h-[32px]">{description}</p>
        
        {/* Price display */}
        <div className="mt-5 flex items-baseline gap-1">
          <span className="text-4xl font-extrabold text-white">{price}</span>
          <span className="text-sm text-brand-textSecondary">/{billingPeriod}</span>
        </div>

        {/* Feature divider */}
        <div className="w-full h-px bg-white/10 my-6" />

        {/* Features List */}
        <ul className="flex flex-col gap-3">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-brand-textSecondary">
              <span className="p-0.5 rounded-full bg-brand-indigo/10 text-brand-indigo mt-0.5">
                <Check className="h-3.5 w-3.5" />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Select CTA Button */}
      <div className="mt-8">
        <Button
          variant={currentPlan ? 'glass' : (isPopular ? 'glow' : 'outline')}
          className="w-full"
          onClick={onSelect}
          isLoading={isLoading}
          disabled={currentPlan}
        >
          {currentPlan ? 'Current Active Plan' : buttonText}
        </Button>
      </div>
    </div>
  );
};
export default PricingCard;
