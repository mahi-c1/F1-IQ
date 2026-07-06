import React from 'react';

// Modern Icons (same as original, no changes needed)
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

const CheckCircleIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const PlayCircleIcon = () => (
  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="m15 10-3 2-3-2" />
  </svg>
);

// Progress Ring Component (updated for dark mode)
const ProgressRing = ({ progress = 0 }) => {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative w-12 h-12">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 50 50">
        <circle
          cx="25"
          cy="25"
          r={radius}
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          className="text-gray-200 dark:text-gray-600"
        />
        <circle
          cx="25"
          cy="25"
          r={radius}
          stroke="currentColor"
          strokeWidth="3"
          fill="none"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          className="text-red-500 dark:text-red-400 transition-all duration-500"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{progress}%</span>
      </div>
    </div>
  );
};

// Modern Study Cards Component
const StudyCards = ({ 
  id, 
  title, 
  desc, 
  img, 
  difficulty = "Beginner", 
  duration = "15 min", 
  index,
  progress = 0,
  isCompleted = false,
  topics = [],
  onCardClick
}) => {
  const getDifficultyStyle = (diff) => {
    switch (diff.toLowerCase()) {
      case 'beginner': 
        return {
          badge: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/50 dark:text-emerald-300 dark:border-emerald-800',
          accent: 'from-emerald-500 to-green-600'
        };
      case 'intermediate': 
        return {
          badge: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/50 dark:text-amber-300 dark:border-amber-800',
          accent: 'from-amber-500 to-orange-600'
        };
      case 'advanced': 
        return {
          badge: 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-800',
          accent: 'from-red-500 to-red-600'
        };
      default: 
        return {
          badge: 'bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-900/50 dark:text-gray-300 dark:border-gray-800',
          accent: 'from-gray-500 to-gray-600'
        };
    }
  };

  const handleCardClick = () => {
    if (onCardClick) {
      onCardClick(id);
    }
  };

  const difficultyStyle = getDifficultyStyle(difficulty);

  return (
    <div className="group cursor-pointer" onClick={handleCardClick}>
      <div className="relative bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-500 overflow-hidden transform hover:-translate-y-1 hover:scale-[1.01]">
        
        {/* Progress Bar */}
        {progress > 0 && (
          <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700 z-10">
            <div 
              className="h-full bg-gradient-to-r from-red-500 to-red-600 transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        {/* Image Section */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={img}
            alt={title}
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Top Badges */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-sm ${difficultyStyle.badge}`}>
              {difficulty}
            </span>
            {isCompleted && (
              <div className="bg-green-500 dark:bg-green-600 text-white rounded-full p-1">
                <CheckCircleIcon />
              </div>
            )}
          </div>

          {/* Module Number */}
          <div className="absolute top-4 right-4">
            <div className="bg-black/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
              Module {index + 1}
            </div>
          </div>

          {/* Play Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <div className="bg-white/10 dark:bg-gray-900/20 backdrop-blur-sm border border-white/20 dark:border-gray-600/20 rounded-full p-4 transform scale-75 group-hover:scale-100 transition-transform duration-300">
              <PlayCircleIcon />
            </div>
          </div>

          {/* Bottom Gradient for Better Text Readability */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/40 to-transparent" />
        </div>

        {/* Content Section */}
        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors duration-300 line-clamp-2 flex-1 pr-4">
              {title}
            </h3>
            {progress > 0 && (
              <ProgressRing progress={progress} />
            )}
          </div>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6 line-clamp-3">
            {desc}
          </p>

          {/* Topics Preview */}
          {topics && topics.length > 0 && (
            <div className="mb-6">
              <div className="flex flex-wrap gap-2">
                {topics.slice(0, 3).map((topic, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm rounded-full"
                  >
                    {topic}
                  </span>
                ))}
                {topics.length > 3 && (
                  <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-sm rounded-full">
                    +{topics.length - 3} more
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between">
            {/* Duration */}
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <ClockIcon />
              <span className="text-sm font-medium">{duration}</span>
            </div>

            {/* CTA */}
            <div className="flex items-center gap-2 text-red-600 dark:text-red-400 font-semibold text-sm group-hover:text-red-700 dark:group-hover:text-red-500 transition-colors duration-300">
              <span>{progress > 0 ? 'Continue' : 'Start'} Learning</span>
              <ArrowRightIcon />
            </div>
          </div>
        </div>

        {/* Hover Accent Line */}
        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${difficultyStyle.accent} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`} />
      </div>
    </div>
  );
};

export default StudyCards;