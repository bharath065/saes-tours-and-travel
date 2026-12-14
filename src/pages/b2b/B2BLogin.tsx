import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Briefcase, Compass, Eye, EyeOff, Lock } from 'lucide-react';
import { useAuthStore } from '@/stores/auth';
import { SEO } from '@/components/common/SEO';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export const B2BLogin: React.FC = () => {
  const navigate = useNavigate();
  const loginDemo = useAuthStore((s) => s.loginDemo);
  const [email, setEmail] = useState('agent@saestravels.com');
  const [password, setPassword] = useState('agentdemo2026');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      toast.error('Enter agent email and password.');
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    loginDemo('agent', { email: email.trim() });
    setLoading(false);
    toast.success('Signed into B2B Agent Portal (Demo).');
    navigate('/b2b');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-obsidian px-4 py-16 text-ivory">
      <SEO title="B2B Travel Agent Portal Login" path="/b2b/login" />

      <div className="w-full max-w-md rounded-3xl border border-gold/25 bg-cinema-card p-8 shadow-cinema">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-gold">
            <Compass className="h-6 w-6" />
            <span className="font-display text-2xl font-bold tracking-widest text-ivory">SAES B2B</span>
          </Link>
          <div className="mt-3">
            <Badge variant="gold">Partner Agent Portal (Demo)</Badge>
          </div>
          <h1 className="mt-3 font-display text-3xl uppercase text-ivory">Agent Sign In</h1>
          <p className="mt-1 text-xs text-muted-grey">
            Demo Credentials Pre-filled: <code className="text-gold">agent@saestravels.com</code>
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label htmlFor="b2b-email" className="mb-1.5 block font-tech text-[10px] text-gold">
              Partner Email
            </label>
            <input
              id="b2b-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-ivory/15 bg-midnight px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="b2b-pass" className="mb-1.5 block font-tech text-[10px] text-gold">
              Password
            </label>
            <div className="relative">
              <input
                id="b2b-pass"
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl border border-ivory/15 bg-midnight px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
              />
              <button
                type="button"
                aria-label={showPass ? 'Hide password' : 'Show password'}
                onClick={() => setShowPass((v) => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-grey hover:text-ivory"
              >
                {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <Button type="submit" size="lg" loading={loading} className="w-full" icon={<Lock className="h-4 w-4" />}>
            Access B2B Portal (Demo)
          </Button>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-ivory/10 pt-4 text-xs text-muted-grey">
          <Link to="/" className="hover:text-gold">
            ← Public Website
          </Link>
          <span className="inline-flex items-center gap-1 text-gold">
            <Briefcase className="h-3.5 w-3.5" /> Agent ID: AGT-00142
          </span>
        </div>
      </div>
    </div>
  );
};
