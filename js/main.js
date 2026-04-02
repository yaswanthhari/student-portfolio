// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.querySelector('input[placeholder="Your Name"]')?.value;
        const email = document.querySelector('input[placeholder="Your Email"]')?.value;
        const message = document.querySelector('textarea')?.value;
        
        // Simple validation
        if (name && email && message) {
            if (formMessage) {
                formMessage.style.display = 'block';
                formMessage.style.backgroundColor = '#d4edda';
                formMessage.style.color = '#155724';
                formMessage.style.padding = '1rem';
                formMessage.style.borderRadius = '5px';
                formMessage.innerHTML = 'Thank you for your message! I\'ll get back to you soon.';
            }
            contactForm.reset();
            
            // Hide message after 5 seconds
            setTimeout(() => {
                if (formMessage) formMessage.style.display = 'none';
            }, 5000);
        } else {
            if (formMessage) {
                formMessage.style.display = 'block';
                formMessage.style.backgroundColor = '#f8d7da';
                formMessage.style.color = '#721c24';
                formMessage.style.padding = '1rem';
                formMessage.style.borderRadius = '5px';
                formMessage.innerHTML = 'Please fill in all fields.';
            }
            
            setTimeout(() => {
                if (formMessage) formMessage.style.display = 'none';
            }, 3000);
        }
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Add animation on scroll (optional)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe project cards
document.querySelectorAll('.project-card, .stat-card, .education-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

console.log('Portfolio loaded successfully!');
