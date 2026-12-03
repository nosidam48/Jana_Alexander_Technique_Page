export const COOLDOWN_MS = 3 * 60 * 1000;
export const STORAGE_KEY = "mwlw-contact-sent";

export function blockReason({ honeypot = "", now = Date.now(), sentAt = 0 } = {}) {
  if (String(honeypot).trim() !== "") return "honeypot";
  const sent = Number(sentAt) || 0;
  if (sent > 0 && now - sent < COOLDOWN_MS) return "cooldown";
  return "";
}

function readSent() {
  try {
    return Number(localStorage.getItem(STORAGE_KEY)) || 0;
  } catch {
    return 0;
  }
}

function writeSent(now) {
  try {
    localStorage.setItem(STORAGE_KEY, String(now));
  } catch {
    // Storage can be blocked. The honeypot still stops a filled trap.
  }
}

export function boot(doc = typeof document !== "undefined" ? document : null) {
  if (!doc) return;
  const form = doc.querySelector(".contact-form");
  if (!form) return;
  const honeypot = form.querySelector("[name='_gotcha']");
  const wait = form.querySelector(".contact-wait");
  const button = form.querySelector("[type='submit']");

  const showCooldown = () => {
    const cooling = blockReason({ now: Date.now(), sentAt: readSent() }) === "cooldown";
    if (button) button.disabled = cooling;
    if (wait) wait.hidden = !cooling;
  };

  form.addEventListener("submit", (event) => {
    const reason = blockReason({
      honeypot: honeypot ? honeypot.value : "",
      now: Date.now(),
      sentAt: readSent(),
    });
    if (reason === "honeypot" || reason === "cooldown") {
      event.preventDefault();
      if (reason === "cooldown") showCooldown();
      return;
    }
    writeSent(Date.now());
  });

  showCooldown();
}

if (typeof document !== "undefined") boot();
