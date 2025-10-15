
// Tip Calculator - script.js

// Grab elements
const billInput = document.getElementById('bill');
const peopleInput = document.getElementById('people');
const tipButtons = Array.from(document.querySelectorAll('.tbtn'));
const customTipInput = document.getElementById('custom-tip');
const tipAmtEl = document.getElementById('tip-amt');
const totalAmtEl = document.getElementById('tot-amt');
const resetBtn = document.querySelector('.reset-button');

let bill = 0;
let tipPercent = 0;
let people = 1;

// Helpers
const toNumber = (val) => {
  // keep only digits and dot
  if (typeof val !== 'string') val = String(val ?? '');
  const cleaned = val.replace(/[^\d.]/g, '');
  // handle multiple dots gracefully
  const parts = cleaned.split('.');
  const normalized = parts.length > 2 ? parts[0] + '.' + parts.slice(1).join('') : cleaned;
  const num = parseFloat(normalized);
  return isNaN(num) ? 0 : num;
};

const formatMoney = (num) => (Number(num).toFixed(2));

function clearTipButtonStyles() {
  tipButtons.forEach((btn) => {
    btn.classList.remove('is-selected');
    // inline styles to show selection without editing CSS
    btn.style.backgroundColor = '';
    btn.style.color = '';
    btn.setAttribute('aria-pressed', 'false');
  });
}

function highlightButton(btn) {
  btn.classList.add('is-selected');
  btn.style.backgroundColor = 'hsl(172, 67%, 45%)'; // match design accent
  btn.style.color = 'hsl(183, 100%, 15%)';
  btn.setAttribute('aria-pressed', 'true');
}

function calculate() {
  if (people <= 0) {
    tipAmtEl.textContent = '0.00';
    totalAmtEl.textContent = '0.00';
    return;
  }
  const tipPerPerson = (bill * tipPercent) / people;
  const totalPerPerson = (bill * (1 + tipPercent)) / people;

  tipAmtEl.textContent = formatMoney(tipPerPerson);
  totalAmtEl.textContent = formatMoney(totalPerPerson);
}

// Event listeners
billInput.addEventListener('input', (e) => {
  bill = toNumber(e.target.value);
  e.target.value = bill === 0 ? '' : e.target.value.replace(/[^\d.]/g, '');
  calculate();
});

peopleInput.addEventListener('input', (e) => {
  // Only whole numbers for people
  const v = e.target.value.replace(/[^\d]/g, '');
  e.target.value = v;
  people = toNumber(v);
  calculate();
});

tipButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    clearTipButtonStyles();
    highlightButton(btn);
    customTipInput.value = '';
    tipPercent = Number(btn.dataset.tip) / 100;
    calculate();
  });
});

customTipInput.addEventListener('input', (e) => {
  clearTipButtonStyles();
  const v = toNumber(e.target.value);
  e.target.value = e.target.value.replace(/[^\d.]/g, '');
  tipPercent = v > 0 ? v / 100 : 0;
  calculate();
});

resetBtn.addEventListener('click', () => {
  bill = 0;
  tipPercent = 0;
  people = 1;

  billInput.value = '';
  peopleInput.value = '';
  customTipInput.value = '';
  clearTipButtonStyles();

  tipAmtEl.textContent = '0.00';
  totalAmtEl.textContent = '0.00';
});
