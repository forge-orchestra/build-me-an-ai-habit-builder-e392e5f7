import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  icon?: React.ComponentType<LucideIcon>;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  icon: Icon,
  iconPosition = 'left',
  fullWidth = false,
  children,
  className,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors';
  const variantStyles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
  };
  const fullWidthStyles = fullWidth ? 'w-full' : 'w-auto';

  return (
    <button
      className={cn(baseStyles, variantStyles[variant], fullWidthStyles, className)}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon className="mr-2" aria-hidden="true" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon className="ml-2" aria-hidden="true" />}
    </button>
  );
};

export default Button;