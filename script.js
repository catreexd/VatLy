// ===============================
// DOM Elements
// ===============================

const video = document.getElementById("video");
const overlay = document.getElementById("overlay");
const ctx = overlay.getContext("2d");

const statusText = document.getElementById("status");

const videoInput = document.getElementById("videoInput");

const originBtn = document.getElementById("originBtn");
const scaleBtn = document.getElementById("scaleBtn");
const trackingBtn = document.getElementById("trackingBtn");
const resetBtn = document.getElementById("resetBtn");

const playPauseBtn = document.getElementById("playPause");
const prevFrameBtn = document.getElementById("prevFrame");
const nextFrameBtn = document.getElementById("nextFrame");
const exportBtn = document.getElementById("exportBtn");

const frameInfo = document.getElementById("frameInfo");
const timeInfo = document.getElementById("timeInfo");

const graphType = document.getElementById("graphType");

// ===============================
// Global Variables
// ===============================

const FRAME_RATE = 30;

let mode = "none";

let animationID = null;

// ===============================
// Video Upload
// ===============================

videoInput.addEventListener("change", function (event) {

    const file = event.target.files[0];

    if (!file) return;

    video.src = URL.createObjectURL(file);

    statusText.textContent = "Video loaded.";

});

video.addEventListener("loadedmetadata", () => {

    overlay.width = video.videoWidth;
    overlay.height = video.videoHeight;

    drawLoop();

});

// ===============================
// Drawing Loop
// ===============================

function drawLoop() {

    ctx.clearRect(0, 0, overlay.width, overlay.height);

    drawTrackingObjects();

    updateVideoInfo();

    animationID = requestAnimationFrame(drawLoop);

}

// ===============================
// Video Info
// ===============================

function updateVideoInfo() {

    frameInfo.textContent =
        "Frame : " +
        Math.round(video.currentTime * FRAME_RATE);

    timeInfo.textContent =
        "Time : " +
        video.currentTime.toFixed(3) +
        " s";

}

// ===============================
// Modes
// ===============================

originBtn.onclick = () => {

    mode = "origin";

    statusText.textContent =
        "Click the Origin (O) on the video.";

};

scaleBtn.onclick = () => {

    mode = "scale";

    statusText.textContent =
        "Click two calibration points.";

};

trackingBtn.onclick = () => {

    mode = "tracking";

    statusText.textContent =
        "Tracking mode. Click the object.";

};

// ===============================
// Reset
// ===============================

resetBtn.onclick = resetAll;

function resetAll() {

    mode = "none";

    video.pause();

    ctx.clearRect(0,0,overlay.width,overlay.height);

    clearTrackingData();

    statusText.textContent =
        "Everything has been reset.";

}

// ===============================
// Playback
// ===============================

playPauseBtn.onclick = function () {

    if(video.paused){

        video.play();

        playPauseBtn.textContent = "Pause";

    }

    else{

        video.pause();

        playPauseBtn.textContent = "Play";

    }

};

nextFrameBtn.onclick = function(){

    video.pause();

    video.currentTime += 1 / FRAME_RATE;

};

prevFrameBtn.onclick = function(){

    video.pause();

    video.currentTime -= 1 / FRAME_RATE;

};

// ===============================
// Graph Selection
// ===============================

graphType.onchange = function(){

    updateGraph();

};
exportBtn.onclick = function(){

    exportCSV();

};
