/* ===================================================
   Student Information Website - JavaScript File
   Handles contact form validation and submission
   =================================================== */

// Wait until the HTML document is fully loaded
document.addEventListener("DOMContentLoaded", function () {
    // Get references to the contact form and message display box
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    // Run form logic only if we are on the Contact page
    if (contactForm && formMessage) {
        contactForm.addEventListener("submit", function (event) {
            // Stop the page from refreshing when the form is submitted
            event.preventDefault();

            // Read and trim whitespace from input fields
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const message = document.getElementById("message").value.trim();

            // 1. Check that no required field is empty
            if (name === "" || email === "" || phone === "" || message === "") {
                showMessage("Please fill in all required fields.", "error");
                return;
            }

            // 2. Basic email format check
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                showMessage("Please enter a valid email address.", "error");
                return;
            }

            // 3. Basic 10-digit phone number check
            const phoneDigits = phone.replace(/[\s-]/g, "");
            if (!/^\d{10}$/.test(phoneDigits)) {
                showMessage("Please enter a valid 10-digit phone number.", "error");
                return;
            }

            // If all checks pass, display a success message and reset the form
            showMessage(
                "Thank you, " + name + "! Your message has been submitted successfully.",
                "success"
            );
            contactForm.reset();
        });
    }

    // Helper function to display error or success message on the page
    function showMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = "form-message " + type;
    }
});
