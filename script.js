const resultElement = document.querySelector("#result");
const expressionElement = document.querySelector("#expression");
const historyList = document.querySelector("#history-list");
const toastElement = document.querySelector("#toast");
const installButton = document.querySelector("#install-button");

const operatorSymbols = {
  add: "+",
  subtract: "−",
  multiply: "×",
  divide: "÷",
};

let current = "0";
let previous = null;
let operator = null;
let overwriteCurrent = false;
let lastExpression = "";
let history = loadHistory();
let toastTimer;
let deferredInstallPrompt = null;

function loadHistory() {
  try {
    const savedHistory = JSON.parse(localStorage.getItem("mono-calculator-history"));
    return Array.isArray(savedHistory) ? savedHistory.slice(0, 5) : [];
  } catch {
    return [];
  }
}

function persistHistory() {
  try {
    localStorage.setItem("mono-calculator-history", JSON.stringify(history));
  } catch {
    // 저장 공간이 없는 브라우저에서도 계산기 자체는 계속 사용할 수 있습니다.
  }
}

function formatNumber(value) {
  const number = typeof value === "number" ? value : Number(value);

  if (!Number.isFinite(number)) {
    return "오류";
  }

  if (Math.abs(number) >= 1e12 || (Math.abs(number) > 0 && Math.abs(number) < 1e-7)) {
    return number.toExponential(6).replace("e+", "e");
  }

  return new Intl.NumberFormat("ko-KR", {
    maximumFractionDigits: 10,
  }).format(number);
}

function cleanNumber(number) {
  if (!Number.isFinite(number)) return "0";
  return String(Number(number.toPrecision(12)));
}

function updateDisplay() {
  resultElement.textContent = formatNumber(current);

  if (previous !== null && operator) {
    const rightSide = overwriteCurrent && current === "0" ? "" : formatNumber(current);
    expressionElement.textContent = `${formatNumber(previous)} ${operatorSymbols[operator]} ${rightSide}`;
  } else if (lastExpression) {
    expressionElement.textContent = lastExpression;
  } else {
    expressionElement.textContent = "새로운 계산을 시작하세요";
  }
}

function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastElement.classList.remove("show"), 1800);
}

function inputNumber(value) {
  if (overwriteCurrent) {
    current = value === "." ? "0." : value;
    overwriteCurrent = false;
    updateDisplay();
    return;
  }

  if (value === "." && current.includes(".")) return;
  if (current === "0" && value !== ".") {
    current = value;
  } else if (current === "-0" && value !== ".") {
    current = `-${value}`;
  } else if (current.length < 16) {
    current += value;
  }

  updateDisplay();
}

function chooseOperator(nextOperator) {
  if (operator && previous !== null && !overwriteCurrent) {
    calculate(false);
  }

  previous = Number(current);
  operator = nextOperator;
  overwriteCurrent = true;
  lastExpression = "";
  updateDisplay();
}

function calculate(saveToHistory = true) {
  if (operator === null || previous === null) return;

  const left = Number(previous);
  const right = Number(current);
  let answer;

  switch (operator) {
    case "add":
      answer = left + right;
      break;
    case "subtract":
      answer = left - right;
      break;
    case "multiply":
      answer = left * right;
      break;
    case "divide":
      if (right === 0) {
        lastExpression = "0으로 나눌 수 없습니다";
        current = "0";
        previous = null;
        operator = null;
        overwriteCurrent = true;
        updateDisplay();
        showToast("0으로는 나눌 수 없어요");
        return;
      }
      answer = left / right;
      break;
    default:
      return;
  }

  const expression = `${formatNumber(left)} ${operatorSymbols[operator]} ${formatNumber(right)}`;
  current = cleanNumber(answer);
  lastExpression = `${expression} =`;

  if (saveToHistory) {
    history.unshift({ expression, result: formatNumber(current) });
    history = history.slice(0, 5);
    persistHistory();
    renderHistory();
  }

  previous = null;
  operator = null;
  overwriteCurrent = true;
  updateDisplay();
}

function clearCalculator() {
  current = "0";
  previous = null;
  operator = null;
  overwriteCurrent = false;
  lastExpression = "";
  updateDisplay();
}

function toggleSign() {
  if (current === "0") return;
  current = current.startsWith("-") ? current.slice(1) : `-${current}`;
  updateDisplay();
}

function percent() {
  current = cleanNumber(Number(current) / 100);
  updateDisplay();
}

function deleteLastDigit() {
  if (overwriteCurrent) return;
  current = current.length > 1 ? current.slice(0, -1) : "0";
  if (current === "-") current = "0";
  updateDisplay();
}

function renderHistory() {
  if (history.length === 0) {
    historyList.innerHTML = '<p class="empty-history">아직 계산 기록이 없습니다.</p>';
    return;
  }

  historyList.innerHTML = history
    .map(
      (item) => `
        <div class="history-item">
          <span class="history-expression">${item.expression}</span>
          <span class="history-result">${item.result}</span>
        </div>
      `,
    )
    .join("");
}

async function copyResult() {
  try {
    await navigator.clipboard.writeText(current);
    showToast("결과를 복사했어요");
  } catch {
    showToast("복사할 수 없어요");
  }
}

document.querySelectorAll("[data-number]").forEach((button) => {
  button.addEventListener("click", () => inputNumber(button.dataset.number));
});

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;

    if (action === "clear") clearCalculator();
    if (action === "toggle-sign") toggleSign();
    if (action === "percent") percent();
    if (["add", "subtract", "multiply", "divide"].includes(action)) chooseOperator(action);
    if (action === "equals") calculate();
  });
});

document.addEventListener("keydown", (event) => {
  if (/^[0-9.]$/.test(event.key)) {
    inputNumber(event.key);
    return;
  }

  const keyOperators = { "+": "add", "-": "subtract", "*": "multiply", "/": "divide" };
  if (keyOperators[event.key]) {
    event.preventDefault();
    chooseOperator(keyOperators[event.key]);
    return;
  }

  if (event.key === "%") percent();
  if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    calculate();
  }
  if (event.key === "Escape") clearCalculator();
  if (event.key === "Backspace") deleteLastDigit();
});

document.querySelector("#copy-button").addEventListener("click", copyResult);
document.querySelector("#clear-history").addEventListener("click", () => {
  history = [];
  persistHistory();
  renderHistory();
  showToast("계산 기록을 지웠어요");
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener("click", async () => {
  if (!deferredInstallPrompt) {
    showToast("브라우저 메뉴에서 홈 화면에 추가를 선택하세요");
    return;
  }

  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installButton.hidden = true;
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  installButton.hidden = true;
  showToast("계산기를 앱으로 설치했어요");
});

if ("serviceWorker" in navigator && ["https:", "http:"].includes(window.location.protocol)) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {
      // 로컬 파일로 열었거나 지원하지 않는 브라우저에서도 계산기는 정상 작동합니다.
    });
  });
}

updateDisplay();
