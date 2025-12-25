document.addEventListener("DOMContentLoaded", () => {
  feather.replace();
  renderCart();
  updateBadge();
});

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCart() {
  const container = document.getElementById("cartContainer");
  const totalHargaEl = document.getElementById("totalHarga");

  let cart = getCart();
  container.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    container.innerHTML = "<p>Keranjang masih kosong.</p>";
    totalHargaEl.innerHTML = "";
    updateBadge();
    return;
  }

  cart.forEach((item) => {
    const subtotal = item.harga * item.qty;
    total += subtotal;

    container.innerHTML += `
      <div class="col-12 mb-3">
        <div class="card shadow-sm">
          <div class="row g-0 align-items-center">

            <div class="col-12 col-md-3">
              <img src="${item.gambar}" class="img-fluid rounded-start">
            </div>

            <div class="col-12 col-md-6">
              <div class="card-body">
                <h5>${item.nama}</h5>
                <p>Harga: Rp ${item.harga.toLocaleString("id-ID")}</p>

                <div class="d-flex gap-2 align-items-center">
                  <button class="btn btn-outline-secondary btn-sm"
                    onclick="kurangiQty('${item.id}')">−</button>

                  <span class="fw-bold">${item.qty}</span>

                  <button class="btn btn-outline-secondary btn-sm"
                    onclick="tambahQty('${item.id}')">+</button>
                </div>
              </div>
            </div>

            <div class="subtotal col-12 col-md-3 text-md-end px-3">
              <strong>Rp ${subtotal.toLocaleString("id-ID")}</strong>
            </div>

          </div>
        </div>
      </div>
    `;
  });

  totalHargaEl.innerHTML = `
    <div class="fw-bold">
      Total Pembayaran:
      <span>Rp ${total.toLocaleString("id-ID")}</span>
    </div>
  `;

  updateBadge();
}

function tambahQty(id) {
  let cart = getCart();
  const item = cart.find((p) => p.id == id);
  if (!item) return;

  item.qty++;
  saveCart(cart);
  renderCart();
}

function kurangiQty(id) {
  let cart = getCart();
  const item = cart.find((p) => p.id == id);
  if (!item) return;

  if (item.qty > 1) {
    item.qty--;
  } else {
    cart = cart.filter((p) => p.id != id);
  }

  saveCart(cart);
  renderCart();
}

function updateBadge() {
  const badge = document.getElementById("clickBadge");
  if (!badge) return;

  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.qty, 0);

  badge.textContent = total;
}

document.addEventListener("DOMContentLoaded", () => {
  feather.replace();

  const btnTransfer = document.getElementById("btnTransfer");
  const btnTransfer2 = document.getElementById("btnTransfer2");
  const transferBank = document.getElementById("transferBank");
  const transferGerai = document.getElementById("transferGerai");

  // ================== TRANSFER BANK ==================
  btnTransfer.addEventListener("click", () => {
    transferBank.innerHTML = `
      <div class="toast-container position-fixed bottom-0 end-0 p-3">
        <div id="toastTransferBank" class="toast" role="alert" aria-live="assertive" aria-atomic="true">
          <div class="toast-body">
            <h5><strong>Pembayaran</strong></h5>
            <hr />

            <div class="cardmetode">
              <div class="card-header">Transfer Bank</div>

              <label class="bank-item">
                <input type="radio" name="bank" value="BCA" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5c/Bank_Central_Asia.svg" />
                <span>BCA</span>
              </label>

              <label class="bank-item">
                <input type="radio" name="bank" value="MANDIRI" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/a/ad/Bank_Mandiri_logo_2016.svg" />
                <span>Mandiri</span>
              </label>

              <label class="bank-item">
                <input type="radio" name="bank" value="BRI" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/9/97/Logo_BRI.png" />
                <span>BRI</span>
              </label>
            </div>

            <div class="mt-3 border-top pt-2 d-flex justify-content-end gap-2">
              <button class="btn btn-secondary btn-sm" data-bs-dismiss="toast">Kembali</button>
              <button class="btn btn-primary btn-sm">Pilih</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const toastEl = document.getElementById("toastTransferBank");
    new bootstrap.Toast(toastEl).show();
  });

  // ================== TRANSFER GERAI ==================
  btnTransfer2.addEventListener("click", () => {
    transferGerai.innerHTML = `
      <div class="toast-container position-fixed bottom-0 end-0 p-3">
        <div id="toastTransferGerai" class="toast" role="alert" aria-live="assertive" aria-atomic="true">
          <div class="toast-body">
            <h5><strong>Pembayaran</strong></h5>
            <hr />

            <div class="cardmetode">
              <div class="card-header">Transfer Gerai</div>

              <label class="gerai-item">
                <input type="radio" name="gerai" value="Alfamart" />
                <img src="https://logos-world.net/wp-content/uploads/2022/04/Alfamart-Logo-700x394.png" />
                <span>Alfamart</span>
              </label>

              <label class="gerai-item">
                <input type="radio" name="gerai" value="Indomaret" />
                <img src="https://www.linkqu.id/wp-content/uploads/2021/07/Logo-Indomaret-Linkqu-1024x1024.png.webp" />
                <span>Indomaret</span>
              </label>

              <label class="gerai-item">
                <input type="radio" name="gerai" value="Alfamidi" />
                <img src="https://alfamidi.alfamidiku.com/assets/images/logo.png" />
                <span>Alfamidi</span>
              </label>
            </div>

            <div class="mt-3 border-top pt-2 d-flex justify-content-end gap-2">
              <button class="btn btn-secondary btn-sm" data-bs-dismiss="toast">Kembali</button>
              <button class="btn btn-primary btn-sm">Pilih</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const toastEl = document.getElementById("toastTransferGerai");
    new bootstrap.Toast(toastEl).show();
  });
});
