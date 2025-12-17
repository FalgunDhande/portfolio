/* ===========================================
   DOM Elements
   =========================================== */
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('nav-menu');
const hamburger = document.getElementById('hamburger');
const themeToggle = document.getElementById('theme-toggle');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

/* ===========================================
   Theme Toggle (Dark/Light Mode)
   =========================================== */

// Check for saved theme preference or default to light
function getThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        return savedTheme;
    }
    // Check system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Apply theme to document
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Update toggle icon
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Initialize theme on page load
applyTheme(getThemePreference());

// Toggle theme on button click
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
});

/* ===========================================
   Mobile Navigation Toggle
   =========================================== */
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

/* ===========================================
   Navbar Scroll Effect
   =========================================== */
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add shadow when scrolled
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

/* ===========================================
   Active Nav Link on Scroll
   =========================================== */
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            // Remove active class from all nav links
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            
            // Add active class to current section's nav link
            const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

/* ===========================================
   Smooth Scroll for Navigation Links
   =========================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ===========================================
   Contact Form Validation
   =========================================== */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showError(fieldId, message) {
    const formGroup = document.getElementById(fieldId).parentElement;
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    formGroup.classList.add('error');
    errorElement.textContent = message;
}

function clearError(fieldId) {
    const formGroup = document.getElementById(fieldId).parentElement;
    const errorElement = document.getElementById(`${fieldId}-error`);
    
    formGroup.classList.remove('error');
    errorElement.textContent = '';
}

function validateForm() {
    let isValid = true;
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    
    // Clear previous errors
    ['name', 'email', 'subject', 'message'].forEach(clearError);
    
    // Validate name
    if (name === '') {
        showError('name', 'Please enter your name');
        isValid = false;
    } else if (name.length < 2) {
        showError('name', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // Validate email
    if (email === '') {
        showError('email', 'Please enter your email');
        isValid = false;
    } else if (!validateEmail(email)) {
        showError('email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate subject
    if (subject === '') {
        showError('subject', 'Please enter a subject');
        isValid = false;
    } else if (subject.length < 3) {
        showError('subject', 'Subject must be at least 3 characters');
        isValid = false;
    }
    
    // Validate message
    if (message === '') {
        showError('message', 'Please enter your message');
        isValid = false;
    } else if (message.length < 10) {
        showError('message', 'Message must be at least 10 characters');
        isValid = false;
    }
    
    return isValid;
}

// Real-time validation on input
['name', 'email', 'subject', 'message'].forEach(fieldId => {
    const field = document.getElementById(fieldId);
    
    field.addEventListener('input', () => {
        clearError(fieldId);
    });
    
    field.addEventListener('blur', () => {
        const value = field.value.trim();
        
        switch(fieldId) {
            case 'name':
                if (value === '') {
                    showError(fieldId, 'Please enter your name');
                } else if (value.length < 2) {
                    showError(fieldId, 'Name must be at least 2 characters');
                }
                break;
            case 'email':
                if (value === '') {
                    showError(fieldId, 'Please enter your email');
                } else if (!validateEmail(value)) {
                    showError(fieldId, 'Please enter a valid email address');
                }
                break;
            case 'subject':
                if (value === '') {
                    showError(fieldId, 'Please enter a subject');
                } else if (value.length < 3) {
                    showError(fieldId, 'Subject must be at least 3 characters');
                }
                break;
            case 'message':
                if (value === '') {
                    showError(fieldId, 'Please enter your message');
                } else if (value.length < 10) {
                    showError(fieldId, 'Message must be at least 10 characters');
                }
                break;
        }
    });
});

// Form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateForm()) {
        // Show success message (frontend only - no actual email sent)
        formSuccess.classList.add('show');
        
        // Reset form
        contactForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            formSuccess.classList.remove('show');
        }, 5000);
    }
});

/* ===========================================
   Intersection Observer for Animations
   =========================================== */
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe all sections and cards for animation
document.querySelectorAll('.section, .project-card, .skills-category, .about-detail, .contact-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add CSS class for animated elements
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    </style>
`);

/* ===========================================
   Page Load Animation
   =========================================== */
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Add preload animation styles
document.head.insertAdjacentHTML('beforeend', `
    <style>
        body:not(.loaded) {
            overflow: hidden;
        }
        
        .hero-content, .hero-image {
            opacity: 0;
            animation: fadeInUp 0.8s ease forwards;
        }
        
        .hero-image {
            animation-delay: 0.2s;
        }
        
        .hero-content {
            animation-delay: 0.4s;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    </style>
`);
