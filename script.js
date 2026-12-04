/* =========================
   SPACIO PROJECT DATABASE
========================= */

const projects = {

    design: {
        title: "DESIGN",
        description: "Creative Graphic Design",
        images: [
            "assets/design/project1.jpg",
            "assets/design/project2.jpg",
            "assets/design/project3.jpg"
        ]
    },

    decor: {
        title: "DECOR",
        description: "Interior Design & Decor",
        images: [
            "assets/decor/project1.jpg",
            "assets/decor/project2.jpg"
        ]
    },

    montage: {
        title: "MONTAGE",
        description: "Video Editing & Montage",
        images: [
            "assets/montage/project1.jpg",
            "assets/montage/project2.jpg"
        ]
    }

};


/* =========================
   OPEN PORTFOLIO
========================= */

function openPage(category) {

    const home = document.getElementById("home");
    const portfolio = document.getElementById("portfolio");

    if (!projects[category]) return;

    home.classList.remove("active");
    portfolio.classList.add("active");

    document.getElementById("portfolio-title").textContent =
        projects[category].title;

    document.getElementById("portfolio-description").textContent =
        projects[category].description;

    const gallery = document.getElementById("gallery");

    gallery.innerHTML = "";

    if (projects[category].images.length === 0) {

        gallery.innerHTML = `
            <div class="empty-message">
                Our Creative Work Is Coming Soon.
            </div>
        `;

    } else {

        projects[category].images.forEach(image => {

            const item = document.createElement("div");

            item.className = "gallery-item";

            const img = document.createElement("img");

            img.src = image;
            img.alt = category + " Project";
            img.loading = "lazy";

            img.onerror = function() {
                item.style.display = "none";
            };

            item.appendChild(img);

            item.addEventListener("click", function() {
                openLightbox(image);
            });

            gallery.appendChild(item);

        });

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================
   BACK TO HOME
========================= */

function goHome() {

    document.getElementById("portfolio")
        .classList.remove("active");

    document.getElementById("home")
        .classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================
   IMAGE LIGHTBOX
========================= */

function openLightbox(image) {

    const lightbox = document.getElementById("lightbox");
    const preview = document.getElementById("lightbox-image");

    preview.src = image;

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

}

function closeLightbox() {

    document.getElementById("lightbox")
        .classList.remove("active");

    document.body.style.overflow = "";

}


/* CLOSE WITH ESCAPE KEY */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeLightbox();
    }

});