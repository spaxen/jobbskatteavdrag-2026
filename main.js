// State Management
let isSenior = false;

// DOM Elements
const incomeInput = document.getElementById('income');
const taxRateInput = document.getElementById('taxRate');
const resultValue = document.getElementById('resultValue');
const monthlyValue = document.getElementById('monthlyValue');
const btnUnder = document.getElementById('ageUnder');
const btnOver = document.getElementById('ageOver');

// Logic for Age Toggle
function setAge(senior) {
    isSenior = senior;
    if (isSenior) {
        btnOver.classList.add('active');
        btnUnder.classList.remove('active');
    } else {
        btnUnder.classList.add('active');
        btnOver.classList.remove('active');
    }
    updateResult();
}

// Logic for Calculation Update
function updateResult() {
    const monthlyIncome = parseFloat(incomeInput.value) || 0;
    const yearlyIncome = monthlyIncome * 12;
    const taxRate = (parseFloat(taxRateInput.value) || 32.24) / 100;

    // Call logic from src/logic/calculator.js
    const yearlyDeduction = calculateJobbskatteavdrag(yearlyIncome, isSenior, taxRate);
    const monthlyDeduction = Math.round(yearlyDeduction / 12);

    // Update UI with animation
    animateValue(resultValue, parseInt(resultValue.innerText.replace(/\s/g, '')) || 0, yearlyDeduction, 500);
    animateValue(monthlyValue, parseInt(monthlyValue.innerText.replace(/\s/g, '')) || 0, monthlyDeduction, 500);
}

// Simple Counter Animation
function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const current = Math.floor(progress * (end - start) + start);
        obj.innerHTML = current.toLocaleString('sv-SE');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Event Listeners
incomeInput.addEventListener('input', updateResult);
taxRateInput.addEventListener('input', updateResult);

// Initial Update
updateResult();
