const body = document.body;
const page = body.dataset.page;

function setActiveNav() {
    const current = document.querySelector(`[data-nav="${page}"]`);
    if (current) current.classList.add("is-current");
}

function setupMobileNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".site-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("is-open");
            toggle.setAttribute("aria-expanded", "false");
        });
    });
}

function setupRevealAnimations() {
    const items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    items.forEach((item) => observer.observe(item));
}

function setupGalleryFilter() {
    const toolbar = document.querySelector(".categories");
    if (!toolbar) return;

    const buttons = toolbar.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll(".memory-card");

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter;
            buttons.forEach((item) => item.classList.remove("is-active"));
            button.classList.add("is-active");

            cards.forEach((card) => {
                const matches = filter === "all" || card.dataset.category === filter;
                card.classList.toggle("is-hidden", !matches);
            });
        });
    });
}

function setupProgramFilter() {
    const wrap = document.querySelector(".program-filters");
    if (!wrap) return;

    const buttons = wrap.querySelectorAll("[data-program-filter]");
    const cards = document.querySelectorAll(".program-card");

    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            const filter = button.dataset.programFilter;
            buttons.forEach((item) => item.classList.remove("is-active"));
            button.classList.add("is-active");

            cards.forEach((card) => {
                const matches = filter === "all" || card.dataset.day === filter;
                card.classList.toggle("is-hidden", !matches);
            });
        });
    });
}

function setupLightbox() {
    const images = document.querySelectorAll(".memory-item");
    if (!images.length) return;

    images.forEach((image) => {
        image.addEventListener("click", () => {
            const overlay = document.createElement("div");
            overlay.className = "lightbox";
            overlay.innerHTML = `
                <div class="lightbox-dialog">
                    <button class="lightbox-close" type="button" aria-label="Close image preview">&times;</button>
                    <img src="${image.src}" alt="${image.alt}">
                </div>
            `;

            const close = () => {
                overlay.remove();
                document.body.style.overflow = "";
                document.removeEventListener("keydown", onKeydown);
            };

            const onKeydown = (event) => {
                if (event.key === "Escape") close();
            };

            overlay.addEventListener("click", (event) => {
                if (event.target === overlay || event.target.classList.contains("lightbox-close")) close();
            });

            document.body.appendChild(overlay);
            document.body.style.overflow = "hidden";
            document.addEventListener("keydown", onKeydown);
        });
    });
}

function setupParallaxMotion() {
    const hero = document.querySelector(".hero-reimagined");
    if (!hero || window.innerWidth <= 760) return;

    window.addEventListener("scroll", () => {
        const offset = window.scrollY * 0.08;
        hero.style.backgroundPosition = `center ${offset}px`;
    }, { passive: true });
}

function setupInteractivePanels() {
    const panels = document.querySelectorAll(".hero-image-card, .hero-stat-card, .page-hero-media");
    if (!panels.length || window.innerWidth <= 760) return;

    panels.forEach((panel) => {
        panel.addEventListener("mousemove", (event) => {
            const rect = panel.getBoundingClientRect();
            const x = ((event.clientX - rect.left) / rect.width - 0.5) * 6;
            const y = ((event.clientY - rect.top) / rect.height - 0.5) * -6;
            panel.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg)`;
        });

        panel.addEventListener("mouseleave", () => {
            panel.style.transform = "";
        });
    });
}

function setupCopyButtons() {
    const buttons = document.querySelectorAll("[data-copy]");
    if (!buttons.length || !navigator.clipboard) return;

    buttons.forEach((button) => {
        button.addEventListener("click", async () => {
            const original = button.textContent;
            try {
                await navigator.clipboard.writeText(button.dataset.copy);
                button.textContent = "Copied";
            } catch (_) {
                button.textContent = "Failed";
            }

            setTimeout(() => {
                button.textContent = original;
            }, 1400);
        });
    });
}

function setupContactForm() {
    const form = document.querySelector("#contact-form");
    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = form.querySelector("#name")?.value.trim() || "";
        const contact = form.querySelector("#email")?.value.trim() || "";
        const reason = form.querySelector("#reason")?.value.trim() || "General question";
        const message = form.querySelector("#message")?.value.trim() || "";

        const subject = encodeURIComponent(`EvaSUE Contact: ${reason}`);
        const body = encodeURIComponent(
            `Name: ${name}\nContact: ${contact}\nPurpose: ${reason}\n\nMessage:\n${message}`
        );

        window.location.href = `mailto:tesfatseyon69@gmail.com?subject=${subject}&body=${body}`;
    });
}

document.addEventListener("DOMContentLoaded", () => {
    setActiveNav();
    setupMobileNav();
    setupRevealAnimations();
    setupParallaxMotion();
    setupInteractivePanels();
    setupGalleryFilter();
    setupProgramFilter();
    setupLightbox();
    setupCopyButtons();
    setupContactForm();
});
