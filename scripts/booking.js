import { DOCTORS } from "../data/doctors.js";
import { loadAppointments } from "./storage.js";

/**
 * Show a temporary toast notification in the bottom-right corner.
 */
export function showToast(message) {
  const toast = document.getElementById("toast-banner");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

/**
 * Initialize interactive slot selection and booking confirmation modal.
 */
export function setupBookingModal({ onConfirmBooking }) {
  const modal = document.getElementById("booking-modal");
  const form = document.getElementById("booking-form");
  const summaryEl = document.getElementById("booking-doctor-summary");
  const slotsGrid = document.getElementById("modal-slots-grid");
  const slotInput = document.getElementById("booking-slot-select");
  const modeSelect = document.getElementById("booking-visit-type");
  const closeBtn = document.getElementById("close-booking-modal");
  const cancelBtn = document.getElementById("cancel-booking-btn");

  let activeDoctor = null;

  /**
   * Check whether a doctor slot is already reserved.
   */
  function isSlotReserved(doctorId, slot) {
    return loadAppointments().some(
      (item) => item.doctorId === doctorId && item.slot === slot
    );
  }

  function renderModalSlots(slots, selectedSlot) {
    slotInput.value = selectedSlot;
    slotsGrid.innerHTML = slots
      .map((slot) => {
        const reserved = activeDoctor ? isSlotReserved(activeDoctor.id, slot) : false;
        return `
          <button
            type="button"
            class="modal-slot-option ${slot === selectedSlot ? "is-selected" : ""} ${reserved ? "is-booked" : ""}"
            data-modal-slot="${slot}"
            ${reserved ? "disabled" : ""}
          >
            ${reserved ? `${slot} (Booked)` : slot}
          </button>
        `;
      })
      .join("");
  }

  function openModal(doctorId, initialSlot) {
    const doctor = DOCTORS.find((item) => item.id === doctorId);
    if (!doctor || !modal) return;
    activeDoctor = doctor;

    summaryEl.innerHTML = `
      <strong>${doctor.name}</strong>
      <span>${doctor.specialty} · ${doctor.clinic} (${doctor.fee})</span>
    `;

    modeSelect.innerHTML = doctor.modes
      .map((mode) => `<option value="${mode}">${mode} Visit</option>`)
      .join("");

    const preferredSlot =
      initialSlot && !isSlotReserved(doctor.id, initialSlot)
        ? initialSlot
        : doctor.slots.find((slot) => !isSlotReserved(doctor.id, slot)) || doctor.slots[0];

    renderModalSlots(doctor.slots, preferredSlot);
    modal.hidden = false;
    document.getElementById("patient-name")?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    form?.reset();
    activeDoctor = null;
  }

  document.addEventListener("click", (event) => {
    const bookTrigger = event.target.closest("[data-book-doctor]");
    if (bookTrigger) {
      openModal(bookTrigger.dataset.bookDoctor, bookTrigger.dataset.bookSlot);
      return;
    }

    const slotOption = event.target.closest("[data-modal-slot]");
    if (slotOption && activeDoctor) {
      renderModalSlots(activeDoctor.slots, slotOption.dataset.modalSlot);
    }
  });

  closeBtn?.addEventListener("click", closeModal);
  cancelBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!activeDoctor) return;

    const formData = new FormData(form);
    const chosenSlot = String(formData.get("slot") || "");
    if (isSlotReserved(activeDoctor.id, chosenSlot)) {
      showToast(`Slot ${chosenSlot} with ${activeDoctor.name} is already booked.`);
      return;
    }

    const appointment = {
      id: `${activeDoctor.id}-${Date.now()}`,
      doctorId: activeDoctor.id,
      doctorName: activeDoctor.name,
      specialty: activeDoctor.specialty,
      clinic: activeDoctor.clinic,
      slot: chosenSlot,
      mode: formData.get("mode"),
      patientName: String(formData.get("patientName") || "").trim(),
      contact: String(formData.get("contact") || "").trim(),
      notes: String(formData.get("notes") || "").trim(),
      createdAt: new Date().toISOString(),
    };

    onConfirmBooking(appointment);
    closeModal();
    showToast(`Confirmed ${appointment.slot} with ${appointment.doctorName}`);
  });
}
