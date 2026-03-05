document.addEventListener("DOMContentLoaded", () => {

  const billingRows = document.getElementById("billingRows");
  const totalEl = document.getElementById("billTotalVal");
  const addInsBtn = document.getElementById("btnAddIns");
  const proceedBtn = document.getElementById("btnProceedPay");

  // =============================
  // Calculate Total
  // =============================
  function calculateTotal() {
    let total = 0;

    document.querySelectorAll(".moneyInp").forEach(input => {
      total += parseInt(input.value) || 0;
    });

    totalEl.innerText = total.toLocaleString("en-IN");
    return total;
  }

  // =============================
  // Add Row Function
  // =============================
  function addRow(type, name, price, uniqueKey) {

    // prevent duplicate
    if (document.querySelector(`[data-row="${uniqueKey}"]`)) return;

    const row = document.createElement("tr");
    row.setAttribute("data-row", uniqueKey);

    row.innerHTML = `
      <td style="border:1px solid #e6ecff;padding:10px;">${type}</td>
      <td style="border:1px solid #e6ecff;padding:10px;">${name}</td>
      <td style="border:1px solid #e6ecff;padding:10px;">
        <input type="text"
          class="moneyInp"
          value="${price}"
          readonly
          style="width:100%;padding:10px;border-radius:12px;border:1px solid #e6ecff;background:#f3f4f6;">
      </td>
    `;

    billingRows.appendChild(row);

    calculateTotal();
  }

  // =============================
  // Remove Row
  // =============================
  function removeRow(uniqueKey) {

    const row = document.querySelector(`[data-row="${uniqueKey}"]`);

    if (row) {
      row.remove();
      calculateTotal();
    }

  }

  // =============================
  // TPA Selection
  // =============================
  document.querySelectorAll(".tpa-checkbox").forEach(cb => {

    cb.addEventListener("change", function () {

      const name = this.dataset.tpaPick;
      const price = this.dataset.tpaPrice;

      const key = "tpa-" + name;

      if (this.checked) {
        addRow("TPA", name, price, key);
      } else {
        removeRow(key);
      }

    });

  });

  // =============================
  // Add Insurance Button
  // =============================
  addInsBtn.addEventListener("click", () => {

    const checked = document.querySelectorAll(".ins-checkbox:checked");

    checked.forEach(cb => {

      const name = cb.dataset.addIns;

      const key = "ins-" + name;

      addRow("Insurance", name, 15000, key);

      cb.checked = false;

    });

  });

  // =============================
  // Proceed To Payment
  // =============================
  proceedBtn.addEventListener("click", () => {

    const total = calculateTotal();

    if (total < 50000) {

      alert("Total must be at least ₹50,000");

      return;

    }

    alert("Proceeding to payment...");

    // এখানে payment page redirect করতে পারেন
    // window.location.href = "payment.html";

  });

  // =============================
  // Initial Total
  // =============================
  calculateTotal();

});