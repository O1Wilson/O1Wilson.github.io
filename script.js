document.querySelectorAll('.slideshow').forEach(show => {
    const track = show.querySelector('.slide-track');
    const slides = Array.from(track.children);
    const prevBtn = show.querySelector('.arrow.prev');
    const nextBtn = show.querySelector('.arrow.next');
    const dotsWrap = show.querySelector('.dots');
    const countEl = show.querySelector('.count');
    let index = 0;

    show.classList.toggle('single', slides.length <= 1);
    if (countEl) countEl.textContent = slides.length > 1 ? `1 / ${slides.length}` : '';

    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Go to image ${i + 1}`);
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
    const dots = Array.from(dotsWrap.children);

    function goTo(i){
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, di) => d.classList.toggle('active', di === index));
      if (countEl && slides.length > 1) countEl.textContent = `${index + 1} / ${slides.length}`;
      slides.forEach((slide, si) => {
        const vid = slide.querySelector('video');
        if (vid && si !== index) vid.pause();
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(index - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(index + 1));

    show.setAttribute('tabindex', '0');
    show.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft'){ e.preventDefault(); goTo(index - 1); }
      if (e.key === 'ArrowRight'){ e.preventDefault(); goTo(index + 1); }
    });

    let touchStartX = null;
    track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive:true });
    track.addEventListener('touchend', (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) goTo(dx > 0 ? index - 1 : index + 1);
      touchStartX = null;
    });
  });