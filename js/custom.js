
document.addEventListener("DOMContentLoaded", function () {
    const element = document.querySelector(".animated-text");

    if (!element) return;

    const phrases = [
        "Software Engineer",
        "Exploring AI Engineering",
        "Lifelong Learner"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];

        element.textContent = currentPhrase.substring(0, charIndex);

        if (!deleting) {
            charIndex++;

            if (charIndex > currentPhrase.length) {
                deleting = true;
                setTimeout(typeEffect, 1800);
                return;
            }
        } else {
            charIndex--;

            if (charIndex < 0) {
                charIndex = 0;
                deleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
            }
        }

        setTimeout(typeEffect, deleting ? 40 : 80);
    }

    typeEffect();
});

// khusus buat Trending news start

document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("trending-news-list");
    const updatedElement = document.getElementById("trending-last-updated");

    if (!container) return;

    const ARTICLES_PER_PAGE = 3;
    let currentPage = 1;
    let articles = [];

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    }

    function safeURL(value) {
        try {
            const url = new URL(value);

            if (url.protocol === "https:" || url.protocol === "http:") {
                return url.href;
            }
        } catch (error) {}

        return null;
    }

    function formatDate(value) {
        const date = new Date(value);

        if (isNaN(date.getTime())) return "Date unavailable";

        return new Intl.DateTimeFormat("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Asia/Jakarta"
        }).format(date) + " WIB";
    }

    function renderNews() {

        const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;
        const visibleArticles = articles.slice(
            startIndex,
            startIndex + ARTICLES_PER_PAGE
        );

        container.innerHTML = visibleArticles.map((item, index) => {

            const url = safeURL(item.url);
            const articleNumber = startIndex + index + 1;

            return `
                <div class="content-item">

                    <span class="trending-news-category">
                        ${escapeHTML(item.category || "General")}
                    </span>

                    <h3 class="trending-news-title">
                        <a href="${escapeHTML(url)}"
                           target="_blank"
                           rel="noopener noreferrer">
                            ${escapeHTML(item.title)}
                        </a>
                    </h3>

                    <div class="trending-news-meta">
                        <span>
                            <i class="fa fa-newspaper-o"></i>
                            ${escapeHTML(item.source || "News source")}
                        </span>

                        <span>
                            <i class="fa fa-clock-o"></i>
                            ${formatDate(item.publishedAt)}
                        </span>

                        <span>
                            <i class="fa fa-line-chart"></i>
                            #${String(articleNumber).padStart(2, "0")}
                        </span>
                    </div>

                </div>
            `;
        }).join("");

        renderPagination();
    }

    function renderPagination() {

        const totalPages = Math.ceil(
            articles.length / ARTICLES_PER_PAGE
        );

        let pagination = document.getElementById(
            "trending-news-pagination"
        );

        if (!pagination) {
            pagination = document.createElement("div");
            pagination.id = "trending-news-pagination";
            pagination.className = "trending-news-pagination";

            container.insertAdjacentElement("afterend", pagination);
        }

        if (totalPages <= 1) {
            pagination.innerHTML = "";
            return;
        }

        let buttons = "";

        for (let page = 1; page <= totalPages; page++) {
            buttons += `
                <button
                    type="button"
                    class="news-page-btn ${page === currentPage ? "active" : ""}"
                    data-page="${page}"
                    aria-label="Go to news page ${page}"
                    aria-current="${page === currentPage ? "page" : "false"}">
                    ${page}
                </button>
            `;
        }

        pagination.innerHTML = buttons;

        pagination.querySelectorAll(".news-page-btn").forEach(button => {
            button.addEventListener("click", function () {
                currentPage = Number(this.dataset.page);
                renderNews();
            });
        });
    }

    fetch("data/news.json")
        .then(response => {
            if (!response.ok) throw new Error("News data unavailable");
            return response.json();
        })
        .then(data => {

            if (!Array.isArray(data.articles)) {
                throw new Error("Invalid news data");
            }

            articles = data.articles
                .filter(item => item.title && safeURL(item.url))
                .sort((a, b) => {
                    const scoreA = Number(a.trendScore) || 0;
                    const scoreB = Number(b.trendScore) || 0;

                    return scoreB - scoreA;
                })
                .slice(0, 6);

            if (articles.length === 0) {
                container.innerHTML = `
                    <div class="content-item">
                        <p>No news available at the moment.</p>
                    </div>
                `;
                return;
            }

            renderNews();

            if (updatedElement && data.updatedAt) {
                updatedElement.textContent =
                    "Last updated: " + formatDate(data.updatedAt);
            }

        })
        .catch(error => {
            console.error("Trending News:", error);

            container.innerHTML = `
                <div class="trending-news-error">
                    Unable to load news at the moment.
                </div>
            `;
        });

});


// END SECTION NEWS