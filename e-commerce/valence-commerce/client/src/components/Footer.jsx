import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { currency, toggleCurrency } = useCurrency();
  const toast = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@')) {
      toast.error('Please enter a valid dispatch email.');
      return;
    }
    setSubscribed(true);
    setEmail('');
    toast.success('Subscribed to VALENCE hardware dispatch.', { code: 'DISPATCH' });
  };

  return (
    <footer className="relative bg-obsidian hairline-t overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 pt-16 md:pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 hairline-b">
          {/* Newsletter Dispatch */}
          <div className="md:col-span-5">
            <div className="font-mono text-[10px] tracking-telemetry uppercase text-signal mb-3">
              Engineering Dispatch
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-medium text-titanium max-w-sm leading-tight">
              Low-frequency updates on Series drops & firmware notes.
            </h2>

            {subscribed ? (
              <div className="mt-6 p-4 bg-graphite hairline-border flex items-center gap-3 max-w-md">
                <span className="w-6 h-6 bg-signal text-obsidian flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                </span>
                <div>
                  <div className="font-mono text-[10px] tracking-telemetry uppercase text-titanium">
                    Subscription Confirmed
                  </div>
                  <div className="text-xs text-steel mt-0.5">
                    You are queued for Series 04 release dispatches.
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-6 flex max-w-md">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="engineer@domain.com"
                  aria-label="Email address"
                  className="flex-1 bg-graphite hairline-border px-4 py-3 text-sm text-titanium placeholder:text-steel outline-none focus:border-signal transition-colors font-mono text-xs"
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-titanium hover:bg-signal text-obsidian font-mono text-[10px] font-semibold tracking-telemetry uppercase transition-colors flex items-center gap-1.5 shrink-0"
                >
                  Subscribe <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Nav Columns */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-[10px] tracking-telemetry uppercase text-steel mb-4">
              Hardware
            </h3>
            <ul className="space-y-2.5 text-sm">
              {['All Hardware', 'Audio', 'Computing', 'Spatial', 'Power'].map((label) => (
                <li key={label}>
                  <Link
                    to={label === 'All Hardware' ? '/shop' : `/shop?category=${label}`}
                    className="text-titanium/80 hover:text-signal transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-[10px] tracking-telemetry uppercase text-steel mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/compare" className="text-titanium/80 hover:text-signal transition-colors">
                  Compare Matrix
                </Link>
              </li>
              <li>
                <Link to="/journal" className="text-titanium/80 hover:text-signal transition-colors">
                  Journal & Logs
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-titanium/80 hover:text-signal transition-colors">
                  Lab Manifesto
                </Link>
              </li>
              <li>
                <Link to="/account" className="text-titanium/80 hover:text-signal transition-colors">
                  Order Telemetry
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-titanium/80 hover:text-signal transition-colors">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <h3 className="font-mono text-[10px] tracking-telemetry uppercase text-steel mb-4">
                System Telemetry
              </h3>
              <div className="p-4 bg-graphite hairline-border space-y-3">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  <span className="font-mono text-[10px] tracking-telemetry uppercase text-titanium">
                    ALL SYSTEMS OPERATIONAL
                  </span>
                </div>
                <div className="font-mono text-[10px] text-steel flex justify-between pt-2 hairline-t">
                  <span>ZURICH / TOKYO</span>
                  <span>ISO 9001</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleCurrency}
              className="self-start px-3.5 py-2 hairline-border hover:border-signal transition-colors font-mono text-[10px] tracking-telemetry uppercase text-titanium"
            >
              Region Currency: <span className="text-signal ml-1">{currency}</span>
            </button>
          </div>
        </div>

        {/* Legal & Meta Strip */}
        <div className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[10px] tracking-telemetry uppercase text-steel">
          <span>© 2026 VALENCE INDUSTRIAL LABS AG</span>
          <span>PRECISION HARDWARE · TORX-T6 REPAIRABLE</span>
          <span>TERMS · PRIVACY · WARRANTY</span>
        </div>

        {/* Monumental Display Watermark */}
        <div
          aria-hidden="true"
          className="pt-4 overflow-hidden select-none leading-none -mb-3 md:-mb-6"
        >
          <div className="font-display font-bold tracking-[-0.045em] text-[18vw] lg:text-[15.2vw] text-titanium/[0.045] whitespace-nowrap">
            VALENCE<span className="text-signal/20">®</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
