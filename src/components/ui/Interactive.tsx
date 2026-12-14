import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export interface TabOption {
  id: string;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

export const Tabs: React.FC<{
  tabs: TabOption[];
  activeId: string;
  onChange: (id: string) => void;
  variant?: 'pill' | 'underline';
  className?: string;
}> = ({ tabs, activeId, onChange, variant = 'pill', className = '' }) => {
  return (
    <div
      role="tablist"
      className={`flex flex-wrap items-center gap-2 ${
        variant === 'underline' ? 'border-b border-ivory/10 pb-1' : ''
      } ${className}`}
    >
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={
              variant === 'pill'
                ? `inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                    active
                      ? 'bg-gold text-obsidian shadow-gold-glow'
                      : 'bg-cinema-card/80 text-slate-mist border border-ivory/10 hover:border-gold/40 hover:text-ivory'
                  }`
                : `relative inline-flex items-center gap-2 px-3 py-2.5 text-sm font-medium transition-colors ${
                    active ? 'text-gold' : 'text-muted-grey hover:text-ivory'
                  }`
            }
          >
            {tab.icon}
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] font-mono ${
                  active ? 'bg-obsidian/20 text-obsidian' : 'bg-ivory/10 text-muted-grey'
                }`}
              >
                {tab.count}
              </span>
            )}
            {variant === 'underline' && active && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
};

export interface AccordionItem {
  id: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  content: React.ReactNode;
}

export const Accordion: React.FC<{
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultOpenIds?: string[];
  className?: string;
  theme?: 'dark' | 'light';
}> = ({ items, allowMultiple = true, defaultOpenIds = [], className = '', theme = 'dark' }) => {
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const exists = prev.includes(id);
      if (exists) return prev.filter((item) => item !== id);
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  const containerCls =
    theme === 'light'
      ? 'border border-obsidian/10 bg-white text-obsidian'
      : 'border border-ivory/10 bg-cinema-card/70 text-ivory';

  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id} className={`overflow-hidden rounded-2xl transition-colors ${containerCls}`}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <div className="min-w-0 flex-1">
                <div className="font-medium leading-snug">{item.title}</div>
                {item.subtitle && (
                  <div
                    className={`mt-1 text-xs ${
                      theme === 'light' ? 'text-obsidian/60' : 'text-muted-grey'
                    }`}
                  >
                    {item.subtitle}
                  </div>
                )}
              </div>
              <ChevronDown
                className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                  isOpen ? 'rotate-180 text-gold' : 'opacity-60'
                }`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div
                    className={`border-t px-5 py-4 text-sm leading-relaxed ${
                      theme === 'light'
                        ? 'border-obsidian/10 text-obsidian/80'
                        : 'border-ivory/10 text-slate-mist'
                    }`}
                  >
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
