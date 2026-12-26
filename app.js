const dialog = document.querySelector("#order-dialog");
const form = document.querySelector("#order-form");
const toast = document.querySelector("#toast");
const ordersCount = document.querySelector("#orders-count");

document.querySelectorAll("[data-open-game]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    dialog.showModal();
  });
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

document.querySelector("#theme-button").addEventListener("click", (event) => {
  document.body.classList.toggle("light");
  event.currentTarget.textContent = document.body.classList.contains("light") ? "☀" : "☾";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const gameId = document.querySelector("#game-id");
  if (!gameId.checkValidity()) {
    gameId.reportValidity();
    return;
  }
  const saved = Number(localStorage.getItem("cuba-store-orders") || 0) + 1;
  localStorage.setItem("cuba-store-orders", saved);
  ordersCount.textContent = saved;
  dialog.close();
  showToast("Pedido registrado. El equipo verificará tu pago.");
  form.reset();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 3200);
}

ordersCount.textContent = localStorage.getItem("cuba-store-orders") || "0";
