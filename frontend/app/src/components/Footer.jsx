import React from "react";

// Background pattern component
const AnimatedPattern = () => (
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute inset-0 opacity-5 text-red-200 dark:text-slate-600">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="footer-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.3"/>
            <circle cx="10" cy="10" r="0.5" fill="currentColor" opacity="0.4"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#footer-grid)" />
      </svg>
    </div>
    
    {/* Subtle floating elements */}
    <div className="absolute top-1/4 left-1/6 w-2 h-2 bg-red-400/15 rounded-full animate-pulse"></div>
    <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-red-300/20 rounded-full animate-ping"></div>
    <div className="absolute top-1/2 right-1/6 w-1 h-8 bg-red-400/10 rounded-full"></div>
    
    {/* Racing-inspired lines */}
    <div className="absolute bottom-1/3 left-0 w-24 h-0.5 bg-red-400/10 animate-pulse"></div>
    <div className="absolute top-1/3 right-0 w-32 h-0.5 bg-red-500/15"></div>
  </div>
);

// F1 Logo Icon (since we can't use external images in artifacts)
const F1LogoIcon = () => (
  <div className="relative">
    <div className="flex items-center justify-center w-10 h-10 
      bg-gradient-to-br from-red-500 to-red-600 dark:from-red-600 dark:to-red-700 
      rounded-lg shadow-lg">
      <span className="text-white font-black text-lg">F1</span>
    </div>
    {/* Glow effect */}
    <div className="absolute -inset-1 bg-gradient-to-r from-red-400 to-red-600 
      rounded-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300 blur"></div>
  </div>
);

export default function Footer() {
  const navLinks = ["About", "Privacy", "Terms", "Contact"];

  return (
    <footer className="relative w-full overflow-hidden
      bg-gradient-to-br from-red-50 via-white to-red-100 
      dark:from-slate-900 dark:via-red-950 dark:to-black 
      text-gray-800 dark:text-red-200 py-16 px-4">
      
      <AnimatedPattern />
      
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-100/20 via-transparent to-red-200/20 dark:from-red-900/10 dark:to-red-800/10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-red-50/40 via-transparent to-transparent dark:from-black/40 dark:to-transparent"></div>

      <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8 mb-12">
          
          {/* Logo Section */}
          <a href="/" className="group flex items-center space-x-4">
            <F1LogoIcon />
            <div className="text-center sm:text-left">
              <span className="block text-xl md:text-2xl font-black tracking-wide 
                bg-gradient-to-r from-red-500 via-red-600 to-red-700 
                dark:from-white dark:via-red-100 dark:to-red-200 
                bg-clip-text text-transparent
                group-hover:scale-105 transition-transform duration-300">
                F1-IQ
              </span>
              <span className="block text-xs text-red-600/70 dark:text-slate-400 font-medium tracking-wider uppercase">
                Performance Analytics
              </span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="flex flex-wrap items-center justify-center gap-6">
            {navLinks.map((label, index) => (
              <div key={label} className="relative group">
                <a
                  href="#"
                  className="relative px-4 py-2 text-sm font-semibold 
                    text-red-600/80 hover:text-red-700 dark:text-red-300 dark:hover:text-white 
                    transition-all duration-300 
                    hover:bg-red-100/50 dark:hover:bg-white/5 
                    rounded-lg backdrop-blur-sm
                    border border-transparent hover:border-red-200/40 dark:hover:border-white/10"
                >
                  {label}
                </a>
              </div>
            ))}
          </nav>
        </div>

        {/* Divider with decorative elements */}
        <div className="relative flex items-center justify-center mb-8">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-300/50 to-transparent dark:via-red-700/30"></div>
          <div className="px-6">
            <div className="w-2 h-2 bg-red-400/40 rounded-full animate-pulse"></div>
          </div>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent via-red-300/50 to-transparent dark:via-red-700/30"></div>
        </div>

        {/* Copyright and Additional Info */}
        <div className="space-y-4">
          
          {/* Copyright */}
          <div className="text-center">
            <p className="text-xs text-red-600/70 dark:text-red-400/80 tracking-wide font-medium">
              © {new Date().getFullYear()} F1-IQ. All rights reserved.
            </p>
          </div>

          {/* Additional Footer Info */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs">
            
            {/* Trust indicators */}
            <div className="flex items-center gap-4 text-red-500/60 dark:text-red-400/60">
              <div className="flex items-center gap-2">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Trusted by 12,000+ fans</span>
              </div>
              
              <div className="w-px h-3 bg-red-300/40 dark:bg-red-600/40"></div>
              
              <div className="flex items-center gap-2">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Privacy protected</span>
              </div>
            </div>
          </div>

          {/* Final decorative element */}
          <div className="flex justify-center pt-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-red-400/30 rounded"></div>
              <svg className="w-4 h-4 text-red-400/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                  d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-red-400/30 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}