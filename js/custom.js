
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

// khusus buat news


document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("trending-news-list");
    const updatedElement = document.getElementById("trending-last-updated");

    if (!container) return;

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

    fetch("data/news.json")
        .then(response => {
            if (!response.ok) throw new Error("News data unavailable");
            return response.json();
        })
        .then(data => {

            if (!Array.isArray(data.articles)) {
                throw new Error("Invalid news data");
            }

            const articles = data.articles
                .filter(item => item.title && safeURL(item.url))
                .sort((a, b) => {
                    const scoreA = Number(a.trendScore) || 0;
                    const scoreB = Number(b.trendScore) || 0;

                    return scoreB - scoreA;
                })
                .slice(0, 4);

            if (articles.length === 0) {
                container.innerHTML = `
                    <div class="content-item">
                        <p>No news available at the moment.</p>
                    </div>
                `;
                return;
            }

            container.innerHTML = articles.map((item, index) => {

                const url = safeURL(item.url);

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
                                #${String(index + 1).padStart(2, "0")}
                            </span>
                        </div>

                    </div>
                `;
            }).join("");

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