import React from 'react';
import logoSrc from '../img/38208.png';

export default function Logo({ size = 48, className = '' }) {
  return (
    <img
      src={logoSrc}
      alt="Challenge Resto Lounge"
      style={{ height: size, width: 'auto', objectFit: 'contain' }}
      className={className}
    />
  );
}
