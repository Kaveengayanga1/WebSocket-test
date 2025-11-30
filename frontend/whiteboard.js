// ===== USER & CURSOR =====
const userId = "User" + Math.floor(Math.random() * 1000);
const cursors = {};
const userColors = {};

function getUserColor(id) {
    if (!userColors[id]) {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        userColors[id] = color;
    }
    return userColors[id];
}

// ===== TOOL STATE =====
let actionsHistory = [];
let currentColor = "#000000";
let brushSize = 3;
let tool = "brush";

const colorPicker = document.getElementById("colorPicker");
const brushSizeInput = document.getElementById("brushSize");
const toolSelector = document.getElementById("toolSelector");

colorPicker.addEventListener("input", e => currentColor = e.target.value);
brushSizeInput.addEventListener("input", e => brushSize = parseInt(e.target.value));
toolSelector.addEventListener("change", e => tool = e.target.value);

document.getElementById("undoBtn").addEventListener("click", () => {
    stompClient.send("/app/undo", {}, "{}");
});

// ===== CANVAS SETUP =====
const boardCanvas = document.getElementById("board");
const ctx = boardCanvas.getContext("2d");
const cursorCanvas = document.getElementById("cursorLayer");
const cursorCtx = cursorCanvas.getContext("2d");

let drawing = false;
let startX = 0;
let startY = 0;

// ===== RESPONSIVE CANVAS =====
function resizeCanvas() {
    const container = document.getElementById("canvasContainer");
    const rect = container.getBoundingClientRect();

    boardCanvas.width = rect.width;
    boardCanvas.height = rect.height;

    cursorCanvas.width = rect.width;
    cursorCanvas.height = rect.height;

    redrawCanvas();
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// ===== WEBSOCKET CONNECT =====
const socket = new SockJS('http://localhost:8080/ws');
const stompClient = Stomp.over(socket);

stompClient.connect({}, function () {
    // Draw actions
    stompClient.subscribe('/topic/whiteboard', function (message) {
        const data = JSON.parse(message.body);

        if (data.type === "UNDO") {
            actionsHistory.pop();
            redrawCanvas();
        } else {
            actionsHistory.push(data);
            drawAction(data);
        }
    });

    // Cursor updates
    stompClient.subscribe('/topic/cursor', function (message) {
        const data = JSON.parse(message.body);
        cursors[data.userId] = { x: data.x, y: data.y };
        drawCursors();
    });
});

// ===== MOUSE EVENTS =====
boardCanvas.addEventListener('mousedown', (e) => {
    drawing = true;
    startX = e.offsetX;
    startY = e.offsetY;

    if (tool === "text") {
        const txt = prompt("Enter text:");
        if (!txt) return;

        stompClient.send("/app/draw", {}, JSON.stringify({
            tool: "text",
            text: txt,
            x: startX,
            y: startY,
            color: currentColor,
            width: brushSize
        }));
    }
});

boardCanvas.addEventListener('mousemove', (e) => {
    const x = e.offsetX;
    const y = e.offsetY;

    // Send cursor position
    stompClient.send("/app/cursor", {}, JSON.stringify({ userId, x, y }));

    if (!drawing) return;

    if (tool === "brush" || tool === "eraser") {
        stompClient.send("/app/draw", {}, JSON.stringify({
            tool: tool,
            startX: startX,
            startY: startY,
            endX: x,
            endY: y,
            color: tool === "eraser" ? "#FFFFFF" : currentColor,
            width: brushSize
        }));
        startX = x;
        startY = y;
    }
});

boardCanvas.addEventListener('mouseup', (e) => {
    if (!drawing) return;
    drawing = false;

    const endX = e.offsetX;
    const endY = e.offsetY;

    if (["line", "rectangle", "circle"].includes(tool)) {
        stompClient.send("/app/draw", {}, JSON.stringify({
            tool: tool,
            startX,
            startY,
            endX,
            endY,
            color: currentColor,
            width: brushSize
        }));
    }
});

// ===== DRAW FUNCTIONS =====
function drawAction(a) {
    ctx.strokeStyle = a.color;
    ctx.fillStyle = a.color;
    ctx.lineWidth = a.width;

    switch (a.tool) {
        case "brush":
        case "line":
            ctx.beginPath();
            ctx.moveTo(a.startX, a.startY);
            ctx.lineTo(a.endX, a.endY);
            ctx.stroke();
            break;

        case "eraser":
            ctx.strokeStyle = "#FFFFFF";
            ctx.beginPath();
            ctx.moveTo(a.startX, a.startY);
            ctx.lineTo(a.endX, a.endY);
            ctx.stroke();
            break;

        case "rectangle":
            const w = a.endX - a.startX;
            const h = a.endY - a.startY;
            ctx.strokeRect(a.startX, a.startY, w, h);
            break;

        case "circle":
            const radius = Math.sqrt(Math.pow(a.endX - a.startX, 2) + Math.pow(a.endY - a.startY, 2));
            ctx.beginPath();
            ctx.arc(a.startX, a.startY, radius, 0, Math.PI * 2);
            ctx.stroke();
            break;

        case "text":
            ctx.font = `${a.width * 5}px Arial`;
            ctx.fillText(a.text, a.x, a.y);
            break;
    }
}

function redrawCanvas() {
    ctx.clearRect(0, 0, boardCanvas.width, boardCanvas.height);
    for (const a of actionsHistory) drawAction(a);
    drawCursors();
}

// ===== CURSOR DRAW =====
function drawCursors() {
    cursorCtx.clearRect(0, 0, cursorCanvas.width, cursorCanvas.height);
    for (const id in cursors) {
        if (id === userId) continue;
        const c = cursors[id];
        cursorCtx.beginPath();
        cursorCtx.arc(c.x, c.y, 5, 0, Math.PI * 2);
        cursorCtx.fillStyle = getUserColor(id);
        cursorCtx.fill();
        cursorCtx.strokeStyle = "black";
        cursorCtx.stroke();
    }
}
