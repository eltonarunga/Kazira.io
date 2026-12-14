
import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

type ButtonProps = HTMLMotionProps<'button'> & {
  variant?: 'gold' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
};

const Button = ({
  variant = 'gold',
  size = 'md',
  children,
  className: propClassName = '',
  disabled = false,
  type = "button",
  ...rest
}: ButtonProps) => {
  const baseStyles = "font-sans font-medium rounded-none focus:outline-none transition-all duration-200 ease-in-out inline-flex items-center justify-center tracking-wide uppercase text-xs";

  const sizeStyles = {
    sm: "px-4 py-2",
    md: "px-6 py-3",
    lg: "px-8 py-4 text-sm",
  };

  const variantStyles = {
    gold: "bg-gold text-white hover:bg-gray-800 border border-gold",
    outline: "border border-black/30 text-black hover:bg-black hover:text-white",
  };

  const disabledStyles = "disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <motion.button
      type={type}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ duration: 0.2 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${disabledStyles} ${propClassName}`}
      disabled={disabled}
      {...rest}
    >
      {children}
    </motion.button>
  );
};

export default Button;