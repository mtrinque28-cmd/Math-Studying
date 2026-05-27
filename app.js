// Application logic: navigation, rendering, progress tracking
(function () {
  const STORAGE_KEY = 'mathStudyProgress_v1';
  const THEME_KEY = 'mathStudyTheme_v1';

  // === State ===
  let state = {
    currentChapter: null,
    progress: loadProgress(),
    theme: loadTheme()
  };

  // === DOM refs ===
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const menuToggle = document.getElementById('menuToggle');
  const chapterNav = document.getElementById('chapterNav');
  const contentInner = document.getElementById('contentInner');
  const overallProgressBar = document.getElementById('overallProgressBar');
  const overallProgressText = document.getElementById('overallProgressText');
  const resetBtn = document.getElementById('resetProgress');
  const themeToggle = document.getElementById('themeToggle');

  // === Storage ===
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { solved: {}, chapterRead: {} };
    } catch (e) {
      return { solved: {}, chapterRead: {} };
    }
  }
  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  }
  function loadTheme() {
    const t = localStorage.getItem(THEME_KEY);
    if (t) return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function saveTheme(t) {
    localStorage.setItem(THEME_KEY, t);
  }
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    state.theme = t;
    const icon = themeToggle.querySelector('.theme-icon');
    const label = themeToggle.querySelector('.theme-label');
    if (t === 'dark') {
      icon.textContent = '☀️';
      label.textContent = 'Light mode';
    } else {
      icon.textContent = '🌙';
      label.textContent = 'Dark mode';
    }
  }

  // === Theme toggle ===
  themeToggle.addEventListener('click', () => {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    saveTheme(next);
  });

  // === Mobile menu ===
  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
  });
  overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  });

  // === Reset progress ===
  resetBtn.addEventListener('click', () => {
    if (confirm('Reset all progress? This cannot be undone.')) {
      state.progress = { solved: {}, chapterRead: {} };
      saveProgress();
      renderNav();
      updateProgressBar();
      if (state.currentChapter) renderChapter(state.currentChapter);
    }
  });

  // === Build nav ===
  function renderNav() {
    chapterNav.innerHTML = '';

    const homeLink = document.createElement('div');
    homeLink.className = 'chapter-link' + (state.currentChapter === null ? ' active' : '');
    homeLink.innerHTML = `<span class="ch-num">🏠</span><span class="ch-text">Home</span>`;
    homeLink.addEventListener('click', () => navigateTo(null));
    chapterNav.appendChild(homeLink);

    const sectionLabel = document.createElement('div');
    sectionLabel.className = 'nav-section';
    sectionLabel.textContent = 'Chapters';
    chapterNav.appendChild(sectionLabel);

    CHAPTERS.forEach((ch) => {
      const div = document.createElement('div');
      const total = ch.practice.length;
      const solved = total
        ? ch.practice.reduce((acc, _q, i) => acc + (isSolved(ch.id, i) ? 1 : 0), 0)
        : 0;
      const isComplete = total > 0 && solved === total;
      div.className =
        'chapter-link' +
        (state.currentChapter === ch.id ? ' active' : '') +
        (isComplete ? ' completed' : '');
      div.innerHTML = `
        <span class="ch-num">${isComplete ? '✓' : ch.num}</span>
        <span class="ch-text">${ch.title}</span>
      `;
      div.addEventListener('click', () => navigateTo(ch.id));
      chapterNav.appendChild(div);
    });
  }

  function isSolved(chapterId, qIdx) {
    return !!(state.progress.solved[chapterId] && state.progress.solved[chapterId][qIdx]);
  }
  function setSolved(chapterId, qIdx, v) {
    if (!state.progress.solved[chapterId]) state.progress.solved[chapterId] = {};
    if (v) state.progress.solved[chapterId][qIdx] = true;
    else delete state.progress.solved[chapterId][qIdx];
    saveProgress();
    updateProgressBar();
    renderNav();
  }

  function updateProgressBar() {
    let total = 0, solved = 0;
    CHAPTERS.forEach((ch) => {
      total += ch.practice.length;
      ch.practice.forEach((_q, i) => {
        if (isSolved(ch.id, i)) solved++;
      });
    });
    const pct = total ? Math.round((solved / total) * 100) : 0;
    overallProgressBar.style.width = pct + '%';
    overallProgressText.textContent = `${solved}/${total} problems · ${pct}%`;
  }

  // === Navigation ===
  function navigateTo(chapterId) {
    state.currentChapter = chapterId;
    if (chapterId === null) {
      renderHome();
    } else {
      const ch = CHAPTERS.find((c) => c.id === chapterId);
      if (ch) renderChapter(ch);
    }
    renderNav();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    history.replaceState(null, '', chapterId ? `#${chapterId}` : '#');
    queueMathJax();
  }

  // === Render home ===
  function renderHome() {
    const totalQ = CHAPTERS.reduce((s, c) => s + c.practice.length, 0);
    const totalL = CHAPTERS.reduce((s, c) => s + c.lessons.length, 0);
    const html = `
      <div class="hero">
        <div class="hero-tag">2026 Final Exam</div>
        <h1>Your Algebra II Honors Study Guide</h1>
        <p>Notes, worked examples, and practice problems for every topic — from functions and quadratics to trig modeling and conics. Click a chapter to start.</p>
        <div class="hero-stats">
          <div class="hero-stat"><div class="hero-stat-number">${CHAPTERS.length}</div><div class="hero-stat-label">Chapters</div></div>
          <div class="hero-stat"><div class="hero-stat-number">${totalL}</div><div class="hero-stat-label">Lessons</div></div>
          <div class="hero-stat"><div class="hero-stat-number">${totalQ}</div><div class="hero-stat-label">Practice Qs</div></div>
          <div class="hero-stat"><div class="hero-stat-number">∞</div><div class="hero-stat-label">Possibilities</div></div>
        </div>
      </div>

      <div class="section">
        <h2>Pick a chapter</h2>
        <div class="chapter-cards">
          ${CHAPTERS.map((ch) => `
            <button class="chapter-card" data-id="${ch.id}">
              <div class="chapter-card-num">Chapter ${ch.num}</div>
              <div class="chapter-card-title">${ch.title}</div>
              <div class="chapter-card-desc">${ch.description}</div>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="section">
        <h2>How to use this guide</h2>
        <div class="card">
          <p><strong>1. Read the lessons</strong> first to refresh the concepts. Each chapter starts with the key ideas, formulas, and worked examples.</p>
          <p><strong>2. Try the practice problems</strong> without peeking. Use scratch paper. When you're stuck, reveal the step-by-step solution.</p>
          <p><strong>3. Mark problems as solved</strong> when you've worked them through. Your progress is saved automatically in this browser.</p>
          <p><strong>4. Save the practice final</strong> for when you're ready to test yourself across all topics.</p>
        </div>

        <div class="tip-card">
          <div class="tip-label">Pro tip</div>
          <p>Don't just read solutions! The act of struggling and rediscovering an idea is what makes it stick. If you read a step and think "I get it," close the solution and re-derive it yourself.</p>
        </div>
      </div>
    `;
    contentInner.innerHTML = html;
    contentInner.querySelectorAll('.chapter-card').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.id));
    });
  }

  // === Render chapter ===
  function renderChapter(ch) {
    const lessonsHTML = ch.lessons
      .map(
        (l) => `
          <div class="section">
            <h2>${l.title}</h2>
            ${l.html}
          </div>
        `
      )
      .join('');

    const total = ch.practice.length;
    const solvedNow = ch.practice.reduce((acc, _q, i) => acc + (isSolved(ch.id, i) ? 1 : 0), 0);

    const practiceHTML = total
      ? `
        <div class="practice-section">
          <div class="practice-header">
            <h2>Practice Problems</h2>
            <span class="practice-stats">${solvedNow}/${total} solved</span>
          </div>
          ${ch.practice
            .map((p, i) => renderQuestion(ch.id, i, p))
            .join('')}
        </div>
      `
      : '';

    const html = `
      <div class="chapter-header">
        <div class="chapter-eyebrow">Chapter ${ch.num} of ${CHAPTERS.length}</div>
        <h1>${ch.title}</h1>
        <p>${ch.description}</p>
      </div>
      ${lessonsHTML}
      ${practiceHTML}

      <div class="section" style="margin-top: 48px;">
        ${renderChapterNav(ch)}
      </div>
    `;
    contentInner.innerHTML = html;

    contentInner.querySelectorAll('.btn-reveal').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const wrapper = btn.closest('.question');
        const sol = wrapper.querySelector('.solution');
        sol.classList.toggle('open');
        btn.textContent = sol.classList.contains('open') ? 'Hide solution' : 'Show solution';
        queueMathJax(sol);
      });
    });

    contentInner.querySelectorAll('.btn-mark').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chapterId = btn.dataset.chapter;
        const idx = +btn.dataset.idx;
        const newVal = !isSolved(chapterId, idx);
        setSolved(chapterId, idx, newVal);
        btn.closest('.question').classList.toggle('solved', newVal);
        btn.textContent = newVal ? '✓ Solved' : 'Mark as solved';
        btn.classList.toggle('btn-success', newVal);
        const stats = contentInner.querySelector('.practice-stats');
        if (stats) {
          const solvedNow2 = ch.practice.reduce(
            (acc, _q, i) => acc + (isSolved(ch.id, i) ? 1 : 0),
            0
          );
          stats.textContent = `${solvedNow2}/${total} solved`;
        }
      });
    });

    contentInner.querySelectorAll('[data-nav-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.dataset.navChapter));
    });
  }

  function renderQuestion(chapterId, idx, p) {
    const solved = isSolved(chapterId, idx);
    const stepsHTML =
      p.steps && p.steps.length
        ? p.steps
            .map(
              (s) => `
                <div class="solution-step">
                  ${s.label ? `<span class="step-label">${s.label}:</span>` : ''}
                  ${s.content}
                </div>
              `
            )
            .join('')
        : '';

    const answerHTML = p.answer
      ? `<div style="margin-top: 10px;"><span class="answer-pill">Answer: ${p.answer}</span></div>`
      : '';

    return `
      <div class="question ${solved ? 'solved' : ''}">
        <div class="question-header">
          <div class="question-num">${idx + 1}</div>
          <div class="question-body">${p.q}</div>
        </div>
        <div class="solution">
          <div class="solution-label">Solution</div>
          ${stepsHTML}
          ${answerHTML}
        </div>
        <div class="question-actions">
          <button class="btn btn-reveal btn-primary">Show solution</button>
          <button class="btn btn-mark ${solved ? 'btn-success' : ''}" data-chapter="${chapterId}" data-idx="${idx}">
            ${solved ? '✓ Solved' : 'Mark as solved'}
          </button>
        </div>
      </div>
    `;
  }

  function renderChapterNav(ch) {
    const idx = CHAPTERS.findIndex((c) => c.id === ch.id);
    const prev = idx > 0 ? CHAPTERS[idx - 1] : null;
    const next = idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;
    return `
      <hr/>
      <div style="display:flex; justify-content:space-between; gap: 12px; flex-wrap: wrap;">
        ${prev
          ? `<button class="btn" data-nav-chapter="${prev.id}">← ${prev.title}</button>`
          : '<div></div>'}
        ${next
          ? `<button class="btn btn-primary" data-nav-chapter="${next.id}">${next.title} →</button>`
          : `<button class="btn btn-primary" data-nav-chapter="">Back to Home</button>`}
      </div>
    `;
  }

  // === MathJax helper ===
  let mathQueue = [];
  function queueMathJax(el) {
    if (el) mathQueue.push(el);
    else mathQueue.push(contentInner);
    if (window.MathJax && window.MathJax.typesetPromise) {
      const elsToTypeset = mathQueue;
      mathQueue = [];
      window.MathJax.typesetPromise(elsToTypeset).catch(() => {});
    } else {
      setTimeout(() => queueMathJax(), 300);
    }
  }

  // === Init ===
  applyTheme(state.theme);

  const hash = location.hash.replace('#', '');
  if (hash && CHAPTERS.find((c) => c.id === hash)) {
    state.currentChapter = hash;
  } else {
    state.currentChapter = null;
  }

  renderNav();
  updateProgressBar();
  if (state.currentChapter) {
    const ch = CHAPTERS.find((c) => c.id === state.currentChapter);
    renderChapter(ch);
  } else {
    renderHome();
  }
  queueMathJax();

  window.addEventListener('hashchange', () => {
    const h = location.hash.replace('#', '');
    if (h && CHAPTERS.find((c) => c.id === h)) navigateTo(h);
    else navigateTo(null);
  });
})();
