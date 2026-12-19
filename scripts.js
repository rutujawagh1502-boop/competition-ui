// ========================================
// ULTIMATE COMPETITION - Interactive Script
// Particle Effects, Scroll Animations, Leaderboard Updates
// ========================================

// Configuration
const CONFIG = {
    particleCount: 150,
    colors: ['#E50914', '#FFFFFF', '#AEBAF5'], // Red, White, Netflix blue accent
    animationDuration: 3000 // ms for scroll reveal
};

// ========================================
// PARTICLE BACKGROUND ENGINE
// ========================================
class ParticleSystem {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.particles = [];
        this.createParticles();
        this.animateParticles();
    }

    createParticles() {
        const particleCount = CONFIG.particleCount;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';

            // Random position and size
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.width = Math.random() * 3 + 1 + 'px';
            particle.style.height = particle.style.width;

            // Random animation duration and delay
            particle.style.setProperty('--duration',
                (Math.random() * 2 + 2) + 's'
            );
            particle.style.animationDelay = (Math.random() * 3) + 's';
            particle.style.opacity = Math.random() * 0.4 + 0.1;

            // Random colors from palette
            const color = CONFIG.colors[Math.floor(Math.random() * CONFIG.colors.length)];
            particle.style.background = color;

            this.container.appendChild(particle);
        }
    }

    animateParticles() {
        requestAnimationFrame(() => {
            this.particles.forEach((particle, index) => {
                const particles = document.getElementsByClassName('particle');

                // Subtle movement for each frame
                for (let i = 0; i < particles.length; i++) {
                    const p = particles[i];
                    const x = Math.sin(index * 123 + performance.now() * 0.001) * 2;
                    const y = Math.cos(index * 456 + performance.now() * 0.002) * 2;

                    p.style.transform = `translate(${x}px, ${y}px)`;
                }

                // Continue animation loop
                this.animateParticles();
            });
        });
    }
}

// ========================================
// SCROLL REVEAL ANIMATIONS
// ========================================
const ScrollReveal = {
    observeElements() {
        const elements = document.querySelectorAll('.scroll-reveal');

        elements.forEach((element, index) => {
            element.style.animationDelay = `${index * 0.1}s`;

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            element.classList.add('active');
                            ScrollReveal.stopObserver();
                        }
                    });
                },
                { threshold: 0.1, rootMargin: '-100px' }
            );

            observer.observe(element);
        });

        this.observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        ScrollReveal.stopObserver();
                    }
                });
            },
            { threshold: 0.1, rootMargin: '-100px' }
        );

        document.querySelectorAll('[data-reveal]').forEach(el => {
            this.observer.observe(el);
        });
    },

    stopObserver() {
        this.observer.disconnect();
    }
};

// ========================================
// LEADERBOARD ANIMATION
// ========================================
const Leaderboard = {
    setup() {
        const scoreElements = document.querySelectorAll('.score');

        // Animate scores on page load
        scoreElements.forEach((element) => {
            const targetValue = element.getAttribute('data-score');
            this.animateScore(element, targetValue);
        });

        // Live point counter simulation
        setInterval(() => {
            this.simulateLivePoints();
        }, 5000);
    },

    animateScore(element, targetValue) {
        const display = element.querySelector('.score');
        if (!display) return;

        let currentValue = parseFloat(display.textContent.replace(/,/g, ''));
        const duration = 2000; // ms
        const startTime = performance.now();

        function animate(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out quart function for smooth animation
            const ease = 1 - Math.pow(1 - progress, 4);

            let newValue = Math.floor(currentValue + (targetValue - currentValue) * ease);
            newValue = newValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','); // Add commas

            display.textContent = newValue;

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        }

        requestAnimationFrame(animate);
    },

    simulateLivePoints() {
        const rankElements = document.querySelectorAll('.rank-row');

        rankElements.forEach((row, index) => {
            const scoreElement = row.querySelector('.score');
            if (!scoreElement) return;

            const currentValue = parseInt(scoreElement.textContent.replace(',', ''));

            // Randomly add or remove points for live effect
            if (Math.random() > 0.5) {
                const change = Math.floor(Math.random() * 100) - 20;
                scoreElement.textContent = (currentValue + change).toLocaleString();

                // Add visual flash effect
                scoreElement.style.color = '#E50914';
                setTimeout(() => {
                    if (scoreElement.getAttribute('data-score')) {
                        const target = parseInt(scoreElement.getAttribute('data-score'));
                        this.animateScore(scoreElement, target);
                    }
                }, 300);
            } else {
                scoreElement.style.color = 'var(--primary-red)';
            }
        });
    }
};

// ========================================
// MOBILE NAVIGATION TOGGLE
// ========================================
const MobileNav = {
    init() {
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');

        if (!hamburger || !navLinks) return;

        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.textContent = '☰';
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
                navLinks.classList.remove('active');
                hamburger.textContent = '☰';
            }
        });
    },

    close() {
        const navLinks = document.querySelector('.nav-links');
        const hamburger = document.querySelector('.hamburger');

        if (navLinks) navLinks.classList.remove('active');
        if (hamburger) hamburger.textContent = '☰';
    }
};

// ========================================
// SCROLL TO SECTION
// ========================================
const ScrollToSection = {
    scrollTo(id, smooth = true) {
        const section = document.getElementById(id);
        if (!section) return;

        const offset = 80; // Navbar height
        const elementPosition = section.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;

        if (smooth) {
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        } else {
            window.location.href = '#' + id;
        }
    },

    onScroll() {
        const sections = document.querySelectorAll('section');
        let currentSection = '';

        const scrollHandler = () => {
            const sectionHeight = window.innerHeight;
            for (let i = sections.length - 1; i >= 0; i--) {
                const sectionTop = sections[i].getBoundingClientRect().top;
                if (sectionTop < sectionHeight / 2) {
                    currentSection = sections[i].id;
                }
            }

            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === '#' + currentSection);
            });
        };

        scrollHandler(); // Trigger on load
        window.addEventListener('scroll', scrollHandler, { passive: true });
    }
};

// ========================================
// CONFETTI PARTICLE EFFECT
// ========================================
const Confetti = {
    canvas: null,
    ctx: null,
    particles: [],
    animationId: null,

    init() {
        this.canvas = document.getElementById('confetti');
        this.ctx = this.canvas ? this.canvas.getContext('2d') : null;

        if (this.canvas) {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;

            window.addEventListener('resize', () => {
                if (this.canvas) {
                    this.canvas.width = window.innerWidth;
                    this.canvas.height = window.innerHeight;
                }
            });
        }

        this.particles = [];
        for (let i = 0; i < 100; i++) {
            this.createParticle();
        }

        this.animate();
    },

    createParticle() {
        const colors = ['#E50914', '#FFFFFF', '#AEBAF5', '#FFD700', '#00C8FF'];

        return {
            x: Math.random() * this.canvas.width,
            y: -this.canvas.height,
            color: colors[Math.floor(Math.random() * colors.length)],
            size: Math.random() * 5 + 2,
            speedY: Math.random() * 2 + 1,
            speedX: Math.random() * 0.5 - 0.25,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 5 - 2.5
        };
    },

    animate() {
        if (!this.ctx) return;

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];

            // Update position
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;

            // Draw particle
            this.ctx.save();
            this.ctx.translate(p.x, p.y);
            this.ctx.rotate((p.rotation * Math.PI) / 180);
            this.ctx.fillStyle = p.color;
            this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            this.ctx.restore();

            // Remove off-screen particles
            if (p.y > this.canvas.height + 50) {
                this.particles[i] = this.createParticle();
            }
        }

        this.animationId = requestAnimationFrame(() => this.animate());
    },

    triggerCelebration() {
        // Spawn bonus confetti particles
        for (let i = 0; i < 50; i++) {
            this.particles.push(this.createParticle());
        }

        // Color burst effect
        const colors = ['#E50914', '#FFD700', '#FFFFFF'];
        for (let i = 0; i < 20; i++) {
            const p = this.createParticle();
            p.color = colors[Math.floor(Math.random() * colors.length)];
            p.speedY = Math.random() * 3 + 1;
            p.x = window.innerWidth / 2;
            p.y = window.innerHeight / 2;
            this.particles.push(p);
        }
    }
};

// ========================================
// TEAM CARD INTERACTION
// ========================================
const TeamCardInteraction = {
    init() {
        const teamButtons = document.querySelectorAll('.team-btn');

        teamButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Trigger confetti celebration
                Confetti.triggerCelebration();

                // Add visual feedback to button
                button.innerHTML = '✓ Details Viewed';
                button.style.background = '#E50914';
                button.style.color = '#FFFFFF';

                setTimeout(() => {
                    button.innerHTML = 'VIEW DETAILS';
                    button.style.background = '';
                    button.style.color = '';
                }, 2000);
            });
        });
    }
};

// ========================================
// PROGRESS BAR ANIMATION ON LOAD
// ========================================
const ProgressBar = {
    init() {
        const progressBars = document.querySelectorAll('.progress-fill');

        // Animate progress bars on page load
        setTimeout(() => {
            progressBars.forEach((bar, index) => {
                const percentage = bar.getAttribute('data-progress');
                bar.style.width = percentage + '%';

                // Add staggered animation delay
                bar.style.transitionDelay = `${index * 0.2}s`;
            });
        }, 1000);

        // Auto-update progress bars (simulating live events)
        setInterval(() => {
            this.autoUpdateProgressBars();
        }, 30000);
    },

    autoUpdateProgressBars() {
        const bars = document.querySelectorAll('.progress-fill');

        bars.forEach(bar => {
            const currentPercentage = parseInt(bar.style.width || '0');
            const maxPercentage = parseInt(bar.getAttribute('data-progress')) * 100;

            if (currentPercentage < maxPercentage) {
                // Randomly increase progress by small amounts
                const increment = Math.floor(Math.random() * 5);
                bar.style.width = Math.min(currentPercentage + increment, maxPercentage) + '%';
            }
        });
    }
};

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================
const Navbar = {
    init() {
        const navbar = document.querySelector('.navbar');

        if (!navbar) return;

        const handleScroll = () => {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
    }
};

// ========================================
// EVENT CARD INTERACTION
// ========================================
const EventCard = {
    init() {
        const eventCards = document.querySelectorAll('.event-card');

        // Add staggered entrance animation for cards on page load
        ScrollReveal.observeElements();

        eventCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                // Slight glow effect on hover
                const gradient = document.querySelector('.hero-title .highlight');
                if (gradient) {
                    gradient.style.background = 'var(--gradient-main)';
                }
            });

            card.addEventListener('mouseleave', () => {
                const gradient = document.querySelector('.hero-title .highlight');
                if (gradient) {
                    gradient.style.background = '';
                }
            });
        });
    }
};

// ========================================
// INITIALIZATION
// ========================================
const initAllSystems = () => {
    // Initialize all systems
    ParticleSystem('particles');
    Navbar.init();
    ScrollToSection.onScroll();
    MobileNav.init();

    Leaderboard.setup();
    Confetti.init();
    TeamCardInteraction.init();
    ProgressBar.init();
    EventCard.init();
};

// ========================================
// START APPLICATION
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all interactive systems
    initAllSystems();

    // Bonus: Trigger initial confetti effect on load
    setTimeout(() => {
        Confetti.triggerCelebration();
    }, 1500);

    console.log('%c ULTIMATE COMPETITION 2026 ',
        'background: linear-gradient(135deg, #E50914 0%, #8b0608 100%); ' +
        'color: white; font-size: 20px; font-weight: bold; padding: 10px; border-radius: 5px;',
        'Welcome to the Competition!');
});
