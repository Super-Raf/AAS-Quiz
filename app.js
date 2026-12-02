/* ==========================================================================
   ASAS MASTERY STUDIO v2.2 — CORE APPLICATION LOGIC (app.js)
   Sinkron 100% dengan index.html, style.css, & Auto-Inject Kisi-Kisi Resmi
   ========================================================================== */

(function () {
    'use strict';

    // 1. METADATA RESMI 16 MATA PELAJARAN KELAS X (TOTAL 482 INDIKATOR)
    const SUBJECT_CATALOG = [
        // Cluster SAINTEK & MTK (92 Indikator — SUDAH DI-UPGRADE KLOTER 1)
        { code: 'FIS', name: 'Fisika', cluster: 'SAINTEK', clusterLabel: 'Saintek & Mtk', expectedCount: 23, desc: 'Pengukuran, Vektor, Kinematika Lurus, Parabola & Melingkar' },
        { code: 'KIM', name: 'Kimia', cluster: 'SAINTEK', clusterLabel: 'Saintek & Mtk', expectedCount: 25, desc: 'Hakikat Ilmu Kimia, Keselamatan Lab, Struktur Atom, Bilangan Kuantum & SPU' },
        { code: 'BIO', name: 'Biologi', cluster: 'SAINTEK', clusterLabel: 'Saintek & Mtk', expectedCount: 24, desc: 'Keanekaragaman Hayati, Virus, Bakteri & Ekosistem' },
        { code: 'MTK', name: 'Matematika', cluster: 'SAINTEK', clusterLabel: 'Saintek & Mtk', expectedCount: 20, desc: 'Eksponen, Logaritma, Pertumbuhan/Peluruhan & Trigonometri' },

        // Cluster IPS & PANCASILA (153 Indikator)
        { code: 'SOS', name: 'Sosiologi', cluster: 'IPS', clusterLabel: 'Sosial & Pancasila', expectedCount: 30, desc: 'Paradigma Sosiologi, Tindakan, Interaksi & Gejala Sosial' },
        { code: 'EKO', name: 'Ekonomi', cluster: 'IPS', clusterLabel: 'Sosial & Pancasila', expectedCount: 30, desc: 'Kelangkaan, Biaya Peluang, Sistem Ekonomi & Keseimbangan Pasar' },
        { code: 'SJE', name: 'Sejarah', cluster: 'IPS', clusterLabel: 'Sosial & Pancasila', expectedCount: 33, desc: 'Konsep Berpikir Sejarah, Historiografi & Peradaban Awal Nusantara' },
        { code: 'GEO', name: 'Geografi', cluster: 'IPS', clusterLabel: 'Sosial & Pancasila', expectedCount: 30, desc: 'Konsep Esensial, Pendekatan, Prinsip Geografi & Pemetaan Dasar' },
        { code: 'PPC', name: 'Pendidikan Pancasila', cluster: 'IPS', clusterLabel: 'Sosial & Pancasila', expectedCount: 30, desc: 'Perumusan Pancasila, UUD NRI 1945 & Norma Konstitusional' },

        // Cluster BAHASA & SASTRA (95 Indikator)
        { code: 'IND', name: 'Bahasa Indonesia', cluster: 'BAHASA', clusterLabel: 'Bahasa & Sastra', expectedCount: 35, desc: 'Teks LHO, Anekdot, Hikayat & Kaidah Kebahasaan Analitis' },
        { code: 'ING', name: 'Bahasa Inggris', cluster: 'BAHASA', clusterLabel: 'Bahasa & Sastra', expectedCount: 30, desc: 'Descriptive, Recount, Narrative Text & Reading Comprehension' },
        { code: 'ARB', name: 'Bahasa Arab', cluster: 'BAHASA', clusterLabel: 'Bahasa & Sastra', expectedCount: 30, desc: 'At-Ta’aruf, Al-Usrah, Al-Madrasah, Isim, Fi’il & Harf' },

        // Cluster RUMPUN PAI (142 Indikator)
        { code: 'FQH', name: 'Fikih', cluster: 'PAI', clusterLabel: 'Rumpun PAI', expectedCount: 35, desc: 'Konsep Fikih, Thaharah, Salat Jamaah, Safar & Pengurusan Jenazah' },
        { code: 'SKI', name: 'Sejarah Kebudayaan Islam', cluster: 'PAI', clusterLabel: 'Rumpun PAI', expectedCount: 35, desc: 'Peradaban Arab Pra-Islam, Dakwah Makkah-Madinah & Khulafaur Rasyidin' },
        { code: 'AAK', name: 'Akidah Akhlak', cluster: 'PAI', clusterLabel: 'Rumpun PAI', expectedCount: 37, desc: 'Sifat Wajib/Mustahil Allah, Asmaul Husna, Akhlak Terpuji & Tercela' },
        { code: 'AQH', name: 'Al-Qur’an Hadis', cluster: 'PAI', clusterLabel: 'Rumpun PAI', expectedCount: 35, desc: 'Sejarah Turunnya Al-Qur’an, Kemukjizatan, Sanad-Matan & Hadis Shahih' }
    ];

    const STORAGE_KEY = 'asas_mastery_progress_v2';
    const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

    // 2. STATE APLIKASI
    const state = {
        subjects: [],
        activeCategory: 'ALL',
        searchQuery: '',
        currentSubjectCode: null,
        filterMode: 'all', // 'all' | 'unanswered' | 'wrong'
        filteredIndices: [],
        currentPointer: 0,
        draftSelection: null,
        progress: loadProgress(),
        timerInterval: null,
        elapsedSeconds: 0
    };

    // 3. HELPER PENYIMPANAN & NORMALISASI DATA SOAL
    function loadProgress() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : {};
        } catch (e) {
            return {};
        }
    }

    function saveProgress() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
        } catch (e) {
            console.warn('Gagal menyimpan progres ke localStorage:', e);
        }
    }

    function getSubjectProgress(code) {
        if (!state.progress[code]) {
            state.progress[code] = {
                records: {},
                flagged: {},
                timeSpent: 0
            };
        }
        return state.progress[code];
    }
function seededShuffle(array, seedStr) {
        const arr = [...array];
        let hash = 2166136261;
        for (let i = 0; i < seedStr.length; i++) {
            hash ^= seedStr.charCodeAt(i);
            hash = Math.imul(hash, 16777619);
        }
        for (let i = arr.length - 1; i > 0; i--) {
            hash ^= hash << 13;
            hash ^= hash >>> 17;
            hash ^= hash << 5;
            const j = (hash >>> 0) % (i + 1);
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }
    function normalizeQuestion(rawQ, subjectCode, idx) {
        const qId = rawQ.id || `${subjectCode}-${idx + 1}`;
        const rawType = String(rawQ.type || 'PG').toUpperCase();
        const type = rawType === 'PGK' ? 'PGX' : rawType;

        let normalizedOptions = [];
        if (Array.isArray(rawQ.options)) {
            normalizedOptions = rawQ.options.map((opt, i) => {
                if (typeof opt === 'object' && opt !== null) {
                    return {
                        key: String(opt.key || LETTERS[i]).toUpperCase(),
                        text: String(opt.text ?? opt.label ?? '')
                    };
                }
                return {
                    key: LETTERS[i],
                    text: String(opt)
                };
            });
        } else if (rawQ.options && typeof rawQ.options === 'object') {
            normalizedOptions = Object.keys(rawQ.options).map((k) => ({
                key: String(k).toUpperCase(),
                text: String(rawQ.options[k])
            }));
        }

        let normalizedAnswer = null;
        if (type === 'PG' && rawQ.answer !== undefined && rawQ.answer !== null) {
            if (typeof rawQ.answer === 'number') {
                normalizedAnswer = LETTERS[rawQ.answer] || 'A';
            } else {
                normalizedAnswer = String(rawQ.answer).trim().toUpperCase();
            }
        }

        let normalizedAnswers = [];
        if (type === 'PGX') {
            const srcAns = Array.isArray(rawQ.answers)
                ? rawQ.answers
                : Array.isArray(rawQ.answer)
                ? rawQ.answer
                : [];
            normalizedAnswers = srcAns
                .map((item) => (typeof item === 'number' ? LETTERS[item] : String(item).trim().toUpperCase()))
                .filter(Boolean)
                .sort();
        }

        let normalizedStatements = [];
        if (type === 'BS') {
            const rawStmts = Array.isArray(rawQ.statements) ? rawQ.statements : [];
            const fallbackAns = Array.isArray(rawQ.answers) ? rawQ.answers : [];
            normalizedStatements = rawStmts.map((st, i) => {
                if (typeof st === 'object' && st !== null) {
                    const ansVal = st.answer !== undefined ? st.answer : st.correct;
                    return {
                        text: String(st.text ?? st.statement ?? ''),
                        answer: normalizeBooleanAnswer(ansVal)
                    };
                }
                return {
                    text: String(st),
                    answer: normalizeBooleanAnswer(fallbackAns[i])
                };
            });
        }

        return {
            id: qId,
            no: rawQ.no || idx + 1,
            topic: rawQ.topic || '',
            level: String(rawQ.level || 'C3').toUpperCase(),
            type,
            indicator: rawQ.indicator || rawQ.kisi || '',
            stimulus: rawQ.stimulus || '',
            question: rawQ.question || '',
            options: normalizedOptions,
            answer: normalizedAnswer,
            answers: normalizedAnswers,
            statements: normalizedStatements,
            explanation: rawQ.explanation || 'Pembahasan belum tersedia untuk butir soal ini.'
        };
    }

    function normalizeBooleanAnswer(val) {
        if (typeof val === 'boolean') return val;
        const str = String(val).trim().toUpperCase();
        return str === 'TRUE' || str === 'B' || str === 'BENAR' || str === '1';
    }

    function buildSubjectRegistry() {
        const bank = window.QUIZ_BANK || {};
        state.subjects = SUBJECT_CATALOG.map((meta) => {
            const entry = bank[meta.code];
            let rawQuestions = [];
            if (Array.isArray(entry)) {
                rawQuestions = entry;
            } else if (entry && Array.isArray(entry.questions)) {
                rawQuestions = entry.questions;
            }

            const questions = rawQuestions.map((q, idx) => normalizeQuestion(q, meta.code, idx));
            return {
                ...meta,
                title: (entry && (entry.title || entry.name)) || meta.name,
                questions,
                isLoaded: questions.length > 0
            };
        });
    }

    // 4. FORMAT TEKS & MATHJAX RENDERER
    function formatRichText(text) {
        if (!text) return '';
        const str = String(text).trim();
        if (/<(p|table|ul|ol|div|blockquote|pre)\b/i.test(str)) {
            return str;
        }
        return str
            .split(/\n{2,}/)
            .map((para) => `<p>${para.replace(/\n/g, '<br>')}</p>`)
            .join('');
    }

    function typesetMath(container) {
        if (!container) return;
        if (window.MathJax && typeof window.MathJax.typesetPromise === 'function') {
            if (typeof window.MathJax.typesetClear === 'function') {
                window.MathJax.typesetClear([container]);
            }
            window.MathJax.typesetPromise([container]).catch(() => {});
        }
    }

    function formatDuration(totalSec) {
        const mins = Math.floor(totalSec / 60);
        const secs = totalSec % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    // 5. NAVIGASI ANTAR-VIEW
    function switchView(viewName) {
        const views = {
            dashboard: document.getElementById('dashboard-view'),
            quiz: document.getElementById('quiz-view'),
            result: document.getElementById('result-view')
        };

        Object.entries(views).forEach(([key, el]) => {
            if (!el) return;
            if (key === viewName) {
                el.classList.remove('hidden');
                el.classList.add('active');
            } else {
                el.classList.add('hidden');
                el.classList.remove('active');
            }
        });

        if (viewName !== 'quiz') {
            stopTimer();
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // 6. DASHBOARD RENDERING & GLOBAL METRICS
    function updateGlobalMetrics() {
        let totalIndicators = 0;
        let totalAttempted = 0;
        let totalCorrect = 0;

        state.subjects.forEach((subj) => {
            const count = subj.isLoaded ? subj.questions.length : subj.expectedCount;
            totalIndicators += count;

            const prog = getSubjectProgress(subj.code);
            const recs = Object.values(prog.records);
            totalAttempted += recs.length;
            totalCorrect += recs.filter((r) => r.isCorrect).length;
        });

        const accuracy = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

        const elGlobalPill = document.getElementById('global-progress-text');
        const elTotal = document.getElementById('metric-total');
        const elCorrect = document.getElementById('metric-correct');
        const elAttempted = document.getElementById('metric-attempted');
        const elAccuracy = document.getElementById('metric-accuracy');

        if (elGlobalPill) elGlobalPill.textContent = `${totalAttempted} / ${totalIndicators} Selesai`;
        if (elTotal) elTotal.textContent = String(totalIndicators);
        if (elCorrect) elCorrect.textContent = String(totalCorrect);
        if (elAttempted) elAttempted.textContent = `Dari ${totalAttempted} percobaan`;
        if (elAccuracy) elAccuracy.textContent = `${accuracy}%`;
    }

    function renderDashboard() {
        updateGlobalMetrics();

        const grid = document.getElementById('subject-grid');
        if (!grid) return;

        const query = state.searchQuery.trim().toLowerCase();
        const filteredSubjects = state.subjects.filter((subj) => {
            const matchCat = state.activeCategory === 'ALL' || subj.cluster === state.activeCategory;
            const matchQuery =
                !query ||
                subj.title.toLowerCase().includes(query) ||
                subj.code.toLowerCase().includes(query) ||
                subj.desc.toLowerCase().includes(query);
            return matchCat && matchQuery;
        });

        if (filteredSubjects.length === 0) {
            grid.innerHTML = `
                <div class="metric-card" style="grid-column: 1 / -1; text-align: center; padding: 32px;">
                    <strong>Tidak ada mata pelajaran yang cocok dengan pencarian "${escapeHtml(state.searchQuery)}".</strong>
                    <span class="metric-foot" style="margin-top: 6px;">Coba kata kunci lain atau pilih tab "Semua Mapel (16)".</span>
                </div>
            `;
            return;
        }

        grid.innerHTML = filteredSubjects
            .map((subj) => {
                const totalQ = subj.isLoaded ? subj.questions.length : subj.expectedCount;
                const prog = getSubjectProgress(subj.code);
                const recs = Object.values(prog.records);
                const doneCount = recs.length;
                const correctCount = recs.filter((r) => r.isCorrect).length;
                const pctDone = totalQ > 0 ? Math.min(100, Math.round((doneCount / totalQ) * 100)) : 0;
                const pctAcc = doneCount > 0 ? Math.round((correctCount / doneCount) * 100) : 0;

                const statusLabel = subj.isLoaded
                    ? `${doneCount} / ${totalQ} Selesai`
                    : `${totalQ} Indikator (Menunggu File)`;

                const rightMeta = doneCount > 0 ? `Akurasi ${pctAcc}%` : subj.isLoaded ? 'Siap Dikerjakan' : 'Belum Dimuat';

                return `
                    <article class="subject-card" data-subject="${subj.code}" role="button" tabindex="0">
                        <div>
                            <div class="subject-card-top">
                                <span class="subject-code">${subj.code}</span>
                                <span class="subject-cluster-tag">${subj.clusterLabel}</span>
                            </div>
                            <h3>${escapeHtml(subj.title)}</h3>
                            <p>${escapeHtml(subj.desc)}</p>
                        </div>

                        <div class="subject-progress-wrap">
                            <div class="subject-progress-meta">
                                <span>${statusLabel}</span>
                                <span>${rightMeta}</span>
                            </div>
                            <div class="mini-progress-bar">
                                <div class="mini-progress-fill" style="width: ${pctDone}%;"></div>
                            </div>
                        </div>
                    </article>
                `;
            })
            .join('');

        grid.querySelectorAll('.subject-card').forEach((card) => {
            const openHandler = () => {
                const code = card.getAttribute('data-subject');
                openSubjectQuiz(code);
            };
            card.addEventListener('click', openHandler);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openHandler();
                }
            });
        });
    }

    // 7. TIMER SESI LATIHAN
    function startTimer(subjectCode) {
        stopTimer();
        const prog = getSubjectProgress(subjectCode);
        state.elapsedSeconds = prog.timeSpent || 0;
        const timerEl = document.getElementById('quiz-timer');
        if (timerEl) timerEl.textContent = formatDuration(state.elapsedSeconds);

        state.timerInterval = setInterval(() => {
            state.elapsedSeconds += 1;
            prog.timeSpent = state.elapsedSeconds;
            if (timerEl) timerEl.textContent = formatDuration(state.elapsedSeconds);
            if (state.elapsedSeconds % 5 === 0) {
                saveProgress();
            }
        }, 1000);
    }

    function stopTimer() {
        if (state.timerInterval) {
            clearInterval(state.timerInterval);
            state.timerInterval = null;
        }
        saveProgress();
    }

    // 8. ARENA PENGERJAAN SOAL (QUIZ VIEW)
    function openSubjectQuiz(code, initialFilterMode = 'all') {
        const subj = state.subjects.find((s) => s.code === code);
        if (!subj) return;

        if (!subj.isLoaded || subj.questions.length === 0) {
            alert(`Bank soal untuk ${subj.title} (${subj.code}) belum dimuat. Pastikan file bank soal terkait sudah terpasang di folder proyek.`);
            return;
        }

        state.currentSubjectCode = code;
        state.filterMode = initialFilterMode;
        syncFilterPillUI();

        document.getElementById('quiz-subject-code').textContent = subj.code;
        document.getElementById('quiz-subject-title').textContent = subj.title;

        recomputeFilteredIndices(true);
        startTimer(code);
        switchView('quiz');
        renderCurrentQuestion();
    }

    function syncFilterPillUI() {
        document.querySelectorAll('#quiz-filter-mode .mini-pill').forEach((btn) => {
            btn.classList.toggle('active', btn.getAttribute('data-mode') === state.filterMode);
        });
    }

    function recomputeFilteredIndices(jumpToFirstUnanswered = false) {
        const subj = state.subjects.find((s) => s.code === state.currentSubjectCode);
        if (!subj) return;

        const prog = getSubjectProgress(subj.code);
        const allIndices = subj.questions.map((_, i) => i);

        if (state.filterMode === 'unanswered') {
            state.filteredIndices = allIndices.filter((i) => !prog.records[subj.questions[i].id]);
        } else if (state.filterMode === 'wrong') {
            state.filteredIndices = allIndices.filter((i) => {
                const rec = prog.records[subj.questions[i].id];
                return rec && !rec.isCorrect;
            });
        } else {
            state.filteredIndices = allIndices;
        }

        if (state.filteredIndices.length === 0) {
            state.currentPointer = 0;
            return;
        }

        if (jumpToFirstUnanswered && state.filterMode === 'all') {
            const firstUnansweredPtr = state.filteredIndices.findIndex(
                (qIdx) => !prog.records[subj.questions[qIdx].id]
            );
            state.currentPointer = firstUnansweredPtr >= 0 ? firstUnansweredPtr : 0;
        } else {
            state.currentPointer = Math.min(state.currentPointer, state.filteredIndices.length - 1);
        }
    }

    function renderCurrentQuestion() {
        const subj = state.subjects.find((s) => s.code === state.currentSubjectCode);
        if (!subj) return;

        const prog = getSubjectProgress(subj.code);
        const totalAll = subj.questions.length;
        const doneAll = Object.keys(prog.records).length;
        const progressPct = totalAll > 0 ? Math.round((doneAll / totalAll) * 100) : 0;

        const progressBar = document.getElementById('quiz-progress-bar');
        if (progressBar) progressBar.style.width = `${progressPct}%`;

        renderNavigatorGrid(subj, prog);

        const workspace = document.getElementById('quiz-workspace');
        const stimulusPane = document.getElementById('stimulus-pane');
        const optionsContainer = document.getElementById('options-container');
        const explanationBox = document.getElementById('explanation-box');
        const instructionEl = document.getElementById('question-instruction');

        if (state.filteredIndices.length === 0) {
            workspace.classList.add('no-stimulus');
            stimulusPane.classList.add('hidden');
            document.getElementById('question-number-label').textContent = 'Filter Kosong';
            document.getElementById('question-level-badge').textContent = '-';
            document.getElementById('question-type-badge').textContent = 'Info';
            const inlineKisiEl = document.getElementById('question-inline-kisi-text');
            if (inlineKisiEl) inlineKisiEl.textContent = '-';
            document.getElementById('question-text').innerHTML =
                state.filterMode === 'wrong'
                    ? 'Tidak ada soal dengan jawaban salah pada mata pelajaran ini.'
                    : 'Semua soal pada mata pelajaran ini sudah terjawab!';
            instructionEl.classList.add('hidden');
            optionsContainer.innerHTML = `
                <button type="button" class="btn-primary" id="btn-back-all-mode">
                    Tampilkan Semua Soal (${totalAll})
                </button>
            `;
            document.getElementById('btn-back-all-mode')?.addEventListener('click', () => {
                state.filterMode = 'all';
                syncFilterPillUI();
                recomputeFilteredIndices(false);
                renderCurrentQuestion();
            });
            explanationBox.classList.add('hidden');
            return;
        }

        const realIndex = state.filteredIndices[state.currentPointer];
        const q = subj.questions[realIndex];
        const savedRecord = prog.records[q.id] || null;
        const isLocked = Boolean(savedRecord);

        if (isLocked) {
            state.draftSelection = JSON.parse(JSON.stringify(savedRecord.userAnswer));
        } else if (q.type === 'PGX') {
            state.draftSelection = [];
        } else if (q.type === 'BS') {
            state.draftSelection = new Array(q.statements.length).fill(null);
        } else {
            state.draftSelection = null;
        }

        const kisiDescription = q.indicator
            ? q.indicator
            : `${q.topic || 'Materi'} (File kloter mapel ini belum di-upgrade)`;

        // Render Stimulus Pane (Kiri)
        const hasStimulus = Boolean(q.stimulus && q.stimulus.trim().length > 0);
        if (hasStimulus) {
            workspace.classList.remove('no-stimulus');
            stimulusPane.classList.remove('hidden');
            document.getElementById('question-indicator-badge').textContent = q.id;
            document.getElementById('question-indicator-text').textContent =
                `Indikator Kisi-Kisi: ${kisiDescription}`;
            document.getElementById('question-stimulus').innerHTML = formatRichText(q.stimulus);
        } else {
            workspace.classList.add('no-stimulus');
            stimulusPane.classList.add('hidden');
        }

        // Metadata Soal (Kanan) + Auto-Inject Kisi-Kisi di Sebelah Nomor & Level
        document.getElementById('question-number-label').textContent =
            `Soal ${realIndex + 1} dari ${totalAll}` +
            (state.filterMode !== 'all' ? ` (Filter: ${state.currentPointer + 1}/${state.filteredIndices.length})` : '');
        document.getElementById('question-level-badge').textContent = q.level;
        document.getElementById('question-type-badge').textContent =
            q.type === 'PGX' ? 'PG Kompleks' : q.type === 'BS' ? 'Benar / Salah' : 'Pilihan Ganda';

        const metaRow = document.querySelector('.question-meta-row');
        let inlineKisiBox = document.getElementById('question-inline-kisi');
        if (!inlineKisiBox && metaRow) {
            inlineKisiBox = document.createElement('div');
            inlineKisiBox.id = 'question-inline-kisi';
            inlineKisiBox.className = 'badge-kisi';
            metaRow.appendChild(inlineKisiBox);
        }
        if (inlineKisiBox) {
            inlineKisiBox.innerHTML = `<strong>Kisi-Kisi:</strong> <span id="question-inline-kisi-text">${escapeHtml(kisiDescription)}</span>`;
        }

        document.getElementById('question-text').innerHTML = formatRichText(q.question);

        // Instruksi khusus tipe soal
        if (q.type === 'PGX') {
            instructionEl.textContent = 'Pilih lebih dari satu jawaban yang benar, lalu klik "Kunci & Cek Jawaban".';
            instructionEl.classList.remove('hidden');
        } else if (q.type === 'BS') {
            instructionEl.textContent = 'Tentukan nilai Benar (B) atau Salah (S) untuk setiap pernyataan di bawah ini.';
            instructionEl.classList.remove('hidden');
        } else {
            instructionEl.classList.add('hidden');
            instructionEl.textContent = '';
        }

        if (q.type === 'BS') {
            renderBSOptions(q, savedRecord);
        } else {
            renderChoiceOptions(q, savedRecord);
        }

        const flagBtn = document.getElementById('btn-flag-question');
        if (flagBtn) {
            const isFlagged = Boolean(prog.flagged[q.id]);
            flagBtn.innerHTML = isFlagged ? '&#9873; Ditandai Ragu' : '&#9873; Ragu-ragu';
        }

        const checkBtn = document.getElementById('btn-check-answer');
        if (checkBtn) {
            checkBtn.disabled = isLocked;
            checkBtn.style.opacity = isLocked ? '0.55' : '1';
            checkBtn.textContent = isLocked ? 'Jawaban Terkunci' : 'Kunci & Cek Jawaban';
        }

        const nextBtn = document.getElementById('btn-next-question');
        if (nextBtn) {
            const isLastInView = state.currentPointer >= state.filteredIndices.length - 1;
            nextBtn.innerHTML = isLastInView ? 'Lihat Ringkasan &rarr;' : 'Selanjutnya &rarr;';
        }

        if (isLocked) {
            showExplanation(q, savedRecord);
        } else {
            explanationBox.classList.add('hidden');
        }

        typesetMath(workspace);
    }

    function renderChoiceOptions(q, savedRecord) {
        const container = document.getElementById('options-container');
        const isLocked = Boolean(savedRecord);

        container.innerHTML = q.options
            .map((opt) => {
                let classes = ['option-item'];
                if (isLocked) {
                    classes.push('locked');
                    if (q.type === 'PG') {
                        if (opt.key === q.answer) classes.push('correct');
                        else if (opt.key === savedRecord.userAnswer && !savedRecord.isCorrect) classes.push('wrong');
                    } else if (q.type === 'PGX') {
                        const userArr = Array.isArray(savedRecord.userAnswer) ? savedRecord.userAnswer : [];
                        const isKey = q.answers.includes(opt.key);
                        const isPicked = userArr.includes(opt.key);
                        if (isKey) classes.push('correct');
                        else if (isPicked && !isKey) classes.push('wrong');
                    }
                } else {
                    if (q.type === 'PG' && state.draftSelection === opt.key) {
                        classes.push('selected');
                    } else if (q.type === 'PGX' && Array.isArray(state.draftSelection) && state.draftSelection.includes(opt.key)) {
                        classes.push('selected');
                    }
                }

                return `
                    <div class="${classes.join(' ')}" data-key="${opt.key}" role="button" tabindex="0">
                        <span class="option-key">${opt.key}</span>
                        <div class="option-text">${opt.text}</div>
                    </div>
                `;
            })
            .join('');

        if (!isLocked) {
            container.querySelectorAll('.option-item').forEach((item) => {
                const selectHandler = () => {
                    const key = item.getAttribute('data-key');
                    if (q.type === 'PG') {
                        state.draftSelection = key;
                    } else if (q.type === 'PGX') {
                        const idx = state.draftSelection.indexOf(key);
                        if (idx >= 0) state.draftSelection.splice(idx, 1);
                        else state.draftSelection.push(key);
                        state.draftSelection.sort();
                    }
                    renderChoiceOptions(q, null);
                    typesetMath(container);
                };
                item.addEventListener('click', selectHandler);
                item.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        selectHandler();
                    }
                });
            });
        }
    }

    function renderBSOptions(q, savedRecord) {
        const container = document.getElementById('options-container');
        const isLocked = Boolean(savedRecord);
        const currentAnswers = isLocked ? savedRecord.userAnswer : state.draftSelection;

        const rowsHtml = q.statements
            .map((st, idx) => {
                const picked = currentAnswers[idx];
                let rowClass = '';
                if (isLocked) {
                    rowClass = picked === st.answer ? 'bs-row-correct' : 'bs-row-wrong';
                }

                const bActive = picked === true ? 'active' : '';
                const sActive = picked === false ? 'active' : '';
                const disabledAttr = isLocked ? 'disabled' : '';

                const keyBadge = isLocked
                    ? `<div style="margin-top:4px;font-size:0.75rem;font-family:var(--font-mono);color:var(--text-muted);">Kunci: ${st.answer ? 'Benar' : 'Salah'}</div>`
                    : '';

                return `
                    <tr class="${rowClass}">
                        <td>
                            <div>${st.text}</div>
                            ${keyBadge}
                        </td>
                        <td class="bs-choice-cell">
                            <button type="button" class="bs-btn ${bActive}" data-row="${idx}" data-val="true" ${disabledAttr}>B</button>
                        </td>
                        <td class="bs-choice-cell">
                            <button type="button" class="bs-btn ${sActive}" data-row="${idx}" data-val="false" ${disabledAttr}>S</button>
                        </td>
                    </tr>
                `;
            })
            .join('');

        container.innerHTML = `
            <table class="bs-table">
                <thead>
                    <tr>
                        <th>Pernyataan Analisis</th>
                        <th class="bs-choice-cell">Benar</th>
                        <th class="bs-choice-cell">Salah</th>
                    </tr>
                </thead>
                <tbody>
                    ${rowsHtml}
                </tbody>
            </table>
        `;

        if (!isLocked) {
            container.querySelectorAll('.bs-btn').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const rowIdx = parseInt(btn.getAttribute('data-row'), 10);
                    const val = btn.getAttribute('data-val') === 'true';
                    state.draftSelection[rowIdx] = val;
                    renderBSOptions(q, null);
                    typesetMath(container);
                });
            });
        }
    }

    // 9. EVALUASI JAWABAN & PEMBAHASAN
    function checkCurrentAnswer() {
        const subj = state.subjects.find((s) => s.code === state.currentSubjectCode);
        if (!subj || state.filteredIndices.length === 0) return;

        const realIndex = state.filteredIndices[state.currentPointer];
        const q = subj.questions[realIndex];
        const prog = getSubjectProgress(subj.code);
        if (prog.records[q.id]) return;

        const instructionEl = document.getElementById('question-instruction');

        if (q.type === 'PG' && !state.draftSelection) {
            instructionEl.textContent = 'Pilih salah satu opsi (A–E) terlebih dahulu sebelum mengunci jawaban.';
            instructionEl.classList.remove('hidden');
            return;
        }
        if (q.type === 'PGX' && (!Array.isArray(state.draftSelection) || state.draftSelection.length === 0)) {
            instructionEl.textContent = 'Pilih minimal satu opsi jawaban sebelum mengunci jawaban.';
            instructionEl.classList.remove('hidden');
            return;
        }
        if (q.type === 'BS' && (!Array.isArray(state.draftSelection) || state.draftSelection.some((v) => v === null))) {
            instructionEl.textContent = 'Lengkapi pilihan Benar (B) atau Salah (S) pada seluruh baris pernyataan.';
            instructionEl.classList.remove('hidden');
            return;
        }

        let isCorrect = false;
        if (q.type === 'PG') {
            isCorrect = state.draftSelection === q.answer;
        } else if (q.type === 'PGX') {
            const pickedSorted = [...state.draftSelection].sort();
            isCorrect =
                pickedSorted.length === q.answers.length &&
                pickedSorted.every((val, i) => val === q.answers[i]);
        } else if (q.type === 'BS') {
            isCorrect = q.statements.every((st, i) => state.draftSelection[i] === st.answer);
        }

        prog.records[q.id] = {
            userAnswer: JSON.parse(JSON.stringify(state.draftSelection)),
            isCorrect
        };
        delete prog.flagged[q.id];
        saveProgress();
        updateGlobalMetrics();
        renderCurrentQuestion();
    }

    function showExplanation(q, record) {
        const box = document.getElementById('explanation-box');
        const statusEl = document.getElementById('explanation-status');
        const bodyEl = document.getElementById('explanation-text');
        if (!box || !statusEl || !bodyEl) return;

        box.classList.remove('hidden');
        statusEl.className = 'explanation-header ' + (record.isCorrect ? 'status-ok' : 'status-err');

        let keySummary = '';
        if (q.type === 'PG') {
            keySummary = `Kunci Jawaban: ${q.answer}`;
        } else if (q.type === 'PGX') {
            keySummary = `Kunci Jawaban: ${q.answers.join(', ')}`;
        } else if (q.type === 'BS') {
            keySummary = `Kunci: ${q.statements.map((s) => (s.answer ? 'B' : 'S')).join(' - ')}`;
        }

        statusEl.textContent = record.isCorrect
            ? `✓ Analisis Tepat! (${keySummary})`
            : `✕ Belum Tepat — ${keySummary}`;

        bodyEl.innerHTML = formatRichText(q.explanation);
    }

    function renderNavigatorGrid(subj, prog) {
        const grid = document.getElementById('question-nav-grid');
        if (!grid) return;

        const activeRealIdx =
            state.filteredIndices.length > 0 ? state.filteredIndices[state.currentPointer] : -1;

        grid.innerHTML = subj.questions
            .map((q, idx) => {
                const classes = ['nav-num-btn'];
                const rec = prog.records[q.id];
                if (idx === activeRealIdx) classes.push('current');
                if (rec) {
                    classes.push(rec.isCorrect ? 'correct' : 'wrong');
                } else if (prog.flagged[q.id]) {
                    classes.push('flagged');
                }

                return `<button type="button" class="${classes.join(' ')}" data-qidx="${idx}">${idx + 1}</button>`;
            })
            .join('');

        grid.querySelectorAll('.nav-num-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const targetRealIdx = parseInt(btn.getAttribute('data-qidx'), 10);
                let ptr = state.filteredIndices.indexOf(targetRealIdx);
                if (ptr === -1) {
                    state.filterMode = 'all';
                    syncFilterPillUI();
                    recomputeFilteredIndices(false);
                    ptr = state.filteredIndices.indexOf(targetRealIdx);
                }
                state.currentPointer = Math.max(0, ptr);
                renderCurrentQuestion();
            });
        });
    }

    // 10. VIEW HASIL & DIAGNOSTIK AKHIR SESI
    function showSubjectResult() {
        const subj = state.subjects.find((s) => s.code === state.currentSubjectCode);
        if (!subj) return;

        const prog = getSubjectProgress(subj.code);
        const totalQ = subj.questions.length;
        const recs = Object.values(prog.records);
        const correctCount = recs.filter((r) => r.isCorrect).length;
        const wrongCount = recs.filter((r) => !r.isCorrect).length;
        const scorePct = totalQ > 0 ? Math.round((correctCount / totalQ) * 100) : 0;

        document.getElementById('result-subject-name').textContent = `${subj.title} (${subj.code})`;
        document.getElementById('result-score-percent').textContent = `${scorePct}%`;
        document.getElementById('result-correct-count').textContent = String(correctCount);
        document.getElementById('result-wrong-count').textContent = String(wrongCount);
        document.getElementById('result-time-spent').textContent = formatDuration(prog.timeSpent || 0);

        const tierBadge = document.getElementById('result-tier-badge');
        const feedbackEl = document.getElementById('result-feedback-text');

        if (scorePct >= 60) {
            tierBadge.textContent = 'MELAMPAUI BENCHMARK ≥ 60% • LEVEL UNGGULAN';
            feedbackEl.textContent =
                'Penguasaan konsep dan ketelitian membaca kasus kamu sudah melampaui ambang kalibrasi soal HOTS. Pertahankan konsistensi pada indikator yang masih keliru.';
        } else {
            tierBadge.textContent = 'PERLU PENDALAMAN KONSEP (< 60%)';
            feedbackEl.textContent =
                'Beberapa jebakan distractor dan syarat batas kasus masih mengecoh analisis awal. Gunakan tombol bedah ulang soal salah untuk memetakan celah indikator.';
        }

        switchView('result');
    }

    // 11. EVENT LISTENERS & KEYBOARD SHORTCUTS
    function bindEvents() {
        const goHome = () => {
            renderDashboard();
            switchView('dashboard');
        };
        document.getElementById('brand-home')?.addEventListener('click', goHome);
        document.getElementById('brand-home')?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') goHome();
        });
        document.getElementById('btn-back-dashboard')?.addEventListener('click', goHome);
        document.getElementById('btn-finish-to-home')?.addEventListener('click', goHome);

        document.querySelectorAll('#category-tabs .tab-btn').forEach((tab) => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('#category-tabs .tab-btn').forEach((t) => t.classList.remove('active'));
                tab.classList.add('active');
                state.activeCategory = tab.getAttribute('data-category') || 'ALL';
                renderDashboard();
            });
        });

        document.getElementById('search-subject')?.addEventListener('input', (e) => {
            state.searchQuery = e.target.value;
            renderDashboard();
        });

        document.querySelectorAll('#quiz-filter-mode .mini-pill').forEach((pill) => {
            pill.addEventListener('click', () => {
                state.filterMode = pill.getAttribute('data-mode') || 'all';
                syncFilterPillUI();
                recomputeFilteredIndices(false);
                renderCurrentQuestion();
            });
        });

        document.getElementById('btn-reset-subject')?.addEventListener('click', () => {
            const subj = state.subjects.find((s) => s.code === state.currentSubjectCode);
            if (!subj) return;
            if (!confirm(`Hapus seluruh riwayat jawaban dan waktu untuk mata pelajaran ${subj.title}?`)) return;

            state.progress[subj.code] = { records: {}, flagged: {}, timeSpent: 0 };
            state.elapsedSeconds = 0;
            saveProgress();
            updateGlobalMetrics();
            state.filterMode = 'all';
            syncFilterPillUI();
            recomputeFilteredIndices(true);
            renderCurrentQuestion();
        });

        document.getElementById('btn-prev-question')?.addEventListener('click', () => {
            if (state.currentPointer > 0) {
                state.currentPointer -= 1;
                renderCurrentQuestion();
            }
        });

        document.getElementById('btn-next-question')?.addEventListener('click', () => {
            if (state.currentPointer < state.filteredIndices.length - 1) {
                state.currentPointer += 1;
                renderCurrentQuestion();
            } else {
                showSubjectResult();
            }
        });

        document.getElementById('btn-check-answer')?.addEventListener('click', checkCurrentAnswer);

        document.getElementById('btn-flag-question')?.addEventListener('click', () => {
            const subj = state.subjects.find((s) => s.code === state.currentSubjectCode);
            if (!subj || state.filteredIndices.length === 0) return;
            const q = subj.questions[state.filteredIndices[state.currentPointer]];
            const prog = getSubjectProgress(subj.code);

            if (prog.flagged[q.id]) {
                delete prog.flagged[q.id];
            } else {
                prog.flagged[q.id] = true;
            }
            saveProgress();
            renderCurrentQuestion();
        });

        document.getElementById('btn-review-wrong')?.addEventListener('click', () => {
            if (state.currentSubjectCode) {
                openSubjectQuiz(state.currentSubjectCode, 'wrong');
            }
        });

        document.addEventListener('keydown', (e) => {
            if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
            const quizView = document.getElementById('quiz-view');
            if (!quizView || quizView.classList.contains('hidden')) return;

            if (e.key === 'ArrowLeft') {
                document.getElementById('btn-prev-question')?.click();
            } else if (e.key === 'ArrowRight') {
                document.getElementById('btn-next-question')?.click();
            } else if (e.key === 'Enter') {
                const checkBtn = document.getElementById('btn-check-answer');
                if (checkBtn && !checkBtn.disabled) {
                    e.preventDefault();
                    checkCurrentAnswer();
                }
            } else if (/^[a-eA-E1-5]$/.test(e.key)) {
                const idx = /^[1-5]$/.test(e.key)
                    ? parseInt(e.key, 10) - 1
                    : e.key.toUpperCase().charCodeAt(0) - 65;
                const items = document.querySelectorAll('#options-container .option-item:not(.locked)');
                if (items[idx]) {
                    items[idx].click();
                }
            }
        });
    }

    // 12. INISIALISASI SAAT HALAMAN SIAP
    document.addEventListener('DOMContentLoaded', () => {
        buildSubjectRegistry();
        bindEvents();
        renderDashboard();
    });
})();