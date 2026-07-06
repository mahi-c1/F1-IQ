import React, { useState } from 'react';

// Modern Icons
const PlayIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
  </svg>
);

const ClockIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const BookOpenIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25A8.966 8.966 0 0118 3.75c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0118 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
  </svg>
);

const SparklesIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
  </svg>
);

// Animated Background Pattern
const AnimatedPattern = () => (
  <div className="absolute inset-0 overflow-hidden">
    {/* Grid Pattern */}
    <div className="absolute inset-0 opacity-10 dark:opacity-5">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="start-grid" width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M 8 0 L 0 0 0 8" fill="none" stroke="currentColor" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#start-grid)" />
      </svg>
    </div>
    
    {/* Floating Elements */}
    <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-red-400/30 dark:bg-red-500/40 rounded-full animate-pulse" />
    <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-red-300/40 dark:bg-red-400/50 rounded-full animate-ping" />
    <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-red-500/20 dark:bg-red-600/30 rounded-full animate-bounce" />
  </div>
);

// Enhanced Start Course Card Component
const StartCourseCard = ({ onStartCourse }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleStartCourse = () => {
    if (onStartCourse) {
      onStartCourse();
    }
  };

  return (
    <section className="relative col-span-full mb-16">
      {/* Decorative Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 
          bg-gradient-to-r from-red-400/20 to-red-600/20 dark:from-red-600/30 dark:to-red-800/30 
          rounded-full blur-3xl animate-pulse" />
      </div>

      <div
        className="relative group overflow-hidden rounded-3xl shadow-2xl cursor-pointer
          bg-gradient-to-br from-red-50 via-red-100 to-red-200 
          dark:from-slate-900 dark:via-red-950 dark:to-black
          border border-red-200/50 dark:border-red-800/30
          transition-all duration-500 hover:scale-[1.02] hover:shadow-red-500/25"
        onClick={handleStartCourse}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background Pattern */}
        <AnimatedPattern />
        
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/5 via-transparent to-red-800/5 dark:from-red-600/10 dark:via-transparent dark:to-red-800/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-red-900/10 via-transparent to-transparent dark:from-black/40 dark:via-transparent dark:to-transparent" />
        
        {/* Content Container */}
        <div className="relative z-10 px-8 md:px-16 py-16 text-center">
          
          {/* Floating Play Icon */}
          <div className="inline-flex items-center justify-center mb-8">
            <div className="relative">
              <div className={`absolute -inset-4 bg-gradient-to-r from-red-500 to-red-700 rounded-full blur-xl opacity-20 transition-all duration-500 ${isHovered ? 'scale-110 opacity-40' : ''}`} />
              <div className={`relative flex items-center justify-center w-24 h-24 
                bg-gradient-to-br from-red-500/10 to-red-700/20 dark:from-red-600/20 dark:to-red-800/30 
                backdrop-blur-sm border border-red-300/30 dark:border-red-500/30 rounded-full 
                shadow-lg transition-all duration-500 
                ${isHovered ? 'scale-110 border-red-400/50 shadow-red-500/30' : ''}`}>
                <div className={`text-red-600 dark:text-red-400 transition-transform duration-500 ${isHovered ? 'scale-110' : ''}`}>
                  <PlayIcon />
                </div>
              </div>
            </div>
          </div>

          {/* Main Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-red-600 via-red-700 to-red-800 
              dark:from-white dark:via-red-100 dark:to-red-200 
              bg-clip-text text-transparent">
              Ready to Begin?
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-12 
            text-red-800/80 dark:text-slate-300 leading-relaxed font-light">
            Embark on your journey through F1 engineering excellence. Start with Aerodynamics 
            and progress through all five comprehensive modules designed by industry experts.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            <button
              className="group relative px-10 py-4 
                bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 
                dark:from-red-600 dark:to-red-700 dark:hover:from-red-500 dark:hover:to-red-600
                text-white font-bold text-lg rounded-xl 
                transition-all duration-300 transform hover:scale-105 
                hover:shadow-2xl hover:shadow-red-500/40 min-w-[200px]
                focus:outline-none focus:ring-4 focus:ring-red-500/25"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                <PlayIcon />
                Start Course
                <ArrowRightIcon />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            
            <button className="px-10 py-4 border-2 
              border-red-300 hover:border-red-400 dark:border-red-700 dark:hover:border-red-600
              text-red-700 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300
              hover:bg-red-50 dark:hover:bg-red-900/20 
              font-bold text-lg rounded-xl transition-all duration-300 backdrop-blur-sm min-w-[200px]
              focus:outline-none focus:ring-4 focus:ring-red-500/25">
              View Curriculum
            </button>
          </div>

          {/* Course Stats */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center gap-3 px-6 py-3 
              bg-white/60 dark:bg-white/5 backdrop-blur-sm 
              border border-red-200/50 dark:border-white/10 
              rounded-full shadow-sm
              hover:bg-white/80 dark:hover:bg-white/10 transition-all duration-300">
              <BookOpenIcon />
              <span className="text-red-800 dark:text-white font-semibold">5 Modules</span>
            </div>
            
            <div className="flex items-center gap-3 px-6 py-3 
              bg-white/60 dark:bg-white/5 backdrop-blur-sm 
              border border-red-200/50 dark:border-white/10 
              rounded-full shadow-sm
              hover:bg-white/80 dark:hover:bg-white/10 transition-all duration-300">
              <ClockIcon />
              <span className="text-red-800 dark:text-white font-semibold">~80 Minutes</span>
            </div>
            
            <div className="flex items-center gap-3 px-6 py-3 
              bg-white/60 dark:bg-white/5 backdrop-blur-sm 
              border border-red-200/50 dark:border-white/10 
              rounded-full shadow-sm
              hover:bg-white/80 dark:hover:bg-white/10 transition-all duration-300">
              <SparklesIcon />
              <span className="text-red-800 dark:text-white font-semibold">Interactive</span>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 pt-8 border-t border-red-200/30 dark:border-red-800/30">
            <p className="text-red-700/70 dark:text-slate-400 text-sm mb-4 font-medium">
              Join thousands of engineering students worldwide
            </p>
            <div className="flex items-center justify-center gap-2">
              {[1,2,3,4,5].map((star) => (
                <svg key={star} className="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="ml-3 text-red-700/70 dark:text-slate-400 text-sm font-semibold">
                4.9/5 from 2,847+ students
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Accent Line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-red-600 to-red-700" />
      </div>
    </section>
  );
};

export default StartCourseCard;