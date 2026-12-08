import { showToast } from "./booking.js";

/**
 * Handle CareSlot health updates newsletter form submission.
 */
export function setupNewsletterForm() {
  const form = document.getElementById("newsletter-form");
  const input = document.getElementById("newsletter-email");
  const feedback = document.getElementById("newsletter-feedback");
  if (!form || !input) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = input.value.trim();
    if (!email || !email.includes("@")) {
      if (feedback) feedback.textContent = "Please enter a valid email address.";
      return;
    }

    form.reset();
    if (feedback) {
      feedback.textContent = `Subscribed ${email} to weekly CareSlot availability alerts.`;
    }
    showToast("Subscribed to CareSlot updates!");
  });
}
