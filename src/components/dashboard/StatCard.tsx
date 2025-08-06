import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  growthValue?: number;
  growthText?: string;
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  icon, 
  color, 
  growthValue, 
  growthText 
}) => {
  return (
    <motion.div 
      className={`relative overflow-hidden rounded-xl shadow-lg p-6 ${color}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
      }}
    >
      <div className="flex justify-between">
        <div>
          <p className="text-sm font-medium text-white/80 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-white">{value}</h3>
          {(growthValue !== undefined && growthText) && (
            <div className={`flex items-center mt-2 ${growthValue >= 0 ? 'text-green-300' : 'text-red-300'}`}>
              <svg 
                className="h-4 w-4 mr-1" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                {growthValue >= 0 ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                )}
              </svg>
              <span className="text-xs font-medium">
                {Math.abs(growthValue)}% {growthText}
              </span>
            </div>
          )}
        </div>
        <div className="p-3 rounded-lg bg-white/10">
          {icon}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute -right-8 -bottom-8 w-32 h-32 rounded-full bg-white/5" />
      <div className="absolute -right-4 -bottom-4 w-16 h-16 rounded-full bg-white/10" />
    </motion.div>
  );
};

export default StatCard;
