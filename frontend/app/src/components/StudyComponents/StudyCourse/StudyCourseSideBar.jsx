import React, { useState, useEffect } from 'react';

// Check icon component
const CheckIcon = ({ className = "h-4 w-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

// Lock icon component
const LockIcon = ({ className = "h-4 w-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
  </svg>
);

const StudyCourseSideBar = ({ topics_json, topic_id, subtopic_id, onNavigate, progressData, completedSubtopics = [] }) => {
  const [activeTopic, setActiveTopic] = useState(null);
  const [activeSubtopic, setActiveSubtopic] = useState(null);

  useEffect(() => {
    // Ensure topic_id is treated as a number for comparison
    const numericID = topic_id !== null ? Number(topic_id) : null;
    setActiveTopic(numericID);
    setActiveSubtopic(subtopic_id);
  }, [subtopic_id, topic_id]);

  const toggleTopic = (clickedTopicId) => {
    // If the clicked topic is already active, close it; otherwise, open it.
    const newActiveTopic = activeTopic === clickedTopicId ? null : clickedTopicId;
    setActiveTopic(newActiveTopic);

    // If a topic is being closed, also close any active subtopic.
    if (newActiveTopic === null) {
      setActiveSubtopic(null);
    }
  };

  // Check if a subtopic is completed
  const isSubtopicCompleted = (topicId, subtopicId) => {
    return completedSubtopics.includes(`${topicId}-${subtopicId}`);
  };

  // Get the next available subtopic for a topic
  const getNextAvailableSubtopic = (topic) => {
    if (!topic.subtopics || topic.subtopics.length === 0) return null;
    
    // Find the first uncompleted subtopic
    for (let i = 0; i < topic.subtopics.length; i++) {
      const subtopic = topic.subtopics[i];
      if (!isSubtopicCompleted(topic.id, subtopic.id)) {
        return subtopic.id;
      }
    }
    // If all subtopics are completed, return null (or the last one)
    return null;
  };

  // Check if a subtopic is accessible (unlocked)
  const isSubtopicAccessible = (topic, subtopicIndex) => {
    if (subtopicIndex === 0) return true; // First subtopic is always accessible
    
    // Check if the previous subtopic is completed
    const previousSubtopic = topic.subtopics[subtopicIndex - 1];
    return isSubtopicCompleted(topic.id, previousSubtopic.id);
  };

  const selectSubtopic = (selectedSubtopicId, selectedTopicId, topic, subtopicIndex) => {
    // Check if the subtopic is accessible
    if (!isSubtopicAccessible(topic, subtopicIndex)) {
      return; // Don't allow selection if locked
    }

    setActiveSubtopic(selectedSubtopicId);

    // Call the onNavigate prop to inform the parent component of the navigation.
    if (onNavigate) {
      onNavigate({ topic_id: selectedTopicId, subtopic_id: selectedSubtopicId });
    }
  };

  // Now, getProgress will use the 'progressData' prop passed from the parent.
  // 'progressData' is expected to be an object mapping topic IDs to their progress percentages.
  const getProgress = (currentTopicId) => {
    return progressData[currentTopicId] || 0;
  };

  // Calculate overall course progress based on individual topic progress.
  // This still relies on the topic progress which now comes from 'progressData'.
  const overallProgress = Math.round(
    topics_json.topics.reduce((sum, topic) => sum + getProgress(topic.id), 0) /
    topics_json.topics.length
  );

  const getTopicIcon = (topicName) => {
    const icons = {
      'Aero': '✈️',
      'Chassis': '🏗️',
      'Power Unit': '⚡',
      'Tyres': '🏎️',
      'Race Strategy': '🧠'
    };
    return icons[topicName] || '📚'; // Default icon
  };

  return (
    <div className="w-full md:w-72 bg-gray-50 dark:bg-slate-900 text-gray-900 dark:text-white h-full overflow-y-auto p-4 border-r border-slate-200 dark:border-slate-800 font-sans pt-24">
      <div className="mb-6 pb-4 border-b border-slate-200 dark:border-slate-800 text-center">
        <h2 className="text-sm font-semibold tracking-widest uppercase text-slate-500 dark:text-slate-400">Progress</h2>
        <div className="mt-2 text-5xl font-bold text-slate-800 dark:text-slate-100 font-mono">
          {overallProgress}<span className="text-2xl text-red-500">%</span>
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mt-3">
          <div
            className="bg-gradient-to-r from-red-500 to-red-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${overallProgress}%` }}
          ></div>
        </div>
      </div>

      <nav>
        <ul>
          {topics_json.topics.map((topic, topicIndex) => {
            // All topics are accessible now - removed locking logic
            
            return (
              <li key={topic.id} className="mb-1.5">
                <div
                  className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200 border-l-4 relative
                    ${activeTopic === topic.id 
                      ? 'bg-red-500/10 border-red-500 text-red-600 dark:text-red-400' 
                      : 'border-transparent hover:bg-slate-100 dark:hover:bg-slate-800/50'}`}
                  onClick={() => toggleTopic(topic.id)}
                >
                  <div className="flex items-center truncate">
                    <span className="text-xl mr-4 text-slate-500">
                      {getTopicIcon(topic.topic)}
                    </span>
                    <span className="font-semibold text-md truncate text-slate-800 dark:text-slate-200">
                      {topic.topic}
                    </span>
                  </div>
                  <div className="flex items-center flex-shrink-0">
                    <span className="text-xs font-mono w-10 text-center text-slate-500 dark:text-slate-400">
                      {getProgress(topic.id)}%
                    </span>
                    <svg
                      className={`w-5 h-5 ml-2 transform transition-transform duration-300 ${
                        activeTopic === topic.id ? 'rotate-180' : 'rotate-0'
                      }`}
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                {activeTopic === topic.id && topic.subtopics && (
                  <ul className="mt-2 ml-5 border-l-2 border-slate-300 dark:border-slate-700 pl-5 space-y-1">
                    {topic.subtopics.map((subtopic, subtopicIndex) => {
                      const isCompleted = isSubtopicCompleted(topic.id, subtopic.id);
                      const isAccessible = isSubtopicAccessible(topic, subtopicIndex);
                      
                      return (
                        <li key={subtopic.id}>
                          <div
                            className={`flex items-center p-2.5 rounded-md cursor-pointer transition-all duration-200 text-sm font-medium relative
                              ${activeSubtopic === subtopic.id 
                                ? 'bg-red-500 text-white' 
                                : isAccessible
                                  ? isCompleted
                                    ? 'hover:bg-green-100 dark:hover:bg-green-900/20 text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/10'
                                    : 'hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'
                                  : 'text-slate-400 dark:text-slate-500 cursor-not-allowed opacity-60'}`}
                            onClick={() => selectSubtopic(subtopic.id, topic.id, topic, subtopicIndex)}
                            title={!isAccessible ? 'Complete previous subtopic to unlock' : ''}
                          >
                            <div className="flex items-center flex-grow">
                              {isCompleted ? (
                                <CheckIcon className="w-4 h-4 text-green-600 dark:text-green-400 mr-3 flex-shrink-0" />
                              ) : !isAccessible ? (
                                <LockIcon className="w-3 h-3 text-slate-400 mr-3 flex-shrink-0" />
                              ) : (
                                <span className="w-1.5 h-1.5 bg-current rounded-full mr-3 flex-shrink-0"></span>
                              )}
                              <span className="truncate">{subtopic.title}</span>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

export default StudyCourseSideBar;