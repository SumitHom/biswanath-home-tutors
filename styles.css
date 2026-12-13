document.getElementById("year").textContent = new Date().getFullYear();

function openWhatsApp(form, errorId, heading) {
  const error = document.getElementById(errorId);
  error.textContent = "";
  if (!form.reportValidity()) return;

  const number = (window.SITE_CONFIG && window.SITE_CONFIG.whatsappNumber || "").replace(/\D/g, "");
  if (!/^[1-9]\d{9,14}$/.test(number)) {
    error.textContent = "The site owner needs to add a WhatsApp number in config.js before enquiries can be sent.";
    return;
  }

  const data = new FormData(form);
  const lines = [heading, ""];
  for (const [key, value] of data.entries()) {
    const clean = String(value).trim();
    if (clean) lines.push(key.replace(/([A-Z])/g, " $1").replace(/^./, c => c.toUpperCase()) + ": " + clean);
  }
  lines.push("", "Sent from Biswanath Home Tutors website.");
  const url = "https://wa.me/" + number + "?text=" + encodeURIComponent(lines.join("\n"));
  window.open(url, "_blank", "noopener,noreferrer");
}

document.getElementById("parent-form").addEventListener("submit", event => {
  event.preventDefault();
  openWhatsApp(event.currentTarget, "parent-error", "NEW PARENT / STUDENT ENQUIRY");
});

document.getElementById("tutor-form").addEventListener("submit", event => {
  event.preventDefault();
  openWhatsApp(event.currentTarget, "tutor-error", "NEW TUTOR REGISTRATION");
});
