const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Sidebar functionality
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebarOverlay');
const toggler = document.querySelector('.navbar-toggler');
const closeBtn = document.getElementById('closeSidebar');

toggler.addEventListener('click', () => {
  sidebar.classList.toggle('open');
  overlay.classList.toggle('show');
});

closeBtn.addEventListener('click', () => {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
});

// Close sidebar when clicking overlay
overlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
});

// GSAP Animations for Hero Section
document.addEventListener('DOMContentLoaded', () => {
  // Set initial states
  gsap.set('.hero-title', { opacity: 0, y: 50 });
  gsap.set('.hero-text', { opacity: 0, y: 30 });
  gsap.set('.hero-actions .custom-btn', { opacity: 0, scale: 0.8 });

  // Animate title
  gsap.to('.hero-title', {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: 'power2.out'
  });

  // Animate text after title
  gsap.to('.hero-text', {
    opacity: 1,
    y: 0,
    duration: 1,
    delay: 0.5,
    ease: 'power2.out'
  });

  // Animate button after text
  gsap.to('.hero-actions .custom-btn', {
    opacity: 1,
    scale: 1,
    duration: 0.8,
    delay: 1,
    ease: 'back.out(1.7)'
  });

  // Feature cards scroll reveal animation (GSAP ScrollTrigger)
  gsap.registerPlugin(ScrollTrigger);

  gsap.utils.toArray('.feature-card').forEach((card, idx) => {
    gsap.fromTo(card,
      { opacity: 0, y: 30, scale: 0.98, filter: 'blur(4px)' },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          end: 'top 60%',
          toggleActions: 'play none none reverse',
          once: true
        },
        delay: idx * 0.12
      }
    );
  });

  // Connection image scroll reveal (different animation type)
  const connectionImage = document.querySelector('.connection-image');
  if (connectionImage) {
    gsap.set(connectionImage, {
      opacity: 0,
      x: -50,
      rotate: -4,
      scale: 0.96
    });

    const connectionObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        gsap.to(entry.target, {
          opacity: 1,
          x: 0,
          rotate: 0,
          scale: 1,
          duration: 1.1,
          ease: 'power3.out'
        });

        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      });
    }, {
      threshold: 0.3
    });

    connectionObserver.observe(connectionImage);
  }
});




