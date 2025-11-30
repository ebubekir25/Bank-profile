import React, { useState, useEffect } from 'react';
import { useBook } from './context/BookContext';
import Chatbot from './components/Chatbot';
import Modal from './components/Modal';
import Dashboard from './components/Dashboard';
import { ChevronLeft, ChevronRight, Menu, Book } from 'lucide-react';

function App() {
  const {
    currentPage,
    goToPage,
    currentPageData,
    totalPages,
    submitQuiz,
    setUnitScore,
    setCanProceed,
    unitScore,
    unlockedPage
  } = useBook();

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeModal, setActiveModal] = useState(null);

  // Trigger modals based on page data
  useEffect(() => {
    if (currentPageData.hasPopup) {
      setActiveModal({ type: currentPageData.hasPopup, data: currentPageData });
    } else if (currentPageData.quiz) {
      // Check if already solved? For now, re-trigger if not solved
      // Real app would check quizScores from context
      setActiveModal({ type: 'quiz', data: currentPageData.quiz });
    } else if (currentPageData.type === 'assessment') {
      if (!unitScore) setActiveModal({ type: 'self_assessment', data: null });
    }
  }, [currentPageData, unitScore]);

  const handleModalClose = (success, resultData) => {
    setActiveModal(null);

    // Logic for specific modals
    if (currentPageData.quiz) {
      submitQuiz(currentPageData.quiz.id, success, resultData);
    }

    if (currentPageData.type === 'assessment') {
        // ResultData is the score 1-5
        const percentage = (resultData / 5) * 100;
        setUnitScore(resultData);

        if (percentage < 50) {
            alert("Başarı oranınız %50'nin altında. Üniteyi tekrar etmelisiniz.");
            setCanProceed(false);
            goToPage(2); // Go back to start of chapter
        } else if (percentage < 80) {
            alert("Başarınız %50-%80 arasında. Konuları tekrar gözden geçirmeniz önerilir.");
            setCanProceed(true);
        } else {
            alert("Tebrikler! %80 üzeri başarı sağladınız. Yeni rozet kazandınız! 🏅");
            setCanProceed(true);
        }
    }
  };

  return (
    <div className="app-container">
      {/* Modal Overlay */}
      {activeModal && (
        <Modal
            type={activeModal.type}
            data={activeModal.data}
            onClose={() => setActiveModal(null)}
            onComplete={handleModalClose}
        />
      )}

      {/* Main Content */}
      <div className="reader-container">
        <header style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
             <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                 <Book color="#2563eb"/>
                 <h1 style={{fontSize: '1.2rem', margin: 0}}>AI E-Book</h1>
             </div>
             <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} style={{background: 'none', color: '#64748b', padding: '5px'}}>
                 <Menu />
             </button>
        </header>

        <div className="reader-content">
            {currentPageData.type === 'dashboard' ? (
                <Dashboard />
            ) : (
                <div dangerouslySetInnerHTML={{ __html: currentPageData.content }} />
            )}
        </div>

        <div className="reader-controls">
            <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 0}
            >
                <ChevronLeft size={20} style={{verticalAlign: 'middle'}}/> Önceki
            </button>
            <span>Sayfa {currentPage + 1} / {totalPages}</span>
            <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage >= totalPages - 1} // Can add unlocked check here
            >
                Sonraki <ChevronRight size={20} style={{verticalAlign: 'middle'}}/>
            </button>
        </div>
      </div>

      {/* Chatbot Sidebar */}
      <Chatbot isOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
    </div>
  );
}

export default App;
