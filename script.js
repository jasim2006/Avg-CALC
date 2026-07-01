// DOM Elements
const numbersInput = document.getElementById('numbers');
const calculateBtn = document.getElementById('calculateBtn');
const clearBtn = document.getElementById('clearBtn');
const countEl = document.getElementById('count');
const sumEl = document.getElementById('sum');
const averageEl = document.getElementById('average');
const minEl = document.getElementById('min');
const maxEl = document.getElementById('max');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

// History array to store calculations
let calculationHistory = [];

// Parse input string into array of numbers
function parseNumbers(input) {
    // Split by commas, spaces, or newlines
    const parts = input.split(/[\s,\n]+/).filter(part => part.trim() !== '');
    
    // Convert to numbers and filter out invalid entries
    const numbers = parts.map(part => parseFloat(part)).filter(num => !isNaN(num));
    
    return numbers;
}

// Calculate statistics
function calculateStats(numbers) {
    if (numbers.length === 0) {
        return null;
    }
    
    const count = numbers.length;
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    const average = sum / count;
    const min = Math.min(...numbers);
    const max = Math.max(...numbers);
    
    return { count, sum, average, min, max };
}

// Format number for display
function formatNumber(num) {
    if (Number.isInteger(num)) {
        return num.toString();
    } else {
        // Round to 4 decimal places if needed
        return parseFloat(num.toFixed(4)).toString();
    }
}

// Update results display
function updateResults(stats) {
    if (!stats) {
        countEl.textContent = '-';
        sumEl.textContent = '-';
        averageEl.textContent = '-';
        minEl.textContent = '-';
        maxEl.textContent = '-';
        return;
    }
    
    countEl.textContent = stats.count;
    sumEl.textContent = formatNumber(stats.sum);
    averageEl.textContent = formatNumber(stats.average);
    minEl.textContent = formatNumber(stats.min);
    maxEl.textContent = formatNumber(stats.max);
}

// Add to history
function addToHistory(numbers, stats) {
    const historyItem = {
        id: Date.now(),
        numbers: numbers.slice(0, 10).join(', ') + (numbers.length > 10 ? '...' : ''),
        count: stats.count,
        average: stats.average,
        timestamp: new Date().toLocaleString()
    };
    
    calculationHistory.unshift(historyItem);
    
    // Keep only last 20 items
    if (calculationHistory.length > 20) {
        calculationHistory.pop();
    }
    
    renderHistory();
}

// Render history list
function renderHistory() {
    if (calculationHistory.length === 0) {
        historyList.innerHTML = '<p class="no-history">No calculations yet</p>';
        return;
    }
    
    historyList.innerHTML = calculationHistory.map(item => `
        <div class="history-item">
            <div class="numbers">Numbers: ${item.numbers}</div>
            <div class="result">Average: ${formatNumber(item.average)} (Count: ${item.count})</div>
            <div style="font-size: 0.8rem; color: #999; margin-top: 5px;">${item.timestamp}</div>
        </div>
    `).join('');
}

// Clear history
function clearHistory() {
    calculationHistory = [];
    renderHistory();
}

// Main calculate function
function calculate() {
    const input = numbersInput.value.trim();
    
    if (!input) {
        alert('Please enter some numbers to calculate!');
        return;
    }
    
    const numbers = parseNumbers(input);
    
    if (numbers.length === 0) {
        alert('No valid numbers found. Please enter numeric values.');
        return;
    }
    
    const stats = calculateStats(numbers);
    updateResults(stats);
    addToHistory(numbers, stats);
}

// Clear all inputs and results
function clearAll() {
    numbersInput.value = '';
    updateResults(null);
    numbersInput.focus();
}

// Event Listeners
calculateBtn.addEventListener('click', calculate);
clearBtn.addEventListener('click', clearAll);
clearHistoryBtn.addEventListener('click', clearHistory);

// Allow Enter key to trigger calculation (when not in textarea)
numbersInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
        calculate();
    }
});

// Initialize
renderHistory();
