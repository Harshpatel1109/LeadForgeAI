import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Zap, Mail, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { authService } from '../services/auth';

const forgotPasswordSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address')
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export const ForgotPassword: React.FC = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: ''
    }
  });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    setIsLoading(true);
    try {
      await authService.forgotPassword(values.email);
      setIsSubmitted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center p-6 relative overflow-hidden grid-bg-mesh">
      
      {/* Background Aurora */}
      <div className="aurora-bg top-[20%] left-[20%] bg-brand-indigo/25" />
      <div className="aurora-bg bottom-[20%] right-[20%] bg-brand-purple/20" />

      {/* Main Card Wrapper */}
      <div className="w-full max-w-md relative z-10 flex flex-col gap-6">
        
        {/* Logo Header */}
        <div className="flex flex-col items-center gap-2.5 text-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-2 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-purple text-white shadow-neon-indigo">
              <Zap className="h-5.5 w-5.5" />
            </div>
            <span className="text-xl font-extrabold text-white tracking-wider">
              LeadForge <span className="text-brand-indigo">AI</span>
            </span>
          </Link>
          <p className="text-sm font-semibold text-brand-textSecondary mt-2">Recover your dashboard account access</p>
        </div>

        {/* Form panel */}
        <div className="glass-panel rounded-2xl border border-white/10 p-8 shadow-glass flex flex-col gap-5">
          <h2 className="text-lg font-bold text-white text-center pb-2 border-b border-white/5 uppercase tracking-wider">Recover Password</h2>

          {isSubmitted ? (
            <div className="flex flex-col items-center gap-4 py-4 text-center">
              <div className="p-3 rounded-full bg-brand-emerald/10 text-brand-emerald">
                <CheckCircle2 className="h-10 w-10" />
              </div>
              <h3 className="text-white font-bold text-base">Reset Link Sent</h3>
              <p className="text-xs text-brand-textSecondary max-w-xs">
                We have dispatched a secure password-recovery link to your registered email address. Please inspect your inbox.
              </p>
              <Link to="/login" className="flex items-center gap-1.5 text-brand-indigo hover:underline text-xs font-bold mt-2">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Return to Login</span>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
              <p className="text-xs text-brand-textSecondary leading-relaxed">
                Provide your email address below, and we will dispatch a reset authorization link.
              </p>

              {/* Email field */}
              <Input
                label="Email Address"
                type="email"
                placeholder="name@company.com"
                leftIcon={<Mail className="h-4 w-4" />}
                error={errors.email?.message}
                {...register('email')}
              />

              {/* Submit Button */}
              <Button
                type="submit"
                variant="glow"
                className="w-full mt-2"
                isLoading={isLoading}
              >
                Send Recovery Instructions
              </Button>

              {/* Back to Login */}
              <div className="text-center mt-2">
                <Link to="/login" className="inline-flex items-center gap-1 text-xs text-brand-textSecondary hover:text-white transition-colors">
                  <ArrowLeft className="h-3 w-3" />
                  <span>Back to Login</span>
                </Link>
              </div>
            </form>
          )}

        </div>

      </div>
    </div>
  );
};
export default ForgotPassword;
