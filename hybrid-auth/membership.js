"use strict";
const value = location.hash.slice(1);
history.replaceState(null, "", location.pathname);
const heading = document.getElementById("heading");
const message = document.getElementById("message");
const form = document.getElementById("verify");
const result = {
  active: ["Membership verified", "Your membership was verified. You can return to the application."],
  inactive: ["Membership required", "An active paid membership in the required tier was not found."],
  denied: ["Sign-in cancelled", "The verification was not completed. Reopen the app to try again."],
  expired: ["Session expired", "Reopen the app to start a new verification."],
  error: ["Verification unavailable", "Please try again when Patreon and the verification service are available."]
};
if (/^[A-Za-z0-9_-]{43}$/.test(value)) {
  document.getElementById("ticket").value = value;
  form.hidden = false;
  message.textContent = "Sign in with the Patreon account that has your active membership.";
} else if (Object.hasOwn(result, value)) {
  [heading.textContent, message.textContent] = result[value];
}