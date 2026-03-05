// Insurance and TPA Lists
const INS = [
    "Aditya Birla Health Insurance",
    "Care Health Insurance Ltd.",
    "ManipalCigna Health Insurance Co.",
    "Niva Bupa Health Insurance",
    "Star Health and Allied Insurance",
    "HDFC ERGO Health Insurance",
    "National Insurance Company Ltd.",
    "The New India Assurance Company Ltd.",
    "The Oriental Insurance Company Ltd.",
    "United India Insurance Company Ltd.",
    "Acko General Insurance Ltd.",
    "Bajaj General Insurance Co. Ltd.",
    "Cholamandalam MS General Insurance",
    "Go Digit General Insurance",
    "ICICI Lombard General Insurance Co",
    "IFFCO Tokio General Insurance Co",
    "Kotak Mahindra General Insurance Co",
    "Magma HDI General Insurance Co",
    "Navi General Insurance Ltd",
    "Reliance General Insurance Co",
    "Royal Sundaram General Insurance Co",
    "SBI General Insurance Co",
    "Shriram General Insurance Co",
    "Tata AIG General Insurance Co",
    "Universal Sompo General Insurance Co",
];

const TPAS = [
    "MDIndia Healthcare Insurance TPA",
    "Family Health Plan (FHPL)",
    "Vidal Health Insurance TPA",
    "Paramount Health Services & Insurance TPA",
    "Health India TPA",
    "Raksha Health Insurance TPA",
    "East West Assist Insurance TPA",
    "Medi Assist Insurance TPA",
    "Heritage Health Insurance TPA",
    "Good Health Insurance TPA",
    "Park Mediclaim TPA",
    "Medsave Health Insurance TPA",
];

// Package Definitions
const PKG = {
    gov: {
        name: "Government Network",
        insurers: [
            "National Insurance Company Ltd.",
            "The New India Assurance Company Ltd.",
            "The Oriental Insurance Company Ltd.",
            "United India Insurance Company Ltd.",
            "SBI General Insurance Co",
        ],
        tpas: [
            "MDIndia Healthcare Insurance TPA",
            "Family Health Plan (FHPL)",
            "Medi Assist Insurance TPA",
            "Vidal Health Insurance TPA",
        ],
    },
    quick: {
        name: "Quick Network",
        insurers: [
            "Aditya Birla Health Insurance",
            "Care Health Insurance Ltd.",
            "ManipalCigna Health Insurance Co.",
            "Niva Bupa Health Insurance",
            "Star Health and Allied Insurance",
            "HDFC ERGO Health Insurance",
            "Acko General Insurance Ltd.",
            "Bajaj General Insurance Co. Ltd.",
            "Cholamandalam MS General Insurance",
            "Go Digit General Insurance",
            "ICICI Lombard General Insurance Co",
        ],
        tpas: [
            "MDIndia Healthcare Insurance TPA",
            "Family Health Plan (FHPL)",
            "Paramount Health Services & Insurance TPA",
            "Vidal Health Insurance TPA",
            "Health India TPA",
            "Raksha Health Insurance TPA",
            "Medi Assist Insurance TPA",
        ],
    },
    combo: {
        name: "Complete Network",
        insurers: Array.from(
            new Set([
                "National Insurance Company Ltd.",
                "The New India Assurance Company Ltd.",
                "The Oriental Insurance Company Ltd.",
                "United India Insurance Company Ltd.",
                "SBI General Insurance Co",
                "Aditya Birla Health Insurance",
                "Care Health Insurance Ltd.",
                "ManipalCigna Health Insurance Co.",
                "Niva Bupa Health Insurance",
                "Star Health and Allied Insurance",
                "HDFC ERGO Health Insurance",
                "Acko General Insurance Ltd.",
                "Bajaj General Insurance Co. Ltd.",
                "Cholamandalam MS General Insurance",
                "Go Digit General Insurance",
                "ICICI Lombard General Insurance Co",
            ]),
        ),
        tpas: Array.from(
            new Set([
                "MDIndia Healthcare Insurance TPA",
                "Family Health Plan (FHPL)",
                "Medi Assist Insurance TPA",
                "Vidal Health Insurance TPA",
                "Paramount Health Services & Insurance TPA",
                "Health India TPA",
                "Raksha Health Insurance TPA",
            ]),
        ),
    },
};

// Stage 4 State
let selectedCurrent = new Set();
let selectedPartnerIns = new Set();
let selectedPartnerTPA = new Set();
let blacklistedCount = 0;
let blacklistedNames = [];

// Stage 4 DOM Elements
let currentBtn, currentDrop, currentSearch, currentList, currentTags, currentHidden;
let partnerInsWrap, partnerTPAWrap, blCount, blWrap, portalMsg;

// Helper Functions
function showMessage(text, isSuccess) {
    if (portalMsg) {
        portalMsg.innerHTML = `<div class="msg ${isSuccess ? "msg-ok" : "msg-bad"}">${escapeHtml(text)}</div>`;
        setTimeout(() => {
            portalMsg.innerHTML = "";
        }, 3000);
    }
}

// Render Current Panelled Tags
function renderCurrentTags() {
    if (!currentTags || !currentBtn) return;
    const arr = Array.from(selectedCurrent);
    currentTags.innerHTML = arr
        .map(
            (n) =>
                `<span class="s4Tag">${escapeHtml(n)}<button type="button" data-x="${escapeHtml(n)}">×</button></span>`,
        )
        .join("");

    currentTags.querySelectorAll("button[data-x]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            selectedCurrent.delete(btn.getAttribute("data-x"));
            updateCurrentHidden();
            renderCurrentTags();
            renderCurrentList(currentSearch.value);
            syncPartnerInsuranceDisable();
        });
    });

    currentBtn.querySelector("span").textContent = arr.length
        ? `${arr.length} selected`
        : "Click to show list";
}

// Render Current Panelled List
function renderCurrentList(filter) {
    if (!currentList) return;
    const q = (filter || "").toLowerCase().trim();
    const available = INS.filter((n) => !selectedCurrent.has(n)).filter(
        (n) => !q || n.toLowerCase().includes(q),
    );

    if (available.length === 0) {
        currentList.innerHTML =
            '<div class="s4Item" style="opacity:.7;cursor:default">No more companies to add</div>';
        return;
    }

    currentList.innerHTML = available
        .map(
            (n) =>
                `<div class="s4Item" data-v="${escapeHtml(n)}">${escapeHtml(n)}</div>`,
        )
        .join("");

    currentList.querySelectorAll("[data-v]").forEach((el) => {
        el.addEventListener("click", () => {
            selectedCurrent.add(el.getAttribute("data-v"));
            updateCurrentHidden();
            renderCurrentTags();
            renderCurrentList(currentSearch.value);
            syncPartnerInsuranceDisable();
            if (currentDrop) currentDrop.classList.remove("show");
        });
    });
}

// Update hidden input
function updateCurrentHidden() {
    if (currentHidden) {
        currentHidden.value = JSON.stringify(Array.from(selectedCurrent));
    }
}

// Sync Partner Insurance (disable if already in current)
function syncPartnerInsuranceDisable() {
    if (!partnerInsWrap) return;
    const checkboxes = partnerInsWrap.querySelectorAll(
        'input[type="checkbox"]',
    );
    checkboxes.forEach((cb) => {
        if (selectedCurrent.has(cb.value)) {
            cb.disabled = true;
            cb.checked = false;
        } else {
            cb.disabled = false;
        }
    });
}

// Render Partner Insurance Checkboxes
function renderPartnerInsurance() {
    if (!partnerInsWrap) return;
    partnerInsWrap.innerHTML = INS.map(
        (n) =>
            `<label>
            <input type="checkbox" value="${escapeHtml(n)}" ${selectedPartnerIns.has(n) ? "checked" : ""}>
            <span>${escapeHtml(n)}</span>
          </label>`,
    ).join("");

    partnerInsWrap
        .querySelectorAll('input[type="checkbox"]')
        .forEach((cb) => {
            cb.addEventListener("change", (e) => {
                if (e.target.checked) {
                    selectedPartnerIns.add(e.target.value);
                } else {
                    selectedPartnerIns.delete(e.target.value);
                }
            });
        });

    syncPartnerInsuranceDisable();
}

// Render Partner TPA Checkboxes
function renderPartnerTPA() {
    if (!partnerTPAWrap) return;
    partnerTPAWrap.innerHTML = TPAS.map(
        (n) =>
            `<label>
            <input type="checkbox" value="${escapeHtml(n)}" ${selectedPartnerTPA.has(n) ? "checked" : ""}>
            <span>${escapeHtml(n)}</span>
          </label>`,
    ).join("");

    partnerTPAWrap
        .querySelectorAll('input[type="checkbox"]')
        .forEach((cb) => {
            cb.addEventListener("change", (e) => {
                if (e.target.checked) {
                    selectedPartnerTPA.add(e.target.value);
                } else {
                    selectedPartnerTPA.delete(e.target.value);
                }
            });
        });
}

// Render Blacklist Fields
function renderBlacklist(count) {
    if (!blWrap) return;
    const n = Math.max(0, parseInt(count) || 0);
    blacklistedCount = n;

    if (n === 0) {
        blWrap.innerHTML = "";
        blacklistedNames = [];
        return;
    }

    // Ensure blacklistedNames array size matches
    while (blacklistedNames.length < n) blacklistedNames.push("");
    while (blacklistedNames.length > n) blacklistedNames.pop();

    let html = `
        <div class="card" style="margin-top:10px; padding: 16px; border-radius: 14px; border: 1px solid var(--line);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                <div>
                    <div style="font-weight:950; margin-bottom:2px;">Enter blacklisted insurance company names</div>
                    <div class="sub" style="color: var(--muted); font-weight: 800; font-size: 13px;">Select exactly <b>${n}</b> companies from the list below</div>
                </div>
                <div class="sub" style="color: var(--muted); font-weight: 800; font-size: 13px;" id="s4BlCountHint">${blacklistedNames.filter(Boolean).length} / ${n} selected</div>
            </div>
    `;

    for (let i = 0; i < n; i++) {
        html += `
            <div class="mb-3">
                <label class="form-label">Blacklisted Company ${i + 1}</label>
                <select class="form-select" data-bl-index="${i}">
                    <option value="">Select insurance company</option>
                    ${INS.map((ins) => `<option value="${escapeHtml(ins)}" ${blacklistedNames[i] === ins ? "selected" : ""}>${escapeHtml(ins)}</option>`).join("")}
                </select>
            </div>
        `;
    }

    html += "</div>";
    blWrap.innerHTML = html;

    // Add event listeners to selects
    blWrap.querySelectorAll("select[data-bl-index]").forEach((select) => {
        select.addEventListener("change", (e) => {
            const index = parseInt(e.target.getAttribute("data-bl-index"));
            blacklistedNames[index] = e.target.value;
            const hint = document.getElementById("s4BlCountHint");
            if (hint) {
                hint.textContent = `${blacklistedNames.filter(Boolean).length} / ${blacklistedCount} selected`;
            }
        });
    });
}

// Apply Package
function applyPackage(pkg) {
    // Clear existing partner selections
    selectedPartnerIns.clear();
    selectedPartnerTPA.clear();

    // Add package insurers (that are not in current panelled)
    pkg.insurers.forEach((ins) => {
        if (!selectedCurrent.has(ins)) {
            selectedPartnerIns.add(ins);
        }
    });

    // Add package TPAs
    pkg.tpas.forEach((tpa) => {
        selectedPartnerTPA.add(tpa);
    });

    // Update UI
    renderPartnerInsurance();
    renderPartnerTPA();

    // Show message
    showMessage(
        `Package applied: ${pkg.name}. You can still add or remove partners before submitting.`,
        true,
    );
}

// Initialize Stage 4
function initStage4() {
    currentBtn = document.getElementById("s4CurrentBtn");
    currentDrop = document.getElementById("s4CurrentDrop");
    currentSearch = document.getElementById("s4CurrentSearch");
    currentList = document.getElementById("s4CurrentList");
    currentTags = document.getElementById("s4CurrentTags");
    currentHidden = document.getElementById("s4_current_panelled");
    partnerInsWrap = document.getElementById("s4PartnerInsurance");
    partnerTPAWrap = document.getElementById("s4PartnerTPA");
    blCount = document.getElementById("s4_bl_count");
    blWrap = document.getElementById("blWrap");
    portalMsg = document.getElementById("portalMsg");
    
    selectedCurrent = new Set();
    selectedPartnerIns = new Set();
    selectedPartnerTPA = new Set();
    blacklistedCount = 0;
    blacklistedNames = [];
    
    renderPartnerInsurance();
    renderPartnerTPA();
    renderCurrentTags();
    renderCurrentList("");
    
    if (currentBtn && currentDrop) {
        currentBtn.addEventListener("click", () => {
            currentDrop.classList.toggle("show");
            if (currentDrop.classList.contains("show") && currentSearch) {
                currentSearch.focus();
                renderCurrentList(currentSearch.value);
            }
        });
    }

    // Search input
    if (currentSearch) {
        currentSearch.addEventListener("input", () => {
            renderCurrentList(currentSearch.value);
        });
    }

    // Close dropdown when clicking outside
    document.addEventListener("click", (e) => {
        const box = document.getElementById("s4CurrentBox");
        if (box && !box.contains(e.target) && currentDrop) {
            currentDrop.classList.remove("show");
        }
    });

    // Blacklist count change
    if (blCount) {
        blCount.addEventListener("input", (e) => {
            renderBlacklist(e.target.value);
        });
    }

    // Package buttons
    const pkgGov = document.getElementById("pkgGov");
    const pkgQuick = document.getElementById("pkgQuick");
    const pkgCombo = document.getElementById("pkgCombo");

    if (pkgGov) pkgGov.addEventListener("click", () => applyPackage(PKG.gov));
    if (pkgQuick) pkgQuick.addEventListener("click", () => applyPackage(PKG.quick));
    if (pkgCombo) pkgCombo.addEventListener("click", () => applyPackage(PKG.combo));

    // Submit button
    const btnSubmit = document.getElementById("btnSubmit");
    if (btnSubmit) {
        btnSubmit.addEventListener("click", () => {
            const selectedIns = Array.from(selectedPartnerIns);
            const selectedTpa = Array.from(selectedPartnerTPA);
            const currentPanelled = Array.from(selectedCurrent);
            const blacklisted = blacklistedNames.filter(Boolean);

            if (selectedIns.length === 0 && selectedTpa.length === 0) {
                showMessage(
                    "Please select at least one insurance company or TPA to partner with.",
                    false,
                );
                return;
            }

            if (blacklisted.length < blacklistedCount) {
                showMessage(
                    `Please select all ${blacklistedCount} blacklisted insurance companies.`,
                    false,
                );
                return;
            }

            showMessage("Application submitted successfully!", true);
        });
    }
}