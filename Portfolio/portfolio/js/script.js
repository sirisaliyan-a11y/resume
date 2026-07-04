/**
 * Siri B C Portfolio — Main JavaScript
 * Handles: Theme, Navigation, Animations, Particles, EmailJS, Typing Effect
 */

(function () {
  'use strict';

  /* ==========================================
     Configuration
     ========================================== */
  const CONFIG = {
    // EmailJS — Replace with your credentials from https://www.emailjs.com/
    emailjs: {
      publicKey: 'YOUR_PUBLIC_KEY',
      serviceId: 'YOUR_SERVICE_ID',
      templateId: 'YOUR_TEMPLATE_ID'
    },
    typing: {
      strings: [
        'Computer Science Student',
        'Renewable Energy Enthusiast',
        'Data Analytics Enthusiast',
        'Software Developer'
      ],
      typeSpeed: 80,
      backSpeed: 45,
      backDelay: 2000,
      startDelay: 500
    }
  };

  /* ==========================================
     DOM Elements
     ========================================== */
  const DOM = {
    loader: document.getElementById('loader'),
    scrollProgress: document.getElementById('scroll-progress'),
    navbar: document.getElementById('navbar'),
    themeToggle: document.getElementById('theme-toggle'),
    themeIcon: document.getElementById('theme-icon'),
    backToTop: document.getElementById('back-to-top'),
    typedText: document.getElementById('typed-text'),
    contactForm: document.getElementById('contact-form'),
    formStatus: document.getElementById('form-status'),
    submitBtn: document.getElementById('submit-btn'),
    navLinks: document.querySelectorAll('.nav-link'),
    sections: document.querySelectorAll('section[id]'),
    statNumbers: document.querySelectorAll('.stat-number'),
    skillBars: document.querySelectorAll('.skill-progress')
  };

  /* ==========================================
     Loading Screen
     ========================================== */
  function initLoader() {
    document.body.classList.add('loading');

    window.addEventListener('load', () => {
      setTimeout(() => {
        DOM.loader.classList.add('hidden');
        document.body.classList.remove('loading');
        document.body.classList.add('loaded');
      }, 800);
    });
  }

  /* ==========================================
     Theme Toggle (Dark / Light Mode)
     ========================================== */
  function initTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    setTheme(savedTheme);

    DOM.themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      setTheme(next);
      localStorage.setItem('portfolio-theme', next);
    });
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    DOM.themeIcon.className = theme === 'dark'
      ? 'bi bi-sun-fill'
      : 'bi bi-moon-stars-fill';

    // Re-init particles with theme-aware colors
    if (typeof particlesJS !== 'undefined') {
      initParticles();
    }
  }

  /* ==========================================
     Scroll Progress Bar
     ========================================== */
  function initScrollProgress() {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      DOM.scrollProgress.style.width = `${progress}%`;
      DOM.scrollProgress.setAttribute('aria-valuenow', Math.round(progress));
    }, { passive: true });
  }

  /* ==========================================
     Sticky Navbar & Back to Top
     ========================================== */
  function initScrollHandlers() {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;

      // Navbar shadow on scroll
      DOM.navbar.classList.toggle('scrolled', scrollY > 50);

      // Back to top visibility
      DOM.backToTop.classList.toggle('visible', scrollY > 400);
    }, { passive: true });

    DOM.backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================================
     Active Navigation Link
     ========================================== */
  function initActiveNav() {
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          DOM.navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, observerOptions);

    DOM.sections.forEach((section) => observer.observe(section));

    // Close mobile menu on link click
    DOM.navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        const navCollapse = document.getElementById('navMenu');
        if (navCollapse.classList.contains('show')) {
          bootstrap.Collapse.getInstance(navCollapse)?.hide();
        }
      });
    });
  }

  /* ==========================================
     Typing Animation
     ========================================== */
  function initTypingEffect() {
    const { strings, typeSpeed, backSpeed, backDelay, startDelay } = CONFIG.typing;
    let stringIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const current = strings[stringIndex];

      if (isDeleting) {
        DOM.typedText.textContent = current.substring(0, charIndex - 1);
        charIndex--;
      } else {
        DOM.typedText.textContent = current.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? backSpeed : typeSpeed;

      if (!isDeleting && charIndex === current.length) {
        delay = backDelay;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        stringIndex = (stringIndex + 1) % strings.length;
        delay = 500;
      }

      setTimeout(type, delay);
    }

    setTimeout(type, startDelay);
  }

  /* ==========================================
     Particle.js Background
     ========================================== */
  function initParticles() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    if (typeof particlesJS === 'undefined') return;

    const container = document.getElementById('particles-js');
    if (container) container.innerHTML = '';

    particlesJS('particles-js', {
      particles: {
        number: { value: 60, density: { enable: true, value_area: 900 } },
        color: { value: isDark ? '#6366F1' : '#4F46E5' },
        shape: { type: 'circle' },
        opacity: {
          value: isDark ? 0.3 : 0.2,
          random: true,
          anim: { enable: true, speed: 0.5, opacity_min: 0.1, sync: false }
        },
        size: {
          value: 3,
          random: true,
          anim: { enable: true, speed: 2, size_min: 0.5, sync: false }
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: isDark ? '#8B5CF6' : '#06B6D4',
          opacity: isDark ? 0.15 : 0.12,
          width: 1
        },
        move: {
          enable: true,
          speed: 1.5,
          direction: 'none',
          random: true,
          straight: false,
          out_mode: 'out',
          bounce: false
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.4 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });
  }

  /* ==========================================
     AOS Animations
     ========================================== */
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80,
        disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      });
    }
  }

  /* ==========================================
     Animated Counter (Statistics)
     ========================================== */
  function initCounters() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    DOM.statNumbers.forEach((el) => observer.observe(el));
  }

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-count'));
    const isDecimal = el.hasAttribute('data-decimal');
    const duration = 1500;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;

      el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = isDecimal ? target.toFixed(1) : target;
      }
    }

    requestAnimationFrame(update);
  }

  /* ==========================================
     Skill Progress Bars
     ========================================== */
  function initSkillBars() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const width = entry.target.getAttribute('data-width');
          entry.target.style.width = `${width}%`;
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    DOM.skillBars.forEach((bar) => observer.observe(bar));
  }

  /* ==========================================
     EmailJS Contact Form
     ========================================== */
  function initContactForm() {
    if (typeof emailjs !== 'undefined' && CONFIG.emailjs.publicKey !== 'YOUR_PUBLIC_KEY') {
      emailjs.init(CONFIG.emailjs.publicKey);
    }

    DOM.contactForm.addEventListener('submit', handleFormSubmit);
  }

  async function handleFormSubmit(e) {
    e.preventDefault();

    if (!DOM.contactForm.checkValidity()) {
      DOM.contactForm.classList.add('was-validated');
      return;
    }

    const btnText = DOM.submitBtn.querySelector('.btn-text');
    const btnLoading = DOM.submitBtn.querySelector('.btn-loading');

    // Show loading state
    btnText.classList.add('d-none');
    btnLoading.classList.remove('d-none');
    DOM.submitBtn.disabled = true;
    hideFormStatus();

    // Check if EmailJS is configured
    if (CONFIG.emailjs.publicKey === 'YOUR_PUBLIC_KEY') {
      showFormStatus('EmailJS is not configured yet. Please update credentials in js/script.js', 'error');
      resetSubmitButton(btnText, btnLoading);
      return;
    }

    try {
      await emailjs.sendForm(
        CONFIG.emailjs.serviceId,
        CONFIG.emailjs.templateId,
        DOM.contactForm
      );

      showFormStatus('Message sent successfully! I\'ll get back to you soon.', 'success');
      DOM.contactForm.reset();
      DOM.contactForm.classList.remove('was-validated');
    } catch (error) {
      console.error('EmailJS Error:', error);
      showFormStatus('Failed to send message. Please try again or email me directly.', 'error');
    }

    resetSubmitButton(btnText, btnLoading);
  }

  function resetSubmitButton(btnText, btnLoading) {
    btnText.classList.remove('d-none');
    btnLoading.classList.add('d-none');
    DOM.submitBtn.disabled = false;
  }

  function showFormStatus(message, type) {
    DOM.formStatus.textContent = message;
    DOM.formStatus.className = `form-status show ${type}`;
  }

  function hideFormStatus() {
    DOM.formStatus.className = 'form-status';
  }

  /* ==========================================
     Smooth Scroll for Anchor Links
     ========================================== */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* ==========================================
     Lazy Loading Enhancement
     ========================================== */
  function initLazyLoad() {
    if ('loading' in HTMLImageElement.prototype) return;

    const images = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
          }
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach((img) => imageObserver.observe(img));
  }

  /* ==========================================
     Initialize All Modules
     ========================================== */
  function init() {
    initLoader();
    initTheme();
    initScrollProgress();
    initScrollHandlers();
    initActiveNav();
    initTypingEffect();
    initParticles();
    initAOS();
    initCounters();
    initSkillBars();
    initContactForm();
    initSmoothScroll();
    initLazyLoad();
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
