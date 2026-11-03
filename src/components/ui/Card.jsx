import { motion } from 'framer-motion';

export default function Card({
  children,
  className = '',
  hover = true,
  padding = 'p-6',
  variant = 'default',
}) {
  const variants = {
    default: 'bg-white/80 backdrop-blur-sm border border-border-200 shadow-sm',
    elevated: 'bg-white/95 backdrop-blur-sm border border-border-200 shadow-md',
    outlined: 'bg-transparent border-2 border-border-300',
    glass: 'glass',
    glassDark: 'glass-dark',
  };

  return (
    <motion.div
      whileHover={hover ? { y: -4, boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.1)' } : {}}
      transition={{ duration: 0.3 }}
      className={`rounded-2xl ${variants[variant]} ${padding} transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function CardHeader({ children, className = '' }) {
  return <div className={`mb-4 ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = '' }) {
  return <h3 className={`font-display text-xl font-bold text-text-900 ${className}`}>{children}</h3>;
}

export function CardDescription({ children, className = '' }) {
  return <p className={`mt-1 text-sm text-text-500 ${className}`}>{children}</p>;
}

export function CardContent({ children, className = '' }) {
  return <div className={className}>{children}</div>;
}

export function CardFooter({ children, className = '' }) {
  return <div className={`mt-4 pt-4 border-t border-border-200 ${className}`}>{children}</div>;
}