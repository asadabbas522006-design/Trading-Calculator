function setRisk(accountSize) {
    let riskAmount = accountSize * 0.01;
    document.getElementById("risk").value = riskAmount;

    // Sab buttons se active class hatao
    document.querySelectorAll('button').forEach(btn => {
        btn.classList.remove("active");
    });

    // Jo button click hua usko active karo
    event.target.classList.add("active");
}

function calculateLot() {
    let risk = parseFloat(document.getElementById("risk").value);
    let sl = parseFloat(document.getElementById("sl").value);

    if (isNaN(risk) || isNaN(sl) || sl <= 0) {
        document.getElementById("result").innerText = "Please enter valid values";
        return;
    }

    let lotSize = risk / (sl * 10);
    document.getElementById("result").innerText = "Your Lot Size Is: " + lotSize.toFixed(2);
}

function clearInputs() {
    // Inputs clear
    document.getElementById("risk").value = "";
    document.getElementById("sl").value = "";

    // Result clear
    document.getElementById("result").innerText = "Your Lot Size Is: 0";

    // **Sab buttons se active class remove karo**
    document.querySelectorAll('button').forEach(button => {
        button.classList.remove("active");
    });
}