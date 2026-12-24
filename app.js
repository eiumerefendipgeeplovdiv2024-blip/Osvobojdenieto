```javascript
(() => {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const counterEl = document.getElementById("slideCounter");

  const romanNumerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
  let currentIndex = 0;

  function goToSlide(index) {
    if (index < 0 || index >= slides.length || index === currentIndex) return;

    const targetSlide = slides[index];
    const transitionType = targetSlide.dataset.transition || "parchment";

    slides.forEach((s) => s.classList.remove("active"));
    targetSlide.classList.add("active");

    currentIndex = index;
    ArchiveTransitions.triggerEffect(transitionType);
    updateControls();
  }

  function updateControls() {
    const currentRoman = romanNumerals[currentIndex] || (currentIndex + 1);
    const totalRoman = romanNumerals[slides.length - 1] || slides.length;
    counterEl.textContent = `${currentRoman} / ${totalRoman}`;
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === slides.length - 1;
  }

  prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "PageDown") {
      goToSlide(currentIndex + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      goToSlide(currentIndex - 1);
    }
  });

  updateControls();
})();
```[cite: 4]
