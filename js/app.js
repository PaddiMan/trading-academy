// =============================================
// STATE
// =============================================
const state = {
    currentPage: 'home',
    currentLevel: 'beginner',
    completedLessons: JSON.parse(localStorage.getItem('ta_completedLessons') || '[]'),
    currentLessonIndex: -1,
    currentLessonLevel: '',

    // Quiz state
    currentQuiz: null,
    currentQuestionIndex: 0,
    quizAnswers: [],
    quizScores: JSON.parse(localStorage.getItem('ta_quizScores') || '{}'),

    // Trading state
    balance: parseFloat(localStorage.getItem('ta_balance') || '100000'),
    positions: JSON.parse(localStorage.getItem('ta_positions') || '[]'),
    tradeHistory: JSON.parse(localStorage.getItem('ta_tradeHistory') || '[]'),
    totalTrades: parseInt(localStorage.getItem('ta_totalTrades') || '0'),

    // Chart
    chart: null,
    candleSeries: null,
    volumeSeries: null,
    smaSeries: null,
    emaSeries: null,
    currentStock: 'AAPL',
    currentTimeframe: '1D',
    stockData: {},

    // Glossary
    glossaryCategory: 'all'
};

// =============================================
// NAVIGATION
// =============================================
function navigateTo(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

    document.getElementById('page-' + page).classList.add('active');
    document.querySelector('[data-page="' + page + '"]').classList.add('active');

    state.currentPage = page;
    window.scrollTo(0, 0);

    if (page === 'home') updateHomeStats();
    if (page === 'learn') renderModules();
    if (page === 'simulator') initSimulator();
    if (page === 'glossary') renderGlossary();
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo(link.dataset.page);
    });
});

// =============================================
// HOME PAGE
// =============================================
function updateHomeStats() {
    document.getElementById('stat-lessons').textContent = state.completedLessons.length;
    const passedQuizzes = Object.values(state.quizScores).filter(s => s >= 80).length;
    document.getElementById('stat-quizzes').textContent = passedQuizzes;
    document.getElementById('stat-trades').textContent = state.totalTrades;
    const pnl = state.balance - 100000 + getOpenPnL();
    document.getElementById('stat-pnl').textContent = (pnl >= 0 ? '+$' : '-$') + Math.abs(pnl).toFixed(2);
}

function getOpenPnL() {
    let pnl = 0;
    state.positions.forEach(pos => {
        const currentPrice = getCurrentPrice(pos.symbol);
        if (pos.side === 'buy') {
            pnl += (currentPrice - pos.entryPrice) * pos.qty;
        } else {
            pnl += (pos.entryPrice - currentPrice) * pos.qty;
        }
    });
    return pnl;
}

function getCurrentPrice(symbol) {
    const data = state.stockData[symbol];
    if (data && data.length > 0) {
        return data[data.length - 1].close;
    }
    const defaults = { AAPL: 178.50, GOOGL: 141.20, MSFT: 378.90, AMZN: 178.25, TSLA: 248.40 };
    return defaults[symbol] || 100;
}

// =============================================
// LEARNING MODULES
// =============================================
function renderModules() {
    const list = document.getElementById('module-list');
    const modules = MODULES[state.currentLevel];
    list.innerHTML = modules.map((mod, i) => {
        const completed = state.completedLessons.includes(mod.id);
        return '<div class="module-card" onclick="openLesson(\'' + state.currentLevel + '\',' + i + ')">' +
            '<div class="module-number' + (completed ? ' completed' : '') + '">' + (i + 1) + '</div>' +
            '<div class="module-info"><h3>' + mod.title + '</h3><p>' + mod.desc + '</p></div>' +
            '<span class="module-badge ' + (completed ? 'completed' : 'in-progress') + '">' +
            (completed ? 'Completed' : 'Start') + '</span></div>';
    }).join('');
}

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.currentLevel = btn.dataset.level;
        renderModules();
    });
});

function openLesson(level, index) {
    state.currentLessonLevel = level;
    state.currentLessonIndex = index;
    const mod = MODULES[level][index];

    document.getElementById('module-list').classList.add('hidden');
    document.querySelector('.module-tabs').classList.add('hidden');
    document.getElementById('lesson-view').classList.remove('hidden');
    document.getElementById('lesson-content').innerHTML = mod.content;

    const isCompleted = state.completedLessons.includes(mod.id);
    document.getElementById('btn-complete-lesson').textContent = isCompleted ? 'Completed' : 'Mark Complete';
    document.getElementById('btn-complete-lesson').disabled = isCompleted;

    document.getElementById('btn-prev-lesson').style.visibility = index > 0 ? 'visible' : 'hidden';
    document.getElementById('btn-next-lesson').style.visibility = index < MODULES[level].length - 1 ? 'visible' : 'hidden';

    window.scrollTo(0, 0);
}

function closeLessonView() {
    document.getElementById('lesson-view').classList.add('hidden');
    document.getElementById('module-list').classList.remove('hidden');
    document.querySelector('.module-tabs').classList.remove('hidden');
    renderModules();
}

function completeLesson() {
    const mod = MODULES[state.currentLessonLevel][state.currentLessonIndex];
    if (!state.completedLessons.includes(mod.id)) {
        state.completedLessons.push(mod.id);
        localStorage.setItem('ta_completedLessons', JSON.stringify(state.completedLessons));
    }
    document.getElementById('btn-complete-lesson').textContent = 'Completed';
    document.getElementById('btn-complete-lesson').disabled = true;
}

function prevLesson() {
    if (state.currentLessonIndex > 0) {
        openLesson(state.currentLessonLevel, state.currentLessonIndex - 1);
    }
}

function nextLesson() {
    const modules = MODULES[state.currentLessonLevel];
    if (state.currentLessonIndex < modules.length - 1) {
        openLesson(state.currentLessonLevel, state.currentLessonIndex + 1);
    }
}

// =============================================
// STOCK DATA GENERATION
// =============================================
function generateStockData(symbol, days) {
    const seeds = { AAPL: 178, GOOGL: 141, MSFT: 378, AMZN: 178, TSLA: 248 };
    let price = seeds[symbol] || 100;
    const data = [];
    const volumeData = [];
    const now = new Date();
    const startDate = new Date(now);
    startDate.setDate(startDate.getDate() - days);

    // Use a seeded random for consistency
    let seed = 0;
    for (let i = 0; i < symbol.length; i++) seed += symbol.charCodeAt(i);

    function seededRandom() {
        seed = (seed * 16807 + 0) % 2147483647;
        return (seed - 1) / 2147483646;
    }

    for (let i = 0; i < days; i++) {
        const date = new Date(startDate);
        date.setDate(date.getDate() + i);

        // Skip weekends
        if (date.getDay() === 0 || date.getDay() === 6) continue;

        const change = (seededRandom() - 0.48) * price * 0.03;
        const open = price;
        const close = price + change;
        const high = Math.max(open, close) + seededRandom() * price * 0.015;
        const low = Math.min(open, close) - seededRandom() * price * 0.015;
        const volume = Math.floor(20000000 + seededRandom() * 30000000);

        const timestamp = Math.floor(date.getTime() / 1000);

        data.push({
            time: timestamp,
            open: parseFloat(open.toFixed(2)),
            high: parseFloat(high.toFixed(2)),
            low: parseFloat(low.toFixed(2)),
            close: parseFloat(close.toFixed(2))
        });

        volumeData.push({
            time: timestamp,
            value: volume,
            color: close >= open ? 'rgba(38,166,154,0.4)' : 'rgba(239,83,80,0.4)'
        });

        price = close;
    }

    return { candles: data, volumes: volumeData };
}

function calculateSMA(data, period) {
    const sma = [];
    for (let i = period - 1; i < data.length; i++) {
        let sum = 0;
        for (let j = 0; j < period; j++) {
            sum += data[i - j].close;
        }
        sma.push({ time: data[i].time, value: parseFloat((sum / period).toFixed(2)) });
    }
    return sma;
}

function calculateEMA(data, period) {
    const ema = [];
    const multiplier = 2 / (period + 1);
    let prevEma = data[0].close;
    ema.push({ time: data[0].time, value: parseFloat(prevEma.toFixed(2)) });

    for (let i = 1; i < data.length; i++) {
        prevEma = (data[i].close - prevEma) * multiplier + prevEma;
        ema.push({ time: data[i].time, value: parseFloat(prevEma.toFixed(2)) });
    }
    return ema;
}

// =============================================
// SIMULATOR
// =============================================
let simulatorInitialized = false;

function initSimulator() {
    const container = document.getElementById('trading-chart');

    if (!simulatorInitialized) {
        // Create chart
        state.chart = LightweightCharts.createChart(container, {
            width: container.clientWidth,
            height: container.clientHeight || 400,
            layout: {
                background: { color: '#1e2d3d' },
                textColor: '#8899aa'
            },
            grid: {
                vertLines: { color: '#2a3a4a' },
                horzLines: { color: '#2a3a4a' }
            },
            crosshair: { mode: LightweightCharts.CrosshairMode.Normal },
            rightPriceScale: { borderColor: '#2a3a4a' },
            timeScale: { borderColor: '#2a3a4a', timeVisible: false }
        });

        state.candleSeries = state.chart.addCandlestickSeries({
            upColor: '#26a69a',
            downColor: '#ef5350',
            borderUpColor: '#26a69a',
            borderDownColor: '#ef5350',
            wickUpColor: '#26a69a',
            wickDownColor: '#ef5350'
        });

        state.volumeSeries = state.chart.addHistogramSeries({
            priceFormat: { type: 'volume' },
            priceScaleId: '',
            scaleMargins: { top: 0.85, bottom: 0 }
        });

        state.smaSeries = state.chart.addLineSeries({
            color: '#2962ff',
            lineWidth: 1,
            title: 'SMA 20'
        });

        state.emaSeries = state.chart.addLineSeries({
            color: '#ff6d00',
            lineWidth: 1,
            title: 'EMA 12',
            visible: false
        });

        // Resize handler
        window.addEventListener('resize', () => {
            if (state.chart) {
                state.chart.applyOptions({
                    width: container.clientWidth,
                    height: container.clientHeight || 400
                });
            }
        });

        // Event listeners
        document.getElementById('stock-select').addEventListener('change', (e) => {
            state.currentStock = e.target.value;
            loadChartData();
        });

        document.querySelectorAll('.tf-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.tf-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                state.currentTimeframe = btn.dataset.tf;
                loadChartData();
            });
        });

        document.getElementById('toggle-sma').addEventListener('change', (e) => {
            state.smaSeries.applyOptions({ visible: e.target.checked });
        });

        document.getElementById('toggle-ema').addEventListener('change', (e) => {
            state.emaSeries.applyOptions({ visible: e.target.checked });
        });

        document.getElementById('toggle-volume').addEventListener('change', (e) => {
            state.volumeSeries.applyOptions({ visible: e.target.checked });
        });

        document.getElementById('order-type').addEventListener('change', (e) => {
            document.getElementById('limit-price-group').style.display = e.target.value === 'limit' ? 'block' : 'none';
        });

        simulatorInitialized = true;
    }

    loadChartData();
    updateAccountDisplay();
    renderPositions();
    renderTradeHistory();
}

function loadChartData() {
    const days = { '1D': 30, '1W': 90, '1M': 180, '3M': 365 };
    const numDays = days[state.currentTimeframe] || 30;
    const data = generateStockData(state.currentStock, numDays);

    state.stockData[state.currentStock] = data.candles;

    state.candleSeries.setData(data.candles);
    state.volumeSeries.setData(data.volumes);
    state.smaSeries.setData(calculateSMA(data.candles, 20));
    state.emaSeries.setData(calculateEMA(data.candles, 12));

    state.chart.timeScale().fitContent();
}

function updateAccountDisplay() {
    document.getElementById('account-balance').textContent = '$' + state.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const openPnl = getOpenPnL();
    const equity = state.balance + openPnl;

    document.getElementById('account-equity').textContent = '$' + equity.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

    const pnlEl = document.getElementById('account-pnl');
    pnlEl.textContent = (openPnl >= 0 ? '+$' : '-$') + Math.abs(openPnl).toFixed(2);
    pnlEl.style.color = openPnl >= 0 ? '#26a69a' : '#ef5350';
}

function placeTrade(side) {
    const symbol = state.currentStock;
    const qty = parseInt(document.getElementById('order-qty').value);
    const orderType = document.getElementById('order-type').value;
    const stopLoss = parseFloat(document.getElementById('stop-loss').value) || 0;
    const takeProfit = parseFloat(document.getElementById('take-profit').value) || 0;

    if (!qty || qty <= 0) {
        showNotification('Enter a valid quantity', 'error');
        return;
    }

    let price;
    if (orderType === 'limit') {
        price = parseFloat(document.getElementById('limit-price').value);
        if (!price || price <= 0) {
            showNotification('Enter a valid limit price', 'error');
            return;
        }
    } else {
        price = getCurrentPrice(symbol);
    }

    const cost = price * qty;
    if (cost > state.balance) {
        showNotification('Insufficient balance. Need $' + cost.toFixed(2), 'error');
        return;
    }

    // Validate stop loss and take profit
    if (side === 'buy') {
        if (stopLoss > 0 && stopLoss >= price) {
            showNotification('Stop loss must be below entry price for buy orders', 'error');
            return;
        }
        if (takeProfit > 0 && takeProfit <= price) {
            showNotification('Take profit must be above entry price for buy orders', 'error');
            return;
        }
    } else {
        if (stopLoss > 0 && stopLoss <= price) {
            showNotification('Stop loss must be above entry price for sell orders', 'error');
            return;
        }
        if (takeProfit > 0 && takeProfit >= price) {
            showNotification('Take profit must be below entry price for sell orders', 'error');
            return;
        }
    }

    const position = {
        id: Date.now(),
        symbol: symbol,
        side: side,
        qty: qty,
        entryPrice: price,
        stopLoss: stopLoss,
        takeProfit: takeProfit,
        timestamp: new Date().toLocaleString()
    };

    state.positions.push(position);
    state.balance -= cost;
    state.totalTrades++;

    saveState();
    updateAccountDisplay();
    renderPositions();

    showNotification(side.toUpperCase() + ' ' + qty + ' ' + symbol + ' @ $' + price.toFixed(2), 'success');
}

function closePosition(posId) {
    const posIndex = state.positions.findIndex(p => p.id === posId);
    if (posIndex === -1) return;

    const pos = state.positions[posIndex];
    const currentPrice = getCurrentPrice(pos.symbol);

    let pnl;
    if (pos.side === 'buy') {
        pnl = (currentPrice - pos.entryPrice) * pos.qty;
    } else {
        pnl = (pos.entryPrice - currentPrice) * pos.qty;
    }

    state.balance += (pos.entryPrice * pos.qty) + pnl;

    state.tradeHistory.unshift({
        symbol: pos.symbol,
        side: pos.side,
        qty: pos.qty,
        entryPrice: pos.entryPrice,
        exitPrice: currentPrice,
        pnl: pnl,
        timestamp: new Date().toLocaleString()
    });

    state.positions.splice(posIndex, 1);

    saveState();
    updateAccountDisplay();
    renderPositions();
    renderTradeHistory();

    showNotification('Closed ' + pos.symbol + ' for ' + (pnl >= 0 ? '+' : '') + '$' + pnl.toFixed(2), pnl >= 0 ? 'success' : 'error');
}

function renderPositions() {
    const container = document.getElementById('positions-list');
    if (state.positions.length === 0) {
        container.innerHTML = '<p class="empty-state">No open positions</p>';
        return;
    }

    container.innerHTML = state.positions.map(pos => {
        const currentPrice = getCurrentPrice(pos.symbol);
        let pnl;
        if (pos.side === 'buy') {
            pnl = (currentPrice - pos.entryPrice) * pos.qty;
        } else {
            pnl = (pos.entryPrice - currentPrice) * pos.qty;
        }
        const pnlClass = pnl >= 0 ? 'positive' : 'negative';

        return '<div class="position-item">' +
            '<div class="position-info">' +
            '<span class="position-symbol">' + pos.symbol + ' (' + pos.side.toUpperCase() + ')</span>' +
            '<span class="position-details">' + pos.qty + ' shares @ $' + pos.entryPrice.toFixed(2) + '</span>' +
            '</div>' +
            '<span class="position-pnl ' + pnlClass + '">' + (pnl >= 0 ? '+' : '') + '$' + pnl.toFixed(2) + '</span>' +
            '<button class="close-position-btn" onclick="closePosition(' + pos.id + ')">Close</button>' +
            '</div>';
    }).join('');
}

function renderTradeHistory() {
    const container = document.getElementById('trade-history');
    if (state.tradeHistory.length === 0) {
        container.innerHTML = '<p class="empty-state">No trades yet</p>';
        return;
    }

    container.innerHTML = state.tradeHistory.slice(0, 20).map(trade => {
        const pnlColor = trade.pnl >= 0 ? '#26a69a' : '#ef5350';
        return '<div class="trade-item">' +
            '<div>' + trade.side.toUpperCase() + ' ' + trade.qty + ' ' + trade.symbol +
            ' | Entry: $' + trade.entryPrice.toFixed(2) + ' | Exit: $' + trade.exitPrice.toFixed(2) +
            ' | <span style="color:' + pnlColor + '">' + (trade.pnl >= 0 ? '+' : '') + '$' + trade.pnl.toFixed(2) + '</span></div>' +
            '</div>';
    }).join('');
}

// =============================================
// QUIZ SYSTEM
// =============================================
function startQuiz(quizId) {
    state.currentQuiz = quizId;
    state.currentQuestionIndex = 0;
    state.quizAnswers = [];

    document.getElementById('quiz-select').classList.add('hidden');
    document.getElementById('quiz-active').classList.remove('hidden');
    document.getElementById('quiz-results').classList.add('hidden');

    document.getElementById('quiz-title').textContent = getQuizTitle(quizId);
    showQuestion();
}

function getQuizTitle(id) {
    const titles = { basics: 'Trading Basics', technical: 'Technical Analysis', risk: 'Risk Management', psychology: 'Trading Psychology' };
    return titles[id] || id;
}

function showQuestion() {
    const quiz = QUIZZES[state.currentQuiz];
    const q = quiz[state.currentQuestionIndex];
    const total = quiz.length;
    const current = state.currentQuestionIndex + 1;

    document.getElementById('quiz-progress').textContent = 'Question ' + current + ' of ' + total;
    document.getElementById('quiz-progress-fill').style.width = ((current / total) * 100) + '%';
    document.getElementById('quiz-question').textContent = q.question;

    document.getElementById('quiz-options').innerHTML = q.options.map((opt, i) =>
        '<button class="quiz-option" onclick="selectAnswer(' + i + ')" data-index="' + i + '">' + opt + '</button>'
    ).join('');

    document.getElementById('quiz-feedback').classList.add('hidden');
    document.getElementById('quiz-next-btn').classList.add('hidden');
}

function selectAnswer(index) {
    const quiz = QUIZZES[state.currentQuiz];
    const q = quiz[state.currentQuestionIndex];
    const isCorrect = index === q.correct;

    state.quizAnswers.push({ questionIndex: state.currentQuestionIndex, selected: index, correct: isCorrect });

    // Highlight answers
    document.querySelectorAll('.quiz-option').forEach((btn, i) => {
        btn.classList.add('disabled');
        if (i === q.correct) btn.classList.add('correct');
        if (i === index && !isCorrect) btn.classList.add('incorrect');
    });

    // Show feedback
    const feedback = document.getElementById('quiz-feedback');
    feedback.classList.remove('hidden', 'correct', 'incorrect');
    feedback.classList.add(isCorrect ? 'correct' : 'incorrect');
    feedback.innerHTML = (isCorrect ? '<strong>Correct!</strong> ' : '<strong>Incorrect.</strong> ') + q.explanation;

    document.getElementById('quiz-next-btn').classList.remove('hidden');
    document.getElementById('quiz-next-btn').textContent =
        state.currentQuestionIndex < quiz.length - 1 ? 'Next Question' : 'See Results';
}

function nextQuestion() {
    const quiz = QUIZZES[state.currentQuiz];
    if (state.currentQuestionIndex < quiz.length - 1) {
        state.currentQuestionIndex++;
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById('quiz-active').classList.add('hidden');
    document.getElementById('quiz-results').classList.remove('hidden');

    const correct = state.quizAnswers.filter(a => a.correct).length;
    const total = QUIZZES[state.currentQuiz].length;
    const pct = Math.round((correct / total) * 100);
    const passed = pct >= 80;

    // Save score
    state.quizScores[state.currentQuiz] = Math.max(state.quizScores[state.currentQuiz] || 0, pct);
    localStorage.setItem('ta_quizScores', JSON.stringify(state.quizScores));

    document.getElementById('results-title').textContent = passed ? 'Congratulations!' : 'Keep Practicing';

    const scoreEl = document.getElementById('results-score');
    scoreEl.textContent = pct + '%';
    scoreEl.className = 'results-score ' + (passed ? 'passed' : 'failed');

    document.getElementById('results-message').textContent = passed
        ? 'You scored ' + correct + '/' + total + '. Great understanding of the material!'
        : 'You scored ' + correct + '/' + total + '. Review the lessons and try again. You need 80% to pass.';

    // Breakdown
    const quiz = QUIZZES[state.currentQuiz];
    document.getElementById('results-breakdown').innerHTML = state.quizAnswers.map((a, i) => {
        return '<div class="result-item">' +
            '<div class="result-marker ' + (a.correct ? 'correct' : 'incorrect') + '">' + (a.correct ? 'Y' : 'N') + '</div>' +
            '<span>' + quiz[a.questionIndex].question + '</span></div>';
    }).join('');
}

function retakeQuiz() {
    startQuiz(state.currentQuiz);
}

function backToQuizzes() {
    document.getElementById('quiz-results').classList.add('hidden');
    document.getElementById('quiz-active').classList.add('hidden');
    document.getElementById('quiz-select').classList.remove('hidden');
    updateQuizScoreDisplays();
}

function updateQuizScoreDisplays() {
    Object.keys(state.quizScores).forEach(id => {
        const el = document.getElementById('quiz-score-' + id);
        if (el) {
            const score = state.quizScores[id];
            el.textContent = 'Best: ' + score + '%';
            el.style.color = score >= 80 ? '#26a69a' : '#ef5350';
        }
    });
}

// =============================================
// GLOSSARY
// =============================================
function renderGlossary() {
    const search = (document.getElementById('glossary-search-input').value || '').toLowerCase();
    const filtered = GLOSSARY.filter(item => {
        const matchesCat = state.glossaryCategory === 'all' || item.cat === state.glossaryCategory;
        const matchesSearch = !search || item.term.toLowerCase().includes(search) || item.def.toLowerCase().includes(search);
        return matchesCat && matchesSearch;
    });

    document.getElementById('glossary-list').innerHTML = filtered.map(item =>
        '<div class="glossary-item">' +
        '<div class="glossary-term">' + item.term + ' <span class="glossary-cat">' + item.cat + '</span></div>' +
        '<div class="glossary-def">' + item.def + '</div></div>'
    ).join('');
}

function filterGlossary() {
    renderGlossary();
}

function filterCategory(cat) {
    state.glossaryCategory = cat;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('[data-cat="' + cat + '"]').classList.add('active');
    renderGlossary();
}

// =============================================
// NOTIFICATIONS
// =============================================
function showNotification(message, type) {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const el = document.createElement('div');
    el.className = 'notification';
    el.style.cssText = 'position:fixed;top:80px;right:24px;padding:12px 24px;border-radius:8px;font-size:14px;font-weight:500;z-index:1000;animation:slideIn 0.3s;' +
        (type === 'success' ? 'background:#26a69a;color:#fff;' : 'background:#ef5350;color:#fff;');
    el.textContent = message;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3000);

    // Add animation
    if (!document.getElementById('notif-style')) {
        const style = document.createElement('style');
        style.id = 'notif-style';
        style.textContent = '@keyframes slideIn{from{transform:translateX(100px);opacity:0}to{transform:translateX(0);opacity:1}}';
        document.head.appendChild(style);
    }
}

// =============================================
// PERSISTENCE
// =============================================
function saveState() {
    localStorage.setItem('ta_balance', state.balance.toString());
    localStorage.setItem('ta_positions', JSON.stringify(state.positions));
    localStorage.setItem('ta_tradeHistory', JSON.stringify(state.tradeHistory));
    localStorage.setItem('ta_totalTrades', state.totalTrades.toString());
}

// =============================================
// INIT
// =============================================
updateHomeStats();
updateQuizScoreDisplays();
