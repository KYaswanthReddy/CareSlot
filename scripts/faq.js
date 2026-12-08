import { FAQS } from "../data/faqs.js";

/**
 * Render and wire up the accessible FAQ accordion.
 */
export function setupFaqAccordion() {
  const container = document.getElementById("faq-list");
  if (!container) return;

  container.innerHTML = FAQS.map(
    (faq, index) => `
      <div class="faq-item">
        <button
          type="button"
          class="faq-trigger"
          aria-expanded="${index === 0 ? "true" : "false"}"
          aria-controls="panel-${faq.id}"
        >
          <span>${faq.question}</span>
          <span class="faq-icon" aria-hidden="true">${index === 0 ? "−" : "+"}</span>
        </button>
        <div class="faq-panel" id="panel-${faq.id}" ${index === 0 ? "" : "hidden"}>
          <p>${faq.answer}</p>
        </div>
      </div>
    `
  ).join("");

  container.addEventListener("click", (event) => {
    const trigger = event.target.closest(".faq-trigger");
    if (!trigger) return;

    const isExpanded = trigger.getAttribute("aria-expanded") === "true";
    const panel = document.getElementById(trigger.getAttribute("aria-controls"));
    const icon = trigger.querySelector(".faq-icon");

    trigger.setAttribute("aria-expanded", String(!isExpanded));
    if (panel) panel.hidden = isExpanded;
    if (icon) icon.textContent = isExpanded ? "+" : "−";
  });
}
