// State
const state = {
    mode: null, // 'food', 'product', etc.
    stream: null
};

// DOM Elements
const homeScreen = document.getElementById('home-screen');
const cameraScreen = document.getElementById('camera-screen');
const cameraFeed = document.getElementById('camera-feed');
const cameraSensor = document.getElementById('camera-sensor');
const cameraModeLabel = document.getElementById('camera-mode-label');
const resultModal = document.getElementById('result-modal');
const analysisText = document.getElementById('analysis-text');

// Navigation
function openCamera(mode) {
    state.mode = mode;
    cameraModeLabel.innerText = "MODE: " + mode.toUpperCase();

    homeScreen.classList.remove('active-screen');
    homeScreen.classList.add('hidden');

    cameraScreen.classList.remove('hidden');
    cameraScreen.classList.add('active-screen');

    startCamera();
}

function goHome() {
    stopCamera();

    cameraScreen.classList.remove('active-screen');
    cameraScreen.classList.add('hidden');

    homeScreen.classList.remove('hidden');
    homeScreen.classList.add('active-screen');

    closeResults(); // Ensure modal is closed
}

// Camera Handling
async function startCamera() {
    try {
        const constraints = {
            video: { facingMode: 'environment' }, // Prefer rear camera on mobile
            audio: false
        };
        state.stream = await navigator.mediaDevices.getUserMedia(constraints);
        cameraFeed.srcObject = state.stream;
    } catch (err) {
        console.error("Camera access error:", err);
        alert("Could not access camera. Please allow camera permissions. Ensure you are using HTTPS or localhost.");
    }
}

function stopCamera() {
    if (state.stream) {
        state.stream.getTracks().forEach(track => track.stop());
        state.stream = null;
    }
}

// Analysis Logic
function captureAndAnalyze() {
    if (!state.stream) return;

    // 1. Capture Image Frame
    const ctx = cameraSensor.getContext('2d');
    cameraSensor.width = cameraFeed.videoWidth;
    cameraSensor.height = cameraFeed.videoHeight;
    ctx.drawImage(cameraFeed, 0, 0);

    const imageData = cameraSensor.toDataURL('image/jpeg');

    // 2. Show Modal & "Loading"
    resultModal.classList.remove('hidden');
    analysisText.innerHTML = `<p style="text-align:center;">Scanning object...<br>Analyzing visuals...</p>`;

    // 3. Mock Analysis (Replace with actual Gemini API call later)
    simulateGeminiAnalysis(state.mode);
}

function closeResults() {
    resultModal.classList.add('hidden');
}

// MOCK AI SERVICE
async function simulateGeminiAnalysis(mode) {
    // Simulate network delay
    await new Promise(r => setTimeout(r, 2000));

    let responseMarkdown = "";

    if (mode === 'food') {
        responseMarkdown = `
        <strong style="color:var(--neon-green)">Detected: Bibimbap Bowl</strong><br><br>
        <strong>Calories:</strong> ~650 kcal<br>
        <strong>Size:</strong> Medium Portion (approx. 400g)<br>
        <strong>Colors:</strong> Red (Gochujang), Green (Spinach), White (Rice)<br><br>
        <em>"A balanced meal with good mix of carbs and veggies!"</em>
        `;
    } else if (mode === 'product') {
        responseMarkdown = `
        <strong style="color:var(--neon-cyan)">Detected: Wireless Mouse</strong><br><br>
        <strong>Brand:</strong> Logitech (Likely)<br>
        <strong>Condition:</strong> Good, minor wear<br>
        <strong>Est. Value:</strong> $30 - $50
        `;
    } else {
        responseMarkdown = `
        <strong style="color:var(--neon-magenta)">Analysis Result</strong><br><br>
        Object identified successfully in <strong>${mode}</strong> mode.<br>
        Detailed visual data processed.
        `;
    }

    analysisText.innerHTML = responseMarkdown;
}

// Initialize on load? No, waiting for user interaction.
console.log("NENE ai initialized");
