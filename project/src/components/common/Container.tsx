import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

const Container: React.FC<ContainerProps> = ({ children, className = '' }) => {
  const { isRTL } = useLanguage();
  
  return (
    <div className={`container px-4 md:px-6 mx-auto max-w-7xl ${isRTL ? 'text-right' : 'text-left'} ${className}`}>
      {children}
    </div>
  );
};

export default Container;