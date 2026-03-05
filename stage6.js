// ===== STAGE 6 BILLING FUNCTIONALITY =====
function initStage6() {
  // Get DOM elements
  const billingRows = document.getElementById("billingRows");
  const billTotalVal = document.getElementById("billTotalVal");
  const billMsg = document.getElementById("billMsg");
  const btnAddIns = document.getElementById("btnAddIns");
  const btnProceedPay = document.getElementById("btnProceedPay");
  const tpaCheckboxes = document.querySelectorAll(".tpa-checkbox");
  const insCheckboxes = document.querySelectorAll(".ins-checkbox");

  // Insurance prices mapping
  const insurancePrices = {
    "Aditya Birla Health Insurance": 25000,
    "Care Health Insurance Ltd.": 25000,
    "ManipalCigna Health Insurance Co.": 25000,
    "Niva Bupa Health Insurance": 25000,
    "Star Health and Allied Insurance": 25000,
    "HDFC ERGO Health Insurance": 25000,
    "National Insurance Company Ltd.": 25000,
    "The New India Assurance Company Ltd.": 25000,
    "The Oriental Insurance Company Ltd.": 25000,
    "United India Insurance Company Ltd.": 25000,
    "Acko General Insurance Ltd.": 15000,
    "Bajaj General Insurance Co. Ltd.": 25000,
    "Cholamandalam MS General Insurance": 25000,
    "Go Digit General Insurance": 25000,
    "ICICI Lombard General Insurance Co": 25000,
    "IFFCO Tokio General Insurance Co": 15000,
    "Kotak Mahindra General Insurance Co": 25000,
    "Magma HDI General Insurance Co": 15000,
    "Navi General Insurance Ltd": 15000,
    "Reliance General Insurance Co": 15000,
    "Royal Sundaram General Insurance Co": 15000,
    "SBI General Insurance Co": 25000,
    "Shriram General Insurance Co": 15000,
    "Tata AIG General Insurance Co": 25000,
    "Universal Sompo General Insurance Co": 25000,
  };

  // Function to calculate total from table
  function calculateTotal() {
    let total = 0;
    const amountInputs = billingRows.querySelectorAll(".moneyInp");
    amountInputs.forEach((input) => {
      total += parseInt(input.value.replace(/,/g, "")) || 0;
    });
    return total;
  }

  // Function to update total display
  function updateTotal() {
    const total = calculateTotal();
    if (billTotalVal) {
      billTotalVal.textContent = total.toLocaleString("en-IN");
    }
    return total;
  }

  // Function to show message
  function showBillMessage(text, isSuccess) {
    if (!billMsg) return;
    billMsg.style.display = "block";
    billMsg.className = `msg ${isSuccess ? "ok" : "bad"}`;
    billMsg.textContent = text;
    setTimeout(() => {
      billMsg.style.display = "none";
    }, 3000);
  }

  // Function to check if insurance already exists in table
  function itemExists(itemName) {
    const rows = billingRows.querySelectorAll("tr");
    for (let row of rows) {
      const nameCell = row.cells[1];
      if (nameCell && nameCell.textContent.trim() === itemName) {
        return true;
      }
    }
    return false;
  }

  // Add Insurance button click handler
  if (btnAddIns) {
    btnAddIns.addEventListener("click", function () {
      const selectedIns = [];
      document.querySelectorAll(".ins-checkbox:checked").forEach((cb) => {
        selectedIns.push(cb.getAttribute("data-add-ins"));
      });

      if (selectedIns.length === 0) {
        showBillMessage("Select at least one insurance company to add.", false);
        return;
      }

      let addedCount = 0;

      selectedIns.forEach((name) => {
        if (!itemExists(name)) {
          const price = insurancePrices[name] || 25000;

          // Create new row
          const newRow = document.createElement("tr");
          newRow.innerHTML = `
            <td style="border: 1px solid #e6ecff; padding: 10px;">Insurance</td>
            <td style="border: 1px solid #e6ecff; padding: 10px;">${name}</td>
            <td style="border: 1px solid #e6ecff; padding: 10px;">
              <input type="text" class="moneyInp" readonly inputmode="none" value="${price}" 
                     style="width: 100%; padding: 10px 12px; border-radius: 12px; border: 1px solid #e6ecff; background: #f3f4f6; cursor: not-allowed; pointer-events: none;">
            </td>
          `;

          billingRows.appendChild(newRow);
          addedCount++;
        }
      });

      if (addedCount > 0) {
        updateTotal();
        showBillMessage(
          `${addedCount} insurance compan${addedCount > 1 ? "ies" : "y"} added successfully.`,
          true,
        );
      } else {
        showBillMessage("Selected companies are already in the list.", false);
      }

      // Uncheck all insurance checkboxes
      document.querySelectorAll(".ins-checkbox:checked").forEach((cb) => {
        cb.checked = false;
      });
    });
  }

  // TPA checkboxes functionality
  tpaCheckboxes.forEach((cb) => {
    // Check if this TPA already exists in the table (for initial state)
    const tpaName = cb.getAttribute("data-tpa-pick");
    if (itemExists(tpaName)) {
      cb.checked = true;
    }

    cb.addEventListener("change", function () {
      const tpaName = this.getAttribute("data-tpa-pick");
      const price = parseInt(this.getAttribute("data-tpa-price")) || 10000;

      if (this.checked) {
        // Add TPA to table if not already exists
        if (!itemExists(tpaName)) {
          const newRow = document.createElement("tr");
          newRow.innerHTML = `
            <td style="border: 1px solid #e6ecff; padding: 10px;">TPA</td>
            <td style="border: 1px solid #e6ecff; padding: 10px;">${tpaName}</td>
            <td style="border: 1px solid #e6ecff; padding: 10px;">
              <input type="text" class="moneyInp" readonly inputmode="none" value="${price}" 
                     style="width: 100%; padding: 10px 12px; border-radius: 12px; border: 1px solid #e6ecff; background: #f3f4f6; cursor: not-allowed; pointer-events: none;">
            </td>
          `;
          billingRows.appendChild(newRow);
        }
      } else {
        // Remove TPA from table
        const rows = billingRows.querySelectorAll("tr");
        for (let row of rows) {
          const nameCell = row.cells[1];
          if (nameCell && nameCell.textContent.trim() === tpaName) {
            row.remove();
            break;
          }
        }
      }

      updateTotal();
    });
  });

  // Proceed to Payment button click handler
  if (btnProceedPay) {
    btnProceedPay.addEventListener("click", function () {
      const total = calculateTotal();

      if (total < 50000) {
        showBillMessage(
          "Total bill must be at least ₹50,000. Please add more partners.",
          false,
        );
        return;
      }

      showBillMessage(
        `Proceeding to payment with total: ₹${total.toLocaleString("en-IN")}`,
        true,
      );

      // In a real app, you would move to Stage 7
      // setTimeout(() => {
      //   if (typeof showStage === 'function') {
      //     showStage(7);
      //   }
      // }, 1500);
    });
  }

  // Initial total calculation
  updateTotal();
}

// Call this when Stage 6 is shown
// Add this to your showStage function:
// if (stage === 6) {
//   setTimeout(initStage6, 100);
// }
// ===== STAGE 6 BILLING FUNCTIONALITY =====
