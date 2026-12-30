import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Shield, User, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function AuthPage() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const { login, register, isAuthenticated, isAdmin } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();

  const redirect = searchParams.get('redirect');

  useEffect(() => {
    if (isAuthenticated) {
      navigate(redirect || (isAdmin ? '/admin' : '/account'), { replace: true });
    }
  }, [isAuthenticated, isAdmin, redirect, navigate]);

  const fillDemo = (role) => {
    setMode('login');
    setError('');
    if (role === 'admin') {
      setEmail('admin@valence.tech');
      setPassword('Admin@123');
      toast.info('Admin demo credentials populated', { code: 'DEMO' });
    } else {
      setEmail('alex@valence.tech');
      setPassword('User@123');
      toast.info('Customer demo credentials populated', { code: 'DEMO' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      let signedInUser;
      if (mode === 'login') {
        signedInUser = await login({ email: email.trim(), password });
        toast.success(`Welcome back, ${signedInUser.name}`, {
          code: signedInUser.role.toUpperCase(),
        });
      } else {
        signedInUser = await register({ name: name.trim(), email: email.trim(), password });
        toast.success(`Account created — welcome, ${signedInUser.name}`, { code: 'MEMBER' });
      }
      navigate(redirect || (signedInUser.role === 'admin' ? '/admin' : '/account'), {
        replace: true,
      });
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian pt-24 md:pt-28 grid grid-cols-1 lg:grid-cols-12">
      {/* Left Editorial Visual Column */}
      <div className="hidden lg:flex lg:col-span-6 relative overflow-hidden bg-graphite hairline-r flex-col justify-between p-12">
        <img
          src="https://images.unsplash.com/photo-1622295023368-8d348ed7140e?auto=format&fit=crop&w=1400&q=85"
          alt="VALENCE precision desk hardware"
          className="absolute inset-0 w-full h-full object-cover grayscale brightness-[0.38]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-obsidian/40" />

        <div className="relative z-10 font-mono text-[10px] tracking-telemetry uppercase text-signal">
          VALENCE® // Secure Identity Gateway
        </div>

        <div className="relative z-10 max-w-md">
          <h2 className="font-display text-4xl xl:text-5xl font-medium text-titanium leading-[1.04]">
            Track builds, manage serialized warranties, and access lab drops.
          </h2>
          <p className="text-sm text-steel mt-4 leading-relaxed">
            Every VALENCE order links directly to a permanent digital ledger containing your
            assembly timestamp, burn-in certification, and replacement parts catalog.
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-telemetry uppercase text-steel pt-6 hairline-t">
          <span>JWT · BCRYPT SECURED</span>
          <span>ZURICH / TOKYO</span>
        </div>
      </div>

      {/* Right Auth Form Column */}
      <div className="lg:col-span-6 flex items-center justify-center p-6 md:p-12 bg-grid-hairline bg-grid-lg">
        <div className="w-full max-w-md bg-graphite hairline-border p-7 md:p-9 shadow-hud">
          {/* Mode Tabs */}
          <div className="grid grid-cols-2 hairline-border bg-obsidian mb-7">
            {[
              { id: 'login', label: 'Sign In' },
              { id: 'register', label: 'Register' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setMode(tab.id);
                  setError('');
                }}
                className={`py-3 font-mono text-[10px] tracking-telemetry uppercase transition-colors ${
                  mode === tab.id
                    ? 'bg-signal text-obsidian font-semibold'
                    : 'text-steel hover:text-titanium'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <h1 className="font-display text-3xl font-medium text-titanium">
            {mode === 'login' ? 'Member Access' : 'Create Profile'}
          </h1>
          <p className="text-xs text-steel mt-1.5">
            {mode === 'login'
              ? 'Authenticate to view orders, saved hardware, or command console.'
              : 'Join Series 04 owners for wishlist sync, field reports, and tracking.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ada Lovelace"
                  className="w-full bg-obsidian hairline-border px-3.5 py-3 text-sm text-titanium placeholder:text-steel outline-none focus:border-signal"
                />
              </div>
            )}

            <div>
              <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                autoComplete="email"
                className="w-full bg-obsidian hairline-border px-3.5 py-3 text-sm text-titanium placeholder:text-steel outline-none focus:border-signal font-mono text-xs"
              />
            </div>

            <div>
              <label className="block font-mono text-[9px] tracking-telemetry uppercase text-steel mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                className="w-full bg-obsidian hairline-border px-3.5 py-3 text-sm text-titanium placeholder:text-steel outline-none focus:border-signal font-mono text-xs"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/40 font-mono text-[11px] text-red-400">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full py-3.5 bg-titanium hover:bg-signal text-obsidian font-mono text-[11px] font-semibold tracking-telemetry uppercase flex items-center justify-center gap-2 transition-colors disabled:opacity-40"
            >
              {busy
                ? 'Authenticating…'
                : mode === 'login'
                  ? 'Sign In'
                  : 'Create Account'}
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </form>

          {/* Discreet Demo Quick-Login Box */}
          <div className="mt-7 pt-6 hairline-t">
            <div className="flex items-center gap-2 font-mono text-[9px] tracking-telemetry uppercase text-steel mb-3">
              <KeyRound className="w-3 h-3 text-signal" />
              Demo Quick-Login
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => fillDemo('customer')}
                className="px-3 py-2.5 bg-obsidian hairline-border hover:border-signal transition-colors text-left"
              >
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-titanium uppercase">
                  <User className="w-3 h-3 text-signal" />
                  Fill Customer Demo
                </div>
                <div className="font-mono text-[9px] text-steel mt-0.5 truncate">
                  alex@valence.tech
                </div>
              </button>
              <button
                type="button"
                onClick={() => fillDemo('admin')}
                className="px-3 py-2.5 bg-obsidian hairline-border hover:border-signal transition-colors text-left"
              >
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-titanium uppercase">
                  <Shield className="w-3 h-3 text-signal" />
                  Fill Admin Demo
                </div>
                <div className="font-mono text-[9px] text-steel mt-0.5 truncate">
                  admin@valence.tech
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
