import React from 'react';
import { LucideIcon } from 'lucide-react';

// --- Card ---
export const Card: React.FC<{ children: React.ReactNode; className?: string; noPadding?: boolean }> = ({ children, className = '', noPadding = false }) => (
  <div className={`bg-white border border-slate-200 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] ${className}`}>
    <div className={noPadding ? '' : 'p-6'}>{children}</div>
  </div>
);

// --- Button ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  icon: Icon,
  ...props 
}) => {
  const baseStyle = "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-[#4c1d95] text-white hover:bg-[#3b0764] shadow-sm hover:shadow-md focus:ring-indigo-500 border border-transparent", // Deep Purple
    secondary: "bg-white text-indigo-700 border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 shadow-sm",
    outline: "bg-transparent border border-slate-300 text-slate-700 hover:bg-slate-50 hover:text-slate-900",
    danger: "bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 focus:ring-red-500",
    ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3.5 text-base"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {Icon && <Icon className={`w-4 h-4 ${children ? 'mr-2' : ''}`} />}
      {children}
    </button>
  );
};

// --- Input ---
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}

export const Input: React.FC<InputProps> = ({ label, error, fullWidth = true, className = '', ...props }) => (
  <div className={`${fullWidth ? 'w-full' : ''} mb-4`}>
    {label && <label className="block text-sm font-semibold text-slate-700 mb-1.5">{label}</label>}
    <input
      className={`appearance-none block w-full px-3 py-2.5 border ${error ? 'border-red-300 focus:ring-red-200' : 'border-slate-300 focus:ring-indigo-100'} rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 sm:text-sm transition-shadow ${className}`}
      {...props}
    />
    {error && <p className="mt-1 text-xs text-red-600 font-medium">{error}</p>}
  </div>
);

// --- Select ---
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: string[];
  error?: string;
}

export const Select: React.FC<SelectProps> = ({ label, options, error, className = '', ...props }) => (
  <div className="w-full mb-4">
    {label && <label className="block text-sm font-semibold text-slate-700 mb-1.5">{label}</label>}
    <select
      className={`block w-full px-3 py-2.5 border ${error ? 'border-red-300 focus:ring-red-200' : 'border-slate-300 focus:ring-indigo-100'} bg-white rounded-lg shadow-sm focus:outline-none focus:border-indigo-500 focus:ring-4 sm:text-sm transition-shadow ${className}`}
      {...props}
    >
      <option value="">Select {label}</option>
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
    {error && <p className="mt-1 text-xs text-red-600 font-medium">{error}</p>}
  </div>
);

// --- Badge ---
export const Badge: React.FC<{ status: string; className?: string }> = ({ status, className = '' }) => {
  let colorClass = "bg-slate-100 text-slate-700 border-slate-200";
  let displayStatus = status;
  
  switch (status.toLowerCase()) {
    case 'disbursed':
    case 'paid':
    case 'verified':
    case 'processed':
      colorClass = "bg-emerald-50 text-emerald-700 border-emerald-200 ring-1 ring-emerald-600/20";
      break;
    case 'pending':
    case 'lead created':
    case 'login done':
    case 'credit approved':
      colorClass = "bg-amber-50 text-amber-700 border-amber-200 ring-1 ring-amber-600/20";
      break;
    case 'rejected':
    case 'action required':
      colorClass = "bg-rose-50 text-rose-700 border-rose-200 ring-1 ring-rose-600/20";
      break;
    case 'query':
      colorClass = "bg-rose-50 text-rose-700 border-rose-200 ring-1 ring-rose-600/20";
      displayStatus = "Query Raised";
      break;
    case 'uploaded':
      colorClass = "bg-blue-50 text-blue-700 border-blue-200 ring-1 ring-blue-600/20";
      break;
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${colorClass} ${className}`}>
      {displayStatus}
    </span>
  );
};

// --- Table ---
export const TableHeader: React.FC<{ headers: string[] }> = ({ headers }) => (
  <thead className="bg-slate-50 border-b border-slate-200">
    <tr>
      {headers.map((h, i) => (
        <th key={i} scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">
          {h}
        </th>
      ))}
    </tr>
  </thead>
);