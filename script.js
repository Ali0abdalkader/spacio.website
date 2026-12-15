/* =========================
   SPACIO PROJECT DATABASE
========================= */

let projects = {
    design: [],
    decor: [],
    montage: []
};
let currentPortfolioCategory = null;
let lightboxProjects = [];
let currentLightboxIndex = 0;

const categoryInfo = {
    design: {
        title: "DESIGN",
        description: "Creative Graphic Design"
    },
    decor: {
        title: "DECOR",
        description: "Interior Design & Decor"
    },
    montage: {
        title: "MONTAGE",
        description: "Video Editing & Montage"
    }
};
/* =========================
   DECOR SUBCATEGORIES
========================= */

const decorCategories = {
    living: "غرف معيشة",
    "master-bedroom": "غرف نوم أبوين",
    bedroom: "غرف نوم",
    kitchen: "مطابخ",
    bathroom: "حمامات",
    guests: "غرف استقبال / ضيوف",
    dining: "غرف طعام",
    commercial: "تجاري"
};

/* =========================
   LOAD PROJECTS FROM DATABASE
========================= */

async function loadProjects() {
    try {
        const response = await fetch("projects.json");

        if (!response.ok) {
            throw new Error("Failed to load projects");
        }

        const data = await response.json();

        projects = {
            design: [],
            decor: [],
            montage: []
        };

        data.projects.forEach(project => {
            if (projects[project.category]) {
                projects[project.category].push(project);
            }
        });

    } catch (error) {
        console.error("Error loading projects:", error);
    }
}

    
function escapeHtml(value) {

    const div = document.createElement("div");

    div.textContent = value;

    return div.innerHTML;

}
/* =========================
   SPACIO NAVIGATION HISTORY
========================= */

let navigationHistory = [];
let isHandlingPopState = false;
history.replaceState(
    {
        spacio: true,
        category: null,
        subcategory: null
    },
    "",
    window.location.pathname + window.location.search
);
function saveNavigationState(category, subcategory = null) {

    const state = {
        spacio: true,
        category: category,
        subcategory: subcategory
    };

    navigationHistory.push(state);

    history.pushState(
        state,
        "",
        window.location.pathname + window.location.search
    );
}
/* =========================
   OPEN PORTFOLIO
========================= */

async function openPage(category, subcategory = null) {
if (!isHandlingPopState) {
        saveNavigationState(category, subcategory);
    }
    if (!categoryInfo[category]) return;
    currentPortfolioCategory = category;
    const home = document.getElementById("home");
    const portfolio = document.getElementById("portfolio");

    home.classList.remove("active");
    portfolio.classList.add("active");

   document.getElementById("portfolio-title").textContent =
    subcategory
        ? decorCategories[subcategory]
        : categoryInfo[category].title;

    document.getElementById("portfolio-description").textContent =
        categoryInfo[category].description;

   const gallery = document.getElementById("gallery");
const decorCategoriesBox = document.getElementById("decor-categories");
lightboxprojects = [];

if (category === "decor" && !subcategory) {

    decorCategoriesBox.hidden = false;
    gallery.innerHTML = "";

    return;
}

decorCategoriesBox.hidden = true;

gallery.innerHTML = "<p>Loading Projects...</p>";

await loadProjects();

gallery.innerHTML = "";

let categoryProjects = projects[category];

if (subcategory) {
    categoryProjects = categoryProjects.filter(
        project => project.subcategory === subcategory
    );
}
lightboxProjects = categoryProjects.filter(
    project => project.file_type === "image" || project.file_type === "video"
);

    if (categoryProjects.length === 0) {

        gallery.innerHTML = `
            <div class="empty-message">
                Our Creative Work Is Coming Soon.
            </div>
        `;

    } else {

        categoryProjects.forEach(project => {

            const item = document.createElement("div");

            item.className = "gallery-item";

            const fileUrl = project.file_path;

           if (project.file_type === "image") {
    const img = document.createElement("img");
    img.src = fileUrl;
    img.alt = project.title;
    img.loading = "lazy";
    item.appendChild(img);

    item.addEventListener("click", function() {
        const mediaIndex = lightboxProjects.findIndex(
            media => media.file_path === project.file_path
        );

        if (mediaIndex !== -1) {
            openLightbox(mediaIndex);
        }
    });
}

           else if (project.file_type === "pdf") {

    const link = document.createElement("a");

    link.className = "pdf-card";
    link.href = fileUrl;
    link.target = "_blank";
    link.rel = "noopener";

    link.innerHTML = `
        <span class="pdf-icon">PDF</span>
        <span class="pdf-name">${escapeHtml(project.title)}</span>
        <span class="pdf-action">VIEW PROJECT ↗</span>
    `;

    item.appendChild(link);

}
else if (project.file_type === "video") {
    item.classList.add("video-project");

    const videoWrapper = document.createElement("div");
    videoWrapper.className = "video-wrapper";

    const video = document.createElement("video");
    video.src = fileUrl;
    video.preload = "metadata";
    video.muted = true;
    video.playsInline = true;

    const playButton = document.createElement("button");
    playButton.className = "video-play-btn";
    playButton.innerHTML = "▶️";
    playButton.type = "button";
    playButton.setAttribute("aria-label", "Play video");

    playButton.addEventListener("click", function(event) {
        event.stopPropagation();

        const mediaIndex = lightboxProjects.findIndex(
            media => media.file_path === project.file_path
        );

        if (mediaIndex !== -1) {
            openLightbox(mediaIndex);
        }
    });

    videoWrapper.appendChild(video);
    videoWrapper.appendChild(playButton);
    item.appendChild(videoWrapper);

    const videoTitle = document.createElement("p");
    videoTitle.className = "video-title";
    videoTitle.textContent = project.title;
    item.appendChild(videoTitle);

    item.addEventListener("click", function() {
        const mediaIndex = lightboxProjects.findIndex(
            media => media.file_path === project.file_path
        );

        if (mediaIndex !== -1) {
            openLightbox(mediaIndex);
        }
    });
}

           const overlay = document.createElement("div");

overlay.className = "project-overlay";

const title = document.createElement("p");

title.textContent = project.title;

overlay.appendChild(title);

item.appendChild(overlay);

            gallery.appendChild(item);

        });

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}
/* =========================
   OPEN DECOR CATEGORY
========================= */

function openDecorCategory(subcategory) {
    if (!decorCategories[subcategory]) return;

    openPage("decor", subcategory);
}
/* =========================
   SMART PORTFOLIO BACK
========================= */

function goBackFromPortfolio() {

    const decorCategoriesBox =
        document.getElementById("decor-categories");

    if (
        document.getElementById("portfolio-title").textContent !== "DECOR" &&
        currentPortfolioCategory === "decor"
    ) {
        openPage("decor");
        return;
    }

    goHome();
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


/* IMAGE & VIDEO LIGHTBOX */

function openLightbox(index) {
    currentLightboxIndex = index;
    renderLightboxMedia();

    const lightbox = document.getElementById("lightbox");
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
}

function renderLightboxMedia() {
    const media = lightboxProjects[currentLightboxIndex];

    if (!media) return;

    const container = document.getElementById("lightbox-media");
    const title = document.getElementById("lightbox-title");
    const counter = document.getElementById("lightbox-counter");

    container.innerHTML = "";

    if (media.file_type === "image") {
        const img = document.createElement("img");
        img.src = media.file_path;
        img.alt = media.title;
        container.appendChild(img);
    }

    else if (media.file_type === "video") {
        const video = document.createElement("video");
        video.src = media.file_path;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        container.appendChild(video);
    }

    title.textContent = media.title || "";

    counter.textContent =
        `${currentLightboxIndex + 1} / ${lightboxProjects.length}`;
}

function changeLightbox(direction) {
    if (lightboxProjects.length === 0) return;

    currentLightboxIndex =
        (currentLightboxIndex + direction + lightboxProjects.length)
        % lightboxProjects.length;

    renderLightboxMedia();
}

function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    const container = document.getElementById("lightbox-media");

    container.innerHTML = "";
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

/* LIGHTBOX KEYBOARD NAVIGATION */

document.addEventListener("keydown", function(event) {
    const lightbox = document.getElementById("lightbox");

    if (!lightbox.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        changeLightbox(1);
    }

    if (event.key === "ArrowLeft") {
        changeLightbox(-1);
    }
});
/* =========================
   HANDLE BROWSER BACK
========================= */

window.addEventListener("popstate", async function(event) {

    if (document.getElementById("lightbox").classList.contains("active")) {
        closeLightbox();
    }

    if (navigationHistory.length > 1) {

        navigationHistory.pop();

        const previousPage =
            navigationHistory[navigationHistory.length - 1];

        isHandlingPopState = true;

        if (previousPage) {
            await openPage(
                previousPage.category,
                previousPage.subcategory
            );
        }

        isHandlingPopState = false;

    } else {

        navigationHistory = [];
        goHome();

    }

});
