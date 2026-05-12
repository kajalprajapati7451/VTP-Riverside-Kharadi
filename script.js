/* ============================================================
   VTP Riverside Kharadi — JavaScript
   ============================================================ */

(function () {
    'use strict';

    /* ---- Navbar scroll effect ---- */
    const navbar = document.getElementById('mainNavbar');

    function handleNavbarScroll() {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });

    /* ---- Smooth scroll for anchor links ---- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();

            const offset = 80;
            const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top, behavior: 'smooth' });

            // Close mobile navbar if open
            const navCollapse = document.getElementById('navbarNav');
            if (navCollapse && navCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
        });
    });

    /* ---- Hamburger open/close animation ---- */
    const toggler = document.querySelector('.navbar-toggler');
    const navCollapseEl = document.getElementById('navbarNav');

    if (toggler && navCollapseEl) {
        navCollapseEl.addEventListener('show.bs.collapse', () => toggler.classList.add('is-open'));
        navCollapseEl.addEventListener('hide.bs.collapse', () => toggler.classList.remove('is-open'));
    }

    /* ---- Active nav link on scroll ---- */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

    function updateActiveLink() {
        const scrollPos = window.scrollY + 140;
        let current = '';
        sections.forEach(sec => {
            if (scrollPos >= sec.offsetTop) current = sec.id;
        });
        navLinks.forEach(link => {
            link.classList.remove('active-link');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active-link');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });

    /* ---- Scroll fade-in animation (IntersectionObserver) ---- */
    const animateEls = document.querySelectorAll('.animate-card');

    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry, idx) => {
                if (entry.isIntersecting) {
                    // Stagger delay based on element index within its parent
                    const siblings = Array.from(entry.target.parentElement.children);
                    const pos = siblings.indexOf(entry.target);
                    const delay = Math.min(pos * 80, 400);
                    setTimeout(() => entry.target.classList.add('in-view'), delay);
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        animateEls.forEach(el => io.observe(el));
    } else {
        // Fallback: show all immediately
        animateEls.forEach(el => el.classList.add('in-view'));
    }

    /* ---- Form submit handler ---- */
    function handleFormSubmit(e) {
        e.preventDefault();
        const form = e.currentTarget;
        const btn = form.querySelector('[type="submit"]');
        if (!btn) return;

        // Basic validation
        const inputs = form.querySelectorAll('input[required]');
        let valid = true;
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.borderColor = '#e53935';
                valid = false;
            } else {
                input.style.borderColor = '';
            }
        });
        if (!valid) return;

        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>&nbsp; Submitting…';
        btn.disabled = true;
        btn.style.opacity = '.8';

        // Simulate API call (replace with real fetch/XHR for production)
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-check"></i>&nbsp; Submitted!';
            btn.style.background = '#2E7D32';
            btn.style.opacity = '1';
            showToast();

            setTimeout(() => {
                form.reset();
                btn.innerHTML = originalHTML;
                btn.disabled = false;
                btn.style.background = '';
                btn.style.opacity = '';
            }, 3500);
        }, 1400);
    }

    document.querySelectorAll('.lead-form').forEach(form => {
        form.addEventListener('submit', handleFormSubmit);
    });

    /* ---- Real-time input border reset on typing ---- */
    document.querySelectorAll('.custom-input').forEach(input => {
        input.addEventListener('input', function () {
            this.style.borderColor = '';
        });
    });

    /* ---- Success Toast ---- */
    function showToast() {
        const toast = document.getElementById('successToast');
        if (!toast) return;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 4500);
    }

    /* ---- Parallax subtle on hero bg ---- */
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight * 1.5) {
                heroBg.style.transform = 'translateY(' + scrolled * 0.25 + 'px)';
            }
        }, { passive: true });
    }

})();
