import React from 'react';

// Custom Icons matching the Hero theme
function CheckeredFlagIcon(props) {
  return (
    <svg {...props} viewBox="0 0 24 24" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="4" height="4" />
      <rect x="7" y="5" width="4" height="4" fill="currentColor" />
      <rect x="11" y="5" width="4" height="4" />
      <rect x="3" y="9" width="4" height="4" fill="currentColor" />
      <rect x="7" y="9" width="4" height="4" />
      <rect x="11" y="9" width="4" height="4" fill="currentColor" />
      <path d="M3 3v14" strokeWidth="2" />
    </svg>
  );
}

function RaceTrackIcon(props) {
  return (
    <svg {...props} viewBox="0 0 24 24" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="12" rx="9" ry="6" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function TrophyIcon(props) {
  return (
    <svg {...props} viewBox="0 0 24 24" className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 21h8M12 17v4M6 3h12v4a6 6 0 0 1-12 0V3z" />
    </svg>
  );
}

// Background pattern component
const AnimatedPattern = () => (
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute inset-0 opacity-5 text-red-200 dark:text-slate-600">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="promise-grid" width="15" height="15" patternUnits="userSpaceOnUse">
            <path d="M 15 0 L 0 0 0 15" fill="none" stroke="currentColor" strokeWidth="0.3"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#promise-grid)" />
      </svg>
    </div>
    
    {/* Floating elements */}
    <div className="absolute top-1/3 left-1/5 w-3 h-3 bg-red-400/20 rounded-full animate-pulse"></div>
    <div className="absolute top-2/3 right-1/4 w-2 h-2 bg-red-300/25 rounded-full animate-ping"></div>
    <div className="absolute top-1/4 right-1/5 w-1 h-1 bg-red-500/30 rounded-full animate-bounce"></div>
  </div>
);

export default function Promise() {
  const features = [
    {
      icon: <CheckeredFlagIcon className="text-red-600 dark:text-red-400" />,
      title: 'Be Raring to Go',
      description: 'Watch the next Grand Prix with insider knowledge of tech and strategy, enhancing your excitement and edge.',
    },
    {
      icon: <RaceTrackIcon className="text-red-600 dark:text-red-400" />,
      title: 'Boost Your Confidence',
      description: 'Understand race strategies and jargon like a seasoned fan. Engage deeply, and impress others with real insight.',
    },
    {
      icon: <TrophyIcon className="text-red-600 dark:text-red-400" />,
      title: 'Friendly for Everyone',
      description: 'From total beginner to life-long fan, F1-IQ makes complex ideas simple and enjoyable to explore.',
    },
  ];

  return (
    <section className="relative overflow-hidden 
      bg-gradient-to-br from-white via-red-50 to-red-100 
      dark:from-black dark:via-slate-950 dark:to-red-950 py-24 px-6">
      
      <AnimatedPattern />
      
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-red-100/20 via-transparent to-red-200/20 dark:from-red-900/10 dark:to-red-800/10"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-50/30 to-transparent dark:from-transparent dark:via-slate-900/50 dark:to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="inline-block text-sm md:text-base font-medium text-red-600 dark:text-red-400 mb-4 tracking-wider uppercase 
            px-4 py-2 bg-red-100/60 dark:bg-white/5 backdrop-blur-sm border border-red-200/50 dark:border-white/10 rounded-full">
            Your Racing Journey
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6">
            Why Join{' '}
            <span className="bg-gradient-to-r from-red-400 via-red-500 to-red-600 
              dark:from-white dark:via-red-100 dark:to-red-200 
              bg-clip-text text-transparent">
              F1-IQ
            </span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white/80 dark:bg-white/5 backdrop-blur-sm 
                border border-red-200/50 dark:border-white/10 rounded-2xl p-8 
                hover:bg-white/90 dark:hover:bg-white/10 
                hover:border-red-300/60 dark:hover:border-white/20
                hover:shadow-2xl hover:shadow-red-500/10 dark:hover:shadow-red-500/5
                transition-all duration-500 transform hover:scale-105"
            >
              {/* Glow effect on hover */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-red-400/20 to-red-600/20 
                rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur"></div>
              
              <div className="relative">
                {/* Icon with animated background */}
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="absolute -inset-3 bg-gradient-to-r from-red-400/20 to-red-600/20 
                    rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                  <div className="relative flex items-center justify-center w-20 h-20 
                    bg-gradient-to-br from-red-100/60 to-red-200/60 dark:from-red-600/20 dark:to-red-800/30 
                    backdrop-blur-sm border border-red-300/40 dark:border-red-500/20 rounded-xl
                    group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-bold text-red-700 dark:text-white mb-4 
                  group-hover:text-red-600 dark:group-hover:text-red-200 transition-colors duration-300">
                  {feature.title}
                </h3>
                
                <p className="text-red-600/80 dark:text-slate-300 leading-relaxed font-light
                  group-hover:text-red-700/90 dark:group-hover:text-slate-200 transition-colors duration-300">
                  {feature.description}
                </p>

                {/* Decorative element */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-red-400/40 rounded-full 
                  opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA hint */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 
            bg-red-100/60 dark:bg-white/5 backdrop-blur-sm 
            border border-red-200/50 dark:border-white/10 rounded-full">
            <svg className="w-4 h-4 text-red-500 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-red-600/90 dark:text-slate-400 text-sm font-medium">
              Ready to accelerate your F1 knowledge?
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}