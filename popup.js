// === 1. 实时计算逻辑 ===
function doCalculation() {
    const inPriceA = document.getElementById('priceA');
    const inPriceB = document.getElementById('priceB');
    const inAmountA = document.getElementById('amountA');

    const outDiff = document.getElementById('outDiff');
    const outSlippage = document.getElementById('outSlippage');
    const outQuantity = document.getElementById('outQuantity');
    const outAmountB = document.getElementById('outAmountB');
    const outProfit = document.getElementById('outProfit');
    const outRoi = document.getElementById('outRoi');

    const priceA = parseFloat(inPriceA.value);
    const priceB = parseFloat(inPriceB.value);
    const amountA = parseFloat(inAmountA.value);

    if (!isNaN(priceA) && !isNaN(priceB) && !isNaN(amountA) && priceA > 0) {
        const diff = Math.abs(priceA - priceB);
        const slippage = (diff / priceA) * 100;
        const quantity = amountA / priceA;
        const amountB = quantity * priceB;
        const profit = amountB - amountA;
        const roi = amountA > 0 ? (profit / amountA) * 100 : 0;

        outDiff.textContent = diff.toFixed(4);
        outSlippage.textContent = slippage.toFixed(2) + '%';
        outQuantity.textContent = quantity.toFixed(4);
        outAmountB.textContent = amountB.toFixed(4);
        outProfit.textContent = (profit >= 0 ? '+' : '') + profit.toFixed(4);
        outRoi.textContent = (roi >= 0 ? '+' : '') + roi.toFixed(2) + '%';

        if (profit > 0) {
            outProfit.className = "result-value profit-positive";
            outRoi.className = "result-value profit-positive";
        } else if (profit < 0) {
            outProfit.className = "result-value profit-negative";
            outRoi.className = "result-value profit-negative";
        } else {
            outProfit.className = "result-value";
            outRoi.className = "result-value";
        }
    } else {
        outDiff.textContent = '0.0000';
        outSlippage.textContent = '0.00%';
        outQuantity.textContent = '0.0000';
        outAmountB.textContent = '0.0000';
        outProfit.textContent = '0.0000';
        outRoi.textContent = '0.00%';
        outProfit.className = "result-value";
        outRoi.className = "result-value";
    }
}

// === 2. 深色/浅色模式切换逻辑 ===
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// === 3. 初始化与事件绑定 ===
window.addEventListener('DOMContentLoaded', () => {
    // 读取并载入主题设置
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    // 绑定输入框实时计算事件
    document.getElementById('priceA').addEventListener('input', doCalculation);
    document.getElementById('priceB').addEventListener('input', doCalculation);
    document.getElementById('amountA').addEventListener('input', doCalculation);

    // 绑定主题切换按钮点击事件
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // 运行初始计算
    doCalculation();
});