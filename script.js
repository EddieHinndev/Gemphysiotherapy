
document.addEventListener("DOMContentLoaded", function () {

    // GEM PHYSIOTHERAPY CLINIC WHATSAPP NUMBER
    const CLINIC_WHATSAPP = "254185009491";

    // =====================================
    // BOOKING FORM
    // =====================================

    const bookingForm = document.getElementById("bookingForm");

    if (bookingForm) {

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("fullName")?.value.trim();
            const phone = document.getElementById("phone")?.value.trim();
            const service = document.getElementById("service")?.value;
            const date = document.getElementById("date")?.value;
            const time = document.getElementById("time")?.value;
            const message = document.getElementById("message")?.value.trim();

            if (!name || !phone || !service || !date || !time) {
                alert("Please complete all required booking fields.");
                return;
            }

            const bookingMessage = `
NEW APPOINTMENT REQUEST
GEM PHYSIOTHERAPY AND WELLNESS CLINIC

Patient Name: ${name}
Patient Phone: ${phone}
Service Required: ${service}
Preferred Date: ${date}
Preferred Time: ${time}

Additional Information:
${message || "Not provided"}

Please contact me to confirm my appointment.
            `.trim();

            const whatsappLink =
                "https://wa.me/" +
                CLINIC_WHATSAPP +
                "?text=" +
                encodeURIComponent(bookingMessage);

            window.open(whatsappLink, "_blank");

        });

    }


    // =====================================
    // CONTACT FORM
    // =====================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("contactName")?.value.trim();
            const phone = document.getElementById("contactPhone")?.value.trim();
            const message = document.getElementById("contactMessage")?.value.trim();

            if (!name || !phone || !message) {
                alert("Please complete all contact form fields.");
                return;
            }

            const contactMessage = `
NEW WEBSITE ENQUIRY
GEM PHYSIOTHERAPY AND WELLNESS CLINIC

Name: ${name}
Phone: ${phone}

Message:
${message}
            `.trim();

            const whatsappLink =
                "https://wa.me/" +
                CLINIC_WHATSAPP +
                "?text=" +
                encodeURIComponent(contactMessage);

            window.open(whatsappLink, "_blank");

        });

    }


    // =====================================
    // SERVICE PRE-SELECTION
    // =====================================

    const serviceSelect = document.getElementById("service");

    if (serviceSelect) {

        const parameters = new URLSearchParams(window.location.search);
        const requestedService = parameters.get("service");

        if (requestedService) {

            const matchingOption = Array.from(serviceSelect.options).find(
                option =>
                    option.value.toLowerCase() === requestedService.toLowerCase() ||
                    option.textContent.toLowerCase() === requestedService.toLowerCase()
            );

            if (matchingOption) {
                serviceSelect.value = matchingOption.value;
            }

        }

    }


    // =====================================
    // PREVENT PAST BOOKING DATES
    // =====================================

    const bookingDate = document.getElementById("date");

    if (bookingDate) {

        const today = new Date();
        const localDate = new Date(
            today.getTime() - today.getTimezoneOffset() * 60000
        ).toISOString().split("T")[0];

        bookingDate.min = localDate;

    }

    // MOBILE NAVIGATION MENU

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // Close menu after clicking a navigation link
        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
            });

        });

    }

});
