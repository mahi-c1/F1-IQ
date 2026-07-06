import { useState, useEffect, useCallback } from 'react';
import StudyCoursePageQuiz from './StudyCoursePageQuiz';

const StudyCourseContent = ({ 
  subtopic, 
  onProgressUpdate, 
  onSubtopicCompletion,
  initialProgress, 
  mode, 
  navigationControls 
}) => {
  const [viewedSlides, setViewedSlides] = useState(new Set([0]));
  const [navigateSlide, setNavigateSlide] = useState(0);
  const [subtopicProgress, setSubtopicProgress] = useState({});
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // --- LOGIC ---

  const content = Object.keys(subtopic)
    .filter(key => key.startsWith('slide'))
    .sort((a, b) => parseInt(a.replace('slide', '')) - parseInt(b.replace('slide', '')))
    .map(orderedKey => ({
      bullets: subtopic[orderedKey].bullets,
      image: subtopic[orderedKey].image,
    }));

  const title = subtopic.title;

  // Check if all slides have been viewed
  const allSlidesViewed = viewedSlides.size === content.length;

  // Updated handleFinished to mark quiz as completed
  const handleFinished = (answeredQuestions, totalQuestions) => {
    console.log('Quiz completed:', { answeredQuestions, totalQuestions });
    if (answeredQuestions === totalQuestions) {
      setQuizCompleted(true);
      // Call the parent completion handler
      if (onSubtopicCompletion) {
        onSubtopicCompletion(subtopic.id);
      }
    }
  };

  useEffect(() => {
    setQuizCompleted(false);
  }, [subtopic.id]);
  

  const goNext = useCallback(() => {
    if (navigateSlide === content.length - 1) return;
    const next = navigateSlide + 1;
    setNavigateSlide(next);
    setViewedSlides(prev => new Set([...prev, next]));
  }, [navigateSlide, content.length]);

  const goPrev = useCallback(() => {
    if (navigateSlide === 0) return;
    const prev = navigateSlide - 1;
    setNavigateSlide(prev);
  }, [navigateSlide]);

  const subtopicProgress_value = useCallback(() => (
    Math.round((viewedSlides.size / content.length) * 100)
  ), [viewedSlides.size, content.length]);

  const saveProgress = useCallback((progressData) => {
    setSubtopicProgress(prev => ({ ...prev, [subtopic.id]: progressData }));
    if (onProgressUpdate) {
      onProgressUpdate({
        subtopicId: subtopic.id,
        ...progressData,
        progressPercentage: Math.round((progressData.viewedSlides.length / content.length) * 100),
      });
    }
  }, [subtopic.id, onProgressUpdate, content.length]);

  // Initialize progress when subtopic changes
  useEffect(() => {
    // Only run when subtopic actually changes, not on every initialProgress update
    if (!subtopic.id) return;
  
    if (subtopicProgress[subtopic.id]) {
      // Use local progress
      const saved = subtopicProgress[subtopic.id];
      setNavigateSlide(saved.currentSlide);
      setViewedSlides(new Set(saved.viewedSlides));
    } else if (initialProgress && initialProgress.isCompleted) {
      // Completed subtopic
      setNavigateSlide(content.length - 1);
      setViewedSlides(new Set([...Array(content.length).keys()]));
    } else if (initialProgress && initialProgress.viewedSlides) {
      // Partial progress
      setNavigateSlide(initialProgress.currentSlide || 0);
      setViewedSlides(new Set(initialProgress.viewedSlides));
    } else {
      // New subtopic
      setNavigateSlide(0);
      setViewedSlides(new Set([0]));
      setQuizCompleted(false);
    }
    
    setShowQuiz(false);
  }, [subtopic.id]); // Remove other dependencies to prevent loops
  
  // Separate effect for initialProgress updates
  useEffect(() => {
    if (initialProgress && !subtopicProgress[subtopic.id]) {
      // Only update if we don't have local progress
      // This handles late-loading initialProgress
    }
  }, [initialProgress]);

  // Load initial progress
  useEffect(() => {
    if (initialProgress) {
      setSubtopicProgress(initialProgress);
    }
  }, [initialProgress]);

  // Save progress when navigation state changes
  useEffect(() => {
    const progressData = {
      currentSlide: navigateSlide,
      viewedSlides: Array.from(viewedSlides),
      allSlidesViewed: viewedSlides.size === content.length,
    };
    
    saveProgress(progressData);
  }, [navigateSlide, viewedSlides, saveProgress, content.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === 'ArrowLeft') goPrev();
      if (event.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [goPrev, goNext]);

  // --- JSX ---

  return (
    <div className="max-w-5xl mx-auto font-sans">
      <div className="bg-gray-50 dark:bg-slate-900 rounded-2xl shadow-2xl shadow-slate-200/50 dark:shadow-black/50 border border-slate-200 dark:border-slate-800 overflow-hidden">
        <header className="p-6 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-center text-slate-900 dark:text-slate-100">{title}</h2>
        </header>

        <div className="relative h-[28rem] overflow-hidden">
          <img
            src={content[navigateSlide].image}
            alt={`Slide ${navigateSlide + 1}`}
            className="w-full h-full object-cover transition-transform duration-700 ease-in-out transform scale-105"
            key={navigateSlide}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
            <ul className="space-y-3">
              {content[navigateSlide].bullets.map((point, idx) => (
                <li 
                  key={`${navigateSlide}-${idx}`}
                  className="flex items-start gap-3 text-white opacity-0 animate-fade-in-up" 
                  style={{ animationDelay: `${idx * 250}ms`, animationFillMode: 'forwards' }}
                >
                  <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-base font-medium leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="absolute top-4 left-1/2 -translate-x-1/2 flex space-x-2">
            {content.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (navigateSlide !== idx) {
                    setNavigateSlide(idx);
                    setViewedSlides(prev => new Set([...prev, idx]));
                  }
                }}
                className={`h-1.5 rounded-full transition-all duration-300 ${idx === navigateSlide ? 'w-8 bg-red-500' : 'w-4 bg-gray-400 hover:bg-black dark:bg-white/40 dark:hover:bg-white/70'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button type="button" onClick={goPrev} disabled={navigateSlide === 0} className="absolute top-1/2 left-4 -translate-y-1/2 z-30 group disabled:opacity-0 transition-opacity">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/20 group-hover:bg-black/40 transition-colors">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
            </span>
          </button>
          
          <button type="button" onClick={goNext} disabled={navigateSlide === content.length - 1} className="absolute top-1/2 right-4 -translate-y-1/2 z-30 group disabled:opacity-0 transition-opacity">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/20 group-hover:bg-black/40 transition-colors">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
            </span>
          </button>
        </div>

        <div className="p-6 bg-slate-50 dark:bg-slate-900/50">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Sector {navigateSlide + 1} / {content.length}</span>
            <span className="text-sm font-mono text-slate-600 dark:text-slate-300">{subtopicProgress_value()}%</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
            <div className="bg-gradient-to-r from-red-500 to-red-600 h-2 rounded-full transition-all duration-500 ease-out" style={{ width: `${subtopicProgress_value()}%` }}/>
          </div>
        </div>

        {/* Show navigation controls when all slides are viewed */}
        {allSlidesViewed && (
          <div className="p-6 border-t border-slate-200 dark:border-slate-800 bg-green-50 dark:bg-green-900/20">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-4">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-green-700 dark:text-green-400 mb-2">Content Complete!</h3>
              <p className="text-slate-600 dark:text-slate-300 mb-6">
                Ready to test yourself? Take the quiz or keep going.              
              </p>
            </div>
            
            {/* Quiz Completion Status */}
            {quizCompleted && (
              <div className="text-center mb-6 p-4 bg-green-100 dark:bg-green-800/20 rounded-lg">
                <span className="text-green-700 dark:text-green-400 font-semibold">✓ Quiz Completed!</span>
              </div>
            )}
            
            {/* Action Buttons Row */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* Optional Quiz Button */}

              {navigationControls?.hasPrevious && (
                <button
                onClick={navigationControls.onPrevious}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-600 hover:bg-slate-700 text-white font-semibold rounded-lg transition-colors duration-200"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous Subtopic
                </button>
              )}
              
              {!showQuiz && !quizCompleted && (
                <button
                  onClick={() => setShowQuiz(true)}
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200"
                >
                  Take Optional Quiz
                </button>
              )}
              
              {navigationControls?.hasNext && (
                <button
                  onClick={navigationControls.onNext}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors duration-200"
                >
                  Next Subtopic
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Quiz Component */}
      {showQuiz && !quizCompleted && (
        <div className="mt-8">
          <StudyCoursePageQuiz 
            subtopic={subtopic} 
            mode={mode} 
            handleFinished={handleFinished}
          />
        </div>
      )}

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.6s ease-out; }
      `}</style>
    </div>
  );
};

export default StudyCourseContent;