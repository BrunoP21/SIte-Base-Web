/**
 * BaseWeb - Professional JavaScript
 * Site Institucional
 */

(function() {
    'use strict';

    // ===================================
    // DOM Ready
    // ===================================
    
    document.addEventListener('DOMContentLoaded', function() {
        initLucideIcons();
        initHeader();
        initMobileMenu();
        initSmoothScroll();
        initScrollAnimations();
        initCurrentYear();
        initParallax();
    });

    // ===================================
    // Initialize Lucide Icons
    // ===================================
    
    function initLucideIcons() {
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    // ===================================
    // Header Scroll Effect
    // ===================================
    
    function initHeader() {
        const header = document.getElementById('header');
        let lastScrollY = 0;
        let ticking = false;

        function updateHeader() {
            const scrollY = window.scrollY;
            
            if (scrollY > 20) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            lastScrollY = scrollY;
            ticking = false;
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(updateHeader);
                ticking = true;
            }
        }, { passive: true });
    }

    // ===================================
    // Mobile Menu
    // ===================================
    
    function initMobileMenu() {
        const menuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        const menuIcon = document.getElementById('menuIcon');
        const navLinks = mobileMenu.querySelectorAll('.nav-link');
        let isOpen = false;

        function toggleMenu() {
            isOpen = !isOpen;
            mobileMenu.classList.toggle('active', isOpen);
            
            // Update icon
            if (isOpen) {
                menuIcon.setAttribute('data-lucide', 'x');
            } else {
                menuIcon.setAttribute('data-lucide', 'menu');
            }
            lucide.createIcons();
            
            // Update aria
            menuBtn.setAttribute('aria-expanded', isOpen);
        }

        function closeMenu() {
            if (isOpen) {
                isOpen = false;
                mobileMenu.classList.remove('active');
                menuIcon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
                menuBtn.setAttribute('aria-expanded', 'false');
            }
        }

        menuBtn.addEventListener('click', toggleMenu);

        // Close menu when clicking on links
        navLinks.forEach(function(link) {
            link.addEventListener('click', closeMenu);
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (isOpen && !mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
                closeMenu();
            }
        });

        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && isOpen) {
                closeMenu();
            }
        });

        // Close menu on resize to desktop
        window.addEventListener('resize', function() {
            if (window.innerWidth >= 1024 && isOpen) {
                closeMenu();
            }
        });
    }

    // ===================================
    // Smooth Scroll
    // ===================================
    
    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(function(link) {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                
                if (href === '#') return;
                
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    
                    const headerHeight = document.getElementById('header').offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // ===================================
    // Scroll Animations (Intersection Observer)
    // ===================================
    
    function initScrollAnimations() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        if (!('IntersectionObserver' in window)) {
            // Fallback for older browsers
            elements.forEach(function(el) {
                el.classList.add('visible');
            });
            return;
        }

        const observerOptions = {
            root: null,
            rootMargin: '-50px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        elements.forEach(function(el) {
            observer.observe(el);
        });
    }

    // ===================================
    // Current Year
    // ===================================
    
    function initCurrentYear() {
        const yearElement = document.getElementById('currentYear');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    }

    // ===================================
    // Parallax Effect (Hero shapes)
    // ===================================
    
    function initParallax() {
        const shapes = document.querySelectorAll('.hero-bg-shapes .shape');
        
        if (shapes.length === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        let ticking = false;

        function updateParallax() {
            const scrollY = window.scrollY;
            
            shapes.forEach(function(shape, index) {
                const speed = index === 0 ? 0.3 : 0.2;
                const yOffset = scrollY * speed;
                shape.style.transform = `translateY(${yOffset}px)`;
            });
            
            ticking = false;
        }

        window.addEventListener('scroll', function() {
            if (!ticking && window.scrollY < 800) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        }, { passive: true });
    }

    // ===================================
    // Utility: Debounce
    // ===================================
    
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = function() {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // ===================================
    // Utility: Throttle
    // ===================================
    
    function throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(function() {
                    inThrottle = false;
                }, limit);
            }
        };
    }

    // ===================================
    // Performance: Lazy Load Images
    // ===================================
    
    if ('loading' in HTMLImageElement.prototype) {
        // Native lazy loading supported
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(function(img) {
            img.src = img.src;
        });
    } else {
        // Fallback for older browsers
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src || img.src;
                        img.removeAttribute('loading');
                        imageObserver.unobserve(img);
                    }
                });
            });

            lazyImages.forEach(function(img) {
                imageObserver.observe(img);
            });
        }
    }

    // ===================================
    // Analytics: Track CTA Clicks
    // ===================================
    
    function trackCTAClick(element, action) {
        // Google Analytics 4 event tracking (if available)
        if (typeof gtag === 'function') {
            gtag('event', 'click', {
                'event_category': 'CTA',
                'event_label': action,
                'value': 1
            });
        }
        
        // Console log for debugging
        console.log('[BaseWeb] CTA Click:', action);
    }

    // Track WhatsApp clicks
    const whatsappButtons = document.querySelectorAll('[href*="wa.me"]');
    whatsappButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            trackCTAClick(this, 'WhatsApp Contact');
        });
    });

    // ===================================
    // Accessibility: Focus Management
    // ===================================
    
    // Show focus outline only for keyboard navigation
    document.body.addEventListener('mousedown', function() {
        document.body.classList.add('using-mouse');
    });

    document.body.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.remove('using-mouse');
        }
    });

    // ===================================
    // Error Handling
    // ===================================
    
    window.addEventListener('error', function(e) {
        console.error('[BaseWeb] Error:', e.message);
    });

})();
