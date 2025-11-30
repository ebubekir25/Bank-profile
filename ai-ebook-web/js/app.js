
// State Management
const state = {
    currentPage: 0,
    unlockedPage: 0,
    quizScores: {}, // { q1: { correct: true, attempts: 1 } }
    analytics: {
        pageTimes: {}, // { pageId: seconds }
        interactions: 0,
        startTime: Date.now(),
        pageVisits: {}
    },
    userAgreement: false,
    unitScore: null,
    canProceed: true,
    pageStartTime: Date.now()
};

// DOM Elements
const elements = {
    content: document.getElementById('reader-content'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),
    pageIndicator: document.getElementById('page-indicator'),
    sidebar: document.getElementById('sidebar'),
    toggleSidebar: document.getElementById('toggle-sidebar'),
    chatMessages: document.getElementById('chat-messages'),
    chatInput: document.getElementById('chat-input'),
    sendBtn: document.getElementById('send-btn'),
    modalOverlay: document.getElementById('modal-overlay'),
    modalTitle: document.getElementById('modal-title'),
    modalBody: document.getElementById('modal-body'),
    modalFooter: document.getElementById('modal-footer')
};

// Initialization
function init() {
    loadState();
    renderPage(state.currentPage);
    setupEventListeners();
}

function loadState() {
    const saved = localStorage.getItem('ai-ebook-state');
    if (saved) {
        const parsed = JSON.parse(saved);
        // Merge to keep new structure if needed, but simple assignment works for now
        Object.assign(state, parsed);
        state.pageStartTime = Date.now(); // Reset session timer
    }
}

function saveState() {
    localStorage.setItem('ai-ebook-state', JSON.stringify(state));
}

function trackTime() {
    const now = Date.now();
    const duration = (now - state.pageStartTime) / 1000;
    const pageId = bookPages[state.currentPage].id;

    state.analytics.pageTimes[pageId] = (state.analytics.pageTimes[pageId] || 0) + duration;
    state.analytics.pageVisits[pageId] = (state.analytics.pageVisits[pageId] || 0) + 1;

    state.pageStartTime = now;
    saveState();
}

// Navigation
function renderPage(index) {
    if (index < 0 || index >= bookPages.length) return;

    // Save previous page stats
    trackTime();

    // Check barrier
    // If progress is blocked, allow navigation only within the current unit range (e.g. up to assessment page)
    // Assuming Unit 1 ends at page 9 (Assessment)
    const currentUnitEnd = 9;
    if (!state.canProceed && index > currentUnitEnd) {
        alert("Lütfen önce mevcut üniteyi başarıyla tamamlayın ve değerlendirmeyi geçin.");
        return;
    }

    state.currentPage = index;
    if (index > state.unlockedPage) state.unlockedPage = index;
    saveState();

    const pageData = bookPages[index];

    // Update Content
    elements.content.innerHTML = pageData.content;
    elements.pageIndicator.textContent = `Sayfa ${index + 1} / ${bookPages.length}`;

    // Update Buttons
    elements.prevBtn.disabled = index === 0;
    elements.nextBtn.disabled = index >= bookPages.length - 1;

    // Trigger Charts if Dashboard
    if (pageData.type === 'dashboard') {
        setTimeout(renderDashboardCharts, 100);
    }

    // Trigger Popups
    checkPopups(pageData);
}

function checkPopups(pageData) {
    if (pageData.hasPopup) {
        if (pageData.hasPopup === 'agreement' && !state.userAgreement) {
            showModal('agreement', pageData);
        } else if (pageData.hasPopup === 'toc_guide') {
            showModal('toc_guide', pageData);
        } else if (pageData.hasPopup === 'chapter_intro') {
            showModal('chapter_intro', pageData);
        } else if (pageData.hasPopup === 'self_assessment' && state.unitScore === null) {
            showModal('self_assessment', pageData);
        }
    }

    if (pageData.quiz) {
        // If not already answered correctly
        const pastScore = state.quizScores[pageData.quiz.id];
        if (!pastScore || !pastScore.correct) {
            showModal('quiz', pageData.quiz);
        }
    }
}

// Modal System
function showModal(type, data) {
    elements.modalOverlay.classList.remove('hidden');
    elements.modalFooter.innerHTML = '';

    if (type === 'agreement') {
        elements.modalTitle.textContent = "Kullanıcı Sözleşmesi";
        elements.modalBody.innerHTML = `
            <p>Bu sistem yapay zeka araçları kullanır. Verileriniz anonim olarak işlenir.</p>
            <ul>
                <li>İçerik etkileşimi izlenir.</li>
                <li>Sorular ile öğrenme pekiştirilir.</li>
            </ul>
        `;
        const btn = document.createElement('button');
        btn.textContent = "Okudum, Anladım";
        btn.onclick = () => {
            state.userAgreement = true;
            closeModal();
        };
        elements.modalFooter.appendChild(btn);
    }
    else if (type === 'toc_guide') {
        elements.modalTitle.textContent = "Hoş Geldiniz";
        elements.modalBody.innerHTML = `<p>Soldaki menüden AI asistana ulaşabilirsiniz. İyi okumalar!</p>`;
        const btn = document.createElement('button');
        btn.textContent = "Başla";
        btn.onclick = closeModal;
        elements.modalFooter.appendChild(btn);
    }
    else if (type === 'chapter_intro') {
        elements.modalTitle.textContent = data.chapterMeta.title;
        elements.modalBody.innerHTML = `
            <h3>Hedefler:</h3>
            <ul>${data.chapterMeta.objectives.map(o => `<li>${o}</li>`).join('')}</ul>
        `;
        const btn = document.createElement('button');
        btn.textContent = "Ders'e Git";
        btn.onclick = closeModal;
        elements.modalFooter.appendChild(btn);
    }
    else if (type === 'self_assessment') {
        elements.modalTitle.textContent = "Öz Değerlendirme";
        elements.modalBody.innerHTML = `
            <p>Bu üniteyi (1-5) arasında puanlayın:</p>
            <div style="display:flex; gap:10px; justify-content:center; margin:20px 0;">
                ${[1,2,3,4,5].map(i => `<button class="score-btn" data-val="${i}">${i}</button>`).join('')}
            </div>
        `;

        // Add listeners for score buttons
        setTimeout(() => {
            const btns = elements.modalBody.querySelectorAll('.score-btn');
            btns.forEach(b => b.onclick = (e) => {
                const score = parseInt(e.target.dataset.val);
                handleAssessment(score);
            });
        }, 100);
    }
    else if (type === 'quiz') {
        renderQuiz(data);
    }
}

function closeModal() {
    elements.modalOverlay.classList.add('hidden');
    saveState();
}

// Quiz Logic
let currentQuizData = null;
let quizAttempts = 0;

function renderQuiz(data) {
    currentQuizData = data;
    quizAttempts = 0;

    elements.modalTitle.textContent = "Soru";

    let html = `<p class="question-text">${data.question}</p>`;

    if (data.type === 'multiple_choice' || data.type === 'true_false') {
        const opts = data.options || [true, false];
        html += `<div class="quiz-options">`;
        opts.forEach((opt, idx) => {
            const label = opt === true ? "Doğru" : opt === false ? "Yanlış" : opt;
            const val = opt; // maintain type
            html += `<div class="quiz-option" data-val="${val}" data-idx="${idx}">${label}</div>`;
        });
        html += `</div>`;
    } else {
        html += `<input type="text" id="quiz-text-input" class="quiz-input" placeholder="Cevabınız..." style="width:100%; padding:10px;">`;
    }

    html += `<div id="quiz-feedback" class="feedback" style="display:none;"></div>`;

    elements.modalBody.innerHTML = html;

    // Actions
    elements.modalFooter.innerHTML = '';
    const checkBtn = document.createElement('button');
    checkBtn.textContent = "Kontrol Et";
    checkBtn.onclick = checkAnswer;
    elements.modalFooter.appendChild(checkBtn);

    // Click listeners for options
    if (data.type === 'multiple_choice' || data.type === 'true_false') {
        setTimeout(() => {
            document.querySelectorAll('.quiz-option').forEach(el => {
                el.onclick = () => {
                    document.querySelectorAll('.quiz-option').forEach(x => x.classList.remove('selected'));
                    el.classList.add('selected');
                };
            });
        }, 50);
    }
}

function checkAnswer() {
    state.analytics.interactions++;
    let isCorrect = false;
    let feedbackEl = document.getElementById('quiz-feedback');
    let userVal = null;

    if (currentQuizData.type === 'multiple_choice') {
        const selected = document.querySelector('.quiz-option.selected');
        if (!selected) return;
        userVal = parseInt(selected.dataset.idx); // Using index for array
        isCorrect = userVal === currentQuizData.correctAnswer;
    } else if (currentQuizData.type === 'true_false') {
        const selected = document.querySelector('.quiz-option.selected');
        if (!selected) return;
        userVal = selected.dataset.val === "true";
        isCorrect = userVal === currentQuizData.correctAnswer;
    } else if (currentQuizData.type === 'fill_blank') {
        userVal = document.getElementById('quiz-text-input').value.trim().toLowerCase();
        isCorrect = userVal === currentQuizData.correctAnswer.toLowerCase();
    } else if (currentQuizData.type === 'open_ended') {
        userVal = document.getElementById('quiz-text-input').value.toLowerCase();
        const matches = currentQuizData.correctKeywords.filter(k => userVal.includes(k)).length;
        isCorrect = matches >= 2;
    }

    feedbackEl.style.display = 'block';

    if (isCorrect) {
        feedbackEl.className = 'feedback success';
        feedbackEl.textContent = currentQuizData.feedback.correct;
        elements.modalFooter.innerHTML = '<button onclick="closeModal()">Devam Et</button>';

        state.quizScores[currentQuizData.id] = { correct: true, attempts: quizAttempts + 1 };
        saveState();
    } else {
        quizAttempts++;
        feedbackEl.className = 'feedback error';
        feedbackEl.textContent = currentQuizData.feedback.incorrect;

        if (quizAttempts >= 2) {
            if (currentQuizData.backupQuestion && currentQuizData.id !== currentQuizData.backupQuestion.id) {
                setTimeout(() => {
                    renderQuiz(currentQuizData.backupQuestion);
                }, 2000);
            } else {
                feedbackEl.textContent += ` Doğru cevap: ${currentQuizData.correctAnswer || "Metinde gizli"}. Konuyu tekrar okuyunuz.`;
                elements.modalFooter.innerHTML = '<button onclick="closeModal()">Kapat</button>';
            }
        }
    }
}

function handleAssessment(score) {
    state.unitScore = score;
    const percentage = (score / 5) * 100;

    let msg = "";
    if (percentage < 50) {
        msg = "Başarı oranınız %50'nin altında. Üniteyi tekrar etmelisiniz.";
        state.canProceed = false;
        setTimeout(() => renderPage(2), 2000); // Go back to start
    } else if (percentage < 80) {
        msg = "Başarınız orta seviyede. İlerleyebilirsiniz ama tekrar önerilir.";
        state.canProceed = true;
    } else {
        msg = "Tebrikler! Mükemmel başarı.";
        state.canProceed = true;
    }

    alert(msg);
    closeModal();
}

// Chatbot Logic
function setupEventListeners() {
    elements.prevBtn.onclick = () => renderPage(state.currentPage - 1);
    elements.nextBtn.onclick = () => renderPage(state.currentPage + 1);

    elements.toggleSidebar.onclick = () => {
        elements.sidebar.classList.toggle('closed');
    };

    elements.sendBtn.onclick = handleChat;
    elements.chatInput.onkeydown = (e) => {
        if (e.key === 'Enter') handleChat();
    };
}

function handleChat() {
    const txt = elements.chatInput.value.trim();
    if (!txt) return;

    addMessage(txt, 'user');
    elements.chatInput.value = '';

    // Simulated Response
    setTimeout(() => {
        const pageTitle = bookPages[state.currentPage].title;
        let response = `Şu an "${pageTitle}" sayfasındasınız. `;

        if (txt.toLowerCase().includes('özet')) {
            response += "Bu bölümde temel kavramlar ve tanımlar anlatılmaktadır.";
        } else if (txt.toLowerCase().includes('soru')) {
            response += "Sorular bilginizi ölçmek içindir.";
        } else {
            response += "Size bu konuda yardımcı olabilirim, lütfen daha spesifik sorun.";
        }

        addMessage(response, 'bot');
    }, 1000);
}

function addMessage(text, sender) {
    const div = document.createElement('div');
    div.className = `message ${sender}`;
    div.textContent = text;
    elements.chatMessages.appendChild(div);
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

// Dashboard Charts
function renderDashboardCharts() {
    const ctxTime = document.getElementById('timeChart');
    const ctxScore = document.getElementById('scoreChart');

    if (!ctxTime || !ctxScore) return;

    // Data Prep
    const labels = Object.keys(state.analytics.pageTimes).map(id => `S${parseInt(id)+1}`);
    const dataTime = Object.values(state.analytics.pageTimes).map(t => Math.round(t));

    const correctCount = Object.values(state.quizScores).filter(x => x.correct).length;
    const totalQuizzes = 4; // Hardcoded or dynamic count

    // Stats Update
    document.getElementById('stat-interactions').textContent = state.analytics.interactions;
    document.getElementById('stat-success').textContent = Math.round((correctCount/totalQuizzes)*100) + "%";
    document.getElementById('stat-unit').textContent = state.unitScore + "/5";

    new Chart(ctxTime, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Sayfada Kalma (sn)',
                data: dataTime,
                backgroundColor: '#2563eb'
            }]
        }
    });

    new Chart(ctxScore, {
        type: 'doughnut',
        data: {
            labels: ['Doğru', 'Kalan'],
            datasets: [{
                data: [correctCount, totalQuizzes - correctCount],
                backgroundColor: ['#22c55e', '#cbd5e1']
            }]
        }
    });
}

// Start
window.onload = init;
