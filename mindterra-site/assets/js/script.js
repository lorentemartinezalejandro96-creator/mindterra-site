// ===== MindTerra - Script.js =====
// Interacciones básicas: menú móvil responsivo y validación de formulario

(function() {
  'use strict';

  // ===== Toggle del menú móvil =====
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function(e) {
      e.preventDefault();
      siteNav.classList.toggle('show');
    });

    // Cerrar menú al hacer clic en un enlace
    const navLinks = siteNav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        siteNav.classList.remove('show');
      });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', function(e) {
      if (!e.target.closest('.site-header')) {
        siteNav.classList.remove('show');
      }
    });
  }

  // ===== Validación del formulario de contacto =====
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Obtener valores
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const privacy = document.getElementById('privacy').checked;

      // Limpiar estado previo
      formStatus.className = 'form-status';

      // Validación
      if (!name) {
        showError('Por favor, completa tu nombre.');
        return;
      }

      if (!email || !isValidEmail(email)) {
        showError('Por favor, ingresa un email válido.');
        return;
      }

      if (!message) {
        showError('Por favor, escribe un mensaje.');
        return;
      }

      if (!privacy) {
        showError('Debes aceptar la política de privacidad.');
        return;
      }

      // Si todo está bien (simulamos envío)
      showSuccess(`¡Gracias, ${name}! Tu mensaje ha sido enviado (simulado). Nos pondremos en contacto pronto.`);
      contactForm.reset();
    });

    function isValidEmail(email) {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(email);
    }

    function showError(msg) {
      formStatus.textContent = '❌ ' + msg;
      formStatus.classList.add('error');
    }

    function showSuccess(msg) {
      formStatus.textContent = '✓ ' + msg;
      formStatus.classList.add('success');
    }
  }

  // ===== Smooth scroll para enlaces internos =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && document.querySelector(href)) {
        e.preventDefault();
        const target = document.querySelector(href);
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ===== Animación simple al scroll =====
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observar todos los cards y elementos con clase animada
  document.querySelectorAll('.card, .service-item, .value-card, .pricing-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

})();