document.addEventListener("DOMContentLoaded", () => {
  feather.replace();

  const buttons = document.querySelectorAll(".shoppingButton");
  const badge = document.getElementById("clickBadge");

  let count = 0;
  badge.textContent = count;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      count++;
      badge.textContent = count;
      localStorage.setItem("cartCount", count);
    });
  });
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
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("clickBadge").textContent = total;
}

updateBadge();
