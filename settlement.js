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
