// JavaScript for Tamil Author Portfolio Website

document.addEventListener('DOMContentLoaded', () => {
    // 1. Typing Animation Effect
    const typingTextElement = document.getElementById('typing-text');
    const phrases = [
        "Tamil Author.",
        "Storyteller.",
        "Content Creator.",
        "Creative Writer.",
        "Podcaster."
    ];
    
    let phraseIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            // Deleting characters
            typingTextElement.textContent = currentPhrase.substring(0, characterIndex - 1);
            characterIndex--;
            typingSpeed = 50; // Delete faster
        } else {
            // Typing characters
            typingTextElement.textContent = currentPhrase.substring(0, characterIndex + 1);
            characterIndex++;
            typingSpeed = 150; // Type normally
        }

        // Handle word completion / erasure completion
        if (!isDeleting && characterIndex === currentPhrase.length) {
            // Finished typing, wait before starting delete
            typingSpeed = 2000; 
            isDeleting = true;
        } else if (isDeleting && characterIndex === 0) {
            // Finished deleting, move to next phrase
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Small pause before next word
        }

        setTimeout(typeEffect, typingSpeed);
    }

    // Start typing effect if element exists
    if (typingTextElement) {
        typeEffect();
    }

    // 2. Scroll Reveal Animation using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Once it has revealed, we can unobserve if we want a one-shot animation
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before element enters viewport
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // 3. Header Styling on Scroll
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('shadow-lg', 'py-3');
            header.classList.remove('py-5');
        } else {
            header.classList.remove('shadow-lg', 'py-3');
            header.classList.add('py-5');
        }
    });

    // 4. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuLinks = document.querySelectorAll('#mobile-menu a');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.contains('hidden');
            if (isOpen) {
                mobileMenu.classList.remove('hidden');
                // Quick fade-in helper
                setTimeout(() => {
                    mobileMenu.classList.remove('opacity-0', '-translate-y-4');
                }, 10);
                // Switch icon to close (times)
                mobileMenuBtn.innerHTML = '<i class="fas fa-times text-2xl text-gold-500"></i>';
            } else {
                mobileMenu.classList.add('opacity-0', '-translate-y-4');
                // Wait for transition before hiding
                setTimeout(() => {
                    mobileMenu.classList.add('hidden');
                }, 300);
                // Switch icon back to hamburger (bars)
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars text-2xl text-gold-500"></i>';
            }
        });

        // Close menu when clicking links
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('opacity-0', '-translate-y-4', 'hidden');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars text-2xl text-gold-500"></i>';
            });
        });
    }

    // 5. Copy Email to Clipboard Functionality
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const emailText = document.getElementById('email-address');

    if (copyEmailBtn && emailText) {
        copyEmailBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const email = emailText.innerText.trim();
            
            navigator.clipboard.writeText(email).then(() => {
                // Visual feedback
                const icon = copyEmailBtn.querySelector('i');
                const originalIconClass = icon.className;
                
                // Change icon to checkmark
                icon.className = 'fas fa-check text-green-500 mr-2';
                
                // Change tooltip/text if there is one
                const btnText = copyEmailBtn.querySelector('.btn-text');
                const originalText = btnText ? btnText.innerText : '';
                if (btnText) btnText.innerText = 'Copied!';
                
                // Reset after 2 seconds
                setTimeout(() => {
                    icon.className = originalIconClass;
                    if (btnText) btnText.innerText = originalText;
                }, 2000);
            }).catch(err => {
                console.error('Could not copy email: ', err);
            });
        });
    }

    // 6. Smooth Scroll to Top Button
    const scrollTopBtn = document.getElementById('scroll-top-btn');

    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                scrollTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
            } else {
                scrollTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
