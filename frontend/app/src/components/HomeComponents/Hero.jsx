import React from 'react';
import { Link } from 'react-router-dom';

// Background pattern component
const AnimatedPattern = () => (
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute inset-0 opacity-10 text-red-200 dark:text-slate-600">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="hero-grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />
      </svg>
    </div>

    {/* Animated Elements */}
    <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-red-400/30 rounded-full animate-pulse"></div>
    <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-red-300/40 rounded-full animate-ping"></div>
    <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-red-500/20 rounded-full animate-bounce"></div>
    
    {/* Racing-inspired lines */}
    <div className="absolute top-1/3 left-0 w-32 h-0.5 bg-red-400/20 animate-pulse"></div>
    <div className="absolute top-2/3 right-0 w-24 h-0.5 bg-red-500/25 animate-ping"></div>
  </div>
);

// Feature icons
const TelemetryIcon = () => (
  <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
  </svg>
);

const StrategyIcon = () => (
  <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3-7.5H21m-12-3h12m-12 3h12m-3-6l3 3m0 0l-3 3m3-3H9" />
  </svg>
);

const DriverIcon = () => (
  <svg className="w-8 h-8 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
  </svg>
);

const Hero = () => {
  const features = [
    {
      icon: <TelemetryIcon />,
      title: "Telemetry Tools",
      description: "See live car data visualized during races."
    },
    {
      icon: <StrategyIcon />,
      title: "Strategy Breakdowns", 
      description: "Analyze how teams plan overtakes & pit stops."
    },
    {
      icon: <DriverIcon />,
      title: "Driver Insights",
      description: "Discover how reaction times shape podium finishes."
    }
  ];

  return (
    <section className="relative w-full flex items-center justify-center overflow-hidden 
      bg-gradient-to-br from-red-50 via-white to-red-100 
      dark:from-slate-900 dark:via-red-950 dark:to-black py-10 lg:py-20 transition-colors duration-500">
      
      <AnimatedPattern />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-200/30 via-transparent to-red-300/30 dark:from-red-600/10 dark:to-red-800/10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-red-100/40 via-transparent to-white/30 dark:from-black/40 dark:to-black/20"></div>

      <div className="relative z-10 w-full max-w-screen-2xl mx-auto px-4 text-center space-y-12">
        
        {/* Main Heading */}
        <div className="space-y-6">
          <span className="inline-block text-sm md:text-base font-medium text-red-600 dark:text-red-400 tracking-wider uppercase 
            px-6 py-3 bg-red-100/60 dark:bg-white/5 backdrop-blur-sm border border-red-200/50 dark:border-white/10 rounded-full">
            Performance Analytics
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight 
            text-gray-900 dark:text-white hover:scale-105 transition-transform duration-300">
            <span className="block">Unlock the Secrets Behind</span>
            <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 
              dark:from-white dark:via-red-100 dark:to-red-200 
              bg-clip-text text-transparent">
              F1 Performance
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <p className="text-lg lg:text-xl text-red-700/90 dark:text-slate-300 max-w-6xl mx-auto 
          leading-relaxed font-light transition-opacity duration-300 hover:opacity-90">
          Discover how race strategy, aerodynamics, and cutting-edge tech shape every result. 
          We break down the theory so fans can track, analyze, and understand F1 like never before.
        </p>

        {/* Feature Teasers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div key={index} className="group relative">
              <div className="h-full bg-white/70 dark:bg-white/5 backdrop-blur-sm 
                border border-red-200/50 dark:border-red-800/50 rounded-2xl p-6
                hover:bg-white/85 dark:hover:bg-red-900/20 
                hover:border-red-300/60 dark:hover:border-red-700/60
                hover:shadow-2xl hover:shadow-red-500/20 dark:hover:shadow-red-500/10
                transition-all duration-500 transform hover:scale-105">
                
                {/* Glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-red-400/20 to-red-600/20 
                  rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
                
                <div className="relative">
                  {/* Icon container */}
                  <div className="inline-flex items-center justify-center mb-4">
                    <div className="relative flex items-center justify-center w-16 h-16 
                      bg-gradient-to-br from-red-100/60 to-red-200/60 dark:from-red-600/20 dark:to-red-800/30 
                      backdrop-blur-sm border border-red-300/30 dark:border-red-500/20 rounded-xl
                      group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-base font-bold text-red-700 dark:text-red-400 mb-3 
                    group-hover:text-red-600 dark:group-hover:text-red-300 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-red-600/80 dark:text-slate-300 text-sm leading-relaxed font-light
                    group-hover:text-red-700/90 dark:group-hover:text-slate-200 transition-colors duration-300">
                    {feature.description}
                  </p>

                  {/* Decorative element */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-red-400/40 rounded-full 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="pt-4">
          <Link
            to="/explore"
            className="group relative inline-flex items-center justify-center px-8 py-4 
              text-base font-bold rounded-2xl 
              bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 
              text-white transition-all duration-300 transform hover:scale-105 
              hover:shadow-2xl hover:shadow-red-500/30
              focus:outline-none focus:ring-4 focus:ring-red-300 dark:focus:ring-red-500"
          >
            {/* Button glow effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-red-400 to-red-600 
              rounded-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-300 blur"></div>
            
            <span className="relative z-10 flex items-center gap-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                  d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Explore Deeper
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                  d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>

            {/* Racing stripe animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent 
              transform -skew-x-12 -translate-x-full group-hover:translate-x-full 
              transition-transform duration-1000 ease-in-out"></div>
          </Link>
        </div>

        {/* Additional trust indicator */}
        <div className="pt-8">
          <div className="inline-flex items-center gap-3 px-6 py-3 
            bg-red-100/60 dark:bg-white/5 backdrop-blur-sm 
            border border-red-200/50 dark:border-white/10 rounded-full">
            <svg className="w-4 h-4 text-red-500 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-red-600/90 dark:text-slate-400 text-sm font-medium">
              Join thousands of F1 fans mastering race analytics
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;