// Global background decoration generation arrays
const bgEmojis = ['❤️', '💖', '✨', '🎈', '🌸', '💫'];
let flippedCardsCount = 0;

// Initialize automatic beautiful ambient background decorations on start
document.addEventListener('DOMContentLoaded', () => {
    generateAmbientBackground();
});

function generateAmbientBackground() {
    const bgContainer = document.getElementById('floatingBg');
    setInterval(() => {
        const decor = document.createElement('div');
        decor.className = 'bg-decor';
        decor.innerText = bgEmojis[Math.floor(Math.random() * bgEmojis.length)];
        decor.style.left = Math.random() * 100 + '%';
        decor.style.animationDuration = (Math.random() * 3 + 5) + 's'; 
        decor.style.fontSize = (Math.random() * 12 + 16) + 'px';
        bgContainer.appendChild(decor);
        
        // Prevent DOM bloating leaks
        setTimeout(() => decor.remove(), 8000);
    }, 450);
}

// Navigation flow state driver
function goToScreen(screenNumber) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen' + screenNumber).classList.add('active');
}

function triggerSurprise() {
    goToScreen(3);
    triggerBurstEffects();
}

// Generate automatic rising element arrays upon entering Screen 3
function triggerBurstEffects() {
    const container = document.getElementById('burstContainer');
    const burstEmojis = ['🎈', '❤️', '⭐', '💖', '✨'];
    
    let intervalId = setInterval(() => {
        if(!document.getElementById('screen3').classList.contains('active')) {
            clearInterval(intervalId);
            return;
        }
        const element = document.createElement('div');
        element.className = 'bg-decor';
        element.style.opacity = '0.75';
        element.innerText = burstEmojis[Math.floor(Math.random() * burstEmojis.length)];
        element.style.left = Math.random() * 100 + '%';
        element.style.animationDuration = (Math.random() * 2 + 3) + 's';
        element.style.fontSize = (Math.random() * 15 + 20) + 'px';
        container.appendChild(element);
        
        setTimeout(() => element.remove(), 4000);
    }, 150);
}

// Handle box interaction, smoky transition, and transfer pipeline logic
function openHeartBox() {
    const box = document.getElementById('heartBox');
    const smoke = document.getElementById('smokeOverlay');
    
    // Prevent multi-click conflicts
    if(box.classList.contains('opened')) return;
    
    box.classList.add('opened');
    
    // Initiate smoky transition phase cleanly
    setTimeout(() => {
        smoke.style.opacity = '1';
    }, 400);

    // Switch to Screen 4 while safely hidden behind smoke layer
    setTimeout(() => {
        goToScreen(4);
        smoke.style.opacity = '0'; // Reset state silently
        startFallingTextSequence();
    }, 1200);
}

// Handle dropped typography string matrix sequences
function startFallingTextSequence() {
    const container = document.getElementById('fallingContainer');
    container.innerHTML = ''; // Fresh parse instantiation reset
    const textStr = "HAPPY BIRTHDAY";
    
    // Create inline span characters dynamically
    textStr.split('').forEach((char, i) => {
        const span = document.createElement('span');
        span.className = 'drop-letter';
        span.innerText = char === ' ' ? '\u00A0' : char;
        span.style.animationDelay = (i * 180) + 'ms';
        container.appendChild(span);
    });

    // Fire center text reveal once text finishes dropping down completely
    const totalDropTime = (textStr.length * 180) + 500;
    setTimeout(() => {
        const msg = document.getElementById('centerRevealMsg');
        msg.classList.add('visible');
        
        // Execute Countdown block sequence right after msg fully reveals
        setTimeout(() => {
            initiateCountdownSequence();
        }, 1200);
    }, totalDropTime);
}

// Cinematic numerical countdown implementation
function initiateCountdownSequence() {
    const display = document.getElementById('countdownDisplay');
    let count = 3;
    display.innerText = count;
    
    let timer = setInterval(() => {
        count--;
        if(count > 0) {
            display.innerText = count;
        } else {
            clearInterval(timer);
            display.classList.add('hidden-element');
            document.getElementById('cutCakeBtn').classList.remove('hidden-element');
        }
    }, 1000);
}

function initiateCakeScreen() {
    goToScreen(5);
    setupKnifeDraggableInteraction();
}

// Custom touch tracking configuration mapping on Cake elements
function setupKnifeDraggableInteraction() {
    const knife = document.getElementById('knife');
    const cakeContainer = document.querySelector('.cake-container');
    const cutLine = document.getElementById('cutLine');
    const flame = document.getElementById('flame');
    
    let isDragging = false;
    
    // Support unified interaction processing hooks across mobile and test platforms
    knife.addEventListener('touchstart', (e) => { isDragging = true; });
    window.addEventListener('touchend', () => { isDragging = false; });
    
    window.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        
        const rect = cakeContainer.getBoundingClientRect();
        const touch = e.touches[0];
        
        // Calculate coordinate boundary deltas relative to base platform
        let relativeX = touch.clientX - rect.left;
        let relativeY = touch.clientY - rect.top;
        
        // Stay within horizontal cake boundaries
        if(relativeX >= 0 && relativeX <= rect.width && relativeY >= -40 && relativeY <= rect.height) {
            knife.style.left = (relativeX - 15) + 'px';
            knife.style.top = (relativeY - 15) + 'px';
            
            // Check cross collision logic relative to center cutting plane axis
            const cakeCenter = rect.width / 2;
            if (Math.abs(relativeX - cakeCenter) < 15 && relativeY > 20 && relativeY < 180) {
                // Execute cutting operation actions
                cutLine.style.transform = 'translateX(-50%) scaleY(1)';
                flame.style.display = 'none'; // Blow out flame cleanly
                isDragging = false;
                
                // Advance into the matrix card grid seamlessly
                setTimeout(() => {
                    goToScreen(6);
                }, 800);
            }
        }
    });
}

// Interactive matrix card grid flipping counter tracks
function flipCard(cardElement) {
    if(cardElement.classList.contains('flipped')) return;
    
    cardElement.classList.add('flipped');
    flippedCardsCount++;
    
    // Reveal final progression triggers once all 3 choices have been validated
    if(flippedCardsCount === 3) {
        setTimeout(() => {
            document.getElementById('bbyyClickBtn').classList.remove('hidden-element');
        }, 600);
    }
}
