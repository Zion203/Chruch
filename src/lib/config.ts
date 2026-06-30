// Light, client-side gate for the admin section. This is deterrence, not real
// security — the code runs in the browser, so anyone determined could read the
// PIN in the source. It simply keeps the admin out of sight for ordinary
// visitors. CHANGE THIS to your own PIN before sharing the site.

export const ADMIN_PIN = "1611";

// Where the "unlocked" flag is kept for the current tab session.
export const ADMIN_UNLOCK_KEY = "csi_stjohns_admin_ok";
