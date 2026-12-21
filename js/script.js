
document.addEventListener("DOMContentLoaded", function () {

    console.log("Usha's Cloud & DevOps Portfolio Loaded Successfully!");

    // Temporary visitor counter
    // Will be connected to AWS Lambda and DynamoDB later.

    const visitorElement = document.getElementById("visitor-count");

    if (visitorElement) {
        visitorElement.textContent = "Coming Soon";
    }

    // Active navigation highlighting

    const navigationLinks = document.querySelectorAll(".nav-links a");

    const sections = document.querySelectorAll("section[id]");

    window.addEventListener("scroll", function () {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }

        });

        navigationLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active");
            }

        });

    });

    // Automatic footer year

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});
// CERTIFICATE IMAGE ZOOM

const certificateModal = document.createElement("div");

certificateModal.className = "certificate-modal";

certificateModal.innerHTML = `
    <button class="certificate-modal-close" aria-label="Close">&times;</button>
    <img src="" alt="Certificate Preview">
`;

document.body.appendChild(certificateModal);

const modalImage = certificateModal.querySelector("img");
const closeButton = certificateModal.querySelector(".certificate-modal-close");

// Open certificate when clicked
document.querySelectorAll(".certificate-preview img").forEach(image => {
    image.addEventListener("click", () => {
        modalImage.src = image.src;
        modalImage.alt = image.alt;
        certificateModal.classList.add("active");
    });
});

// Close button
closeButton.addEventListener("click", () => {
    certificateModal.classList.remove("active");
});

// Close when clicking outside the image
certificateModal.addEventListener("click", (event) => {
    if (event.target === certificateModal) {
        certificateModal.classList.remove("active");
    }
});

// Close using Escape key
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        certificateModal.classList.remove("active");
    }
});