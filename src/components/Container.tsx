import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export const Container: React.FC<ContainerProps> = ({ children, className = '' }) => {
  return (
    <div className={`w-full max-w-[1320px] mx-auto px-6 xl:px-0 ${className}`}>
      {children}
    </div>
  );
};
