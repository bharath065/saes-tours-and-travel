import React from 'react';

export const CloudOverlay: React.FC<{
  intensity?: 'light' | 'medium' | 'heavy';
  className?: string;
}> = ({ intensity = 'medium', className = '' }) => {
  const opacityMap = {
    light: 'opacity-25',
    medium: 'opacity-45',
    heavy: 'opacity-70',
  };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${opacityMap[intensity]} ${className}`}
    >
      {/* Distant high-altitude mist layer */}
      <div
        className="motion-safe:animate-cloud-slow absolute -inset-x-24 -top-16 h-[55%] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at 30% 40%, rgba(244,242,236,0.18) 0%, rgba(212,216,216,0.06) 45%, transparent 72%)',
        }}
      />
      {/* Mid-depth atmospheric drift */}
      <div
        className="motion-safe:animate-cloud-alt absolute -inset-x-32 bottom-[12%] h-[42%] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at 68% 55%, rgba(244,242,236,0.14) 0%, rgba(157,167,172,0.06) 40%, transparent 75%)',
        }}
      />
      {/* Subtle valley fog near horizon */}
      <div
        className="absolute inset-x-0 bottom-0 h-32"
        style={{
          background:
            'linear-gradient(to top, rgba(7,16,22,0.88) 0%, rgba(7,16,22,0.35) 55%, transparent 100%)',
        }}
      />
    </div>
  );
};
