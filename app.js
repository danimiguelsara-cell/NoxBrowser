(() => {
  const year = document.getElementById('year');
  const downloadButton = document.getElementById('download-button');
  const downloadNote = document.getElementById('download-note');
  const browserWindow = document.getElementById('browser-window');

  if (year) year.textContent = new Date().getFullYear();

  // Reveals elements as they enter the screen. Falls back gracefully on older browsers.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  if (downloadButton && downloadNote) {
    downloadButton.addEventListener('click', () => {
      downloadNote.textContent = 'Abrindo o download do Nox Browser…';
    });
  }

  // Subtle pointer tilt on desktop; disabled for touch and reduced-motion users.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (browserWindow && finePointer && !reduceMotion) {
    browserWindow.addEventListener('pointermove', (event) => {
      const bounds = browserWindow.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      browserWindow.style.animationPlayState = 'paused';
      browserWindow.style.transform = `rotateY(${-8 + x * 7}deg) rotateX(${3 - y * 5}deg) translateY(-3px)`;
    });
    browserWindow.addEventListener('pointerleave', () => {
      browserWindow.style.animationPlayState = '';
      browserWindow.style.transform = '';
    });
  }
})();
