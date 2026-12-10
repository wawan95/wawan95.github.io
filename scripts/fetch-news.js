
import Parser from "rss-parser";
import fs from "node:fs/promises";
import path from "node:path";

const parser = new Parser({
    timeout: 15000,
    headers: {
        "User-Agent": "SugengPersonalWebsiteNewsBot/1.0"
    }
});

const OUTPUT_FILE = path.resolve("data/news.json");
const MAX_AGE_HOURS = 48;
const MAX_ARTICLES = 9;

const FEEDS = [
    {
        name: "ANTARA",
        url: "https://www.antaranews.com/rss/terkini.xml"
    },
    {
        name: "CNN Indonesia",
        url: "https://www.cnnindonesia.com/rss"
    },
    {
        name: "CNBC Indonesia",
        url: "https://www.cnbcindonesia.com/rss"
    }
];

const CATEGORY_KEYWORDS = {
    "Nasional": [
        "pemerintah", "presiden", "menteri", "indonesia",
        "polisi", "hukum", "politik", "nasional", "dpr"
    ],
    "Teknologi": [
        "teknologi", "digital", "ai", "artificial intelligence",
        "startup", "aplikasi", "internet", "gadget", "software"
    ],
    "Ekonomi": [
        "ekonomi", "bisnis", "rupiah", "saham", "bank",
        "investasi", "inflasi", "ekspor", "impor", "pasar"
    ],
    "Internasional": [
        "dunia", "internasional", "amerika", "china",
        "tiongkok", "jepang", "eropa", "global", "asing"
    ],
    "Olahraga": [
        "olahraga", "sepak bola", "sepakbola", "timnas",
        "liga", "badminton", "bulutangkis", "f1", "atlet"
    ]
};

function cleanText(value = "") {
    return String(value)
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/\s+/g, " ")
        .trim();
}

function normalizeTitle(title = "") {
    return cleanText(title)
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s]/gu, "")
        .replace(/\s+/g, " ")
        .trim();
}

function getCategory(title) {
    const normalized = normalizeTitle(title);

    for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
        if (keywords.some(keyword => normalized.includes(keyword))) {
            return category;
        }
    }

    return "Umum";
}

function getTokens(title) {
    const stopWords = new Set([
        "yang", "dan", "di", "ke", "dari", "untuk",
        "ini", "itu", "dengan", "pada", "ada", "jadi",
        "akan", "saat", "usai", "hingga", "resmi"
    ]);

    return normalizeTitle(title)
        .split(" ")
        .filter(word => word.length > 2 && !stopWords.has(word));
}

function similarity(titleA, titleB) {
    const a = new Set(getTokens(titleA));
    const b = new Set(getTokens(titleB));

    if (!a.size || !b.size) return 0;

    const intersection = [...a].filter(word => b.has(word)).length;
    const union = new Set([...a, ...b]).size;

    return intersection / union;
}

function calculateFreshness(publishedAt) {
    const ageHours = (Date.now() - publishedAt.getTime()) / 3600000;

    return Math.max(0, 60 * (1 - ageHours / MAX_AGE_HOURS));
}

function validArticleUrl(value) {
    try {
        const url = new URL(value);
        return url.protocol === "https:" || url.protocol === "http:";
    } catch {
        return false;
    }
}

async function fetchFeed(feed) {
    try {
        console.log(`Fetching ${feed.name}...`);

        const result = await parser.parseURL(feed.url);

        return (result.items || []).map(item => {
            const publishedAt = new Date(
                item.isoDate || item.pubDate || item.date
            );

            return {
                title: cleanText(item.title),
                url: item.link,
                source: feed.name,
                publishedAt,
                category: getCategory(item.title || "")
            };
        }).filter(item =>
            item.title &&
            validArticleUrl(item.url) &&
            !isNaN(item.publishedAt.getTime())
        );

    } catch (error) {
        console.error(`Failed ${feed.name}: ${error.message}`);
        return [];
    }
}

function groupRelatedArticles(articles) {
    const groups = [];

    for (const article of articles) {
        let matchedGroup = groups.find(group =>
            similarity(group[0].title, article.title) >= 0.35
        );

        if (matchedGroup) {
            matchedGroup.push(article);
        } else {
            groups.push([article]);
        }
    }

    return groups;
}

async function main() {
    const allResults = await Promise.all(FEEDS.map(fetchFeed));
    const articles = allResults.flat();

    const now = Date.now();
    const minimumDate = now - MAX_AGE_HOURS * 3600000;

    const recentArticles = articles.filter(article =>
        article.publishedAt.getTime() >= minimumDate &&
        article.publishedAt.getTime() <= now + 3600000
    );

    // Remove exact duplicate URLs.
    const uniqueArticles = [
        ...new Map(
            recentArticles.map(article => [
                article.url,
                article
            ])
        ).values()
    ];

    if (uniqueArticles.length === 0) {
        throw new Error(
            "No recent articles found. Existing news.json is preserved."
        );
    }

    const groups = groupRelatedArticles(uniqueArticles);

    const scoredArticles = groups.flatMap(group => {
        const sourceCount = new Set(
            group.map(article => article.source)
        ).size;

        return group.map(article => {
            const freshness = calculateFreshness(article.publishedAt);

            // Bonus for similar coverage across independent publishers.
            const coverageBonus = Math.min(
                25,
                Math.max(0, sourceCount - 1) * 12.5
            );

            // Small editorial relevance bonus for recognized topics.
            const relevanceBonus =
                article.category === "Umum" ? 0 : 15;

            const trendScore = Math.round(
                freshness + coverageBonus + relevanceBonus
            );

            return {
                ...article,
                trendScore,
                coverageCount: sourceCount
            };
        });
    });

    // Keep one representative article per related topic.
    const representatives = groups.map(group => {
        return scoredArticles
            .filter(article =>
                group.some(item => item.url === article.url)
            )
            .sort((a, b) => b.trendScore - a.trendScore)[0];
    });

    const selected = representatives
        .sort((a, b) => b.trendScore - a.trendScore)
        .slice(0, MAX_ARTICLES);

    const output = {
        updatedAt: new Date().toISOString(),
        isDemo: false,
        rankingMethod: "freshness-relevance-cross-source",
        articles: selected.map(article => ({
            title: article.title,
            source: article.source,
            url: article.url,
            publishedAt: article.publishedAt.toISOString(),
            category: article.category,
            trendScore: article.trendScore,
            coverageCount: article.coverageCount
        }))
    };

    await fs.mkdir(path.dirname(OUTPUT_FILE), {
        recursive: true
    });

    await fs.writeFile(
        OUTPUT_FILE,
        JSON.stringify(output, null, 2) + "\n",
        "utf8"
    );

    console.log(`Saved ${selected.length} articles to ${OUTPUT_FILE}`);
}

main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
