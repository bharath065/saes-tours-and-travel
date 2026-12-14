import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  Briefcase,
  Compass,
  LayoutDashboard,
  LogOut,
  Menu,
  Percent,
  Settings,
  Users,
  X,
} from 'lucide-react';
import { useAuthStore } from '@/stores/auth';
import { Badge } from '@/components/ui/Badge';

const B2B_NAV = [
  { to: '/b2b', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
  { to: '/b2b/bookings', label: 'Bookings', icon: <Briefcase className="h-4 w-4" /> },
  { to: '/b2b/markup', label: 'Markup & Pricing', icon: <Percent className="h-4 w-4" /> },
  { to: '/b2b/commissions', label: 'Commissions', icon: <BarChart3 className="h-4 w-4" /> },
  { to: '/b2b/sub-agents', label: 'Sub-Agents', icon: <Users className="h-4 w-4" /> },
  { to: '/b2b/settings', label: 'Settings', icon: <Settings className="h-4 w-4" /> },
];

export const B2BLayout: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [open, setOpen] = useState(false);

  const agentName = user?.role === 'agent' ? user.name : 'Ravi Chandran (Agent Demo)';
  const agentId = user?.agentId || 'AGT-00142';

  const Sidebar = (
    <div className="flex h-full flex-col justify-between bg-obsidian p-5 text-ivory border-r border-ivory/10">
      <div>
        <Link to="/b2b" className="flex items-center gap-2.5 border-b border-ivory/10 pb-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-cinema-card text-gold">
            <Compass className="h-4 w-4" />
          </div>
          <div>
            <span className="block font-display text-lg font-bold tracking-widest">SAES B2B</span>
            <span className="block font-tech text-[9px] text-gold">PARTNER WORKSPACE</span>
          </div>
        </Link>

        <div className="mt-4 rounded-xl border border-ivory/10 bg-cinema-card p-3 text-xs">
          <span className="block font-semibold text-ivory">{agentName}</span>
          <span className="font-mono text-[11px] text-gold">ID: {agentId}</span>
        </div>

        <nav className="mt-5 space-y-1.5" aria-label="B2B portal navigation">
          {B2B_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-gold text-obsidian shadow-gold-glow'
                    : 'text-slate-mist hover:bg-ivory/10 hover:text-ivory'
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="space-y-2.5 border-t border-ivory/10 pt-4">
        <Link
          to="/"
          className="block rounded-xl border border-ivory/15 px-3 py-2 text-center text-xs text-slate-mist hover:border-gold hover:text-gold"
        >
          ← Public Site
        </Link>
        <button
          type="button"
          onClick={() => {
            logout();
            navigate('/b2b/login');
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500/15 px-3 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/25"
        >
          <LogOut className="h-3.5 w-3.5" /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-soft-white text-obsidian">
      <aside className="hidden w-[260px] shrink-0 lg:block">{Sidebar}</aside>

      {open && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/70" onClick={() => setOpen(false)} />
          <aside className="relative z-10 w-[260px]">
            <button
              type="button"
              aria-label="Close B2B sidebar"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-4 rounded-full p-1.5 text-ivory"
            >
              <X className="h-4 w-4" />
            </button>
            {Sidebar}
          </aside>
        </div>
      )}

      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-obsidian/10 bg-white/95 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open B2B menu"
              onClick={() => setOpen(true)}
              className="rounded-lg border border-obsidian/15 p-2 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs text-obsidian/70">
              SAES Travel Partner Desk • <strong className="text-obsidian">{agentId}</strong>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="amber">B2B Demo Mode</Badge>
            <span className="rounded-full border border-obsidian/10 p-2 text-obsidian/70" title="Sample notifications">
              <Bell className="h-4 w-4" />
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
