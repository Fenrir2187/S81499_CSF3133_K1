// ==========================================
// Automatic Slideshow
// ==========================================
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");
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

// ==========================================
// Volunteer Registration Progress Bar
// ==========================================
let progress = 0;
const progressBar = document.getElementById("bar");
const progressText = document.getElementById("progress-text");
const statusMessage = document.getElementById("status-message");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");

// Increase progress by 10% on each click until 100%
joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        progressBar.style.width = progress + "%";
        progressText.textContent = progress + "%";
    }

    if (progress === 100) {
        statusMessage.textContent = "Registration full!";
        joinBtn.disabled = true;
    }
});

// Reset progress bar, percentage text, message, and Join button state
resetBtn.addEventListener("click", function () {
    progress = 0;
    progressBar.style.width = "0%";
    progressText.textContent = "0%";
    statusMessage.textContent = "";
    joinBtn.disabled = false;
});

// ==========================================
// Independent Collapsible FAQ Sections
// ==========================================
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = this.nextElementSibling;
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});