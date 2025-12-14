import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  icon: Icon,
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-serif font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-gold-500 text-white hover:bg-gold-600 focus:ring-gold-500",
    secondary: "bg-royal-900 text-white hover:bg-royal-800 focus:ring-royal-900",
    outline: "border-2 border-gold-500 text-gold-600 hover:bg-gold-50 focus:ring-gold-500",
    ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
  };

  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-6 text-base",
    lg: "h-14 px-8 text-lg",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {Icon && <Icon className="mr-2 h-4 w-4" />}
      {children}
    </button>
  );
};

export const SectionHeading: React.FC<{ title: string; subtitle?: string; center?: boolean, light?: boolean }> = ({ title, subtitle, center = true, light = false }) => (
  <div className={`mb-12 ${center ? 'text-center' : ''}`}>
    {subtitle && (
      <span className={`block text-sm font-bold tracking-widest uppercase mb-2 ${light ? 'text-gold-400' : 'text-gold-600'}`}>
        {subtitle}
      </span>
    )}
    <h2 className={`text-3xl md:text-4xl font-serif font-bold ${light ? 'text-white' : 'text-royal-900'}`}>
      {title}
    </h2>
    <div className={`mt-4 h-1 w-24 bg-gold-500 ${center ? 'mx-auto' : ''}`}></div>
  </div>
);

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement> & { label?: string }> = ({ label, className = '', ...props }) => (
  <div className="w-full">
    {label && <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>}
    <input 
      className={`w-full h-11 px-4 border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 ${className}`}
      {...props}
    />
  </div>
);

export const TextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }> = ({ label, className = '', ...props }) => (
  <div className="w-full">
    {label && <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>}
    <textarea 
      className={`w-full p-4 border border-slate-300 bg-white text-slate-900 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 ${className}`}
      {...props}
    />
  </div>
);