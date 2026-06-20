/* ==========================================================================
   app.js — Portfolio Irene Reyes Carmona

   Arquitectura: objeto App con módulos independientes.

   Módulos:
     - App.availability  Estado de disponibilidad (open/listening/not-looking/closed)
     - App.i18n          Internacionalización ES/EN
     - App.nav           Navegación (scroll, active section, hamburger)
     - App.reveal        Scroll reveal + stagger con IntersectionObserver
     - App.form          Validación y envío del formulario de contacto
     - App.copyEmail     Botón copiar email con feedback
     - App.footer        Año dinámico en footer
     - App.console       Mensaje en consola del navegador

   Para cambiar el estado de disponibilidad:
     - Modificar el atributo data-availability en <body>
     - Valores: 'open' | 'listening' | 'not-looking' | 'closed'

   Para actualizar la sección "Ahora":
     - Editar los <li class="now__item"> en index.html
     - Actualizar el atributo data-i18n="now.updated" con el mes/año actual
     - Actualizar las traducciones en App.i18n.en
   ========================================================================== */

'use strict';

const App = {

  /* ========================================================================
     Module: availability — Estado de disponibilidad
     ======================================================================== */

  availability: {
    badgeTextKey() {
      const state = document.body.dataset.availability || 'open';
      return 'hero.badge.' + state;
    },

    availabilityTitleKey() {
      const state = document.body.dataset.availability || 'open';
      return 'availability.title.' + state;
    },

    getCurrentState() {
      return document.body.dataset.availability || 'open';
    }
  },


  /* ========================================================================
     Module: i18n
     ======================================================================== */

  i18n: {
    STORAGE_KEY: 'irene-portfolio-lang',
    currentLang: 'es',

    es: {
      'hero.badge.open': 'disponible para trabajar',
      'hero.badge.listening': 'escuchando oportunidades',
      'hero.badge.not-looking': 'no buscando activamente',
      'hero.badge.closed': 'no disponible',

      'availability.title.open': 'Abierta a oportunidades',
      'availability.title.listening': 'Escuchando oportunidades',
      'availability.title.not-looking': 'No buscando activamente',
      'availability.title.closed': 'No disponible',
    },

    en: {
      'nav.skip': 'Skip to content',
      'nav.about': 'about',
      'nav.stack': 'stack',
      'nav.approach': 'approach',
      'nav.projects': 'projects',
      'nav.contact': 'contact',

      'hero.badge.open': 'available for work',
      'hero.badge.listening': 'listening to opportunities',
      'hero.badge.not-looking': 'not actively looking',
      'hero.badge.closed': 'not available',
      'hero.subtitle.primary': 'Full Stack Developer · Java · Spring Boot · PHP',
      'hero.subtitle.secondary': 'Production experience at VIEWNEXT (IBM Group). Remote or on-site in Extremadura, Spain.',
      'hero.cta.primary': 'View projects',
      'hero.cta.secondary': 'Get in touch',
      'hero.scroll': 'scroll',

      'now.label': 'Now',
      'now.updated': 'Updated Jun 2026',
      'now.item1': 'Recently finished my dual vocational internship at Viewnext (Jun 2026)',
      'now.item2': 'Looking to join a team where code solves real problems',
      'now.item3': 'Deepening into distributed architectures and microservices patterns',
      'now.item4': 'Laying the groundwork for a collaborative project with DAW classmates',

      'about.label': '01 — about',
      'about.heading': 'I understand the system before touching the code.',

      'prior.heading': 'Before code',
      'prior.incalexa': 'FTTH / FTTN networks',
      'prior.alarcon': 'Technical documentation',
      'prior.wight': 'Technical office (EN)',

      'exp.role': 'Software Developer · Dual Vocational Internship',
      'exp.dates': 'Feb 2026 – Jun 2026',
      'exp.p1.title': 'Project 1 — Production application (insurance sector)',
      'exp.p1.item1': 'Analysed and resolved incidents on a production Java monolith application, working directly on real enterprise codebase in the insurance sector.',
      'exp.p1.item2': 'Executed functional tests to validate fixes in the production environment.',
      'exp.p2.title': 'Project 2 — Microservices architecture',

      'edu.label': 'Education',
      'edu.daw': 'Higher Vocational Degree in Web Application Development',
      'edu.bim': 'Specialisation Diploma in Building Information Modelling (BIM)',
      'edu.building': 'Higher Vocational Degree in Building Projects',
      'cert.html': 'HTML & CSS 1-2 · Google',
      'cert.js': 'JavaScript Essentials 1-2 · Cisco',
      'cert.python': 'Python Essentials 1-2 · Cisco',

      'stack.label': '02 — tech stack',
      'stack.heading': 'Technologies I actually use.',
      'stack.subtitle': 'I only list technologies I have used in real projects. The levels reflect my real confidence with each one.',
      'stack.cat.backend': 'Backend',
      'stack.cat.frontend': 'Frontend',
      'stack.cat.db': 'Database',
      'stack.cat.devops': 'DevOps & Methodology',
      'stack.cat.testing': 'Testing & Quality',
      'stack.legend.daily': 'Daily use — full confidence',
      'stack.legend.strong': 'Regular use — comfortable with docs',
      'stack.legend.learning': 'In training',

      'approach.label': '03 — approach',
      'approach.heading': 'My working principles.',
      'approach.subtitle': 'Every principle is verifiable in my public repositories.',
      'approach.p1.title': 'I document every technical decision',
      'approach.p1.proof': '27 Architecture Decision Records in the Exam Generator — every architectural choice justified in writing.',
      'approach.p2.title': 'I test before I ship',
      'approach.p2.proof': '590 tests with ≥80% coverage (JaCoCo) in Java, PHPUnit + Playwright in PHP. The build fails if the threshold is not met.',
      'approach.p3.title': 'I follow established standards',
      'approach.p3.proof': 'PSR-7, PSR-14 and PSR-15 in Komorebi. RFC 7807 for errors and OpenAPI 3.0 for documentation in the Exam API.',
      'approach.p4.title': 'I think about who maintains the code after me',
      'approach.p4.proof': 'Clean code practices learned at Viewnext on a real production monolith. Descriptive naming, separation of concerns, Javadoc and PHPDoc documentation.',

      'projects.label': '04 — projects',
      'projects.heading': 'Projects in production and open source.',
      'projects.subtitle': 'Public repositories with their context, technical decisions and real metrics.',
      'projects.viewnext.badge': 'Real Project · VIEWNEXT (IBM)',
      'projects.viewnext.title': 'Exam Generator API',
      'projects.viewnext.desc': 'REST API for test-based exam management, built with a complete microservices architecture during my dual vocational internship at VIEWNEXT. Evolved over 4 documented sprints: from a CRUD monolith to 6 production-ready microservices.',
      'projects.contribution.label': '— My contribution',
      'projects.viewnext.contribution': 'Full design of the 6-microservice architecture, implementation of stateless JWT authentication with RBAC, CI/CD pipeline with Jenkins and GitHub Actions, 27 Architecture Decision Records documenting every technical decision, and a 590-test suite with ≥80% coverage verified by JaCoCo.',

      'sprint.s1': 'CRUD + Roles',
      'sprint.s2': 'JWT + Permissions + Incidents',
      'sprint.s3': 'Docker + CI/CD + 2 services',
      'sprint.s4': '6 microservices + Gateway + Redis',

      'metrics.microservices': 'microservices',
      'metrics.tests': 'tests GREEN',
      'metrics.coverage': 'coverage',
      'metrics.adrs': 'ADRs',

      'projects.link.repo': 'View repository',
      'projects.link.demo': 'Live demo',
      'projects.status.live': '● live',
      'projects.status.wip': '● in design',

      'projects.komorebi.desc': 'Full-stack platform for the operational management of a fictional chain of fourteen Japanese-themed cafés. Custom MVC framework in PHP 8.4 without Laravel or Symfony, real-time Kitchen Display System via SSE, RBAC with 7 roles and production deployment on Railway.',
      'projects.komorebi.metrics': '250+ routes · 53 services · 95+ endpoints · 7 RBAC roles · WCAG 2.1 AA',
      'projects.challenge.label': '— The problem I solved',
      'projects.komorebi.challenge': 'Building a complete MVC framework from scratch following PSR-7, PSR-14 and PSR-15 without relying on Laravel or Symfony — proving I understand what frameworks do under the hood, not just how to use them.',

      'projects.collab.title': 'Academic Analysis Platform',
      'projects.collab.status': '● in design',
      'projects.collab.desc': 'Exploring with two classmates the feasibility of a university academic analysis platform built on public data sources. Early-stage project: preliminary research completed, scope being defined.',
      'projects.collab.metrics': '3 people · 27,000+ subject records · time series since 2008',
      'projects.collab.challenge.label': '— What we are exploring',
      'projects.collab.challenge': 'Using open data to answer questions that no one is currently answering about the university system. The data is there. What is missing are the tools to ask the right questions.',
      'projects.collab.chip': 'Stack to be defined',

      'contact.label': '05 — contact',
      'contact.heading': "Let's talk.",
      'contact.cta.text': 'Have a project that needs solid backend? A team looking for someone who already knows how to work in production? Drop me a line — no strings attached.',
      'contact.cv': 'Download CV (PDF, in Spanish)',
      'contact.copy': 'Copy',

      'availability.title.open': 'Open to opportunities',
      'availability.title.listening': 'Listening to opportunities',
      'availability.title.not-looking': 'Not actively looking',
      'availability.title.closed': 'Not available',
      'availability.roles': 'Roles',
      'availability.roles.value': 'Backend · Full Stack',
      'availability.mode': 'Mode',
      'availability.mode.value': 'Remote · On-site Extremadura',
      'availability.when': 'Available',
      'availability.when.value': 'Immediate',

      'form.name.label': 'Name',
      'form.name.placeholder': 'Your name',
      'form.email.label': 'Email',
      'form.email.placeholder': 'you@email.com',
      'form.message.label': 'Message',
      'form.message.placeholder': 'Tell me how I can help...',
      'form.submit': 'Send message',
      'form.note': 'I reply within 48h.',

      'colophon.heading': 'About this portfolio',
      'colophon.text': 'This page is HTML, CSS and vanilla JavaScript. No frameworks, no build step, no npm dependencies. Served by NGINX in a Docker container deployed on Railway.',
      'colophon.text2': 'For a single-page static site, a framework adds complexity without real benefit. Vanilla with best practices is faster, more maintainable, and shows I understand the web platform without abstractions.',
      'colophon.link': 'View portfolio source',

      'footer.crafted': 'Designed and coded by hand',
    },

    richTexts: {
      es: {
        'hero.title': [
          { text: 'Resuelvo problemas reales escribiendo código que ' },
          { text: 'funciona.', bold: true }
        ],
        'about.p1': [
          { text: 'Lo que más me gusta de la tecnología es ' },
          { text: 'resolver problemas que importan', bold: true },
          { text: '. No me refiero solo a bugs o incidencias — me refiero a entender cómo funciona un sistema, encontrar dónde falla y construir algo que lo mejore.' }
        ],
        'about.p2': [
          { text: 'Eso lo he hecho toda mi carrera, aunque no siempre escribiendo código. He elaborado documentación técnica para proyectos de edificación, diseñado redes de fibra óptica, coordinado equipos multidisciplinares y trabajado íntegramente en inglés en un estudio de arquitectura en ' },
          { text: 'Reino Unido', bold: true },
          { text: '. Cada sector me enseñó una forma distinta de abordar lo mismo: un sistema complejo que alguien necesita que funcione.' }
        ],
        'about.p3': [
          { text: 'Hoy eso lo hago con ' },
          { text: 'Java, Spring Boot, PHP', bold: true },
          { text: ' y las herramientas que hagan falta. Lo que me traje de todo lo anterior no es solo un listado de aptitudes — es una forma de pensar: entender el problema antes de tocar el código, documentar las decisiones, saber que el trabajo técnico solo tiene sentido si facilita el trabajo de otros.' }
        ],
        'about.p4': [
          { text: 'Me interesa crecer en entornos donde ' },
          { text: 'el código resuelve problemas reales', bold: true },
          { text: '.' }
        ],
        'exp.p2.item1': [
          { text: 'Diseñé y desarrollé una API REST con ' },
          { text: '6 microservicios independientes', bold: true },
          { text: ' usando Spring Boot 4, Spring Cloud Gateway, Eureka, Redis y Docker Compose con 15 servicios orquestados.' }
        ],
        'exp.p2.item2': [
          { text: 'Implementé autenticación ' },
          { text: 'JWT stateless con RBAC', bold: true },
          { text: ' y pipeline CI/CD completo con Jenkins, GitHub Actions y SonarQube.' }
        ],
        'exp.p2.item3': [
          { text: 'Documenté 27 Architecture Decision Records (ADRs) y mantuve ' },
          { text: '≥80% de cobertura', bold: true },
          { text: ' de tests con JaCoCo en los 590 tests del proyecto.' }
        ],
        'contact.desc': [
          { text: 'Busco incorporarme a un equipo donde el código resuelva problemas reales. Disponible para trabajo ' },
          { text: 'remoto', bold: true },
          { text: ' o ' },
          { text: 'presencial en Extremadura', bold: true },
          { text: ' (Cáceres / Mérida). Abierta a roles backend y full stack.' }
        ],
      },
      en: {
        'hero.title': [
          { text: 'I solve real problems by writing code that ' },
          { text: 'works.', bold: true }
        ],
        'about.p1': [
          { text: 'What I love most about technology is ' },
          { text: 'solving problems that matter', bold: true },
          { text: '. Not just bugs or incidents — I mean understanding how a system works, finding where it fails, and building something that makes it better.' }
        ],
        'about.p2': [
          { text: "I've done that throughout my entire career, though not always by writing code. I've produced technical documentation for building projects, designed fibre optic networks, coordinated multidisciplinary teams, and worked entirely in English at an architecture firm in the " },
          { text: 'United Kingdom', bold: true },
          { text: '. Each sector taught me a different way to approach the same challenge: a complex system that someone needs to work.' }
        ],
        'about.p3': [
          { text: 'Today I do that with ' },
          { text: 'Java, Spring Boot, PHP', bold: true },
          { text: " and whatever tools the job requires. What I brought from all of that is not just a list of skills — it's a way of thinking: understand the problem before touching the code, document your decisions, and know that technical work only makes sense if it makes someone else's work easier." }
        ],
        'about.p4': [
          { text: 'I want to grow in environments where ' },
          { text: 'code solves real problems', bold: true },
          { text: '.' }
        ],
        'exp.p2.item1': [
          { text: 'Designed and developed a REST API with ' },
          { text: '6 independent microservices', bold: true },
          { text: ' using Spring Boot 4, Spring Cloud Gateway, Eureka, Redis and Docker Compose with 15 orchestrated services.' }
        ],
        'exp.p2.item2': [
          { text: 'Implemented ' },
          { text: 'stateless JWT authentication with RBAC', bold: true },
          { text: ' and a complete CI/CD pipeline using Jenkins, GitHub Actions and SonarQube.' }
        ],
        'exp.p2.item3': [
          { text: 'Documented 27 Architecture Decision Records (ADRs) and maintained ' },
          { text: '≥80% test coverage', bold: true },
          { text: ' with JaCoCo across 590 tests.' }
        ],
        'contact.desc': [
          { text: 'I am looking to join a team where code solves real problems. Available for ' },
          { text: 'remote', bold: true },
          { text: ' work or ' },
          { text: 'on-site in Extremadura', bold: true },
          { text: ' (Cáceres / Mérida). Open to backend and full stack roles.' }
        ],
      }
    },

    renderRichText(element, segments) {
      element.textContent = '';
      for (const segment of segments) {
        if (segment.bold) {
          const strong = document.createElement('strong');
          strong.textContent = segment.text;
          element.appendChild(strong);
        } else {
          element.appendChild(document.createTextNode(segment.text));
        }
      }
    },

    detectLang() {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored === 'es' || stored === 'en') return stored;
      return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'es';
    },

    applyAvailabilityTexts(lang) {
      const badgeText = document.querySelector('.hero__badge-text');
      const availabilityTitle = document.querySelector('.availability__title');

      const badgeKey = App.availability.badgeTextKey();
      const titleKey = App.availability.availabilityTitleKey();

      if (badgeText) {
        const text = lang === 'en' ? this.en[badgeKey] : this.es[badgeKey];
        if (text !== undefined) badgeText.textContent = text;
      }

      if (availabilityTitle) {
        const text = lang === 'en' ? this.en[titleKey] : this.es[titleKey];
        if (text !== undefined) availabilityTitle.textContent = text;
      }
    },

    applyLang(lang) {
      this.currentLang = lang;

      document.documentElement.setAttribute('lang', lang);
      document.documentElement.dataset.lang = lang;

      if (lang === 'en') {
        document.querySelectorAll('[data-i18n]').forEach(el => {
          const key = el.dataset.i18n;
          if (this.en[key] !== undefined) {
            el.textContent = this.en[key];
          }
        });
      } else {
        document.querySelectorAll('[data-i18n]').forEach(el => {
          const original = el.dataset.i18nOriginal;
          if (original !== null) {
            el.textContent = original;
          }
        });
      }

      const richData = this.richTexts[lang];
      if (richData) {
        document.querySelectorAll('[data-i18n-rich]').forEach(el => {
          const key = el.dataset.i18nRich;
          if (richData[key]) {
            this.renderRichText(el, richData[key]);
          }
        });
      }

      if (lang === 'en') {
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
          const key = el.dataset.i18nPlaceholder;
          if (this.en[key] !== undefined) {
            el.setAttribute('placeholder', this.en[key]);
          }
        });
      } else {
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
          const original = el.dataset.placeholderOriginal;
          if (original !== null) {
            el.setAttribute('placeholder', original);
          }
        });
      }

      this.applyAvailabilityTexts(lang);

      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', lang === 'en'
          ? 'Full Stack Developer with production experience at Viewnext (IBM). Java, Spring Boot, PHP, microservices, Docker, CI/CD. Available for remote or on-site work in Extremadura, Spain.'
          : 'Desarrolladora Full Stack con experiencia en producción en Viewnext (IBM). Java, Spring Boot, PHP, microservicios, Docker, CI/CD. Disponible para trabajo remoto o presencial en Extremadura.'
        );
      }

      document.title = lang === 'en'
        ? 'Irene Reyes Carmona — Full Stack Developer'
        : 'Irene Reyes Carmona — Desarrolladora Full Stack';

      const btnEs = document.getElementById('lang-es');
      const btnEn = document.getElementById('lang-en');
      if (btnEs && btnEn) {
        btnEs.classList.toggle('nav__lang-btn--active', lang === 'es');
        btnEn.classList.toggle('nav__lang-btn--active', lang === 'en');
        btnEs.setAttribute('aria-pressed', String(lang === 'es'));
        btnEn.setAttribute('aria-pressed', String(lang === 'en'));
      }

      localStorage.setItem(this.STORAGE_KEY, lang);
    },

    storeOriginals() {
      document.querySelectorAll('[data-i18n]').forEach(el => {
        el.dataset.i18nOriginal = el.textContent;
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.dataset.placeholderOriginal = el.getAttribute('placeholder') || '';
      });
    },

    init() {
      this.storeOriginals();

      const btnEs = document.getElementById('lang-es');
      const btnEn = document.getElementById('lang-en');

      if (btnEs) {
        btnEs.addEventListener('click', () => this.applyLang('es'));
      }
      if (btnEn) {
        btnEn.addEventListener('click', () => this.applyLang('en'));
      }

      this.applyLang(this.detectLang());
    }
  },


  /* ========================================================================
     Module: nav
     ======================================================================== */

  nav: {
    init() {
      const nav = document.getElementById('nav');
      const hamburger = document.getElementById('hamburger');
      const mobileMenu = document.getElementById('mobile-menu');
      const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('.nav__mobile-link') : [];
      const navLinks = document.querySelectorAll('.nav__link[data-section]');
      const sections = document.querySelectorAll('section[id]');

      let scrollTicking = false;

      const onScroll = () => {
        if (!scrollTicking) {
          requestAnimationFrame(() => {
            nav.classList.toggle('nav--scrolled', window.scrollY > 20);
            scrollTicking = false;
          });
          scrollTicking = true;
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      if ('IntersectionObserver' in globalThis) {
        const observer = new IntersectionObserver(
          entries => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                for (const link of navLinks) {
                  link.classList.toggle('nav__link--active', link.dataset.section === id);
                }
              }
            }
          },
          { rootMargin: '-40% 0px -55% 0px' }
        );

        for (const section of sections) {
          observer.observe(section);
        }
      }

      if (!hamburger || !mobileMenu) return;

      const toggleMenu = (forceOpen) => {
        const isOpen = forceOpen === undefined
          ? !hamburger.classList.contains('nav__hamburger--open')
          : forceOpen;

        hamburger.classList.toggle('nav__hamburger--open', isOpen);
        mobileMenu.classList.toggle('nav__mobile--open', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
        mobileMenu.setAttribute('aria-hidden', String(!isOpen));
        document.body.style.overflow = isOpen ? 'hidden' : '';
      };

      hamburger.addEventListener('click', () => toggleMenu());

      for (const link of mobileLinks) {
        link.addEventListener('click', () => toggleMenu(false));
      }

      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('nav__mobile--open')) {
          toggleMenu(false);
          hamburger.focus();
        }
      });
    }
  },


  /* ========================================================================
     Module: reveal
     ======================================================================== */

  reveal: {
    STAGGER_DELAY_MS: 50,

    init() {
      const elements = document.querySelectorAll('.reveal');

      if (elements.length === 0) return;

      if (globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        for (const el of elements) {
          el.classList.add('reveal--visible');
        }
        return;
      }

      if (!('IntersectionObserver' in globalThis)) {
        for (const el of elements) {
          el.classList.add('reveal--visible');
        }
        return;
      }

      let remaining = elements.length;

      const observer = new IntersectionObserver(
        entries => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const target = entry.target;

              if (Object.hasOwn(target.dataset, 'revealStagger')) {
                const children = target.children;
                for (let i = 0; i < children.length; i++) {
                  children[i].style.transitionDelay = (i * this.STAGGER_DELAY_MS) + 'ms';
                }
              }

              target.classList.add('reveal--visible');
              observer.unobserve(target);
              remaining--;

              if (remaining <= 0) {
                observer.disconnect();
              }
            }
          }
        },
        { rootMargin: '0px 0px -60px 0px', threshold: 0.1 }
      );

      for (const el of elements) {
        observer.observe(el);
      }
    }
  },


  /* ========================================================================
     Module: copyEmail
     ======================================================================== */

  copyEmail: {
    FEEDBACK_MS: 2000,

    init() {
      const btn = document.getElementById('copy-email-btn');
      if (!btn) return;

      const status = document.getElementById('copy-status');
      let resetTimeout = null;

      btn.addEventListener('click', async () => {
        const email = btn.dataset.email;
        if (!email) return;

        try {
          if (!navigator.clipboard) {
            throw new Error('Clipboard API not available');
          }

          await navigator.clipboard.writeText(email);

          btn.classList.add('contact__copy-btn--copied');
          btn.setAttribute('aria-label',
            App.i18n.currentLang === 'en'
              ? 'Email copied to clipboard'
              : 'Email copiado al portapapeles'
          );

          if (status) {
            status.textContent = App.i18n.currentLang === 'en'
              ? 'Email copied to clipboard'
              : 'Email copiado al portapapeles';
          }

          if (resetTimeout) clearTimeout(resetTimeout);
          resetTimeout = setTimeout(() => {
            btn.classList.remove('contact__copy-btn--copied');
            btn.setAttribute('aria-label',
              App.i18n.currentLang === 'en'
                ? 'Copy email to clipboard'
                : 'Copiar email al portapapeles'
            );
            if (status) status.textContent = '';
          }, this.FEEDBACK_MS);

        } catch (err) {
          console.warn('Clipboard API failed:', err.message);
        }
      });
    }
  },


  /* ========================================================================
     Module: footer
     ======================================================================== */

  footer: {
    init() {
      const yearEl = document.getElementById('footer-year');
      if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
      }
    }
  },


  /* ========================================================================
     Module: form
     ======================================================================== */

  form: {
    init() {
      const form = document.getElementById('contact-form');
      if (!form) return;

      const fields = {
        name: { input: document.getElementById('contact-name'), error: document.getElementById('contact-name-error') },
        email: { input: document.getElementById('contact-email'), error: document.getElementById('contact-email-error') },
        message: { input: document.getElementById('contact-message'), error: document.getElementById('contact-message-error') },
      };

      const submitBtn = document.getElementById('form-submit');
      const statusDiv = document.getElementById('form-status');

      const errorMessages = {
        es: {
          name: 'Por favor, introduce tu nombre.',
          email: 'Por favor, introduce un email válido.',
          message: 'Por favor, escribe un mensaje.',
        },
        en: {
          name: 'Please enter your name.',
          email: 'Please enter a valid email address.',
          message: 'Please write a message.',
        }
      };

      const getErrors = () => errorMessages[App.i18n.currentLang] || errorMessages.es;

      const validateField = (name) => {
        const field = fields[name];
        if (!field || !field.input) return true;

        const value = field.input.value.trim();
        let isValid = true;
        let message = '';

        switch (name) {
          case 'name':
            if (value.length === 0) {
              isValid = false;
              message = getErrors().name;
            }
            break;

          case 'email':
            if (value.length === 0 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
              isValid = false;
              message = getErrors().email;
            }
            break;

          case 'message':
            if (value.length === 0) {
              isValid = false;
              message = getErrors().message;
            }
            break;
        }

        const errorClass = field.input.tagName === 'TEXTAREA'
          ? 'form__textarea--error'
          : 'form__input--error';

        if (isValid) {
          field.input.classList.remove(errorClass);
          field.input.removeAttribute('aria-describedby');
          field.error.textContent = '';
          field.error.hidden = true;
        } else {
          field.input.classList.add(errorClass);
          field.input.setAttribute('aria-describedby', field.error.id);
          field.error.textContent = message;
          field.error.hidden = false;
        }

        return isValid;
      };

      for (const name of Object.keys(fields)) {
        const field = fields[name];
        if (field.input) {
          field.input.addEventListener('blur', () => validateField(name));
        }
      }

      form.addEventListener('submit', async (e) => {
        e.preventDefault();

        let allValid = true;
        let firstInvalid = null;

        for (const name of Object.keys(fields)) {
          if (!validateField(name)) {
            allValid = false;
            if (!firstInvalid) {
              firstInvalid = fields[name].input;
            }
          }
        }

        if (!allValid) {
          if (firstInvalid) firstInvalid.focus();
          return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = App.i18n.currentLang === 'en' ? 'Sending...' : 'Enviando...';
        statusDiv.hidden = true;
        statusDiv.className = 'form__status';

        try {
          const response = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' },
          });

          if (response.ok) {
            statusDiv.textContent = App.i18n.currentLang === 'en'
              ? 'Message sent. I will reply within 48h.'
              : 'Mensaje enviado. Responderé en menos de 48h.';
            statusDiv.classList.add('form__status--success');
            statusDiv.hidden = false;
            form.reset();

            for (const name of Object.keys(fields)) {
              const field = fields[name];
              field.input.classList.remove('form__input--error', 'form__textarea--error');
              field.input.removeAttribute('aria-describedby');
              field.error.textContent = '';
              field.error.hidden = true;
            }
          } else {
            throw new Error('Form submission returned ' + response.status);
          }

        } catch (err) {
          statusDiv.textContent = App.i18n.currentLang === 'en'
            ? 'Something went wrong. Please try again or email me directly.'
            : 'Algo salió mal. Inténtalo de nuevo o escríbeme directamente.';
          statusDiv.classList.add('form__status--error');
          statusDiv.hidden = false;
          console.warn('Form submission failed:', err.message);

        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = App.i18n.currentLang === 'en'
            ? 'Send message'
            : 'Enviar mensaje';
        }
      });
    }
  },


  /* ========================================================================
     Module: console
     ======================================================================== */

  console: {
    init() {
      const styles = {
        title: 'font-size: 20px; color: #22c55e; font-weight: bold; padding: 8px 0;',
        body: 'font-size: 13px; color: #737380; line-height: 1.6;',
        email: 'font-size: 13px; color: #22c55e; font-weight: bold;',
        link: 'font-size: 12px; color: #93c5fd;',
        sep: 'font-size: 12px; color: #44444c;'
      };

      console.log('%cHola 👋', styles.title);
      console.log(
        '%cBien hecho — has abierto la consola.\nEso es lo que hace un buen developer.',
        styles.body
      );
      console.log('%c─────────────────────────', styles.sep);
      console.log('%cEscríbeme:', styles.body);
      console.log('%creyescarmona.irene@gmail.com', styles.email);
      console.log('%c─────────────────────────', styles.sep);
      console.log('%cCódigo del portfolio:', styles.body);
      console.log('%chttps://github.com/Irene-R-Carmona/portfolio', styles.link);
    }
  },


  /* ========================================================================
     Init
     ======================================================================== */

  init() {
    this.i18n.init();
    this.nav.init();
    this.reveal.init();
    this.form.init();
    this.copyEmail.init();
    this.footer.init();
    this.console.init();
  }
};

App.init();
