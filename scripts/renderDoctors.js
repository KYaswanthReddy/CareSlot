const SPECIALTY_ICONS = {
  stethoscope:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3v6a6 6 0 0 0 12 0V3M9 3H6M18 3h-3M12 15v3a3 3 0 0 0 6 0v-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="18" cy="14" r="2" stroke="currentColor" stroke-width="2"/></svg>',
  heart:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 20s-7-4.5-9-9a5.2 5.2 0 0 1 9-3.5A5.2 5.2 0 0 1 21 11c-2 4.5-9 9-9 9Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  sparkle:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  shield:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 9v6M9 12h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  bone:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17a2.5 2.5 0 1 1-2.5-4.3A2.5 2.5 0 0 1 7 10l7-7a2.5 2.5 0 1 1 4.3 2.5A2.5 2.5 0 0 1 17 7l-7 7a2.5 2.5 0 0 1-3 3Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
  mind:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="2"/><path d="M9 14c1 1.2 2 1.8 3 1.8s2-.6 3-1.8M9.5 10h.01M14.5 10h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
};

/**
 * Render specialty filter cards into the specialties grid.
 */
export function renderSpecialties(container, specialties, activeSpecialty) {
  if (!container) return;

  container.innerHTML = specialties
    .map((spec) => {
      const isActive = activeSpecialty === spec.name;
      return `
        <button
          type="button"
          class="specialty-card ${isActive ? "is-active" : ""}"
          data-specialty="${spec.name}"
          aria-pressed="${isActive}"
        >
          <span class="specialty-card__icon">${SPECIALTY_ICONS[spec.icon] || ""}</span>
          <span class="specialty-card__title">${spec.name}</span>
          <span class="specialty-card__desc">${spec.description}</span>
          <span class="specialty-card__slots">${spec.openSlots} open slots today →</span>
        </button>
      `;
    })
    .join("");
}

/**
 * Build a unique lookup key for a booked doctor slot.
 */
export function buildSlotKey(doctorId, slot) {
  return `${doctorId}::${slot}`;
}

/**
 * Render filtered doctor cards and slot pills into the doctors grid.
 */
export function renderDoctors(container, doctors, bookedKeys = new Set()) {
  if (!container) return;

  if (!doctors.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>No matching doctors found</h3>
        <p>Try clearing your search filter or choosing another medical specialty.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = doctors
    .map((doc) => {
      const nextAvailable = doc.slots.find((slot) => !bookedKeys.has(buildSlotKey(doc.id, slot)));
      const insurancesHtml = (doc.insurances || [])
        .map((plan) => `<span class="insurance-tag">${plan}</span>`)
        .join("");

      return `
        <article class="doctor-card" data-doctor-id="${doc.id}">
          <div class="doctor-card__top">
            <div class="doctor-avatar" aria-hidden="true">${doc.initials}</div>
            <div>
              <div class="doctor-card__title-row">
                <h3 class="doctor-card__name">${doc.name}</h3>
                ${doc.verified ? '<span class="verified-badge" title="Verified CareSlot Clinician">✓ Verified</span>' : ""}
              </div>
              <p class="doctor-card__spec">${doc.specialty} · ${doc.experience}</p>
              <p class="doctor-card__clinic">${doc.clinic} · ${doc.location}</p>
            </div>
          </div>

          ${doc.bio ? `<p class="doctor-card__bio">${doc.bio}</p>` : ""}

          <div class="doctor-card__meta">
            <span>★ ${doc.rating.toFixed(2)} (${doc.reviews})</span>
            <span>${doc.modes.join(" / ")}</span>
            <strong>${doc.fee} visit</strong>
          </div>

          ${
            doc.languages?.length || insurancesHtml
              ? `<div class="doctor-card__tags">
                  ${doc.languages?.length ? `<span class="lang-tag">Speaks: ${doc.languages.join(", ")}</span>` : ""}
                  ${insurancesHtml}
                </div>`
              : ""
          }

          <div class="doctor-card__slots" role="group" aria-label="Available slots for ${doc.name}">
            ${doc.slots
              .map((slot) => {
                const isBooked = bookedKeys.has(buildSlotKey(doc.id, slot));
                return `
                  <button
                    type="button"
                    class="slot-btn ${isBooked ? "is-booked" : ""}"
                    data-book-doctor="${doc.id}"
                    data-book-slot="${slot}"
                    ${isBooked ? "disabled title=\"Already in My Bookings\"" : ""}
                  >
                    ${isBooked ? `${slot} · Booked` : slot}
                  </button>
                `;
              })
              .join("")}
          </div>

          <button
            type="button"
            class="btn btn--secondary btn--sm doctor-card__cta"
            data-book-doctor="${doc.id}"
            data-book-slot="${nextAvailable || doc.slots[0]}"
            ${nextAvailable ? "" : "disabled"}
          >
            ${nextAvailable ? `Book Next Slot (${nextAvailable})` : "All Listed Slots Booked"}
          </button>
        </article>
      `;
    })
    .join("");
}
