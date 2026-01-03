/* ===========================
   HERO IMAGE PRELOADING
=========================== */

const slides = document.querySelectorAll('.slide');
const hero = document.querySelector('.hero');

let slideIndex = 0;
let preloadedImages = [];
let imagesLoaded = false;

// Collect image URLs
const imageUrls = Array.from(slides)
  .map(slide => slide.getAttribute('data-bg'))
  .filter(Boolean);

// Preload images
function preloadImages(urls) {
  let loadedCount = 0;

  urls.forEach((url, i) => {
    const img = new Image();
    img.src = url;

    img.onload = () => {
      loadedCount++;
      preloadedImages[i] = img;

      if (loadedCount === urls.length) {
        imagesLoaded = true;
        setHeroBackground(0); // show first image immediately
      }
    };
  });
}

function setHeroBackground(index) {
  hero.style.backgroundImage = `url(${imageUrls[index]})`;
  hero.style.backgroundSize = 'cover';
  hero.style.backgroundPosition = 'center';
}

/* Start preloading AFTER initial paint */
window.addEventListener('load', () => {
  preloadImages(imageUrls);
});


/* ===========================
   HERO CAROUSEL
=========================== */

function nextSlide() {
  if (!imagesLoaded) return;

  slides[slideIndex].classList.remove('active');
  slideIndex = (slideIndex + 1) % slides.length;
  slides[slideIndex].classList.add('active');

  setHeroBackground(slideIndex);
}

setInterval(nextSlide, 4000);


/* ===========================
   FADE-IN ON SCROLL
=========================== */

const fadeSections = document.querySelectorAll('.fade-section');

const fadeObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.35 }
);

fadeSections.forEach(section => fadeObserver.observe(section));


/* ===========================
   ONE-SCROLL = ONE-SECTION
   (DESKTOP ONLY)
=========================== */

const sections = document.querySelectorAll('.section');
let currentSection = 0;
let isScrolling = false;

function scrollToSection(index) {
  if (index < 0 || index >= sections.length) return;

  isScrolling = true;
  sections[index].scrollIntoView({ behavior: 'smooth' });

  setTimeout(() => {
    isScrolling = false;
  }, 900);
}

window.addEventListener(
  'wheel',
  (e) => {
    if (window.innerWidth < 768) return;

    if (isScrolling) {
      e.preventDefault();
      return;
    }

    if (Math.abs(e.deltaY) < 30) {
      e.preventDefault();
      return;
    }

    currentSection += e.deltaY > 0 ? 1 : -1;
    scrollToSection(currentSection);

    e.preventDefault();
  },
  { passive: false }
);


/* ===========================
   KEEP SECTION INDEX IN SYNC
=========================== */

window.addEventListener('scroll', () => {
  sections.forEach((section, index) => {
    const rect = section.getBoundingClientRect();
    if (rect.top >= 0 && rect.top < window.innerHeight / 2) {
      currentSection = index;
    }
  });
});
