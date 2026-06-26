document.addEventListener("DOMContentLoaded", () => {
    'use strict';

    /* ==========================================================================
       PRELOADER & AMBIENT ENGINE
       ========================================================================== */
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => preloader.style.display = 'none', 800);
        }, 2200); // Ensures luxury asset progression animation fulfills cycle
    });

    // Fallback if load event delays significantly
    setTimeout(() => {
        if(preloader.style.display !== 'none') {
            preloader.style.opacity = '0';
            setTimeout(() => preloader.style.display = 'none', 800);
        }
    }, 4500);

    /* ==========================================================================
       MOUSE GAZE & SCROLL TRACKING ENGINE
       ========================================================================== */
    const mouseGlow = document.getElementById('mouseGlow');
    if (mouseGlow) {
        document.addEventListener('mousemove', (e) => {
            mouseGlow.style.left = `${e.clientX}px`;
            mouseGlow.style.top = `${e.clientY}px`;
        });
    }

    const progressBar = document.getElementById('progressBar');
    const backToTop = document.getElementById('backToTop');
    const navbar = document.querySelector('.luxury-navbar');

    window.addEventListener('scroll', () => {
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (totalScroll > 0) {
            const progressPercentage = (window.scrollY / totalScroll) * 100;
            progressBar.style.width = `${progressPercentage}%`;
        }

        // Navbar & BackToTop State Adjustments
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
            backToTop.classList.add('visible');
        } else {
            navbar.classList.remove('scrolled');
            backToTop.classList.remove('visible');
        }
        
        // Active Navigation Sync Tracker
        trackNavigationHighlights();
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ==========================================================================
       NAVIGATION & MOBILE ACCORDION OVERLAYS
       ========================================================================== */
    const navToggle = document.querySelector('.mobile-nav-toggle');
    const navOverlay = document.querySelector('.mobile-nav-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function toggleMobileMenu() {
        navToggle.classList.toggle('open');
        navOverlay.classList.toggle('open');
        document.body.style.overflow = navOverlay.classList.contains('open') ? 'hidden' : 'visible';
    }

    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileMenu);
    }

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navOverlay.classList.contains('open')) toggleMobileMenu();
        });
    });

    function trackNavigationHighlights() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 150;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const targetLink = document.querySelector(`.unique-nav-links a[href="#${id}"]`);

            if (scrollPosition >= top && scrollPosition < top + height) {
                document.querySelectorAll('.unique-nav-links .nav-link').forEach(nav => nav.classList.remove('active'));
                if (targetLink) targetLink.classList.add('active');
            }
        });
    }

    /* ==========================================================================
       PARALLAX & ADVANCED INTERSECTION OBSERVER
       ========================================================================== */
    const parallaxBg = document.querySelector('.hero-bg-parallax');
    const floatingHeroImg = document.querySelector('.floating-hero-img');

    window.addEventListener('scroll', () => {
        if (window.innerWidth > 992) {
            const offset = window.scrollY;
            if (parallaxBg) {
                parallaxBg.style.transform = `translateY(${offset * 0.12}px)`;
            }
            if (floatingHeroImg) {
                floatingHeroImg.style.transform = `translateY(-${offset * 0.08}px)`;
            }
        }
    });

    // Reveal Blocks on Entrance Window
    const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-section').forEach(sec => sectionObserver.observe(sec));

    /* ==========================================================================
       MAGNETIC ELEMENT DEFLECTION MECHANICS
       ========================================================================== */
    const magneticButtons = document.querySelectorAll('.btn-magnetic');
    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const bounds = btn.getBoundingClientRect();
            const x = e.clientX - bounds.left - bounds.width / 2;
            const y = e.clientY - bounds.top - bounds.height / 2;
            btn.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });

    /* ==========================================================================
       DYNAMIC SPECIALS TAB ENGINE
       ========================================================================== */
    const specialItems = document.querySelectorAll('.specials-menu-item');
    const targetMainImage = document.getElementById('specialsMainImage');

    specialItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            specialItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            const prospectiveSrc = this.getAttribute('data-img');
            if(targetMainImage && prospectiveSrc) {
                targetMainImage.style.opacity = '0.3';
                setTimeout(() => {
                    targetMainImage.setAttribute('src', prospectiveSrc);
                    targetMainImage.style.opacity = '1';
                }, 200);
            }
        });
    });

    /* ==========================================================================
       PHILOSOPHY INTERACTIVE TIMELINE INTERFACE
       ========================================================================== */
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.addEventListener('click', function() {
            timelineItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });

    /* ==========================================================================
       LUXURY INPUT VALIDATION & DISPATCH SYNCHRONIZATION
       ========================================================================== */
    const reservationForm = document.getElementById('luxuryReservationForm');
    const formSuccessState = document.getElementById('formSuccessState');

    if (reservationForm) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let formIsValid = true;

            const inputs = reservationForm.querySelectorAll('.luxury-input');
            inputs.forEach(input => {
                const parent = input.closest('.floating-group');
                if (!input.checkValidity()) {
                    if (parent) parent.classList.add('invalid');
                    formIsValid = false;
                } else {
                    if (parent) parent.classList.remove('invalid');
                }
            });

            if (formIsValid) {
                formSuccessState.classList.remove('d-none');
                reservationForm.reset();
            }
        });

        // Live reset parameters on input updates
        reservationForm.querySelectorAll('.luxury-input').forEach(element => {
            element.addEventListener('input', function() {
                if (this.checkValidity()) {
                    const parent = this.closest('.floating-group');
                    if (parent) parent.classList.remove('invalid');
                }
            });
        });
    }

    /* ==========================================================================
       PINTEREST GALLERY LIGHTBOX ARCHITECTURE
       ========================================================================== */
    const masonryItems = document.querySelectorAll('.masonry-item');
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');

    masonryItems.forEach(item => {
        item.addEventListener('click', () => {
            const highResSource = item.getAttribute('data-src');
            if(lightboxModal && lightboxImg && highResSource) {
                lightboxImg.setAttribute('src', highResSource);
                lightboxModal.style.display = 'flex';
                document.body.style.overflow = 'hidden';
            }
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightboxModal.style.display = 'none';
            document.body.style.overflow = 'visible';
        });
    }

    if (lightboxModal) {
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                lightboxModal.style.display = 'none';
                document.body.style.overflow = 'visible';
            }
        });
    }
});