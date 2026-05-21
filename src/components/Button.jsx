import React from 'react';

const buttonStyle = (variant) => ({
  padding: '0.6rem 1.2rem', 
  margin: '0 0.4rem',
  borderRadius: '8px',
  border: 'none',
  cursor: 'pointer',
  fontWeight: '600',
  color: variant === 'primary' ? '#FDFEFF' : '#566FA7',
  background: variant === 'primary' ? '#566FA7' : '#FDFEFF',
  boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
  transition: 'transform 0.2s, background 0.3s',
});

export const Button = ({ to, children, variant = 'secondary', className = '' }) => {
  const style = buttonStyle(variant);
  return (
    <a href={to} className={className} style={style}>
      {children}
    </a>
  );
};
