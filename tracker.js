// ======================================
// Tracking Data
// ======================================

let origin = null;

let scalePoints = [];

let pixelsPerUnit = 1;

let trackingPoints = [];

let currentFrame = 0;

// ======================================
// Canvas Click
// ======================================

overlay.addEventListener("click", handleCanvasClick);

function handleCanvasClick(event){

    const rect = overlay.getBoundingClientRect();

    const x = event.clientX - rect.left;

    const y = event.clientY - rect.top;

    switch(mode){

        case "origin":

            setOrigin(x,y);

            break;

        case "scale":

            setScalePoint(x,y);

            break;

        case "tracking":

            addTrackingPoint(x,y);

            break;

    }

}

// ======================================
// Origin
// ======================================

function setOrigin(x,y){

    origin = {

        x:x,
        y:y

    };

    statusText.textContent = "Origin has been set.";

}

// ======================================
// Scale
// ======================================

function setScalePoint(x,y){

    scalePoints.push({x,y});

    if(scalePoints.length < 2){

        statusText.textContent = "Choose the second calibration point.";

        return;

    }

    const dx = scalePoints[1].x - scalePoints[0].x;

    const dy = scalePoints[1].y - scalePoints[0].y;

    const distance = Math.sqrt(dx*dx + dy*dy);

    const realDistance = parseFloat(

        prompt("Actual distance between these two points (cm):","10")

    );

    if(realDistance > 0){

        pixelsPerUnit = distance / realDistance;

    }

    statusText.textContent = "Calibration complete.";

}

// ======================================
// Tracking
// ======================================

function addTrackingPoint(x,y){

    if(origin == null){

        alert("Please set the Origin first.");

        return;

    }

    currentFrame = Math.round(video.currentTime * FRAME_RATE);

    const point = {

        frame: currentFrame,

        time: video.currentTime,

        xPixel: x,

        yPixel: y,

        x: (x - origin.x) / pixelsPerUnit,

        y: (origin.y - y) / pixelsPerUnit

    };

    trackingPoints.push(point);

    updateTable();

    updateGraph();

}

// ======================================
// Draw Objects
// ======================================

function drawTrackingObjects(){

    drawOrigin();

    drawScale();

    drawPoints();

}

// ======================================
// Draw Origin
// ======================================

function drawOrigin(){

    if(origin == null) return;

    ctx.beginPath();

    ctx.arc(origin.x,origin.y,6,0,Math.PI*2);

    ctx.fillStyle = "red";

    ctx.fill();

    ctx.font = "18px Arial";

    ctx.fillText("O",origin.x+10,origin.y-10);

    ctx.beginPath();

    ctx.moveTo(origin.x-25,origin.y);

    ctx.lineTo(origin.x+25,origin.y);

    ctx.moveTo(origin.x,origin.y-25);

    ctx.lineTo(origin.x,origin.y+25);

    ctx.strokeStyle = "red";

    ctx.lineWidth = 2;

    ctx.stroke();

}

// ======================================
// Draw Scale
// ======================================

function drawScale(){

    if(scalePoints.length == 0) return;

    ctx.strokeStyle = "green";

    ctx.lineWidth = 3;

    ctx.fillStyle = "green";

    for(let p of scalePoints){

        ctx.beginPath();

        ctx.arc(p.x,p.y,5,0,Math.PI*2);

        ctx.fill();

    }

    if(scalePoints.length == 2){

        ctx.beginPath();

        ctx.moveTo(scalePoints[0].x,scalePoints[0].y);

        ctx.lineTo(scalePoints[1].x,scalePoints[1].y);

        ctx.stroke();

    }

}

// ======================================
// Draw Tracking Points
// ======================================

function drawPoints(){

    ctx.fillStyle = "#1e88e5";

    ctx.strokeStyle = "#1e88e5";

    ctx.lineWidth = 2;

    for(let i=0;i<trackingPoints.length;i++){

        const p = trackingPoints[i];

        ctx.beginPath();

        ctx.arc(p.xPixel,p.yPixel,4,0,Math.PI*2);

        ctx.fill();

        if(i>0){

            const prev = trackingPoints[i-1];

            ctx.beginPath();

            ctx.moveTo(prev.xPixel,prev.yPixel);

            ctx.lineTo(p.xPixel,p.yPixel);

            ctx.stroke();

        }

    }

}

// ======================================
// Table
// ======================================

function updateTable(){

    const tbody = document.querySelector("#dataTable tbody");

    tbody.innerHTML = "";

    trackingPoints.forEach(point=>{

        const row = document.createElement("tr");

        row.innerHTML = `

        <td>${point.frame}</td>

        <td>${point.time.toFixed(3)}</td>

        <td>${point.x.toFixed(2)}</td>

        <td>${point.y.toFixed(2)}</td>

        `;

        tbody.appendChild(row);

    });

}

// ======================================
// Reset
// ======================================

function clearTrackingData(){

    origin = null;

    scalePoints = [];

    trackingPoints = [];

    pixelsPerUnit = 1;

    updateTable();

    clearGraph();

}
