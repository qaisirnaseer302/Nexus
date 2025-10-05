
export function loadEvents() {
  try { return JSON.parse(localStorage.getItem("nexus_events")||"[]"); } catch(e){ return []; }
}
export function saveEvents(events) {
  localStorage.setItem("nexus_events", JSON.stringify(events));
}
