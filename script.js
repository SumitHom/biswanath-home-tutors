document.getElementById("year").textContent = new Date().getFullYear();

const parentForm = document.getElementById("parent-form");

parentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const error = document.getElementById("parent-error");
  error.textContent = "";

  if (!parentForm.reportValidity()) return;

  const number = String(
    (window.SITE_CONFIG && window.SITE_CONFIG.whatsappNumber) || ""
  ).replace(/\\D/g, "");

  // Use the full international format, e.g. India: 91 followed by 10 digits.
  if (!/^91[6-9]\\d{9}$/.test(number)) {
    error.textContent =
      "The site owner needs to add a valid WhatsApp number in config.js (91 followed by the 10-digit mobile number).";
    return;
  }

  const data = new FormData(parentForm);
  const labels = {
    parentName: "Parent / guardian",
    phone: "Contact number",
    studentName: "Student",
    class: "Class",
    subjects: "Subjects required",
    area: "Area",
    schedule: "Preferred days / timing",
    notes: "Additional details"
  };

  const lines = [
    "HOME TUITION ENQUIRY",
    "",
    ...Array.from(data.entries())
      .filter(([, value]) => String(value).trim())
      .map(([key, value]) => `${labels[key] || key}: ${String(value).trim()}`),
    "",
    "Enquiry sent from Home Tuition by Sumit website."
  ];

  const whatsappUrl =
    "https://wa.me/" + number + "?text=" + encodeURIComponent(lines.join("\\n"));

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
