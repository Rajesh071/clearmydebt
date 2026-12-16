const settlementDebt =
    document.getElementById("settlementDebt");

const settlementPercent =
    document.getElementById("settlementPercent");

const formatINR = value =>
    new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(value);

function calculateSettlement() {
    const debt = Math.min(
        1000000000,
        Math.max(0, Number(settlementDebt.value) || 0)
    );

    const percentage = Number(settlementPercent.value);

    const payable = Math.round(debt * percentage / 100);
    const savings = debt - payable;

    document.getElementById("percentValue").textContent =
        percentage;

    document.getElementById("settlementAmount").textContent =
        formatINR(payable);

    document.getElementById("settlementSaving").textContent =
        formatINR(savings);

    document.getElementById("settlementProgress").style.width =
        percentage + "%";
}

settlementDebt.addEventListener("input", calculateSettlement);
settlementPercent.addEventListener("input", calculateSettlement);

calculateSettlement();

const presets = document.createElement("div");
presets.className = "settlement-presets";

[40, 50, 60, 70, 80, 100].forEach(value => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "settlement-preset";
    button.textContent = value + "%";
    button.dataset.percent = value;

    button.addEventListener("click", () => {
        settlementPercent.value = value;
        calculateSettlement();
        updatePresets();
    });

    presets.appendChild(button);
});

settlementPercent.after(presets);

function updatePresets() {
    presets.querySelectorAll("button").forEach(button => {
        const active =
            Number(button.dataset.percent) ===
            Number(settlementPercent.value);

        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", active);
    });
}

settlementPercent.addEventListener("input", updatePresets);

updatePresets();
