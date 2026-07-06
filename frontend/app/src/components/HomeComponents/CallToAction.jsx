import React, { useState } from 'react';

// Background pattern component
const AnimatedPattern = () => (
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute inset-0 opacity-8 text-red-200 dark:text-slate-600">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="cta-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5"/>
            <circle cx="10" cy="10" r="1" fill="currentColor" opacity="0.3"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cta-grid)" />
      </svg>
    </div>
    
    {/* Racing-inspired animated elements */}
    <div className="absolute top-1/4 left-1/4 w-16 h-1 bg-red-400/20 rounded-full animate-ping"></div>
    <div className="absolute top-3/4 right-1/4 w-12 h-1 bg-red-500/25 rounded-full animate-pulse"></div>
    <div className="absolute top-1/2 left-1/6 w-8 h-1 bg-red-300/30 rounded-full animate-bounce"></div>
    
    {/* Checkered pattern elements */}
    <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-red-400/15 transform rotate-45 animate-spin-slow"></div>
    <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-red-600/20 transform rotate-12 animate-pulse"></div>
  </div>
);

export default function CallToAction() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="relative overflow-hidden 
      bg-gradient-to-br from-red-50 via-white to-red-100 
      dark:from-slate-900 dark:via-red-950 dark:to-black py-24 px-6">
      
      <AnimatedPattern />
      
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-200/20 via-transparent to-red-300/20 dark:from-red-600/10 dark:to-red-800/10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-red-100/30 via-transparent to-white/20 dark:from-black/50 dark:to-black/20"></div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        
        {/* Main Headline */}
        <div className="mb-12">
          <span className="inline-block text-sm md:text-base font-medium text-red-600 dark:text-red-400 mb-6 tracking-wider uppercase 
            px-6 py-3 bg-red-100/60 dark:bg-white/5 backdrop-blur-sm border border-red-200/50 dark:border-white/10 rounded-full">
            Ready to Race?
          </span>
          
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-black leading-tight mb-8">
            <span className="text-red-700 dark:text-white block">Unleash Your</span>
            <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 
              dark:from-white dark:via-red-100 dark:to-red-200 
              bg-clip-text text-transparent block">
              Formula 1 IQ
            </span>
          </h2>
        </div>

        {/* Racing Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { stat: "0.250s", label: "Average pit stop duration at Red Bull Racing", icon: "⚡" },
            { stat: "40%", label: "Win rate when leading lap 1 in Monaco", icon: "🏆" },
            { stat: "+18%", label: "Drag reduction with DRS enabled", icon: "🚀" }
          ].map((item, index) => (
            <div key={index} className="group relative">
              <div className="bg-white/70 dark:bg-white/5 backdrop-blur-sm 
                border border-red-200/50 dark:border-white/10 rounded-2xl p-6
                hover:bg-white/85 dark:hover:bg-white/10 
                hover:border-red-300/60 dark:hover:border-white/20
                hover:shadow-xl hover:shadow-red-500/20 dark:hover:shadow-red-500/10
                transition-all duration-500 transform hover:scale-105">
                
                <div className="absolute -inset-0.5 bg-gradient-to-r from-red-400/20 to-red-600/20 
                  rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
                
                <div className="relative">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <div className="text-2xl md:text-3xl font-black text-red-600 dark:text-red-400 mb-2 
                    group-hover:scale-110 transition-transform duration-300">
                    {item.stat}
                  </div>
                  <p className="text-red-600/80 dark:text-slate-400 text-sm leading-relaxed font-light">
                    {item.label}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main CTA Button */}
        <div className="mb-12">
          <button
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative inline-flex items-center justify-center px-12 py-6 
              bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 
              text-white font-bold text-lg rounded-2xl 
              transition-all duration-300 transform hover:scale-105 
              hover:shadow-2xl hover:shadow-red-500/30
              focus:outline-none focus:ring-4 focus:ring-red-300 dark:focus:ring-red-500"
          >
            {/* Button glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-red-400 to-red-600 
              rounded-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur"></div>
            
            <span className="relative z-10 flex items-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                  d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Join the Garage
              <svg className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'translate-x-2' : ''}`} 
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                  d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>

            {/* Racing stripe animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
              transform -skew-x-12 -translate-x-full group-hover:translate-x-full 
              transition-transform duration-1000 ease-in-out"></div>
          </button>
        </div>

        {/* Social Proof */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-4 px-8 py-4 
            bg-red-100/60 dark:bg-white/5 backdrop-blur-sm 
            border border-red-200/50 dark:border-white/10 rounded-full">
            
            {/* User avatars simulation */}
            <div className="flex -space-x-2">
              {[1,2,3,4].map((i) => (
                <div key={i} className="w-8 h-8 bg-gradient-to-br from-red-300 to-red-500 
                  rounded-full border-2 border-white dark:border-slate-800 
                  flex items-center justify-center text-white text-xs font-bold">
                  {i}
                </div>
              ))}
            </div>
            
            <div className="w-px h-6 bg-red-300/50 dark:bg-white/20"></div>
            
            <div className="text-left">
              <p className="text-red-700/90 dark:text-slate-300 font-semibold text-sm">
                Join 12,000+ F1 fans
              </p>
              <p className="text-red-600/70 dark:text-slate-400 text-xs">
                leveling up their race-day knowledge
              </p>
            </div>
            
            {/* Rating stars */}
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map((star) => (
                <svg key={star} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-red-600/60 dark:text-slate-500 text-sm">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>No spam, ever</span>
          </div>
          <div className="w-px h-4 bg-red-300/50 dark:bg-white/20"></div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <span>Privacy protected</span>
          </div>
          <div className="w-px h-4 bg-red-300/50 dark:bg-white/20"></div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>Instant access</span>
          </div>
        </div>
      </div>
    </section>
  );
}