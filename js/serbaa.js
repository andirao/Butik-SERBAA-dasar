document.addEventListener("DOMContentLoaded", () => {
  feather.replace();
  updateBadge();
});
function addToCart(id, nama, harga, gambar) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let item = cart.find((p) => p.id === id);

  if (item) {
    item.qty += 1;
  } else {
    cart.push({ id, nama, harga, gambar, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateBadge();
}

function updateBadge() {
  const badge = document.getElementById("clickBadge");
  if (!badge) return;
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let total = cart.reduce((sum, item) => sum + item.qty, 0);

  badge.textContent = total;
}

updateBadge();
