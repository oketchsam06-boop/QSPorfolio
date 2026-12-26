// Add verified profile URLs here as each platform is ready.
const digitalProfileUrls = Object.freeze({
    linkedin: "https://www.linkedin.com/in/lawrenceguya/",
    tiktok: "https://www.tiktok.com/@lawrenceguya.builds",
    youtube: "https://www.youtube.com/@Lawrenceguya.builds"
});

const contactDetails = Object.freeze({
    email: { href: "mailto:lawrenceguya@gmail.com", label: "lawrenceguya@gmail.com" },
    phone: { href: "tel:+254705416668", label: "+254 705 416 668" },
    whatsapp: { href: "https://wa.me/254748804014", label: "WhatsApp" }
});

document.querySelectorAll("[data-contact-detail]").forEach((link) => {
    const detail = contactDetails[link.dataset.contactDetail];
    if (detail && detail.href) {
        link.href = detail.href;
        link.textContent = detail.label;
        if (detail.href.startsWith("https://")) {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }
    } else {
        link.removeAttribute("href");
        link.setAttribute("aria-disabled", "true");
        link.setAttribute("tabindex", "-1");
    }
});

document.querySelectorAll("[data-profile-key]").forEach((link) => {
    const profileUrl = digitalProfileUrls[link.dataset.profileKey];
    const profileNote = document.querySelector(`[data-profile-note="${link.dataset.profileKey}"]`);

    if (profileUrl) {
        link.href = profileUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.removeAttribute("aria-disabled");
        link.classList.remove("profile-unavailable");
        if (profileNote) profileNote.hidden = true;
    } else {
        link.removeAttribute("href");
        link.setAttribute("aria-disabled", "true");
        link.setAttribute("tabindex", "-1");
        link.classList.add("profile-unavailable");
    }
});

const collectionData = window.collectionEntries || {};

function renderEntryCard(template, entry, collectionType) {
    const card = template.content.firstElementChild.cloneNode(true);
    const categoryKey = entry.categoryKey || "";
    card.dataset.category = categoryKey;
    card.dataset.searchText = entry.searchText || `${entry.title || ""} ${entry.description || ""} ${entry.category || ""}`;

    const image = card.querySelector("[data-entry-image]");
    if (image) {
        if (entry.featuredImage) image.src = entry.featuredImage;
        else image.hidden = true;
        image.alt = entry.imageAlt || "";
    }

    const fields = {
        "[data-entry-category]": entry.category,
        "[data-entry-basis]": entry.basis,
        "[data-entry-title]": entry.title,
        "[data-entry-description]": entry.description,
        "[data-entry-location]": entry.location
    };
    Object.entries(fields).forEach(([selector, value]) => {
        const element = card.querySelector(selector);
        if (!element) return;
        element.textContent = value || "";
        if (!value) element.hidden = true;
    });

    const date = card.querySelector("[data-entry-date]");
    if (date) {
        date.textContent = entry.date || entry.year || "";
        if (entry.date) date.dateTime = entry.date;
        if (!entry.date && !entry.year) date.hidden = true;
    }

    const readingTime = card.querySelector("[data-entry-reading-time]");
    if (readingTime) {
        readingTime.textContent = entry.readingTime ? (typeof entry.readingTime === "number" ? `${entry.readingTime} min read` : entry.readingTime) : "";
        if (!entry.readingTime) readingTime.hidden = true;
    }

    const link = card.querySelector("[data-entry-link]");
    if (link) link.href = `collection-entry.html?collection=${encodeURIComponent(collectionType)}&id=${encodeURIComponent(entry.id)}`;
    return card;
}

function populateCollectionBrowser(browser) {
    const collectionType = browser.dataset.collectionType;
    const template = document.getElementById(browser.dataset.entryTemplate);
    const results = browser.querySelector(".collection-results");
    const entries = collectionData[collectionType] || [];
    if (!template || !results) return;

    const featuredTemplate = document.getElementById(browser.dataset.featuredTemplate);
    const featuredMount = browser.querySelector("[data-featured-collection]");
    if (featuredTemplate && featuredMount) {
        const featuredEntries = entries.filter((entry) => entry.featured);
        entries.filter((entry) => !entry.featured).forEach((entry) => {
            results.append(renderEntryCard(template, entry, collectionType));
        });
        featuredEntries.forEach((entry) => {
            featuredMount.append(renderEntryCard(featuredTemplate, entry, collectionType));
        });
    } else {
        entries.forEach((entry) => {
            results.append(renderEntryCard(template, entry, collectionType));
        });
    }
}

document.querySelectorAll("[data-collection-browser]").forEach((browser) => {
    populateCollectionBrowser(browser);
    const filterButtons = [...browser.querySelectorAll("[data-filter]")];
    const searchInput = browser.querySelector("[data-collection-search]");
    const emptyMessage = browser.querySelector("[data-collection-empty]");
    const noResultsMessage = browser.querySelector("[data-collection-no-results]");
    let activeFilter = "all";

    function updateCollectionResults() {
        const entries = [...browser.querySelectorAll("[data-collection-entry]")];
        const searchTerm = (searchInput?.value || "").trim().toLowerCase();
        let visibleCount = 0;

        entries.forEach((entry) => {
            const categoryMatches = activeFilter === "all" || entry.dataset.category === activeFilter;
            const searchableContent = `${entry.dataset.searchText || ""} ${entry.textContent}`.toLowerCase();
            const searchMatches = !searchTerm || searchableContent.includes(searchTerm);
            const isVisible = categoryMatches && searchMatches;
            entry.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
        });

        if (emptyMessage) emptyMessage.hidden = entries.length > 0;
        if (noResultsMessage) noResultsMessage.hidden = entries.length === 0 || visibleCount > 0;
    }

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            activeFilter = button.dataset.filter || "all";
            filterButtons.forEach((filterButton) => {
                const isActive = filterButton === button;
                filterButton.classList.toggle("is-active", isActive);
                filterButton.setAttribute("aria-pressed", String(isActive));
            });
            updateCollectionResults();
        });
    });

    if (searchInput) searchInput.addEventListener("input", updateCollectionResults);
    updateCollectionResults();
});

function renderEntryText(target, value) {
    target.replaceChildren();
    const paragraphs = Array.isArray(value) ? value : [value];
    paragraphs.filter((paragraph) => paragraph !== undefined && paragraph !== null && paragraph !== "").forEach((paragraph) => {
        const element = document.createElement("p");
        element.textContent = String(paragraph);
        target.append(element);
    });
}

function renderEntryList(target, values, collectionType) {
    target.replaceChildren();
    if (!Array.isArray(values) || values.length === 0) return;
    const list = target.tagName === "UL" ? target : document.createElement("ul");
    values.forEach((item) => {
        const listItem = document.createElement("li");
        if (item && item.title && item.url) {
            const link = document.createElement("a");
            link.href = item.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = item.title;
            listItem.append(link);
        } else if (item && item.title && item.id) {
            const link = document.createElement("a");
            link.href = `collection-entry.html?collection=${encodeURIComponent(item.collection || collectionType)}&id=${encodeURIComponent(item.id)}`;
            link.textContent = item.title;
            listItem.append(link);
        } else {
            listItem.textContent = typeof item === "string" ? item : (item && item.title) || "";
        }
        list.append(listItem);
    });
    if (list !== target) target.append(list);
}

function renderEntryMedia(target, media) {
    target.replaceChildren();
    if (!Array.isArray(media)) return;
    media.forEach((item) => {
        if (!item || !item.src) return;
        let element;
        if (item.type === "video") {
            element = document.createElement("video");
            element.controls = true;
            element.src = item.src;
        } else if (item.type === "embed") {
            element = document.createElement("iframe");
            element.src = item.src;
            element.title = item.title || "Embedded media";
            element.loading = "lazy";
            element.allowFullscreen = true;
        } else {
            element = document.createElement("img");
            element.src = item.src;
            element.alt = item.alt || item.caption || "Additional collection image";
        }
        target.append(element);
    });
}

const detailRoot = document.querySelector("[data-detail-root]");
if (detailRoot) {
    const params = new URLSearchParams(window.location.search);
    const collectionType = params.get("collection") || "";
    const entryId = params.get("id") || "";
    const entry = (collectionData[collectionType] || []).find((item) => String(item.id) === entryId);
    const missingMessage = document.querySelector("[data-detail-not-found]");
    const backLink = document.querySelector("[data-detail-back]");

    const collectionPages = {
        projects: "projects.html",
        experiences: "site-visits.html",
        research: "research.html",
        stories: "construction-stories.html"
    };

    if (!entry) {
        if (missingMessage) missingMessage.hidden = false;
        if (backLink && collectionPages[collectionType]) backLink.href = collectionPages[collectionType];
    } else {
        detailRoot.hidden = false;
        if (missingMessage) missingMessage.hidden = true;
        if (backLink && collectionPages[collectionType]) backLink.href = collectionPages[collectionType];

        const title = document.querySelector("[data-detail-title]");
        const category = document.querySelector("[data-detail-category]");
        const date = document.querySelector("[data-detail-date]");
        const location = document.querySelector("[data-detail-location]");
        const basis = document.querySelector("[data-detail-basis]");
        const description = document.querySelector("[data-detail-description]");
        const image = document.querySelector("[data-detail-image]");
        if (title) title.textContent = entry.title || "";
        if (category) category.textContent = entry.category || "";
        if (description) {
            description.textContent = entry.description || "";
            if (!entry.description) description.hidden = true;
        }
        if (date) {
            date.textContent = entry.date || entry.year || "";
            if (entry.date) date.dateTime = entry.date;
            if (!entry.date && !entry.year) date.hidden = true;
        }
        if (location) {
            location.textContent = entry.location || "";
            if (!entry.location) location.hidden = true;
        }
        if (basis && entry.basis) {
            basis.textContent = entry.basis;
            basis.hidden = false;
        }
        if (image) {
            if (entry.featuredImage) image.src = entry.featuredImage;
            else image.hidden = true;
            image.alt = entry.imageAlt || "";
        }

        const details = entry.details || {};
        detailRoot.querySelectorAll("[data-entry-section]").forEach((section) => {
            const key = section.dataset.entrySection;
            const value = details[key];
            if (value === undefined || value === null || value === "" || (Array.isArray(value) && value.length === 0)) {
                section.hidden = true;
                return;
            }
            const target = section.querySelector("[data-entry-field]");
            if (!target) return;
            if (key === "interviewee") {
                const profile = value || {};
                target.replaceChildren();
                if (profile.photo) {
                    const photo = document.createElement("img");
                    photo.src = profile.photo;
                    photo.alt = profile.name ? `Portrait of ${profile.name}` : "Interviewee portrait";
                    target.append(photo);
                }
                const copy = document.createElement("div");
                if (profile.name) {
                    const name = document.createElement("h3");
                    name.textContent = profile.name;
                    copy.append(name);
                }
                if (profile.title) {
                    const title = document.createElement("p");
                    title.textContent = profile.title;
                    copy.append(title);
                }
                target.append(copy);
            } else if (key === "qa") {
                target.replaceChildren();
                (Array.isArray(value) ? value : []).forEach((pair) => {
                    if (!pair || !pair.question || !pair.answer) return;
                    const group = document.createElement("section");
                    const question = document.createElement("h3");
                    question.textContent = pair.question;
                    const answer = document.createElement("p");
                    answer.textContent = pair.answer;
                    group.append(question, answer);
                    target.append(group);
                });
                section.hidden = !target.children.length;
            } else if (key === "sources" || key === "related" || key === "credits") renderEntryList(target, value, collectionType);
            else if (key === "media") renderEntryMedia(target, value);
            else renderEntryText(target, value);
        });
    }
}

const galleryPhotos = window.galleryPhotos || [];
const galleryAlbums = window.galleryAlbums || [];
const galleryGrid = document.getElementById("galleryGrid");
if (galleryGrid) {
    const galleryTemplate = document.getElementById("galleryPhotoTemplate");
    const albumMount = document.getElementById("galleryAlbums");
    const albumTemplate = document.getElementById("galleryAlbumTemplate");
    const filterButtons = [...document.querySelectorAll("[data-gallery-filter]")];
    const emptyMessage = document.getElementById("galleryEmpty");
    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxCategory = document.getElementById("lightboxCategory");
    const lightboxMeta = document.getElementById("lightboxMeta");
    const lightboxRelated = document.getElementById("lightboxRelated");
    const categoryNames = {
        "construction-sites": "Construction Sites",
        "architecture-buildings": "Architecture & Buildings",
        "infrastructure-development": "Infrastructure & Development",
        "people-industry-events": "People & Industry Events",
        "technology-innovation": "Technology & Innovation",
        "places-perspectives": "Places & Perspectives"
    };
    let activeGalleryFilter = "all";
    let activeGalleryAlbumId = "";
    let visibleGalleryPhotos = [...galleryPhotos];
    let lightboxIndex = 0;

    if (albumMount && albumTemplate) {
        galleryAlbums.forEach((album) => {
            const card = albumTemplate.content.firstElementChild.cloneNode(true);
            const cover = card.querySelector("[data-album-cover]");
            cover.src = album.cover || "";
            cover.alt = album.coverAlt || "";
            card.querySelector("[data-album-title]").textContent = album.title || "";
            card.querySelector("[data-album-intro]").textContent = album.introduction || "";
            const photoCount = galleryPhotos.filter((photo) => photo.albumId === album.id).length;
            card.querySelector("[data-album-count]").textContent = `${photoCount} photographs`;
            card.addEventListener("click", () => {
                activeGalleryAlbumId = album.id;
                renderGalleryGrid();
                if (visibleGalleryPhotos.length) openGalleryLightbox(0);
            });
            albumMount.append(card);
        });
        albumMount.hidden = galleryAlbums.length === 0;
    }

    function photoCategoryLabel(photo) {
        return (photo.categories || []).map((key) => categoryNames[key]).filter(Boolean).join(" · ");
    }

    function renderGalleryGrid() {
        galleryGrid.replaceChildren();
        visibleGalleryPhotos = galleryPhotos.filter((photo) => {
            const categoryMatches = activeGalleryFilter === "all" || (photo.categories || []).includes(activeGalleryFilter);
            const albumMatches = !activeGalleryAlbumId || photo.albumId === activeGalleryAlbumId;
            return categoryMatches && albumMatches;
        });

        visibleGalleryPhotos.forEach((photo, index) => {
            const card = galleryTemplate.content.firstElementChild.cloneNode(true);
            const image = card.querySelector("img");
            image.src = photo.src;
            image.alt = photo.alt || photo.title || "Construction photograph";
            card.querySelector(".gallery-photo-title").textContent = photo.title || "";
            card.addEventListener("click", () => openGalleryLightbox(index));
            galleryGrid.append(card);
        });

        if (emptyMessage) emptyMessage.hidden = visibleGalleryPhotos.length > 0;
    }

    function updateLightbox() {
        const photo = visibleGalleryPhotos[lightboxIndex];
        if (!photo) return;
        lightboxImage.src = photo.src;
        lightboxImage.alt = photo.alt || photo.title || "Construction photograph";
        lightboxTitle.textContent = photo.title || "";
        lightboxCaption.textContent = photo.caption || "";
        lightboxCaption.hidden = !photo.caption;
        lightboxCategory.textContent = photoCategoryLabel(photo);
        const metadata = [photo.location, photo.date, photo.credit ? `Image credit: ${photo.credit}` : ""].filter(Boolean);
        lightboxMeta.textContent = metadata.join(" · ");
        lightboxMeta.hidden = metadata.length === 0;
        if (photo.related && photo.related.href) {
            lightboxRelated.href = photo.related.href;
            lightboxRelated.textContent = photo.related.label || "View related collection entry";
            lightboxRelated.hidden = false;
        } else {
            lightboxRelated.hidden = true;
            lightboxRelated.removeAttribute("href");
        }
    }

    function openGalleryLightbox(index) {
        if (!visibleGalleryPhotos.length) return;
        lightboxIndex = (index + visibleGalleryPhotos.length) % visibleGalleryPhotos.length;
        updateLightbox();
        if (!lightbox.open) lightbox.showModal();
        document.getElementById("lightboxClose").focus();
    }

    function moveGalleryLightbox(step) {
        if (!visibleGalleryPhotos.length) return;
        lightboxIndex = (lightboxIndex + step + visibleGalleryPhotos.length) % visibleGalleryPhotos.length;
        updateLightbox();
    }

    const featuredPhoto = galleryPhotos[0];
    if (featuredPhoto) {
        const featuredImage = document.getElementById("featuredGalleryImage");
        const featuredTitle = document.getElementById("featuredGalleryTitle");
        const featuredCategory = document.getElementById("featuredGalleryCategory");
        const featuredMeta = document.getElementById("featuredGalleryMeta");
        if (featuredImage) {
            featuredImage.src = featuredPhoto.src;
            featuredImage.alt = featuredPhoto.alt || featuredPhoto.title || "Featured construction photograph";
        }
        if (featuredTitle) featuredTitle.textContent = featuredPhoto.title || "";
        if (featuredCategory) featuredCategory.textContent = photoCategoryLabel(featuredPhoto);
        if (featuredMeta) {
            const metadata = [featuredPhoto.location, featuredPhoto.date, featuredPhoto.credit ? `Image credit: ${featuredPhoto.credit}` : ""].filter(Boolean);
            featuredMeta.textContent = metadata.join(" · ");
            featuredMeta.hidden = metadata.length === 0;
        }
        document.getElementById("openFeaturedGallery").addEventListener("click", () => {
            activeGalleryAlbumId = "";
            activeGalleryFilter = "all";
            filterButtons.forEach((filterButton) => {
                const isActive = filterButton.dataset.galleryFilter === "all";
                filterButton.classList.toggle("is-active", isActive);
                filterButton.setAttribute("aria-pressed", String(isActive));
            });
            renderGalleryGrid();
            const index = visibleGalleryPhotos.findIndex((photo) => photo.id === featuredPhoto.id);
            openGalleryLightbox(index >= 0 ? index : 0);
        });
    }

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            activeGalleryFilter = button.dataset.galleryFilter || "all";
            activeGalleryAlbumId = "";
            filterButtons.forEach((filterButton) => {
                const isActive = filterButton === button;
                filterButton.classList.toggle("is-active", isActive);
                filterButton.setAttribute("aria-pressed", String(isActive));
            });
            if (lightbox.open) lightbox.close();
            renderGalleryGrid();
        });
    });

    document.getElementById("lightboxClose").addEventListener("click", () => lightbox.close());
    document.getElementById("lightboxPrev").addEventListener("click", () => moveGalleryLightbox(-1));
    document.getElementById("lightboxNext").addEventListener("click", () => moveGalleryLightbox(1));
    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) lightbox.close();
    });
    lightbox.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") moveGalleryLightbox(-1);
        if (event.key === "ArrowRight") moveGalleryLightbox(1);
    });
    renderGalleryGrid();
}

const articles = window.articles || [];
const articleCategoryLabels = {
    "understanding-construction-industry": "Understanding the Construction Industry",
    "commercial-construction-economics": "Commercial & Construction Economics",
    "future-construction": "The Future of Construction",
    "construction-africa": "Construction in Africa",
    "professional-judgment-perspectives": "Professional Judgment & Perspectives"
};

function articleCategoryText(article) {
    const keys = article.categoryKeys || (article.categoryKey ? [article.categoryKey] : []);
    return keys.map((key) => articleCategoryLabels[key]).filter(Boolean).join(" · ");
}

function fillArticleCard(template, article) {
    const card = template.content.firstElementChild.cloneNode(true);
    card.dataset.articleCategories = (article.categoryKeys || (article.categoryKey ? [article.categoryKey] : [])).join(" ");
    card.dataset.articleSearch = article.searchText || `${article.title || ""} ${article.introduction || ""} ${(article.categoryKeys || []).join(" ")}`;
    const image = card.querySelector("[data-article-image]");
    if (image) {
        if (article.featuredImage) image.src = article.featuredImage;
        else image.hidden = true;
        image.alt = article.imageAlt || "";
    }
    const category = card.querySelector("[data-article-category]");
    if (category) category.textContent = articleCategoryText(article);
    const title = card.querySelector("[data-article-title], [data-article-link-title]");
    if (title) title.textContent = article.title || "";
    const introduction = card.querySelector("[data-article-intro]");
    if (introduction) introduction.textContent = article.introduction || "";
    const date = card.querySelector("[data-article-date]");
    if (date) {
        date.textContent = article.publicationDate || "";
        if (article.publicationDate) date.dateTime = article.publicationDate;
        else date.hidden = true;
    }
    const readingTime = card.querySelector("[data-article-reading-time]");
    if (readingTime) {
        readingTime.textContent = article.readingTime ? (typeof article.readingTime === "number" ? `${article.readingTime} min read` : article.readingTime) : "";
        if (!article.readingTime) readingTime.hidden = true;
    }
    const internalUrl = `article.html?id=${encodeURIComponent(article.id)}`;
    const destination = article.reproduce ? internalUrl : (article.originalUrl || internalUrl);
    card.querySelectorAll("[data-article-link]").forEach((link) => {
        link.href = destination;
        if (destination.startsWith("https://")) {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }
    });
    return card;
}

const articleBrowser = document.querySelector("[data-article-browser]");
if (articleBrowser) {
    const articleGrid = document.getElementById("articleGrid");
    const cardTemplate = document.getElementById("articleCardTemplate");
    const featuredTemplate = document.getElementById("featuredArticleTemplate");
    const featuredMount = document.querySelector("[data-featured-article]");
    const featuredEmpty = document.querySelector("[data-no-featured]");
    const filterButtons = [...articleBrowser.querySelectorAll("[data-article-filter]")];
    const searchInput = document.getElementById("articleSearch");
    const emptyMessage = document.getElementById("articleEmpty");
    const noResultsMessage = document.getElementById("articleNoResults");
    const loadMoreButton = document.getElementById("articleLoadMore");
    const newestFirst = (left, right) => String(right.publicationDate || "").localeCompare(String(left.publicationDate || ""));
    const featuredArticles = articles.filter((article) => article.featured).sort(newestFirst);
    const archiveArticles = articles.filter((article) => !article.featured).sort(newestFirst);
    let activeArticleFilter = "all";
    let articleLimit = 6;

    if (featuredMount && featuredTemplate && featuredArticles.length) {
        featuredArticles.forEach((article) => featuredMount.append(fillArticleCard(featuredTemplate, article)));
        if (featuredEmpty) featuredEmpty.hidden = true;
    }

    function updateArticles() {
        const searchTerm = (searchInput?.value || "").trim().toLowerCase();
        const matches = (article) => {
            const keys = article.categoryKeys || (article.categoryKey ? [article.categoryKey] : []);
            const categoryMatches = activeArticleFilter === "all" || keys.includes(activeArticleFilter);
            const searchable = `${article.title || ""} ${article.introduction || ""} ${article.searchText || ""} ${keys.join(" ")}`.toLowerCase();
            return categoryMatches && (!searchTerm || searchable.includes(searchTerm));
        };

        const filteredFeatured = featuredArticles.filter(matches);
        if (featuredMount) featuredMount.hidden = featuredArticles.length > 0 && filteredFeatured.length === 0;
        const filteredArchive = archiveArticles.filter(matches);
        if (articleGrid && cardTemplate) {
            articleGrid.replaceChildren();
            filteredArchive.slice(0, articleLimit).forEach((article) => articleGrid.append(fillArticleCard(cardTemplate, article)));
        }
        const matchingCount = filteredFeatured.length + filteredArchive.length;
        if (emptyMessage) emptyMessage.hidden = articles.length > 0;
        if (noResultsMessage) noResultsMessage.hidden = articles.length === 0 || matchingCount > 0;
        if (loadMoreButton) loadMoreButton.hidden = filteredArchive.length <= articleLimit;
    }

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            activeArticleFilter = button.dataset.articleFilter || "all";
            articleLimit = 6;
            filterButtons.forEach((filterButton) => {
                const isActive = filterButton === button;
                filterButton.classList.toggle("is-active", isActive);
                filterButton.setAttribute("aria-pressed", String(isActive));
            });
            updateArticles();
        });
    });
    if (searchInput) searchInput.addEventListener("input", () => { articleLimit = 6; updateArticles(); });
    if (loadMoreButton) loadMoreButton.addEventListener("click", () => { articleLimit += 6; updateArticles(); });
    updateArticles();
}

const articleRoot = document.querySelector("[data-article-root]");
if (articleRoot) {
    const articleId = new URLSearchParams(window.location.search).get("id") || "";
    const article = articles.find((item) => String(item.id) === articleId);
    const articleContent = document.querySelector("[data-article-content]");
    const missingMessage = document.querySelector("[data-article-missing]");
    if (!article) {
        if (missingMessage) missingMessage.hidden = false;
    } else {
        articleRoot.hidden = false;
        if (missingMessage) missingMessage.hidden = true;
        if (articleContent) articleContent.hidden = false;
        articleRoot.querySelector("[data-article-category]").textContent = articleCategoryText(article);
        articleRoot.querySelector("[data-article-title]").textContent = article.title || "";
        articleRoot.querySelector("[data-article-intro]").textContent = article.introduction || "";
        const date = articleRoot.querySelector("[data-article-date]");
        date.textContent = article.publicationDate || "";
        if (article.publicationDate) date.dateTime = article.publicationDate;
        else date.hidden = true;
        const readingTime = articleRoot.querySelector("[data-article-reading-time]");
        readingTime.textContent = article.readingTime ? (typeof article.readingTime === "number" ? `${article.readingTime} min read` : article.readingTime) : "";
        if (!article.readingTime) readingTime.hidden = true;
        const platform = articleRoot.querySelector("[data-article-platform]");
        platform.textContent = article.originalPlatform || "";
        if (!article.originalPlatform) platform.hidden = true;
        const image = articleRoot.querySelector("[data-article-image]");
        if (article.featuredImage) image.src = article.featuredImage;
        else image.hidden = true;
        image.alt = article.imageAlt || "";

        const body = articleContent.querySelector("[data-article-body]");
        const paragraphs = Array.isArray(article.body) ? article.body : String(article.body || "").split(/\n\s*\n/).filter(Boolean);
        paragraphs.forEach((paragraph) => {
            const element = document.createElement("p");
            element.textContent = paragraph;
            body.append(element);
        });
        if (!paragraphs.length) body.hidden = true;

        const originalLink = articleContent.querySelector("[data-original-link]");
        if (article.originalUrl) {
            originalLink.href = article.originalUrl;
            originalLink.hidden = false;
        }
        const sourcesSection = articleContent.querySelector("[data-article-sources]");
        const sourcesList = sourcesSection.querySelector("ul");
        (article.sources || []).forEach((source) => {
            const item = document.createElement("li");
            const link = document.createElement("a");
            link.href = source.url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = source.title;
            item.append(link);
            sourcesList.append(item);
        });
        sourcesSection.hidden = !(article.sources || []).length;

        const relatedSection = articleContent.querySelector("[data-article-related]");
        const relatedMount = relatedSection.querySelector("div");
        (article.relatedIds || []).map((id) => articles.find((item) => item.id === id)).filter(Boolean).forEach((related) => {
            const link = document.createElement("a");
            link.href = `article.html?id=${encodeURIComponent(related.id)}`;
            link.textContent = related.title;
            relatedMount.append(link);
        });
        relatedSection.hidden = !(article.relatedIds || []).length;
    }
}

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
    const submitButton = contactForm.querySelector('[type="submit"]');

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

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        const isValid = Object.keys(fields).map(validateField).every(Boolean);
        if (!isValid) {
            status.textContent = "Please correct the highlighted fields.";
            const firstInvalid = contactForm.querySelector(".invalid");
            if (firstInvalid) firstInvalid.focus();
            return;
        }

        const honeypot = contactForm.querySelector('[name="_honey"]');
        if (honeypot && honeypot.value.trim()) {
            contactForm.reset();
            status.textContent = "Thank you. Your message has been sent.";
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "SENDING...";
        status.textContent = "Sending your message...";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(Object.fromEntries(new FormData(contactForm).entries()))
            });
            const result = await response.json();

            if (!response.ok || result.success === false) {
                throw new Error(result.message || "The form service did not accept the message.");
            }

            contactForm.reset();
            status.textContent = "Thank you. Your message has been sent.";
        } catch (error) {
            status.textContent = "Your message could not be sent. Please email lawrenceguya@gmail.com instead.";
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "SEND MESSAGE";
        }
    });
}
