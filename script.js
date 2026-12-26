// ============================================
// KYREE BLANFORD PORTFOLIO - INTERACTIONS
// Typing name, menu and scroll reveal
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initTypingEffect();
  initReplay();
  initNavbar();
  initSmoothReveal();
});

// ============================================
// 2. TYPING EFFECT
// ============================================
function initTypingEffect() {
  const textElement = document.getElementById('typingText');
  if (!textElement) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    textElement.textContent = 'Kyree Blanford';
    return;
  }

  const phrases = [
    'Kyree Blanford',
    'ECE Student',
    'Future Embedded Engineer',
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;

  function type() {
    const currentPhrase = phrases[phraseIndex];
    const displayText = currentPhrase.substring(0, charIndex);
    textElement.textContent = displayText;

    if (!isDeleting && !isPaused) {
      charIndex++;
      if (charIndex > currentPhrase.length) {
        isPaused = true;
        setTimeout(() => {
          isPaused = false;
          isDeleting = true;
          type();
        }, 2000);
        return;
      }
    } else if (isDeleting) {
      charIndex--;
      if (charIndex <= 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(type, 500);
        return;
      }
    }

    const speed = isDeleting ? 40 : 80;
    setTimeout(type, speed);
  }

  type();
}

// ============================================
// 3. NAVBAR
// ============================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav-links');

  if (!navbar || !navToggle || !navLinks) return;

  // Scroll effect
  let lastScrollY = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScrollY = scrollY;
  });

  // Mobile toggle
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    }
  });
}

// ============================================
// 4. SCROLL REVEAL ANIMATIONS
// ============================================
function initSmoothReveal() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all glass cards and sections
  document.querySelectorAll('.glass, .section-title').forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// ============================================
// REPLAY: the first real catch, at 3x speed
// ============================================
function initReplay() {
  const button = document.getElementById('replayBtn');
  const steps = [...document.querySelectorAll('.replay-steps li')];
  if (!button || !steps.length) return;

  button.addEventListener('click', () => {
    button.disabled = true;
    steps.forEach((step) => step.classList.add('waiting'));
    const start = performance.now();

    function tick(now) {
      const seconds = Math.min(21, ((now - start) / 1000) * 3);
      steps.forEach((step) => {
        if (seconds >= Number(step.dataset.at)) step.classList.remove('waiting');
      });
      button.textContent = `12:04:${20 + Math.floor(seconds)}`;
      if (seconds < 21) {
        requestAnimationFrame(tick);
      } else {
        button.textContent = 'Replay it';
        button.disabled = false;
      }
    }

    requestAnimationFrame(tick);
  });
}
