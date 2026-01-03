
import React from 'react';

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary';
}

export const CTAButton: React.FC<CTAButtonProps> = ({ 
  href, 
  children, 
  className = '', 
  variant = 'primary' 
}) => {
  const baseStyles = "inline-block text-center transition-all duration-300 transform hover:scale-105 font-bold rounded-full px-10 py-5 shadow-xl";
  const variants = {
    primary: "bg-[#D4A373] text-white hover:bg-[#bc8a5f]",
    secondary: "bg-[#4A4A4A] text-white hover:bg-black"
  };

  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
};
