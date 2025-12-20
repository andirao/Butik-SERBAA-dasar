feather.replace();

let cart = JSON.parse(localStorage.getItem("cart")) || [];
const container = document.getElementById("cartContainer");
const totalHargaEl = document.getElementById("totalHarga");

function renderCart() {
  container.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = "<p>Keranjang masih kosong.</p>";
    totalHargaEl.innerHTML = "";
    return;
  }

  cart.forEach((item, index) => {
    const subtotal = item.harga * item.qty;
    total += subtotal;

    container.innerHTML += `
      <div class="col-12">
        <div class="card shadow-sm">
          <div class="row g-0 align-items-stretch">

            <!-- Gambar -->
            <div class="col-12 col-md-3 d-flex">
              <img
                src="${item.gambar}"
                alt="${item.nama}"
                class="img-fluid"
              >
            </div>

            <!-- Detail -->
            <div class="col-12 col-md-6">
              <div class="card-body">
                <h5 class="card-title mb-1">${item.nama}</h5>
                <p class="card-text mb-2">
                  Harga: Rp ${item.harga.toLocaleString("id-ID")}
                </p>

                <div class="d-flex align-items-center gap-2">
                  <button class="btn btn-outline-secondary btn-sm"
                          onclick="kurangiQty(${index})">−</button>

                  <span class="fw-bold">${item.qty}</span>

                  <button class="btn btn-outline-secondary btn-sm"
                          onclick="tambahQty(${index})">+</button>
                </div>
              </div>
            </div>

            <!-- Subtotal -->
            <div style="margin:15px"; "font-weight:300">
              <strong>
                Rp ${subtotal.toLocaleString("id-ID")}
              </strong>
            </div>

          </div>
        </div>
      </div>
    `;
  });

  totalHargaEl.innerHTML = `
    <div class="hargatotal">
      Total Pembayaran:
      <strong>Rp ${total.toLocaleString("id-ID")}</strong>
    </div>
  `;

  localStorage.setItem("cart", JSON.stringify(cart));
}

function tambahQty(index) {
  cart[index].qty++;
  renderCart();
}

function kurangiQty(index) {
  if (cart[index].qty > 1) {
    cart[index].qty--;
  } else {
    cart.splice(index, 1);
  }
  renderCart();
}

// render pertama kali
renderCart();
