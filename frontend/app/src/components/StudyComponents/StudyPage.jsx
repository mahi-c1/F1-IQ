import React, { useState, useEffect } from 'react';
import Hero from '../HomeComponents/StudyHero';
import StudyCards from './StudyCards';
import StartCourseCard from './StartCourseCard';

// Modern Icons (same as original, no changes needed)
const SunIcon = () => (
  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const MoonIcon = () => (
  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

// Main StudyPage Component
const StudyPage = () => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check local storage for a user-preferred theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      return true;
    }
    // Check system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Update HTML class and local storage when theme changes
  useEffect(() => {
    const html = document.documentElement;
    if (isDarkMode) {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const topics = [
    {
      id: 0,
      title: 'Aerodynamics',
      desc: 'Learn how air affects F1 car performance, from wing design to drag reduction systems.',
      difficulty: 'Beginner',
      duration: '15 min',
      img: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop'
    },
    {
      id: 1,
      title: 'Chassis',
      desc: 'Explore the carbon fiber monocoque structure that forms the foundation of every F1 car.',
      difficulty: 'Beginner',
      duration: '12 min',
      img: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Power Unit',
      desc: 'Understand the complex hybrid engine technology that powers modern F1 cars.',
      difficulty: 'Intermediate',
      duration: '18 min',
      img: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'Tyres',
      desc: 'Discover tire compounds, grip mechanics, and the strategy behind tire selection.',
      difficulty: 'Beginner',
      duration: '14 min',
      img: 'https://images.unsplash.com/photo-1558584673-c834fb1cc3ca?w=400&h=300&fit=fit'
    },
    {
      id: 4,
      title: 'Race Strategy',
      desc: 'Master the tactical decisions that win races, from pit stops to fuel management.',
      difficulty: 'Advanced',
      duration: '20 min',
      img: 'https://images.unsplash.com/photo-1566013888382-7b4ba7c3f9ba?w=400&h=300&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-500">
      
      {/* Theme Toggle Button */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 shadow-md transition-all duration-300 hover:scale-110"
          aria-label="Toggle theme"
        >
          {isDarkMode ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>

      <Hero />
      
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Course Modules
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Master F1 engineering through our carefully crafted modules. Each topic builds upon the previous, 
            giving you a comprehensive understanding of Formula 1 technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <StartCourseCard />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {topics.map((topic, index) => (
            <StudyCards
              key={topic.id}
              {...topic}
              index={index}
            />
          ))}
        </div>

        <div className="text-center mt-16 p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 transition-colors duration-500">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Complete Learning Experience
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
            Each module includes interactive content, detailed explanations, and hands-on examples 
            to ensure you truly understand F1 engineering principles.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Interactive Learning</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Real-world Examples</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>Progress Tracking</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span>Expert Insights</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyPage;