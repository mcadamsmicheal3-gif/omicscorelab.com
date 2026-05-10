/* ═══════════════════════════════════════════
   BDA - Main Application Logic
   SPA Navigation + Theme Toggle
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ── Initialize i18n ──
    window.i18n.init();

    // ── Language Toggle ──
    document.getElementById('langToggle').addEventListener('click', () => window.i18n.toggle());

    // ── Theme Toggle ──
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('bda-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('bda-theme', next);
    });

    // ── Navbar Scroll Effect ──
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    // ── Mobile Menu ──
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // ── SPA Router ──
    const allPages = document.querySelectorAll('.hero, .section');
    const navItems = document.querySelectorAll('.nav-links a');

    function navigateTo(hash) {
        const targetId = hash.replace('#', '') || 'hero';

        // Hide all sections
        allPages.forEach(s => {
            s.classList.remove('spa-visible');
            s.classList.add('spa-hidden');
        });

        // Show target
        const target = document.getElementById(targetId);
        if (target) {
            target.classList.remove('spa-hidden');
            target.classList.add('spa-visible');
            window.scrollTo({ top: 0, behavior: 'instant' });

            // Re-trigger reveal animations inside visible section
            target.querySelectorAll('.reveal').forEach(el => {
                el.classList.remove('visible');
                requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('visible')));
            });

            // Re-trigger counters if hero
            if (targetId === 'hero') {
                target.querySelectorAll('.stat-number[data-count]').forEach(el => {
                    animateCounter(el, parseInt(el.getAttribute('data-count')));
                });
            }
        }

        // Update active nav link
        navItems.forEach(link => {
            const linkTarget = link.getAttribute('href').replace('#', '');
            link.classList.toggle('active', linkTarget === targetId);
        });

        // Close mobile menu
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
    }

    // Nav link clicks
    navItems.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const hash = link.getAttribute('href');
            history.pushState(null, '', hash);
            navigateTo(hash);
        });
    });

    // Logo click → hero
    document.querySelector('.nav-logo').addEventListener('click', (e) => {
        e.preventDefault();
        history.pushState(null, '', '#hero');
        navigateTo('#hero');
    });

    // Hero CTA buttons
    document.querySelectorAll('.hero-actions a').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const hash = btn.getAttribute('href');
            history.pushState(null, '', hash);
            navigateTo(hash);
        });
    });

    // Browser back/forward
    window.addEventListener('popstate', () => navigateTo(location.hash));

    // Initial route
    navigateTo(location.hash || '#hero');

    // ── Reveal Animations ──
    const revealElements = document.querySelectorAll(
        '.service-card, .feature-card, .team-card, .info-card, .about-text, .contact-form, .section-header'
    );
    revealElements.forEach(el => el.classList.add('reveal'));

    const observerReveal = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observerReveal.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealElements.forEach(el => observerReveal.observe(el));

    // ── Floating Particles ──
    const particleContainer = document.getElementById('particles');
    if (particleContainer) {
        const colors = ['#38bdf8', '#818cf8', '#a78bfa', '#34d399'];
        for (let i = 0; i < 30; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.left = Math.random() * 100 + '%';
            p.style.animationDelay = Math.random() * 8 + 's';
            p.style.animationDuration = (6 + Math.random() * 6) + 's';
            p.style.width = p.style.height = (2 + Math.random() * 4) + 'px';
            p.style.background = colors[Math.floor(Math.random() * colors.length)];
            particleContainer.appendChild(p);
        }
    }

    // ── Counter Animation ──
    function animateCounter(el, target) {
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = Math.floor(current);
        }, 16);
    }

    // ── Contact Form ──
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast(translations[window.i18n.currentLang].toast_success);
        e.target.reset();
    });

    function showToast(message) {
        const old = document.querySelector('.toast');
        if (old) old.remove();
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);
        requestAnimationFrame(() => requestAnimationFrame(() => toast.classList.add('show')));
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }
});
