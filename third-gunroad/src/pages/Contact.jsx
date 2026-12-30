import React, { useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Mail, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const FAQS = [
  {
    q: 'Is this checkout and contact form connected to a live backend?',
    a: 'No — VELORA® is a frontend demonstration template by KALPA LABS. Cart, wishlist, promo codes, newsletter signup, and contact form validation all operate locally in your browser without charging cards or sending real emails.',
  },
  {
    q: 'How does currency switching work for India and international customers?',
    a: 'Use the currency selector in the navigation bar or Account drawer to switch live between USD ($), EUR (€), and INR (₹). Exchange rates can be connected to a live API or updated inside src/utils/format.js.',
  },
  {
    q: 'Can developers easily replace products, photography, and colours?',
    a: 'Yes. All brand palette tokens live in tailwind.config.js and src/styles/index.css, while products, collections, and journal stories are cleanly structured in src/data/.',
  },
  {
    q: 'What promo codes work in the demo shopping bag?',
    a: 'Try VELORA10 for 10% off any order, SUMMER20 for 20% off orders over $150, or SHIPFREE for complimentary express shipping.',
  },
];

export default function Contact() {
  useDocumentTitle('Contact Us');
  const { showToast } = useStore();

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a short subject line.';
    if (form.message.trim().length < 12) {
      next.message = 'Message must be at least 12 characters.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    showToast('Demo message received — thank you for writing.');
  };

  return (
    <div className="page-enter max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-espresso/15 items-end">
        <div className="lg:col-span-8 space-y-4">
          <p className="editorial-label text-tomato">Client Care &amp; Studio Enquiries</p>
          <h1 className="text-display-lg text-espresso">
            WE&apos;D LOVE TO <span className="font-italic-editorial font-normal">hear</span>
            <br />
            FROM YOU.
          </h1>
        </div>
        <p className="lg:col-span-4 text-sm text-espresso/75 leading-relaxed">
          Questions about sizing, styling, wholesale partnerships, or customizing this KALPA LABS template? Drop a note below.
        </p>
      </div>

      {/* Form + Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 py-14">
        {/* Form */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="p-10 sm:p-12 bg-pistachio/55 border border-espresso/20 space-y-4">
              <div className="inline-flex items-center gap-2 editorial-label text-espresso">
                <Check className="w-4 h-4" /> Message Recorded (Demo Mode)
              </div>
              <h2 className="font-display text-3xl text-espresso">
                Thank you for reaching out.
              </h2>
              <p className="text-sm text-espresso/80 leading-relaxed max-w-lg">
                This form demonstrates full client-side validation and confirmation UI. No real email was transmitted — connect Formspree, Resend, or your preferred backend to go live.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="btn-espresso mt-2"
              >
                Send Another Demo Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="editorial-label text-espresso/60">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Aria Sharma"
                    className="w-full bg-cream-light border border-espresso/25 px-4 py-3.5 text-sm focus:border-espresso focus:outline-none"
                  />
                  {errors.name && <p className="text-xs text-tomato">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-email" className="editorial-label text-espresso/60">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="aria@domain.com"
                    className="w-full bg-cream-light border border-espresso/25 px-4 py-3.5 text-sm focus:border-espresso focus:outline-none"
                  />
                  {errors.email && <p className="text-xs text-tomato">{errors.email}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-subject" className="editorial-label text-espresso/60">
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Sizing question, press, or template licensing"
                  className="w-full bg-cream-light border border-espresso/25 px-4 py-3.5 text-sm focus:border-espresso focus:outline-none"
                />
                {errors.subject && <p className="text-xs text-tomato">{errors.subject}</p>}
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="editorial-label text-espresso/60">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us how we can help..."
                  className="w-full bg-cream-light border border-espresso/25 px-4 py-3.5 text-sm focus:border-espresso focus:outline-none resize-y"
                />
                {errors.message && <p className="text-xs text-tomato">{errors.message}</p>}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <button type="submit" className="btn-primary !px-9 !py-4">
                  Send Message <ArrowUpRight className="w-4 h-4" />
                </button>
                <p className="text-xs text-espresso/55">
                  Demo contact form — does not send real emails.
                </p>
              </div>
            </form>
          )}
        </div>

        {/* Contact Details */}
        <aside className="lg:col-span-5 space-y-8">
          <div className="p-7 bg-cream-light border border-espresso/15 space-y-6">
            <div className="space-y-1.5">
              <p className="editorial-label text-espresso/50">Customer Support (Demo Placeholder)</p>
              <p className="font-display text-2xl flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-tomato" strokeWidth={1.6} />
                care@velora-demo.example
              </p>
              <p className="text-xs text-espresso/65">Mon–Fri, 10:00 AM – 6:30 PM IST / CET</p>
            </div>

            <div className="pt-5 border-t border-espresso/12 space-y-1.5">
              <p className="editorial-label text-espresso/50">Business &amp; Press (Demo Placeholder)</p>
              <p className="font-medium text-sm">partnerships@velora-demo.example</p>
              <p className="text-xs text-espresso/65">Editorial loans, collaborations, and wholesale.</p>
            </div>

            <div className="pt-5 border-t border-espresso/12 space-y-1.5">
              <p className="editorial-label text-espresso/50">Concept Studio</p>
              <p className="text-sm flex items-start gap-2">
                <MapPin className="w-4 h-4 text-espresso/55 shrink-0 mt-0.5" />
                <span>KALPA LABS — Placeholder Studio Address, Kala Ghoda, Mumbai 400001</span>
              </p>
            </div>

            <div className="pt-5 border-t border-espresso/12 flex items-center gap-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="link-editorial text-espresso hover:text-tomato"
              >
                Instagram <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="link-editorial text-espresso hover:text-tomato"
              >
                Pinterest <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* FAQ Section */}
      <section id="faq" className="pt-14 mt-8 border-t border-espresso/15 scroll-mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-2">
            <p className="editorial-label text-electric">Answers</p>
            <h2 className="text-display-sm text-espresso">
              Frequently <span className="font-italic-editorial font-normal">asked.</span>
            </h2>
          </div>
          <div className="lg:col-span-8 divide-y divide-espresso/15 border-y border-espresso/15">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-xl text-espresso">{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-tomato' : 'text-espresso/55'
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm text-espresso/75 leading-relaxed max-w-2xl">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
