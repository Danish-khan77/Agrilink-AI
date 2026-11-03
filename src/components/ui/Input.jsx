import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Input({
  label,
  type = 'text',
  name,
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  required = false,
  disabled = false,
  className = '',
  as,
  rows,
  leftIcon,
  ...props
}) {
  const [focused, setFocused] = useState(false);

  // Render textarea if as="textarea", otherwise input
  if (as === 'textarea') {
    return (
      <div className={`w-full ${className}`}>
        {label && (
          <label htmlFor={name} className="block text-sm font-semibold text-text-800 mb-2">
            {label} {required && <span className="text-price-600">*</span>}
          </label>
        )}
        <div className="relative">
          <motion.textarea
            whileFocus={{ scale: 1.01 }}
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            onBlur={(e) => { setFocused(false); onBlur?.(e); }}
            onFocus={() => setFocused(true)}
            disabled={disabled}
            placeholder={placeholder}
            required={required}
            rows={rows || 3}
            className={`input-field ${focused ? 'ring-2 ring-primary-600/30' : ''} ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''} ${disabled ? 'bg-secondary-100 cursor-not-allowed' : ''}`}
            {...props}
          />
        </div>
        {error && <p className="mt-1.5 text-sm text-red-600 animate-slide-down">{error}</p>}
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={name} className="block text-sm font-semibold text-text-800 mb-2">
          {label} {required && <span className="text-price-600">*</span>}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-400 pointer-events-none">
            {leftIcon}
          </div>
        )}
        <motion.input
          whileFocus={{ scale: 1.01 }}
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={(e) => { setFocused(false); onBlur?.(e); }}
          onFocus={() => setFocused(true)}
          disabled={disabled}
          placeholder={placeholder}
          required={required}
          className={`input-field ${focused ? 'ring-2 ring-primary-600/30' : ''} ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : ''} ${disabled ? 'bg-secondary-100 cursor-not-allowed' : ''} ${leftIcon ? 'pl-12' : ''}`}
          {...props}
        />
      </div>
      {error && <p className="mt-1.5 text-sm text-red-600 animate-slide-down">{error}</p>}
    </div>
  );
}