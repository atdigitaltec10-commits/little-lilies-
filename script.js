
// ==========================
// MOBILE NAVIGATION
// ==========================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

// Close menu after selecting a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});


// ==========================
// AUTOMATIC COPYRIGHT YEAR
// ==========================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==========================
// ENQUIRY FORM
// ==========================

const enquiryForm = document.getElementById("enquiryForm");
const formMessage = document.getElementById("formMessage");

// Replace this with the actual Little Lilies email address.
const BUSINESS_EMAIL = "REPLACE_WITH_BUSINESS_EMAIL";

enquiryForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const parentName =
        document.getElementById("parentName").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const childAge =
        document.getElementById("childAge").value;

    const message =
        document.getElementById("message").value.trim();

    // Basic validation

    if (!parentName || !email || !phone || !childAge || !message) {

        showMessage("Please complete all the required fields.", "error");
        return;

    }

    // Validate email

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        showMessage("Please enter a valid email address.", "error");
        return;

    }

    // Prepare enquiry email

    const subject = encodeURIComponent(
        "New Little Lilies Enquiry"
    );

    const body = encodeURIComponent(
        `New Enquiry - Little Lilies

Parent / Guardian: ${parentName}
Email: ${email}
Contact Number: ${phone}
Child's Age: ${childAge}

Message:
${message}`
    );

    // Check that the business email has been configured

    if (BUSINESS_EMAIL === "REPLACE_WITH_BUSINESS_EMAIL") {

        showMessage(
            "The enquiry form is not yet connected. Please configure the business email.",
            "error"
        );

        return;

    }

    // Open the visitor's default email application

    const mailtoLink =
        `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;

    showMessage(
        "Opening your email application to send the enquiry...",
        "success"
    );

    window.location.href = mailtoLink;

});


// ==========================
// FORM MESSAGES
// ==========================

function showMessage(message, type) {

    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;

}
