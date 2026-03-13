// =============================================
// LEARNING MODULES DATA
// =============================================
const MODULES = {
    beginner: [
        {
            id: 'b1',
            title: 'What is Trading?',
            desc: 'Understand what trading is, how markets work, and the different types of financial instruments.',
            content: `
                <h2>What is Trading?</h2>
                <p>Trading is the act of buying and selling financial instruments such as stocks, bonds, currencies, or commodities with the goal of making a profit. Unlike investing, which typically involves holding assets for the long term, trading focuses on shorter-term price movements.</p>

                <h3>How Markets Work</h3>
                <p>Financial markets are platforms where buyers and sellers come together to exchange financial instruments. The price of any asset is determined by supply and demand -- when more people want to buy an asset than sell it, the price goes up, and vice versa.</p>

                <div class="key-point">
                    <strong>Key Concept:</strong> Markets are driven by supply and demand. Prices move based on the collective actions of all participants -- from individual retail traders to large institutional investors.
                </div>

                <h3>Types of Financial Instruments</h3>
                <ul>
                    <li><strong>Stocks (Equities):</strong> Shares of ownership in a company. When you buy stock, you own a small piece of that company.</li>
                    <li><strong>Bonds:</strong> Loans you make to governments or companies. They pay you interest over time and return your principal at maturity.</li>
                    <li><strong>Forex (Foreign Exchange):</strong> Trading one currency for another. The largest market in the world by volume.</li>
                    <li><strong>Commodities:</strong> Raw materials like gold, oil, wheat, or coffee that are traded on specialized exchanges.</li>
                    <li><strong>Options:</strong> Contracts that give you the right (but not obligation) to buy or sell an asset at a specific price.</li>
                    <li><strong>ETFs (Exchange-Traded Funds):</strong> Baskets of securities that trade like stocks, offering diversification in a single trade.</li>
                </ul>

                <h3>Market Participants</h3>
                <p>Markets consist of various types of participants:</p>
                <ul>
                    <li><strong>Retail traders:</strong> Individual traders like you, trading with personal funds.</li>
                    <li><strong>Institutional investors:</strong> Banks, hedge funds, pension funds, and insurance companies.</li>
                    <li><strong>Market makers:</strong> Firms that provide liquidity by always being ready to buy or sell.</li>
                    <li><strong>Brokers:</strong> Intermediaries that execute trades on behalf of clients.</li>
                </ul>

                <div class="key-point">
                    <strong>Remember:</strong> As a beginner, start with stocks or ETFs. They are the most straightforward instruments and have plenty of educational resources available.
                </div>
            `
        },
        {
            id: 'b2',
            title: 'Understanding Stock Prices',
            desc: 'Learn how stock prices are determined and what makes them move up or down.',
            content: `
                <h2>Understanding Stock Prices</h2>
                <p>A stock price represents the current market value of one share of a company. It is constantly changing during market hours as buyers and sellers transact.</p>

                <h3>What Determines a Stock Price?</h3>
                <p>At its core, a stock price is determined by what someone is willing to pay for it (the bid) and what someone is willing to sell it for (the ask). The last traded price is what you typically see quoted.</p>

                <h3>Factors That Move Prices</h3>
                <ul>
                    <li><strong>Earnings reports:</strong> Companies report their financial results quarterly. Better-than-expected earnings usually push prices up.</li>
                    <li><strong>Economic data:</strong> Employment numbers, GDP growth, inflation reports, and interest rate decisions affect entire markets.</li>
                    <li><strong>Industry news:</strong> Regulatory changes, technological breakthroughs, or competitive developments.</li>
                    <li><strong>Market sentiment:</strong> The overall mood of investors -- optimism drives buying, fear drives selling.</li>
                    <li><strong>Supply and demand:</strong> Large buy or sell orders, share buybacks, or new share issuances.</li>
                </ul>

                <div class="key-point">
                    <strong>Bid-Ask Spread:</strong> The difference between the highest price a buyer will pay (bid) and the lowest price a seller will accept (ask). A tighter spread usually means a more liquid (actively traded) stock.
                </div>

                <h3>Reading a Stock Quote</h3>
                <p>A typical stock quote includes:</p>
                <ul>
                    <li><strong>Last Price:</strong> The most recent transaction price.</li>
                    <li><strong>Change:</strong> How much the price has moved from the previous close.</li>
                    <li><strong>Volume:</strong> The number of shares traded during the session.</li>
                    <li><strong>Market Cap:</strong> Total market value of all shares (price x shares outstanding).</li>
                    <li><strong>P/E Ratio:</strong> Price-to-earnings ratio -- how much investors pay per dollar of earnings.</li>
                </ul>

                <div class="warning-box">
                    <strong>Important:</strong> Never chase a stock just because its price is going up. Always understand WHY a price is moving before making a trade.
                </div>
            `
        },
        {
            id: 'b3',
            title: 'Types of Orders',
            desc: 'Master the different order types: market, limit, stop, and more.',
            content: `
                <h2>Types of Orders</h2>
                <p>An order is an instruction you give to your broker to buy or sell a security. Understanding order types is essential -- using the wrong order type can cost you money.</p>

                <h3>Market Orders</h3>
                <p>A market order executes immediately at the best available price. It guarantees execution but not the price.</p>
                <ul>
                    <li><strong>Pros:</strong> Fast execution, guaranteed to fill</li>
                    <li><strong>Cons:</strong> You may get a worse price than expected (slippage), especially in volatile markets</li>
                    <li><strong>Best for:</strong> Liquid stocks when you need to get in or out quickly</li>
                </ul>

                <h3>Limit Orders</h3>
                <p>A limit order sets the maximum price you are willing to pay (for buys) or minimum price you are willing to accept (for sells). It guarantees price but not execution.</p>
                <ul>
                    <li><strong>Pros:</strong> Price control, no slippage</li>
                    <li><strong>Cons:</strong> May not execute if the price never reaches your limit</li>
                    <li><strong>Best for:</strong> When you have a specific entry or exit price in mind</li>
                </ul>

                <h3>Stop Orders (Stop-Loss)</h3>
                <p>A stop order becomes a market order once a specified price (the stop price) is reached. Used primarily to limit losses.</p>

                <div class="key-point">
                    <strong>Example:</strong> You buy a stock at $50 and set a stop-loss at $45. If the price drops to $45, your stop order triggers and sells the stock, limiting your loss to $5 per share.
                </div>

                <h3>Stop-Limit Orders</h3>
                <p>Combines a stop order with a limit order. When the stop price is reached, a limit order is placed instead of a market order. Gives more price control but may not execute.</p>

                <h3>Order Duration</h3>
                <ul>
                    <li><strong>Day Order:</strong> Expires at the end of the trading day if not filled.</li>
                    <li><strong>GTC (Good Till Canceled):</strong> Remains active until filled or manually canceled.</li>
                    <li><strong>IOC (Immediate or Cancel):</strong> Fills what it can immediately, cancels the rest.</li>
                </ul>

                <div class="warning-box">
                    <strong>Pro Tip:</strong> Always use limit orders when possible. Market orders in volatile or illiquid stocks can result in significant slippage.
                </div>
            `
        },
        {
            id: 'b4',
            title: 'Reading Charts Basics',
            desc: 'Introduction to candlestick charts, timeframes, and basic price action.',
            content: `
                <h2>Reading Charts: The Basics</h2>
                <p>Charts are a trader's primary tool. They visually represent price movement over time and help identify trends, patterns, and potential trading opportunities.</p>

                <h3>Types of Charts</h3>
                <ul>
                    <li><strong>Line Chart:</strong> Connects closing prices with a line. Simple but loses detail about intraday movement.</li>
                    <li><strong>Bar Chart (OHLC):</strong> Shows Open, High, Low, Close for each period. More detailed than line charts.</li>
                    <li><strong>Candlestick Chart:</strong> The most popular chart type. Uses colored "candles" to show OHLC data visually.</li>
                </ul>

                <h3>Understanding Candlesticks</h3>
                <p>Each candlestick represents one time period (1 minute, 1 hour, 1 day, etc.):</p>
                <ul>
                    <li><strong>Body:</strong> The thick part showing the range between open and close.</li>
                    <li><strong>Wicks/Shadows:</strong> Thin lines above and below showing the high and low.</li>
                    <li><strong>Green/White candle:</strong> Close was higher than open (bullish).</li>
                    <li><strong>Red/Black candle:</strong> Close was lower than open (bearish).</li>
                </ul>

                <div class="key-point">
                    <strong>Timeframes matter:</strong> A stock might look bullish on a daily chart but bearish on a weekly chart. Always check multiple timeframes before making decisions.
                </div>

                <h3>Common Timeframes</h3>
                <ul>
                    <li><strong>Intraday (1m, 5m, 15m):</strong> Used by day traders for short-term entries.</li>
                    <li><strong>Hourly (1H, 4H):</strong> Used by swing traders for multi-day trades.</li>
                    <li><strong>Daily (1D):</strong> The most commonly used timeframe. Good for swing and position trading.</li>
                    <li><strong>Weekly/Monthly:</strong> Used for long-term trend analysis and investing.</li>
                </ul>

                <h3>Volume</h3>
                <p>Volume bars at the bottom of a chart show how many shares were traded in each period. High volume confirms price moves -- a breakout on high volume is more reliable than one on low volume.</p>

                <div class="key-point">
                    <strong>Practice:</strong> Head to the Simulator tab and experiment with reading the candlestick chart. Toggle indicators on and off to see how they overlay on price action.
                </div>
            `
        },
        {
            id: 'b5',
            title: 'Your First Trade',
            desc: 'Step-by-step guide to making your first simulated trade.',
            content: `
                <h2>Making Your First Trade</h2>
                <p>Now that you understand the basics, it is time to make your first trade. We will walk through the entire process using our Paper Trading Simulator.</p>

                <h3>Step 1: Choose Your Stock</h3>
                <p>Select a stock you are familiar with. Major companies like Apple (AAPL), Microsoft (MSFT), or Google (GOOGL) are good starting points because they are liquid and well-covered by analysts.</p>

                <h3>Step 2: Analyze the Chart</h3>
                <p>Before entering a trade, look at:</p>
                <ul>
                    <li>The overall trend -- is the stock going up, down, or sideways?</li>
                    <li>Recent price action -- are there any significant moves or patterns?</li>
                    <li>Volume -- is trading activity increasing or decreasing?</li>
                    <li>Key levels -- are there obvious support or resistance areas?</li>
                </ul>

                <h3>Step 3: Decide Your Trade</h3>
                <ul>
                    <li><strong>Direction:</strong> Do you want to buy (expecting price to go up) or sell short (expecting price to go down)?</li>
                    <li><strong>Size:</strong> How many shares? Start small -- 10 to 50 shares is plenty for practice.</li>
                    <li><strong>Entry:</strong> At what price do you want to enter? Use a limit order for precision.</li>
                    <li><strong>Stop loss:</strong> Where will you exit if the trade goes against you?</li>
                    <li><strong>Take profit:</strong> Where will you take your gains?</li>
                </ul>

                <div class="key-point">
                    <strong>The 1% Rule:</strong> Never risk more than 1-2% of your account on a single trade. With a $100,000 account, that means your maximum loss per trade should be $1,000-$2,000.
                </div>

                <h3>Step 4: Execute and Monitor</h3>
                <p>Place your order, set your stop loss and take profit, and monitor the position. Do not stare at the screen constantly -- let your plan work.</p>

                <h3>Step 5: Review</h3>
                <p>After closing the trade, review what happened:</p>
                <ul>
                    <li>Did you follow your plan?</li>
                    <li>Was your analysis correct?</li>
                    <li>What would you do differently?</li>
                </ul>

                <div class="warning-box">
                    <strong>Golden Rule:</strong> Never trade with money you cannot afford to lose. Always practice with paper trading before risking real capital.
                </div>
            `
        }
    ],
    intermediate: [
        {
            id: 'i1',
            title: 'Technical Indicators',
            desc: 'Learn SMA, EMA, RSI, MACD, and Bollinger Bands for analyzing price trends.',
            content: `
                <h2>Technical Indicators</h2>
                <p>Technical indicators are mathematical calculations based on price, volume, or open interest. They help traders identify trends, momentum, and potential reversal points.</p>

                <h3>Moving Averages</h3>
                <p>Moving averages smooth out price data to show the underlying trend.</p>
                <ul>
                    <li><strong>Simple Moving Average (SMA):</strong> The average closing price over a specified number of periods. A 20-day SMA adds up the last 20 closing prices and divides by 20.</li>
                    <li><strong>Exponential Moving Average (EMA):</strong> Gives more weight to recent prices, making it more responsive to new information. The 12 and 26-day EMAs are commonly used.</li>
                </ul>

                <div class="key-point">
                    <strong>Golden Cross / Death Cross:</strong> When a shorter-term MA (e.g., 50-day) crosses above a longer-term MA (e.g., 200-day), it is called a "golden cross" -- a bullish signal. The reverse is a "death cross" -- bearish.
                </div>

                <h3>Relative Strength Index (RSI)</h3>
                <p>RSI measures the speed and change of price movements on a scale of 0 to 100.</p>
                <ul>
                    <li>Above 70: Overbought -- the stock may be due for a pullback.</li>
                    <li>Below 30: Oversold -- the stock may be due for a bounce.</li>
                    <li>50 line: Acts as a trend divider. Above 50 suggests bullish momentum.</li>
                </ul>

                <h3>MACD (Moving Average Convergence Divergence)</h3>
                <p>MACD shows the relationship between two EMAs (typically 12 and 26-period):</p>
                <ul>
                    <li><strong>MACD Line:</strong> 12 EMA minus 26 EMA</li>
                    <li><strong>Signal Line:</strong> 9-period EMA of the MACD line</li>
                    <li><strong>Histogram:</strong> Difference between MACD and Signal line</li>
                    <li>Crossovers of MACD above/below the signal line generate buy/sell signals.</li>
                </ul>

                <h3>Bollinger Bands</h3>
                <p>Bollinger Bands consist of a middle SMA band with upper and lower bands at 2 standard deviations:</p>
                <ul>
                    <li>Price touching the upper band may indicate overbought conditions.</li>
                    <li>Price touching the lower band may indicate oversold conditions.</li>
                    <li>Band squeeze (bands narrowing) often precedes a significant price move.</li>
                </ul>

                <div class="warning-box">
                    <strong>Warning:</strong> No single indicator is reliable on its own. Always use multiple indicators together and confirm signals with price action.
                </div>
            `
        },
        {
            id: 'i2',
            title: 'Support and Resistance',
            desc: 'Identify key price levels where stocks tend to reverse or break through.',
            content: `
                <h2>Support and Resistance</h2>
                <p>Support and resistance are among the most important concepts in technical analysis. They represent price levels where buying or selling pressure historically concentrates.</p>

                <h3>Support</h3>
                <p>A support level is a price floor where buying interest is strong enough to prevent further decline. Think of it as a "bounce" level.</p>
                <ul>
                    <li>Formed at previous lows, round numbers, or moving averages.</li>
                    <li>The more times a support level is tested, the stronger it becomes.</li>
                    <li>When support breaks, it often becomes resistance (role reversal).</li>
                </ul>

                <h3>Resistance</h3>
                <p>A resistance level is a price ceiling where selling pressure is strong enough to prevent further advance. Think of it as a "rejection" level.</p>
                <ul>
                    <li>Formed at previous highs, round numbers, or moving averages.</li>
                    <li>When resistance breaks, it often becomes support.</li>
                    <li>Breakouts above resistance on high volume are significant bullish signals.</li>
                </ul>

                <div class="key-point">
                    <strong>How to Trade Support/Resistance:</strong><br>
                    - Buy near support with a stop loss just below it.<br>
                    - Sell near resistance with a stop loss just above it.<br>
                    - Trade breakouts when price convincingly breaks through a level on high volume.
                </div>

                <h3>Drawing Support and Resistance</h3>
                <p>Look for areas where price has repeatedly reversed. Use horizontal lines at these levels. Support and resistance are zones, not exact prices -- allow for some flexibility.</p>

                <h3>Dynamic Support/Resistance</h3>
                <p>Moving averages act as dynamic (moving) support and resistance levels. In an uptrend, the 20-day or 50-day SMA often acts as support. In a downtrend, they act as resistance.</p>
            `
        },
        {
            id: 'i3',
            title: 'Chart Patterns',
            desc: 'Recognize head and shoulders, double tops/bottoms, triangles, and flags.',
            content: `
                <h2>Chart Patterns</h2>
                <p>Chart patterns are formations created by price movements that tend to repeat. Recognizing these patterns can help predict future price direction.</p>

                <h3>Reversal Patterns</h3>
                <p>These patterns signal that the current trend is about to change direction:</p>
                <ul>
                    <li><strong>Head and Shoulders:</strong> Three peaks with the middle one highest. The "neckline" connects the two troughs. A break below the neckline signals a bearish reversal.</li>
                    <li><strong>Inverse Head and Shoulders:</strong> The mirror image -- signals a bullish reversal.</li>
                    <li><strong>Double Top:</strong> Two peaks at approximately the same price. Signals that buyers could not push higher -- bearish reversal.</li>
                    <li><strong>Double Bottom:</strong> Two troughs at approximately the same price. Signals that sellers could not push lower -- bullish reversal.</li>
                </ul>

                <h3>Continuation Patterns</h3>
                <p>These patterns signal that the current trend will likely continue:</p>
                <ul>
                    <li><strong>Flags and Pennants:</strong> Short consolidation periods after a sharp move. The trend usually continues in the direction of the prior move.</li>
                    <li><strong>Triangles:</strong> Price consolidates between converging trendlines. Ascending triangles are bullish, descending are bearish, symmetrical can break either way.</li>
                    <li><strong>Rectangles/Channels:</strong> Price bounces between parallel support and resistance lines.</li>
                </ul>

                <div class="key-point">
                    <strong>Pattern Trading Rules:</strong><br>
                    1. Wait for the pattern to complete -- do not anticipate.<br>
                    2. Confirm with volume -- breakouts should have increased volume.<br>
                    3. Set a price target based on the pattern's height.<br>
                    4. Always use a stop loss in case the pattern fails.
                </div>

                <div class="warning-box">
                    <strong>Reality Check:</strong> Patterns are guidelines, not guarantees. They fail regularly. Never risk more than you can afford on any single pattern trade.
                </div>
            `
        },
        {
            id: 'i4',
            title: 'Trend Analysis',
            desc: 'Learn to identify uptrends, downtrends, and sideways markets. Know when to trade and when to wait.',
            content: `
                <h2>Trend Analysis</h2>
                <p>"The trend is your friend" is one of the oldest sayings in trading. Understanding and trading with the trend dramatically improves your odds of success.</p>

                <h3>Identifying Trends</h3>
                <ul>
                    <li><strong>Uptrend:</strong> Higher highs and higher lows. Price is generally moving upward.</li>
                    <li><strong>Downtrend:</strong> Lower highs and lower lows. Price is generally moving downward.</li>
                    <li><strong>Sideways (Range):</strong> No clear direction. Price oscillates between support and resistance.</li>
                </ul>

                <h3>Trendlines</h3>
                <p>Draw trendlines by connecting at least two significant lows (uptrend) or two significant highs (downtrend). A valid trendline should have at least two touches, preferably three.</p>

                <div class="key-point">
                    <strong>Trading the Trend:</strong><br>
                    - In an uptrend: Look for buying opportunities on pullbacks to support/trendline.<br>
                    - In a downtrend: Look for selling opportunities on rallies to resistance/trendline.<br>
                    - In a range: Buy near support, sell near resistance, or wait for a breakout.
                </div>

                <h3>Trend Strength</h3>
                <p>Not all trends are equal. A strong trend has:</p>
                <ul>
                    <li>Clean, consistent higher highs/higher lows (or lower highs/lower lows)</li>
                    <li>Price staying above key moving averages (in an uptrend)</li>
                    <li>Increasing volume on trend-direction moves</li>
                    <li>Decreasing volume on counter-trend pullbacks</li>
                </ul>

                <h3>When Trends End</h3>
                <p>Watch for these warning signs:</p>
                <ul>
                    <li>Trendline break on significant volume</li>
                    <li>Failure to make new highs (in uptrend) or new lows (in downtrend)</li>
                    <li>Divergence between price and indicators (e.g., price makes new high but RSI does not)</li>
                    <li>Climactic volume at the end of a trend (exhaustion)</li>
                </ul>
            `
        }
    ],
    advanced: [
        {
            id: 'a1',
            title: 'Risk Management Mastery',
            desc: 'Position sizing, risk-reward ratios, portfolio heat, and drawdown management.',
            content: `
                <h2>Risk Management Mastery</h2>
                <p>Risk management is the single most important skill in trading. Even the best strategy will fail without proper risk management. Professional traders focus on managing risk first and profits second.</p>

                <h3>Position Sizing</h3>
                <p>Position sizing determines how many shares or contracts to trade based on your risk tolerance:</p>
                <ul>
                    <li><strong>Fixed dollar risk:</strong> Risk a fixed dollar amount per trade (e.g., $500).</li>
                    <li><strong>Percentage risk:</strong> Risk a fixed percentage of your account (e.g., 1-2%).</li>
                    <li><strong>Formula:</strong> Position Size = Risk Amount / (Entry Price - Stop Loss Price)</li>
                </ul>

                <div class="key-point">
                    <strong>Example:</strong> Account = $100,000. Risk = 1% = $1,000. Entry = $50. Stop = $47.<br>
                    Position Size = $1,000 / ($50 - $47) = $1,000 / $3 = 333 shares.
                </div>

                <h3>Risk-Reward Ratio</h3>
                <p>The risk-reward ratio compares potential loss to potential gain:</p>
                <ul>
                    <li>A 1:2 ratio means you risk $1 to potentially make $2.</li>
                    <li>With a 1:2 ratio, you only need to be right 34% of the time to break even.</li>
                    <li>Always aim for at least 1:2 risk-reward. Avoid trades with poor ratios.</li>
                </ul>

                <h3>Portfolio Heat</h3>
                <p>Portfolio heat is the total amount of capital at risk across all open positions. Keep total portfolio risk below 5-6% at any time.</p>

                <h3>Drawdown Management</h3>
                <p>A drawdown is the decline from a peak to a trough in your account value:</p>
                <ul>
                    <li>Reduce position sizes after losses -- do not increase them to "make it back."</li>
                    <li>Set a daily/weekly maximum loss and stop trading when reached.</li>
                    <li>A 50% drawdown requires a 100% gain to recover -- protect your capital.</li>
                </ul>

                <div class="warning-box">
                    <strong>Critical Rule:</strong> If you lose 3 trades in a row, stop trading for the day. Review your trades, clear your head, and come back fresh. Revenge trading is the fastest way to blow up an account.
                </div>
            `
        },
        {
            id: 'a2',
            title: 'Trading Psychology',
            desc: 'Master the mental game: fear, greed, FOMO, discipline, and building a trading plan.',
            content: `
                <h2>Trading Psychology</h2>
                <p>The biggest obstacle to consistent profitability is not strategy -- it is your own mind. Understanding and managing your psychological tendencies is essential.</p>

                <h3>The Four Enemies</h3>
                <ul>
                    <li><strong>Fear:</strong> Prevents you from taking valid setups. Causes premature exits. Solution: Trust your system and accept that losses are part of the game.</li>
                    <li><strong>Greed:</strong> Causes over-sizing, holding winners too long, or taking poor setups. Solution: Follow your plan -- take profits at predetermined levels.</li>
                    <li><strong>FOMO (Fear of Missing Out):</strong> Chasing stocks that have already moved. Solution: There will always be another opportunity. Let missed trades go.</li>
                    <li><strong>Revenge Trading:</strong> Trying to recover losses with bigger, riskier trades. Solution: Set daily loss limits and walk away when reached.</li>
                </ul>

                <div class="key-point">
                    <strong>Key Insight:</strong> Successful trading is boring. It is the same setups, the same risk management, the same discipline day after day. If your trading feels exciting, you are probably doing something wrong.
                </div>

                <h3>Building a Trading Plan</h3>
                <p>Every professional trader has a written trading plan that covers:</p>
                <ul>
                    <li>Markets and instruments you will trade</li>
                    <li>Timeframes you will analyze</li>
                    <li>Entry criteria (specific conditions that must be met)</li>
                    <li>Exit criteria (stop loss and take profit rules)</li>
                    <li>Position sizing rules</li>
                    <li>Maximum daily/weekly loss limits</li>
                    <li>Trading hours and routines</li>
                </ul>

                <h3>Keeping a Trading Journal</h3>
                <p>Record every trade including:</p>
                <ul>
                    <li>Entry and exit prices</li>
                    <li>Reason for the trade</li>
                    <li>What went right and wrong</li>
                    <li>Your emotional state</li>
                    <li>Screenshot of the chart</li>
                </ul>

                <div class="warning-box">
                    <strong>Truth:</strong> 80-90% of retail traders lose money. The primary difference between winners and losers is discipline, not intelligence or strategy. Follow your plan.
                </div>
            `
        },
        {
            id: 'a3',
            title: 'Fundamental Analysis',
            desc: 'Evaluate companies using financial statements, ratios, and valuation metrics.',
            content: `
                <h2>Fundamental Analysis</h2>
                <p>Fundamental analysis evaluates a company's intrinsic value by examining its financial health, competitive position, and growth prospects. It answers the question: "Is this company worth buying at this price?"</p>

                <h3>Key Financial Statements</h3>
                <ul>
                    <li><strong>Income Statement:</strong> Shows revenue, expenses, and profit over a period. Look at revenue growth, profit margins, and earnings per share (EPS).</li>
                    <li><strong>Balance Sheet:</strong> Shows assets, liabilities, and equity at a point in time. Assess debt levels, cash reserves, and book value.</li>
                    <li><strong>Cash Flow Statement:</strong> Shows actual cash moving in and out. Free cash flow is particularly important -- it is the cash available after capital expenditures.</li>
                </ul>

                <h3>Key Valuation Ratios</h3>
                <ul>
                    <li><strong>P/E Ratio:</strong> Price / Earnings per share. Compare to industry average. Lower may indicate undervaluation.</li>
                    <li><strong>P/B Ratio:</strong> Price / Book value. Below 1 may indicate a bargain (or problems).</li>
                    <li><strong>PEG Ratio:</strong> P/E / Earnings growth rate. Below 1 suggests undervaluation relative to growth.</li>
                    <li><strong>Debt-to-Equity:</strong> Total debt / Shareholder equity. Lower is generally better.</li>
                    <li><strong>ROE:</strong> Return on equity. Higher indicates more efficient use of shareholder capital.</li>
                </ul>

                <div class="key-point">
                    <strong>Combined Approach:</strong> The best traders combine fundamental analysis (what to trade) with technical analysis (when to trade). Fundamentals tell you the quality of the company; technicals tell you the optimal entry and exit points.
                </div>

                <h3>Red Flags</h3>
                <ul>
                    <li>Declining revenue over multiple quarters</li>
                    <li>Increasing debt without corresponding revenue growth</li>
                    <li>Negative free cash flow</li>
                    <li>Frequent changes in management or auditors</li>
                    <li>Earnings consistently missing analyst estimates</li>
                </ul>
            `
        }
    ]
};

// =============================================
// QUIZ DATA
// =============================================
const QUIZZES = {
    basics: [
        {
            question: "What is the primary factor that determines a stock's price?",
            options: ["The company's CEO", "Supply and demand", "The stock exchange it's listed on", "The company's age"],
            correct: 1,
            explanation: "Stock prices are determined by supply and demand. When more people want to buy a stock than sell it, the price goes up, and vice versa."
        },
        {
            question: "Which order type guarantees execution but not price?",
            options: ["Limit order", "Stop-limit order", "Market order", "GTC order"],
            correct: 2,
            explanation: "A market order executes immediately at the best available price. It guarantees execution but the price may differ from what you see quoted."
        },
        {
            question: "What does a green (or white) candlestick indicate?",
            options: ["The stock lost value", "High trading volume", "The close was higher than the open", "The stock hit a new high"],
            correct: 2,
            explanation: "A green/white candlestick means the closing price was higher than the opening price for that period -- a bullish candle."
        },
        {
            question: "What is the bid-ask spread?",
            options: ["The daily price range", "The difference between highest buy price and lowest sell price", "The company's profit margin", "The difference between stock price and book value"],
            correct: 1,
            explanation: "The bid-ask spread is the difference between the highest price a buyer is willing to pay (bid) and the lowest price a seller is willing to accept (ask)."
        },
        {
            question: "Which financial instrument represents ownership in a company?",
            options: ["Bond", "Stock (equity)", "Option", "Commodity"],
            correct: 1,
            explanation: "Stocks (equities) represent shares of ownership in a company. When you buy stock, you own a small piece of that company."
        },
        {
            question: "What is an ETF?",
            options: ["A type of bond", "A basket of securities that trades like a stock", "A government regulation", "A trading strategy"],
            correct: 1,
            explanation: "An ETF (Exchange-Traded Fund) is a basket of securities that trades on an exchange like a stock, offering diversification in a single trade."
        },
        {
            question: "What does high volume during a price move indicate?",
            options: ["The move is unreliable", "The move has strong conviction", "The stock is overpriced", "Trading should be avoided"],
            correct: 1,
            explanation: "High volume confirms price moves. A breakout or trend move on high volume is more reliable because it shows strong participation from traders."
        },
        {
            question: "What is the 1% rule in trading?",
            options: ["Only trade 1% of the time", "Markets move 1% per day on average", "Never risk more than 1% of your account on a single trade", "Keep 1% of your portfolio in cash"],
            correct: 2,
            explanation: "The 1% rule states you should never risk more than 1% of your total account on any single trade. This protects against catastrophic losses."
        },
        {
            question: "Which type of chart is most popular among traders?",
            options: ["Line chart", "Bar chart", "Candlestick chart", "Point and figure chart"],
            correct: 2,
            explanation: "Candlestick charts are the most popular because they visually display open, high, low, and close data in an easy-to-read format."
        },
        {
            question: "What should you always set when entering a trade?",
            options: ["A price alert", "A stop loss", "An automatic buy order", "A margin account"],
            correct: 1,
            explanation: "Always set a stop loss to limit potential losses. It automatically exits your position if the price moves against you beyond your risk tolerance."
        }
    ],
    technical: [
        {
            question: "What does the 'golden cross' refer to?",
            options: ["When price crosses above resistance", "When a shorter MA crosses above a longer MA", "When RSI crosses above 70", "When volume exceeds the 50-day average"],
            correct: 1,
            explanation: "A golden cross occurs when a shorter-term moving average (e.g., 50-day) crosses above a longer-term moving average (e.g., 200-day), signaling a bullish trend."
        },
        {
            question: "An RSI reading above 70 typically indicates:",
            options: ["Oversold conditions", "Neutral momentum", "Overbought conditions", "A trend reversal is impossible"],
            correct: 2,
            explanation: "An RSI above 70 indicates overbought conditions -- the stock may have risen too quickly and could be due for a pullback."
        },
        {
            question: "What is a 'head and shoulders' pattern?",
            options: ["A continuation pattern", "A reversal pattern with three peaks, middle one highest", "A trend acceleration pattern", "A gap pattern"],
            correct: 1,
            explanation: "Head and shoulders is a reversal pattern consisting of three peaks where the middle peak (head) is highest and the two outer peaks (shoulders) are lower."
        },
        {
            question: "When Bollinger Bands squeeze (narrow), it typically signals:",
            options: ["Low volatility, often preceding a big move", "The trend is ending", "The stock is overvalued", "Trading should stop"],
            correct: 0,
            explanation: "A Bollinger Band squeeze indicates low volatility. Periods of low volatility are often followed by significant price moves in either direction."
        },
        {
            question: "In an uptrend, what pattern of highs and lows do you see?",
            options: ["Lower highs and lower lows", "Higher highs and higher lows", "Equal highs and equal lows", "Random highs and lows"],
            correct: 1,
            explanation: "An uptrend is characterized by a series of higher highs and higher lows, showing consistent upward momentum."
        },
        {
            question: "What does MACD stand for?",
            options: ["Market Average Cumulative Divergence", "Moving Average Convergence Divergence", "Maximum Adjusted Close Deviation", "Market Analysis Chart Display"],
            correct: 1,
            explanation: "MACD stands for Moving Average Convergence Divergence. It shows the relationship between two exponential moving averages of a security's price."
        },
        {
            question: "When support breaks, it often becomes:",
            options: ["Stronger support", "A gap", "Resistance", "Irrelevant"],
            correct: 2,
            explanation: "This is called 'role reversal' -- when a support level is broken, it often acts as resistance on subsequent rallies back to that level."
        },
        {
            question: "A 'double bottom' pattern is:",
            options: ["A bearish reversal pattern", "A bullish reversal pattern", "A continuation pattern", "An indicator, not a pattern"],
            correct: 1,
            explanation: "A double bottom is a bullish reversal pattern where price makes two troughs at approximately the same level, showing sellers could not push lower."
        },
        {
            question: "Which moving average is more responsive to recent price changes?",
            options: ["Simple Moving Average (SMA)", "Exponential Moving Average (EMA)", "Both are equally responsive", "Neither responds to price changes"],
            correct: 1,
            explanation: "The EMA gives more weight to recent prices, making it more responsive to new information compared to the SMA which weights all prices equally."
        },
        {
            question: "What does bearish divergence mean?",
            options: ["Price and indicator are both rising", "Price makes a new high but the indicator does not", "The stock is in a downtrend", "Volume is increasing"],
            correct: 1,
            explanation: "Bearish divergence occurs when price makes a new high but a momentum indicator (like RSI) fails to make a new high, suggesting weakening momentum."
        }
    ],
    risk: [
        {
            question: "What is the maximum recommended portfolio heat (total risk across all positions)?",
            options: ["1-2%", "5-6%", "15-20%", "25-30%"],
            correct: 1,
            explanation: "Most professionals recommend keeping total portfolio risk (portfolio heat) below 5-6% at any given time to protect against correlated losses."
        },
        {
            question: "How do you calculate position size using the percentage risk method?",
            options: ["Account size x risk percentage", "Risk amount / (Entry - Stop loss)", "Entry price x number of shares", "Account size / number of positions"],
            correct: 1,
            explanation: "Position size = Risk Amount / (Entry Price - Stop Loss Price). This ensures your dollar risk stays constant regardless of the stock's price."
        },
        {
            question: "What risk-reward ratio should you aim for at minimum?",
            options: ["1:0.5", "1:1", "1:2", "1:5"],
            correct: 2,
            explanation: "Aim for at least a 1:2 risk-reward ratio. This means for every dollar you risk, you should target at least two dollars in potential profit."
        },
        {
            question: "A 50% drawdown requires what percentage gain to recover?",
            options: ["50%", "75%", "100%", "150%"],
            correct: 2,
            explanation: "If you lose 50% of $100,000, you have $50,000. To get back to $100,000, you need a 100% gain on the $50,000 -- this is why drawdown management is critical."
        },
        {
            question: "What should you do after 3 consecutive losing trades?",
            options: ["Double your position size to recover", "Stop trading and review your approach", "Switch to a different market", "Ignore it, losses happen"],
            correct: 1,
            explanation: "After consecutive losses, stop trading for the day. Review your trades, check if your strategy is still valid, clear your emotions, and come back fresh."
        },
        {
            question: "What is a stop-loss order?",
            options: ["An order to buy more shares", "An order to automatically exit a losing position at a predetermined price", "An order to lock in profits", "An order to prevent buying"],
            correct: 1,
            explanation: "A stop-loss order automatically sells your position when the price drops to a specified level, limiting your maximum loss on the trade."
        },
        {
            question: "Why is position sizing more important than win rate?",
            options: ["It's not, win rate is everything", "Because one large loss can wipe out many small wins", "Because it determines the stock price", "Because brokers require it"],
            correct: 1,
            explanation: "Without proper position sizing, one oversized loss can erase the profits from many winning trades. Risk management keeps you in the game long-term."
        },
        {
            question: "What is diversification in the context of risk management?",
            options: ["Buying more of the same stock", "Spreading investments across different assets to reduce risk", "Only trading during certain hours", "Using multiple brokers"],
            correct: 1,
            explanation: "Diversification means spreading your capital across different assets, sectors, or strategies so that a loss in one area doesn't devastate your entire portfolio."
        },
        {
            question: "When should you increase your position size?",
            options: ["After a losing streak to recover faster", "When you feel confident about a trade", "After a proven period of consistent profitability", "Never, keep it the same always"],
            correct: 2,
            explanation: "Only increase position size after demonstrating consistent profitability over a significant number of trades. Scale up gradually, never in response to emotions."
        },
        {
            question: "What is the most important rule of risk management?",
            options: ["Never take losses", "Always use leverage", "Never risk money you cannot afford to lose", "Always go all-in on high-conviction trades"],
            correct: 2,
            explanation: "The cardinal rule: never risk money you cannot afford to lose. Trading capital should be money you are prepared to lose entirely without it affecting your life."
        }
    ],
    psychology: [
        {
            question: "What is FOMO in trading?",
            options: ["A technical indicator", "Fear of Missing Out -- chasing stocks that have already moved", "A type of order", "A chart pattern"],
            correct: 1,
            explanation: "FOMO (Fear of Missing Out) causes traders to chase stocks that have already made big moves, leading to buying at peaks or entering poor setups."
        },
        {
            question: "What is revenge trading?",
            options: ["Trading competitors of your losing stock", "Making bigger, riskier trades to recover losses", "Short selling after a loss", "Trading during after-hours"],
            correct: 1,
            explanation: "Revenge trading is the emotional response to losses where traders take bigger, riskier trades trying to quickly recover -- it usually leads to even bigger losses."
        },
        {
            question: "According to statistics, what percentage of retail traders lose money?",
            options: ["10-20%", "30-40%", "50-60%", "80-90%"],
            correct: 3,
            explanation: "Studies consistently show 80-90% of retail traders lose money. The primary differentiator between winners and losers is discipline, not intelligence or strategy."
        },
        {
            question: "What is the purpose of a trading journal?",
            options: ["To show off to other traders", "To track and learn from your trades and emotions", "To calculate taxes", "To predict future prices"],
            correct: 1,
            explanation: "A trading journal helps you track patterns in your behavior, identify recurring mistakes, and continuously improve by learning from both winning and losing trades."
        },
        {
            question: "What does it mean when people say 'successful trading is boring'?",
            options: ["Trading is not enjoyable", "Consistent profits come from repeating the same disciplined process", "You should trade less frequently", "Markets are predictable"],
            correct: 1,
            explanation: "Consistently profitable trading involves repeating the same setups, the same risk management, with the same discipline. Excitement often means you're taking excessive risk."
        },
        {
            question: "How should you handle a losing streak?",
            options: ["Increase position sizes to recover faster", "Blame the market and keep trading", "Reduce size, review your process, and take a break if needed", "Switch to a completely different strategy"],
            correct: 2,
            explanation: "During a losing streak: reduce position sizes, review your trades for pattern errors, take a mental break, and only resume when you can trade your plan objectively."
        },
        {
            question: "What is confirmation bias in trading?",
            options: ["Confirming a trade was executed", "Only seeking information that supports your existing view", "Waiting for multiple signals before trading", "A type of order confirmation"],
            correct: 1,
            explanation: "Confirmation bias is the tendency to only look for evidence that confirms your existing opinion while ignoring contradictory data -- a dangerous habit in trading."
        },
        {
            question: "Why do many traders fail to follow their trading plan?",
            options: ["Their plans are too complicated", "Emotions override rational decision-making", "Markets are completely random", "Technology prevents it"],
            correct: 1,
            explanation: "Emotions -- fear, greed, excitement, frustration -- are the primary reason traders deviate from their plans. Developing emotional discipline is essential."
        },
        {
            question: "What is the correct mindset about losses?",
            options: ["Good traders never take losses", "Losses are failures that should be avoided", "Losses are a normal cost of doing business", "You should hold losing positions until they recover"],
            correct: 2,
            explanation: "Losses are inevitable and a normal part of trading. The key is to keep them small and controlled. Professional traders focus on managing losses, not eliminating them."
        },
        {
            question: "What is the most important element of a trading plan?",
            options: ["Entry criteria", "Profit targets", "Risk management rules", "Technical indicators to use"],
            correct: 2,
            explanation: "Risk management rules are the most important element because they protect your capital. Without proper risk management, even the best strategy will eventually fail."
        }
    ]
};

// =============================================
// GLOSSARY DATA
// =============================================
const GLOSSARY = [
    { term: "Ask Price", def: "The lowest price at which a seller is willing to sell a security. Also called the offer price.", cat: "basics" },
    { term: "Bear Market", def: "A market condition where prices are falling or expected to fall, typically defined as a decline of 20% or more from recent highs.", cat: "basics" },
    { term: "Bid Price", def: "The highest price a buyer is willing to pay for a security.", cat: "basics" },
    { term: "Blue Chip", def: "A large, well-established, financially sound company with a history of reliable performance. Examples: Apple, Microsoft, Johnson & Johnson.", cat: "basics" },
    { term: "Bollinger Bands", def: "A technical indicator with a middle SMA band and upper/lower bands at 2 standard deviations. Used to identify overbought/oversold conditions and volatility.", cat: "analysis" },
    { term: "Broker", def: "An intermediary that facilitates buying and selling of securities on behalf of clients.", cat: "basics" },
    { term: "Bull Market", def: "A market condition where prices are rising or expected to rise, typically defined as a rise of 20% or more from recent lows.", cat: "basics" },
    { term: "Candlestick", def: "A chart element showing open, high, low, and close prices for a period. Green/white = bullish (close > open), Red/black = bearish (close < open).", cat: "analysis" },
    { term: "Day Trading", def: "Buying and selling securities within the same trading day. Positions are not held overnight.", cat: "basics" },
    { term: "Diversification", def: "Spreading investments across different assets, sectors, or strategies to reduce risk.", cat: "risk" },
    { term: "Dividend", def: "A payment made by a company to its shareholders, usually from profits. Expressed as a per-share amount or yield percentage.", cat: "basics" },
    { term: "Drawdown", def: "The decline from a peak to a trough in account value. A 50% drawdown requires a 100% gain to recover.", cat: "risk" },
    { term: "EMA", def: "Exponential Moving Average. A moving average that gives more weight to recent prices, making it more responsive than the SMA.", cat: "analysis" },
    { term: "ETF", def: "Exchange-Traded Fund. A basket of securities that trades on an exchange like a stock, offering diversification in a single trade.", cat: "basics" },
    { term: "FOMO", def: "Fear of Missing Out. The emotional urge to chase a stock that has already made a significant move, often leading to buying at peaks.", cat: "risk" },
    { term: "Fundamental Analysis", def: "Evaluating a security's intrinsic value by examining financial statements, industry conditions, and economic factors.", cat: "analysis" },
    { term: "GTC Order", def: "Good Till Canceled. An order that remains active until it is filled or the trader cancels it.", cat: "orders" },
    { term: "Limit Order", def: "An order to buy or sell at a specific price or better. Guarantees price but not execution.", cat: "orders" },
    { term: "Liquidity", def: "How easily a security can be bought or sold without significantly affecting its price. High volume stocks are more liquid.", cat: "basics" },
    { term: "MACD", def: "Moving Average Convergence Divergence. An indicator showing the relationship between two EMAs. Used for trend and momentum signals.", cat: "analysis" },
    { term: "Margin", def: "Borrowed money from a broker used to purchase securities. Amplifies both gains and losses.", cat: "risk" },
    { term: "Market Cap", def: "Market Capitalization. The total market value of a company's outstanding shares (share price x total shares).", cat: "basics" },
    { term: "Market Order", def: "An order to buy or sell immediately at the best available price. Guarantees execution but not price.", cat: "orders" },
    { term: "P/E Ratio", def: "Price-to-Earnings Ratio. Stock price divided by earnings per share. Used to assess if a stock is overvalued or undervalued.", cat: "analysis" },
    { term: "Paper Trading", def: "Simulated trading with virtual money to practice strategies without risking real capital.", cat: "basics" },
    { term: "Portfolio Heat", def: "The total percentage of capital at risk across all open positions. Should be kept below 5-6%.", cat: "risk" },
    { term: "Position Sizing", def: "Determining how many shares to trade based on account size, risk tolerance, and stop-loss distance.", cat: "risk" },
    { term: "Resistance", def: "A price level where selling pressure tends to prevent further price increases. When broken, often becomes support.", cat: "analysis" },
    { term: "Risk-Reward Ratio", def: "The ratio of potential loss to potential gain on a trade. A 1:2 ratio risks $1 to potentially make $2.", cat: "risk" },
    { term: "RSI", def: "Relative Strength Index. A momentum indicator ranging from 0-100. Above 70 = overbought, below 30 = oversold.", cat: "analysis" },
    { term: "Short Selling", def: "Selling borrowed shares with the expectation of buying them back at a lower price. Profits when prices fall.", cat: "orders" },
    { term: "Slippage", def: "The difference between the expected price of a trade and the actual price at which it executes.", cat: "orders" },
    { term: "SMA", def: "Simple Moving Average. The average closing price over a specified number of periods. Used to identify trends.", cat: "analysis" },
    { term: "Stop-Loss Order", def: "An order to sell a security when it reaches a certain price, designed to limit losses on a position.", cat: "orders" },
    { term: "Support", def: "A price level where buying pressure tends to prevent further price declines. When broken, often becomes resistance.", cat: "analysis" },
    { term: "Swing Trading", def: "A trading style that holds positions for days to weeks, aiming to profit from short-to-medium term price swings.", cat: "basics" },
    { term: "Technical Analysis", def: "Analyzing price charts, patterns, and indicators to predict future price movements based on historical data.", cat: "analysis" },
    { term: "Trend", def: "The general direction of price movement. Uptrend = higher highs and higher lows. Downtrend = lower highs and lower lows.", cat: "analysis" },
    { term: "Volatility", def: "A measure of how much and how quickly a security's price moves. Higher volatility = larger price swings.", cat: "risk" },
    { term: "Volume", def: "The number of shares or contracts traded in a security during a given period. Confirms the strength of price moves.", cat: "analysis" }
];
