import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  Briefcase,
  Compass,
  FileEdit,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Settings,
  ShieldAlert,
  Users,
  X,
} from 'lucide-react';
import { useAuthStore } from '@/stores/auth';
import { Badge } from '@/components/ui/Badge';

const ADMIN_NAV = [
  { to: '/admin', label: 'Overview', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
  { to: '/admin/bookings', label: 'Bookings', icon: <Briefcase className="h-4 w-4" /> },
  { to: '/admin/users', label: 'Users', icon: <Users className="h-4 w-4" /> },
  { to: '/admin/packages', label: 'Packages', icon: <Package className="h-4 w-4" /> },
  { to: '/admin/enquiries', label: 'Enquiries', icon: <MessageSquare className="h-4 w-4" /> },
  { to: '/admin/revenue', label: 'Revenue', icon: <BarChart3 className="h-4 w-4" /> },
  { to: '/admin/content', label: 'Content', icon: <FileEdit className="h-4 w-4" /> },
  { to: '/admin/settings', label: 'Settings', icon: <Settings className="h-4 w-4" /> },
];

export const AdminLayout: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [open, setOpen] = useState(false);

  const adminName = user?.role === 'admin' ? user.name : 'SAES Operations Lead (Demo)';

  const Sidebar = (
    <div className="flex h-full flex-col justify-between bg-obsidian p-5 text-ivory border-r border-ivory/10">
      <div>
        <Link to="/admin" className="flex items-center gap-2.5 border-b border-ivory/10 pb-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-cinema-card text-gold">
            <Compass className="h-4 w-4" />
          </div>
          <div>
            <span className="block font-display text-lg font-bold tracking-widest">SAES ADMIN</span>
            <span className="block font-tech text-[9px] text-gold">OPERATIONS CONSOLE</span>
          </div>
        </Link>

        <nav className="mt-6 space-y-1.5" aria-label="Admin navigation">
          {ADMIN_NAV.map((item) => (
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
            navigate('/auth/login');
          }}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500/15 px-3 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/25"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-soft-white text-obsidian">
      <aside className="hidden w-[250px] shrink-0 lg:block">{Sidebar}</aside>

      {open && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/70" onClick={() => setOpen(false)} />
          <aside className="relative z-10 w-[250px]">
            <button
              type="button"
              aria-label="Close admin sidebar"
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
              aria-label="Open admin menu"
              onClick={() => setOpen(true)}
              className="rounded-lg border border-obsidian/15 p-2 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-xs text-obsidian/75">
              <ShieldAlert className="h-4 w-4 text-gold-deep" />
              <span>
                Signed in: <strong className="text-obsidian">{adminName}</strong>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="amber">Admin Demo Mode (Local State)</Badge>
            <span className="rounded-full border border-obsidian/10 p-2 text-obsidian/70">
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
