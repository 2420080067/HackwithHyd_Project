document.addEventListener('DOMContentLoaded', () => {

    // DOM Elements

    const authButton = document.getElementById('auth-button');

    const authModal = document.getElementById('auth-modal');

    const pricingModal = document.getElementById('pricing-modal');

    const closeButtons = document.querySelectorAll('.close-button');

    const generateAdviceBtn = document.getElementById('generate-advice-btn');

    const stockInput = document.getElementById('stock-input');

    const creditDisplay = document.getElementById('credit-display');

    const resultsContainer = document.getElementById('results-container');

    const analysisResultsSection = document.getElementById('analysis-results');



    // Navigation Links and Pages

    const navLinks = document.querySelectorAll('.nav-link');

    const pages = document.querySelectorAll('.page-content');

    const goPricingBtn = document.getElementById('go-to-pricing-btn');



    // Dashboard Elements

    const dashboardCredits = document.getElementById('dashboard-credits');

    const historyList = document.getElementById('history-list');



    // Authentication Modal Elements

    const authTitle = document.getElementById('auth-title');

    const loginForm = document.getElementById('login-form');

    const signupForm = document.getElementById('signup-form');

    const loginToggle = document.getElementById('login-toggle');

    const signupToggle = document.getElementById('signup-toggle');



    // State

    let userLoggedIn = false;

    let userCredits = 0; // Simulated

    const analysisCost = 2;



    // Simulated user data and history

    const userData = {

        name: 'John Doe',

        email: 'john.doe@example.com'

    };

    let analysisHistory = [

        { symbol: 'AAPL', statement: 'Excellent: Strong buy signal.' },

        { symbol: 'MSFT', statement: 'Bad: Sell holding, do not buy.' },

    ];



    // --- Core Functions ---



    function updateAuthState() {

        const loggedInText = `My Account (${userData.name})`;

        const loggedOutText = 'Login/Sign Up';



        if (userLoggedIn) {

            authButton.textContent = loggedInText;

            authButton.classList.add('dropdown-btn');

            creditDisplay.textContent = `Credits Remaining: ${userCredits}`;

            dashboardCredits.textContent = userCredits;

        } else {

            authButton.textContent = loggedOutText;

            authButton.classList.remove('dropdown-btn');

            creditDisplay.textContent = 'Log in for 20 free credits.';

            dashboardCredits.textContent = 'N/A';

        }

    }



    function showPage(pageId) {

        pages.forEach(page => {

            page.classList.add('hidden');

        });

        document.getElementById(pageId).classList.remove('hidden');

    }



    function renderHistory() {

        historyList.innerHTML = '';

        analysisHistory.forEach(item => {

            const li = document.createElement('li');

            li.textContent = `${item.symbol} - ${item.statement}`;

            historyList.appendChild(li);

        });

    }



    function generateStockAnalysis(symbol) {

        const statements = [

            { text: "Good: Buy more, keep holding.", sentiment: 'good' },

            { text: "Bad: Sell holding, do not buy.", sentiment: 'bad' },

            { text: "Average: Performing as expected, wait for a price drop.", sentiment: 'average' },

            { text: "Excellent: Strong buy signal.", sentiment: 'excellent' },

            { text: "Poor: Do not buy at any cost.", sentiment: 'poor' }

        ];



        const reasons = {

            'AAPL': "Our system's algorithm suggests this based on factors like Relative Strength Index (RSI), Moving Average Convergence Divergence (MACD), current trading volume, and recent market sentiment. The stock is currently neutral, indicating a potential price increase.",

            'MSFT': "Based on our analysis, the stock is currently overbought, indicating a potential price decrease. This is based on factors like Relative Strength Index (RSI), Moving Average Convergence Divergence (MACD), current trading volume, and recent market sentiment.",

            'GOOGL': "Our platform's analysis suggests this based on factors like Relative Strength Index (RSI), Moving Average Convergence Divergence (MACD), current trading volume, and recent market sentiment. The stock is currently oversold, indicating a potential price increase.",

            'default': "This analysis is based on a combination of technical indicators and market sentiment. For a deeper dive, consider a professional financial advisor."

        };



        const randomStatement = statements[Math.floor(Math.random() * statements.length)];

        const reasonText = reasons[symbol] || reasons.default;



        return {

            symbol: symbol.toUpperCase(),

            company: getCompanyName(symbol),

            statement: randomStatement.text,

            reason: reasonText,

            isValid: true,

            fullStatement: randomStatement

        };

    }



    function getCompanyName(symbol) {

        const companyNames = {

            'AAPL': 'Apple Inc.',

            'MSFT': 'Microsoft Corp.',

            'GOOGL': 'Alphabet Inc. (Google)',

            'TSLA': 'Tesla Inc.',

            'NEE': 'NextEra Energy',

            'JNJ': 'Johnson & Johnson',

            'PFE': 'Pfizer Inc.',

        };

        return companyNames[symbol.toUpperCase()] || 'Company Information Unavailable';

    }



    function createStockCard(analysis) {

        if (!analysis.isValid) {

            return `<div class="stock-card">

                        <p class="stock-statement" style="color: var(--red-negative);">Error: Could not analyze ${analysis.symbol}.</p>

                        <p>Please check the stock symbol and try again.</p>

                    </div>`;

        }



        return `

            <div class="stock-card">

                <h3>${analysis.symbol}</h3>

                <p class="company-name">${analysis.company}</p>

                <p class="stock-statement">${analysis.statement}</p>

                <button class="generate-reason-btn">Generate Reason</button>

                <div class="reason-content">

                    <h4>Technical Summary</h4>

                    <p>${analysis.reason}</p>

                </div>

            </div>

        `;

    }



    // --- Event Listeners ---



    // Navigation logic

    navLinks.forEach(link => {

        link.addEventListener('click', (event) => {

            event.preventDefault();

            const pageId = event.target.getAttribute('data-page');



            if (pageId === 'dashboard' && !userLoggedIn) {

                authModal.style.display = 'flex';

                return;

            }



            showPage(`${pageId}-page`);

            if (pageId === 'dashboard') {

                renderHistory();

            }

        });

    });



    // Go to Pricing button in modal

    goPricingBtn.addEventListener('click', () => {

        pricingModal.style.display = 'none';

        showPage('pricing-page');

    });



    // Auth Button click handler

    authButton.addEventListener('click', () => {

        if (!userLoggedIn) {

            authModal.style.display = 'flex';

        } else {

            alert('My Account dropdown would appear here!');

        }

    });



    // Close modal buttons

    closeButtons.forEach(button => {

        button.addEventListener('click', () => {

            button.closest('.modal').style.display = 'none';

        });

    });



    // Click outside modal to close

    window.addEventListener('click', (event) => {

        if (event.target === authModal) {

            authModal.style.display = 'none';

        }

        if (event.target === pricingModal) {

            pricingModal.style.display = 'none';

        }

    });



    // Toggle between Login and Sign Up forms

    loginToggle.addEventListener('click', (e) => {

        e.preventDefault();

        loginForm.classList.add('hidden');

        signupForm.classList.remove('hidden');

        loginToggle.classList.add('hidden');

        signupToggle.classList.remove('hidden');

        authTitle.textContent = "Sign Up for Big Bulls";

    });



    signupToggle.addEventListener('click', (e) => {

        e.preventDefault();

        signupForm.classList.add('hidden');

        loginForm.classList.remove('hidden');

        signupToggle.classList.add('hidden');

        loginToggle.classList.remove('hidden');

        authTitle.textContent = "Login to Big Bulls";

    });



    // Generate Advice button logic

    generateAdviceBtn.addEventListener('click', () => {

        if (!userLoggedIn) {

            authModal.style.display = 'flex';

            return;

        }



        const stocks = stockInput.value.split(',').map(s => s.trim().toUpperCase()).filter(s => s);

        if (stocks.length === 0) return;



        if (userCredits < analysisCost) {

            pricingModal.style.display = 'flex';

            return;

        }



        // Simulate credit deduction

        userCredits -= analysisCost;

        updateAuthState();



        // Simulate analysis loading

        generateAdviceBtn.textContent = 'Analyzing...';

        generateAdviceBtn.disabled = true;



        setTimeout(() => {

            resultsContainer.innerHTML = '';

            analysisResultsSection.classList.remove('hidden');



            const newAnalyses = stocks.map(symbol => {

                const analysis = generateStockAnalysis(symbol);

                resultsContainer.innerHTML += createStockCard(analysis);

                return { symbol: analysis.symbol, statement: analysis.statement };

            });

            analysisHistory = [...newAnalyses, ...analysisHistory].slice(0, 5); // Keep history to 5 recent items



            generateAdviceBtn.textContent = 'Generate Advice';

            generateAdviceBtn.disabled = false;



            document.querySelectorAll('.generate-reason-btn').forEach(button => {

                button.addEventListener('click', (event) => {

                    const reasonContent = event.target.nextElementSibling;

                    if (reasonContent.style.display === 'block') {

                        reasonContent.style.display = 'none';

                        event.target.textContent = 'Generate Reason';

                    } else {

                        reasonContent.style.display = 'block';

                        event.target.textContent = 'Hide Reason';

                    }

                });

            });



            document.getElementById('analysis-results').scrollIntoView({ behavior: 'smooth' });



        }, 2000);

    });



    // Simulated login function (for demo purposes)

    const loginBtn = loginForm.querySelector('.cta-button');

    loginBtn.addEventListener('click', () => {

        userLoggedIn = true;

        userCredits = 20; // Give free credits on first login

        updateAuthState();

        authModal.style.display = 'none';

    });

   

    // Simulated sign up function (for demo purposes)

    const signupBtn = signupForm.querySelector('.cta-button');

    signupBtn.addEventListener('click', () => {

        userLoggedIn = true;

        userCredits = 20; // Give free credits on first signup

        updateAuthState();

        authModal.style.display = 'none';

    });



    // Initial state setup

    updateAuthState();

    showPage('home-page');

}); 