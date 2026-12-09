// ==========================================
// Select Form Fields and Progress Elements
// ==========================================
const formFields = [
    document.getElementById("full-name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

const progressBar = document.getElementById("form-progress-bar");
const progressText = document.getElementById("form-progress-text");
const readyMessage = document.getElementById("ready-message");
const membershipForm = document.getElementById("membership-form");

// ==========================================
// Update Progress Bar (+25% per filled field)
// ==========================================
function updateFormProgress() {
    let filledCount = 0;

    // Count how many of the 4 required fields contain non-empty values
    formFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            filledCount++;
        }
    });

    const percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressText.textContent = percentage + "%";

    // Display message when all 4 fields reach 100%
    if (percentage === 100) {
        readyMessage.textContent = "Ready to submit!";
    } else {
        readyMessage.textContent = "";
    }
}

// Listen for typing ('input') and dropdown selection ('change')
formFields.forEach(function (field) {
    field.addEventListener("input", updateFormProgress);
    field.addEventListener("change", updateFormProgress);
});

// ==========================================
// Handle Form Submission
// ==========================================
membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Thank you for joining KampusFit! Your membership registration has been received.");
    membershipForm.reset();
    updateFormProgress();
});