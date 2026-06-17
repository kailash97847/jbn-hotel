import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter, Youtube, ArrowRight } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { name: 'Rooms & Suites', href: '#stays' },
    { name: 'Wellness Spa', href: '#wellness' },
    { name: 'Dining', href: '#dining' },
    { name: 'Experiences', href: '#experiences' },
    { name: 'Gallery', href: '#gallery' },
  ];

  const experiences = [
    { name: 'Trekking Expeditions', href: '#' },
    { name: 'Meditation Retreats', href: '#' },
    { name: 'Cultural Tours', href: '#' },
    { name: 'Wildlife Safari', href: '#' },
    { name: 'Private Events', href: '#' },
  ];

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative bg-black border-t border-white/5">
      {/* Newsletter Section */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl text-white font-light tracking-wider">Stay Inspired</h3>
              <p className="text-white/50 mt-2">Receive exclusive offers and Himalayan stories</p>
            </div>
            <div className="flex w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 lg:w-80 bg-white/5 border border-white/10 rounded-l-xl py-3 px-4 text-white placeholder:text-white/30 focus:outline-none focus:border-amber-500 transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-to-r from-amber-500 to-amber-600 text-black px-6 rounded-r-xl font-medium tracking-wider flex items-center gap-2"
              >
                SUBSCRIBE
                <ArrowRight size={16} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                <span className="text-black font-bold text-sm">JBN</span>
              </div>
              <div>
                <div className="text-white font-light tracking-[0.2em] text-sm">JAI BHOLE NATH</div>
                <div className="text-amber-400/50 text-xs tracking-widest">HIMALAYAN LUXURY</div>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              A sacred luxury retreat where the majesty of the Himalayas meets world-class hospitality. Experience serenity redefined.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-amber-400 hover:border-amber-500/30 transition-all"
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-light tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                    className="text-white/40 hover:text-amber-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Experiences */}
          <div>
            <h4 className="text-white font-light tracking-wider mb-6">Experiences</h4>
            <ul className="space-y-3">
              {experiences.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/40 hover:text-amber-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-light tracking-wider mb-6">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="text-white/40">
                <span className="block text-white/30 text-xs mb-1">Address</span>
                Kullu Valley, Himachal Pradesh
              </li>
              <li className="text-white/40">
                <span className="block text-white/30 text-xs mb-1">Reservations</span>
                +91 123 456 7890
              </li>
              <li className="text-white/40">
                <span className="block text-white/30 text-xs mb-1">Email</span>
                reservations@jbn-retreats.com
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-white/30 text-sm">
              © 2024 JBN — Jai Bhole Nath. All rights reserved.
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-white/30 hover:text-white/60 transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/30 hover:text-white/60 transition-colors">Terms of Service</a>
              <a href="#" className="text-white/30 hover:text-white/60 transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}