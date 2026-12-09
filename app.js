function showToast(message, duration = 3000) {
  let toast = document.querySelector(".toast");

  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.append(toast);
  }

  toast.textContent = message;
  toast.classList.add("toast-visible");

  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove("toast-visible");
  }, duration);
}

document.querySelectorAll("[data-scroll-target]").forEach((button) => {
  button.addEventListener("click", (event) => {
    const target = document.getElementById(button.dataset.scrollTarget);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    showToast("Taking you to the booking form.");
  });
});

const bookingForm = document.querySelector(".booking-form");
bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = new FormData(bookingForm).get("name").trim();
  showToast(`Thanks, ${name}! Your booking is confirmed.`);
  bookingForm.reset();
});
