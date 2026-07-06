import React, { useState, useEffect, useCallback, useMemo } from 'react';
import stringSimilarity from 'string-similarity';
import debounce from 'lodash.debounce';

// --- Helper Icons (Enhanced with more options) ---
const CheckIcon = ({ className = "h-5 w-5" }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>;
const XIcon = ({ className = "h-5 w-5" }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>;
const ChevronLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>;
const ChevronRightIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" /></svg>;

const StudyCoursePageQuiz = ({ subtopic, mode = "easy", handleFinished }) => {
  const [questionStates, setQuestionStates] = useState({});
  const [score, setScore] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const MAX_ATTEMPTS = 3;

  // --- LOGIC (Functionality is preserved, adapted for single-question view) ---

  const allQuestions = useMemo(() => {
    // Memoization logic remains the same
    const getDifficultySet = (m) => {
      if (m === 'easy') return ['easy', 'medium'];
      if (m === 'intermediate') return ['medium', 'hard'];
      return ['easy', 'medium', 'hard'];
    };
    const levels = getDifficultySet(mode);
    const filterAndMap = (type, questions) =>
      (questions || []).filter(q => levels.includes(q.difficulty)).map(data => ({ type, data }));

    return [
      ...filterAndMap('fill_in_blank', subtopic.quiz.fill_in_blank),
      ...filterAndMap('multiple_choice', subtopic.quiz.multiple_choice),
      ...filterAndMap('true_false', subtopic.quiz.true_false),
    ];
  }, [subtopic, mode]);

  const sanitizeInput = (input) => input.trim().toLowerCase().replace(/[^\w\s-]/gi, '').replace(/\s+/g, ' ');

  const updateScore = useCallback((isCorrect, wasCorrectBefore) => {
    if (isCorrect && !wasCorrectBefore) setScore(prev => prev + 1);
    else if (!isCorrect && wasCorrectBefore) setScore(prev => Math.max(0, prev - 1));
  }, []);

  const handleInteraction = useCallback((questionId, isCorrect, wasCorrect, newState) => {
    setQuestionStates(prev => ({ ...prev, [questionId]: { ...prev[questionId], ...newState } }));
    updateScore(isCorrect, wasCorrect);
  }, [updateScore]);

  const handleFillInBlank = useCallback((e, correctAnswer, questionId) => {
    const currentState = questionStates[questionId] || { attempts: 0 };
    if (currentState.answered) return;

    const wasCorrect = currentState.isCorrect || false;
    const userInput = sanitizeInput(e.target.value);
    if (userInput === '') return;

    const normalizedAnswer = sanitizeInput(correctAnswer);
    const similarity = stringSimilarity.compareTwoStrings(userInput, normalizedAnswer);
    const isCorrect = similarity >= 0.75 || userInput === normalizedAnswer;

    const newAttempts = currentState.attempts + 1;
    const isLocked = isCorrect || newAttempts >= MAX_ATTEMPTS;

    setQuestionStates(prev => ({
      ...prev,
      [questionId]: { ...currentState, isCorrect, answered: isLocked, attempts: newAttempts, userInput: e.target.value }
    }));

    if (isLocked) updateScore(isCorrect, wasCorrect);
  }, [questionStates, updateScore]);

  const debouncedHandleFillInBlank = useCallback(debounce(handleFillInBlank, 800), [handleFillInBlank]);

  const handleMultipleChoice = useCallback((selectedIndex, correctIndex, questionId) => {
    const wasCorrect = questionStates[questionId]?.isCorrect || false;
    const isCorrect = selectedIndex === correctIndex;
    handleInteraction(questionId, isCorrect, wasCorrect, { isCorrect, answered: true, selectedAnswer: selectedIndex });
  }, [handleInteraction]);

  const handleTrueFalse = useCallback((selectedValue, correctValue, questionId) => {
    const wasCorrect = questionStates[questionId]?.isCorrect || false;
    const isCorrect = selectedValue === correctValue;
    handleInteraction(questionId, isCorrect, wasCorrect, { isCorrect, answered: true, selectedAnswer: selectedValue });
  }, [handleInteraction]);

  // Calculate answered questions and notify parent when all questions are completed
  const answeredQuestions = Object.values(questionStates).filter(q => q.answered).length;
  const totalQuestions = allQuestions.length;
  
  useEffect(() => {
    // Notify parent component when quiz is completed
    if (handleFinished && answeredQuestions > 0) {
      handleFinished(answeredQuestions, totalQuestions);
    }
  }, [answeredQuestions, totalQuestions, handleFinished]);

  // --- RENDER FUNCTIONS (Redesigned with light/dark mode compatibility) ---

  const renderFillInBlankQuestion = (question, index) => {
    const questionId = `fib-${index}`;
    const questionState = questionStates[questionId];
    const parts = question.question.replace(/_{3,}/, '%%INPUT%%').split('%%INPUT%%');

    let borderColor = 'border-gray-400 dark:border-slate-600 focus:border-red-500';
    if (questionState?.answered) {
      borderColor = questionState.isCorrect ? 'border-green-500' : 'border-red-500';
    } else if (questionState?.attempts > 0) {
      borderColor = 'border-red-500';
    }

    return (
      <div className="text-center">
        <p className="text-xl md:text-2xl leading-relaxed text-gray-700 dark:text-slate-300">
          {parts[0]}
          <input
            type="text"
            key={questionId}
            onChange={(e) => debouncedHandleFillInBlank(e, question.answer, questionId)}
            disabled={questionState?.answered}
            defaultValue={questionState?.userInput || ""}
            className={`inline-block mx-2 px-3 py-2 w-48 rounded-md border-2 bg-white dark:bg-slate-900/50 text-center font-medium text-gray-900 dark:text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 dark:focus:ring-red-500/50 focus:w-56 disabled:opacity-70 disabled:cursor-not-allowed ${borderColor}`}
          />
          {parts[1]}
        </p>
        {questionState?.answered && !questionState.isCorrect && (
          <div className="mt-4 text-center text-sm p-3 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700/50 rounded-lg inline-block">
            <span className="font-semibold text-gray-600 dark:text-slate-400">Correct Answer: </span>
            <span className="font-mono font-bold p-1 text-green-700 dark:text-green-300 rounded">{question.answer}</span>
          </div>
        )}
      </div>
    );
  };

  const renderMultipleChoice = (question, index) => {
    const questionId = `mc-${index}`;
    const questionState = questionStates[questionId];

    return (
      <>
        <h2 className="text-xl md:text-2xl font-semibold text-center text-gray-800 dark:text-slate-200 mb-6">{question.question}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
          {question.options.map((option, optionIndex) => {
            const isSelected = questionState?.selectedAnswer === optionIndex;
            const isCorrect = optionIndex === question.correct_answer;
            
            let stateClass = 'border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800/60 hover:border-red-500/80 hover:bg-gray-50 dark:hover:bg-slate-800';
            if (questionState?.answered) {
              if (isCorrect) stateClass = 'border-green-500 bg-green-50 dark:bg-green-500/10 text-gray-900 dark:text-white font-semibold ring-2 ring-green-500/50';
              else if (isSelected) stateClass = 'border-red-500 bg-red-50 dark:bg-red-500/10 text-gray-900 dark:text-white font-semibold';
              else stateClass = 'border-gray-200 dark:border-slate-700 opacity-50';
            }
            
            return (
              <button key={optionIndex} onClick={() => handleMultipleChoice(optionIndex, question.correct_answer, questionId)} className={`p-4 rounded-lg text-left transition-all duration-200 border-2 flex items-center justify-between text-gray-700 dark:text-slate-300 ${stateClass}`} disabled={questionState?.answered}>
                <span>{option}</span>
                {questionState?.answered && isSelected && (isCorrect ? <CheckIcon className="h-6 w-6 text-green-500"/> : <XIcon className="h-6 w-6 text-red-500"/>)}
              </button>
            );
          })}
        </div>
      </>
    );
  };
  
  const renderTrueFalse = (question, index) => {
    const questionId = `tf-${index}`;
    const questionState = questionStates[questionId];

    const getButtonClass = (value) => {
      if (questionState?.answered) {
        if (value === question.answer) return 'border-green-500 bg-green-50 dark:bg-green-500/10 text-gray-900 dark:text-white font-semibold ring-2 ring-green-500/50';
        if (value === questionState.selectedAnswer) return 'border-red-500 bg-red-50 dark:bg-red-500/10 text-gray-900 dark:text-white font-semibold';
        return 'border-gray-200 dark:border-slate-700 opacity-50';
      }
      return 'border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800/60 hover:border-red-500/80 hover:bg-gray-50 dark:hover:bg-slate-800';
    };

    return (
      <>
        <h2 className="text-xl md:text-2xl font-semibold text-center text-gray-800 dark:text-slate-200 mb-6">{question.question}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
          {[true, false].map((value) => {
            const isSelected = questionState?.selectedAnswer === value;
            const isCorrect = value === question.answer;
            return (
              <button key={value.toString()} onClick={() => handleTrueFalse(value, question.answer, questionId)} className={`py-4 px-5 rounded-lg font-bold text-lg transition-all duration-200 border-2 flex items-center justify-center gap-3 text-gray-700 dark:text-slate-300 ${getButtonClass(value)}`} disabled={questionState?.answered}>
                {questionState?.answered && isSelected && (isCorrect ? <CheckIcon className="h-6 w-6 text-green-500"/> : <XIcon className="h-6 w-6 text-red-500"/>)}
                <span>{value ? 'True' : 'False'}</span>
              </button>
            )
          })}
        </div>
      </>
    );
  };
  
  // --- Navigation Handlers ---
  const handleNext = () => {
    setCurrentQuestionIndex(prev => Math.min(prev + 1, allQuestions.length - 1));
  };
  const handlePrev = () => {
    setCurrentQuestionIndex(prev => Math.max(prev - 1, 0));
  };
  const handleDotClick = (index) => {
    setCurrentQuestionIndex(index);
  }

  const currentQuestion = allQuestions[currentQuestionIndex];
  
  if (!currentQuestion) {
    return <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center text-gray-900 dark:text-white">Loading questions...</div>
  }

  return (
    <div className="min-h-fill font-sans rounded-lg bg-gray-50 dark:bg-gray-900 dark:bg-gradient-to-br from-gray-950 to-slate-900 text-gray-900 dark:text-slate-200 p-4">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="p-4 bg-white/80 dark:bg-slate-900/80 border border-gray-200 dark:border-slate-800 rounded-xl backdrop-blur-sm">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white sm:text-xl">
                {subtopic.title} - Qualifying
              </h1>
              <p className="text-sm text-gray-600 dark:text-slate-400">Mode: <span className="font-semibold uppercase text-red-400">{mode}</span></p>
            </div>
            <div className="text-right">
                <div className="text-xs font-semibold text-gray-500 dark:text-slate-400 tracking-wider">SCORE</div>
                <div className="font-mono font-bold text-red-400 text-2xl">{score}/{totalQuestions}</div>
            </div>
          </div>
        </div>

        {/* Main Quiz Content */}
        <div className="p-6 bg-white/80 dark:bg-slate-900/30 border border-gray-200 dark:border-slate-800 rounded-2xl shadow-lg dark:shadow-2xl dark:shadow-black/30 backdrop-blur-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold bg-gray-100 dark:bg-slate-800 text-red-400 font-mono ring-2 ring-gray-200 dark:ring-slate-700">
              {currentQuestionIndex + 1}
            </div>
            <div className="w-full h-px bg-gray-300 dark:bg-slate-700"></div>
          </div>
          {(() => {
            switch (currentQuestion.type) {
              case 'fill_in_blank': return renderFillInBlankQuestion(currentQuestion.data, currentQuestionIndex);
              case 'multiple_choice': return renderMultipleChoice(currentQuestion.data, currentQuestionIndex);
              case 'true_false': return renderTrueFalse(currentQuestion.data, currentQuestionIndex);
              default: return null;
            }
          })()}
        </div>

        {/* Navigation Footer */}
        <div className="p-4 bg-white/80 dark:bg-slate-900/80 border border-gray-200 dark:border-slate-800 rounded-xl backdrop-blur-sm">
          <div className="flex items-center justify-between mb-3">
              <button onClick={handlePrev} disabled={currentQuestionIndex === 0} className="px-4 py-2 rounded-md bg-gray-100 dark:bg-slate-700/50 hover:bg-gray-200 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-2 text-gray-700 dark:text-slate-300">
                  <ChevronLeftIcon /> Prev
              </button>

              <div className="flex items-center gap-2">
                  {allQuestions.map((_, index) => {
                      const state = questionStates[`fib-${index}`] || questionStates[`mc-${index}`] || questionStates[`tf-${index}`];
                      let dotClass = 'bg-gray-400 dark:bg-slate-600';
                      if (state?.answered) {
                          dotClass = state.isCorrect ? 'bg-green-500' : 'bg-red-500';
                      }
                      if (index === currentQuestionIndex) {
                          dotClass += ' ring-2 ring-offset-2 ring-offset-white dark:ring-offset-slate-900 ring-blue-500 dark:ring-white';
                      }
                      return (
                          <button key={index} onClick={() => handleDotClick(index)} className={`w-3 h-3 rounded-full transition-all duration-200 ${dotClass}`}></button>
                      )
                  })}
              </div>

              <button onClick={handleNext} disabled={currentQuestionIndex === totalQuestions - 1} className="px-4 py-2 rounded-md bg-gray-100 dark:bg-slate-700/50 hover:bg-gray-200 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-2 text-gray-700 dark:text-slate-300">
                  Next <ChevronRightIcon />
              </button>
          </div>
          <div className="text-center text-sm text-gray-500 dark:text-slate-400">
              {answeredQuestions} of {totalQuestions} questions answered
              {answeredQuestions === totalQuestions && (
                <span className="ml-2 px-3 py-1 bg-green-500 text-white text-xs rounded-full font-semibold">
                  COMPLETE!
                </span>
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyCoursePageQuiz;