// Scroll reveal
const hiddenElements = document.querySelectorAll(".hidden");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
});
hiddenElements.forEach(el => observer.observe(el));

// Dynamic theme color change
const buttons = document.querySelectorAll(".color-buttons button");
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.documentElement.style.setProperty('--theme-color', btn.dataset.color);
  });
});
