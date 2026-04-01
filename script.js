document.addEventListener('DOMContentLoaded', () => {
    // 0. Welcome Splash Screen Logic
    const welcomeScreen = document.getElementById('welcomeScreen');
    if (welcomeScreen) {
        // Prevent scrolling while splash is active
        document.body.style.overflow = 'hidden';

        // Hide splash screen after 3 seconds
        setTimeout(() => {
            welcomeScreen.classList.add('hidden');
            document.body.style.overflow = ''; // Restore scrolling

            // Trigger the initial fade-ups manually for hero section when splash disappears
            // to ensure they animate smoothly after the reveal
            setTimeout(() => {
                document.querySelectorAll('#home .fade-up').forEach(el => {
                    el.classList.add('appear');
                });
            }, 300);

        }, 3000); // 3 seconds total splash time
    }

    // 1. Mobile Navigation Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileBtn.classList.toggle('active');

            // Prevent scrolling on body when menu is open
            if (navLinks.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });

        // Close mobile menu when a link is clicked
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileBtn.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // 2. Navbar Scrolled State
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Scroll Animations (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-up');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the 'appear' class to trigger the CSS animation
                entry.target.classList.add('appear');
                // Optional: stop observing once the animation has been triggered
                // to make it run only once
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        scrollObserver.observe(element);
    });

    // 4. Set Current Year in Footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 5. Theme Toggle Logic
    const themeToggleBtn = document.getElementById('themeToggle');
    const rootElement = document.documentElement;

    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        rootElement.setAttribute('data-theme', savedTheme);
    }
    
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = rootElement.getAttribute('data-theme');
            let newTheme = 'dark';
            
            if (currentTheme === 'light') {
                newTheme = 'dark';
            } else {
                newTheme = 'light';
            }
            
            rootElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // 6. Typing Effect Logic
    const typingTextElement = document.querySelector('.typing-text');
    const words = ['digital experiences', 'beautiful interfaces', 'robust back-ends', 'modern web apps'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100;

    function typeEffect() {
        if (!typingTextElement) return;
        
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Delete characters
            typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = 50; // delete faster
        } else {
            // Type characters
            typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 100;
        }

        // Handle word completion
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingDelay = 1500; // pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingDelay = 500; // pause before typing new word
        }

        setTimeout(typeEffect, typingDelay);
    }
    
    // Start typing effect only after the splash screen finishes (approx 3.3s)
    setTimeout(typeEffect, 3300);

    // 7. Project Filtering Logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filterValue === 'all' || filterValue === category) {
                        card.classList.remove('hide');
                        // Quick re-animation trick
                        card.style.animation = 'none';
                        card.offsetHeight; // trigger reflow
                        card.style.animation = 'popIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards';
                    } else {
                        card.classList.add('hide');
                        card.style.animation = '';
                    }
                });
            });
        });
    }
});
