// 4. Automatic Slideshow
let slideIndex = 0;

function showSlides() {
  let slides = document.getElementsByClassName("slide");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000);
}

showSlides();

// 6. Progress Bar
const progressBar = document.getElementById("progress-bar");
const increaseBtn = document.getElementById("increase-btn");
let progress = 0;

increaseBtn.addEventListener("click", function () {
  if (progress < 100) {
    progress += 20;
    progressBar.style.width = progress + "%";
  } else {
    alert("2026 Travel Goal 100% Complete!");
  }
});

// 7. Collapsible Section
const collapsibleBtn = document.querySelector(".collapsible");
const content = document.querySelector(".collapsible-content");

collapsibleBtn.addEventListener("click", function () {
  if (content.style.display === "block") {
    content.style.display = "none";
  } else {
    content.style.display = "block";
  }
});