// Lets any page control open the global tutor panel without importing it.
export const OPEN_TUTOR_EVENT = "wortschicht:open-tutor";

export function openTutor() {
  window.dispatchEvent(new Event(OPEN_TUTOR_EVENT));
}
