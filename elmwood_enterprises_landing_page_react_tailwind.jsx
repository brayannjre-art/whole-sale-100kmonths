import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Star, Home, DollarSign, Clock } from "lucide-react";

export default function ElmwoodLanding() {
  const [form, setForm] = useState({ name: "", phone: "", address: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      // simulate submission; replace with real API call
      await new Promise((r) => setTimeout(r, 900));
      setSubmitted(true);
      setForm({ name: "", phone: "", address: "", message: "" });
    } catch (err) {
      console.error(err);
      alert("Something went wrong — please call us at (555) 555-5555");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800" style={{ fontFamily: 'Inter, ui-sans-serif' }}>
      {/* Header */}
      <header className="sticky top-0 bg-white/90 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-6">
          <div className="flex items-center gap-3">
            {/* Logo: EE inside a house shape */}
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#1e3a8a] shadow-md">
              <svg width="40" height="40" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <defs>
                  <linearGradient id="logoGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#293260" />
                    <stop offset="100%" stopColor="#5b32a1" />
                  </linearGradient>
                </defs>

                {/* house silhouette */}
                <path d="M6 22L24 8L42 22V38C42 39.1 41.1 40 40 40H8C6.9 40 6 39.1 6 38V22Z" fill="url(#logoGrad)" stroke="white" strokeWidth="1.8" strokeLinejoin="round" />

                {/* geometric EE monogram */}
                <path d="M16 28h8v2h-6v4h8v2H14v-8h2z" fill="white" />
                <path d="M30 28h-8v2h6v4h-8v2h10v-8h-0.001z" fill="white" />
              </svg>
            </div>

            <div>
              <div className="font-semibold text-lg text-[#1e3a8a]">Elmwood Enterprises</div>
              {/* subtitle intentionally left blank for a clean header */}
            </div>
          </div>

          <a href="tel:5555555555" className="hidden md:flex items-center gap-2 text-sm text-slate-700 border border-slate-200 rounded-md px-4 py-2 hover:bg-slate-100 transition">
            <Phone size={16} /> Call (555) 555-5555
          </a>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-6 md:px-8 py-12">
        {/* Hero */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#1e3a8a] leading-tight">
              Sell Your Home Quickly — Get a Fair Cash Offer Today
            </h1>

            <p className="mt-4 text-lg text-slate-600 max-w-lg">
              Elmwood Enterprises makes selling your property easy, transparent, and fast. No agents, no repairs,
              and no hidden fees — just a smooth, straightforward closing process tailored to your timeline.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="px-6 py-3 rounded-xl text-white font-medium shadow-md bg-gradient-to-r from-[#1e3a8a] to-[#7c3aed] hover:opacity-95 transition">Get My Cash Offer</a>
              <a href="tel:5555555555" className="px-6 py-3 border border-slate-300 rounded-xl flex items-center gap-2 hover:bg-slate-100 transition"><Phone size={16} /> Call Us</a>
            </div>

            <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#1e3a8a]" /> Licensed & Experienced Team</div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#7c3aed]" /> No Commissions or Hidden Fees</div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-slate-300" /> We Buy As-Is</div>
            </div>
          </motion.div>

          {/* Lead form card */}
          <motion.aside initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }} className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6">
            {!submitted ? (
              <form id="contact" onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-semibold text-[#1e3a8a]">Get a Free Cash Offer</h3>
                <p className="text-sm text-slate-500">No obligations — get an offer within 24–48 hours.</p>

                <input required name="name" value={form.name} onChange={handleChange} placeholder="Full name" className="w-full border border-slate-200 rounded-md p-3 text-sm" />
                <input required name="phone" value={form.phone} onChange={handleChange} placeholder="Phone number" className="w-full border border-slate-200 rounded-md p-3 text-sm" />
                <input required name="address" value={form.address} onChange={handleChange} placeholder="Property address" className="w-full border border-slate-200 rounded-md p-3 text-sm" />
                <textarea name="message" value={form.message} onChange={handleChange} rows={3} placeholder="Tell us about your property (optional)" className="w-full border border-slate-200 rounded-md p-3 text-sm" />

                <button disabled={loading} type="submit" className="w-full py-3 rounded-xl text-white font-semibold shadow bg-gradient-to-r from-[#1e3a8a] to-[#7c3aed] hover:opacity-95 transition">{loading ? 'Submitting...' : 'Get My Offer'}</button>
                <div className="text-xs text-slate-400">By submitting you agree to be contacted about your property. We respect your privacy.</div>
              </form>
            ) : (
              <div className="text-center py-8">
                <div className="text-2xl font-semibold text-[#1e3a8a]">Thanks — we received your request</div>
                <div className="mt-2 text-sm text-slate-600">Our acquisitions team will review your property and reach out within 24–48 business hours.</div>
                <a href="tel:5555555555" className="mt-6 inline-block">Or call us now: (555) 555-5555</a>
              </div>
            )}
          </motion.aside>
        </section>

        {/* About */}
        <section className="py-20 bg-white rounded-3xl mt-10 shadow-lg border border-slate-100">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-3xl font-extrabold text-[#1e3a8a]">About Elmwood Enterprises</h2>
            <p className="mt-4 text-slate-600 text-lg leading-relaxed">
              Elmwood Enterprises is a fully integrated real estate acquisitions company focused on providing distressed homeowners with fast, fair, and reliable selling solutions. We combine market expertise, financial strength, and a client-first approach to ensure every homeowner experiences a smooth and transparent process.
            </p>

            <div className="mt-10 grid md:grid-cols-3 gap-8">
              <div className="bg-slate-50 p-6 rounded-2xl shadow border border-slate-200">
                <h3 className="font-semibold text-[#1e3a8a] text-lg">Fully Integrated Process</h3>
                <p className="text-slate-600 text-sm mt-2">We handle evaluations, offers, and closing in-house—no third-party delays.</p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl shadow border border-slate-200">
                <h3 className="font-semibold text-[#1e3a8a] text-lg">Trusted By Sellers</h3>
                <p className="text-slate-600 text-sm mt-2">Homeowners choose us for honesty, consistent communication, and reliability.</p>
              </div>

              <div className="bg-slate-50 p-6 rounded-2xl shadow border border-slate-200">
                <h3 className="font-semibold text-[#1e3a8a] text-lg">Fast Closings</h3>
                <p className="text-slate-600 text-sm mt-2">Our team is capable of closing in as little as 30 days—sometimes sooner.</p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-16 bg-slate-100/80 rounded-3xl text-center shadow-inner">
          <h2 className="text-2xl font-bold text-[#1e3a8a]">How It Works</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Home, title: 'Tell Us About Your Property', text: 'Submit a short form or call us directly.' },
              { icon: DollarSign, title: 'Receive a Fair Cash Offer', text: 'No obligations, no fees — just a fair offer.' },
              { icon: Clock, title: 'Close in as Little as 30 Days', text: 'We handle everything for a smooth closing.' }
            ].map((step, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-md border border-slate-100 hover:shadow-lg transition">
                <step.icon size={36} className="text-[#7c3aed] mx-auto" />
                <h3 className="mt-4 font-semibold text-lg">{step.title}</h3>
                <p className="mt-2 text-slate-600 text-sm">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Why choose */}
        <section className="py-16">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 bg-white/90 backdrop-blur-md rounded-2xl shadow p-8 border border-slate-100">
              <h3 className="text-xl font-semibold text-[#1e3a8a]">Why Homeowners Choose Elmwood</h3>
              <ul className="mt-4 space-y-2 text-slate-600">
                <li>• We buy homes in any condition</li>
                <li>• Transparent pricing, no hidden costs</li>
                <li>• Local experts who understand your market</li>
                <li>• We work on your schedule — not ours</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-[#7c3aed]/10 to-[#1e3a8a]/10 p-8 rounded-2xl border border-slate-100">
              <h4 className="font-semibold text-[#1e3a8a] flex items-center gap-2"><Star className="text-[#7c3aed]" /> What Our Clients Say</h4>
              <blockquote className="mt-4 italic text-slate-700">“Elmwood Enterprises made selling my home stress-free and fast. They closed in just three weeks!”</blockquote>
              <div className="mt-3 text-sm text-slate-500">— Sarah T., Cleveland</div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-10 border-t border-slate-200 mt-16 bg-white/90 backdrop-blur-md">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 text-sm text-slate-600">
            <div>
              <div className="text-lg font-semibold text-[#1e3a8a]">Elmwood Enterprises</div>
              <div>We buy houses for cash — fast, fair, and stress-free.</div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <Phone size={14} /> (555) 555-5555
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Mail size={14} /> hello@elmwoodenterprises.com
              </div>
              <div className="flex items-center gap-2 mt-2">
                <MapPin size={14} /> Serving Northeast Ohio
              </div>
            </div>
            <div>
              <div>© {new Date().getFullYear()} Elmwood Enterprises</div>
              <div className="mt-1">Privacy Policy • Terms</div>
            </div>
          </div>
        </footer>

      </main>
    </div>
  );
}
