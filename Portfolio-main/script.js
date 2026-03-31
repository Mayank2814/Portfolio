document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       TYPING EFFECT (HERO SECTION)
    ========================================= */
    const typedTextSpan = document.querySelector(".typed-text");
    const cursorSpan = document.querySelector(".cursor");

    if (typedTextSpan && cursorSpan) {
        const textArray = ["Frontend Developer", "Backend Developer", "Full-Stack Developer"];
        const typingDelay = 100;
        const erasingDelay = 60;
        const newTextDelay = 2000; // Delay between current and next text
        let textArrayIndex = 0;
        let charIndex = 0;

        function type() {
            if (charIndex < textArray[textArrayIndex].length) {
                if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
                typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
                charIndex++;
                setTimeout(type, typingDelay);
            } 
            else {
                cursorSpan.classList.remove("typing");
                setTimeout(erase, newTextDelay);
            }
        }

        function erase() {
            if (charIndex > 0) {
                if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
                typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex-1);
                charIndex--;
                setTimeout(erase, erasingDelay);
            } 
            else {
                cursorSpan.classList.remove("typing");
                textArrayIndex++;
                if(textArrayIndex >= textArray.length) textArrayIndex = 0;
                setTimeout(type, typingDelay + 1100);
            }
        }

        // On DOM Load initiate the effect
        if(textArray.length) setTimeout(type, newTextDelay + 250);
    }

    /* =========================================
       NAVIGATION SCROLL EFFECT
    ========================================= */
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* =========================================
       MOBILE MENU TOGGLE
    ========================================= */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        
        // Change icon
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('nav-active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('nav-active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    /* =========================================
       ACTIVE LINK HIGHLIGHTING
    ========================================= */
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    /* =========================================
       SCROLL REVEAL ANIMATIONS
    ========================================= */
    const animateSelectors = [
        '.fade-in-up', '.fade-in-down',
        '.slide-in-left', '.slide-in-right',
        '.scale-in', '.zoom-in', '.flip-in',
        '.reveal-text', '.stagger-children'
    ].join(', ');

    const animateElements = document.querySelectorAll(animateSelectors);

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px', // trigger 60px before bottom edge
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // animate once then stop watching
            }
        });
    }, observerOptions);

    animateElements.forEach(el => observer.observe(el));

    // Immediately reveal anything already on screen at load
    setTimeout(() => {
        animateElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('is-visible');
            }
        });
    }, 80);

    /* =========================================
       RESUME TABS LOGIC
    ========================================= */
    const resumeTabs = document.querySelectorAll('.resume-tab');
    const resumeContents = document.querySelectorAll('.resume-tab-content');

    resumeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and contents
            resumeTabs.forEach(t => t.classList.remove('active'));
            resumeContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked tab
            tab.classList.add('active');

            // Show corresponding content
            const targetId = `tab-${tab.getAttribute('data-tab')}`;
            const targetContent = document.getElementById(targetId);
            if(targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    /* =========================================
       EMAILJS CONFIGURATION & SUBMISSION
    ========================================= */
    // Initialize EmailJS with your Public Key
    // You must sign up at https://www.emailjs.com/
    // Go to Account -> General -> Private Key to find your Public Key
    emailjs.init('YOUR_PUBLIC_KEY'); // <-- REPLACE WITH YOUR PUBLIC KEY

    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = document.getElementById('btn-text');
    const btnSpinner = document.getElementById('btn-spinner');
    
    // Toast elements
    const toast = document.getElementById('toast');
    const toastTitle = document.getElementById('toast-title');
    const toastMsg = document.getElementById('toast-msg');
    const toastIcon = document.getElementById('toast-icon-i');

    function showToast(type, title, message) {
        // Reset classes
        toast.className = 'toast';
        toast.classList.add(type);
        
        // Set content
        toastTitle.textContent = title;
        toastMsg.textContent = message;
        
        // Set icon
        if (type === 'success') {
            toastIcon.className = 'fas fa-check-circle';
        } else {
            toastIcon.className = 'fas fa-exclamation-circle';
        }
        
        // Show toast
        toast.classList.add('show');
        
        // Hide after 5 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 5000);
    }

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            if (!this.checkValidity()) {
                this.reportValidity();
                return;
            }

            // Update button state visually
            submitBtn.disabled = true;
            btnText.style.display = 'none';
            btnSpinner.style.display = 'inline-block';

            // Send via EmailJS
            // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with the actual IDs from your EmailJS dashboard
            emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
                .then(() => {
                    // Success!
                    showToast('success', 'Message Sent!', 'Thank you for reaching out. I will get back to you soon.');
                    contactForm.reset();
                })
                .catch((error) => {
                    // Error
                    console.error('Email sending failed:', error);
                    showToast('error', 'Sending Failed', 'Sorry, there was a problem sending your message. Please try again.');
                })
                .finally(() => {
                    // Reset button state
                    submitBtn.disabled = false;
                    btnText.style.display = 'inline-block';
                    btnSpinner.style.display = 'none';
                });
        });
    }

});
