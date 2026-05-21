import React from 'react';

export const Card = ({ children, className = '' }) => {
  const style = {
    background: 'rgba(255, 255, 255, 0.15)',
    borderRadius: '16px',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: '2rem',
    maxWidth: '800px',
    margin: 'auto',
  };
  return (
    <div className={`card ${className}`} style={style}>
      {children}
    </div>
  );
};
