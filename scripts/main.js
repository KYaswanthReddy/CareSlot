import { SPECIALTIES } from "../data/specialties.js";
import { DOCTORS } from "../data/doctors.js";
import { CLINICS } from "../data/clinics.js";
import { TESTIMONIALS } from "../data/testimonials.js";
import { renderSpecialties, renderDoctors, buildSlotKey } from "./renderDoctors.js";
import { renderClinics } from "./renderClinics.js";
import { setupCareGuides } from "./renderGuides.js";
import { setupPartnerModal } from "./partnerModal.js";
import { loadAppointments } from "./storage.js";
import { filterDoctors } from "./filters.js";
import { setupBookingModal } from "./booking.js";
import { setupAppointmentsDrawer } from "./appointments.js";
import { setupFaqAccordion } from "./faq.js";
import { setupNewsletterForm } from "./newsletter.js";

const state = {
  query: "",
  specialty: "all",
  mode: "all",
  sortBy: "rating",
};

function setupMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-nav-drawer");
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    toggleBtn.setAttribute("aria-expanded", String(!isOpen));
    drawer.hidden = isOpen;
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggleBtn.setAttribute("aria-expanded", "false");
      drawer.hidden = true;
    });
  });
}

function updateDirectory() {
  const specialtiesGrid = document.getElementById("specialties-grid");
  const doctorsGrid = document.getElementById("doctors-grid");
  const countEl = document.getElementById("doctors-result-count");
  const specialtySelect = document.getElementById("doctor-specialty-select");
  const modeSelect = document.getElementById("doctor-mode-select");
  const sortSelect = document.getElementById("doctor-sort-select");
  const searchInput = document.getElementById("doctor-search-input");
  const quickPills = document.getElementById("quick-filter-pills");

  if (specialtySelect && specialtySelect.value !== state.specialty) {
    specialtySelect.value = state.specialty;
  }
  if (modeSelect && modeSelect.value !== state.mode) {
    modeSelect.value = state.mode;
  }
  if (sortSelect && sortSelect.value !== state.sortBy) {
    sortSelect.value = state.sortBy;
  }
  if (searchInput && searchInput.value !== state.query) {
    searchInput.value = state.query;
  }

  quickPills?.querySelectorAll(".filter-pill").forEach((pill) => {
    const quickQuery = pill.dataset.quickFilter;
    const quickMode = pill.dataset.quickMode;
    const isAllPill = quickQuery === "" && !quickMode;
    const isActive = isAllPill
      ? !state.query && state.mode === "all" && state.specialty === "all"
      : (quickQuery && state.query.toLowerCase() === quickQuery.toLowerCase()) ||
        (quickMode && state.mode === quickMode);
    pill.classList.toggle("is-active", Boolean(isActive));
  });

  const bookedKeys = new Set(
    loadAppointments().map((item) => buildSlotKey(item.doctorId, item.slot))
  );
  const filtered = filterDoctors(DOCTORS, state);
  renderSpecialties(specialtiesGrid, SPECIALTIES, state.specialty);
  renderDoctors(doctorsGrid, filtered, bookedKeys);

  if (countEl) {
    const label = state.specialty === "all" ? "all specialties" : state.specialty;
    const modeLabel = state.mode === "all" ? "" : ` · ${state.mode}`;
    countEl.textContent = `Showing ${filtered.length} clinician${
      filtered.length === 1 ? "" : "s"
    } in ${label}${modeLabel}.`;
  }
}

function setupFiltering() {
  const heroForm = document.getElementById("hero-search-form");
  const heroQuery = document.getElementById("hero-query");
  const heroSpecialty = document.getElementById("hero-specialty");
  const searchInput = document.getElementById("doctor-search-input");
  const specialtySelect = document.getElementById("doctor-specialty-select");
  const modeSelect = document.getElementById("doctor-mode-select");
  const sortSelect = document.getElementById("doctor-sort-select");
  const quickPills = document.getElementById("quick-filter-pills");
  const resetBtn = document.getElementById("reset-filters-btn");
  const specialtiesGrid = document.getElementById("specialties-grid");

  heroForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    state.query = heroQuery?.value || "";
    state.specialty = heroSpecialty?.value || "all";
    updateDirectory();
    document.getElementById("doctors")?.scrollIntoView({ behavior: "smooth" });
  });

  searchInput?.addEventListener("input", (event) => {
    state.query = event.target.value;
    updateDirectory();
  });

  specialtySelect?.addEventListener("change", (event) => {
    state.specialty = event.target.value;
    updateDirectory();
  });

  modeSelect?.addEventListener("change", (event) => {
    state.mode = event.target.value;
    updateDirectory();
  });

  sortSelect?.addEventListener("change", (event) => {
    state.sortBy = event.target.value;
    updateDirectory();
  });

  quickPills?.addEventListener("click", (event) => {
    const pill = event.target.closest(".filter-pill");
    if (!pill) return;
    if (pill.dataset.quickMode) {
      state.mode = state.mode === pill.dataset.quickMode ? "all" : pill.dataset.quickMode;
    } else if (pill.dataset.quickFilter !== undefined) {
      const next = pill.dataset.quickFilter;
      if (!next) {
        state.query = "";
        state.specialty = "all";
        state.mode = "all";
      } else {
        state.query = state.query.toLowerCase() === next.toLowerCase() ? "" : next;
      }
    }
    updateDirectory();
  });

  specialtiesGrid?.addEventListener("click", (event) => {
    const card = event.target.closest("[data-specialty]");
    if (!card) return;
    const chosen = card.dataset.specialty;
    state.specialty = state.specialty === chosen ? "all" : chosen;
    updateDirectory();
    document.getElementById("doctors")?.scrollIntoView({ behavior: "smooth" });
  });

  const clinicsGrid = document.getElementById("clinics-grid");
  clinicsGrid?.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-filter-clinic]");
    if (!trigger) return;
    state.query = trigger.dataset.filterClinic;
    state.specialty = "all";
    state.mode = "all";
    updateDirectory();
    document.getElementById("doctors")?.scrollIntoView({ behavior: "smooth" });
  });

  resetBtn?.addEventListener("click", () => {
    state.query = "";
    state.specialty = "all";
    state.mode = "all";
    state.sortBy = "rating";
    updateDirectory();
  });
}

function renderTestimonials() {
  const container = document.getElementById("testimonials-grid");
  if (!container) return;

  container.innerHTML = TESTIMONIALS.map(
    (item) => `
      <article class="testimonial-card">
        <div>
          <p class="testimonial-stars" aria-label="${item.rating} out of 5 stars">${"★".repeat(item.rating)}</p>
          <p class="testimonial-quote">"${item.quote}"</p>
        </div>
        <div class="testimonial-author">
          <strong>${item.author}</strong>
          <span>${item.context}</span>
        </div>
      </article>
    `
  ).join("");
}

function setupHeroPreviewCard() {
  const slotsContainer = document.getElementById("hero-card-slots");
  const reserveBtn = document.getElementById("hero-reserve-btn");
  if (!slotsContainer || !reserveBtn) return;

  slotsContainer.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-hero-slot]");
    if (!chip) return;
    const chosenSlot = chip.dataset.heroSlot;

    slotsContainer.querySelectorAll("[data-hero-slot]").forEach((btn) => {
      btn.classList.toggle("slot-chip--active", btn === chip);
    });

    reserveBtn.dataset.bookSlot = chosenSlot;
    reserveBtn.textContent = `Reserve ${chosenSlot}`;
  });
}

function setupEscapeHandler() {
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const bookingModal = document.getElementById("booking-modal");
    const appointmentsDrawer = document.getElementById("appointments-drawer");
    if (bookingModal && !bookingModal.hidden) bookingModal.hidden = true;
    if (appointmentsDrawer && !appointmentsDrawer.hidden) appointmentsDrawer.hidden = true;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  setupHeroPreviewCard();
  setupFiltering();
  setupEscapeHandler();
  updateDirectory();
  renderClinics(document.getElementById("clinics-grid"), CLINICS);
  setupCareGuides();
  setupPartnerModal();
  renderTestimonials();
  setupFaqAccordion();
  setupNewsletterForm();

  const { addAppointment } = setupAppointmentsDrawer({
    onChange: () => updateDirectory(),
  });
  setupBookingModal({ onConfirmBooking: addAppointment });
});
