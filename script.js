// Smooth scroll to section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Navigation active link highlight
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('.section');

    // Add click event listeners to nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Get the target section
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });

    // Update active nav link on scroll
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});

// Add animation to cards on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.tip-card, .weapon-card, .strategy-item, .advanced-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        observer.observe(card);
    });
});

// Add fadeInUp animation
const style = document.createElement('style');
style.textContent = `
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
`;
document.head.appendChild(style);

// Mobile menu toggle (if needed)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Search functionality (optional enhancement)
function searchTips(query) {
    const cards = document.querySelectorAll('.tip-card, .weapon-card');
    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(query.toLowerCase())) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Copy to clipboard functionality
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Press '?' to show help
    if (e.key === '?') {
        alert('Keyboard Shortcuts:\n- T: Go to Tips\n- W: Go to Weapons\n- S: Go to Strategies');
    }
    
    // Press 'T' to go to tips
    if (e.key.toLowerCase() === 't') {
        scrollToSection('tips');
    }
    
    // Press 'W' to go to weapons
    if (e.key.toLowerCase() === 'w') {
        scrollToSection('weapons');
    }
    
    // Press 'S' to go to strategies
    if (e.key.toLowerCase() === 's') {
        scrollToSection('strategies');
    }
});

// Analytics tracking (optional)
function trackEvent(eventName, eventData) {
    console.log(`Event: ${eventName}`, eventData);
    // This can be extended with actual analytics service
}

// Page load time
window.addEventListener('load', function() {
    const loadTime = performance.now();
    console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
    trackEvent('page_load', { loadTime: loadTime });
});

// Scroll to top button functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add scroll to top button
const scrollButton = document.createElement('button');
scrollButton.id = 'scrollTop';
scrollButton.innerHTML = '↑ Top';
scrollButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    padding: 10px 15px;
    background-color: #ff6600;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    display: none;
    z-index: 99;
    font-weight: bold;
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollButton);

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        scrollButton.style.display = 'block';
    } else {
        scrollButton.style.display = 'none';
    }
});

scrollButton.addEventListener('click', scrollToTop);

scrollButton.addEventListener('mouseenter', function() {
    this.style.backgroundColor = '#ff9933';
    this.style.transform = 'scale(1.1)';
});

scrollButton.addEventListener('mouseleave', function() {
    this.style.backgroundColor = '#ff6600';
    this.style.transform = 'scale(1)';
});
