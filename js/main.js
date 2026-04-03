/* ============================================================
   MAIN FUNCTIONALITY & UTILITIES
   ============================================================ */

/**
 * Show toast notification
 */
function showToast(message, icon = '✨') {
  const toastContainer = document.body;
  
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
  
  toastContainer.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('out');
    setTimeout(() => toast.remove(), 350);
  }, 3000);
}

/**
 * Select stream
 */
function selectStream(streamName) {
  const sectionId = streamName === 'pcm' ? 'pcm' : 
                    streamName === 'pcb' ? 'pcb' : 
                    streamName === 'commerce' ? 'commerce' : 'humanities';
  
  showToast(`Exploring ${streamName.toUpperCase()} stream...`, '📚');
  
  setTimeout(() => {
    scrollToSection(sectionId);
  }, 300);
}

/**
 * Animate stats on scroll
 */
function animateStats() {
  const stats = document.querySelectorAll('.hstat-n');
  
  stats.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target')) || 0;
    const text = stat.textContent;
    const unit = text.match(/[K%★/.]/)?.[0] || '';
    
    let current = 0;
    const increment = Math.ceil(target / 30);
    
    const counter = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(counter);
      }
      stat.textContent = current + unit;
    }, 50);
  });
}

/**
 * Setup intersection observer for animations
 */
function setupIntersectionObserver() {
  const options = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
        
        if (entry.target.classList.contains('hero-stats')) {
          animateStats();
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, options);

  document.querySelectorAll('.stream-card, .step-card, .detail-card').forEach(el => {
    observer.observe(el);
  });
}

/**
 * Initialize page
 */
function initPage() {
  setupIntersectionObserver();
  initDoodleCanvas();
  setupPageTransition();
}

/**
 * Initialize doodle canvas (optional decorative element)
 */
function initDoodleCanvas() {
  const canvas = document.getElementById('doodle-canvas');
  if (!canvas || !canvas.getContext) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  // Draw subtle doodles
  ctx.strokeStyle = 'rgba(135, 167, 179, 0.1)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(100, 100, 50, 0, Math.PI * 2);
  ctx.stroke();

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

/**
 * Setup page transition animation
 */
function setupPageTransition() {
  const transition = document.getElementById('page-transition');
  if (!transition) return;

  // Animate on page load
  setTimeout(() => {
    transition.classList.add('entering');
    setTimeout(() => {
      transition.classList.remove('entering');
    }, 500);
  }, 100);
}

/**
 * Handle page visibility
 */
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Page is hidden
  } else {
    // Page is visible
    updateNavOnScroll();
  }
});

/**
 * Initialize page on DOM ready
 */
document.addEventListener('DOMContentLoaded', initPage);

/**
 * Prefetch sections for smooth navigation
 */
function prefetchSections() {
  const sections = ['streams', 'steps', 'counselling', 'ai-section'];
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      // Preload images and resources
      const images = el.querySelectorAll('img');
      images.forEach(img => {
        const newImg = new Image();
        newImg.src = img.src;
      });
    }
  });
}

// Prefetch on page load
window.addEventListener('load', prefetchSections);

/**
 * Handle keyboard shortcuts
 */
document.addEventListener('keydown', (e) => {
  // Cmd/Ctrl + / to focus search
  if ((e.ctrlKey || e.metaKey) && e.key === '/') {
    e.preventDefault();
    const input = document.getElementById('chat-input');
    if (input) input.focus();
  }

  // Esc to close mobile menu
  if (e.key === 'Escape') {
    closeMobileMenu();
  }
});

/**
 * Utility: Debounce function
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Utility: Throttle function
 */
function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Check if element is in viewport
 */
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.left <= (window.innerWidth || document.documentElement.clientWidth) &&
    rect.bottom >= 0 &&
    rect.right >= 0
  );
}

/**
 * Get user preferences
 */
function getUserPreferences() {
  return {
    theme: localStorage.getItem('citadel-theme') || 'dark',
    user: JSON.parse(localStorage.getItem('citadel-current-user')) || null,
    visitCount: parseInt(localStorage.getItem('citadel-visits') || '0') + 1
  };
}

/**
 * Save user preferences
 */
function saveUserPreferences(prefs) {
  if (prefs.theme) localStorage.setItem('citadel-theme', prefs.theme);
  if (prefs.visitCount) localStorage.setItem('citadel-visits', prefs.visitCount);
}

// Track page visits
window.addEventListener('load', () => {
  const prefs = getUserPreferences();
  saveUserPreferences(prefs);
});
