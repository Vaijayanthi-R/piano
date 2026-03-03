
const keys = document.querySelectorAll(".key");
function playSound(soundFile) {
    const audio = new Audio("sounds/" + soundFile);
    audio.play();
}
keys.forEach(key => {
    key.addEventListener("click", () => {
        const sound = key.getAttribute("data-sound");
        playSound(sound);
        if (isRecording) {
            recording.push({
                sound: sound,
                time: Date.now() - startTime
            });
        }
    });
});
document.addEventListener("keydown", (event) => {
    const pressedKey = event.key.toUpperCase();
    keys.forEach(key => {
        if (key.innerText === pressedKey) {
            const sound = key.getAttribute("data-sound");
            playSound(sound);
            if (isRecording) {
                recording.push({
                    sound: sound,
                    time: Date.now() - startTime
                });
            }
        }
    });
});
let recording = [];
let isRecording = false;
let startTime = 0;
const recordBtn = document.getElementById("recordBtn");
const stopBtn = document.getElementById("stopBtn");
const playBtn = document.getElementById("playBtn");
const downloadBtn = document.getElementById("downloadBtn");
const accuracyDisplay = document.getElementById("accuracy");
if (recordBtn) {
    recordBtn.addEventListener("click", () => {
        recording = [];
        isRecording = true;
        startTime = Date.now();
        accuracyDisplay.innerText = "Recording...";
    });
}
if (stopBtn) {
    stopBtn.addEventListener("click", () => {
        isRecording = false;
        accuracyDisplay.innerText = "Recording Stopped";
    });
}
if (playBtn) {
    playBtn.addEventListener("click", () => {
        if (recording.length === 0) return;
        recording.forEach(note => {
            setTimeout(() => {
                playSound(note.sound);
            }, note.time);
        });
        calculateAccuracy();
    });
}
if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
        const blob = new Blob(
            [JSON.stringify(recording, null, 2)],
            { type: "application/json" }
        );
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "piano_recording.json";
        a.click();
    });
}
function calculateAccuracy() {
    if (recording.length < 2) {
        accuracyDisplay.innerText = "Accuracy: 100%";
        return;
    }
    let consistentHits = 0;
    for (let i = 1; i < recording.length; i++) {
        const gap = recording[i].time - recording[i - 1].time;
        if (gap > 200 && gap < 800) {
            consistentHits++;
        }
    }
    const accuracy = Math.floor((consistentHits / recording.length) * 100);
    accuracyDisplay.innerText = "Accuracy: " + accuracy + "%";
}
