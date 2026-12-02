document.addEventListener('DOMContentLoaded', () => {
  /* =========================================
     1. MOBILE NAVIGATION MENU
     ========================================= */
  const menuToggle = document.getElementById('menu-toggle');
  const menuIcon = document.getElementById('menu-icon');
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  menuToggle.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', isOpen);
    menuIcon.className = isOpen ? 'bx bx-x' : 'bx bx-menu';
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navbar.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuIcon.className = 'bx bx-menu';
    });
  });

  /* =========================================
     2. STICKY HEADER, ACTIVE NAV & BACK-TO-TOP
     ========================================= */
  const header = document.getElementById('header');
  const backToTopBtn = document.getElementById('backToTop');
  const sections = document.querySelectorAll('section[id]');

  function handleScroll() {
    const scrollY = window.scrollY;

    // Header shadow on scroll
    header.classList.toggle('scrolled', scrollY > 40);

    // Show/hide Back to Top button
    backToTopBtn.classList.toggle('show', scrollY > 450);

    // Highlight active section in navigation
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', handleScroll);
  handleScroll();

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* =========================================
     3. SCROLL REVEAL & ANIMATED SKILL BARS
     ========================================= */
  const revealElements = document.querySelectorAll('.reveal');
  const progressBars = document.querySelectorAll('.progress-fill');

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add('visible');

        // Animate progress bar if inside a skill card
        const bar = entry.target.querySelector('.progress-fill');
        if (bar) {
          bar.style.width = bar.getAttribute('data-width');
        }

        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  revealElements.forEach((el) => observer.observe(el));

  /* =========================================
     4. CONTACT FORM VALIDATION & SUBMISSION
     ========================================= */
  const contactForm = document.getElementById('contact-form');
  const fullNameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const formStatus = document.getElementById('formStatus');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const subjectError = document.getElementById('subjectError');
  const messageError = document.getElementById('messageError');

  function setError(input, errorEl, message) {
    input.classList.add('invalid');
    errorEl.textContent = message;
  }

  function clearError(input, errorEl) {
    input.classList.remove('invalid');
    errorEl.textContent = '';
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Real-time error clearing on input
  [
    [fullNameInput, nameError],
    [emailInput, emailError],
    [subjectInput, subjectError],
    [messageInput, messageError],
  ].forEach(([input, errorEl]) => {
    input.addEventListener('input', () => clearError(input, errorEl));
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formStatus.className = 'form-status';
    formStatus.textContent = '';

    let isValid = true;

    const nameVal = fullNameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const subjectVal = subjectInput.value.trim();
    const messageVal = messageInput.value.trim();

    if (nameVal.length < 2) {
      setError(fullNameInput, nameError, 'Please enter your full name (at least 2 characters).');
      isValid = false;
    } else {
      clearError(fullNameInput, nameError);
    }

    if (!isValidEmail(emailVal)) {
      setError(emailInput, emailError, 'Please enter a valid email address.');
      isValid = false;
    } else {
      clearError(emailInput, emailError);
    }

    if (subjectVal.length < 3) {
      setError(subjectInput, subjectError, 'Please enter a subject (at least 3 characters).');
      isValid = false;
    } else {
      clearError(subjectInput, subjectError);
    }

    if (messageVal.length < 10) {
      setError(messageInput, messageError, 'Message must be at least 10 characters long.');
      isValid = false;
    } else {
      clearError(messageInput, messageError);
    }

    if (isValid) {
      formStatus.classList.add('success');
      formStatus.textContent = `Thank you, ${nameVal}! Your message has been sent successfully.`;
      contactForm.reset();
    }
  });

  /* =========================================
     5. PROJECT PREVIEW MODAL & DYNAMIC YEAR
     ========================================= */
  const modal = document.getElementById('projectModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalClose = document.getElementById('modalClose');
  const modalOkBtn = document.getElementById('modalOkBtn');
  const demoTriggers = document.querySelectorAll('.demo-trigger');

  demoTriggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      modalTitle.textContent = btn.getAttribute('data-project');
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  modalClose.addEventListener('click', closeModal);
  modalOkBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Set current year in footer automatically
  document.getElementById('currentYear').textContent = new Date().getFullYear();
});