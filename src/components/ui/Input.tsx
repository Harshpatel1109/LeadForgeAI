import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  className = '',
  id,
  ...props
}, ref) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className="w-full flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold text-brand-textSecondary uppercase tracking-wider">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <div className="absolute left-3.5 text-brand-textMuted flex items-center justify-center pointer-events-none">
            {leftIcon}
          </div>
        )}
        <input
          id={inputId}
          ref={ref}
          className={`
            w-full bg-brand-dark/40 backdrop-blur-md text-white text-sm rounded-xl px-4 py-3 
            border transition-all duration-200 outline-none placeholder:text-brand-textMuted/50
            ${leftIcon ? 'pl-11' : ''} 
            ${rightIcon ? 'pr-11' : ''}
            ${error 
              ? 'border-brand-rose/50 focus:border-brand-rose focus:ring-1 focus:ring-brand-rose' 
              : 'border-white/10 hover:border-white/20 focus:border-brand-indigo focus:ring-1 focus:ring-brand-indigo/35 focus:shadow-neon-indigo'
            }
            ${className}
          `}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-3.5 text-brand-textMuted flex items-center justify-center">
            {rightIcon}
          </div>
        )}
      </div>
      {error && (
        <p className="text-xs text-brand-rose mt-0.5 font-medium flex items-center gap-1">
          <span>●</span> {error}
        </p>
      )}
      {!error && helperText && (
        <p className="text-xs text-brand-textMuted mt-0.5">{helperText}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
