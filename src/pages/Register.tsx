import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Zap, User, Mail, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { authService } from '../services/auth';

const registerSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: ''
    }
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      await authService.register(values.name, values.email, values.password);
      navigate('/dashboard');
    } catch (err: any) {
      setErrorMessage(err.message || 'Registration failed. Please try again.');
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
          <p className="text-sm font-semibold text-brand-textSecondary mt-2">Initialize your automated lead machine</p>
        </div>

        {/* Form panel */}
        <div className="glass-panel rounded-2xl border border-white/10 p-8 shadow-glass flex flex-col gap-5">
          <h2 className="text-lg font-bold text-white text-center pb-2 border-b border-white/5 uppercase tracking-wider">Create Account</h2>

          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-brand-rose/10 border border-brand-rose/25 text-brand-rose text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            
            {/* Name field */}
            <Input
              label="Full Name"
              type="text"
              placeholder="Harsh Patel"
              leftIcon={<User className="h-4 w-4" />}
              error={errors.name?.message}
              {...register('name')}
            />

            {/* Email field */}
            <Input
              label="Email Address"
              type="email"
              placeholder="harsh@leadforge.ai"
              leftIcon={<Mail className="h-4 w-4" />}
              error={errors.email?.message}
              {...register('email')}
            />

            {/* Password field */}
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              leftIcon={<Lock className="h-4 w-4" />}
              error={errors.password?.message}
              {...register('password')}
            />

            {/* Submit Button */}
            <Button
              type="submit"
              variant="glow"
              className="w-full mt-2"
              isLoading={isLoading}
              rightIcon={<ArrowRight className="h-4.5 w-4.5" />}
            >
              Get Started Free
            </Button>

          </form>

          {/* Prompt to login */}
          <p className="text-center text-xs text-brand-textSecondary mt-2">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-indigo hover:underline font-bold">Sign in here</Link>
          </p>

        </div>

      </div>
    </div>
  );
};
export default Register;
