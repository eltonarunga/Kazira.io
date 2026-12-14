
import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children?: React.ReactNode;
  className?: string;
}

const Card = ({ children, className = '' }: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className={`bg-gray-50 border border-gray-200 flex flex-col h-full hover:border-gold/50 transition-colors duration-300 ${className}`}
    >
      <div className="p-8 flex flex-col flex-grow">
        <div className="mt-auto">
          {children}
        </div>
      </div>
    </motion.div>
  );
};

export default Card;