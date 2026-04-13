document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile specific menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // 2. Scroll Reveal Animations
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Optional: stop observing once revealed
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        observer.observe(element);
    });

    // 3. Typing effect for hero title
    const roles = ["Full Stack Developer", "Software Engineer", "MERN Stack Dev", "Tech Enthusiast"];
    let currentRoleIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    const typingSpan = document.querySelector('.title');
    
    // Create base span and cursor
    typingSpan.innerHTML = `<span class="text"></span> <span class="typing-cursor">|</span>`;
    const textSpan = typingSpan.querySelector('.text');
    
    function typeEffect() {
        const currentRole = roles[currentRoleIndex];
        
        if (isDeleting) {
            textSpan.textContent = currentRole.substring(0, currentCharIndex - 1);
            currentCharIndex--;
        } else {
            textSpan.textContent = currentRole.substring(0, currentCharIndex + 1);
            currentCharIndex++;
        }

        let defaultSpeed = 100;
        
        if (isDeleting) {
            defaultSpeed /= 2;
        }

        if (!isDeleting && currentCharIndex === currentRole.length) {
            // Pause at end
            defaultSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && currentCharIndex === 0) {
            isDeleting = false;
            currentRoleIndex = (currentRoleIndex + 1) % roles.length;
            defaultSpeed = 500;
        }

        setTimeout(typeEffect, defaultSpeed);
    }
    
    // Start typing effect
    setTimeout(typeEffect, 1000);

    // 4. Parallax effect for blobs
    window.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        const blobs = document.querySelectorAll('.blob');
        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 20;
            const xOffset = (window.innerWidth / 2 - e.pageX) / speed;
            const yOffset = (window.innerHeight / 2 - e.pageY) / speed;
            
            blob.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
        });
    });
});
