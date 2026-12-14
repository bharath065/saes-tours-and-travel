import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Bell,
  BookmarkCheck,
  Briefcase,
  Compass,
  Headphones,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  User,
  X,
} from 'lucide-react';
import { useAuthStore } from '@/stores/auth';
import { Badge } from '@/components/ui/Badge';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Overview', icon: <LayoutDashboard className="h-4 w-4" />, end: true },
  { to: '/dashboard/bookings', label: 'My Bookings', icon: <Briefcase className="h-4 w-4" /> },
  { to: '/dashboard/wishlist', label: 'Saved Trips', icon: <BookmarkCheck className="h-4 w-4" /> },
  { to: '/dashboard/profile', label: 'Profile', icon: <User className="h-4 w-4" /> },
  { to: '/dashboard/support', label: 'Support', icon: <Headphones className="h-4 w-4" /> },
  { to: '/dashboard/settings', label: 'Settings', icon: <Settings className="h-4 w-4" /> },
];

export const DashboardLayout: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const displayName = user?.name || 'Aarav Sundaram (Demo)';

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-obsidian p-5 text-ivory border-r border-ivory/10">
      <div>
        <Link to="/" className="flex items-center gap-2.5 px-2 pb-6 border-b border-ivory/10">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-cinema-card text-gold">
            <Compass className="h-4 w-4" />
          </div>
          <div>
            <span className="block font-display text-lg font-bold tracking-widest">SAES</span>
            <span className="block font-tech text-[9px] text-gold">TRAVELLER PORTAL</span>
          </div>
        </Link>

        <nav className="mt-6 space-y-1.5" aria-label="Customer dashboard navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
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

      <div className="space-y-3 border-t border-ivory/10 pt-4">
        <Link
          to="/"
          className="block rounded-xl border border-ivory/15 px-3.5 py-2 text-center text-xs text-slate-mist hover:border-gold hover:text-gold"
        >
          ← Back to Public Site
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500/15 px-3.5 py-2 text-xs font-medium text-rose-300 hover:bg-rose-500/25"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out (Demo)
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-soft-white text-obsidian">
      {/* Desktop Sidebar */}
      <aside className="hidden w-[260px] shrink-0 lg:block">{SidebarContent}</aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/70" onClick={() => setSidebarOpen(false)} />
          <aside className="relative z-10 w-[260px]">
            <button
              type="button"
              aria-label="Close sidebar"
              onClick={() => setSidebarOpen(false)}
              className="absolute right-3 top-4 rounded-full p-1.5 text-ivory hover:bg-ivory/10"
            >
              <X className="h-4 w-4" />
            </button>
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-obsidian/10 bg-white/90 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open dashboard menu"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-obsidian/15 p-2 text-obsidian lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="text-sm font-medium text-obsidian/80">
              Welcome back, <strong className="text-obsidian">{displayName}</strong>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="amber">Customer Demo Mode</Badge>
            <Link
              to="/dashboard/bookings"
              aria-label="Notifications"
              className="relative rounded-full border border-obsidian/10 p-2 text-obsidian/70 hover:text-obsidian"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-gold" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
