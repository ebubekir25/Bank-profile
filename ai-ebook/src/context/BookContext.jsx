import React, { createContext, useContext, useState, useEffect } from 'react';
import { bookPages } from '../data/bookContent';

const BookContext = createContext();

export const useBook = () => {
  return useContext(BookContext);
};

export const BookProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [unlockedPage, setUnlockedPage] = useState(0); // Highest page reached allowed
  const [quizScores, setQuizScores] = useState({}); // { q1: { correct: true, attempts: 1 } }
  const [analytics, setAnalytics] = useState({
    pageTimes: {}, // { pageId: seconds }
    interactions: 0,
    startTime: Date.now(),
    pageVisits: {} // { pageId: count }
  });
  const [pageStartTime, setPageStartTime] = useState(Date.now());
  const [userAgreement, setUserAgreement] = useState(false);
  const [unitScore, setUnitScore] = useState(0); // For self assessment 0-100
  const [canProceed, setCanProceed] = useState(true); // Block navigation if failed assessment

  // Track time on page change
  useEffect(() => {
    const timeSpent = (Date.now() - pageStartTime) / 1000;

    setAnalytics(prev => ({
      ...prev,
      pageTimes: {
        ...prev.pageTimes,
        [bookPages[currentPage].id]: (prev.pageTimes[bookPages[currentPage].id] || 0) + timeSpent
      },
      pageVisits: {
        ...prev.pageVisits,
        [bookPages[currentPage].id]: (prev.pageVisits[bookPages[currentPage].id] || 0) + 1
      }
    }));

    setPageStartTime(Date.now());
  }, [currentPage]);

  const goToPage = (index) => {
    if (index < 0 || index >= bookPages.length) return;

    // Logic for barriers
    if (!canProceed && index > currentPage) {
      alert("Lütfen önce mevcut üniteyi tamamlayın veya tekrar okuyun.");
      return;
    }

    // Logic for unlocking
    if (index > unlockedPage) {
        // Only unlock if strict sequential reading is enforced, or logic allows
        // Here we assume standard sequential unlocking
        if (index === unlockedPage + 1) {
             setUnlockedPage(index);
        } else {
             // Don't allow skipping ahead too far if we want strict control
             // For now, let's allow navigation within unlocked range
             return;
        }
    }

    setCurrentPage(index);
  };

  const recordInteraction = () => {
    setAnalytics(prev => ({ ...prev, interactions: prev.interactions + 1 }));
  };

  const submitQuiz = (quizId, isCorrect, attempts) => {
    setQuizScores(prev => ({
      ...prev,
      [quizId]: { correct: isCorrect, attempts }
    }));
    recordInteraction();
  };

  const value = {
    currentPage,
    goToPage,
    unlockedPage,
    setUnlockedPage,
    quizScores,
    submitQuiz,
    analytics,
    userAgreement,
    setUserAgreement,
    unitScore,
    setUnitScore,
    canProceed,
    setCanProceed,
    totalPages: bookPages.length,
    currentPageData: bookPages[currentPage]
  };

  return (
    <BookContext.Provider value={value}>
      {children}
    </BookContext.Provider>
  );
};
