document.addEventListener("DOMContentLoaded", () => {
  /* ================= 焦点轮播逻辑 ================= */
  const track = document.getElementById('carouselTrack');
  if (track) {
    const slides = Array.from(track.children);
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const dotsContainer = document.getElementById('carouselIndicators');
    
    slides.forEach((_, idx) => {
      const dot = document.createElement('span');
      dot.classList.add('dot');
      if (idx === 0) dot.classList.add('active');
      dot.dataset.index = idx;
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.children);
    let currentIndex = 0;
    let autoPlayInterval;

    function updateCarousel(index) {
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach(d => d.classList.remove('active'));
      dots[index].classList.add('active');
      currentIndex = index;
    }

    function nextSlide() {
      let index = currentIndex + 1;
      if (index >= slides.length) index = 0;
      updateCarousel(index);
    }

    function prevSlide() {
      let index = currentIndex - 1;
      if (index < 0) index = slides.length - 1;
      updateCarousel(index);
    }

    nextBtn.addEventListener('click', () => { nextSlide(); resetTimer(); });
    prevBtn.addEventListener('click', () => { prevSlide(); resetTimer(); });

    dots.forEach(dot => {
      dot.addEventListener('click', (e) => {
        const index = parseInt(e.target.dataset.index);
        updateCarousel(index);
        resetTimer();
      });
    });

    function startTimer() { autoPlayInterval = setInterval(nextSlide, 3500); }
    function resetTimer() { clearInterval(autoPlayInterval); startTimer(); }
    startTimer();
  }

  /* ================= Tab 选项卡逻辑 ================= */
  const tabBtns = document.querySelectorAll('.tab-btn');
  if (tabBtns.length > 0) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        const targetId = btn.dataset.target;
        document.getElementById(targetId).classList.add('active');
      });
    });
  }
});