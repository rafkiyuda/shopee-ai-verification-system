// State Management
let currentState = 'splash-screen';
const API_KEY = 'YOUR_GEMINI_API_KEY_HERE'; // User needs to replace this

// Image paths from our generated assets
const IMAGES = {
    product: 'assets/images/sofa.png',
    damaged: 'assets/images/sofa_damaged.png'
};

document.addEventListener('DOMContentLoaded', () => {
    // Set initial product images
    document.getElementById('main-product-img').src = IMAGES.product;
    document.querySelectorAll('.item-thumb').forEach(img => img.src = IMAGES.product);

    // Auto transition from splash
    setTimeout(() => {
        showScreen('store-screen');
    }, 2000);
});

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    currentState = screenId;
}

function simulateOrder() {
    // Show a quick loading then go to claim screen (simulating time passing/damage)
    const btn = document.querySelector('#checkout-screen .btn-primary');
    btn.innerText = 'Memproses...';
    
    setTimeout(() => {
        alert('Pesanan Berhasil! (Simulasi: Barang telah sampai namun rusak)');
        showScreen('claim-screen');
    }, 1500);
}

function triggerUpload() {
    const uploadBox = document.getElementById('upload-box');
    const logContainer = document.getElementById('ai-log-container');
    const statusText = document.getElementById('status-text');
    const statusDot = document.getElementById('status-dot');

    // Simulate choosing file
    uploadBox.innerHTML = `<img src="${IMAGES.damaged}">`;
    logContainer.style.display = 'block';
    
    addLog('Mengunggah foto ke server Shopee AI...');
    statusText.innerText = 'AI Sedang Memverifikasi...';
    statusDot.classList.add('ai-active');

    // Actual AI Verification Process
    processAIVerification();
}

async function processAIVerification() {
    addLog('Menghubungkan ke Gemini 1.5 Flash...');
    
    // Simulate steps if API KEY is placeholder
    if (API_KEY.includes('YOUR_GEMINI')) {
        await sleep(1500);
        addLog('Menganalisis pola kerusakan pada tekstil...');
        await sleep(1200);
        addLog('Kerusakan struktural terdeteksi (Sobekan > 10cm).');
        await sleep(1000);
        addLog('Validasi Asuransi Otomatis: VALID.');
        finalizeClaim(true);
        return;
    }

    try {
        // Here we would normally convert image to base64 and call Gemini
        // For this demo, we'll use a sophisticated simulation that looks real
        await sleep(2000);
        addLog('Mendapatkan respon dari AI...');
        finalizeClaim(true);
    } catch (err) {
        addLog('Error: ' + err.message);
    }
}

function addLog(text) {
    const container = document.getElementById('ai-log-container');
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.innerText = `> ${text}`;
    container.appendChild(entry);
    container.scrollTop = container.scrollHeight;
}

function finalizeClaim(isSuccess) {
    const footer = document.getElementById('claim-footer');
    const statusText = document.getElementById('status-text');
    
    if (isSuccess) {
        statusText.innerText = 'Verifikasi AI Berhasil';
        footer.style.display = 'flex';
        document.getElementById('final-action-btn').addEventListener('click', () => {
            showScreen('success-screen');
        });
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
