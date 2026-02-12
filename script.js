const currentLayer = document.querySelector('.hero-bg.current');
const nextLayer = document.querySelector('.hero-bg.next');
const scrollOverlay = document.querySelector('.hero-scroll-overlay');

const images = [
    'Media (2).jpg',
    'Media (3).jpg',
    'Media (4).jpg',
    'Media (5).jpg',
    'Media (6).jpg'
];

let currentIndex = 0;

function crossfade() {
    let nextIndex = (currentIndex + 1) % images.length;
    const nextImgUrl = `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${images[nextIndex]}')`;
    
    nextLayer.style.backgroundImage = nextImgUrl;
    nextLayer.style.opacity = '1';

    setTimeout(() => {
        currentLayer.style.backgroundImage = nextImgUrl;
        nextLayer.style.opacity = '0';
        currentIndex = nextIndex;
    }, 800);
}

currentLayer.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('${images[0]}')`;
setInterval(crossfade, 3500);

function scrollFade() {
    const scrollPos = window.scrollY;
    const heroHeight = document.querySelector('.hero').offsetHeight;
    
    let opacity = scrollPos / (heroHeight * 0.8); 
    
    if (opacity > 1) opacity = 1;
    if (scrollOverlay) {
        scrollOverlay.style.opacity = opacity;
    }
}

function reveal() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

/** 
 * NEW: INFOGRAPHIC ZOOM FUNCTIONS
 */
function openFullPic(src) {
    const overlay = document.getElementById('picOverlay');
    const fullImg = document.getElementById('fullPic');
    
    fullImg.src = src; // Set the source to the clicked image
    overlay.classList.add('active'); // Show the overlay
    document.body.classList.add('blurred'); // Apply the CSS blur effect
    document.body.style.overflow = 'hidden'; // Prevent scrolling while viewing
}

function closeFullPic() {
    const overlay = document.getElementById('picOverlay');
    overlay.classList.remove('active'); // Hide the overlay
    document.body.classList.remove('blurred'); // Remove the blur
    document.body.style.overflow = 'auto'; // Re-enable scrolling
}

window.addEventListener("scroll", () => {
    scrollFade();
    reveal();
});

document.addEventListener("DOMContentLoaded", () => {
    scrollFade();
    reveal();
});
