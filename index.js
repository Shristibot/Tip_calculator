function calculate() {
    let a = Number(document.getElementById("bill-amount").value);
    let b = Number(document.getElementById("percentage").value);
    let tip = (a*b) / 100;
    result.textContent = `Tip Amount: ${tip}`;
}