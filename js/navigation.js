/* ============================================================
   NAVIGATION & SCROLLING
   ============================================================ */

let scrollProgress = 0;

/**
 * Smooth scroll to section
 */
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (!element) return;

  const header = document.querySelector('nav');
  const headerHeight = header ? header.offsetHeight : 64;
  const elementPosition = element.getBoundingClientRect().top + window.pageYOffset - headerHeight;

  window.scrollTo({
    top: elementPosition,
    behavior: 'smooth'
  });

  closeMobileMenu();
}

/**
 * Toggle mobile menu
 */
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const hamburger = document.getElementById('hamburger');

  if (!menu || !hamburger) return;

  menu.classList.toggle('open');
  hamburger.classList.toggle('open');
}

/**
 * Close mobile menu
 */
function closeMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const hamburger = document.getElementById('hamburger');

  if (!menu || !hamburger) return;

  menu.classList.remove('open');
  hamburger.classList.remove('open');
}

/**
 * Update nav on scroll
 */
function updateNavOnScroll() {
  const nav = document.getElementById('main-nav');
  const scrollBar = document.getElementById('scroll-bar');

  if (!nav) return;

  if (window.scrollY > 10) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }

  // Update scroll progress bar
  if (scrollBar) {
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress = (window.scrollY / windowHeight) * 100;
    scrollBar.style.width = scrollProgress + '%';
  }
}

/**
 * Close mobile menu on link click
 */
function setupMobileMenuHandlers() {
  const links = document.querySelectorAll('.mobile-menu a');
  links.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
}

/**
 * Scroll event listener
 */
window.addEventListener('scroll', updateNavOnScroll);

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  setupMobileMenuHandlers();
  updateNavOnScroll();
});
