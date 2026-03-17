let steps = [];
let stepIndex = 0;
let n = 0;
let originalQueens = [];

// LOAD
async function loadData() {
  const res = await fetch("../data/steps.json");
  const data = await res.json();

  steps = data.steps;
  n = data.n;

  draw();
}

// DRAW BOARD
function draw() {
  const boardDiv = document.getElementById("board");
  boardDiv.innerHTML = "";

  let step = steps[stepIndex];

  document.getElementById("info").innerText =
    `STEP ${stepIndex} | h = ${step.h}`;

  for (let r = 0; r < n; r++) {
    let rowDiv = document.createElement("div");
    rowDiv.className = "row";

    for (let c = 0; c < n; c++) {
      let cell = document.createElement("div");
      cell.className = "cell";

      let val = step.board[r][c];
      cell.innerText = val;

      if (val === "Q") cell.classList.add("queen");

      cell.onclick = () => simulateMove(r, c);

      rowDiv.appendChild(cell);
    }

    boardDiv.appendChild(rowDiv);
  }
}

// STEP CONTROL
function nextStep(){ if(stepIndex < steps.length-1){ stepIndex++; draw(); } }
function prevStep(){ if(stepIndex > 0){ stepIndex--; draw(); } }

async function autoRun(){
  while(stepIndex < steps.length-1){
    await new Promise(r=>setTimeout(r,700));
    nextStep();
  }
}

// LOGIC
function isAttack(a, b) {
  return a[0]===b[0] || a[1]===b[1] ||
         Math.abs(a[0]-b[0])===Math.abs(a[1]-b[1]);
}

// SIMULATE MOVE
async function simulateMove(r, c) {
  let step = steps[stepIndex];
  originalQueens = JSON.parse(JSON.stringify(step.queens));
  let queens = JSON.parse(JSON.stringify(step.queens));

  let idx = queens.findIndex(q => q[1] === c);
  if (idx === -1) return;

  let curRow = queens[idx][0];

  document.getElementById("resultList").innerHTML = "";

  while (curRow !== r) {
    curRow += (r > curRow ? 1 : -1);
    queens[idx][0] = curRow;
    drawTemp(queens);
    await new Promise(res => setTimeout(res, 200));
  }

  await showConflictsAnimated(queens);
}

// DRAW TEMP
function drawTemp(tempQueens) {
  const boardDiv = document.getElementById("board");
  boardDiv.innerHTML = "";

  for (let r = 0; r < n; r++) {
    let rowDiv = document.createElement("div");
    rowDiv.className = "row";

    for (let c = 0; c < n; c++) {
      let cell = document.createElement("div");
      cell.className = "cell";

      let found = tempQueens.find(q => q[0]===r && q[1]===c);
      if (found) {
        cell.innerText = "Q";
        cell.classList.add("queen");
      }

      rowDiv.appendChild(cell);
    }

    boardDiv.appendChild(rowDiv);
  }
}

// DRAW LINE
function drawLine(q1, q2) {
  let canvas = document.getElementById("lineCanvas");
  let ctx = canvas.getContext("2d");

  ctx.clearRect(0,0,canvas.width,canvas.height);

  let size = 50;

  let x1 = q1[1]*size + size/2;
  let y1 = q1[0]*size + size/2;

  let x2 = q2[1]*size + size/2;
  let y2 = q2[0]*size + size/2;

  ctx.beginPath();
  ctx.moveTo(x1,y1);
  ctx.lineTo(x2,y2);
  ctx.strokeStyle="red";
  ctx.lineWidth=3;
  ctx.stroke();
}

// MINI BOARD
function createMiniBoard(q1,q2){
  let div=document.createElement("div");

  for(let r=0;r<n;r++){
    let row=document.createElement("div");

    for(let c=0;c<n;c++){
      let cell=document.createElement("div");
      cell.className="mini-cell";

      if((r===q1[0]&&c===q1[1])||(r===q2[0]&&c===q2[1])){
        cell.innerText="Q";
        cell.style.background="red";
        cell.style.color="white";
      }

      row.appendChild(cell);
    }

    div.appendChild(row);
  }

  return div;
}

// ANIMATION
async function showConflictsAnimated(queens) {
  const cells = document.getElementsByClassName("cell");
  const resultList = document.getElementById("resultList");

  let canvas = document.getElementById("lineCanvas");
  let ctx = canvas.getContext("2d");

  function clearHighlight() {
    for (let cell of cells) cell.classList.remove("attack");
  }

  function getIndex(r, c) {
    return r * n + c;
  }

  let pairs = [];

  for (let i = 0; i < queens.length; i++) {
    for (let j = i + 1; j < queens.length; j++) {
      if (isAttack(queens[i], queens[j])) {
        pairs.push([queens[i], queens[j]]);
      }
    }
  }

  resultList.innerHTML = "";

  let count = 0;

  for (let pair of pairs) {
    clearHighlight();
    ctx.clearRect(0,0,canvas.width,canvas.height);

    let [q1, q2] = pair;

    let idx1 = getIndex(q1[0], q1[1]);
    let idx2 = getIndex(q2[0], q2[1]);

    cells[idx1].classList.add("attack");
    cells[idx2].classList.add("attack");

    drawLine(q1, q2);

    count++;

    let container = document.createElement("div");

    let text = document.createElement("div");
    text.innerText = `Pair ${count}: ${q1} ↔ ${q2}`;

    container.appendChild(text);
    container.appendChild(createMiniBoard(q1, q2));

    resultList.appendChild(container);

    document.getElementById("info").innerText =
      `Đếm: ${q1} ↔ ${q2} → ${count}`;

    await new Promise(res => setTimeout(res, 1000));
  }

  ctx.clearRect(0,0,canvas.width,canvas.height);

  document.getElementById("info").innerText =
    `h = ${pairs.length}`;
}

// REPLAY
function replay() {
  draw();
  document.getElementById("resultList").innerHTML = "";

  let canvas = document.getElementById("lineCanvas");
  let ctx = canvas.getContext("2d");
  ctx.clearRect(0,0,canvas.width,canvas.height);
}

loadData();
