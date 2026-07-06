import React from 'react';
import { Zap, CheckCircle, Search, Users } from 'lucide-react';

// Background pattern component
const AnimatedPattern = () => (
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute inset-0 opacity-3 text-red-200 dark:text-slate-700">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="features-grid" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="6" cy="6" r="0.5" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#features-grid)" />
      </svg>
    </div>
    
    {/* Animated geometric shapes */}
    <div className="absolute top-1/6 left-1/6 w-4 h-4 border border-red-400/20 rounded rotate-45 animate-spin-slow"></div>
    <div className="absolute top-5/6 right-1/6 w-3 h-3 bg-red-300/15 rotate-12 animate-pulse"></div>
    <div className="absolute top-1/2 left-1/12 w-2 h-8 bg-red-400/10 rounded-full animate-bounce"></div>
  </div>
);

const features = [
  {
    title: "Clear Explanations",
    description: "We simplify F1's complex systems, so you can finally understand what others skip.",
    icon: <CheckCircle className="w-8 h-8" />
  },
  {
    title: "Quick Learning",
    description: "Learn in minutes with focused insights that fit into your busy schedule.",
    icon: <Zap className="w-8 h-8" />
  },
  {
    title: "Insider Strategy",
    description: "Decode tire choices, race strategy, and more like a paddock pro.",
    icon: <Search className="w-8 h-8" />
  },
  {
    title: "For All Backgrounds",
    description: "Whether new or seasoned, our friendly content works for everyone.",
    icon: <Users className="w-8 h-8" />
  },
];

export default function FeatureHighlights() {
  return (
    <section className="relative overflow-hidden 
      bg-gradient-to-br from-red-100 via-white to-red-50 
      dark:from-red-950 dark:via-black dark:to-slate-950 py-24 px-6">
      
      <AnimatedPattern />
      
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-200/15 via-transparent to-red-300/15 dark:from-red-800/10 dark:to-red-700/10"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-red-50/40 via-transparent to-red-100/40 dark:from-slate-900/60 dark:to-black/40"></div>

      <div className="relative z-10 max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-red-500 rounded"></div>
            <span className="text-sm md:text-base font-medium text-red-600 dark:text-red-400 tracking-wider uppercase 
              px-4 py-2 bg-red-100/50 dark:bg-white/5 backdrop-blur-sm border border-red-200/40 dark:border-white/10 rounded-full">
              Our Advantage
            </span>
            <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-red-500 rounded"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
            <span className="text-red-700 dark:text-white">What Makes Us</span>
            <br />
            <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 
              dark:from-white dark:via-red-100 dark:to-red-200 
              bg-clip-text text-transparent">
              Different
            </span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative"
            >
              {/* Card */}
              <div className="relative h-full bg-white/70 dark:bg-white/5 backdrop-blur-sm 
                border border-red-200/40 dark:border-white/10 rounded-2xl p-6 
                hover:bg-white/85 dark:hover:bg-white/10 
                hover:border-red-300/60 dark:hover:border-white/20
                hover:shadow-2xl hover:shadow-red-500/20 dark:hover:shadow-red-500/10
                transition-all duration-500 transform hover:scale-105 hover:-translate-y-2">
                
                {/* Glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-red-400/20 to-red-600/20 
                  rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
                
                <div className="relative">
                  {/* Icon container */}
                  <div className="relative inline-flex items-center justify-center mb-6">
                    <div className="absolute -inset-2 bg-gradient-to-r from-red-400/20 to-red-600/20 
                      rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                    <div className="relative flex items-center justify-center w-16 h-16 
                      bg-gradient-to-br from-red-100/60 to-red-200/60 dark:from-red-600/20 dark:to-red-800/30 
                      backdrop-blur-sm border border-red-300/30 dark:border-red-500/20 rounded-xl
                      group-hover:scale-110 transition-transform duration-300">
                      <div className="text-red-600 dark:text-red-400 group-hover:text-red-500 dark:group-hover:text-red-300 transition-colors duration-300">
                        {feature.icon}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg md:text-xl font-bold text-red-700 dark:text-white mb-3 
                    group-hover:text-red-600 dark:group-hover:text-red-200 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-red-600/80 dark:text-slate-300 text-sm leading-relaxed font-light
                    group-hover:text-red-700/90 dark:group-hover:text-slate-200 transition-colors duration-300">
                    {feature.description}
                  </p>

                  {/* Corner accent */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-red-400/40 rounded-full 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-4 px-8 py-4 
            bg-red-100/60 dark:bg-white/5 backdrop-blur-sm 
            border border-red-200/50 dark:border-white/10 rounded-full">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-red-600/90 dark:text-slate-400 text-sm font-medium">
                Experience the difference
              </span>
            </div>
            <div className="w-px h-4 bg-red-300/50 dark:bg-white/20"></div>
            <span className="text-red-700/80 dark:text-slate-300 text-sm">
              Join thousands of satisfied learners
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}