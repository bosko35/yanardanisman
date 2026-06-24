'use client';

import { ButtonHTMLAttributes } from 'react';
import Link from 'next/link';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline';
}

const Button = ({ 
  children, 
  className = '', 
  href, 
  variant = 'primary', 
  ...props 
}: ButtonProps) => {
  
  const baseStyles = "px-4 py-2 rounded-md font-medium transition-colors focus:outline-none";
  
  const variantStyles = {
    primary: "bg-[#1f2a44] text-white hover:bg-[#2c3c5d]",
    secondary: "bg-[#f9f7f3] text-[#1f2a44] hover:bg-[#f0f0f0]",
    outline: "bg-transparent border border-[#1f2a44] text-[#1f2a44] hover:bg-[#f9f7f3]"
  };
  
  const buttonClasses = `${baseStyles} ${variantStyles[variant]} ${className}`;
  
  if (href) {
    return (
      <Link href={href} className={buttonClasses}>
        {children}
      </Link>
    );
  }
  
  return (
    <button className={buttonClasses} {...props}>
      {children}
    </button>
  );
};

export default Button; 