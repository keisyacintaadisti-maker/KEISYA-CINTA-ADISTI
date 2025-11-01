const slides = document.getElementById("slides");
const totalSlides = 5;
let currentSlide = 0;

function updateSlide() {
  slides.style.transform = `translateX(-${currentSlide * 100}vw)`;
}

document.getElementById("next").addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateSlide();
});

document.getElementById("prev").addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateSlide();
});

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    currentSlide = parseInt(link.dataset.slide);
    updateSlide();
  });
});
