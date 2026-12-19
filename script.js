document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initNavbar();
    initTypingEffect();
    initOrbitAnimations();
    initSunPhotoModal();
    initProjectDetailsModal();
    initSmoothScroll();
    initSectionAnimations();
    initSkillFilters();
    initPrintButtons();
});

const PROJECT_DETAILS = {
    cinebook: {
        title: 'CineBook – Movie Ticket Booking Website',
        category: 'Web Development',
        image: 'cinebook.jpg',
        alt: 'CineBook - Movie Ticket Booking Website preview',
        description: 'CineBook is a movie ticket booking web application built to make discovering movies and reserving tickets simple and convenient. Users can browse currently showing films, explore movie details, select nearby theatres and show timings, choose preferred seats through an interactive seat layout, and store booking information in a MySQL database.',
        features: [
            'Movie listing, details, and search functionality',
            'Theatre and show timing selection',
            'Interactive seat selection interface',
            'Booking summary and MySQL database integration'
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL']
    },
    'plant-gardening': {
        title: 'Plant Gardening Website',
        category: 'Web Design & Development',
        image: 'plant-gardening.jpg',
        alt: 'Plant Gardening Website preview',
        description: 'The Plant Gardening Website helps beginners and gardening enthusiasts discover indoor and outdoor plants, learn proper care routines, and organize their home gardens. It features organized plant categories, sunlight and watering schedules, seasonal gardening guides, and a clean responsive layout designed for easy browsing on both desktop and mobile devices.',
        features: [
            'Indoor, outdoor, and flowering plant catalog',
            'Plant care guides with sunlight and watering tips',
            'Beginner-friendly seasonal gardening articles',
            'Responsive and nature-inspired user interface'
        ],
        tech: ['HTML', 'CSS', 'JavaScript']
    },
    'pg-website': {
        title: 'PG Website – Paying Guest Accommodation',
        category: 'Web Application',
        image: 'pg-website.jpg',
        alt: 'PG Website - Paying Guest Accommodation preview',
        description: 'The PG Website simplifies finding comfortable and affordable paying guest accommodations for students and working professionals. Visitors can browse available PG listings, compare single and sharing room options along with monthly rent, review included amenities such as Wi-Fi, food, laundry, and security, and submit inquiry requests directly through a validated contact form.',
        features: [
            'PG room listings with photos and rent details',
            'Room sharing options and amenities overview (Wi-Fi, food, security)',
            'Location and preference browsing',
            'Inquiry and booking contact form with validation'
        ],
        tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL']
    }
};

function initProjectDetailsModal() {
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('project-modal-close');
    const doneBtn = document.getElementById('project-modal-done');
    const modalImage = document.getElementById('modal-project-image');
    const modalCategory = document.getElementById('modal-project-category');
    const modalTitle = document.getElementById('modal-project-title');
    const modalDesc = document.getElementById('modal-project-description');
    const modalFeatures = document.getElementById('modal-project-features');
    const modalTech = document.getElementById('modal-project-tech');
    const cards = document.querySelectorAll('.project-card[data-project]');

    if (!modal || !cards.length) return;

    function openProjectModal(projectId) {
        const project = PROJECT_DETAILS[projectId];
        if (!project) return;

        modalImage.src = project.image;
        modalImage.alt = project.alt;
        modalCategory.textContent = project.category;
        modalTitle.textContent = project.title;
        modalDesc.textContent = project.description;

        modalFeatures.innerHTML = '';
        project.features.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            modalFeatures.appendChild(li);
        });

        modalTech.innerHTML = '';
        project.tech.forEach(tech => {
            const span = document.createElement('span');
            span.textContent = tech;
            modalTech.appendChild(span);
        });

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (closeBtn) closeBtn.focus();
    }

    function closeProjectModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    cards.forEach(card => {
        const projectId = card.getAttribute('data-project');

        card.addEventListener('click', () => {
            openProjectModal(projectId);
        });

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openProjectModal(projectId);
            }
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
    if (doneBtn) doneBtn.addEventListener('click', closeProjectModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeProjectModal();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeProjectModal();
        }
    });
}

function initNavbar() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Only run section scroll-spy on pages that have #home/#about/#projects/#contact
    const homeSection = document.getElementById('home');
    if (homeSection) {
        const sections = document.querySelectorAll('section[id]');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    const activeLink = document.querySelector(`a[href="#${entry.target.id}"]`);
                    if (activeLink) {
                        activeLink.classList.add('active');
                    }
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: '-100px 0px -100px 0px'
        });

        sections.forEach(section => observer.observe(section));
    }
}

function initTypingEffect() {
    const typingText = document.getElementById('typing-text');
    if (!typingText) return;

    const phrases = [
        'Aspiring Software Developer',
        'Computer Science Student',
        'Web Developer',
        'Java & Python Programmer',
        'Problem Solver'
    ];

    let currentPhraseIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentPhrase = phrases[currentPhraseIndex];

        if (isDeleting) {
            typingText.textContent = currentPhrase.substring(0, currentCharIndex - 1);
            currentCharIndex--;
            typingSpeed = 50;
        } else {
            typingText.textContent = currentPhrase.substring(0, currentCharIndex + 1);
            currentCharIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && currentCharIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 2000;
        } else if (isDeleting && currentCharIndex === 0) {
            isDeleting = false;
            currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
            typingSpeed = 500;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    typeEffect();
}

function initOrbitAnimations() {
    const planets = document.querySelectorAll('.random-orbit');
    if (!planets.length) return;

    planets.forEach((planet, index) => {
        const startAngle = Math.random() * 360;
        const radius = 120 + (index * 40);

        const duration = 15 + Math.random() * 15;
        const direction = Math.random() > 0.5 ? 'normal' : 'reverse';
        const delay = 0;

        planet.style.transform = `rotate(${startAngle}deg) translateX(${radius}px) rotate(-${startAngle}deg)`;

        const animationName = `orbit${index}`;
        const keyframes = `
            @keyframes ${animationName} {
                from {
                    transform: rotate(${startAngle}deg) translateX(${radius}px) rotate(-${startAngle}deg);
                }
                to {
                    transform: rotate(${startAngle + 360}deg) translateX(${radius}px) rotate(-${startAngle + 360}deg);
                }
            }
        `;

        const styleSheet = document.createElement('style');
        styleSheet.textContent = keyframes;
        document.head.appendChild(styleSheet);

        planet.style.animation = `${animationName} ${duration}s linear infinite ${direction}`;
        planet.style.animationDelay = `${delay}s`;

        planet.addEventListener('mouseenter', () => {
            planet.style.animationPlayState = 'paused';
        });

        planet.addEventListener('mouseleave', () => {
            planet.style.animationPlayState = 'running';
        });
    });
}

function initSunPhotoModal() {
    const sun = document.querySelector('.sun-core');
    const modal = document.getElementById('photo-modal');
    const closeBtn = document.querySelector('.close');
    const randomPhoto = document.getElementById('random-photo');

    if (sun && modal && closeBtn && randomPhoto) {
        sun.addEventListener('click', () => {
            const randomId = Math.floor(Math.random() * 1000) + 1;
            randomPhoto.src = `https://picsum.photos/600/400?random=${randomId}`;
            modal.style.display = 'block';
        });

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                modal.style.display = 'none';
            }
        });
    }
}

function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;

            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initSectionAnimations() {
    const elements = document.querySelectorAll('.slide-in-left, .slide-in-right, .slide-in-up');
    if (!elements.length) return;

    const elementObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                if (entry.target.classList.contains('slide-in-left')) {
                    entry.target.style.transform = 'translateX(0)';
                } else if (entry.target.classList.contains('slide-in-right')) {
                    entry.target.style.transform = 'translateX(0)';
                } else {
                    entry.target.style.transform = 'translateY(0)';
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(element => elementObserver.observe(element));
}

function initSkillFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.doc-skill-card');
    if (!filterButtons.length || !skillCards.length) return;

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');

            filterButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');

            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

function initPrintButtons() {
    const downloadBtn = document.getElementById('downloadResumeBtn');
    const printBtn = document.getElementById('printResumeBtn');
    const printBiodataBtn = document.getElementById('printBiodataBtn');

    const triggerPrint = () => {
        // Ensure all animated sections are visible before printing
        document.querySelectorAll('.slide-in-left, .slide-in-right, .slide-in-up').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
        window.print();
    };

    if (downloadBtn) {
        downloadBtn.addEventListener('click', triggerPrint);
    }
    if (printBtn) {
        printBtn.addEventListener('click', triggerPrint);
    }
    if (printBiodataBtn) {
        printBiodataBtn.addEventListener('click', triggerPrint);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contact-form");
    if (!form) return;

    if (typeof emailjs !== "undefined") {
        emailjs.init("NfWxZFH7j-PB_NYth");
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const button = form.querySelector("button");
        const buttonSpan = button.querySelector("span") || button;
        buttonSpan.innerText = "Sending...";
        button.disabled = true;

        if (typeof emailjs === "undefined") {
            alert("Email service is currently unavailable. Please email deekshaashetty02@gmail.com directly.");
            buttonSpan.innerText = "Send Message";
            button.disabled = false;
            return;
        }

        emailjs
            .sendForm(
                "service_ou5yna1",
                "template_6ucujc9",
                "#contact-form"
            )
            .then(
                function () {
                    alert("Message sent successfully!");
                    form.reset();
                    buttonSpan.innerText = "Send Message";
                    button.disabled = false;
                },
                function (error) {
                    console.error("EmailJS error:", error);
                    alert("Failed to send message. Please email deekshaashetty02@gmail.com directly.");
                    buttonSpan.innerText = "Send Message";
                    button.disabled = false;
                }
            );
    });
});
