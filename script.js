// DATA: NewHeaven Local Merchants
const merchants = [
    { 
        id: "m_01", 
        name: "EcoCourier Express", 
        price: "NH 45.00", 
        weight: "high", 
        label: "Verified • High Weight",
        decayNote: "Recently reinforced (2h ago)"
    },
    { 
        id: "m_02", 
        name: "Northside Plumbers", 
        price: "NH 120.00", 
        weight: "cooling", 
        label: "Cooling • Weight Decaying",
        decayNote: "Last reinforcement: 14 days ago"
    },
    { 
        id: "m_03", 
        name: "New entrant Repair", 
        price: "NH 30.00", 
        weight: "neutral", 
        label: "Neutral • No History",
        decayNote: "New merchant profile"
    }
];

let isOnline = true;
let currentTransactionId = null;

// DOM Elements
const screenBrowse = document.getElementById('screen-browse');
const screenOrders = document.getElementById('screen-orders');
const serviceList = document.getElementById('serviceList');
const orderContainer = document.getElementById('order-card-container');
const backBtn = document.getElementById('backBtn');
const networkToggle = document.getElementById('networkToggle');

// INIT
function init() {
    renderMarket();
    
    networkToggle.addEventListener('change', (e) => {
        isOnline = e.target.checked;
        document.getElementById('networkLabel').textContent = isOnline ? "Online" : "Offline Mode";
        document.getElementById('networkLabel').style.color = isOnline ? "green" : "red";
    });
}

// RENDER MARKET
function renderMarket() {
    serviceList.innerHTML = merchants.map(m => `
        <div class="service-card">
            <div class="service-header">
                <div>
                    <span class="service-name">${m.name}</span>
                    <span class="merchant-id">ID: ${m.id}</span>
                </div>
                <span class="service-price">${m.price}</span>
            </div>
            
            <div class="weight-badge ${m.weight}">
                ${getIcon(m.weight)} ${m.label}
            </div>
            ${m.weight === 'cooling' ? `<span class="decay-note">${m.decayNote}</span>` : ''}
            
            <span class="warning-text">⚠️ Payment is irreversible</span>
            
            <button class="action-btn" onclick="initiateTransaction('${m.id}')">
                Pay & Confirm Service
            </button>
        </div>
    `).join('');
}

function getIcon(weight) {
    if(weight === 'high') return '🛡️';
    if(weight === 'cooling') return '📉';
    return '⚪';
}

// TRANSACTION FLOW
function initiateTransaction(merchantId) {
    const merchant = merchants.find(m => m.id === merchantId);
    
    // Switch Screen
    screenBrowse.classList.remove('active');
    screenBrowse.classList.add('hidden');
    screenOrders.classList.remove('hidden');
    screenOrders.classList.add('active');
    
    // Disable Back Button during processing (Irreversible action started)
    backBtn.style.opacity = '0.5';
    backBtn.style.pointerEvents = 'none';

    // RENDER PENDING (Trust Boundary)
    orderContainer.innerHTML = `
        <div class="status-box status-pending" id="statusBox">
            <h3>Processing...</h3>
            <p>Broadcasting to NewHeaven Ledger.</p>
            <p style="font-size:0.8rem; color:#64748b">Do not close this window.</p>
        </div>
        
        <div class="service-card" style="border:none;">
            <h3>${merchant.name}</h3>
            <p>Amount: <strong>${merchant.price}</strong></p>
            <div class="weight-badge ${merchant.weight}">${merchant.label}</div>
        </div>
    `;

    // SIMULATE BACKEND
    processTransaction(merchant);
}

function processTransaction(merchant) {
    const statusBox = document.getElementById('statusBox');

    setTimeout(() => {
        if (!isOnline) {
            // OFFLINE STATE
            backBtn.style.opacity = '1';
            backBtn.style.pointerEvents = 'auto';
            statusBox.className = "status-box status-offline";
            statusBox.innerHTML = `
                <h3>📶 Connection Paused</h3>
                <p>Transaction queued locally.</p>
                <small>Will sync automatically when connection restores.</small>
            `;
            return;
        }

        // CONFIRMED STATE (Finality)
        backBtn.style.opacity = '1';
        backBtn.style.pointerEvents = 'auto';
        backBtn.innerText = "← Start New Transaction";
        
        statusBox.className = "status-box status-confirmed";
        statusBox.innerHTML = `
            <h3>✅ Interaction Recorded</h3>
            <p>Payment finalized.</p>
            <p style="font-size:0.8rem; margin-top:10px;">
                Merchant reputation weight reinforced.
            </p>
        `;
        
    }, 3000); // 3 second delay to simulate ledger writing
}

function returnToBrowse() {
    screenOrders.classList.remove('active');
    screenOrders.classList.add('hidden');
    screenBrowse.classList.remove('hidden');
    screenBrowse.classList.add('active');
    backBtn.innerText = "← Return to Market";
}

init();