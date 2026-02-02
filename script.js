// DOM Elements
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionContainer = document.getElementById('questionContainer');
const resultContainer = document.getElementById('resultContainer');
const heartsContainer = document.getElementById('heartsContainer');
const celebrationHearts = document.getElementById('celebrationHearts');

// Heart emojis for variety
const heartEmojis = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '🥰', '😍', '💞', '💟', '🌹'];

// Create floating background hearts
function createFloatingHearts() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('span');
            heart.className = 'floating-heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
            heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
            heart.style.animationDelay = Math.random() * 5 + 's';
            heartsContainer.appendChild(heart);

            // Remove heart after animation completes
            setTimeout(() => {
                heart.remove();
                createSingleFloatingHeart();
            }, 12000);
        }, i * 500);
    }
}

// Create a single floating heart (for continuous effect)
function createSingleFloatingHeart() {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 4 + 6) + 's';
    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
        createSingleFloatingHeart();
    }, 10000);
}

// No button escape logic - the fun part! 🎉
let escapeCount = 0;
const funnyMessages = [
    "Nice try! 😏",
    "Too slow! 🏃",
    "Can't catch me! 💨",
    "Nope! 😜",
    "Wrong button! 👀",
    "Keep trying! 😂",
    "Almost! 🤭",
    "So close! 😅"
];

function getRandomPosition() {
    const container = questionContainer.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    // Calculate safe boundaries
    const maxX = container.width - btnRect.width - 20;
    const maxY = container.height - btnRect.height - 20;
    
    // Random position within the container
    const randomX = Math.random() * maxX - maxX / 2;
    const randomY = Math.random() * maxY - maxY / 2;
    
    return { x: randomX, y: randomY };
}

function escapeNoButton() {
    escapeCount++;
    
    // Get the button container for boundaries
    const buttonContainer = noBtn.parentElement;
    const containerRect = questionContainer.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    
    // Calculate random position (make it jump around dramatically)
    const maxOffsetX = window.innerWidth / 3;
    const maxOffsetY = window.innerHeight / 4;
    
    let newX, newY;
    
    // Make it increasingly frantic
    if (escapeCount < 3) {
        // Gentle escapes at first
        newX = (Math.random() - 0.5) * 200;
        newY = (Math.random() - 0.5) * 100;
    } else if (escapeCount < 6) {
        // More dramatic escapes
        newX = (Math.random() - 0.5) * 400;
        newY = (Math.random() - 0.5) * 200;
    } else {
        // PANIC MODE! 
        newX = (Math.random() - 0.5) * maxOffsetX * 2;
        newY = (Math.random() - 0.5) * maxOffsetY * 2;
    }
    
    // Apply the transform
    noBtn.classList.add('escaping');
    noBtn.style.transform = `translate(${newX}px, ${newY}px)`;
    
    // Show funny message occasionally
    if (escapeCount % 2 === 0) {
        showFunnyMessage();
    }
    
    // After many attempts, make the Yes button grow larger
    if (escapeCount >= 5) {
        const scale = 1 + (escapeCount - 4) * 0.1;
        yesBtn.style.transform = `scale(${Math.min(scale, 1.5)})`;
    }
    
    // After many many attempts, shrink the No button
    if (escapeCount >= 8) {
        const shrink = 1 - (escapeCount - 7) * 0.1;
        noBtn.style.fontSize = `${Math.max(shrink, 0.5)}rem`;
    }
    
    // Eventually hide the No button
    if (escapeCount >= 12) {
        noBtn.style.opacity = '0.3';
        noBtn.textContent = '🏳️';
    }
}

function showFunnyMessage() {
    const message = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
    
    // Create floating message
    const msgEl = document.createElement('div');
    msgEl.textContent = message;
    msgEl.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 2rem;
        font-weight: bold;
        color: #ff4d94;
        z-index: 1000;
        pointer-events: none;
        animation: messageFloat 1s ease-out forwards;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
    `;
    
    // Add keyframes for message animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes messageFloat {
            0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            100% { opacity: 0; transform: translate(-50%, -150%) scale(1.5); }
        }
    `;
    document.head.appendChild(style);
    document.body.appendChild(msgEl);
    
    // Remove after animation
    setTimeout(() => {
        msgEl.remove();
    }, 1000);
}

// Yes button click - THE WINNING MOMENT! 🎊
function handleYesClick() {
    // Hide question, show result
    questionContainer.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    
    // Create celebration explosion!
    createCelebrationExplosion();
    
    // Play confetti continuously
    setInterval(createCelebrationHeart, 100);
}

function createCelebrationExplosion() {
    // Create initial burst of hearts
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createCelebrationHeart();
        }, i * 50);
    }
}

function createCelebrationHeart() {
    const heart = document.createElement('span');
    heart.className = 'celebration-heart';
    heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    
    // Random starting position
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '100vh';
    heart.style.fontSize = (Math.random() * 30 + 20) + 'px';
    heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
    
    celebrationHearts.appendChild(heart);
    
    // Remove after animation
    setTimeout(() => {
        heart.remove();
    }, 4000);
}

// Create sparkles on mouse movement
function createSparkle(x, y) {
    const sparkle = document.createElement('span');
    sparkle.className = 'sparkle';
    sparkle.textContent = '✨';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    document.body.appendChild(sparkle);
    
    setTimeout(() => sparkle.remove(), 600);
}

// Event Listeners
noBtn.addEventListener('mouseenter', escapeNoButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    escapeNoButton();
});
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    escapeNoButton();
});

yesBtn.addEventListener('click', handleYesClick);

// Optional: Sparkle trail on mouse move
document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.95) {
        createSparkle(e.clientX, e.clientY);
    }
});

// Initialize
createFloatingHearts();

// Console Easter Egg 💝
console.log('%c💕 Happy Valentine\'s Day! 💕', 'font-size: 24px; color: #ff4d94;');
console.log('%cMade with love ❤️', 'font-size: 14px; color: #ff9ec4;');
