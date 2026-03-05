// Global variables
let currentStage = 2; // Default to stage 2 for demo

// Tab switching
function switchTab(tab) {
    const loginForm = document.getElementById("loginForm");
    const createForm = document.getElementById("createForm");
    const tabs = document.querySelectorAll(".custom-tab");

    if (tab === "login") {
        loginForm.style.display = "block";
        createForm.style.display = "none";
        tabs[0].classList.add("active");
        tabs[1].classList.remove("active");
    } else {
        loginForm.style.display = "none";
        createForm.style.display = "block";
        tabs[0].classList.remove("active");
        tabs[1].classList.add("active");
    }
}

// Stage navigation
function showStage(stage) {
    // Hide all stage forms
    for (let i = 1; i <= 7; i++) {
        const form = document.getElementById("stage" + i + "Form");
        if (form) form.style.display = "none";
    }

    // Show selected stage
    const selectedForm = document.getElementById("stage" + stage + "Form");
    if (selectedForm) selectedForm.style.display = "block";

    // Update step active states
    const steps = document.querySelectorAll(".step-item");
    steps.forEach((step, index) => {
        if (index + 1 === stage) {
            step.classList.add("active");
        } else {
            step.classList.remove("active");
        }
    });

    // Update title
    const titles = [
        "Stage 1: Hospital Information",
        "Stage 2: Hospital Staff & Infrastructure",
        "Stage 3: Upload Hospital Documents",
        "Stage 4: Network Details",
        "Stage 5: Agreement Signing",
        "Stage 6: Billing & Partner Selection",
        "Stage 7: Application Applied",
    ];
    document.getElementById("stageTitle").textContent = titles[stage - 1];

    // Update progress bar
    const percentages = [0, 20, 40, 60, 70, 85, 100];
    document.querySelector(".progress-bar-custom").style.width =
        percentages[stage - 1] + "%";
    document.querySelector(".badge-custom span").textContent =
        percentages[stage - 1] + "%";

    currentStage = stage;

    // Initialize stage-specific functionality
    if (stage === 2) {
        if (typeof updateDoctorFields === 'function') {
            setTimeout(updateDoctorFields, 100);
        }
    }
    if (stage === 4) {
        if (typeof initStage4 === 'function') {
            setTimeout(initStage4, 100);
        }
    }
    if (stage === 5) {
        if (typeof initStage5 === 'function') {
            setTimeout(initStage5, 100);
        }
    }
    if (stage === 6) {
        if (typeof initStage6 === 'function') {
            setTimeout(initStage6, 100);
        }
    }
}

// Helper function to escape HTML
function escapeHtml(text) {
    if (!text) return '';
    return String(text).replace(/[&<>"']/g, function(m) {
        return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[m];
    });
}

// Initialize on DOM load
document.addEventListener("DOMContentLoaded", function() {
    // Load all stage content
    loadStageContent();
    
    // Initialize validation
    const requiredInputs = document.querySelectorAll("input[required]");
    requiredInputs.forEach((input) => {
        input.addEventListener("blur", function() {
            if (!this.value) {
                this.classList.add("is-invalid");
            } else {
                this.classList.remove("is-invalid");
            }
        });
    });
});

// Function to load stage content (you'll implement this based on your needs)
function loadStageContent() {
    // You can load stage content from separate HTML files or use the embedded content
    // For now, we'll assume the content is already in the HTML
}