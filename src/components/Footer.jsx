import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Social configuration using consistent SVGs to bypass library export errors
  const socials = [
    { 
      name: 'Twitter', 
      href: "#",
      Svg: () => (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="20" height="20" viewBox="0 0 24 24" 
          fill="none" stroke="currentColor" strokeWidth="1.5" 
          strokeLinecap="round" strokeLinejoin="round"
        >
          <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
        </svg>
      ) 
    },
    { 
      name: 'Linkedin', 
      href: "#",
      Svg: () => (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="20" height="20" viewBox="0 0 24 24" 
          fill="none" stroke="currentColor" strokeWidth="1.5" 
          strokeLinecap="round" strokeLinejoin="round"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
          <rect width="4" height="12" x="2" y="9"/>
          <circle cx="4" cy="4" r="2"/>
        </svg>
      ) 
    },
    { 
      name: 'Instagram', 
      href: "#",
      Svg: () => (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="20" height="20" viewBox="0 0 24 24" 
          fill="none" stroke="currentColor" strokeWidth="1.5" 
          strokeLinecap="round" strokeLinejoin="round"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
        </svg>
      ) 
    },
    { 
      name: 'Youtube', 
      href: "#",
      Svg: () => (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="20" height="20" viewBox="0 0 24 24" 
          fill="none" stroke="currentColor" strokeWidth="1.5" 
          strokeLinecap="round" strokeLinejoin="round"
        >
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 2-2 58.38 58.38 0 0 1 15 0 2 2 0 0 1 2 2 24.12 24.12 0 0 1 0 10 2 2 0 0 1-2 2 58.38 58.38 0 0 1-15 0 2 2 0 0 1-2-2z"/>
          <polyline points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
        </svg>
      ) 
    },
  ];

  return (
    <footer className="bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 overflow-hidden relative transition-colors duration-300">
      {/* Subtle Background Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,#f1f5f9_0%,transparent_60%)] dark:bg-[radial-gradient(circle_at_bottom_right,#1e2937_0%,transparent_60%)] opacity-70 dark:opacity-40" />
      
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 gap-x-8">
          
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/20 dark:bg-blue-500/30 blur-2xl rounded-full" />
                <Globe className="h-10 w-10 text-blue-600 dark:text-blue-50 relative z-10 p-2 bg-blue-50 dark:bg-blue-600 rounded-xl" />
              </div>
              <span className="text-3xl font-black tracking-tighter text-slate-900 dark:text-white">
                Trust<span className="text-blue-600">Sphere</span>
              </span>
            </div>

            <p className="max-w-sm text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-10 font-light">
              Building a world where every act of generosity is transparent, 
              traceable, and truly impactful.
            </p>

            <div className="flex flex-col gap-2 text-sm text-slate-500 dark:text-slate-500">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-rose-500" /> 
                <span className="font-medium">Made with radical transparency</span>
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-2 md:col-start-7">
            <h4 className="text-slate-900 dark:text-white font-bold tracking-widest text-xs uppercase mb-8">Platform</h4>
            <div className="flex flex-col gap-4 text-sm font-medium">
              {['Dashboard', 'Our Impact', 'Browse Projects', 'How It Works'].map((item) => (
                <Link 
                  key={item} 
                  to={`/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                  className="hover:text-blue-600 dark:hover:text-white transition-all duration-300 w-fit"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="md:col-span-2">
            <h4 className="text-slate-900 dark:text-white font-bold tracking-widest text-xs uppercase mb-8">Company</h4>
            <div className="flex flex-col gap-4 text-sm font-medium">
              {['Mission', 'About Us', 'Our Team', 'Contact'].map((item) => (
                <Link 
                  key={item} 
                  to={`/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                  className="hover:text-blue-600 dark:hover:text-white transition-all duration-300 w-fit"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Legal Links */}
          <div className="md:col-span-2">
            <h4 className="text-slate-900 dark:text-white font-bold tracking-widest text-xs uppercase mb-8">Legal</h4>
            <div className="flex flex-col gap-4 text-sm font-medium">
              {['Privacy Policy', 'Terms of Service', 'Transparency Report'].map((item) => (
                <Link 
                  key={item} 
                  to={`/${item.toLowerCase().replace(/\s+/g, '-')}`} 
                  className="hover:text-blue-600 dark:hover:text-white transition-all duration-300 w-fit"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/10 to-transparent my-20" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-sm text-slate-500 dark:text-slate-500 font-medium">
            © {currentYear} TrustSphere. All rights reserved.
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-8">
            {socials.map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                whileHover={{ scale: 1.15, y: -4 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="text-slate-400 hover:text-blue-600 dark:hover:text-white transition-colors duration-300"
              >
                <social.Svg />
              </motion.a>
            ))}
          </div>

          <div className="text-[10px] uppercase tracking-[2px] text-slate-400 dark:text-slate-600 font-bold">
            Based in Karachi • Global Delivery
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;