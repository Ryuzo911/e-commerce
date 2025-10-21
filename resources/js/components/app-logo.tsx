import React from 'react';

export default function AppLogo({ size = 36 }: { size?: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect width="24" height="24" rx="6" fill="#22c55e" />
        <path d="M6 12h12" stroke="#071026" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div style={{ lineHeight: 1 }}>
        <div style={{ fontWeight: 800, color: 'var(--text)', fontSize: 16 }}>Shopipud</div>
      </div>
    </div>
  );
}
