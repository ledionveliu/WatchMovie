document.addEventListener("DOMContentLoaded", function () {
  var slides = document.querySelector(".slides");
  if (slides !== null) {
    var currentSlide = 0;
    var slideCount = slides.children.length;
    var previousButton = document.querySelector("[data-prev]");
    var nextButton = document.querySelector("[data-next]");
    function showSlide() {
      slides.style.transform = "translateX(-" + currentSlide * 100 + "%)";
    }
    if (previousButton !== null && nextButton !== null && slideCount > 0) {
      previousButton.addEventListener("click", function () {
        currentSlide = currentSlide - 1;
        if (currentSlide < 0) {
          currentSlide = slideCount - 1;
        }
        showSlide();
      });
      nextButton.addEventListener("click", function () {
        currentSlide = currentSlide + 1;
        if (currentSlide >= slideCount) {
          currentSlide = 0;
        }
        showSlide();
      });
    }
  }
});
