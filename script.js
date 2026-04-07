/* =============================================
   Portfolio Script — Haneen Mohamed
   ============================================= */

(function () {
    'use strict';

    /* -----------------------------------------
       Portfolio Data
       ----------------------------------------- */
    const portfolioData = [
        {
            image: 'https://z-cdn-media.chatglm.cn/files/a5435293-def6-4dd5-bbea-d43e8cab07ff.jpg?auth_key=1875321342-e81db34f76c3496691437b866a84e720-0-1ec97ce771536ae874425f9e50b0077b',
            title: 'Fresh Berry Juice',
            category: 'Social Media Design',
            description: 'Creative social media post design for a fresh berry juice brand. Featuring vibrant hand-drawn illustrations of berries, playful typography with a "Berry Love" motif, and a dynamic radial line background — all composed to evoke freshness and appetite appeal.'
        },
        {
            image: 'https://z-cdn-media.chatglm.cn/files/ec56fd38-2be3-4e82-9693-5b1b0c4c8642.png?auth_key=1875321342-8f9c35ec25614484911a5713230b8262-0-a2f6acb4686c495b9b6dc0f29fb3f7e6',
            title: 'Jeddies',
            category: 'Illustration Design',
            description: 'Heartwarming character illustration for "Jeddies" — a brand built around emotional connection. The piece depicts a lovable character embracing their bear companion, rendered in a warm, approachable cartoon style designed to resonate with audiences of all ages.'
        },
        {
            image: 'https://z-cdn-media.chatglm.cn/files/1870748a-332f-4e52-b200-edf12e51ac22.png?auth_key=1875321342-2db503d1a20b42e69a9e1275e47af7ff-0-0dc55997be2e4e8c6f1b456e5850e94f',
            title: 'Butterfly Boutique',
            category: 'Logo Design',
            description: 'Elegant logo design for a beauty boutique, featuring a delicate butterfly-wing dress motif rendered in hand-drawn line art. The curved "Butterfly Boutique" wordmark frames the central illustration, with the tagline "Your Beauty, Taking Flight" completing the brand story.'
        },
        {
            image: 'https://z-cdn-media.chatglm.cn/files/24552e6e-fbe1-4231-a025-f0124d64431d.png?auth_key=1875321342-1fad81f2e43f43f68206f02bbc4256e7-0-6c273f752e87c1297b794d9ffed4b0a0',
            title: 'H Maison',
            category: 'Branding Identity',
            description: 'Sophisticated branding identity for "H Maison," featuring a purple butterfly line-drawing motif paired with artistic golden typography. The circular emblem design conveys luxury and refinement, ideal for a high-end fashion or lifestyle maison.'
        },
        {
            image: 'https://z-cdn-media.chatglm.cn/files/de623acf-be37-42e8-935d-5ade7d6ead0c.png?auth_key=1875321342-83473aa273f443968ea9dcca08d2bff2-0-e662e01ca76cdc22b06456a5476e3b53',
            title: 'SHIFT',
            category: 'Creative Logo Design',
            description: 'Innovative logo concept combining a bird in flight with a winding road "S" shape and bold "HIFT" lettering. The red bird symbolizes transformation and freedom, while the golden road represents the journey — perfectly embodying the tagline "Your Shift Starts Here."'
        }
    ];

    /* -----------------------------------------
       DOM References
       ----------------------------------------- */
    const preloader = document.getElementById('preloader');
    const cursorDot = document.getElementById('cursorDot');
    const cursorOutline = document.getElementById('cursorOutline');
    const navbar = document.getElementById('navbar');
    const navLinks = document.getElementById('navLinks');
    const hamburger = document.getElementById('hamburger');
    const navLinkItems = document.querySelectorAll('.nav-link');
    const themeToggle = document.getElementById('themeToggle');
    const typingText = document.getElementById('typingText');
    const heroShapes = document.getElementById('heroShapes');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const modal = document.getElementById('modal');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const modalImage = document.getElementById('modalImage');
    const modalCategory = document.getElementById('modalCategory');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');
    const scrollTopBtn = document.getElementById('scrollTop');
    const skillItems = document.querySelectorAll('.skill-item');
    const cvLevelFills = document.querySelectorAll('.cv-level-fill');
    const sections = document.querySelectorAll('section[id]');

    /* -----------------------------------------
       Preloader
       ----------------------------------------- */
    window.addEventListener('load', function () {
        setTimeout(function () {
            preloader.classList.add('hidden');
            document.body.style.overflow = '';
            startTypingEffect();
        }, 1800);
    });

    // Prevent scroll during preload
    document.body.style.overflow = 'hidden';

    /* -----------------------------------------
       Custom Cursor
       ----------------------------------------- */
    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (!isTouchDevice) {
        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        });

        function animateCursor() {
            outlineX += (mouseX - outlineX) * 0.15;
            outlineY += (mouseY - outlineY) * 0.15;
            cursorOutline.style.left = outlineX + 'px';
            cursorOutline.style.top = outlineY + 'px';
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Hover effect on interactive elements
        var hoverTargets = document.querySelectorAll('a, button, .portfolio-item, input, textarea');
        hoverTargets.forEach(function (el) {
            el.addEventListener('mouseenter', function () {
                cursorDot.classList.add('hover');
                cursorOutline.classList.add('hover');
            });
            el.addEventListener('mouseleave', function () {
                cursorDot.classList.remove('hover');
                cursorOutline.classList.remove('hover');
            });
        });
    }

    /* -----------------------------------------
       Navigation — Sticky & Active State
       ----------------------------------------- */
    var lastScroll = 0;

    window.addEventListener('scroll', function () {
        var scrollY = window.scrollY;

        // Sticky style
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = scrollY;

        // Scroll to top button
        if (scrollY > 600) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });

    // Active section highlighting with IntersectionObserver
    var sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var id = entry.target.getAttribute('id');
                navLinkItems.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        rootMargin: '-40% 0px -55% 0px',
        threshold: 0
    });

    sections.forEach(function (section) {
        sectionObserver.observe(section);
    });

    // Smooth scroll for nav links
    navLinkItems.forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            var targetId = this.getAttribute('href').substring(1);
            var target = document.getElementById(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
            closeMobileMenu();
        });
    });

    /* -----------------------------------------
       Mobile Menu
       ----------------------------------------- */
    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    function closeMobileMenu() {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
    }

    // Close on clicking outside
    document.addEventListener('click', function (e) {
        if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
            closeMobileMenu();
        }
    });

    /* -----------------------------------------
       Dark / Light Mode Toggle
       ----------------------------------------- */
    var savedTheme = localStorage.getItem('haneen-theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-theme');
        var next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('haneen-theme', next);
    });

    /* -----------------------------------------
       Typing Effect
       ----------------------------------------- */
    var typeString = 'Turning ideas into visual stories';
    var typeIndex = 0;

    function startTypingEffect() {
        typeIndex = 0;
        typingText.textContent = '';
        typeNextChar();
    }

    function typeNextChar() {
        if (typeIndex < typeString.length) {
            typingText.textContent += typeString.charAt(typeIndex);
            typeIndex++;
            setTimeout(typeNextChar, 55 + Math.random() * 40);
        }
    }

    /* -----------------------------------------
       Scroll Reveal Animations
       ----------------------------------------- */
    var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    document.querySelectorAll('.reveal').forEach(function (el) {
        revealObserver.observe(el);
    });

    /* -----------------------------------------
       Parallax Effect (Hero Shapes)
       ----------------------------------------- */
    if (!isTouchDevice) {
        window.addEventListener('scroll', function () {
            var scrollY = window.scrollY;
            var shapes = heroShapes.querySelectorAll('.shape');
            shapes.forEach(function (shape, i) {
                var speed = 0.03 + (i * 0.015);
                shape.style.transform = 'translateY(' + (scrollY * speed) + 'px)';
            });
        }, { passive: true });
    }

    /* -----------------------------------------
       Skill Bars Animation
       ----------------------------------------- */
    var skillObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                var items = entry.target.querySelectorAll('.skill-item');
                items.forEach(function (item, i) {
                    var skillVal = item.getAttribute('data-skill');
                    item.style.setProperty('--skill-width', skillVal + '%');
                    setTimeout(function () {
                        item.classList.add('animated');
                    }, i * 120);
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    var skillsSection = document.querySelector('.skills-grid');
    if (skillsSection) {
        skillObserver.observe(skillsSection);
    }

    /* -----------------------------------------
       CV Level Bars Animation
       ----------------------------------------- */
    var cvObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                cvLevelFills.forEach(function (fill) {
                    var level = fill.getAttribute('data-level');
                    fill.style.setProperty('--level-width', level + '%');
                    fill.classList.add('animated');
                });
                cvObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    var cvBody = document.querySelector('.cv-body');
    if (cvBody) {
        cvObserver.observe(cvBody);
    }

    /* -----------------------------------------
       Portfolio Modal / Lightbox
       ----------------------------------------- */
    portfolioItems.forEach(function (item, index) {
        item.addEventListener('click', function () {
            openModal(index);
        });
    });

    function openModal(index) {
        var data = portfolioData[index];
        if (!data) return;

        modalImage.src = data.image;
        modalImage.alt = data.title;
        modalCategory.textContent = data.category;
        modalTitle.textContent = data.title;
        modalDescription.textContent = data.description;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    /* -----------------------------------------
       Contact Form
       ----------------------------------------- */
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        var name = document.getElementById('formName').value.trim();
        var email = document.getElementById('formEmail').value.trim();
        var message = document.getElementById('formMessage').value.trim();

        // Validation
        if (!name || !email || !message) {
            showFeedback('Please fill in all fields.', 'error');
            return;
        }

        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFeedback('Please enter a valid email address.', 'error');
            return;
        }

        // Simulate sending
        var submitBtn = contactForm.querySelector('.submit-btn');
        var originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Sending...</span>';
        submitBtn.disabled = true;

        setTimeout(function () {
            showFeedback('Message sent successfully! I\'ll get back to you soon.', 'success');
            contactForm.reset();
            submitBtn.innerHTML = originalHTML;
            submitBtn.disabled = false;
        }, 1500);
    });

    function showFeedback(msg, type) {
        formFeedback.textContent = msg;
        formFeedback.className = 'form-feedback show ' + type;
        setTimeout(function () {
            formFeedback.classList.remove('show');
        }, 5000);
    }

    /* -----------------------------------------
       Scroll to Top
       ----------------------------------------- */
    scrollTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* -----------------------------------------
       CV Download (placeholder action)
       ----------------------------------------- */
    var downloadBtn = document.getElementById('downloadCV');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function (e) {
            e.preventDefault();
            // In production, replace href with actual PDF URL
            alert('CV download will be available soon. Please contact me directly for my full resume.');
        });
    }

})();