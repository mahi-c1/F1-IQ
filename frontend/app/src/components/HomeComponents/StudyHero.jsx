import React from "react";

// Icons
const BookOpenIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25A8.966 8.966 0 0118 3.75c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0118 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
  </svg>
);

const ClockIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const SparklesIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
  </svg>
);

const RocketIcon = () => (
  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
  </svg>
);

// Background pattern
const AnimatedPattern = () => (
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute inset-0 opacity-10 text-red-200 dark:text-slate-600">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>

    {/* Animated Elements */}
    <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-red-400/30 rounded-full animate-pulse"></div>
    <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-red-300/40 rounded-full animate-ping"></div>
    <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-red-500/20 rounded-full animate-bounce"></div>
  </div>
);

// Hero Component
const Hero = () => {
  return (
    <section className="relative max-h-fill flex items-center justify-center overflow-hidden 
      bg-gradient-to-br from-red-50 via-white to-red-100 
      dark:from-slate-900 dark:via-red-950 dark:to-black">
      
      <AnimatedPattern />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-200/30 via-transparent to-red-300/30 dark:from-red-600/10 dark:to-red-800/10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-red-100/40 via-transparent to-white/30 dark:from-black/40 dark:to-black/20"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
        
        {/* Icon */}
        <div className="inline-flex items-center justify-center mb-8">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-red-400 to-red-600 dark:from-red-600 dark:to-red-800 rounded-full blur-lg opacity-30 animate-pulse"></div>
            <div className="relative flex items-center justify-center w-24 h-24 bg-gradient-to-br from-red-200/40 to-red-400/40 dark:from-red-600/20 dark:to-red-800/30 backdrop-blur-sm border border-red-400/30 dark:border-red-500/20 rounded-full">
              <RocketIcon />
            </div>
          </div>
        </div>

        {/* Heading */}
        <h1 className="mb-8">
          <span className="block text-lg md:text-xl font-medium text-red-600 dark:text-red-400 mb-4 tracking-wider uppercase">
            Master the Science of Speed
          </span>
          <span className="block text-5xl md:text-7xl lg:text-8xl font-black leading-tight">
            <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 
              dark:from-white dark:via-red-100 dark:to-red-200 
              bg-clip-text text-transparent">
              F1
            </span>
            <span className="text-red-700 dark:text-white ml-4">Engineering</span>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-4xl mx-auto text-xl md:text-2xl 
          text-red-700/90 dark:text-slate-300 leading-relaxed mb-12 font-light">
          Dive deep into the cutting-edge technology that powers Formula 1 racing. 
          From aerodynamics to hybrid power units, master the engineering marvels 
          that define motorsport excellence.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-8 mb-12">
          <div className="flex items-center gap-3 px-6 py-3 
            bg-red-100/70 dark:bg-white/5 
            backdrop-blur-sm border border-red-200 dark:border-white/10 rounded-full">
            <BookOpenIcon />
            <span className="text-red-700 dark:text-white font-medium">5 Core Modules</span>
          </div>
          <div className="flex items-center gap-3 px-6 py-3 
            bg-red-100/70 dark:bg-white/5 
            backdrop-blur-sm border border-red-200 dark:border-white/10 rounded-full">
            <ClockIcon />
            <span className="text-red-700 dark:text-white font-medium">80 Minutes Total</span>
          </div>
          <div className="flex items-center gap-3 px-6 py-3 
            bg-red-100/70 dark:bg-white/5 
            backdrop-blur-sm border border-red-200 dark:border-white/10 rounded-full">
            <SparklesIcon />
            <span className="text-red-700 dark:text-white font-medium">Interactive Experience</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/25">
            <span className="relative z-10 flex items-center gap-2">
              Start Your Journey
              <svg className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-red-400 to-red-600 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
          
          <button className="px-8 py-4 border border-red-300 dark:border-white/20 hover:border-red-400 dark:hover:border-white/40 text-red-700 dark:text-white hover:bg-red-50 dark:hover:bg-white/5 font-semibold rounded-xl transition-all duration-300 backdrop-blur-sm">
            View Curriculum
          </button>
        </div>

        {/* Trust */}
        <div className="mt-16 text-center">
          <p className="text-red-600/80 dark:text-slate-400 text-sm mb-4">Trusted by engineering students worldwide</p>
          <div className="flex items-center justify-center gap-2">
            {[1,2,3,4,5].map((star) => (
              <svg key={star} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="ml-2 text-red-700/90 dark:text-slate-400 text-sm">4.9/5 from 2,847 students</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
