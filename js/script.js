// ==========================================
// 1. ELEMENTS-A SELECT PANNIKALAM
// ==========================================
const profileScreen = document.getElementById('profile-screen');
const mainContent = document.getElementById('main-content');
const profileCards = document.querySelectorAll('.profile-card');

const tudumSound = document.getElementById('tudum-sound');
const bgMusic = document.getElementById('bg-music');
const musicToggleBtn = document.getElementById('music-toggle');

const navbar = document.getElementById('navbar');

const playBtn = document.getElementById('play-btn');
const infoBtn = document.getElementById('info-btn');

const videoModal = document.getElementById('video-modal');
const birthdayVideo = document.getElementById('birthday-video');
const closeVideoBtn = document.getElementById('close-video');

const infoModal = document.getElementById('info-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalMessage = document.getElementById('modal-message');
const closeInfoBtn = document.getElementById('close-info');

const posterCards = document.querySelectorAll('.poster-card');

let isMusicMuted = false;

// ==========================================
// 2. CONFETTI CELEBRATION FUNCTION
// ==========================================
function launchConfetti() {
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 120,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#E50914', '#ffffff', '#ffd700', '#46d369']
        });
    }
}

// ==========================================
// 3. PROFILE CLICK -> ENTER MAIN WEBSITE
// ==========================================
profileCards.forEach((card) => {
    card.addEventListener('click', () => {
        // Profile screen-a hide pannitu Main Page-a kaattu
        profileScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');

        // Page top-ku scroll pannu
        window.scrollTo(0, 0);

        // Netflix "Ta-dum" sound play pannu (file illana error varama irukka .catch)
        if (tudumSound) {
            tudumSound.play().catch(() => { });
        }

        // 1.2 seconds kazhichu background music start pannu
        if (bgMusic) {
            bgMusic.volume = 0.4; // Pleasant volume
            setTimeout(() => {
                if (!isMusicMuted) {
                    bgMusic.play().catch(() => { });
                }
            }, 1200);
        }

        // Welcome Confetti!
        launchConfetti();
    });
});

// ==========================================
// 4. NAVBAR SCROLL EFFECT
// ==========================================
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ==========================================
// 5. MUSIC MUTE / UNMUTE BUTTON
// ==========================================
musicToggleBtn.addEventListener('click', () => {
    const icon = musicToggleBtn.querySelector('i');

    if (bgMusic.paused) {
        bgMusic.play().catch(() => { });
        isMusicMuted = false;
        icon.classList.remove('fa-volume-xmark');
        icon.classList.add('fa-volume-high');
    } else {
        bgMusic.pause();
        isMusicMuted = true;
        icon.classList.remove('fa-volume-high');
        icon.classList.add('fa-volume-xmark');
    }
});

// ==========================================
// 6. "PLAY" BUTTON -> VIDEO MODAL + CONFETTI
// ==========================================
playBtn.addEventListener('click', () => {
    // Video play aagum pothu background music-a pause pannu
    if (bgMusic && !bgMusic.paused) {
        bgMusic.pause();
    }

    videoModal.classList.remove('hidden');
    birthdayVideo.play().catch(() => { });
    launchConfetti();
});

// Video modal close panna
function closeVideoModal() {
    videoModal.classList.add('hidden');
    birthdayVideo.pause();
    birthdayVideo.currentTime = 0;

    // User mute pannalana, thirumba background music play pannu
    if (bgMusic && !isMusicMuted) {
        bgMusic.play().catch(() => { });
    }
}

closeVideoBtn.addEventListener('click', closeVideoModal);

// ==========================================
// 7. "MORE INFO" BUTTON -> BIRTHDAY LETTER
// ==========================================
infoBtn.addEventListener('click', () => {
    modalImg.src = 'assets/images/Curious Baby on a Blue Blanket.png';
    modalTitle.textContent = 'A Special Note For You ❤️';
    // Inga unga personal birthday wish / letter-a change pannikalam
    modalMessage.textContent =
        'Happy Birthday! Thank you for bringing so much joy, laughter, and positivity into everyone’s life. May this new chapter bring you endless happiness, success, and everything your heart desires. Keep shining always!';

    infoModal.classList.remove('hidden');
});

// ==========================================
// 8. PHOTO / WISH CARDS CLICK -> POPUP OPEN
// ==========================================
posterCards.forEach((card) => {
    card.addEventListener('click', () => {
        const title = card.getAttribute('data-title');
        const message = card.getAttribute('data-message');
        const img = card.getAttribute('data-img');

        modalImg.src = img;
        modalTitle.textContent = title;
        modalMessage.textContent = message;

        infoModal.classList.remove('hidden');
    });
});

// Info modal close panna
function closeInfoModal() {
    infoModal.classList.add('hidden');
}

closeInfoBtn.addEventListener('click', closeInfoModal);

// ==========================================
// 9. MODAL OUTSIDE CLICK OR ESCAPE KEY CLOSE
// ==========================================
window.addEventListener('click', (e) => {
    if (e.target === videoModal) {
        closeVideoModal();
    }
    if (e.target === infoModal) {
        closeInfoModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        if (!videoModal.classList.contains('hidden')) closeVideoModal();
        if (!infoModal.classList.contains('hidden')) closeInfoModal();
    }
});
// ==========================================
// 10. BLOOPER VIDEO + IG STORY MOVEABLE QUOTES
// ==========================================
const blooperVideo = document.getElementById('blooper-video');
const storySticker = document.getElementById('story-sticker');
const stickerTag = document.getElementById('sticker-tag');
const stickerQuote = document.getElementById('sticker-quote');
const storyBars = document.querySelectorAll('.story-bar');
const prevQuoteBtn = document.getElementById('prev-quote');
const nextQuoteBtn = document.getElementById('next-quote');

// Quotes-a ungalukku pidicha mari inga mathikalam!
const blooperQuotes = [
    {
        tag: 'TAKE 1 • UNSCRIPTED 😂',
        text: '"No retakes, no filters — just pure, unfiltered madness & non-stop laughs!"'
    },
    {
        tag: 'TAKE 2 • CHAOS MODE 🤣',
        text: '"Warning: Watching these bloopers may cause uncontrollable smiling & laughing!"'
    },
    {
        tag: 'TAKE 3 • BESTIE VIBE 💜',
        text: '"The best memories aren’t the perfect ones — they’re the crazy behind-the-scenes moments with you!"'
    },
    {
        tag: 'TAKE 4 • FOREVER SPECIAL 🥳',
        text: '"Years from now, we’ll still laugh at these exact stupid moments. Happy Birthday partner-in-madness!"'
    }
];

let currentQuoteIndex = 0;
let currentX = 0;
let currentY = 0;
let isDragging = false;
let startX = 0;
let startY = 0;

function showQuote(index) {
    currentQuoteIndex = (index + blooperQuotes.length) % blooperQuotes.length;
    stickerTag.textContent = blooperQuotes[currentQuoteIndex].tag;
    stickerQuote.textContent = blooperQuotes[currentQuoteIndex].text;

    // Story bars update
    storyBars.forEach((bar, i) => {
        bar.classList.remove('active', 'done');
        if (i < currentQuoteIndex) bar.classList.add('done');
        if (i === currentQuoteIndex) bar.classList.add('active');
    });

    // Reset sticker position cleanly on quote change
    currentX = 0;
    currentY = 0;
    storySticker.style.transform = 'translate(0px, 0px)';
}

// Next / Prev buttons
if (prevQuoteBtn && nextQuoteBtn) {
    prevQuoteBtn.addEventListener('click', () => showQuote(currentQuoteIndex - 1));
    nextQuoteBtn.addEventListener('click', () => showQuote(currentQuoteIndex + 1));
}

// Auto-slide every 4.5 seconds (Drag pannathappo mattum)
setInterval(() => {
    if (!isDragging && storySticker) {
        showQuote(currentQuoteIndex + 1);
    }
}, 4500);

// IG Story Sticker Dragging (Mouse & Touch Phone Support!)
if (storySticker) {
    storySticker.addEventListener('pointerdown', (e) => {
        isDragging = true;
        startX = e.clientX - currentX;
        startY = e.clientY - currentY;
        storySticker.setPointerCapture(e.pointerId);
    });

    storySticker.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        currentX = e.clientX - startX;
        currentY = e.clientY - startY;
        storySticker.style.transform = `translate(${currentX}px, ${currentY}px)`;
    });

    storySticker.addEventListener('pointerup', () => {
        isDragging = false;
    });

    storySticker.addEventListener('pointercancel', () => {
        isDragging = false;
    });
}

// Blooper video play aagum pothu background music auto-pause aaga
if (blooperVideo) {
    blooperVideo.addEventListener('play', () => {
        if (bgMusic && !bgMusic.paused) bgMusic.pause();
    });

    blooperVideo.addEventListener('pause', () => {
        if (bgMusic && !isMusicMuted && videoModal.classList.contains('hidden')) {
            bgMusic.play().catch(() => { });
        }
    });
}