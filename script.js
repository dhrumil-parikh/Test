const noBtn = document.getElementById('noBtn');
const mainContainer = document.getElementById('main-container');
const celebration = document.getElementById('celebration');

// Logic to move the 'No' button on hover (Desktop) and touch (Mobile)
function moveNoButton() {
    // Subtract button width/height to keep it within view
    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;
    
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
}

noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevents accidental clicking on mobile
    moveNoButton();
});

// Logic for clicking 'Yes'
function celebrate() {
    mainContainer.classList.add('hidden');
    celebration.classList.remove('hidden');
    
    // Start falling hearts
    setInterval(createHeart, 300);
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    
    // Random position and animation speed
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's';
    
    document.body.appendChild(heart);
    
    // Clean up hearts after they fall
    setTimeout(() => {
        heart.remove();
    }, 5000);
}