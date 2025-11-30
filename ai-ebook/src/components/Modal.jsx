import React, { useState, useEffect } from 'react';
import { useBook } from '../context/BookContext';

const Modal = ({ type, data, onClose, onComplete }) => {
  const [step, setStep] = useState('initial'); // initial, feedback, retry
  const [selectedOption, setSelectedOption] = useState(null);
  const [textInput, setTextInput] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(data); // Can change to backup

  // Reset state when data changes
  useEffect(() => {
    setCurrentQuestion(data);
    setStep('initial');
    setFeedback(null);
    setAttempts(0);
    setSelectedOption(null);
    setTextInput('');
  }, [data]);

  const handleAgreement = () => {
    onComplete(true);
  };

  const checkAnswer = () => {
    let isCorrect = false;

    if (currentQuestion.type === 'true_false' || currentQuestion.type === 'multiple_choice') {
      isCorrect = selectedOption === currentQuestion.correctAnswer;
    } else if (currentQuestion.type === 'fill_blank') {
      isCorrect = textInput.toLowerCase().trim() === currentQuestion.correctAnswer.toLowerCase();
    } else if (currentQuestion.type === 'open_ended') {
      // Simple keyword check
      const input = textInput.toLowerCase();
      const matchCount = currentQuestion.correctKeywords.filter(k => input.includes(k)).length;
      isCorrect = matchCount >= 2; // Arbitrary threshold
    }

    if (isCorrect) {
      setFeedback({ type: 'success', message: currentQuestion.feedback.correct });
      setStep('success');
      setTimeout(() => {
        onComplete(true, attempts); // Pass success and attempts
      }, 2000);
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      setFeedback({ type: 'error', message: currentQuestion.feedback.incorrect });

      if (newAttempts >= 2 && type === 'quiz') {
         // Barrier logic: force re-read could happen here, or just show answer
         if (currentQuestion.backupQuestion && currentQuestion.id !== currentQuestion.backupQuestion.id) {
             // Load backup question
             setTimeout(() => {
                 setFeedback({ type: 'info', message: "Alternatif bir soruya yönlendiriliyorsunuz..." });
                 setCurrentQuestion(currentQuestion.backupQuestion);
                 setStep('initial');
                 setSelectedOption(null);
                 setTextInput('');
             }, 2000);
             return;
         }

         // If failed twice (or failed backup), show answer
         setFeedback({ type: 'error', message: `Yanlış. Doğru cevap: ${currentQuestion.correctAnswer || "Metinde gizli :)"}. Lütfen konuyu tekrar okuyun.` });
         setStep('failed');
         setTimeout(() => {
             onComplete(false, newAttempts);
         }, 4000);

      } else {
          setStep('retry');
      }
    }
  };

  if (type === 'agreement') {
    return (
      <div className="modal-overlay">
        <div className="modal-content">
          <h2>Kullanıcı Sözleşmesi ve Kılavuz</h2>
          <p>Bu e-kitap, öğrenme deneyiminizi geliştirmek için yapay zeka araçları kullanır.</p>
          <div style={{maxHeight: '200px', overflow: 'auto', background: '#f1f5f9', padding: '10px', margin: '10px 0'}}>
            <ul>
                <li>Verileriniz anonim olarak işlenir.</li>
                <li>Etkileşimli sorularla öğrenmeniz pekiştirilir.</li>
                <li>Sohbet botu ile sorular sorabilirsiniz.</li>
            </ul>
          </div>
          <button onClick={handleAgreement}>Okudum, Anladım ve Kabul Ediyorum</button>
        </div>
      </div>
    );
  }

  if (type === 'toc_guide') {
      return (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Hoş Geldiniz!</h2>
            <p>Bu sistem, sizi adım adım yapay zeka dünyasına götürecektir. Sol menüden her zaman AI Asistana ulaşabilirsiniz.</p>
            <button onClick={() => onClose()}>Devam Et</button>
          </div>
        </div>
      );
  }

  if (type === 'chapter_intro') {
      return (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{data.title}</h2>
            <h3>Öğrenme Çıktıları:</h3>
            <ul>
                {data.objectives.map((obj, i) => <li key={i}>{obj}</li>)}
            </ul>
            <button onClick={() => onClose()}>Derse Başla</button>
          </div>
        </div>
      );
  }

  if (type === 'self_assessment') {
     return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>Öz Değerlendirme</h2>
                <p>Bu üniteyi ne kadar iyi anladığınızı düşünüyorsunuz? (1-5)</p>
                <div style={{display: 'flex', gap: '10px', justifyContent: 'center', margin: '20px 0'}}>
                    {[1, 2, 3, 4, 5].map(score => (
                        <button key={score}
                            style={{backgroundColor: selectedOption === score ? '#2563eb' : '#cbd5e1'}}
                            onClick={() => setSelectedOption(score)}
                        >{score}</button>
                    ))}
                </div>
                <button onClick={() => onComplete(selectedOption)} disabled={!selectedOption}>Gönder</button>
            </div>
        </div>
     )
  }

  // Quiz Interface
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Soru Kontrolü</h3>
        <p>{currentQuestion.question}</p>

        <div className="quiz-options">
          {(currentQuestion.type === 'multiple_choice' || currentQuestion.type === 'true_false') &&
            (currentQuestion.options || [true, false]).map((opt, idx) => {
                const label = opt === true ? "Doğru" : opt === false ? "Yanlış" : opt;
                const val = opt;
                return (
                    <div
                        key={idx}
                        className={`quiz-option ${selectedOption === val ? 'selected' : ''}`}
                        onClick={() => setSelectedOption(val)}
                    >
                        {label}
                    </div>
                )
            })
          }
          {(currentQuestion.type === 'fill_blank' || currentQuestion.type === 'open_ended') && (
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Cevabınızı yazın..."
                className="quiz-input"
                style={{padding: '10px', width: '100%'}}
              />
          )}
        </div>

        {feedback && (
            <div className={`feedback ${feedback.type}`}>
                {feedback.message}
            </div>
        )}

        <div style={{marginTop: '20px', display: 'flex', justifyContent: 'end'}}>
            {step !== 'success' && step !== 'failed' && (
                 <button onClick={checkAnswer}>Yanıtla</button>
            )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
