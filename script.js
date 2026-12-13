/* =========================
   SPACIO PROJECT DATABASE
========================= */

let projects = {
    design: [],
    decor: [],
    montage: []
};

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
   LOAD PROJECTS FROM DATABASE
========================= */

async function loadProjects() {

    try {

        const response = await fetch("get_projects.php");

        if (!response.ok) {
            throw new Error("Failed to load projects");
        }

        const data = await response.json();

        projects = {
            design: [],
            decor: [],
            montage: []
        };

        data.forEach(project => {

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
   OPEN PORTFOLIO
========================= */

async function openPage(category) {

    if (!categoryInfo[category]) return;

    const home = document.getElementById("home");
    const portfolio = document.getElementById("portfolio");

    home.classList.remove("active");
    portfolio.classList.add("active");

    document.getElementById("portfolio-title").textContent =
        categoryInfo[category].title;

    document.getElementById("portfolio-description").textContent =
        categoryInfo[category].description;

    const gallery = document.getElementById("gallery");

    gallery.innerHTML = "<p>Loading Projects...</p>";

    await loadProjects();

    gallery.innerHTML = "";

    const categoryProjects = projects[category];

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
                   openLightbox(fileUrl, project.title);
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
    video.playsInline = true;

    const playButton = document.createElement("button");
    playButton.className = "video-play-btn";
    playButton.innerHTML = "▶";
    playButton.type = "button";
    playButton.setAttribute("aria-label", "Play video");

    playButton.addEventListener("click", async function(event) {
        event.stopPropagation();

        if (video.paused) {
            try {
                await video.play();
                playButton.classList.add("playing");
                playButton.innerHTML = "Ⅱ";
            } catch (error) {
                console.error("Video playback failed:", error);
            }
        } else {
            video.pause();
            playButton.classList.remove("playing");
            playButton.innerHTML = "▶";
        }
    });

    video.addEventListener("ended", function() {
        playButton.classList.remove("playing");
        playButton.innerHTML = "▶";
    });

    videoWrapper.appendChild(video);
    videoWrapper.appendChild(playButton);
    item.appendChild(videoWrapper);

    const videoTitle = document.createElement("p");
    videoTitle.className = "video-title";
    videoTitle.textContent = project.title;
    item.appendChild(videoTitle);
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

function openLightbox(image, title) {

    const lightbox = document.getElementById("lightbox");
    const preview = document.getElementById("lightbox-image");
    const projectTitle = document.getElementById("lightbox-title");

    preview.src = image;
    projectTitle.textContent = title || "";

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