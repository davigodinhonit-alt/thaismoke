/**
 * ThaiSmoke — API & Data Fetching Module
 */

export let rates = {};
export let curCode = 'USD';
export let curSym = '$';

/**
 * Fetch latest currency rates from Frankfurter API
 */
export async function fetchRates() {
  if (location.protocol === 'file:') {
    const label = document.getElementById('curRateLabel');
    if (label) label.textContent = 'Run via http-server for live rates';
    return;
  }

  try {
    const response = await fetch('https://api.frankfurter.app/latest?base=THB');
    const data = await response.json();
    rates = data.rates;
    updatePriceTable();

    const label = document.getElementById('curRateLabel');
    if (label) {
      label.textContent = rates[curCode]
        ? `1 ฿ = ${rates[curCode].toFixed(4)} ${curCode}`
        : 'Rate unavailable';
    }
  } catch (error) {
    console.warn('[ThaiSmoke] Currency fetch failed:', error);
    const label = document.getElementById('curRateLabel');
    if (label) label.textContent = 'Live rate unavailable';
  }
}

/**
 * Update the price table based on current rates and selected currency
 */
export function updatePriceTable() {
  const rate = rates[curCode];
  if (!rate) return;

  document.querySelectorAll('.pt-usd').forEach(cell => {
    const lo = parseInt(cell.dataset.low);
    const hi = parseInt(cell.dataset.high);
    if (isNaN(lo) || isNaN(hi)) return;

    const loC = (lo * rate).toFixed(lo * rate < 10 ? 1 : 0);
    const hiC = (hi * rate).toFixed(hi * rate < 10 ? 1 : 0);
    cell.textContent = curSym + loC + '–' + curSym + hiC;
  });
}

/**
 * Set the active currency
 */
export function setCurrency(code, sym, btn) {
  curCode = code;
  curSym = sym;

  document.querySelectorAll('.cur-btn').forEach(b => b.classList.remove('on'));
  if (btn) btn.classList.add('on');

  const head = document.getElementById('ptCurHead');
  if (head) head.textContent = 'Approx. ' + code;

  updatePriceTable();

  const label = document.getElementById('curRateLabel');
  if (label && rates[code]) {
    label.textContent = `1 ฿ = ${rates[code].toFixed(4)} ${code}`;
  }
}

/**
 * Submit newsletter form
 */
export async function submitNewsletter(name, email) {
  try {
    // Fire-and-forget/best-effort
    fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email }),
    }).catch(() => {});

    return true;
  } catch (err) {
    return false;
  }
}
