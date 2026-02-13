let confettiInterval;
const colors = ['#007bff', '#ffc107', '#28a745', '#dc3545', '#6610f2', '#fd7e14', '#e83e8c', '#ffffff'];

function populateReasons() {
    const list = document.getElementById('reasonsList');
    list.innerHTML = '<div style="font-weight:700; color:#ffccd5; margin-bottom:10px;">10 REASONS I LOVE YOU</div>';
    const reasonData = [
        "Your sleepy eyes.", 
        "Your infectious smile", 
        "Your beauty.", 
        "Your music taste.", 
        "Our inside jokes.", 
        "How you actually listen when I’m complaining about the same thing for the 5th time.", 
        "The way you put up with my terrible jokes.", 
        "How you’re actually a bit of a hater about the same things I am.", 
        "Because you're simply my favorite person.", 
        "Countless reasons but its you"
    ];

    reasonData.forEach((text, i) => {
        const box = document.createElement('div');
        box.className = 'reason-box';
        box.onclick = function() {
            this.querySelector('.reason-text').style.display = 'block';
            this.querySelector('.hint').style.display = 'none';
        };
        box.innerHTML = `
            <div style="color:#fff; font-weight:700;">Reason ${i+1}</div>
            <div class="hint" style="font-size:0.8rem; opacity:0.6;">click to reveal ❤️</div>
            <div class="reason-text">${text}</div>
        `;
        list.appendChild(box);
    });
}

function createBgHeart() {
    const container = document.getElementById('heartContainer');
    if (!container) return;

    const h = document.createElement('div');
    h.classList.add('bg-heart');
    h.innerHTML = '❤️';
    h.style.left = Math.random() * 100 + 'vw';
    
    const size = Math.floor(Math.random() * 35) + 10; 
    h.style.fontSize = size + 'px';
    
    const duration = Math.random() * 3 + 3;
    h.style.animationDuration = duration + 's';
    
    container.appendChild(h);
    setTimeout(() => h.remove(), duration * 1000);
}

function celebrate() {
    document.getElementById('success-screen').style.display = 'flex';
    confettiInterval = setInterval(() => {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        const width = Math.random() * 15 + 10;
        const height = Math.random() * 10 + 15;
        confetti.style.width = width + 'px';
        confetti.style.height = height + 'px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }, 30);
}

function resetPage() {
    clearInterval(confettiInterval);
    document.getElementById('success-screen').style.display = 'none';
    
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');
    
    noBtn.style.display = 'block';
    noBtn.style.transform = 'scale(1)';
    yesBtn.style.transform = 'scale(1)';
    
    populateReasons();
    document.querySelectorAll('.confetti').forEach(c => c.remove());
}

function shrinkNo() {
    const noBtn = document.getElementById('noBtn');
    const yesBtn = document.getElementById('yesBtn');

    let n = parseFloat(noBtn.style.transform.replace('scale(', '')) || 1;
    let y = parseFloat(yesBtn.style.transform.replace('scale(', '')) || 1;
    
    n -= 0.15; 
    y += 0.4;
    
    noBtn.style.transform = `scale(${n})`;
    yesBtn.style.transform = `scale(${y})`;
    
    if(n <= 0.2) noBtn.style.display = 'none';
}

// Initializing the page
document.addEventListener('DOMContentLoaded', () => {
    populateReasons();
    setInterval(createBgHeart, 80);
});
