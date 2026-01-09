/* =========================
   MOBILE MENU
========================= */
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

/* =========================
   SCROLL INDICATOR
========================= */
const scrollIndicator = document.getElementById("scroll-indicator");

window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollIndicator.style.width = scrollPercent + "%";
});

/* =========================
   BACK TO TOP
========================= */
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    backToTop.style.display = window.scrollY > 300 ? "block" : "none";
});

backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* =========================
   PROJECT MODAL (FIXED & WORKING)
========================= */
const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");

function openModal(title, description, repoLink) {
    modalTitle.textContent = title;

    modalDesc.innerHTML = `
        <p style="margin-bottom: 14px;">${description}</p>
        <a href="${repoLink}"
           target="_blank"
           style="
               display: inline-block;
               margin-top: 10px;
               color: #f97316;
               font-weight: 600;
               text-decoration: none;
           ">
            🔗 View GitHub Repository
        </a>
    `;

    modal.style.display = "flex";
}

function closeModal() {
    modal.style.display = "none";
}

/* Close modal when clicking outside */
window.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});


/* =========================
   NAVBAR ACTIVE LINK ON SCROLL
========================= */
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-item");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

/* =========================
   SECTION REVEAL ON SCROLL
========================= */
const revealSections = document.querySelectorAll(".section");

const revealObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    { threshold: 0.15 }
);

revealSections.forEach(section => {
    revealObserver.observe(section);
});

/* =========================
   SKILLS BAR ANIMATE ON SCROLL
========================= */

const skillsSection = document.querySelector("#skills");

const skillsObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillsSection.classList.add("skills-visible");
            }
        });
    },
    { threshold: 0.3 }
);

if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

/* =========================
   STAGGERED SKILL BAR REVEAL
========================= */

const skillItems = document.querySelectorAll(".skill-card ul li");

skillItems.forEach((skill, index) => {
    skill.style.transitionDelay = `${index * 120}ms`;
});
