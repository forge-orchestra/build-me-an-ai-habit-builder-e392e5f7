import React from 'react';
import { LucideProps, Icon as LucideIcon } from 'lucide-react';
import classNames from 'classnames';

interface IconProps extends LucideProps {
  name: string;
  size?: number;
  color?: string;
  className?: string;
  ariaLabel?: string;
}

const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color = 'currentColor',
  className,
  ariaLabel,
  ...props
}) => {
  return (
    <LucideIcon
      icon={name}
      size={size}
      color={color}
      className={classNames('inline-block', className)}
      aria-label={ariaLabel}
      role="img"
      {...props}
    />
  );
};

export default Icon;