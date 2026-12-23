/** Sends the visitor to the login page. AuthModal listens for this event. */
export function requireLogin() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent("AUTH_REQUIRED", {
      detail: { returnTo: window.location.pathname },
    }),
  );
}
