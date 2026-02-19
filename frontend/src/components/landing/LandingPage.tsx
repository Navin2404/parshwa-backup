'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Layers,
  Sparkles,
  Truck,
  Shield,
  Clock,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Star,
} from 'lucide-react';

export function LandingPage() {
  const products = [
    {
      name: 'Premium Plywood',
      brands: 'Greenply, Century, Kitply',
      image: '\u{1FAB5}',
      description: 'High-quality plywood for all applications',
    },
    {
      name: 'Toughened Glass',
      brands: 'Saint-Gobain, AIS, Modi',
      image: '\u{1FA9F}',
      description: 'Durable glass solutions for modern interiors',
    },
    {
      name: 'Veneers',
      brands: 'Teak, Walnut, Oak varieties',
      image: '\u{1F3A8}',
      description: 'Premium natural wood veneers',
    },
    {
      name: 'Laminates',
      brands: 'Merino, Sunmica, Greenlam',
      image: '\u2728',
      description: 'Designer laminates in multiple finishes',
    },
  ];

  const features = [
    {
      icon: Shield,
      title: 'Authorized Dealer',
      description: 'Official distributor for leading brands',
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      icon: Truck,
      title: 'Fast Delivery',
      description: 'Same-day delivery in Mumbai, 1-2 days Pan-India',
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      icon: Clock,
      title: '15+ Years Experience',
      description: 'Trusted partner for interior designers',
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
    {
      icon: Star,
      title: 'Quality Assured',
      description: '100% genuine products with warranty',
      color: 'text-orange-600',
      bg: 'bg-orange-50',
    },
  ];

  const stats = [
    { value: '500+', label: 'Projects Completed' },
    { value: '100+', label: 'Designer Partners' },
    { value: '15+', label: 'Years in Business' },
    { value: '24/7', label: 'Customer Support' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <motion.div
          className="absolute top-40 right-10 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <motion.div
          className="absolute -bottom-20 left-1/2 w-96 h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"
          animate={{
            x: [0, -50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <motion.header
          className="px-4 md:px-6 py-4 md:py-6 bg-white/80 backdrop-blur-sm border-b border-gray-200"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-amber-600 to-orange-600 rounded-lg flex items-center justify-center">
                <Layers className="h-5 w-5 md:h-7 md:w-7 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg md:text-2xl text-gray-900">
                  Parshwa Ply & Glass
                </h1>
                <p className="text-xs md:text-sm text-gray-600 hidden sm:block">
                  Premium Building Materials Since 2011
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 md:gap-4">
              <a
                href="#contact"
                className="text-gray-700 hover:text-gray-900 hidden lg:block"
              >
                Contact
              </a>
              <a
                href="#products"
                className="text-gray-700 hover:text-gray-900 hidden lg:block"
              >
                Products
              </a>
              <Link href="/login">
                <Button className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-sm md:text-base">
                  <span className="hidden sm:inline">Team Sign In</span>
                  <span className="sm:hidden">Sign In</span>
                  <ArrowRight className="ml-1 md:ml-2 h-3 w-3 md:h-4 md:w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.header>

        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-amber-100 text-amber-800 rounded-full text-xs md:text-sm font-medium mb-4 md:mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Sparkles className="h-3 w-3 md:h-4 md:w-4" />
                Mumbai&apos;s Trusted Ply & Glass Partner
              </motion.div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
                Quality Materials for
                <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  {' '}
                  Beautiful Interiors
                </span>
              </h2>

              <p className="text-base md:text-xl text-gray-600 mb-6 md:mb-8 leading-relaxed">
                Your one-stop destination for premium plywood, glass, veneers,
                and laminates. We partner with leading interior designers across
                Mumbai and Maharashtra to deliver excellence.
              </p>

              <div className="flex flex-wrap gap-3 md:gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700"
                  onClick={() => {
                    window.location.href = '#contact';
                  }}
                >
                  Get Quote
                  <ArrowRight className="ml-2 h-4 w-4 md:h-5 md:w-5" />
                </Button>
                <Button size="lg" variant="outline">
                  <Phone className="mr-2 h-4 w-4 md:h-5 md:w-5" />
                  Call Us
                </Button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-8 md:mt-12">
                {stats.map((stat, idx) => (
                  <motion.div
                    key={idx}
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 }}
                  >
                    <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-xs md:text-sm text-gray-600 mt-1">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="relative hidden lg:block"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="relative h-[500px] flex items-center justify-center">
                {/* Product Showcase Cards */}
                <motion.div
                  className="absolute top-0 right-0 w-48 bg-white rounded-2xl shadow-2xl p-6 border border-gray-100"
                  animate={{ y: [0, -15, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <div className="text-6xl mb-3">{'\u{1FAB5}'}</div>
                  <h3 className="font-bold text-gray-900 mb-1">Plywood</h3>
                  <p className="text-xs text-gray-600">Greenply, Century</p>
                  <div className="flex items-center gap-1 mt-2">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  </div>
                </motion.div>

                <motion.div
                  className="absolute top-32 left-0 w-48 bg-white rounded-2xl shadow-2xl p-6 border border-gray-100"
                  animate={{ y: [0, 15, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1,
                  }}
                >
                  <div className="text-6xl mb-3">{'\u{1FA9F}'}</div>
                  <h3 className="font-bold text-gray-900 mb-1">Glass</h3>
                  <p className="text-xs text-gray-600">Saint-Gobain, AIS</p>
                  <div className="flex items-center gap-1 mt-2">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  </div>
                </motion.div>

                <motion.div
                  className="absolute bottom-20 right-12 w-48 bg-white rounded-2xl shadow-2xl p-6 border border-gray-100"
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.5,
                  }}
                >
                  <div className="text-6xl mb-3">{'\u2728'}</div>
                  <h3 className="font-bold text-gray-900 mb-1">Laminates</h3>
                  <p className="text-xs text-gray-600">Merino, Greenlam</p>
                  <div className="flex items-center gap-1 mt-2">
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                    <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Products Grid */}
        <div
          id="products"
          className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 bg-white/50 backdrop-blur-sm"
        >
          <motion.div
            className="text-center mb-8 md:mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
              Our Product Range
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              Premium materials from India&apos;s leading brands
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-shadow text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="text-6xl mb-4">{product.image}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-amber-600 font-medium mb-2">
                  {product.brands}
                </p>
                <p className="text-gray-600 text-sm">{product.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20">
          <motion.div
            className="text-center mb-8 md:mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
              Why Choose Parshwa?
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              Your trusted partner for quality materials
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <div
                  className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-4`}
                >
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <motion.div
          id="contact"
          className="max-w-5xl mx-auto px-4 md:px-6 py-12 md:py-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-3xl p-6 md:p-12 text-white shadow-2xl">
            <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center">
              <div>
                <h2 className="text-2xl md:text-4xl font-bold mb-3 md:mb-4">
                  Let&apos;s Build Something Beautiful
                </h2>
                <p className="text-base md:text-xl mb-4 md:mb-6 text-amber-100">
                  Get in touch with us for quotes, orders, or partnership
                  opportunities
                </p>
                <div className="space-y-2 md:space-y-3">
                  <div className="flex items-center gap-2 md:gap-3">
                    <Phone className="h-4 w-4 md:h-5 md:w-5" />
                    <span className="text-sm md:text-base">
                      +91 98765 43210
                    </span>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3">
                    <Mail className="h-4 w-4 md:h-5 md:w-5" />
                    <span className="text-sm md:text-base">
                      sales@parshwaply.com
                    </span>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3">
                    <MapPin className="h-4 w-4 md:h-5 md:w-5" />
                    <span className="text-sm md:text-base">
                      Mumbai & Maharashtra
                    </span>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6">
                <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4">
                  Quick Enquiry
                </h3>
                <div className="space-y-2 md:space-y-3">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/70 text-white"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/70 text-white"
                  />
                  <textarea
                    placeholder="Your Requirements"
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 placeholder-white/70 text-white"
                  />
                  <Button className="w-full bg-white text-amber-600 hover:bg-gray-100">
                    Submit Enquiry
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="border-t border-gray-200 bg-white/80 backdrop-blur-sm py-8">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8 mb-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-amber-600 to-orange-600 rounded-lg flex items-center justify-center">
                    <Layers className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-bold text-lg">Parshwa Ply & Glass</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Your trusted partner for premium building materials since 2011
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Products</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>Plywood</li>
                  <li>Toughened Glass</li>
                  <li>Veneers</li>
                  <li>Laminates</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Contact</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>Mumbai, Maharashtra</li>
                  <li>+91 98765 43210</li>
                  <li>sales@parshwaply.com</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-200 pt-6 text-center text-gray-500 text-sm">
              <p>&copy; 2026 Parshwa Ply & Glass. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
