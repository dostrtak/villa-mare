// 1. Uklanjanje hash fragmenta iz URL-a pri učitavanju stranice

if (window.location.hash) {
    history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
    );
}

// 2. Kontakt forma i validacija rezervacije

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

if (contactForm && formFeedback) {

    const checkinInput = document.querySelector("#checkin");
    const checkoutInput = document.querySelector("#checkout");
    const adultsInput = document.querySelector("#adults");
    const childrenInput = document.querySelector("#children");

    // Dohvaćanje današnjeg datuma u lokalnom vremenu

    function getTodayDate() {
        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    // Postavljanje minimalnog datuma dolaska

    if (checkinInput && checkoutInput) {

        checkinInput.min = getTodayDate();

        // Datum odlaska ne može biti prije datuma dolaska

        checkinInput.addEventListener("change", function () {

            checkoutInput.min = checkinInput.value || getTodayDate();

            if (
                checkoutInput.value &&
                checkoutInput.value <= checkinInput.value
            ) {
                checkoutInput.value = "";
            }

        });

    }

    // Slanje forme

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();

        const checkin = checkinInput.value;
        const checkout = checkoutInput.value;

        const adults = Number(adultsInput.value);
        const children = Number(childrenInput.value);

        formFeedback.className = "form-feedback";
        formFeedback.textContent = "";

        // Provjera osnovnih podataka

        if (!name || !email || !message) {
            formFeedback.textContent = "Molimo ispunite sva obavezna polja.";
            formFeedback.classList.add("error");
            return;
        }

        // Provjera datuma dolaska

        if (!checkin || !checkout) {
            formFeedback.textContent = "Molimo odaberite datume dolaska i odlaska.";
            formFeedback.classList.add("error");
            return;
        }

        if (checkin < getTodayDate()) {
            formFeedback.textContent = "Datum dolaska ne može biti u prošlosti.";
            formFeedback.classList.add("error");
            return;
        }

        // Provjera datuma odlaska

        if (checkout <= checkin) {
            formFeedback.textContent =
                "Datum odlaska mora biti nakon datuma dolaska.";

            formFeedback.classList.add("error");
            return;
        }

        // Provjera broja odraslih osoba

        if (
            !Number.isInteger(adults) ||
            adults < 1 ||
            adults > 20
        ) {
            formFeedback.textContent =
                "Broj odraslih osoba mora biti između 1 i 20.";

            formFeedback.classList.add("error");
            return;
        }

        // Provjera broja djece

        if (
            !Number.isInteger(children) ||
            children < 0 ||
            children > 20
        ) {
            formFeedback.textContent =
                "Broj djece mora biti između 0 i 20.";

            formFeedback.classList.add("error");
            return;
        }

        // Uspješna validacija

        formFeedback.textContent =
            `Hvala, ${name}! Vaš upit uspješno je poslan!`;

        formFeedback.classList.add("success");

        contactForm.reset();

        // Ponovno postavljanje minimalnih datuma

        if (checkinInput && checkoutInput) {
            checkinInput.min = getTodayDate();
            checkoutInput.min = getTodayDate();
        }

    });

}


// 3. Hamburger navigacija

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("is-open");

        if (isOpen) {

            requestAnimationFrame(function () {
                navLinks.style.maxHeight =
                    navLinks.scrollHeight + 70 + "px";
            });

        } else {

            navLinks.style.maxHeight = "0";

        }

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Zatvori navigaciju" : "Otvori navigaciju"
        );

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("is-open");

            navLinks.style.maxHeight = "0";

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Otvori navigaciju"
            );

        });

    });

}


// 4. Smooth scrolling i uklanjanje hash fragmenta

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const targetId = link.getAttribute("href");

        if (targetId === "#") {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            return;

        }

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// 5. Lightbox galerija

const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxClose = document.querySelector("#lightbox-close");

const lightboxPrev = document.querySelector("#lightbox-prev");
const lightboxNext = document.querySelector("#lightbox-next");
const lightboxCounter = document.querySelector("#lightbox-counter");

let currentImageIndex = 0;


// Prikaz odabrane fotografije

function showImage(index) {

    currentImageIndex = index;

    lightboxImage.src = galleryImages[currentImageIndex].src;

    lightboxImage.alt = galleryImages[currentImageIndex].alt;

    lightboxCounter.textContent =
        `${currentImageIndex + 1} / ${galleryImages.length}`;

}


// Provjera elemenata galerije

if (
    lightbox &&
    lightboxImage &&
    lightboxClose &&
    lightboxPrev &&
    lightboxNext &&
    lightboxCounter &&
    galleryImages.length > 0
) {

    // Otvaranje galerije klikom na fotografiju

    galleryImages.forEach(function (image, index) {

        image.addEventListener("click", function () {

            showImage(index);

            lightbox.classList.add("active");

            lightbox.setAttribute("aria-hidden", "false");

            document.body.style.overflow = "hidden";

        });

    });


    // Sljedeća fotografija

    function showNextImage() {

        currentImageIndex++;

        if (currentImageIndex >= galleryImages.length) {
            currentImageIndex = 0;
        }

        showImage(currentImageIndex);

    }


    // Prethodna fotografija

    function showPreviousImage() {

        currentImageIndex--;

        if (currentImageIndex < 0) {
            currentImageIndex = galleryImages.length - 1;
        }

        showImage(currentImageIndex);

    }


    // Zatvaranje galerije

    function closeLightbox() {

        lightboxClose.blur();

        lightbox.classList.remove("active");

        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }


    // Klik na strelice

    lightboxNext.addEventListener("click", showNextImage);

    lightboxPrev.addEventListener("click", showPreviousImage);


    // Klik na X

    lightboxClose.addEventListener("click", closeLightbox);


    // Klik izvan fotografije

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });


    // Navigacija tipkovnicom

    document.addEventListener("keydown", function (event) {

        if (!lightbox.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowRight") {
            showNextImage();
        }

        if (event.key === "ArrowLeft") {
            showPreviousImage();
        }

    });

}


// 6. Scroll reveal animacije

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    document.documentElement.classList.add("reveal-enabled");

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach((element) => {
        element.classList.add("is-visible");
    });

}

// 7. Gumb povratak na vrh

const backToTopButton = document.querySelector("#back-to-top");

if (backToTopButton) {

    // Prikaz gumba nakon scrollanja

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {
            backToTopButton.classList.add("visible");
        } else {
            backToTopButton.classList.remove("visible");
        }

    });

    // Povratak na vrh stranice smooth scroll

    backToTopButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

