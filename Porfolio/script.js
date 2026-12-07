
/* =========================================================
   PORTFOLIO - DOSSOU MESSETO VICTOR
   JavaScript interactif et professionnel
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================================
    // 1. ELEMENTS PRINCIPAUX
    // =====================================================

    const body = document.body;
    const sidebar = document.querySelector("#sidebar");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");

    const lightBtn = document.querySelector("#lightMode");
    const darkBtn = document.querySelector("#darkMode");

    // =====================================================
    // 2. THEME CLAIR / SOMBRE
    // =====================================================

    const savedTheme = localStorage.getItem("portfolio-theme");

    function applyTheme(theme) {
        body.classList.remove("light-mode", "dark-mode");
        body.classList.add(theme + "-mode");

        document.documentElement.setAttribute("data-theme", theme);

        if (theme === "dark") {
            body.classList.add("dark-mode");
        }

        if (theme === "light") {
            body.classList.add("light-mode");
        }

        localStorage.setItem("portfolio-theme", theme);

        // Met à jour les boutons
        if (lightBtn) {
            lightBtn.classList.toggle("active", theme === "light");
        }

        if (darkBtn) {
            darkBtn.classList.toggle("active", theme === "dark");
        }
    }

    if (savedTheme) {
        applyTheme(savedTheme);
    } else {
        const prefersDark = window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches;

        applyTheme(prefersDark ? "dark" : "light");
    }

    lightBtn?.addEventListener("click", () => applyTheme("light"));
    darkBtn?.addEventListener("click", () => applyTheme("dark"));


    // =====================================================
    // 3. MENU MOBILE
    // =====================================================

    if (sidebar) {
        const menuButton = document.createElement("button");

        menuButton.className = "mobile-menu-btn";
        menuButton.id = "mobileMenuBtn";
        menuButton.setAttribute("aria-label", "Ouvrir le menu");
        menuButton.setAttribute("aria-expanded", "false");

        menuButton.innerHTML = `
            <i class="fa-solid fa-bars"></i>
        `;

        document.body.appendChild(menuButton);

        function toggleMenu() {
            const isOpen = sidebar.classList.toggle("sidebar-open");

            menuButton.setAttribute("aria-expanded", isOpen);
            menuButton.innerHTML = isOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>';
        }

        menuButton.addEventListener("click", toggleMenu);

        // Fermer le menu après un clic sur une navigation
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                sidebar.classList.remove("sidebar-open");

                menuButton.setAttribute("aria-expanded", "false");
                menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });

        // Fermer en cliquant à l'extérieur
        document.addEventListener("click", event => {
            const clickedInsideSidebar = sidebar.contains(event.target);
            const clickedMenuButton = menuButton.contains(event.target);

            if (
                sidebar.classList.contains("sidebar-open") &&
                !clickedInsideSidebar &&
                !clickedMenuButton
            ) {
                sidebar.classList.remove("sidebar-open");

                menuButton.setAttribute("aria-expanded", "false");
                menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
            }
        });
    }


    // =====================================================
    // 4. NAVIGATION ACTIVE AUTOMATIQUE
    // =====================================================

    function setActiveLink(id) {
        navLinks.forEach(link => {
            const isActive = link.getAttribute("href") === "#" + id;

            link.classList.toggle("active", isActive);
        });
    }

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setActiveLink(entry.target.id);
                    }
                });
            },
            {
                root: null,
                rootMargin: "-30% 0px -55% 0px",
                threshold: 0
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }


    // =====================================================
    // 5. ANIMATION D'APPARITION AU SCROLL
    // =====================================================

    const animationStyle = document.createElement("style");

    animationStyle.textContent = `
        .reveal {
            opacity: 0;
            transform: translateY(30px);
            transition:
                opacity 0.7s ease,
                transform 0.7s ease;
        }

        .reveal.visible {
            opacity: 1;
            transform: translateY(0);
        }

        .mobile-menu-btn {
            display: none;
            position: fixed;
            top: 20px;
            right: 20px;
            width: 48px;
            height: 48px;
            border: none;
            border-radius: 14px;
            background: #1677ff;
            color: white;
            font-size: 20px;
            cursor: pointer;
            z-index: 9999;
            box-shadow: 0 5px 20px rgba(0,0,0,0.15);
        }

        @media (max-width: 900px) {
            .mobile-menu-btn {
                display: flex;
                align-items: center;
                justify-content: center;
            }

            #sidebar {
                transform: translateX(-100%);
                transition: transform 0.35s ease;
                z-index: 9998;
            }

            #sidebar.sidebar-open {
                transform: translateX(0);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .reveal {
                opacity: 1;
                transform: none;
                transition: none;
            }
        }
    `;

    document.head.appendChild(animationStyle);

    const revealElements = document.querySelectorAll(`
        .section-title,
        .about-grid,
        .skill-card,
        .project-card,
        .timeline-card,
        .education-card,
        .learning-card,
        .cv-box,
        .contact-card
    `);

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("visible");
        });
    }


    // =====================================================
    // 6. BARRES DE COMPETENCES ANIMEES
    // =====================================================

    const progressBars = document.querySelectorAll(".progress-bar");

    progressBars.forEach(bar => {
        bar.style.width = "0%";
    });

    if ("IntersectionObserver" in window) {

        const progressObserver = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {

                        const bar = entry.target;
                        const value = bar.dataset.progress;

                        if (value !== undefined) {
                            bar.style.width = value + "%";
                        }

                        progressObserver.unobserve(bar);
                    }
                });
            },
            {
                threshold: 0.3
            }
        );

        progressBars.forEach(bar => {
            progressObserver.observe(bar);
        });

    } else {
        progressBars.forEach(bar => {
            bar.style.width = bar.dataset.progress + "%";
        });
    }


    // =====================================================
    // 7. EFFET D'ECRITURE SUR LE PROFIL
    // =====================================================

    const heroTitle = document.querySelector(".hero-text h2");

    if (heroTitle) {

        const originalText = heroTitle.textContent.trim();

        const professions = [
            "Étudiant ingénieur en informatique",
            "Passionné de développement web",
            "Intéressé par la Data Science",
            "Futur ingénieur en IA"
        ];

        let professionIndex = 0;
        let characterIndex = originalText.length;
        let deleting = false;

        // On conserve le texte original au démarrage
        heroTitle.textContent = originalText;

        function typeEffect() {

            const currentText = professions[professionIndex];

            if (deleting) {
                characterIndex--;
            } else {
                characterIndex++;
            }

            heroTitle.textContent = currentText.substring(
                0,
                characterIndex
            );

            let delay = deleting ? 40 : 75;

            if (!deleting && characterIndex === currentText.length) {
                delay = 1800;
                deleting = true;
            }

            if (deleting && characterIndex === 0) {
                deleting = false;

                professionIndex =
                    (professionIndex + 1) % professions.length;

                delay = 400;
            }

            setTimeout(typeEffect, delay);
        }

        // Démarrage après un court délai
        setTimeout(() => {
            characterIndex = 0;
            typeEffect();
        }, 2500);
    }


    // =====================================================
    // 8. BARRE DE PROGRESSION DE PAGE
    // =====================================================

    const pageProgress = document.createElement("div");

    pageProgress.id = "page-progress";

    pageProgress.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        width: 0%;
        background: linear-gradient(90deg, #1677ff, #00c6ff);
        z-index: 10000;
        transition: width 0.1s linear;
    `;

    document.body.appendChild(pageProgress);

    function updatePageProgress() {
        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage =
            scrollHeight > 0
                ? (scrollTop / scrollHeight) * 100
                : 0;

        pageProgress.style.width = percentage + "%";
    }

    window.addEventListener("scroll", updatePageProgress, {
        passive: true
    });


    // =====================================================
    // 9. BOUTON RETOUR EN HAUT
    // =====================================================

    const backToTop = document.createElement("button");

    backToTop.id = "backToTop";
    backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    backToTop.setAttribute("aria-label", "Retour en haut");

    backToTop.style.cssText = `
        position: fixed;
        bottom: 25px;
        right: 25px;
        width: 48px;
        height: 48px;
        border: none;
        border-radius: 15px;
        background: #1677ff;
        color: white;
        font-size: 18px;
        cursor: pointer;
        z-index: 1000;
        opacity: 0;
        visibility: hidden;
        transform: translateY(15px);
        transition: all 0.3s ease;
        box-shadow: 0 5px 20px rgba(22,119,255,0.25);
    `;

    document.body.appendChild(backToTop);

    window.addEventListener("scroll", () => {
        if (window.scrollY > 500) {
            backToTop.style.opacity = "1";
            backToTop.style.visibility = "visible";
            backToTop.style.transform = "translateY(0)";
        } else {
            backToTop.style.opacity = "0";
            backToTop.style.visibility = "hidden";
            backToTop.style.transform = "translateY(15px)";
        }
    }, {
        passive: true
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });


    // =====================================================
    // 10. LIENS WHATSAPP POUR LE CV
    // =====================================================

    const whatsappCV = document.querySelector("#whatsappCV");

    const whatsappContact = document.querySelector(
        '.contact-card[href*="wa.me"]'
    );

    if (whatsappCV && whatsappContact) {

        const phone = whatsappContact.href.split("/").pop();

        const message = encodeURIComponent(
            "Bonjour, je vous contacte depuis votre portfolio. " +
            "Je souhaiterais recevoir votre CV."
        );

        whatsappCV.href = `https://wa.me/${phone}?text=${message}`;
    }


    // =====================================================
    // 11. LIEN FACEBOOK POUR LA DEMANDE DE CV
    // =====================================================

    const facebookCV = document.querySelector("#facebookCV");

    const facebookContact = document.querySelector(
        '.contact-card[href*="facebook.com"]'
    );

    if (facebookCV && facebookContact) {
        facebookCV.href = facebookContact.href;
    }


    // =====================================================
    // 12. GESTION DES LIENS NON CONFIGURES
    // =====================================================

    document.querySelectorAll('a[href="#"]').forEach(link => {

        link.addEventListener("click", event => {
            event.preventDefault();

            showToast("Ce lien sera bientôt disponible.");
        });
    });


    // =====================================================
    // 13. NOTIFICATION MODERNE
    // =====================================================

    function showToast(message) {

        let toast = document.querySelector("#portfolio-toast");

        if (!toast) {

            toast = document.createElement("div");
            toast.id = "portfolio-toast";

            toast.style.cssText = `
                position: fixed;
                bottom: 90px;
                left: 50%;
                transform: translate(-50%, 20px);
                padding: 14px 22px;
                border-radius: 12px;
                background: #1e293b;
                color: white;
                font-size: 14px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
                z-index: 10001;
                text-align: center;
                max-width: 90%;
            `;

            document.body.appendChild(toast);
        }

        toast.textContent = message;
        toast.style.opacity = "1";
        toast.style.visibility = "visible";
        toast.style.transform = "translate(-50%, 0)";

        clearTimeout(toast.hideTimer);

        toast.hideTimer = setTimeout(() => {
            toast.style.opacity = "0";
            toast.style.visibility = "hidden";
            toast.style.transform = "translate(-50%, 20px)";
        }, 3000);
    }


    // =====================================================
    // 14. ANNEE AUTOMATIQUE DU FOOTER
    // =====================================================

    const footerYear = document.querySelector(".footer-bottom p");

    if (footerYear) {
        footerYear.innerHTML = footerYear.innerHTML.replace(
            /©\s*\d{4}/,
            "© " + new Date().getFullYear()
        );
    }


    // =====================================================
    // 15. ANIMATION DES CARTES AU SURVOL
    // =====================================================

    const cards = document.querySelectorAll(`
        .skill-card,
        .project-card,
        .contact-card,
        .learning-card,
        .education-card
    `);

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.style.transform = "translateY(-5px)";
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });


    // =====================================================
    // 16. ANNEE ET MESSAGE CONSOLE
    // =====================================================

    console.log(
        "%cPortfolio de DOSSOU Messèto Victor",
        "color:#1677ff;font-size:18px;font-weight:bold;"
    );

    console.log(
        "%cBienvenue dans mon portfolio !",
        "color:#00c6ff;font-size:14px;"
    );

});
