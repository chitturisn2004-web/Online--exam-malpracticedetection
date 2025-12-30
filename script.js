// ===== Online Exam Malpractice Detection (Real Webcam) =====

let stream = null;
let detectInterval = null;
let warnings = 0;

// Get DOM elements
const video = document.getElementById("video");
const statusEl = document.getElementById("status");
const warningsEl = document.getElementById("warnings");
const messageEl = document.getElementById("message"); // optional message display

// Start real webcam
function startWebcam() {
    // Check if browser supports webcam
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert("Your browser does not support webcam access.");
        return;
    }

    // Request camera
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(s => {
            stream = s;

            if (video) {
                video.srcObject = stream;  // Activate webcam light
                video.play();
            }

            statusEl.innerText = "📷 Webcam ON - Monitoring Started";

            // Start demo malpractice detection every 3 seconds
            detectInterval = setInterval(detectMalpractice, 3000);
        })
        .catch(err => {
            alert("Camera access denied or error: " + err);
        });
}

// Stop webcam
function stopWebcam() {
    if (stream) {
        // Stop all camera tracks
        stream.getTracks().forEach(track => track.stop());
        stream = null;
    }

    if (detectInterval) {
        clearInterval(detectInterval);
        detectInterval = null;
    }

    if (video) video.srcObject = null;

    statusEl.innerText = "📷 Webcam OFF";
    warnings = 0;
    warningsEl.innerText = "Warnings: 0";
    if (messageEl) messageEl.innerText = "";
}

// Demo malpractice detection logic
function detectMalpractice() {
    if (!stream) {
        alert("Please start webcam first!");
        return;
    }

    // Random demo check (replace with real face detection later)
    let randomCheck = Math.random();
    if (randomCheck < 0.3) {
        warnings++;
        warningsEl.innerText = "Warnings: " + warnings;
        if (messageEl) messageEl.innerText = "⚠ Face not detected!";
        statusEl.innerText = "Status: Malpractice Detected";

        if (warnings >= 3) {
            statusEl.innerText = "❌ Exam Terminated due to Malpractice!";
            stopWebcam();
        }
    } else {
        if (messageEl) messageEl.innerText = "✅ Face detected";
        statusEl.innerText = "Status: Monitoring...";
    }
}
