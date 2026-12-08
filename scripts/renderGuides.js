import { CARE_GUIDES } from "../data/resources.js";

/**
 * Render preventive care guides and wire the interactive checklist modal.
 */
export function setupCareGuides(onOpenModal) {
  const grid = document.getElementById("guides-grid");
  const modal = document.getElementById("guide-modal");
  const modalCategory = document.getElementById("guide-modal-category");
  const modalTitle = document.getElementById("guide-modal-title");
  const modalBody = document.getElementById("guide-modal-body");
  const closeBtn = document.getElementById("close-guide-modal");

  if (grid) {
    grid.innerHTML = CARE_GUIDES.map(
      (guide) => `
        <article class="guide-card" data-guide-id="${guide.id}">
          <div class="guide-card__top">
            <span class="guide-card__category">${guide.category}</span>
            <span class="guide-card__time">${guide.readTime}</span>
          </div>
          <h3 class="guide-card__title">${guide.title}</h3>
          <p class="guide-card__summary">${guide.summary}</p>
          <button
            type="button"
            class="btn btn--ghost btn--sm guide-card__cta"
            data-open-guide="${guide.id}"
          >
            View Visit Checklist (${guide.checklist.length} steps) →
          </button>
        </article>
      `
    ).join("");
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
  }

  function openGuide(guideId) {
    const guide = CARE_GUIDES.find((item) => item.id === guideId);
    if (!guide || !modal || !modalBody) return;

    if (modalCategory) modalCategory.textContent = `${guide.category} · ${guide.readTime}`;
    if (modalTitle) modalTitle.textContent = guide.title;

    modalBody.innerHTML = `
      <p class="guide-modal__summary">${guide.summary}</p>
      <ul class="guide-checklist">
        ${guide.checklist
          .map(
            (step, index) => `
              <li>
                <label class="guide-check-item">
                  <input type="checkbox" id="guide-step-${guide.id}-${index}" />
                  <span>${step}</span>
                </label>
              </li>
            `
          )
          .join("")}
      </ul>
      <div class="modal-footer">
        <a class="btn btn--primary btn--sm" href="#doctors" data-guide-cta>Find Open Slots</a>
      </div>
    `;

    modal.hidden = false;
    onOpenModal?.(modal);
  }

  grid?.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-guide]");
    if (trigger) {
      openGuide(trigger.dataset.openGuide);
    }
  });

  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal || event.target.closest("[data-guide-cta]")) {
      closeModal();
    }
  });
}
