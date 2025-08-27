// Confirmation Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing page functionality');
    
    // Initialize page functionality
    initializeModal();
    initializeTimeline();
    initializeAnimations();
    enhanceAccessibility();
});

// Modal functionality
function initializeModal() {
    const modal = document.getElementById('supportModal');
    const contactSupportBtn = document.getElementById('contactSupportBtn');
    const modalClose = document.getElementById('modalClose');
    const modalBackdrop = document.getElementById('modalBackdrop');

    console.log('Modal elements:', { modal, contactSupportBtn, modalClose, modalBackdrop });

    if (!modal || !contactSupportBtn || !modalClose || !modalBackdrop) {
        console.error('Modal elements not found');
        return;
    }

    // Open modal
    contactSupportBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Contact support button clicked');
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Focus trap for accessibility
        modalClose.focus();
    });

    // Close modal function
    function closeModal() {
        console.log('Closing modal');
        modal.classList.add('hidden');
        document.body.style.overflow = ''; // Restore scrolling
        contactSupportBtn.focus(); // Return focus to trigger button
    }

    // Close modal on close button click
    modalClose.addEventListener('click', function(e) {
        e.preventDefault();
        closeModal();
    });

    // Close modal on backdrop click
    modalBackdrop.addEventListener('click', function(e) {
        e.preventDefault();
        closeModal();
    });

    // Close modal on Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });

    // Handle contact method clicks with analytics
    const contactMethods = document.querySelectorAll('.contact-method');
    contactMethods.forEach(method => {
        method.addEventListener('click', function(e) {
            console.log('Contact method clicked:', this.href);
            
            // Add visual feedback
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// Timeline progression animation
function initializeTimeline() {
    const timelineSteps = document.querySelectorAll('.timeline-step');
    console.log('Timeline steps found:', timelineSteps.length);
    
    if (timelineSteps.length === 0) {
        console.error('Timeline steps not found');
        return;
    }
    
    // Simulate progression through timeline steps
    setTimeout(() => {
        if (timelineSteps[1]) {
            timelineSteps[1].classList.add('active');
            console.log('Step 2 activated');
        }
    }, 2000); // After 2 seconds, activate step 2
    
    setTimeout(() => {
        if (timelineSteps[2]) {
            timelineSteps[2].classList.add('active');
            console.log('Step 3 activated');
        }
    }, 4000); // After 4 seconds, activate step 3
}

// Initialize page animations
function initializeAnimations() {
    // Animate cards on scroll (for better UX)
    const cards = document.querySelectorAll('.card');
    
    if (cards.length === 0) {
        console.warn('No cards found for animation');
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        
        // Add a slight delay for each card
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 + (index * 100));
        
        observer.observe(card);
    });

    // Add pulse animation to success icon
    const successIcon = document.querySelector('.success-icon');
    if (successIcon) {
        setTimeout(() => {
            successIcon.style.animation = 'successPulse 0.6s ease-out';
        }, 500);
    }

    // Add staggered animation to timeline steps
    const timelineSteps = document.querySelectorAll('.timeline-step');
    timelineSteps.forEach((step, index) => {
        step.style.opacity = '0';
        step.style.transform = 'translateX(-20px)';
        step.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
        
        setTimeout(() => {
            step.style.opacity = '1';
            step.style.transform = 'translateX(0)';
        }, 300 + (index * 150));
    });
}

// Enhanced accessibility
function enhanceAccessibility() {
    // Add ARIA labels to interactive elements
    const contactBtn = document.getElementById('contactSupportBtn');
    if (contactBtn) {
        contactBtn.setAttribute('aria-label', 'Open contact support modal');
    }

    const modalClose = document.getElementById('modalClose');
    if (modalClose) {
        modalClose.setAttribute('aria-label', 'Close contact support modal');
    }

    // Add role attributes
    const modal = document.getElementById('supportModal');
    if (modal) {
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'modal-title');
    }

    // Ensure browse more notes button works
    const browseBtn = document.querySelector('a[href*="notion.site"]');
    if (browseBtn) {
        console.log('Browse more notes button found:', browseBtn.href);
        browseBtn.addEventListener('click', function(e) {
            console.log('Browse more notes clicked - opening:', this.href);
            // The default behavior should work, but we'll log it
        });
    } else {
        console.error('Browse more notes button not found');
    }
}

// Handle page visibility change (for timeline progression)
document.addEventListener('visibilitychange', function() {
    if (!document.hidden) {
        // Reset timeline when page becomes visible again
        const timelineSteps = document.querySelectorAll('.timeline-step');
        timelineSteps.forEach((step, index) => {
            if (index > 0) {
                step.classList.remove('active');
            }
        });
        
        // Restart timeline progression
        setTimeout(() => {
            initializeTimeline();
        }, 500);
    }
});

// Add smooth scrolling for any anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Handle external link tracking (for analytics if needed)
document.querySelectorAll('a[target="_blank"]').forEach(link => {
    link.addEventListener('click', function() {
        console.log('External link clicked:', this.href);
        // Could add analytics tracking here
    });
});

// Error handling and debugging
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
});

// Add some debugging information
console.log('Page loaded at:', new Date().toISOString());
console.log('User agent:', navigator.userAgent);

// Fallback initialization if DOM is already loaded
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    console.log('DOM already ready, initializing immediately');
    setTimeout(() => {
        initializeModal();
        initializeTimeline();
        initializeAnimations();
        enhanceAccessibility();
    }, 100);
}