const SUBJECT_CATALOG = [
    { code: 'FIS', name: 'Fisika', category: 'IPA_MTK', totalIndicators: 23, batch: 'Kloter 1 (bank_ipa_mtk.js)' },
    { code: 'KIM', name: 'Kimia', category: 'IPA_MTK', totalIndicators: 25, batch: 'Kloter 1 (bank_ipa_mtk.js)' },
    { code: 'BIO', name: 'Biologi', category: 'IPA_MTK', totalIndicators: 24, batch: 'Kloter 1 (bank_ipa_mtk.js)' },
    { code: 'MTK', name: 'Matematika', category: 'IPA_MTK', totalIndicators: 20, batch: 'Kloter 1 (bank_ipa_mtk.js)' },
    { code: 'BIN', name: 'Bahasa Indonesia', category: 'BAHASA', totalIndicators: 30, batch: 'Kloter 2 (bank_bahasa.js)' },
    { code: 'BIG', name: 'Bahasa Inggris', category: 'BAHASA', totalIndicators: 35, batch: 'Kloter 2 (bank_bahasa.js)' },
    { code: 'BAR', name: 'Bahasa Arab', category: 'BAHASA', totalIndicators: 30, batch: 'Kloter 2 (bank_bahasa.js)' },
    { code: 'SOS', name: 'Sosiologi', category: 'IPS_PPKN', totalIndicators: 30, batch: 'Kloter 3 (bank_ips.js)' },
    { code: 'EKO', name: 'Ekonomi', category: 'IPS_PPKN', totalIndicators: 30, batch: 'Kloter 3 (bank_ips.js)' },
    { code: 'SJE', name: 'Sejarah Indonesia', category: 'IPS_PPKN', totalIndicators: 30, batch: 'Kloter 3 (bank_ips.js)' },
    { code: 'GEO', name: 'Geografi', category: 'IPS_PPKN', totalIndicators: 33, batch: 'Kloter 3 (bank_ips.js)' },
    { code: 'PPC', name: 'Pendidikan Pancasila', category: 'IPS_PPKN', totalIndicators: 30, batch: 'Kloter 3 (bank_ips.js)' },
    { code: 'FQH', name: 'Fikih', category: 'PAI', totalIndicators: 42, batch: 'Kloter 4 (bank_pai.js)' },
    { code: 'SKI', name: 'Sejarah Kebudayaan Islam', category: 'PAI', totalIndicators: 35, batch: 'Kloter 4 (bank_pai.js)' },
    { code: 'AAK', name: 'Akidah Akhlak', category: 'PAI', totalIndicators: 30, batch: 'Kloter 4 (bank_pai.js)' },
    { code: 'AQH', name: "Al-Qur'an Hadis", category: 'PAI', totalIndicators: 35, batch: 'Kloter 4 (bank_pai.js)' }
];

let currentCategory = 'ALL';
let activeSubject = null;
let shuffleBag = [];
let currentQuestion = null;
let isAnswered = false;
let userPGKSelection = new Set();
let userBSSelection = {};

const STORAGE_KEY = 'asas_m2kk_progress_v1';
let progressData = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');

function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progressData));
    updateGlobalStats();
}

function getSubjectStats(code) {
    if (!progressData[code]) {
        progressData[code] = { correct: 0, wrong: 0, masteredIds: [] };
    }
    return progressData[code];
}

function updateGlobalStats() {
    const loadedSubjects = SUBJECT_CATALOG.filter(s => Array.isArray(window.QUIZ_BANK[s.code]) && window.QUIZ_BANK[s.code].length > 0);
    document.getElementById('global-loaded-count').textContent = `${loadedSubjects.length} / 16`;

    let totalAnswered = 0;
    Object.values(progressData).forEach(st => {
        totalAnswered += (st.correct || 0) + (st.wrong || 0);
    });
    document.getElementById('global-answered-count').textContent = totalAnswered;
}

function resetAllProgress() {
    if (!confirm('Reset seluruh skor latihan di semua mata pelajaran?')) return;
    progressData = {};
    saveProgress();
    renderSubjectsGrid();
    if (activeSubject) updateScoreboard();
}

function filterSubjects(cat, btn) {
    currentCategory = cat;
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderSubjectsGrid();
}

function renderSubjectsGrid() {
    const grid = document.getElementById('subjects-grid');
    grid.innerHTML = '';

    const list = currentCategory === 'ALL'
        ? SUBJECT_CATALOG
        : SUBJECT_CATALOG.filter(s => s.category === currentCategory);

    list.forEach(subj => {
        const bank = window.QUIZ_BANK[subj.code] || [];
        const isReady = bank.length > 0;
        const stats = getSubjectStats(subj.code);
        const pct = isReady ? Math.min(100, Math.round((stats.masteredIds.length / bank.length) * 100)) : 0;

        const card = document.createElement('div');
        card.className = `subject-card ${isReady ? '' : 'pending-card'}`;
        card.innerHTML = `
            <div class="sc-top">
                <span class="code-pill">${subj.code}</span>
                <span class="status-pill ${isReady ? 'status-ready' : 'status-pending'}">
                    ${isReady ? `Siap (${bank.length} Indikator)` : subj.batch}
                </span>
            </div>
            <div class="sc-body">
                <h3>${subj.name}</h3>
                <p>Target Kisi-Kisi: ${subj.totalIndicators} Butir • Dikuasai: ${stats.masteredIds.length}/${bank.length || subj.totalIndicators} (${pct}%)</p>
                <div class="progress-track">
                    <div class="progress-fill" style="width: ${pct}%"></div>
                </div>
            </div>
            <div class="sc-actions">
                <button class="btn-primary-sm" ${isReady ? '' : 'disabled'} onclick="openSubject('${subj.code}', 'quiz')">
                    ${isReady ? 'Mulai Kuis' : 'Menunggu File'}
                </button>
                <button class="btn-secondary-sm" ${isReady ? '' : 'disabled'} onclick="openSubject('${subj.code}', 'kisikisi')">
                    Kisi-Kisi
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openSubject(code, initialTab = 'quiz') {
    const subj = SUBJECT_CATALOG.find(s => s.code === code);
    const bank = window.QUIZ_BANK[code] || [];
    if (!subj || bank.length === 0) return;

    activeSubject = subj;
    document.getElementById('home-view').classList.add('hidden');
    document.getElementById('workspace-view').classList.remove('hidden');

    document.getElementById('ws-code-badge').textContent = subj.code;
    document.getElementById('ws-title').textContent = subj.name;
    document.getElementById('ws-meta').textContent = `${bank.length} Indikator Kisi-Kisi Aktif (PG, PG Kompleks, & Benar-Salah)`;

    // Isi dropdown nomor indikator
    const indSelect = document.getElementById('filter-indicator');
    indSelect.innerHTML = '<option value="ALL">Acak Semua Indikator (Anti-Ulang)</option>';
    bank.forEach((q, idx) => {
        const opt = document.createElement('option');
        opt.value = q.id;
        opt.textContent = `No. ${q.no} [${q.type}] — ${q.topic}`;
        indSelect.appendChild(opt);
    });

    document.getElementById('filter-type').value = 'ALL';
    renderKisiTable();
    switchWorkspaceTab(initialTab);
    resetShuffleAndLoad();
}

function backToHome() {
    activeSubject = null;
    document.getElementById('workspace-view').classList.add('hidden');
    document.getElementById('home-view').classList.remove('hidden');
    renderSubjectsGrid();
}

function switchWorkspaceTab(tab) {
    document.getElementById('tab-quiz').classList.toggle('active', tab === 'quiz');
    document.getElementById('tab-kisikisi').classList.toggle('active', tab === 'kisikisi');
    document.getElementById('panel-quiz').classList.toggle('hidden', tab !== 'quiz');
    document.getElementById('panel-kisikisi').classList.toggle('hidden', tab !== 'kisikisi');
}

function renderKisiTable() {
    const tbody = document.getElementById('kisi-tbody');
    const bank = window.QUIZ_BANK[activeSubject.code] || [];
    const stats = getSubjectStats(activeSubject.code);

    tbody.innerHTML = bank.map(q => {
        const done = stats.masteredIds.includes(q.id);
        return `
            <tr>
                <td><strong>${q.no}</strong> ${done ? '✅' : ''}</td>
                <td><strong>${q.topic}</strong></td>
                <td>${q.indicator}</td>
                <td>${q.level}</td>
                <td><span class="k-badge k-badge-type">${q.type}</span></td>
                <td>
                    <button class="btn-primary-sm" onclick="jumpToQuestion('${q.id}')">Latih</button>
                </td>
            </tr>
        `;
    }).join('');
}

function jumpToQuestion(qId) {
    switchWorkspaceTab('quiz');
    document.getElementById('filter-type').value = 'ALL';
    document.getElementById('filter-indicator').value = qId;
    loadSpecificQuestion();
}

function getFilteredPool() {
    const bank = window.QUIZ_BANK[activeSubject.code] || [];
    const typeFilter = document.getElementById('filter-type').value;
    if (typeFilter === 'ALL') return [...bank];
    return bank.filter(q => q.type === typeFilter);
}

function resetShuffleAndLoad() {
    document.getElementById('filter-indicator').value = 'ALL';
    refillShuffleBag();
    nextQuestion();
}

function refillShuffleBag() {
    const pool = getFilteredPool();
    for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    shuffleBag = pool;
}

function loadSpecificQuestion() {
    const selectedId = document.getElementById('filter-indicator').value;
    if (selectedId === 'ALL') {
        resetShuffleAndLoad();
        return;
    }
    const bank = window.QUIZ_BANK[activeSubject.code] || [];
    const found = bank.find(q => q.id === selectedId);
    if (found) {
        currentQuestion = found;
        renderQuestionCard(found);
    }
}

function nextQuestion() {
    const selectedId = document.getElementById('filter-indicator').value;
    if (selectedId !== 'ALL') {
        document.getElementById('filter-indicator').value = 'ALL';
    }
    if (shuffleBag.length === 0) {
        refillShuffleBag();
    }
    if (shuffleBag.length === 0) {
        document.getElementById('question-box').innerHTML = '<p>Tidak ada soal untuk filter tipe ini.</p>';
        return;
    }
    currentQuestion = shuffleBag.pop();
    renderQuestionCard(currentQuestion);
}

function updateScoreboard() {
    if (!activeSubject) return;
    const stats = getSubjectStats(activeSubject.code);
    const total = stats.correct + stats.wrong;
    const acc = total > 0 ? Math.round((stats.correct / total) * 100) : 0;

    document.getElementById('sb-remaining').textContent = shuffleBag.length;
    document.getElementById('sb-correct').textContent = stats.correct;
    document.getElementById('sb-wrong').textContent = stats.wrong;
    document.getElementById('sb-acc').textContent = `${acc}%`;
}

function renderQuestionCard(q) {
    isAnswered = false;
    userPGKSelection = new Set();
    userBSSelection = {};
    updateScoreboard();

    const box = document.getElementById('question-box');
    const typeLabel = q.type === 'PG'
        ? 'Pilihan Ganda (1 Jawaban)'
        : q.type === 'PGK'
            ? 'Pilihan Ganda Kompleks (Pilih Semua yang Benar)'
            : 'Benar / Salah Majemuk';

    let bodyHTML = '';

    if (q.type === 'PG' || q.type === 'PGK') {
        const letters = ['A', 'B', 'C', 'D', 'E'];
        bodyHTML = `
            <div class="options-list">
                ${q.options.map((opt, i) => `
                    <button class="opt-item" id="opt-${i}" onclick="handleOptionClick(${i})">
                        <span class="opt-marker">${q.type === 'PGK' ? '☐' : letters[i]}</span>
                        <span>${opt}</span>
                    </button>
                `).join('')}
            </div>
        `;
    } else if (q.type === 'BS') {
        bodyHTML = `
            <table class="bs-table">
                <thead>
                    <tr>
                        <th>Pernyataan</th>
                        <th>Benar</th>
                        <th>Salah</th>
                    </tr>
                </thead>
                <tbody>
                    ${q.statements.map((st, i) => `
                        <tr id="bs-row-${i}">
                            <td class="stmt-cell">${i + 1}. ${st.text}</td>
                            <td class="choice-cell">
                                <button class="bs-radio-btn" id="bs-btn-${i}-true" onclick="handleBSClick(${i}, true)">Benar</button>
                            </td>
                            <td class="choice-cell">
                                <button class="bs-radio-btn" id="bs-btn-${i}-false" onclick="handleBSClick(${i}, false)">Salah</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }

    box.innerHTML = `
        <div class="kisi-banner">
            <div class="kisi-meta-row">
                <span class="k-badge">${activeSubject.name} • Kisi No. ${q.no}</span>
                <span class="k-badge">Materi: ${q.topic}</span>
                <span class="k-badge">Level: ${q.level}</span>
                <span class="k-badge k-badge-type">${typeLabel}</span>
            </div>
            <div class="kisi-text"><strong>Indikator Kisi-Kisi:</strong> ${q.indicator}</div>
        </div>
        ${q.stimulus ? `<div class="stimulus-box">${q.stimulus}</div>` : ''}
        <div class="q-prompt">${q.question}</div>
        ${bodyHTML}
        <div id="explanation-area" class="hidden"></div>
        <div class="q-footer">
            ${q.type !== 'PG' ? `<button id="btn-submit-multi" class="btn-action" onclick="submitMultiAnswer()">Periksa Jawaban</button>` : ''}
            <button id="btn-next-q" class="btn-action ${q.type === 'PG' ? 'hidden' : ''}" onclick="nextQuestion()">Soal Berikutnya →</button>
        </div>
    `;
}

function handleOptionClick(idx) {
    if (isAnswered) return;
    if (currentQuestion.type === 'PG') {
        gradePG(idx);
    } else if (currentQuestion.type === 'PGK') {
        const el = document.getElementById(`opt-${idx}`);
        const marker = el.querySelector('.opt-marker');
        if (userPGKSelection.has(idx)) {
            userPGKSelection.delete(idx);
            el.classList.remove('selected');
            marker.textContent = '☐';
        } else {
            userPGKSelection.add(idx);
            el.classList.add('selected');
            marker.textContent = '☑';
        }
    }
}

function handleBSClick(rowIdx, val) {
    if (isAnswered) return;
    userBSSelection[rowIdx] = val;
    document.getElementById(`bs-btn-${rowIdx}-true`).classList.toggle('active-choice', val === true);
    document.getElementById(`bs-btn-${rowIdx}-false`).classList.toggle('active-choice', val === false);
}

function gradePG(chosenIdx) {
    isAnswered = true;
    const isCorrect = chosenIdx === currentQuestion.answer;
    currentQuestion.options.forEach((_, i) => {
        const el = document.getElementById(`opt-${i}`);
        el.classList.add('locked');
        if (i === currentQuestion.answer) el.classList.add('correct');
        else if (i === chosenIdx) el.classList.add('wrong');
    });
    recordResultAndShowExplanation(isCorrect);
    document.getElementById('btn-next-q').classList.remove('hidden');
}

function submitMultiAnswer() {
    if (isAnswered) return;

    if (currentQuestion.type === 'PGK') {
        if (userPGKSelection.size === 0) {
            alert('Pilih minimal satu pernyataan yang benar terlebih dahulu.');
            return;
        }
        isAnswered = true;
        const correctSet = new Set(currentQuestion.answers);
        let isCorrect = userPGKSelection.size === correctSet.size && [...userPGKSelection].every(x => correctSet.has(x));

        currentQuestion.options.forEach((_, i) => {
            const el = document.getElementById(`opt-${i}`);
            el.classList.add('locked');
            if (correctSet.has(i)) el.classList.add('correct');
            else if (userPGKSelection.has(i)) el.classList.add('wrong');
        });

        document.getElementById('btn-submit-multi').classList.add('hidden');
        recordResultAndShowExplanation(isCorrect);
    } else if (currentQuestion.type === 'BS') {
        const totalSt = currentQuestion.statements.length;
        if (Object.keys(userBSSelection).length < totalSt) {
            alert('Lengkapi pilihan Benar atau Salah untuk semua baris pernyataan terlebih dahulu.');
            return;
        }
        isAnswered = true;
        let allMatch = true;
        currentQuestion.statements.forEach((st, i) => {
            const row = document.getElementById(`bs-row-${i}`);
            const match = userBSSelection[i] === st.answer;
            if (!match) allMatch = false;
            row.classList.add(match ? 'bs-row-correct' : 'bs-row-wrong');
        });

        document.getElementById('btn-submit-multi').classList.add('hidden');
        recordResultAndShowExplanation(allMatch);
    }
}

function recordResultAndShowExplanation(isCorrect) {
    const stats = getSubjectStats(activeSubject.code);
    if (isCorrect) {
        stats.correct += 1;
        if (!stats.masteredIds.includes(currentQuestion.id)) {
            stats.masteredIds.push(currentQuestion.id);
        }
    } else {
        stats.wrong += 1;
    }
    saveProgress();
    updateScoreboard();
    renderKisiTable();

    const expArea = document.getElementById('explanation-area');
    expArea.className = `explanation-panel ${isCorrect ? '' : 'is-wrong'}`;
    expArea.innerHTML = `
        <h4>${isCorrect ? '✅ Jawaban Tepat!' : '❌ Belum Tepat — Perhatikan Pembahasan:'}</h4>
        <p>${currentQuestion.explanation}</p>
    `;
}

// Inisialisasi awal
updateGlobalStats();
renderSubjectsGrid();