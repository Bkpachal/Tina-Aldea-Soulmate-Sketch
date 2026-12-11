document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menuBtn = document.querySelector('.menu-btn');
  const navLinks = document.getElementById('nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // Sticky bar dismiss
  const stickyBar = document.querySelector('.sticky-bar');
  const closeBar = document.querySelector('.close-bar');
  if (stickyBar && closeBar) {
    closeBar.addEventListener('click', () => stickyBar.remove());
  }

  // Social proof / informational toast rotation
  const toast = document.getElementById('toast');
  if (toast) {
    try {
      const msgs = JSON.parse(toast.getAttribute('data-msgs') || '[]');
      const p = toast.querySelector('p');
      const tx = toast.querySelector('.tx');
      let idx = 0;
      if (tx) tx.addEventListener('click', () => toast.classList.remove('show'));
      if (msgs.length && p) {
        setTimeout(() => {
          p.innerHTML = msgs[0];
          toast.classList.add('show');
          setInterval(() => {
            idx = (idx + 1) % msgs.length;
            p.innerHTML = msgs[idx];
            toast.classList.add('show');
          }, 14000);
        }, 5000);
      }
    } catch (e) {}
  }
});
