
  // ---------- header scroll state ----------
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });

  // ---------- mobile nav ----------
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  navToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('open');
    navToggle.innerHTML = mobileNav.classList.contains('open')
      ? '<svg class="icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' : '<svg class="icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
  });
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    navToggle.innerHTML = '<svg class="icon-inline" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
  }));

  // ---------- cursor glow ----------
  const glow = document.getElementById('cursorGlow');
  let gx = window.innerWidth/2, gy = window.innerHeight/3, cx = gx, cy = gy;
  window.addEventListener('mousemove', e => { gx = e.clientX; gy = e.clientY; });
  (function animateGlow(){
    cx += (gx - cx) * 0.08; cy += (gy - cy) * 0.08;
    glow.style.left = cx + 'px'; glow.style.top = cy + 'px';
    requestAnimationFrame(animateGlow);
  })();

  // ---------- typing effect ----------
  const roles = [
    'Full Stack Developer — React · Node · Java · Python',
    'Building interfaces that agree with the systems behind them.',
    'Currently open to Full Stack Developer roles.'
  ];
  const typeTarget = document.getElementById('typeTarget');
  let ri = 0, ci = 0, deleting = false;

  function typeLoop(){
    const current = roles[ri];
    if(!deleting){
      ci++;
      typeTarget.textContent = current.slice(0, ci);
      if(ci === current.length){ deleting = true; setTimeout(typeLoop, 1800); return; }
    } else {
      ci--;
      typeTarget.textContent = current.slice(0, ci);
      if(ci === 0){ deleting = false; ri = (ri+1) % roles.length; }
    }
    setTimeout(typeLoop, deleting ? 28 : 45);
  }
  typeLoop();

  // ---------- scroll reveal ----------
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // ---------- timeline node reveal ----------
  const tItems = document.querySelectorAll('.t-item');
  const tio = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add('in'); }
    });
  }, { threshold: 0.4 });
  tItems.forEach(el => tio.observe(el));

  // ---------- gold thread fill on scroll ----------
  const threadWrap = document.getElementById('threadWrap');
  const threadFill = document.getElementById('threadFill');
  function updateThread(){
    const rect = threadWrap.getBoundingClientRect();
    const vh = window.innerHeight;
    const total = rect.height;
    let progress = (vh * 0.75 - rect.top) / total;
    progress = Math.max(0, Math.min(1, progress));
    threadFill.style.height = (progress * 100) + '%';
  }
  window.addEventListener('scroll', updateThread);
  window.addEventListener('resize', updateThread);
  updateThread();

  // ---------- project card spotlight ----------
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // ---------- contact form ----------
  // Delivers straight to snehalbhandare0117@gmail.com via FormSubmit.
  // NOTE: the very first submission after this page goes live triggers a
  // one-time confirmation email from FormSubmit to that inbox — click the
  // "activate" link in it once, and every submission after that arrives
  // automatically with no further setup.
  const form = document.getElementById('contactForm');
  const status = document.getElementById('cf-status');
  const submitBtn = document.getElementById('cf-submit');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const endpoint = form.getAttribute('action');

    submitBtn.disabled = true;
    status.textContent = 'Sending…';
    status.className = 'form-status';

    try{
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });
      if(res.ok){
        status.textContent = 'Message sent — thank you! I\'ll reply soon.';
        status.className = 'form-status ok';
        form.reset();
      } else {
        throw new Error('Request failed');
      }
    } catch(err){
      // Fallback: open the visitor's email client pre-filled.
      const name = document.getElementById('cf-name').value;
      const email = document.getElementById('cf-email').value;
      const message = document.getElementById('cf-message').value;
      const subject = encodeURIComponent('Portfolio contact from ' + name);
      const body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
      window.location.href = `mailto:snehalbhandare0117@gmail.com?subject=${subject}&body=${body}`;
      status.textContent = 'Opening your email app to send this instead…';
      status.className = 'form-status ok';
    } finally {
      submitBtn.disabled = false;
    }
  });

  // ---------- resume download ----------
  document.getElementById('resumeBtn').addEventListener('click', function(e){
    e.preventDefault();
    const link = document.createElement('a');
    link.href = 'assets/resume/Snehal_Shahaji_Bhandare_Resume.pdf';
    link.download = 'Snehal_Shahaji_Bhandare_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

  // ---------- certificate viewer (in-page modal — avoids popup blockers) ----------
  const certFiles = {
    NPTEL: "assets/certificates/nptel-java.png",
    FORK: "assets/certificates/fork-react.png",
    COREJAVA: "assets/certificates/core-java.png",
    CLANG: "assets/certificates/c-language.png",
    CPPLANG: "assets/certificates/cpp-language.png",
    AMPLIFIER: "assets/certificates/amplifier-web-python.jpg"
  };
  const certModal = document.getElementById('certModal');
  const certModalBody = document.getElementById('certModalBody');
  const certModalBackdrop = document.getElementById('certModalBackdrop');
  const certModalClose = document.getElementById('certModalClose');

  function openCertModal(dataUri){
    certModalBody.innerHTML = `<img src="${dataUri}" alt="Certificate">`;
    certModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeCertModal(){
    certModal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { certModalBody.innerHTML = ''; }, 350);
  }

  document.querySelectorAll('.cert-view-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const key = btn.getAttribute('data-cert');
      openCertModal(certFiles[key]);
    });
  });
  certModalBackdrop.addEventListener('click', closeCertModal);
  certModalClose.addEventListener('click', closeCertModal);
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && certModal.classList.contains('open')) closeCertModal();
  });

  // ---------- cert row golden glassmorphism highlight on click ----------
  document.querySelectorAll('.cert-row').forEach(row => {
    row.addEventListener('click', () => {
      document.querySelectorAll('.cert-row.active').forEach(r => {
        if(r !== row) r.classList.remove('active');
      });
      row.classList.toggle('active');
    });
  });

  // ---------- skill concept modal ----------
  const SKILL_DATA = {
    c: {
      title: 'C',
      concepts: ['Variables & Data Types','Operators & Expressions','Control Flow (if-else, switch, loops)','Functions & Recursion','Arrays & Strings','Pointers & Pointer Arithmetic','Structures & Unions','File Handling','Dynamic Memory Allocation (malloc/calloc/free)','Storage Classes','Preprocessor Directives'],
      repo: 'https://github.com/01-Snehal/C-Programming'
    },
    corejava: {
      title: 'Core Java',
      concepts: ['OOP Fundamentals (Class, Object, Inheritance, Polymorphism, Encapsulation, Abstraction)','Constructors & this/super Keywords','Exception Handling (try-catch-finally, custom exceptions)','Collections Framework (ArrayList, HashMap, HashSet)','Multithreading Basics','String Handling & StringBuilder','Interfaces & Abstract Classes','Java I/O Streams','Generics','Access Modifiers & Packages']
    },
    python: {
      title: 'Python',
      concepts: ['Core Syntax & Data Types','Lists, Tuples, Dictionaries & Sets','Functions & Lambda Expressions','OOP in Python (Classes, Inheritance)','File Handling','Exception Handling','Modules & Packages','List & Dict Comprehensions','Raspberry Pi GPIO Handling','Basic Automation Scripts'],
      repo: 'https://github.com/01-Snehal/Python-Programming'
    },
    html: {
      title: 'HTML5',
      concepts: ['Semantic HTML','Forms & Validation','Accessibility Basics','Media Embedding','HTML5 APIs Basics'],
      repo: 'https://github.com/01-Snehal/Web-Development'
    },
    css: {
      title: 'CSS3',
      concepts: ['Flexbox','CSS Grid','Animations & Transitions','Responsive Design / Media Queries','Custom Properties (Variables)'],
      repo: 'https://github.com/01-Snehal/Web-Development'
    },
    js: {
      title: 'JavaScript',
      concepts: ['DOM Manipulation','Event Handling','ES6+ (Arrow Functions, Destructuring, Spread/Rest)','Fetch API / AJAX','Async/Await & Promises','JSON Handling'],
      repo: 'https://github.com/01-Snehal/Web-Development'
    },
    bootstrap: {
      title: 'Bootstrap',
      concepts: ['Grid System','Responsive Utility Classes','Prebuilt Components (Navbar, Modals, Cards)','Customizing Themes'],
      repo: 'https://github.com/01-Snehal/Web-Development'
    },
    react: {
      title: 'React.js',
      concepts: ['Components & Props','State & Hooks (useState, useEffect)','Component Lifecycle','React Router Basics','Conditional Rendering','Lists & Keys','Forms in React']
    },
    node: {
      title: 'Node.js',
      concepts: ['Express.js Basics','REST API Development','Middleware','npm & Package Management','Handling Requests/Responses','Connecting to Databases']
    },
    mysql: {
      title: 'MySQL',
      concepts: ['Schema Design','SQL Queries (Joins, Subqueries)','CRUD Operations','Normalization Basics','Indexes']
    },
    mongodb: {
      title: 'MongoDB',
      concepts: ['Document-Based Data Modeling','CRUD with Mongoose/Driver','Collections & Queries','Aggregation Basics']
    }
  };

  const skillModal = document.getElementById('skillModal');
  const skillModalBody = document.getElementById('skillModalBody');
  const skillModalBackdrop = document.getElementById('skillModalBackdrop');
  const skillModalClose = document.getElementById('skillModalClose');

  function openSkillModal(key){
    const data = SKILL_DATA[key];
    if(!data) return;
    const chips = data.concepts.map(c => `<span class="skill-concept-chip">${c}</span>`).join('');
    const repoLink = data.repo
      ? `<a class="skill-modal-repo-link" href="${data.repo}" target="_blank" rel="noopener">View Repository →</a>`
      : '';
    skillModalBody.innerHTML = `
      <div class="skill-modal-eyebrow">Core Concepts</div>
      <div class="skill-modal-title italic-serif">${data.title}</div>
      <div class="skill-concept-list">${chips}</div>
      ${repoLink}
    `;
    skillModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeSkillModal(){
    skillModal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { skillModalBody.innerHTML = ''; }, 350);
  }

  document.querySelectorAll('.chip.clickable').forEach(chip => {
    chip.addEventListener('click', () => {
      const key = chip.getAttribute('data-skill');
      openSkillModal(key);
    });
  });
  skillModalBackdrop.addEventListener('click', closeSkillModal);
  skillModalClose.addEventListener('click', closeSkillModal);
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && skillModal.classList.contains('open')) closeSkillModal();
  });

  // ---------- portrait 3D tilt ----------
  const portraitStage = document.querySelector('.portrait-stage');
  const portraitCard = document.getElementById('portraitCard');
  if(portraitStage && portraitCard){
    portraitStage.addEventListener('mousemove', (e) => {
      const r = portraitStage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      portraitCard.style.transform = `rotateY(${px * 16}deg) rotateX(${-py * 16}deg) scale(1.02)`;
    });
    portraitStage.addEventListener('mouseleave', () => {
      portraitCard.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
    });
  }

  // ---------- smooth anchor offset for fixed header ----------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
      const id = this.getAttribute('href');
      if(id.length > 1){
        const target = document.querySelector(id);
        if(target){
          e.preventDefault();
          const y = target.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    });
  });
