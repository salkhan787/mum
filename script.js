/* 
  Mother's Day Digital Hug - Interactivity Script
*/

document.addEventListener('DOMContentLoaded', () => {
    initPetals();
    initScrollReveal();
    initTypewriter();
    
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});

// --- Floating Petals ---
function initPetals() {
    const container = document.getElementById('petals');
    const petalCount = 30;

    for (let i = 0; i < petalCount; i++) {
        createPetal(container);
    }
}

function createPetal(container) {
    const petal = document.createElement('div');
    petal.classList.add('petal');
    
    const size = Math.random() * 15 + 10;
    const startPos = Math.random() * 100;
    const delay = Math.random() * 10;
    const duration = Math.random() * 5 + 5;

    petal.style.width = `${size}px`;
    petal.style.height = `${size}px`;
    petal.style.left = `${startPos}%`;
    petal.style.animationDelay = `${delay}s`;
    petal.style.animationDuration = `${duration}s`;
    
    container.appendChild(petal);

    // Reset petal after animation ends to keep it continuous
    petal.addEventListener('animationiteration', () => {
        petal.style.left = `${Math.random() * 100}%`;
    });
}

// --- Scroll Reveal Animations ---
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // For polaroids, add a slight staggered delay
                if (entry.target.classList.contains('polaroid')) {
                    entry.target.style.transitionDelay = `${Math.random() * 0.5}s`;
                }
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.polaroid, .award-card, .letter-paper, .point-photo, .flashcard, .distance-msg').forEach(el => {
        observer.observe(el);
    });
}

// --- Typewriter Effect for Letter ---
function initTypewriter() {
    const textElement = document.getElementById('typewriter');
    if (!textElement) return;
    const text = textElement.innerText;
    
    // Only run if it's not the placeholder
    if (text === '[WRITE HEARTFELT LETTER HERE]') return;

    textElement.innerText = '';
    let i = 0;

    function type() {
        if (i < text.length) {
            textElement.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 50);
        }
    }

    // Trigger typing when section is visible
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            type();
            observer.disconnect();
        }
    });
    observer.observe(textElement);
}

// --- Final Reveal Logic ---
function revealFinalSurprise() {
    const btnContainer = document.getElementById('final-btn-container');
    const msg = document.getElementById('final-msg');
    
    // Hide button, show message
    btnContainer.style.display = 'none';
    msg.style.display = 'block';
    msg.style.opacity = '0';
    msg.style.transform = 'translateY(20px)';
    
    // Animate message in
    setTimeout(() => {
        msg.style.transition = 'all 2s ease';
        msg.style.opacity = '1';
        msg.style.transform = 'translateY(0)';
    }, 100);

    // Create a petal burst
    createBurst();
}

function createBurst() {
    const container = document.getElementById('petals');
    for (let i = 0; i < 50; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        petal.style.backgroundColor = i % 2 === 0 ? '#FFD1DC' : '#E6E6FA';
        petal.style.left = '50%';
        petal.style.top = '80%';
        petal.style.width = '15px';
        petal.style.height = '15px';
        
        // Random trajectory
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 500 + 200;
        const dx = Math.cos(angle) * velocity;
        const dy = Math.sin(angle) * velocity;

        petal.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${dx}px, ${dy}px) scale(0)`, opacity: 0 }
        ], {
            duration: 2000,
            easing: 'cubic-bezier(0.1, 0.8, 0.4, 1)'
        });

        container.appendChild(petal);
        setTimeout(() => petal.remove(), 2000);
    }
}
