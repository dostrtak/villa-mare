// Uklanjanje hash fragmenta iz URL-a pri učitavanju stranice

if (window.location.hash) {
    history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
    );
}

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#name").value.trim();
        const email = document.querySelector("#email").value.trim();
        const message = document.querySelector("#message").value.trim();

        formFeedback.className = "form-feedback";
        formFeedback.textContent = "";

        if (!name || !email || !message) {
            formFeedback.textContent = "Molimo ispunite sva polja.";
            formFeedback.classList.add("error");
            return;
        }

        formFeedback.textContent =
            `Hvala, ${name}! Vaš upit uspješno je poslan!`;

        formFeedback.classList.add("success");

        contactForm.reset();
    });
}

// 2. Hamburger navigation

const menuToggle = document.querySelector("#menu-toggle");
const navLinks = document.querySelector("#nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("is-open");

        if (isOpen) {
            requestAnimationFrame(function () {
                navLinks.style.maxHeight = navLinks.scrollHeight + 70 + "px";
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
                "Open navigation menu"
            );
        });
    });
}

// Smooth scrolling and url hash removal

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

        // Pronađi odredišnu sekciju
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});


// 3. Lightbox galerija

// Dohvaćanje elemenata iz HTML-a

const galleryImages = document.querySelectorAll(".gallery-item img");

console.log("Broj slika:", galleryImages.length);
console.log("Lightbox:", document.querySelector("#lightbox"));
console.log("Lightbox image:", document.querySelector("#lightbox-image"));
console.log("Close:", document.querySelector("#lightbox-close"));
console.log("Previous:", document.querySelector("#lightbox-prev"));
console.log("Next:", document.querySelector("#lightbox-next"));
console.log("Counter:", document.querySelector("#lightbox-counter"));

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxClose = document.querySelector("#lightbox-close");

const lightboxPrev = document.querySelector("#lightbox-prev");
const lightboxNext = document.querySelector("#lightbox-next");
const lightboxCounter = document.querySelector("#lightbox-counter");


// Trenutni indeks fotografije

let currentImageIndex = 0;


// Prikaz odabrane fotografije

function showImage(index) {

    currentImageIndex = index;

    lightboxImage.src = galleryImages[currentImageIndex].src;

    lightboxImage.alt = galleryImages[currentImageIndex].alt;

    lightboxCounter.textContent =
        `${currentImageIndex + 1} / ${galleryImages.length}`;
}


// Otvaranje galerije klikom na fotografiju

if (
    lightbox &&
    lightboxImage &&
    lightboxClose &&
    lightboxPrev &&
    lightboxNext &&
    lightboxCounter &&
    galleryImages.length > 0
) {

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