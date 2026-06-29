// ===== PARTICLES BACKGROUND =====
function createParticles() {
  const container = document.querySelector('.bg-particles');
  if (!container) return;
  
  const colors = ['#a855f7', '#6366f1', '#38bdf8', '#fbbf24', '#4ade80'];
  
  for (let i = 0; i < 40; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    const size = Math.random() * 4 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.background = color;
    particle.style.boxShadow = `0 0 ${size * 2}px ${color}`;
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    
    container.appendChild(particle);
  }
}

// ===== NAVBAR SCROLL EFFECT =====
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile hamburger
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // Set active link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ===== SCROLL REVEAL ANIMATION =====
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}

// ===== COIN RAIN ON DOWNLOAD =====
function triggerCoinRain() {
  const rainContainer = document.createElement('div');
  rainContainer.classList.add('coin-rain');
  document.body.appendChild(rainContainer);

  for (let i = 0; i < 30; i++) {
    const coin = document.createElement('img');
    coin.src = 'images/coin.png';
    coin.style.width = (Math.random() * 24 + 16) + 'px';
    coin.style.left = Math.random() * 100 + '%';
    coin.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
    coin.style.animationDelay = (Math.random() * 1) + 's';
    rainContainer.appendChild(coin);
  }

  setTimeout(() => rainContainer.remove(), 4000);
}

// ===== FEEDBACK FORM =====
function initFeedbackForm() {
  const form = document.getElementById('feedbackForm');
  if (!form) return;

  // Star rating
  const stars = form.querySelectorAll('.rating-stars label');
  stars.forEach(star => {
    star.addEventListener('mouseenter', function() {
      const value = parseInt(this.dataset.value);
      stars.forEach(s => {
        s.style.color = parseInt(s.dataset.value) <= value ? '#fbbf24' : '#64748b';
      });
    });
  });

  const starsContainer = form.querySelector('.rating-stars');
  if (starsContainer) {
    starsContainer.addEventListener('mouseleave', function() {
      const checked = form.querySelector('input[name="rating"]:checked');
      stars.forEach(s => {
        if (checked) {
          s.style.color = parseInt(s.dataset.value) <= parseInt(checked.value) ? '#fbbf24' : '#64748b';
        } else {
          s.style.color = '#64748b';
        }
      });
    });
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Collect form data
    const formData = new FormData(form);
    const data = {};
    formData.forEach((value, key) => data[key] = value);

    // Show success
    form.style.display = 'none';
    const success = document.querySelector('.form-success');
    if (success) {
      success.classList.add('show');
      triggerCoinRain();
    }

    // Reset after delay
    setTimeout(() => {
      form.style.display = 'block';
      form.reset();
      if (success) success.classList.remove('show');
      stars.forEach(s => s.style.color = '#64748b');
    }, 5000);
  });
}

// ===== SMOOTH SCROLL FOR ANCHORS =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ===== TYPED TEXT EFFECT =====
function typeText(element, text, speed = 50) {
  if (!element) return;
  let i = 0;
  element.textContent = '';
  
  function type() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

// ===== DOWNLOAD BUTTON HANDLER =====
function initDownloadButtons() {
  document.querySelectorAll('[data-download]').forEach(btn => {
    btn.addEventListener('click', function(e) {
      triggerCoinRain();
    });
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', function() {
  createParticles();
  initNavbar();
  initScrollReveal();
  initSmoothScroll();
  initFeedbackForm();
  initDownloadButtons();
});
