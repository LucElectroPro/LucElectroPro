const navToggle = document.querySelector("[data-nav-toggle]");
const navMenu = document.querySelector("[data-nav]");

if (navToggle && navMenu) {
  const closeNav = ({ restoreFocus = false } = {}) => {
    if (!navMenu.classList.contains("open")) return;
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    if (restoreFocus) navToggle.focus();
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeNav());
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav({ restoreFocus: true });
  });

  document.addEventListener("click", (event) => {
    if (
      navMenu.classList.contains("open") &&
      !navMenu.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      closeNav();
    }
  });
}

const revealItems = document.querySelectorAll("[data-reveal]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && "IntersectionObserver" in window && revealItems.length > 0) {
  document.documentElement.classList.add("js-reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

const contactForm = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");

if (contactForm) {
  const fields = contactForm.querySelectorAll("input, textarea");

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
    else el.removeAttribute("aria-describedby");
  };

  const syncAria = (el) => {
    if (!el.matches?.("input, textarea")) return;
    const invalid = CSS.supports("selector(:user-invalid)")
      ? el.matches(":user-invalid")
      : !el.validity.valid;
    el.setAttribute("aria-invalid", invalid ? "true" : "false");
    linkError(el, invalid);
  };

  fields.forEach((el) => el.setAttribute("aria-invalid", "false"));

  contactForm.addEventListener("blur", (event) => syncAria(event.target), true);
  contactForm.addEventListener("input", (event) => {
    if (event.target.getAttribute("aria-invalid") === "true") {
      syncAria(event.target);
    }
  });
  contactForm.addEventListener("invalid", (event) => syncAria(event.target), true);

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    const data = new FormData(contactForm);
    const recipient = contactForm.dataset.email || "office.elucpro@yahoo.com";
    const prefix = contactForm.dataset.subjectPrefix || "Luc Electro Pro";
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const type = String(data.get("type") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = type ? `${prefix} — ${type}` : `${prefix} — ${name}`;
    const bodyLines = [
      `Nume / Name: ${name}`,
      `Email: ${email}`,
      phone ? `Telefon / Phone: ${phone}` : null,
      type ? `Tip proiect / Project type: ${type}` : null,
      "",
      message,
    ].filter((line) => line !== null);

    const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      bodyLines.join("\n")
    )}`;

    if (formStatus) formStatus.classList.add("visible");
    window.location.href = mailtoUrl;
  });
}
