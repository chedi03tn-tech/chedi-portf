// ================================================
// Ultra-Modern Portfolio - Interactive JavaScript
// ================================================

// Global state
let mouseX = 0;
let mouseY = 0;
let particles = [];

// ================================================
// Custom Cursor
// ================================================
const cursor = document.querySelector('.cursor');
let cursorVisible = false;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!cursorVisible) {
        cursor.style.opacity = '1';
        cursorVisible = true;
    }

    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
});

// Cursor hover effects
const hoverElements = document.querySelectorAll('a, button, .project-card');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

// ================================================
// Navigation
// ================================================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinksContainer = document.getElementById('nav-links');

// Scroll effect for navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll navigation
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
            navLinksContainer.classList.remove('active');
        }
    });
});

// Mobile menu toggle
mobileMenuBtn.addEventListener('click', () => {
    navLinksContainer.classList.toggle('active');
});

// ================================================
// Hero Section - Particle System
// ================================================
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Particle class
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.color = this.getRandomColor();
    }

    getRandomColor() {
        const colors = ['#6B2EE8', '#00D9FF', '#FF006B'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        // Mouse interaction - repulsion
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 100) {
            const force = (100 - distance) / 100;
            this.x -= dx * force * 0.03;
            this.y -= dy * force * 0.03;
        }

        // Wrap around edges
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}

// Initialize particles
function initParticles() {
    particles = [];
    const particleCount = window.innerWidth < 768 ? 30 : 60;
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

initParticles();
window.addEventListener('resize', initParticles);

// Connect particles
function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(107, 46, 232, ${0.2 * (1 - distance / 150)})`;
                ctx.lineWidth = 1;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
}

// Animation loop
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw gradient background
    const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width / 2
    );
    gradient.addColorStop(0, 'rgba(107, 46, 232, 0.1)');
    gradient.addColorStop(1, 'rgba(0, 217, 255, 0.05)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update and draw particles
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    connectParticles();

    requestAnimationFrame(animate);
}

animate();

// ================================================
// Scroll Reveal Animation
// ================================================
const revealElements = document.querySelectorAll(
    '.timeline-item, .skill-circle, .project-card, .service-card'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('reveal');
            }, index * 100);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => observer.observe(el));

// ================================================
// Skill Circle Animation
// ================================================
const skillCircles = document.querySelectorAll('.skill-circle');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');

            // Animate percentage counter
            const percent = entry.target.getAttribute('data-percent');
            const percentElement = entry.target.querySelector('.skill-percent');
            let currentPercent = 0;

            const interval = setInterval(() => {
                currentPercent += 1;
                percentElement.textContent = currentPercent + '%';

                if (currentPercent >= percent) {
                    clearInterval(interval);
                }
            }, 20);

            skillObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillCircles.forEach(circle => skillObserver.observe(circle));

// ================================================
// Portfolio Filter
// ================================================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');

            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.classList.add('reveal');
                }, 100);
            } else {
                card.classList.remove('reveal');
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ================================================
// Project Modal
// ================================================
const modal = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body');
const closeModalBtn = document.getElementById('close-modal');

// Project data
const projectData = {
    1: {
        title: 'Modern Tunisian Heritage',
        category: 'Graphic Design',
        description: 'Contemporary apparel design celebrating Tunisian culture through modern Arabic calligraphy and geometric patterns. This limited edition hoodie blends traditional heritage with contemporary streetwear aesthetics.',
        details: [
            'Arabic calligraphy integration',
            'Geometric pattern design',
            'Cultural heritage theme',
            'Modern apparel mockup',
            'Limited series branding'
        ],
        image: 'images/Untitled image file.png'
    },
    2: {
        title: 'E-Commerce Platform',
        category: 'Web Development',
        description: 'Futuristic e-commerce platform with sleek UI featuring product showcase, shopping cart, secure checkout, and mobile responsiveness. Built with modern web technologies for an immersive shopping experience.',
        details: [
            'Futuristic glassmorphic design',
            'Product carousel and grid views',
            'Real-time cart management',
            'Secure checkout flow',
            'Mobile-responsive interface'
        ],
        image: 'images/ecommerce-platform.png'
    },
    3: {
        title: 'Product Launch Video',
        category: 'Video Production',
        description: 'Professional video editing workstation setup showcasing a complete cinematic production environment. Features multi-monitor display setup running professional editing software, high-performance RGB gaming PC, and professional film equipment for end-to-end video production.',
        details: [
            'Multi-monitor editing workspace',
            'Professional editing software suite',
            'High-performance rendering workstation',
            'Color grading and VFX capabilities',
            'Professional cinematography equipment'
        ],
        image: 'images/video-editing-setup.png'
    },
    4: {
        title: 'Eid Al-Adha 2026',
        category: 'Graphic Design',
        description: 'Festive celebration design for Eid Al-Adha 2026 featuring symbolic imagery, golden accents, and Arabic calligraphy. The design embodies the joy and significance of this blessed occasion.',
        details: [
            'Symbolic Al-Adha imagery',
            'Golden moon and star motifs',
            'Arabic calligraphy design',
            'Warm festive color scheme',
            'Greeting card format'
        ],
        image: 'images/generated_image_685e75aa-e2c5-4654-8ecd-ed21bd4b8875.png'
    },
    5: {
        title: 'Shakespeare Coffee',
        category: 'Web Development',
        description: 'Immersive theatrical cafe website featuring a dramatic stage design with burgundy curtains, spotlight effects, and vintage ticket-style navigation. Desktop and mobile responsive design creating a unique cafe atmosphere.',
        details: [
            'Theatrical stage design with curtains',
            'Vintage ticket-style menu navigation',
            'Desktop and mobile responsive views',
            'Product showcase carousel',
            'Immersive brand storytelling'
        ],
        image: 'images/shakespeare-coffee.png'
    },
    6: {
        title: 'Animated Explainer',
        category: 'Video Production',
        description: 'Professional motion graphics and VFX workstation showcasing advanced visual effects capabilities. Features triple monitor setup displaying VFX software, color wheels, and waveform monitors with professional studio lighting and RGB workstation for complex animation and compositing work.',
        details: [
            'Triple monitor VFX workflow',
            'Motion graphics and animation suite',
            'Professional color grading tools',
            'Visual effects compositing',
            'Cinematic studio lighting setup'
        ],
        image: 'images/motion-graphics-setup.png'
    },

    8: {
        title: 'Ramadan 2026',
        category: 'Graphic Design',
        description: 'Spiritual and elegant design for Ramadan 2026 featuring traditional lantern imagery, warm golden tones, and Arabic calligraphy. The design captures the peaceful and reflective spirit of the holy month.',
        details: [
            'Traditional lantern illustration',
            'Warm color palette design',
            'Arabic typography integration',
            'Spiritual themed composition',
            'Social media ready format'
        ],
        image: 'images/generated_image_b8f28b39-f698-47c7-bbdc-e39ce10fd11d.png'
    },
    9: {
        title: 'Personal Brand Identity',
        category: 'Graphic Design',
        description: 'Professional brand identity design for Chedi Chetoui showcasing a sophisticated logo with golden accents. The design demonstrates versatility across multiple touchpoints including business cards, signage, notebooks, and digital applications.',
        details: [
            'Elegant CC monogram logo design',
            'Gold foil and embossed applications',
            'Business card and stationery mockups',
            'Storefront signage design',
            'Digital device adaptations'
        ],
        image: 'images/chedi-brand-identity.png'
    }
};

// Open modal
projectCards.forEach(card => {
    card.addEventListener('click', () => {
        const projectId = card.getAttribute('data-id');
        const project = projectData[projectId];

        if (project) {
            modalBody.innerHTML = `
        <img src="${project.image}" alt="${project.title}">
        <h2>${project.title}</h2>
        <p class="project-category" style="color: var(--color-secondary); margin-bottom: var(--spacing-md);">${project.category}</p>
        <p style="font-size: 1.2rem; line-height: 1.8; margin-bottom: var(--spacing-md);">${project.description}</p>
        <h3 style="margin-bottom: var(--spacing-sm);">Key Features:</h3>
        <ul style="list-style: none; padding: 0;">
          ${project.details.map(detail => `
            <li style="padding: var(--spacing-xs); color: var(--color-text-muted); position: relative; padding-left: var(--spacing-md);">
              <span style="position: absolute; left: 0; color: var(--color-secondary);">✓</span>
              ${detail}
            </li>
          `).join('')}
        </ul>
      `;

            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close modal
closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// ================================================
// Contact Form
// ================================================
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Simulate form submission
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = '<span>Sending...</span>';
    submitBtn.style.opacity = '0.7';
    submitBtn.style.cursor = 'not-allowed';

    // Simulate API call
    setTimeout(() => {
        submitBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style="width: 24px; height: 24px;">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
      </svg>
      <span>Message Sent!</span>
    `;

        // Reset form
        contactForm.reset();

        // Reset button after 3 seconds
        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.opacity = '1';
            submitBtn.style.cursor = 'none';
        }, 3000);
    }, 2000);
});

// ================================================
// Parallax Effect on Scroll
// ================================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');

    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.opacity = 1 - (scrolled / 800);
    }
});

// ================================================
// Initialize
// ================================================
console.log('Portfolio loaded successfully! 🚀');
console.log('Designed and developed with passion by Shadi');
