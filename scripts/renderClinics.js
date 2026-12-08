/**
 * Render verified partner clinics into the clinics directory grid.
 */
export function renderClinics(container, clinics) {
  if (!container) return;

  container.innerHTML = clinics
    .map(
      (clinic) => `
        <article class="clinic-card" data-clinic-id="${clinic.id}">
          <div class="clinic-card__header">
            <div>
              <span class="clinic-card__neighborhood">${clinic.neighborhood}</span>
              <h3 class="clinic-card__name">${clinic.name}</h3>
            </div>
            <span class="wait-pill">${clinic.waitTime}</span>
          </div>

          <p class="clinic-card__address">${clinic.address}</p>

          <dl class="clinic-card__details">
            <div>
              <dt>Hours</dt>
              <dd>${clinic.hours}</dd>
            </div>
            <div>
              <dt>Parking</dt>
              <dd>${clinic.parking}</dd>
            </div>
          </dl>

          <div class="clinic-card__footer">
            <div class="clinic-card__tags">
              ${clinic.specialties
                .map((spec) => `<span class="insurance-tag">${spec}</span>`)
                .join("")}
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-filter-clinic="${clinic.name}"
            >
              ${clinic.openSlots} open slots →
            </button>
          </div>
        </article>
      `
    )
    .join("");
}
