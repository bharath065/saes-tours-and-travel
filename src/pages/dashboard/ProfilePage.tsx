import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/stores/auth';
import { SEO } from '@/components/common/SEO';
import { Button } from '@/components/ui/Button';

const TRAVEL_PREFS = ['Beach', 'Mountains', 'Heritage', 'Adventure', 'Luxury', 'Budget'];

export const ProfilePage: React.FC = () => {
  const { user, updateProfile } = useAuthStore();
  const [editing, setEditing] = useState(false);

  const [name, setName] = useState(user?.name || 'Aarav Sundaram (Demo)');
  const [email, setEmail] = useState(user?.email || 'demo@saestravels.com');
  const [phone, setPhone] = useState(user?.phone || '+91 98400 12345');
  const [city, setCity] = useState(user?.city || 'Chennai');
  const [prefs, setPrefs] = useState<string[]>(user?.preferences || ['Beach', 'Mountains', 'Luxury']);

  const togglePref = (pref: string) => {
    if (!editing) return;
    setPrefs((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref],
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toast.error('Name and email are required.');
      return;
    }
    updateProfile({ name, email, phone, city, preferences: prefs });
    setEditing(false);
    toast.success('Profile updated locally in `saes-user`.');
  };

  const handleCancel = () => {
    setName(user?.name || 'Aarav Sundaram (Demo)');
    setEmail(user?.email || 'demo@saestravels.com');
    setPhone(user?.phone || '+91 98400 12345');
    setCity(user?.city || 'Chennai');
    setPrefs(user?.preferences || ['Beach', 'Mountains', 'Luxury']);
    setEditing(false);
  };

  const inputCls =
    'w-full rounded-xl border border-obsidian/15 bg-soft-white px-4 py-2.5 text-sm text-obsidian disabled:opacity-65';

  return (
    <div className="max-w-3xl space-y-6">
      <SEO title="Profile — Customer Dashboard" path="/dashboard/profile" noIndex />

      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold uppercase text-obsidian sm:text-4xl">
            Traveller Profile
          </h1>
          <p className="text-xs text-obsidian/65">Saved locally in browser storage (`saes-user`).</p>
        </div>
        {!editing && (
          <Button size="sm" onClick={() => setEditing(true)}>
            Edit Profile
          </Button>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-5 rounded-3xl border border-obsidian/10 bg-white p-6 shadow-sm">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="prof-name" className="mb-1 block text-xs font-medium text-obsidian/70">
              Full Name
            </label>
            <input
              id="prof-name"
              type="text"
              disabled={!editing}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="prof-email" className="mb-1 block text-xs font-medium text-obsidian/70">
              Email Address
            </label>
            <input
              id="prof-email"
              type="email"
              disabled={!editing}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="prof-phone" className="mb-1 block text-xs font-medium text-obsidian/70">
              Phone
            </label>
            <input
              id="prof-phone"
              type="tel"
              disabled={!editing}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor="prof-city" className="mb-1 block text-xs font-medium text-obsidian/70">
              City
            </label>
            <input
              id="prof-city"
              type="text"
              disabled={!editing}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <span className="mb-2 block text-xs font-medium text-obsidian/70">
            Travel Style Preferences
          </span>
          <div className="flex flex-wrap gap-2">
            {TRAVEL_PREFS.map((p) => {
              const active = prefs.includes(p);
              return (
                <button
                  key={p}
                  type="button"
                  disabled={!editing}
                  onClick={() => togglePref(p)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    active
                      ? 'bg-obsidian text-gold'
                      : 'border border-obsidian/15 bg-soft-white text-obsidian/70'
                  } ${!editing ? 'cursor-default' : 'cursor-pointer hover:border-gold'}`}
                >
                  {p}
                </button>
              );
            })}
          </div>
        </div>

        {editing && (
          <div className="flex gap-3 pt-2">
            <Button type="submit">Save Changes</Button>
            <Button type="button" variant="ghost" className="text-obsidian hover:bg-obsidian/10" onClick={handleCancel}>
              Cancel
            </Button>
          </div>
        )}
      </form>
    </div>
  );
};
