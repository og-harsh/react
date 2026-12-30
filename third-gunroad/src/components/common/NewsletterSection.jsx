import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const { showToast } = useStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address (for example, hello@velora.studio).');
      return;
    }
    setError('');
    setSuccess(true);
    setEmail('');
    showToast('Welcome to the VELORA® Journal & Dispatch.', 'accent');
  };

  return (
    <section className="w-full bg-pistachio border-y border-espresso/15 py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
        <div className="lg:col-span-7 space-y-5" data-reveal="up">
          <p className="editorial-label text-espresso/65">The Weekly Edit · Notes From The Studio</p>
          <h2 className="text-display-md text-espresso">
            A LITTLE <span className="font-italic-editorial font-normal">Velora</span>
            <br />
            IN YOUR INBOX.
          </h2>
          <p className="text-base text-espresso/75 max-w-xl leading-relaxed">
            New collections, creative inspiration and things worth knowing — never crowded, never loud.
          </p>
        </div>

        <div className="lg:col-span-5" data-reveal="up" data-reveal-delay="0.1">
          {success ? (
            <div className="bg-cream p-6 border border-espresso/20 space-y-2">
              <div className="flex items-center gap-2 text-tomato editorial-label">
                <Check className="w-4 h-4" /> Subscribed (Demo Confirmation)
              </div>
              <p className="font-display text-2xl text-espresso">Thank you for joining our story.</p>
              <p className="text-xs text-espresso/65">
                Frontend preview confirmation — no external marketing email was sent.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Your email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter your email address"
                  className="flex-1 bg-cream border border-espresso/25 px-5 py-4 text-sm text-espresso placeholder:text-espresso/45 focus:border-espresso focus:outline-none"
                />
                <button type="submit" className="btn-espresso shrink-0">
                  Subscribe <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              {error ? (
                <p className="text-xs text-tomato-dark font-medium">{error}</p>
              ) : (
                <p className="text-[11px] text-espresso/60 tracking-wide">
                  Enjoy demo code <span className="font-semibold text-espresso">VELORA10</span> in your bag for 10% off.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
