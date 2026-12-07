/* =====================================================
   HEADER: scrolled state
===================================================== */

const header = document.getElementById("header");

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 8);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

/* =====================================================
   MOBILE NAVIGATION
===================================================== */

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

const setMenu = open => {
  nav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
};

menuToggle.addEventListener("click", () => {
  setMenu(!nav.classList.contains("open"));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

document.addEventListener("click", event => {
  if (nav.classList.contains("open") && !nav.contains(event.target) && !menuToggle.contains(event.target)) {
    setMenu(false);
  }
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => setMenu(false));
});

/* =====================================================
   ACTIVE NAV LINK
===================================================== */

const navLinks = [...nav.querySelectorAll("a:not(.nav-cta)")];
const sections = navLinks
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

sections.forEach(section => sectionObserver.observe(section));

/* =====================================================
   DARK / LIGHT MODE
   (initial class is set inline in <body> to avoid a flash)
===================================================== */

const themeToggle = document.getElementById("themeToggle");

const updateThemeToggle = () => {
  const isDark = document.body.classList.contains("dark");
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.setAttribute("aria-pressed", String(isDark));
};

updateThemeToggle();

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("kwickbox-theme", isDark ? "dark" : "light");
  updateThemeToggle();
});

/* =====================================================
   PROJECT FILTERS
===================================================== */

const filters = document.querySelectorAll(".filter");
const projectsGrid = document.querySelector(".projects-grid");
const projectCards = document.querySelectorAll(".project-card");
const filterEmpty = document.getElementById("filterEmpty");

filters.forEach(filter => {
  filter.addEventListener("click", () => {
    filters.forEach(button => {
      const isActive = button === filter;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    const selected = filter.dataset.filter;
    let firstVisible = null;

    projectCards.forEach(card => {
      const hidden = selected !== "all" && card.dataset.category !== selected;
      card.classList.toggle("hidden", hidden);
      card.classList.remove("is-first");
      if (!hidden && !firstVisible) firstVisible = card;
    });

    if (firstVisible) firstVisible.classList.add("is-first");
    projectsGrid.classList.toggle("is-filtered", selected !== "all");
    filterEmpty.hidden = Boolean(firstVisible);
  });
});

/* =====================================================
   CONTACT FORM
===================================================== */

const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");
const submitButton = contactForm.querySelector(".submit-btn");
const submitLabel = submitButton.querySelector(".btn-label");

document.querySelectorAll("[data-focus-target]").forEach(button => {
  button.addEventListener("click", () => {
    const target = document.querySelector(button.dataset.focusTarget);
    if (!target) return;

    target.scrollIntoView({ behavior: "smooth", block: "center" });
    target.classList.remove("is-highlight");
    void target.offsetWidth;
    target.classList.add("is-highlight");
    window.setTimeout(() => target.classList.remove("is-highlight"), 1600);

    const firstField = target.querySelector("input:not([tabindex='-1']), textarea");
    if (firstField) firstField.focus({ preventScroll: true });
  });
});

const showFormStatus = (text, isError = false) => {
  formSuccess.textContent = text;
  formSuccess.classList.toggle("is-error", isError);
};

contactForm.addEventListener("submit", async event => {
  event.preventDefault();
  showFormStatus("");
  submitButton.disabled = true;
  submitLabel.textContent = "Sending…";

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { "X-Requested-With": "XMLHttpRequest" }
    });
    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      showFormStatus(
        result.error ||
          (response.status === 403
            ? "Your session expired. Please refresh the page and try again."
            : "Something went wrong on our side. Please email adeoyeridwan073@gmail.com instead."),
        true
      );
      return;
    }

    showFormStatus(result.message);
    contactForm.reset();
  } catch {
    showFormStatus("Couldn't reach the server. Please try again later.", true);
  } finally {
    submitButton.disabled = false;
    submitLabel.textContent = "Send message";
  }
});

/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

const staggerGroups = [".skills-grid", ".process-grid", ".principles", ".services-list", ".projects-grid"];

staggerGroups.forEach(selector => {
  document.querySelectorAll(`${selector} > *`).forEach((el, i) => {
    el.style.setProperty("--delay", `${Math.min(i, 6) * 70}ms`);
  });
});

document
  .querySelectorAll(
    ".section-heading, .about-body, .skill-card, .project-card, .service-row, .process-step, .contact-info, .contact-form"
  )
  .forEach(element => {
    element.classList.add("reveal");
    revealObserver.observe(element);

    // Once revealed, drop the reveal classes so hover transitions aren't delayed.
    element.addEventListener("transitionend", function cleanup(event) {
      if (event.target !== element || event.propertyName !== "opacity") return;
      element.classList.remove("reveal", "visible");
      element.style.removeProperty("--delay");
      element.removeEventListener("transitionend", cleanup);
    });
  });

/* =====================================================
   CURRENT YEAR
===================================================== */

document.getElementById("year").textContent = new Date().getFullYear();
