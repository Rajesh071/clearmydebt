
(() => {
    "use strict";

    const get = id => document.getElementById(id);

    const debt = get("settlementDebt");
    const percentage = get("settlementPercent");
    const presets = document.querySelectorAll(
        ".cmd-presets button"
    );

    const currency = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    });

    function calculate() {
        const amount = debt.valueAsNumber;
        const percent = Number(percentage.value);

        const valid =
            Number.isSafeInteger(amount) &&
            amount >= 1 &&
            amount <= 1000000000;

        get("percentValue").textContent = percent + "%";

        get("settlementError").textContent = valid
            ? ""
            : "Enter a valid whole-rupee amount.";

        debt.setAttribute("aria-invalid", String(!valid));

        const payable = valid
            ? Math.round(amount * percent / 100)
            : 0;

        const saving = valid ? amount - payable : 0;

        const show = value =>
            valid ? currency.format(value) : "—";

        get("originalDebt").textContent = show(amount);
        get("settlementAmount").textContent = show(payable);
        get("settlementSaving").textContent = show(saving);
        get("finalPayment").textContent = show(payable);

        get("reductionPercent").textContent =
            valid ? (100 - percent) + "%" : "—";

        get("settlementRing").style.setProperty(
            "--paid",
            valid ? percent + "%" : "0%"
        );

        presets.forEach(button => {
            const active =
                Number(button.dataset.percent) === percent;

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });
    }

    debt.addEventListener("input", calculate);
    percentage.addEventListener("input", calculate);

    presets.forEach(button => {
        button.addEventListener("click", () => {
            percentage.value = button.dataset.percent;
            calculate();
        });
    });

    get("resetSettlement").addEventListener("click", () => {
        debt.value = 100000;
        percentage.value = 60;
        calculate();
    });

    calculate();
})();

