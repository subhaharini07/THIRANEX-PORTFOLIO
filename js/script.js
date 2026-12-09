// Home page JavaScript

document.addEventListener("DOMContentLoaded", () => {
    console.log("Welcome to Subhaharini's Portfolio!");
});
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const status = document.getElementById("form-status");

        status.textContent =
            "Your form is ready! Message delivery will be enabled after connecting a form service.";

        contactForm.reset();

    });

}
