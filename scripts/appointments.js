import { loadAppointments, saveAppointments } from "./storage.js";
import { showToast } from "./booking.js";

/**
 * Manage the My Bookings drawer and appointment state.
 */
export function setupAppointmentsDrawer({ onChange } = {}) {
  const drawer = document.getElementById("appointments-drawer");
  const listEl = document.getElementById("appointments-list");
  const countBadge = document.getElementById("bookings-count");
  const openBtn = document.getElementById("open-appointments-btn");
  const closeBtn = document.getElementById("close-appointments-drawer");

  let appointments = loadAppointments();

  function render() {
    if (countBadge) {
      countBadge.textContent = String(appointments.length);
    }

    if (!listEl) return;

    if (!appointments.length) {
      listEl.innerHTML = `
        <div class="drawer-empty">
          <p>You have no upcoming CareSlot bookings yet.</p>
          <p>Select any time slot on the homepage to reserve your visit.</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = `
      ${appointments
        .map(
          (item) => `
            <article class="appointment-item" data-appointment-id="${item.id}">
              <div>
                <strong>${item.doctorName}</strong>
                <p>${item.specialty} · ${item.clinic}</p>
                <p class="appointment-time">Today at ${item.slot} (${item.mode})</p>
                <p class="appointment-patient">Patient: ${item.patientName}</p>
                ${item.notes ? `<p class="appointment-notes">Notes: ${item.notes}</p>` : ""}
              </div>
              <button
                type="button"
                class="btn btn--danger-outline btn--sm"
                data-cancel-appointment="${item.id}"
              >
                Cancel
              </button>
            </article>
          `
        )
        .join("")}
      <div class="drawer-actions">
        <button type="button" class="btn btn--ghost btn--sm" id="clear-appointments-btn">
          Clear All Bookings
        </button>
      </div>
    `;
  }

  function sync() {
    saveAppointments(appointments);
    render();
    onChange?.(appointments);
  }

  function addAppointment(appointment) {
    appointments = [appointment, ...appointments];
    sync();
  }

  function cancelAppointment(id) {
    appointments = appointments.filter((item) => item.id !== id);
    sync();
    showToast("Appointment cancelled.");
  }

  function clearAppointments() {
    appointments = [];
    sync();
    showToast("All saved bookings cleared.");
  }

  openBtn?.addEventListener("click", () => {
    if (drawer) drawer.hidden = false;
  });

  closeBtn?.addEventListener("click", () => {
    if (drawer) drawer.hidden = true;
  });

  drawer?.addEventListener("click", (event) => {
    if (event.target === drawer) {
      drawer.hidden = true;
      return;
    }
    if (event.target.closest("#clear-appointments-btn")) {
      clearAppointments();
      return;
    }
    const cancelBtn = event.target.closest("[data-cancel-appointment]");
    if (cancelBtn) {
      cancelAppointment(cancelBtn.dataset.cancelAppointment);
    }
  });

  render();

  return { addAppointment };
}
