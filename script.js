
/* =========================================
   PARTHO — PERSONAL PORTFOLIO
   JavaScript Interactions
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // 1. Scroll Reveal Animation

    const revealElements = document.querySelectorAll(
        ".hero-content, .hero-visual, .about-content, " +
        ".interest-card, .project-placeholder, .contact .container"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducedMotion && "IntersectionObserver" in window) {

        revealElements.forEach((element) => {
            element.style.opacity = "0";
            element.style.transform = "translateY(25px)";
            element.style.transition =
                "opacity 0.8s ease, transform 0.8s ease";
        });

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.style.opacity = "1";
                        entry.target.style.transform = "translateY(0)";

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach((element) => {
            revealObserver.observe(element);
        });
    }


    // 2. Active Navigation Highlight

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        navLinks.forEach((link) => {

                            const isActive =
                                link.getAttribute("href") ===
                                "#" + entry.target.id;

                            link.style.color = isActive
                                ? "var(--accent-light)"
                                : "var(--muted)";

                            link.setAttribute(
                                "aria-current",
                                isActive ? "location" : "false"
                            );

                        });

                    }

                });

            },
            {
                rootMargin: "-40% 0px -45% 0px"
            }
        );

        sections.forEach((section) => {
            sectionObserver.observe(section);
        });
    }


    // 3. Automatic Copyright Year

    const copyright = document.querySelector(
        ".footer .container p:first-child"
    );

    if (copyright) {

        copyright.textContent =
            `© ${new Date().getFullYear()} Partho. All rights reserved.`;

    }


    // 4. Smooth Navigation

    document.querySelectorAll('a[href^="#"]').forEach((link) => {

        link.addEventListener("click", (event) => {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: reducedMotion ? "auto" : "smooth",
                    block: "start"
                });

            }

        });

    });


    console.log("Partho's Portfolio is ready!");

});
