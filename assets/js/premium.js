/* ==========================================================================
   PREMIUM ENGLISH NOTES JAVASCRIPT
   Ambient animations, scroll tracking, personalization, and interaction
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Background Particle Canvas
  initParticles();

  // Initialize Scroll Progress Trackers
  initScrollTracker();

  // Initialize Personalized Navigation badges & indicators
  initPersonalization();

  // Initialize Intersection Observer for scroll fades
  initScrollAnimations();

  // Initialize Modals and Search functionality if on main index page
  initPageSpecifics();
});

/* ==========================================================================
   FLOATING PAPER DUST PARTICLES (CANVAS)
   ========================================================================== */
function initParticles() {
  // Check if canvas already exists; if not, create and prepend to body
  let canvas = document.getElementById('particleCanvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'particleCanvas';
    document.body.prepend(canvas);
  }

  const ctx = canvas.getContext('2d');
  let animationFrameId;

  // Resize canvas
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Particles array
  const particles = [];
  const particleCount = Math.min(25, Math.floor(window.innerWidth / 50)); // Responsive count

  // Particle Class
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 1.5 + 0.5; // Tiny specks
      this.speedX = Math.random() * 0.4 - 0.2; // Slow drift
      this.speedY = Math.random() * -0.5 - 0.1; // Slow upward float
      this.color = Math.random() > 0.5 ? '#D4AF37' : '#F5F1E8'; // Gold or Ivory
      this.opacity = Math.random() * 0.4 + 0.15;
      this.angle = Math.random() * Math.PI * 2;
      this.spinSpeed = Math.random() * 0.02 - 0.01;
    }

    update() {
      this.x += this.speedX + Math.sin(this.angle) * 0.1;
      this.y += this.speedY;
      this.angle += this.spinSpeed;

      // Wrap around screen
      if (this.y < -10) {
        this.y = canvas.height + 10;
        this.x = Math.random() * canvas.width;
      }
      if (this.x < -10) this.x = canvas.width + 10;
      if (this.x > canvas.width + 10) this.x = -10;
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Populate particles
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  // Animation loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw bookshelf overlay on body if in hero (handled in CSS, but particles behind text)
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    animationFrameId = requestAnimationFrame(animate);
  }
  animate();
}

/* ==========================================================================
   SCROLL PROGRESS TRACKER (PROGRESS BAR & PROGRESS RING)
   ========================================================================== */
function initScrollTracker() {
  const progressBar = document.getElementById('progressBar');
  
  // Create progress ring container if it doesn't exist
  let ringContainer = document.querySelector('.progress-ring-container');
  if (!ringContainer) {
    ringContainer = document.createElement('div');
    ringContainer.className = 'progress-ring-container';
    ringContainer.title = 'Scroll to Top';
    
    ringContainer.innerHTML = `
      <svg class="progress-ring-svg" width="60" height="60">
        <circle class="progress-ring-circle-bg" cx="30" cy="30" r="25"></circle>
        <circle class="progress-ring-circle-fill" cx="30" cy="30" r="25"></circle>
      </svg>
      <div class="progress-percentage">0%</div>
    `;
    document.body.appendChild(ringContainer);
  }

  const fillCircle = ringContainer.querySelector('.progress-ring-circle-fill');
  const percentText = ringContainer.querySelector('.progress-percentage');
  const circumference = 2 * Math.PI * 25; // 157.08

  // Scroll to Top action
  ringContainer.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function updateScroll() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    const roundedScroll = Math.round(scrolled);

    // Update Top Progress Bar
    if (progressBar) {
      progressBar.style.width = scrolled + '%';
    }

    // Update Bottom Progress Ring
    const offset = circumference - (scrolled / 100) * circumference;
    fillCircle.style.strokeDashoffset = offset;
    percentText.textContent = roundedScroll + '%';

    // Show/hide ring container based on scroll
    if (window.scrollY > 200) {
      ringContainer.style.opacity = '1';
      ringContainer.style.pointerEvents = 'auto';
      ringContainer.style.transform = 'translateY(0) scale(1)';
    } else {
      ringContainer.style.opacity = '0';
      ringContainer.style.pointerEvents = 'none';
      ringContainer.style.transform = 'translateY(15px) scale(0.85)';
    }
  }

  window.addEventListener('scroll', updateScroll);
  updateScroll(); // Initial call
}

/* ==========================================================================
   PERSONALIZATION AND PROGRESS TRACKING (LOCALSTORAGE)
   ========================================================================== */
function initPersonalization() {
  // Key for completed units
  const STORAGE_KEY = 'en_notes_completed_units';
  let completedUnits = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  // Identify current unit page
  const currentPath = window.location.pathname;
  let currentUnitId = '';
  
  if (currentPath.includes('unit-1.html')) currentUnitId = 'unit-1';
  else if (currentPath.includes('unit-2.html')) currentUnitId = 'unit-2';
  else if (currentPath.includes('unit-3.html')) currentUnitId = 'unit-3';
  else if (currentPath.includes('unit-4.html')) currentUnitId = 'unit-4';
  else if (currentPath.includes('unit-5.html')) currentUnitId = 'unit-5';
  else if (currentPath.includes('night-before.html')) currentUnitId = 'night-before';

  // Mark Active Navbar link and Sidebar link
  const navLinks = document.querySelectorAll('.nav-unit-btn');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (currentUnitId && href.includes(currentUnitId)) {
      link.classList.add('active');
    }
  });

  // Apply completed class based on localStorage
  function updateCompletedBadges() {
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      let unitId = '';
      if (href.includes('unit-1.html')) unitId = 'unit-1';
      else if (href.includes('unit-2.html')) unitId = 'unit-2';
      else if (href.includes('unit-3.html')) unitId = 'unit-3';
      else if (href.includes('unit-4.html')) unitId = 'unit-4';
      else if (href.includes('unit-5.html')) unitId = 'unit-5';
      else if (href.includes('night-before.html')) unitId = 'night-before';

      if (completedUnits.includes(unitId)) {
        link.classList.add('completed');
      } else {
        link.classList.remove('completed');
      }
    });

    // Also update main landing page sidebar links
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    sidebarLinks.forEach(link => {
      const href = link.getAttribute('href');
      let unitId = '';
      if (href.includes('unit-1.html')) unitId = 'unit-1';
      else if (href.includes('unit-2.html')) unitId = 'unit-2';
      else if (href.includes('unit-3.html')) unitId = 'unit-3';
      else if (href.includes('unit-4.html')) unitId = 'unit-4';
      else if (href.includes('unit-5.html')) unitId = 'unit-5';
      else if (href.includes('night-before.html')) unitId = 'night-before';

      if (completedUnits.includes(unitId)) {
        link.style.borderLeftColor = '#2E8B57'; // Highlight completed in emerald
      }
    });
  }
  updateCompletedBadges();

  // If on a study page, add a "Mark Page as Completed" button at bottom of main content
  const mainContent = document.querySelector('.main-content');
  if (mainContent && currentUnitId) {
    // Check if toggle button already exists
    let toggleBtn = document.getElementById('toggleCompleteBtn');
    if (!toggleBtn) {
      const container = document.createElement('div');
      container.style.marginTop = '40px';
      container.style.padding = '20px 0';
      container.style.borderTop = '1px solid rgba(255, 255, 255, 0.06)';
      container.style.display = 'flex';
      container.style.justifyContent = 'space-between';
      container.style.alignItems = 'center';
      container.style.flexWrap = 'wrap';
      container.style.gap = '16px';

      // Bookmark button
      const bookmarkBtn = document.createElement('button');
      bookmarkBtn.className = 'btn';
      bookmarkBtn.id = 'bookmarkPageBtn';
      bookmarkBtn.style.borderColor = '#D4AF37';
      bookmarkBtn.style.color = '#D4AF37';
      updateBookmarkBtnState(bookmarkBtn, currentUnitId);

      bookmarkBtn.addEventListener('click', () => {
        toggleBookmark(currentUnitId);
        updateBookmarkBtnState(bookmarkBtn, currentUnitId);
      });

      // Completion toggle button
      toggleBtn = document.createElement('button');
      toggleBtn.className = 'btn';
      toggleBtn.id = 'toggleCompleteBtn';
      updateCompleteBtnState(toggleBtn, currentUnitId, completedUnits);

      toggleBtn.addEventListener('click', () => {
        let currentCompleted = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        if (currentCompleted.includes(currentUnitId)) {
          currentCompleted = currentCompleted.filter(id => id !== currentUnitId);
        } else {
          currentCompleted.push(currentUnitId);
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(currentCompleted));
        completedUnits = currentCompleted;
        
        updateCompleteBtnState(toggleBtn, currentUnitId, completedUnits);
        updateCompletedBadges();
      });

      container.appendChild(bookmarkBtn);
      container.appendChild(toggleBtn);
      mainContent.appendChild(container);
    }
  }

  // Handle collapsible practice questions accordions to close others
  const detailsList = document.querySelectorAll('.accordion-item');
  detailsList.forEach(targetDetails => {
    targetDetails.addEventListener('click', (e) => {
      // If clicking summary, close others
      if (e.target.tagName.toLowerCase() === 'summary' && !targetDetails.open) {
        detailsList.forEach(detail => {
          if (detail !== targetDetails) {
            detail.removeAttribute('open');
          }
        });
      }
    });
  });
}

function updateCompleteBtnState(btn, unitId, list) {
  if (list.includes(unitId)) {
    btn.innerHTML = '<span>✓ Completed — Reset Progress</span>';
    btn.style.borderColor = '#2E8B57';
    btn.style.color = '#2E8B57';
  } else {
    btn.innerHTML = '<span>Mark Unit as Completed</span>';
    btn.style.borderColor = '#D4AF37';
    btn.style.color = '#D4AF37';
  }
}

function updateBookmarkBtnState(btn, unitId) {
  const bookmarks = JSON.parse(localStorage.getItem('en_notes_bookmarks')) || [];
  if (bookmarks.includes(unitId)) {
    btn.innerHTML = '<span>★ Bookmarked</span>';
  } else {
    btn.innerHTML = '<span>☆ Bookmark Section</span>';
  }
}

function toggleBookmark(unitId) {
  let bookmarks = JSON.parse(localStorage.getItem('en_notes_bookmarks')) || [];
  if (bookmarks.includes(unitId)) {
    bookmarks = bookmarks.filter(id => id !== unitId);
  } else {
    bookmarks.push(unitId);
  }
  localStorage.setItem('en_notes_bookmarks', JSON.stringify(bookmarks));
}

/* ==========================================================================
   SCROLL TRIGGERS & MICRO-ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  // Select all cards to trigger fade
  const animElements = document.querySelectorAll('.category-card, .vocab-card, .content-section, .definition-card, .parchment-card, .accordion-item');
  animElements.forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
  });
}

/* ==========================================================================
   INTERACTIVE MAIN PAGE LANDING SPECIFICS (MODALS & BOOKMARKS CARD)
   ========================================================================== */
function initPageSpecifics() {
  // If not on index page (represented by index.html or root pathname), return
  const isIndex = window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/');
  if (!isIndex) return;

  // Set active landing page buttons in navbar
  const landingBtn = document.querySelector('.navbar-brand');
  if (landingBtn) landingBtn.style.color = '#D4AF37';

  // Search functionality on index.html
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    // Live filter search for category cards
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      const cards = document.querySelectorAll('.category-card');
      
      cards.forEach(card => {
        const title = card.querySelector('.category-title').textContent.toLowerCase();
        const desc = card.querySelector('.category-description').textContent.toLowerCase();
        
        if (title.includes(query) || desc.includes(query)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });

    // Enter press redirects to matching page
    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        const query = e.target.value.toLowerCase();
        if (query.includes('vocab') || query.includes('word') || query.includes('root') || query.includes('prefix') || query.includes('suffix') || query.includes('acronym')) {
          window.location.href = 'units/unit-1.html';
        } else if (query.includes('phrase') || query.includes('clause') || query.includes('voice') || query.includes('direct') || query.includes('indirect') || query.includes('narration') || query.includes('punctuation') || query.includes('cohesion') || query.includes('coherence')) {
          window.location.href = 'units/unit-2.html';
        } else if (query.includes('error') || query.includes('subject-verb') || query.includes('sva') || query.includes('article') || query.includes('preposition') || query.includes('redundancy') || query.includes('misplaced')) {
          window.location.href = 'units/unit-3.html';
        } else if (query.includes('sensible') || query.includes('mode') || query.includes('describing') || query.includes('defining') || query.includes('classifying') || query.includes('intro') || query.includes('conclusion')) {
          window.location.href = 'units/unit-4.html';
        } else if (query.includes('format') || query.includes('letter') || query.includes('cv') || query.includes('email') || query.includes('resume') || query.includes('essay') || query.includes('précis') || query.includes('comprehension')) {
          window.location.href = 'units/unit-5.html';
        } else if (query.includes('checklist') || query.includes('night') || query.includes('revision')) {
          window.location.href = 'units/night-before.html';
        }
      }
    });
  }

  // Create Modal Backdrop inside body
  let modalBackdrop = document.querySelector('.modal-backdrop');
  if (!modalBackdrop) {
    modalBackdrop = document.createElement('div');
    modalBackdrop.className = 'modal-backdrop';
    modalBackdrop.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title" id="modalTitle">Title</h3>
          <button class="modal-close-btn" id="modalClose">&times;</button>
        </div>
        <div class="modal-body" id="modalBody">Body</div>
        <div class="modal-footer">
          <button class="btn" id="modalCloseFooter" style="padding: 6px 16px; border-radius: var(--radius-sm);">Close</button>
        </div>
      </div>
    `;
    document.body.appendChild(modalBackdrop);
  }

  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const closeBtn = document.getElementById('modalClose');
  const closeBtnFooter = document.getElementById('modalCloseFooter');

  function openModal(title, bodyHtml) {
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modalBackdrop.classList.add('open');
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
  }

  closeBtn.addEventListener('click', closeModal);
  closeBtnFooter.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  // Attach interactive click handlers for the 12 Feature Cards (prevent default on modal cards)
  const categoryCards = document.querySelectorAll('.category-card');
  categoryCards.forEach(card => {
    const cardTitle = card.querySelector('.category-title').textContent.trim();

    // Map specific cards to open interactive modally, others function as standard links
    if (cardTitle === 'Literature' || cardTitle === 'Previous Year Papers' || 
        cardTitle === 'Important Questions' || cardTitle === 'Quiz Zone' || 
        cardTitle === 'Bookmarks' || cardTitle === 'Chapter Notes') {
      
      card.addEventListener('click', (e) => {
        e.preventDefault(); // Stop navigation
        triggerInteractiveFeature(cardTitle, openModal);
      });
    }
  });
}

/* ==========================================================================
   INTERACTIVE FEATURES MODALS DATA GENERATOR
   ========================================================================== */
function triggerInteractiveFeature(title, openModal) {
  let content = '';

  if (title === 'Literature') {
    content = `
      <div style="font-family:'Cormorant Garamond', serif; font-size: 18px; line-height: 1.8; color: var(--text-secondary);">
        <p style="margin-bottom:15px;">Explore literary terms, analysis, and direct references from academic prose and poetry.</p>
        <div class="definition-card" style="margin: 15px 0;">
          <div class="definition-title">Theme vs. Motif</div>
          <p style="font-size:14px; color: var(--text-secondary);">A <strong>theme</strong> is the central idea or message of a work (e.g., love, revenge, betrayal). A <strong>motif</strong> is a recurring symbol or element that helps develop the theme (e.g., a ticking clock, a red rose, or storm imagery).</p>
        </div>
        <div class="parchment-card" style="padding: 20px 24px; margin: 15px 0;">
          <div class="parchment-quote" style="font-size: 18px;">"All the world's a stage, and all the men and women merely players."</div>
          <div class="parchment-author" style="font-size: 11px;">— William Shakespeare (As You Like It)</div>
        </div>
        <div class="definition-card" style="margin: 15px 0;">
          <div class="definition-title">Irony</div>
          <p style="font-size:14px; color: var(--text-secondary);">The expression of meaning using language that signifies the opposite. Dramatic irony is when the audience knows something the characters in a play do not.</p>
        </div>
      </div>
    `;
    openModal('Literature Notes & Literary Devices', content);
  } 
  
  else if (title === 'Previous Year Papers') {
    content = `
      <div style="line-height:1.7;">
        <p style="margin-bottom:15px; color: var(--text-secondary);">Download or practice real MAKAUT HM-HU201 previous semester examinations.</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Year</th><th>Subject Code</th><th>Action</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>2023 Paper</td>
                <td>HM-HU201</td>
                <td><a href="#" class="btn" style="padding: 4px 10px; font-size:11px; border-radius: 4px;" onclick="alert('Starting Paper Download...'); return false;">PDF</a></td>
              </tr>
              <tr>
                <td>2022 Paper</td>
                <td>HM-HU201</td>
                <td><a href="#" class="btn" style="padding: 4px 10px; font-size:11px; border-radius: 4px;" onclick="alert('Starting Paper Download...'); return false;">PDF</a></td>
              </tr>
              <tr>
                <td>2021 Paper</td>
                <td>HM-HU201</td>
                <td><a href="#" class="btn" style="padding: 4px 10px; font-size:11px; border-radius: 4px;" onclick="alert('Starting Paper Download...'); return false;">PDF</a></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="highlight-bar purple" style="margin-top: 15px;">
          <div class="hl-title purple">Exam Prep Instructions</div>
          <p style="font-size: 13px; color: var(--text-secondary);">Focus heavily on word formation clippings, sentence transformations (simple-complex), active-passive, direct-indirect shifts, précis condensation, and letter writing layouts.</p>
        </div>
      </div>
    `;
    openModal('Previous Year Papers', content);
  }

  else if (title === 'Important Questions') {
    content = `
      <div style="line-height:1.7;">
        <p style="margin-bottom:15px; color: var(--text-secondary);">High-yield academic questions curated by professors for immediate revision:</p>
        
        <details class="accordion-item" style="border-color: rgba(212, 175, 55, 0.25);">
          <summary class="accordion-summary" style="font-size:15px; padding: 12px 18px;">Q1. Explain "Back Formation" with three distinct examples.</summary>
          <div class="accordion-content" style="font-size:14px; padding: 0 18px 18px;">
            Back-formation is the process of creating a new word by removing an actual or supposed affix from another word. 
            Examples:
            <ul>
              <li><strong>Editor</strong> (Noun) → <strong>Edit</strong> (Verb)</li>
              <li><strong>Television</strong> (Noun) → <strong>Televise</strong> (Verb)</li>
              <li><strong>Burglar</strong> (Noun) → <strong>Burgle</strong> (Verb)</li>
            </ul>
          </div>
        </details>

        <details class="accordion-item" style="border-color: rgba(212, 175, 55, 0.25);">
          <summary class="accordion-summary" style="font-size:15px; padding: 12px 18px;">Q2. Differentiate between Coherence and Cohesion in formal writing.</summary>
          <div class="accordion-content" style="font-size:14px; padding: 0 18px 18px;">
            <strong>Coherence</strong> refers to the logical connection and layout of ideas. It is the big picture flow of the essay (e.g. chronological layout, general to specific). <br>
            <strong>Cohesion</strong> refers to the grammatical and lexical links holding sentences together smoothly (e.g. using transition words like "however", "therefore", or referencing with pronouns).
          </div>
        </details>

        <details class="accordion-item" style="border-color: rgba(212, 175, 55, 0.25);">
          <summary class="accordion-summary" style="font-size:15px; padding: 12px 18px;">Q3. What is the layout rule for a block format Business Letter?</summary>
          <div class="accordion-content" style="font-size:14px; padding: 0 18px 18px;">
            In block format, all parts of the letter (Sender's Address, Date, Receiver's Address, Salutation, Subject, Body, closing, and signature) align to the <strong>left margin</strong>. No paragraphs are indented. A double space separates sections.
          </div>
        </details>
      </div>
    `;
    openModal('Important Academic Questions', content);
  }

  else if (title === 'Quiz Zone') {
    // Mini Interactive Quiz
    content = `
      <div style="line-height:1.7; color: var(--text-secondary);" id="quizContainer">
        <p style="margin-bottom:15px;">Test your grasp of the English Syllabus with this quick test:</p>
        <div id="quizQuestionBox">
          <div style="font-weight:700; color: var(--accent-gold); margin-bottom: 8px;">Question 1: What is the blend word for "Breakfast + Lunch"?</div>
          <button class="btn quiz-opt" style="display:block; width:100%; text-align:left; padding:8px 14px; margin-bottom:8px; font-size:13px; text-transform:none;" onclick="checkQuizAnswer(true)">A) Brunch</button>
          <button class="btn quiz-opt" style="display:block; width:100%; text-align:left; padding:8px 14px; margin-bottom:8px; font-size:13px; text-transform:none;" onclick="checkQuizAnswer(false)">B) Blunch</button>
          <button class="btn quiz-opt" style="display:block; width:100%; text-align:left; padding:8px 14px; margin-bottom:8px; font-size:13px; text-transform:none;" onclick="checkQuizAnswer(false)">C) Breaklunch</button>
        </div>
        <div id="quizFeedbackBox" style="margin-top:15px; font-weight:700; display:none;"></div>
      </div>
      <script>
        function checkQuizAnswer(isCorrect) {
          const feedback = document.getElementById('quizFeedbackBox');
          feedback.style.display = 'block';
          if (isCorrect) {
            feedback.innerHTML = '<span style="color:var(--accent-emerald)">Correct! Brunch is formed by blending Break-fast and L-unch.</span>';
          } else {
            feedback.innerHTML = '<span style="color:var(--accent-crimson)">Incorrect. The correct answer is A) Brunch.</span>';
          }
        }
      </script>
    `;
    openModal('Interactive Quiz Zone', content);
  }

  else if (title === 'Bookmarks') {
    const bookmarks = JSON.parse(localStorage.getItem('en_notes_bookmarks')) || [];
    let bookmarkListHtml = '';
    
    if (bookmarks.length === 0) {
      bookmarkListHtml = '<p style="color: var(--text-muted); font-style: italic;">No sections bookmarked yet. Browse units and click "Bookmark Section" at the bottom of pages to save items here!</p>';
    } else {
      bookmarkListHtml = '<ul style="padding-left: 20px; line-height: 2;">';
      bookmarks.forEach(unit => {
        let name = '';
        let url = '';
        if (unit === 'unit-1') { name = 'Unit 1 — Vocabulary Building'; url = 'units/unit-1.html'; }
        else if (unit === 'unit-2') { name = 'Unit 2 — Basic Writing Skills'; url = 'units/unit-2.html'; }
        else if (unit === 'unit-3') { name = 'Unit 3 — Common Errors'; url = 'units/unit-3.html'; }
        else if (unit === 'unit-4') { name = 'Unit 4 — Sensible Writing'; url = 'units/unit-4.html'; }
        else if (unit === 'unit-5') { name = 'Unit 5 — Writing Practice & Formats'; url = 'units/unit-5.html'; }
        else if (unit === 'night-before') { name = 'Last-Minute Revision Checklist'; url = 'units/night-before.html'; }

        bookmarkListHtml += `<li><a href="${url}" style="font-family:'Playfair Display', serif; font-size:16px;">${name}</a></li>`;
      });
      bookmarkListHtml += '</ul>';
    }
    openModal('Your Saved Bookmarks', bookmarkListHtml);
  }

  else if (title === 'Chapter Notes') {
    content = `
      <div style="line-height:1.7;">
        <p style="margin-bottom:15px; color: var(--text-secondary);">Browse condensed study sheets quickly:</p>
        <ul style="padding-left: 20px; line-height: 2; font-family:'Playfair Display', serif; font-size: 16px;">
          <li><a href="units/unit-1.html">Word Formation & Origin Roots</a></li>
          <li><a href="units/unit-2.html">Active-Passive & Direct-Indirect Transformations</a></li>
          <li><a href="units/unit-3.html">SVA, Prepositions, Articles, and Redundancy Sheets</a></li>
          <li><a href="units/unit-4.html">Introduction, Conclusion, and Paragraph Structures</a></li>
          <li><a href="units/unit-5.html">Letter, CV, Email, and Précis Rules Cheat Sheets</a></li>
        </ul>
      </div>
    `;
    openModal('Chapter Notes Directory', content);
  }
}
