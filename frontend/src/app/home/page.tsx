import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Parshwa Ply & Glass – Premium Building Materials Since 2011',
};

const PRODUCTS = [
  { name: 'Premium Plywood', brands: 'Greenply · Century · Kitply', desc: 'BWR/BWP, Marine, Commercial grades' },
  { name: 'Toughened Glass', brands: 'Saint-Gobain · AIS · Modi', desc: 'Clear, frosted, tempered & lacquered' },
  { name: 'Natural Veneers', brands: 'Greenply · VIR · Duro', desc: 'Teak, Walnut, Oak & exotic species' },
  { name: 'Designer Laminates', brands: 'Merino · Greenlam · Virgo', desc: 'Solid, woodgrain & metallic finishes' },
];

const STATS = [
  { value: '500+', label: 'Projects completed' },
  { value: '120+', label: 'Designer partners' },
  { value: '15+', label: 'Years in business' },
  { value: '2 cities', label: 'Mumbai & Thane' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* ── Header ── */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <span className="text-sm font-black text-white">P</span>
            </div>
            <div>
              <p className="text-gray-900 font-bold text-sm leading-none">Parshwa</p>
              <p className="text-gray-500 text-xs">Ply & Glass</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
            <Link href="#products" className="hover:text-gray-900 transition-colors">Products</Link>
            <Link href="#about" className="hover:text-gray-900 transition-colors">About</Link>
            <Link href="#contact" className="hover:text-gray-900 transition-colors">Contact</Link>
          </nav>

          <Link
            href="/login"
            className="text-xs font-medium text-blue-600 hover:text-blue-700 border border-blue-200 hover:border-blue-600 rounded-lg px-3 py-1.5 transition-colors"
          >
            Team Sign In
          </Link>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-slate-900 to-blue-950 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-32">
          <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-4">
            Premium Building Materials Since 2011
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
            Quality Materials for<br />
            <span className="text-blue-400">Beautiful Interiors</span>
          </h1>
          <p className="text-slate-300 text-lg md:text-xl max-w-xl mb-8">
            Authorized dealer of top brands in plywood, glass, veneers & laminates.
            Trusted by 120+ interior designers across Mumbai & Thane.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="#contact" className="btn-primary px-6 py-3 text-base rounded-xl">
              Get a Quote
            </Link>
            <a href="tel:+919876543210" className="btn-secondary px-6 py-3 text-base rounded-xl border-white/20 text-white hover:bg-white/10 bg-transparent">
              Call Us
            </a>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="bg-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-extrabold mb-0.5">{s.value}</p>
                <p className="text-blue-100 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Products ── */}
      <section id="products" className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Our Product Range</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Everything you need for quality interiors — sourced from top Indian and international brands.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map((p) => (
              <div key={p.name} className="card p-6 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                  <span className="text-blue-600 font-bold text-lg">{p.name[0]}</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{p.name}</h3>
                <p className="text-xs text-blue-600 font-medium mb-2">{p.brands}</p>
                <p className="text-sm text-gray-500">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Parshwa ── */}
      <section id="about" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Parshwa?
              </h2>
              <div className="space-y-4">
                {[
                  { title: 'Authorized Dealer', desc: 'Genuine products with manufacturer warranty from top brands.' },
                  { title: 'Fast Delivery', desc: 'Same-day delivery within Mumbai. Pan-India shipping available.' },
                  { title: '15+ Years Experience', desc: 'Trusted by contractors, designers, and builders since 2011.' },
                  { title: 'Quality Assured', desc: 'Every product is ISI certified or meets international standards.' },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 space-y-4">
              <p className="text-4xl font-extrabold text-blue-600">500+</p>
              <p className="text-gray-600">Projects delivered with ✅ client satisfaction</p>
              <hr className="border-blue-100" />
              <p className="text-gray-500 text-sm leading-relaxed">
                From individual homeowners to large-scale commercial projects — we supply the right material at the right price.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section id="contact" className="py-16 md:py-24 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-slate-400 mb-8">
            Need a quote or want to visit our showroom? Reach us anytime.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="tel:+919876543210" className="btn-primary px-6 py-3 rounded-xl text-base">
              📞 Call: +91 98765 43210
            </a>
            <a href="mailto:sales@parshwaply.com" className="btn-secondary bg-transparent border-white/20 text-white hover:bg-white/10 px-6 py-3 rounded-xl text-base">
              ✉️ sales@parshwaply.com
            </a>
          </div>
          <p className="text-slate-500 text-sm mt-6">
            📍 Shop No. 12, XYZ Market, Andheri West, Mumbai 400053
          </p>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-slate-950 text-slate-500 text-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Parshwa Ply & Glass. All rights reserved.</p>
          <p>Mumbai, India</p>
        </div>
      </footer>
    </div>
  );
}
