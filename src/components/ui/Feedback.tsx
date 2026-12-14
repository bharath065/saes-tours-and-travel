import React, { useEffect, useState } from 'react';
import { Compass, X } from 'lucide-react';
import { Button } from './Button';

export const LoadingScreen: React.FC<{ message?: string }> = ({
  message = 'Curating your journey...',
}) => (
  <div className="flex min-h-[60vh] flex-col items-center justify-center bg-obsidian px-6 text-center">
    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-cinema-card shadow-gold-glow">
      <Compass className="h-8 w-8 animate-spin text-gold" style={{ animationDuration: '4s' }} />
    </div>
    <p className="mt-5 font-tech text-xs tracking-[0.22em] text-gold">SAES TOURS &amp; TRAVELS</p>
    <p className="mt-2 text-sm text-muted-grey">{message}</p>
  </div>
);

export const EmptyState: React.FC<{
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ icon, title, description, actionLabel, onAction }) => (
  <div className="flex flex-col items-center justify-center rounded-3xl border border-ivory/10 bg-cinema-card/60 px-6 py-14 text-center">
    {icon && (
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/30 bg-gold/10 text-gold">
        {icon}
      </div>
    )}
    <h3 className="font-display text-2xl uppercase tracking-wide text-ivory">{title}</h3>
    <p className="mt-2 max-w-md text-sm text-muted-grey">{description}</p>
    {actionLabel && onAction && (
      <Button className="mt-6" onClick={onAction}>
        {actionLabel}
      </Button>
    )}
  </div>
);

export const Modal: React.FC<{
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}> = ({ open, onClose, title, children, maxWidthClass = 'max-w-xl' }) => {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`relative max-h-[90vh] w-full overflow-y-auto rounded-3xl border border-ivory/15 bg-midnight p-6 text-ivory shadow-cinema ${maxWidthClass}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-4 border-b border-ivory/10 pb-3">
          <h3 className="font-display text-xl uppercase tracking-wide text-ivory">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full p-2 text-muted-grey transition hover:bg-ivory/10 hover:text-ivory"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export const SafeImage: React.FC<
  React.ImgHTMLAttributes<HTMLImageElement> & { fallbackLabel?: string }
> = ({ src, alt, className = '', fallbackLabel, ...rest }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-deep-teal via-midnight to-obsidian p-4 text-center ${className}`}
        role="img"
        aria-label={alt || fallbackLabel || 'Destination visual'}
      >
        <Compass className="h-8 w-8 text-gold/60" aria-hidden="true" />
        {(fallbackLabel || alt) && (
          <span className="mt-2 font-display text-sm uppercase tracking-wider text-ivory/70">
            {fallbackLabel || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};
