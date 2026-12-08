const STORAGE_KEY = "careslot_appointments_v1";

/**
 * Load saved CareSlot appointments from localStorage.
 */
export function loadAppointments() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Persist CareSlot appointments to localStorage.
 */
export function saveAppointments(appointments) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts.
  }
}
