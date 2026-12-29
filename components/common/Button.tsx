
import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

export type ButtonVariant = 'gold' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonProps = HTMLMotionProps<'button'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
};

const BASE_STYLES =
  'font-sans font-medium rounded-none focus:outline-none transition-all duration-200 ease-in-out inline-flex items-center justify-center tracking-wide uppercase text-xs';

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2',
  md: 'px-6 py-3',
  lg: 'px-8 py-4 text-sm',
};

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  gold: 'bg-gold text-white hover:bg-gray-800 border border-gold',
  outline: 'border border-black/30 text-black hover:bg-black hover:text-white',
};

const DISABLED_STYLES = 'disabled:opacity-50 disabled:cursor-not-allowed';

export const getButtonClassName = (
  variant: ButtonVariant = 'gold',
  size: ButtonSize = 'md',
  className = '',
): string => `${BASE_STYLES} ${SIZE_STYLES[size]} ${VARIANT_STYLES[variant]} ${DISABLED_STYLES} ${className}`.trim();

const Button = ({
  variant = 'gold',
  size = 'md',
  children,
  className: propClassName = '',
  disabled = false,
  type = 'button',
  ...rest
}: ButtonProps) => (
  <motion.button
    type={type}
    whileHover={{ scale: disabled ? 1 : 1.02 }}
    whileTap={{ scale: disabled ? 1 : 0.98 }}
    transition={{ duration: 0.2 }}
    className={getButtonClassName(variant, size, propClassName)}
    disabled={disabled}
    {...rest}
  >
    {children}
  </motion.button>
);

export default Button;