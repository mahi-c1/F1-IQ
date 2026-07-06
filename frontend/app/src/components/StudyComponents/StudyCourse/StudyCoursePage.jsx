import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import topic_data from './topic_details.json';
import StudyCourseContent from './StudyCourseContent';
import StudyCourseSideBar from './StudyCourseSideBar';
import StudyCourseChatbot from './StudyCourseChatbot';

// Mobile menu icon
const MenuIcon = ({ className = "h-6 w-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = ({ className = "h-6 w-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

// API helper functions
const getApiBaseUrl = () => {
  // Adjust this based on your backend URL
  // Common patterns:
  // return 'http://localhost:8000'; // For local development
  // return process.env.REACT_APP_API_URL; // From environment variable
  // return ''; // If same origin
  return process.env.REACT_APP_API_URL || 'http://localhost:8000';
};

const apiCall = async (url, options = {}) => {
  const baseUrl = getApiBaseUrl();
  const fullUrl = `${baseUrl}${url}`;
  
  console.log(`Making API call to: ${fullUrl}`);
  if (options.body) {
    console.log('Request body:', options.body);
  }
  
  try {
    const response = await fetch(fullUrl, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    console.log(`Response status: ${response.status} ${response.statusText}`);

    if (!response.ok) {
      // Try to get error details from response
      let errorMessage = `${response.status} ${response.statusText}`;
      let errorDetails = null;
      
      try {
        const errorText = await response.text();
        console.log('Error response body:', errorText);
        
        try {
          const errorData = JSON.parse(errorText);
          errorDetails = errorData;
          
          if (errorData.detail) {
            if (Array.isArray(errorData.detail)) {
              // FastAPI validation errors
              errorMessage = errorData.detail.map(err => `${err.loc?.join('.')}: ${err.msg}`).join(', ');
            } else if (typeof errorData.detail === 'string') {
              errorMessage = errorData.detail;
            } else {
              errorMessage = JSON.stringify(errorData.detail);
            }
          } else {
            errorMessage = errorText;
          }
        } catch (jsonParseError) {
          // Response is not JSON, use raw text
          errorMessage = errorText;
        }
      } catch (textError) {
        console.warn('Could not read error response:', textError);
      }
      
      console.error('API Error Details:', errorDetails);
      throw new Error(`API call failed: ${errorMessage}`);
    }

    // Check if response has content before parsing JSON
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const responseData = await response.json();
      console.log('Response data:', responseData);
      return responseData;
    } else {
      // Return empty object for successful requests without JSON content
      return {};
    }
  } catch (error) {
    console.error(`API call to ${fullUrl} failed:`, error);
    throw error;
  }
};

const loadProgressFromAPI = async () => {
  try {
    const result = await apiCall('/loadProgress');
    return result;
  } catch (error) {
    console.error('Failed to load progress:', error);
    // Return null to indicate failure but allow app to continue
    return null;
  }
};

const saveProgressToAPI = async (topicId, subtopicId, subtopicProgress) => {
  try {
    // Validate input data
    if (topicId === null || topicId === undefined || !subtopicId || subtopicProgress === undefined || subtopicProgress === null) {
      throw new Error(`Invalid progress data: topicId=${topicId}, subtopicId=${subtopicId}, subtopicProgress=${subtopicProgress}`);
    }

    
    // Ensure progress is within valid range
    const validProgress = Math.max(0, Math.min(100, Math.round(subtopicProgress)));
    
    const requestData = {

      topic_id: parseInt(topicId, 10),
      subtopic_id: subtopicId,
      subtopic_progress: validProgress
    };

    console.log('Sending progress data:', requestData);

    const result = await apiCall('/saveProgress', {
      method: 'POST',
      body: JSON.stringify(requestData),
    });
    return result;
  } catch (error) {
    console.error('Failed to save progress:', error);
    // Return null to indicate failure but allow app to continue
    return null;
  }
};

const StudyCoursePage = () => {  
  const { id } = useParams();

  // State from the new implementation
  const [selectedTopicID, setSelectedTopicID] = useState(null);
  const [selectedSubtopicID, setSelectedSubtopicID] = useState(null);
  const [currentSubtopic, setCurrentSubtopic] = useState(null);
  const [completedSubtopics, setCompletedSubtopics] = useState({});
  const [isInitialized, setIsInitialized] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoadingProgress, setIsLoadingProgress] = useState(true);
  const [progressLoadError, setProgressLoadError] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const mapProgresstoNavigatedSlide = (progress) => {
    const arr_mapping = [
      [33, 0],
      [67, 1],
      [100, 2]
    ]

    const match = arr_mapping.find(([key, _value]) => key === progress)
    return (match ? match[1] : 0)
  }

  const mapNavigatedSlidetoViewedSlides = (num) => {
    return Array.from({length: num + 1}, (_, i) => num - i)
  }
  // Load progress from API on component mount
  useEffect(() => {
    const loadProgress = async () => {
      setIsLoadingProgress(true);
      setProgressLoadError(null);
  
      try {
        const progressData = await loadProgressFromAPI(); // make sure this uses apiCall with credentials: 'include'
  
        if (progressData && progressData.topics) {
          console.log('Loaded progress data:', progressData);
  
          // Convert API format to component format
          const formattedProgress = {};
  
          Object.entries(progressData.topics).forEach(([topicId, topicData]) => {
            const topicIdNum = parseInt(topicId, 10);
            formattedProgress[topicIdNum] = {};
  
            if (topicData.subtopics) {
              Object.entries(topicData.subtopics).forEach(([subtopicId, subtopicProgress]) => {
                const navigateSlide = mapProgresstoNavigatedSlide(subtopicProgress);
                const viewedSlides = mapNavigatedSlidetoViewedSlides(navigateSlide);
                const subtopicIdNum = subtopicId;
  
                formattedProgress[topicIdNum][subtopicIdNum] = {
                  progressPercentage: subtopicProgress,
                  isCompleted: subtopicProgress === 100,
                  quizReady: subtopicProgress === 100, // Adjust if quizReady threshold changes
                  currentSlide: navigateSlide,
                  viewedSlides: viewedSlides,
                  quizCompleted: subtopicProgress === 100
                };
              });
            }
          });
  
          setCompletedSubtopics(formattedProgress);
          console.log('Formatted progress:', formattedProgress);
        } else {
          console.log('No progress data received or invalid format');
        }
      } catch (error) {
        console.error('Error loading progress:', error);
        setProgressLoadError(
          'Failed to load your progress. You can still use the course, but your progress may not be saved.'
        );
      } finally {
        setIsLoadingProgress(false);
      }
    };
  
    const verifyAuthAndLoad = async () => {
      try {
        // Call backend to verify cookie-based auth
        const res = await fetch('http://localhost:8000/auth/verify-token', {
          method: 'GET',
          credentials: 'include', // ✅ sends cookie automatically
        });
  
        const data = await res.json();
  
        if (data.valid) {
          setIsAuthenticated(true);
          loadProgress(); // Only load progress if authenticated
        } else {
          setIsAuthenticated(false);
          setIsLoadingProgress(false);
          console.log('Not authenticated, using guest mode');
        }
      } catch (err) {
        console.error('Error verifying authentication:', err);
        setIsAuthenticated(false);
        setIsLoadingProgress(false);
      }
    };
  
    verifyAuthAndLoad();
  }, []);
  
  
  // Main initialization effect - now waits for progress to load
  useEffect(() => {
    // Don't initialize until progress is loaded (or failed to load)
    if (isLoadingProgress) return;

    if (!topic_data || !topic_data.topics || !Array.isArray(topic_data.topics)) {
      setIsInitialized(true);
      return;
    }

    let topic_id_from_param = (id !== undefined && !isNaN(Number(id))) ? Number(id) : null;
    
    let initialTopicId = topic_id_from_param;

    if (initialTopicId === null && topic_data.topics.length > 0) {
      initialTopicId = topic_data.topics[0].id;
    }

    if (initialTopicId === null) {
      setIsInitialized(true);
      return;
    }

    const topic = topic_data.topics.find(t => t.id === initialTopicId);

    if (!topic) {
      setIsInitialized(true);
      return;
    }

    if (!topic.subtopics || !Array.isArray(topic.subtopics) || topic.subtopics.length === 0) {
      setIsInitialized(true);
      return;
    }

    const firstSubtopic = topic.subtopics[0];

    setSelectedTopicID(initialTopicId);
    setSelectedSubtopicID(firstSubtopic.id);
    setCurrentSubtopic(firstSubtopic);
    setIsInitialized(true);

  }, [id, isLoadingProgress]);
  
  // Navigation handler
  const handleNavigate = useCallback(({ topic_id, subtopic_id }) => {
    if (topic_id === null || subtopic_id === null) {
      return;
    }

    const topic = topic_data.topics?.find(t => t.id === topic_id);
    if (!topic) {
      return;
    }

    const subtopic = topic.subtopics?.find(sub => sub.id === subtopic_id);
    if (!subtopic) {
      return;
    }
    
    setSelectedTopicID(topic_id);
    setSelectedSubtopicID(subtopic_id);
    setCurrentSubtopic(subtopic);
    setIsSidebarOpen(false); // Close sidebar on mobile after navigation
  }, []);

  // Progress update handler with API integration
  const handleProgressUpdate = useCallback(async ({ subtopicId, progressPercentage, quizReady, currentSlide, viewedSlides }) => {
    // Update local state immediately for responsive UI
    setCompletedSubtopics(prev => {
      const currentTopicProgress = prev[selectedTopicID] || {};
      return {
        ...prev,
        [selectedTopicID]: {
          ...currentTopicProgress,
          [subtopicId]: {
            progressPercentage: progressPercentage || 0,
            isCompleted: progressPercentage === 100,
            quizReady: quizReady || false,
            currentSlide: currentSlide || 0,
            viewedSlides: viewedSlides || []
          }
        }
      };
    });

    // Save to API in the background (only if user is authenticated)
    if (progressPercentage !== undefined && isAuthenticated) {
      try {
        console.log(`Saving progress: Topic ${selectedTopicID}, Subtopic ${subtopicId}, Progress ${progressPercentage}%`);
        const result = await saveProgressToAPI(selectedTopicID, subtopicId, progressPercentage);
        if (result) {
          console.log('Progress saved successfully:', result);
        }
      } catch (error) {
        console.error('Failed to save progress to server:', error);
        // Could add a toast notification here to inform user
      }
    } else if (!isAuthenticated) {
      console.log('Guest mode: Progress not saved to server');
    }
  }, [selectedTopicID]);

  // Subtopic completion handler with API integration
  const handleSubtopicCompletion = useCallback(async (subtopicId) => {
    // Update local state immediately
    setCompletedSubtopics(prev => {
      const currentTopicProgress = prev[selectedTopicID] || {};
      return {
        ...prev,
        [selectedTopicID]: {
          ...currentTopicProgress,
          [subtopicId]: {
            ...currentTopicProgress[subtopicId],
            progressPercentage: 100,
            isCompleted: true,
            quizCompleted: true
          }
        }
      };
    });

    // Save completion to API (only if user is authenticated)
    if (isAuthenticated) {
      try {
        console.log(`Completing subtopic: Topic ${selectedTopicID}, Subtopic ${subtopicId}`);
        const result = await saveProgressToAPI(selectedTopicID, subtopicId, 100);
        if (result) {
          console.log('Completion saved successfully:', result);
        }
      } catch (error) {
        console.error('Failed to save completion to server:', error);
        // Could add a toast notification here
      }
    } else {
      console.log('Guest mode: Completion not saved to server');
    }
  }, [selectedTopicID]);

  // Navigation functions for next/previous subtopic
  const getNextSubtopic = useCallback(() => {
    if (selectedTopicID == null || !selectedSubtopicID) return null;
    
    const currentTopic = topic_data.topics.find(t => t.id === selectedTopicID);
    if (!currentTopic) return null;

    const currentSubtopicIndex = currentTopic.subtopics.findIndex(s => s.id === selectedSubtopicID);
    
    // Check if there's a next subtopic in current topic
    if (currentSubtopicIndex < currentTopic.subtopics.length - 1) {
      return {
        topic_id: selectedTopicID,
        subtopic_id: currentTopic.subtopics[currentSubtopicIndex + 1].id,
        subtopic: currentTopic.subtopics[currentSubtopicIndex + 1]
      };
    }

    // Check if there's a next topic
    const currentTopicIndex = topic_data.topics.findIndex(t => t.id === selectedTopicID);
    if (currentTopicIndex < topic_data.topics.length - 1) {
      const nextTopic = topic_data.topics[currentTopicIndex + 1];
      return {
        topic_id: nextTopic.id,
        subtopic_id: nextTopic.subtopics[0].id,
        subtopic: nextTopic.subtopics[0]
      };
    }

    return null;
  }, [selectedTopicID, selectedSubtopicID]);

  const getPreviousSubtopic = useCallback(() => {
    if (selectedTopicID == null|| !selectedSubtopicID) return null;
    
    const currentTopic = topic_data.topics.find(t => t.id === selectedTopicID);
    if (!currentTopic) return null;

    const currentSubtopicIndex = currentTopic.subtopics.findIndex(s => s.id === selectedSubtopicID);
    
    // Check if there's a previous subtopic in current topic
    if (currentSubtopicIndex > 0) {
      return {
        topic_id: selectedTopicID,
        subtopic_id: currentTopic.subtopics[currentSubtopicIndex - 1].id,
        subtopic: currentTopic.subtopics[currentSubtopicIndex - 1]
      };
    }

    // Check if there's a previous topic
    const currentTopicIndex = topic_data.topics.findIndex(t => t.id === selectedTopicID);
    if (currentTopicIndex > 0) {
      const previousTopic = topic_data.topics[currentTopicIndex - 1];
      const lastSubtopic = previousTopic.subtopics[previousTopic.subtopics.length - 1];
      return {
        topic_id: previousTopic.id,
        subtopic_id: lastSubtopic.id,
        subtopic: lastSubtopic
      };
    }

    return null;
  }, [selectedTopicID, selectedSubtopicID]);

  const navigateToNext = useCallback(() => {
    const next = getNextSubtopic();
    if (next) {
      handleNavigate({ topic_id: next.topic_id, subtopic_id: next.subtopic_id });
    }
  }, [getNextSubtopic, handleNavigate]);

  const navigateToPrevious = useCallback(() => {
    const previous = getPreviousSubtopic();
    if (previous) {
      handleNavigate({ topic_id: previous.topic_id, subtopic_id: previous.subtopic_id });
    }
  }, [getPreviousSubtopic, handleNavigate]);

  // Topic progress calculation
  const topicProgressData = useMemo(() => {
    const percentages = {};
    if (!topic_data?.topics) {
      return percentages;
    }

    topic_data.topics.forEach(topic => {
      const totalSubtopics = topic.subtopics?.length || 0;
      if (totalSubtopics === 0) {
        percentages[topic.id] = 0;
        return;
      }

      let totalProgressSum = 0;
      const subtopicsInTopic = completedSubtopics[topic.id] || {};
      
      topic.subtopics.forEach(subtopic => {
          if (subtopicsInTopic[subtopic.id]) {
            totalProgressSum += subtopicsInTopic[subtopic.id].progressPercentage || 0;
          }
      });
      
      percentages[topic.id] = Math.round(totalProgressSum / totalSubtopics);
    });

    return percentages;
  }, [completedSubtopics]);

  // Get completed subtopics list for sidebar
  const getCompletedSubtopicsList = useCallback(() => {
    const completedList = [];
    Object.entries(completedSubtopics).forEach(([topicId, subtopics]) => {
      Object.entries(subtopics).forEach(([subtopicId, progress]) => {
        if (progress.isCompleted) {
          completedList.push(`${topicId}-${subtopicId}`);
        }
      });
    });
    return completedList;
  }, [completedSubtopics]);

  // Toggle sidebar for mobile
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };
  
  // Loading states
  if (isLoadingProgress || !isInitialized) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-2">
            {isLoadingProgress ? 'Loading Your Progress...' : 'Loading Course...'}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Please wait while we prepare your study materials.
          </p>
          {progressLoadError && (
            <div className="mt-4 p-3 bg-yellow-100 dark:bg-yellow-900 border border-yellow-400 rounded">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                {progressLoadError}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (!currentSubtopic || selectedTopicID === null || !selectedSubtopicID) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
        <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
          <div className="text-xl font-semibold text-red-600 dark:text-red-400 mb-2">Error Loading Content</div>
          <div className="text-sm text-gray-600 dark:text-gray-300 mb-4">The requested topic or subtopic could not be found.</div>
          <button 
            onClick={() => window.location.href = '/'} 
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-screen bg-gray-100 dark:bg-gray-900">

      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className={`lg:hidden fixed ${!isAuthenticated ? 'top-16' : 'top-4'} left-4 z-40 p-2 bg-white dark:bg-slate-800 text-gray-900 dark:text-white rounded-lg shadow-lg border border-slate-200 dark:border-slate-700`}
      >
        {isSidebarOpen ? <CloseIcon /> : <MenuIcon />}
      </button>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 fixed lg:relative z-40 lg:z-0
        w-72 h-full transition-transform duration-300 ease-in-out
        lg:flex-shrink-0 
      `}>
        <StudyCourseSideBar
          topics_json={topic_data}
          topic_id={selectedTopicID}
          subtopic_id={selectedSubtopicID}
          onNavigate={handleNavigate}
          progressData={topicProgressData}
          completedSubtopics={getCompletedSubtopicsList()}
        />
      </div>
      
      {/* Main Content */}
      <div className={`flex-1 overflow-auto w-full ${!isAuthenticated ? 'pt-32' : 'pt-24'} lg:w-fit p-6 lg:pt-24`}>
        <StudyCourseContent
          subtopic={currentSubtopic}
          onProgressUpdate={handleProgressUpdate}
          onSubtopicCompletion={handleSubtopicCompletion}
          initialProgress={completedSubtopics[selectedTopicID]?.[selectedSubtopicID]}
          mode="medium"
          navigationControls={{
            hasNext: !!getNextSubtopic(),
            hasPrevious: !!getPreviousSubtopic(),
            onNext: navigateToNext,
            onPrevious: navigateToPrevious
          }}
        />
      </div>

      <div>
        <StudyCourseChatbot 
          subtopic={currentSubtopic}
        />
      </div>

      {/* Authentication Status Bar */}
      {!isAuthenticated && (
        <div className="fixed md:absolute bottom-0 left-0 right-0 z-50 bg-yellow-50 dark:bg-yellow-900 border-b border-yellow-200 dark:border-yellow-700 px-4 py-2">
          <div className="flex items-center justify-center text-sm">
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4 text-yellow-600 dark:text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span className="text-yellow-800 dark:text-yellow-200">
                Guest Mode: Progress won't be saved. 
                <a href="/login" className="underline ml-1 hover:text-yellow-900 dark:hover:text-yellow-100">Log in to save progress</a>
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudyCoursePage;