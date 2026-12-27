/**
 * main.js — Entry point. Initialises navigation, scroll animations,
 * skill icon fallbacks, and Netlify Forms submission.
 */

import { initNav } from "./nav.js";
import { initScroll } from "./scroll.js";

// ── Skill Icon Fallback Handler ──────────────────────────────────────────────
function initSkillIconFallbacks() {
  document.querySelectorAll(".skill-item img").forEach((img) => {
    const showFallback = () => {
      img.style.display = "none";
      const fallback = img.nextElementSibling;
      if (fallback && fallback.classList.contains("skill-icon-fallback")) {
        fallback.style.display = "flex";
      }
    };

    img.addEventListener("error", showFallback, { once: true });

    // Handle images that already failed to load before JS ran
    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    }
  });
}

// ── Contact Form Handler (Netlify Forms via fetch) ───────────────────────────
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const statusEl = document.getElementById("contact-form-status");
  const submitBtn = document.getElementById("contact-submit-btn");

  const showStatus = (type, message) => {
    if (!statusEl) return;
    statusEl.className = `contact-form-status is-${type}`;
    statusEl.textContent = message;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const firstName =
      document.getElementById("contact-first-name")?.value.trim() || "";
    const email =
      document.getElementById("contact-email-input")?.value.trim() || "";
    const message =
      document.getElementById("contact-message-input")?.value.trim() || "";

    if (!firstName || !email || !message) {
      showStatus("error", "Please fill in all required fields.");
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "SENDING...";
    }

    try {
      const formData = new FormData(form);
      if (!formData.has("form-name")) {
        formData.set("form-name", form.getAttribute("name") || "contact");
      }

      const encoded = new URLSearchParams();
      formData.forEach((value, key) => {
        encoded.append(key, String(value));
      });

      const response = await fetch(form.getAttribute("action") || "/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded.toString(),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      showStatus(
        "success",
        `Thank you, ${firstName}! Your message has been sent. I will get back to you soon.`,
      );
      form.reset();
    } catch {
      showStatus(
        "error",
        "Sorry, your message could not be sent right now. Please email me directly at asifaafzal39@gmail.com.",
      );
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "SEND MESSAGE";
      }
    }
  });
}

// ── Init ─────────────────────────────────────────────────────────────────────
function initApp() {
  initSkillIconFallbacks();
  initContactForm();
  initNav();
  initScroll();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
