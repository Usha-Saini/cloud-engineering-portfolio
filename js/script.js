
document.addEventListener("DOMContentLoaded", function () {

    console.log("Usha's Cloud & DevOps Portfolio Loaded Successfully!");

    // AWS SERVERLESS VISITOR COUNTER
    const visitorElement = document.getElementById("visitor-count");

    const API_URL = "https://wy6mz1e090.execute-api.ap-south-1.amazonaws.com/visitors";

    if (visitorElement) {

        visitorElement.textContent = "Loading...";

        fetch(API_URL)
            .then(response => {
                if (!response.ok) {
                    throw new Error("API request failed");
                }
                return response.json();
            })
            .then(data => {
                if (typeof data.visits === "number") {
                    visitorElement.textContent = data.visits.toLocaleString();
                } else {
                    visitorElement.textContent = "Unavailable";
                }
            })
            .catch(error => {
                console.error("Visitor counter error:", error);
                visitorElement.textContent = "Unavailable";
            });
    }

    // ACTIVE NAVIGATION HIGHLIGHTING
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

    // AUTOMATIC FOOTER YEAR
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

// OPEN CERTIFICATE
document.querySelectorAll(".certificate-preview img").forEach(image => {

    image.addEventListener("click", () => {

        modalImage.src = image.src;
        modalImage.alt = image.alt;

        certificateModal.classList.add("active");

    });

});

// CLOSE BUTTON
closeButton.addEventListener("click", () => {

    certificateModal.classList.remove("active");

});

// CLOSE WHEN CLICKING OUTSIDE IMAGE
certificateModal.addEventListener("click", (event) => {

    if (event.target === certificateModal) {
        certificateModal.classList.remove("active");
    }

});

// CLOSE USING ESCAPE KEY
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        certificateModal.classList.remove("active");
    }

});
