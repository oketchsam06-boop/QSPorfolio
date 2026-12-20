const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.remove("active");
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    menuToggle.innerHTML = '<i class="fas fa-bars" aria-hidden="true"></i>';
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");
        document.body.classList.toggle("menu-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
        menuToggle.innerHTML = isOpen
            ? '<i class="fas fa-times" aria-hidden="true"></i>'
            : '<i class="fas fa-bars" aria-hidden="true"></i>';
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
        if (!menuToggle.contains(event.target) && !navLinks.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) closeMenu();
    });
}

const yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
}

const backToTop = document.getElementById("backToTop");
if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.classList.toggle("visible", window.scrollY > 300);
    }, { passive: true });

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => revealObserver.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("visible"));
}

const contactForm = document.getElementById("contactForm");
if (contactForm) {
    const fields = {
        name: document.getElementById("name"),
        email: document.getElementById("email"),
        subject: document.getElementById("subject"),
        message: document.getElementById("message")
    };
    const status = document.getElementById("formStatus");

    function setError(fieldName, message) {
        const field = fields[fieldName];
        const error = document.getElementById(`${fieldName}Error`);
        field.classList.toggle("invalid", Boolean(message));
        field.setAttribute("aria-invalid", Boolean(message).toString());
        error.textContent = message;
    }

    function validateField(fieldName) {
        const value = fields[fieldName].value.trim();
        if (!value) {
            setError(fieldName, `Please enter ${fieldName === "name" ? "your name" : fieldName === "email" ? "your email address" : `a ${fieldName}`}.`);
            return false;
        }
        if (fieldName === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            setError(fieldName, "Please enter a valid email address.");
            return false;
        }
        setError(fieldName, "");
        return true;
    }

    Object.keys(fields).forEach((fieldName) => {
        fields[fieldName].addEventListener("blur", () => validateField(fieldName));
        fields[fieldName].addEventListener("input", () => {
            if (fields[fieldName].classList.contains("invalid")) validateField(fieldName);
        });
    });

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const isValid = Object.keys(fields).map(validateField).every(Boolean);
        if (!isValid) {
            status.textContent = "Please correct the highlighted fields.";
            const firstInvalid = contactForm.querySelector(".invalid");
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        const name = fields.name.value.trim();
        const email = fields.email.value.trim();
        const subject = fields.subject.value.trim();
        const message = fields.message.value.trim();
        const mailSubject = encodeURIComponent(subject);
        const mailBody = encodeURIComponent(
            `Hello Lawrence,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`
        );

        status.textContent = "Opening your email application...";
        window.location.href = `mailto:lawrenceguya@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    });
}
