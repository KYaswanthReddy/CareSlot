import { showToast } from "./booking.js";

/**
 * Initialize the clinic partner onboarding request modal.
 */
export function setupPartnerModal() {
  const modal = document.getElementById("partner-modal");
  const openBtn = document.getElementById("open-partner-modal-btn");
  const closeBtn = document.getElementById("close-partner-modal");
  const cancelBtn = document.getElementById("cancel-partner-btn");
  const form = document.getElementById("partner-form");

  function openModal() {
    if (!modal) return;
    modal.hidden = false;
    document.getElementById("partner-clinic-name")?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    form?.reset();
  }

  openBtn?.addEventListener("click", openModal);
  closeBtn?.addEventListener("click", closeModal);
  cancelBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const clinicName = String(formData.get("clinicName") || "").trim();
    if (!clinicName) return;

    closeModal();
    showToast(`Partner request received for ${clinicName}.`);
  });
}
