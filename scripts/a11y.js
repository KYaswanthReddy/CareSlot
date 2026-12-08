/**
 * Close any open modal or drawer overlays when the user presses Escape.
 */
export function setupOverlayEscapeHandler(overlayIds) {
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    for (const id of overlayIds) {
      const el = document.getElementById(id);
      if (el && !el.hidden) {
        el.hidden = true;
      }
    }
  });
}
