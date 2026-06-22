import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'glow' | 'glass' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark focus:ring-brand-indigo disabled:opacity-50 disabled:pointer-events-none cursor-pointer';
  
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3.5 text-base',
  };

  const variantStyles = {
    primary: 'bg-brand-indigo text-white hover:bg-brand-indigo/90 shadow-md',
    secondary: 'bg-white/10 text-white hover:bg-white/15 border border-white/5',
    glow: 'bg-gradient-to-r from-brand-indigo to-brand-purple text-white shadow-neon-indigo hover:shadow-neon-purple hover:scale-[1.02] border border-white/10 relative overflow-hidden',
    glass: 'glass-panel text-white hover:bg-white/5 border border-white/10 shadow-glass',
    outline: 'bg-transparent border border-white/20 text-white hover:bg-white/5 hover:border-white/40',
    danger: 'bg-brand-rose text-white hover:bg-brand-rose/90 shadow-md',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      whileHover={disabled ? {} : { scale: 1.01 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props as any}
    >
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {!isLoading && leftIcon && <span className="mr-2 flex items-center justify-center">{leftIcon}</span>}
      {children}
      {!isLoading && rightIcon && <span className="ml-2 flex items-center justify-center">{rightIcon}</span>}
    </motion.button>
  );
};
export default Button;
