// Every scene is painted from code, twice: once true, once with seven lies.
// `alt` is true on the right-hand panel, where the planted differences live.

function sky(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, 440);
  g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, 600, 440);
}
function circle(ctx, x, y, r, fill) {
  ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function ring(ctx, x, y, r, stroke, width) {
  ctx.strokeStyle = stroke; ctx.lineWidth = width;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
}
function rect(ctx, x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
function tri(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.fillStyle = fill; ctx.beginPath();
  ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3); ctx.closePath(); ctx.fill();
}
function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function cloud(ctx, x, y, s, fill) {
  ctx.fillStyle = fill;
  for (const [dx, dy, r] of [[0, 0, 22], [24, 4, 17], [-24, 5, 16], [6, -9, 18]]) {
    ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2); ctx.fill();
  }
}
function gull(ctx, x, y, s, stroke) {
  ctx.strokeStyle = stroke; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 13 * s, y);
  ctx.quadraticCurveTo(x - 4 * s, y - 8 * s, x, y);
  ctx.quadraticCurveTo(x + 4 * s, y - 8 * s, x + 13 * s, y); ctx.stroke();
}
function house(ctx, x, y, w, h, wall, roof) {
  rect(ctx, x, y, w, h, wall);
  tri(ctx, x - 6, y, x + w / 2, y - h * 0.55, x + w + 6, y, roof);
}
function windowPane(ctx, x, y, w, h, lit) {
  rect(ctx, x, y, w, h, lit ? '#ffd97a' : '#33475e');
  ctx.strokeStyle = 'rgba(40,30,20,.55)'; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, h);
  line(ctx, x + w / 2, y, x + w / 2, y + h, 'rgba(40,30,20,.45)', 1.6);
}
function tree(ctx, x, y, s, leaf) {
  rect(ctx, x - 5 * s, y - 46 * s, 10 * s, 46 * s, '#6b4632');
  circle(ctx, x, y - 78 * s, 34 * s, leaf);
  circle(ctx, x - 26 * s, y - 56 * s, 24 * s, leaf);
  circle(ctx, x + 26 * s, y - 56 * s, 24 * s, leaf);
}
function cat(ctx, x, y, s, fur) {
  ctx.fillStyle = fur;
  ctx.beginPath(); ctx.ellipse(x, y, 20 * s, 13 * s, 0, 0, Math.PI * 2); ctx.fill();
  circle(ctx, x + 18 * s, y - 12 * s, 11 * s, fur);
  tri(ctx, x + 9 * s, y - 20 * s, x + 13 * s, y - 32 * s, x + 18 * s, y - 21 * s, fur);
  tri(ctx, x + 20 * s, y - 21 * s, x + 27 * s, y - 31 * s, x + 29 * s, y - 18 * s, fur);
  ctx.strokeStyle = fur; ctx.lineWidth = 5 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 18 * s, y - 4 * s);
  ctx.quadraticCurveTo(x - 34 * s, y - 22 * s, x - 26 * s, y - 34 * s); ctx.stroke();
  circle(ctx, x + 21 * s, y - 13 * s, 1.8 * s, '#22303c');
}
function lantern(ctx, x, y, glow) {
  line(ctx, x, y - 26, x, y - 10, '#4a3826', 2);
  rect(ctx, x - 9, y - 10, 18, 24, '#8a5a2b');
  rect(ctx, x - 6, y - 7, 12, 18, glow);
  tri(ctx, x - 12, y - 10, x, y - 22, x + 12, y - 10, '#5d3d1e');
}
function bunting(ctx, x1, y1, x2, y2, colours, swapAt = -1) {
  ctx.strokeStyle = 'rgba(60,45,30,.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 34, x2, y2); ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const t = (i + 0.5) / 9;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 34) + t * t * y2;
    const c = i === swapAt ? '#22252e' : colours[i % colours.length];
    tri(ctx, x - 9, y, x + 9, y, x, y + 20, c);
  }
}

function paintHarbor(ctx, alt) {
  sky(ctx, '#ffe3b3', '#bfe3ef');
  circle(ctx, 492, 74, alt ? 44 : 32, alt ? '#ff8c42' : '#ffd166');
  ring(ctx, 492, 74, alt ? 54 : 42, 'rgba(255,170,80,.5)', 5);
  cloud(ctx, 150, 66, 1, 'rgba(255,255,255,.92)');
  cloud(ctx, 372, 46, 0.8, 'rgba(255,255,255,.85)');
  gull(ctx, 236, 104, 1, '#5a6b7a'); gull(ctx, 286, 128, 0.8, '#5a6b7a');
  if (alt) gull(ctx, 322, 92, 1.15, '#31424f');
  // lighthouse on its rock
  tri(ctx, 18, 330, 92, 252, 150, 330, '#7d8a94');
  for (let i = 0; i < 4; i++) {
    const y = 140 + i * 34;
    rect(ctx, 58 + i * 2, y, 42 - i * 4, 34, i % 2 ? (alt ? '#2a9d8f' : '#e4572e') : '#fff6e8');
  }
  rect(ctx, 62, 118, 34, 24, '#33475e'); circle(ctx, 79, 130, 8, '#ffe9a3');
  tri(ctx, 54, 118, 79, 94, 104, 118, '#33475e');
  // sea
  rect(ctx, 0, 322, 600, 118, '#2e7fa8');
  for (let i = 0; i < 26; i++) {
    const x = (i * 67) % 590 + 6, y = 336 + ((i * 29) % 88);
    line(ctx, x, y, x + 22, y, 'rgba(255,255,255,.45)', 2.4);
  }
  // hero sailboat
  line(ctx, 178, 168, 178, 318, '#5d3d1e', 5);
  tri(ctx, 184, 182, 184, 300, 252, 300, alt ? '#2a9d8f' : '#e4572e');
  tri(ctx, 172, 196, 172, 300, 118, 300, '#fff6e8');
  tri(ctx, 178, 168, 214, 178, 178, 190, '#f2c14e');
  line(ctx, 262, 128, 262, 300, '#5d3d1e', 4);
  if (!alt) tri(ctx, 262, 128, 300, 139, 262, 152, '#ef476f');
  tri(ctx, 268, 150, 268, 292, 322, 292, '#f4f1de');
  tri(ctx, 118, 318, 262, 318, 238, 348, '#8a4b2a');
  rect(ctx, 118, 310, 144, 10, '#6b3620');
  // quay, crates, houses, buoy
  rect(ctx, 330, 330, 270, 16, '#9a7b5f');
  house(ctx, 486, 252, 74, 78, '#f6e3c5', '#c1553b');
  windowPane(ctx, 502, 276, 18, 24, true); windowPane(ctx, 530, 276, 18, 24, false);
  rect(ctx, 404, 300, 44, 44, '#b07a45'); rect(ctx, 410, 262, 38, 38, '#c98f52');
  if (!alt) { rect(ctx, 438, 340, 42, 42, '#a06a38'); line(ctx, 438, 340, 480, 382, '#7d5127', 3); }
  line(ctx, 404, 300, 448, 344, '#7d5127', 3); line(ctx, 410, 262, 448, 300, '#7d5127', 3);
  circle(ctx, 368, 392, 17, alt ? '#7b2d8b' : '#e63946');
  rect(ctx, 352, 386, 32, 9, '#fff6e8'); circle(ctx, 368, 372, 5, '#33475e');
  circle(ctx, 120, 392, 13, '#f2c14e'); rect(ctx, 108, 387, 24, 8, '#33475e');
}

function stall(ctx, x, awningA, awningB) {
  rect(ctx, x, 196, 150, 150, '#f3e2c2');
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? awningA : awningB;
    ctx.beginPath();
    ctx.moveTo(x - 10 + i * 28, 196); ctx.lineTo(x + 18 + i * 28, 196);
    ctx.lineTo(x + 8 + i * 28, 150); ctx.lineTo(x - 2 + i * 28, 150);
    ctx.closePath(); ctx.fill();
  }
  rect(ctx, x + 8, 300, 134, 16, '#8a5a2b');
}

function paintMarket(ctx, alt) {
  sky(ctx, '#bfe8ff', '#fff3d6');
  circle(ctx, 540, 58, 28, '#ffd166');
  cloud(ctx, 110, 56, 0.9, 'rgba(255,255,255,.95)'); cloud(ctx, 430, 44, 0.75, 'rgba(255,255,255,.9)');
  rect(ctx, 0, 346, 600, 94, '#d9b380');
  for (let i = 0; i < 8; i++) line(ctx, i * 82, 440, i * 82 + 40, 346, 'rgba(150,110,70,.5)', 3);
  stall(ctx, 60, alt ? '#2a9d8f' : '#e4572e', '#fff6e8');
  stall(ctx, 372, '#7b2d8b', '#fff6e8');
  // centre sign
  rect(ctx, 252, 66, 96, 58, '#5d3d1e'); rect(ctx, 260, 74, 80, 42, '#fff6e8');
  ctx.fillStyle = '#33475e'; ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center'; ctx.fillText(alt ? '9' : '12', 300, 108);
  line(ctx, 272, 66, 272, 40, '#5d3d1e', 4); line(ctx, 328, 66, 328, 40, '#5d3d1e', 4);
  // produce on counters
  for (let i = 0; i < 5; i++) { circle(ctx, 92 + i * 26, 290, 13, '#e63946'); circle(ctx, 92 + i * 26, 278, 4, '#3f7d3a'); }
  for (let i = 0; i < 4; i++) circle(ctx, 402 + i * 30, 288, 14, '#f2c14e');
  // parasol + crates left
  tri(ctx, 30, 292, 162, 292, 96, 226, alt ? '#4361ee' : '#ef476f');
  line(ctx, 96, 262, 96, 356, '#5d3d1e', 5);
  rect(ctx, 52, 356, 52, 40, '#b07a45'); rect(ctx, 112, 364, 44, 34, '#c98f52');
  // birdcage
  line(ctx, 232, 268, 232, 296, '#4a3826', 3);
  ctx.strokeStyle = '#6b5636'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(232, 330, 34, Math.PI, 0); ctx.stroke();
  line(ctx, 198, 330, 198, 366, '#6b5636', 3); line(ctx, 266, 330, 266, 366, '#6b5636', 3);
  line(ctx, 192, 366, 272, 366, '#6b5636', 4);
  for (const dx of [-18, 0, 18]) line(ctx, 232 + dx, 300, 232 + dx, 366, 'rgba(107,86,54,.6)', 2);
  if (!alt) { circle(ctx, 232, 338, 11, '#4cc9f0'); tri(ctx, 242, 336, 254, 340, 242, 344, '#f2c14e'); }
  // pumpkins right
  const pumpkins = alt ? [[428, 382], [472, 386]] : [[428, 382], [472, 386], [452, 356]];
  for (const [x, y] of pumpkins) {
    ctx.fillStyle = '#e76f1e'; ctx.beginPath(); ctx.ellipse(x, y, 26, 20, 0, 0, Math.PI * 2); ctx.fill();
    rect(ctx, x - 3, y - 26, 6, 10, '#3f7d3a');
  }
  lantern(ctx, alt ? 408 : 452, 178, '#ffd97a');
  lantern(ctx, 150, 122, '#ffd97a');
  if (alt) cat(ctx, 512, 296, 1, '#3b3f4a');
  else rect(ctx, 488, 300, 48, 34, '#b07a45');
  bunting(ctx, 20, 108, 580, 96, ['#e4572e', '#f2c14e', '#2a9d8f', '#ef476f']);
}

function paintGarden(ctx, alt) {
  sky(ctx, '#cdeffd', '#fef6da');
  circle(ctx, 66, 60, 27, '#ffd166'); cloud(ctx, 300, 52, 0.9, 'rgba(255,255,255,.95)');
  rect(ctx, 0, 300, 600, 140, '#7fbf5f');
  rect(ctx, 0, 300, 600, 18, '#93cf72');
  // picket fence
  for (let i = 0; i < 15; i++) {
    if (alt && i === 1) continue;
    const x = 14 + i * 40;
    rect(ctx, x, 258, 16, 58, '#fff6e8'); tri(ctx, x, 258, x + 8, 244, x + 16, 258, '#fff6e8');
  }
  line(ctx, 0, 282, 600, 282, '#e8dcc4', 7);
  tree(ctx, 512, 300, 1.25, '#3f7d3a'); tree(ctx, 150, 306, 0.95, '#4c9950');
  for (const [x, y] of [[478, 176], [512, 150], [544, 182], [496, 204], [532, 210]]) {
    circle(ctx, x, y, 10, alt ? '#f2c14e' : '#e63946');
  }
  // fountain
  ctx.fillStyle = '#b8c9d4'; ctx.beginPath(); ctx.ellipse(300, 306, 86, 24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7fc8e8'; ctx.beginPath(); ctx.ellipse(300, 300, 72, 17, 0, 0, Math.PI * 2); ctx.fill();
  rect(ctx, 290, 238, 20, 58, '#9fb4c2');
  ctx.fillStyle = '#b8c9d4'; ctx.beginPath(); ctx.ellipse(300, 240, 42, 12, 0, 0, Math.PI * 2); ctx.fill();
  for (const dx of [-52, -26, 0, 26, 52]) {
    ctx.strokeStyle = 'rgba(90,170,220,.85)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(300, 214);
    ctx.quadraticCurveTo(300 + dx, 238, 300 + dx * 1.25, 296); ctx.stroke();
  }
  if (!alt) circle(ctx, 300, 196, 9, '#4cc9f0');
  else circle(ctx, 300, 196, 3.5, 'rgba(76,201,240,.5)');
  // bench + cushion
  rect(ctx, 196, 318, 132, 12, '#8a5a2b'); rect(ctx, 196, 292, 132, 10, '#a06a38');
  rect(ctx, 206, 330, 10, 34, '#5d3d1e'); rect(ctx, 308, 330, 10, 34, '#5d3d1e');
  rect(ctx, 232, 300, 60, 20, alt ? '#4361ee' : '#ef476f');
  // flower bed
  ctx.fillStyle = '#6b4632'; ctx.beginPath(); ctx.ellipse(118, 392, 104, 34, 0, 0, Math.PI * 2); ctx.fill();
  for (let i = 0; i < 14; i++) {
    const x = 44 + (i * 53) % 150, y = 372 + ((i * 31) % 36);
    circle(ctx, x, y, 8, alt ? '#7b2d8b' : '#ef476f'); circle(ctx, x, y, 3, '#ffd166');
  }
  for (let i = 0; i < 9; i++) circle(ctx, 420 + (i * 37) % 140, 386 + ((i * 23) % 30), 7, '#f2c14e');
  // watering can
  if (!alt) {
    rect(ctx, 462, 356, 48, 34, '#2a9d8f');
    tri(ctx, 462, 364, 428, 344, 462, 382, '#238276');
    ctx.strokeStyle = '#238276'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(486, 352, 18, Math.PI, 0); ctx.stroke();
  }
  // butterflies
  const bf = (x, y, c) => {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.ellipse(x - 11, y, 12, 8, -0.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + 11, y, 12, 8, 0.6, 0, Math.PI * 2); ctx.fill();
    line(ctx, x, y - 8, x, y + 10, '#33475e', 3);
  };
  bf(196, 150, '#f2c14e');
  if (alt) bf(352, 128, '#ef476f');
  bunting(ctx, 120, 96, 500, 84, ['#ef476f', '#ffd166', '#2a9d8f', '#4cc9f0']);
}

function paintBakery(ctx, alt) {
  sky(ctx, '#ffd9a0', '#cdeffd');
  circle(ctx, 548, 54, 25, '#ffb703'); cloud(ctx, 120, 50, 0.8, 'rgba(255,255,255,.9)');
  rect(ctx, 0, 384, 600, 56, '#8d7d6b');
  for (let i = 0; i < 7; i++) line(ctx, i * 92, 440, i * 92 + 46, 384, 'rgba(90,75,60,.55)', 3);
  // bakery building
  rect(ctx, 56, 150, 250, 234, '#f6e3c5');
  tri(ctx, 40, 150, 181, 84, 322, 150, '#c1553b');
  rect(ctx, 56, 150, 250, 34, '#8a4b2a');
  ctx.fillStyle = '#fff6e8'; ctx.font = 'bold 25px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('MABEL & RYE', 181, 175);
  // croissant sign
  ctx.strokeStyle = alt ? '#7b2d8b' : '#d98a2b'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(150, 108, 24, Math.PI * 0.15, Math.PI * 1.25); ctx.stroke();
  ctx.strokeStyle = alt ? '#9d4edd' : '#b06a1e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(150, 108, 24, Math.PI * 0.5, Math.PI * 0.9); ctx.stroke();
  // shop window with cakes
  rect(ctx, 84, 210, 172, 104, '#ffe9b8');
  ctx.strokeStyle = '#8a4b2a'; ctx.lineWidth = 6; ctx.strokeRect(84, 210, 172, 104);
  line(ctx, 84, 262, 256, 262, '#8a4b2a', 5);
  const cake = (x, y, c) => {
    rect(ctx, x - 20, y, 40, 22, c); rect(ctx, x - 20, y - 7, 40, 8, '#fff6e8');
    circle(ctx, x, y - 13, 6, '#e63946');
  };
  cake(122, 238, '#ef476f'); cake(172, 238, '#8a5a2b'); cake(222, 238, '#f2c14e');
  cake(122, 290, '#2a9d8f'); cake(222, 290, '#4361ee');
  if (alt) cake(172, 290, '#7b2d8b');
  // door
  rect(ctx, 306, 238, 62, 146, alt ? '#2a9d8f' : '#c1553b');
  windowPane(ctx, 320, 258, 34, 44, true); circle(ctx, 356, 326, 5, '#ffd166');
  // neighbour house + window cat
  house(ctx, 396, 196, 112, 188, '#dbe7f3', '#4361ee');
  windowPane(ctx, 416, 226, 44, 56, true); windowPane(ctx, 466, 300, 30, 40, false);
  if (alt) cat(ctx, 432, 262, 0.72, '#3b3f4a');
  // bicycle
  ring(ctx, 442, 384, 24, '#33475e', 4); ring(ctx, 516, 384, 24, '#33475e', 4);
  line(ctx, 442, 384, 478, 344, '#c1553b', 5); line(ctx, 478, 344, 516, 384, '#c1553b', 5);
  line(ctx, 442, 384, 486, 384, '#c1553b', 5); line(ctx, 478, 344, 470, 330, '#33475e', 4);
  line(ctx, 508, 344, 516, 384, '#33475e', 4);
  if (!alt) { rect(ctx, 496, 322, 40, 26, '#b07a45'); circle(ctx, 508, 320, 8, '#e76f1e'); circle(ctx, 524, 320, 8, '#f2c14e'); }
  // street lamp
  line(ctx, 520, 384, 520, 196, '#33475e', 6);
  circle(ctx, 520, 182, 17, alt ? '#ffd97a' : '#c9d4de');
  if (alt) ring(ctx, 520, 182, 27, 'rgba(255,210,110,.65)', 6);
  tri(ctx, 500, 172, 520, 152, 540, 172, '#33475e');
  bunting(ctx, 60, 196, 540, 150, ['#e4572e', '#f2c14e', '#2a9d8f', '#ef476f'], alt ? 4 : -1);
}

function star(ctx, x, y, r, fill) {
  ctx.fillStyle = fill; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}
function pine(ctx, x, y, s) {
  rect(ctx, x - 4 * s, y - 26 * s, 8 * s, 26 * s, '#4a3220');
  tri(ctx, x - 30 * s, y - 22 * s, x, y - 92 * s, x + 30 * s, y - 22 * s, '#1e4d3b');
  tri(ctx, x - 23 * s, y - 56 * s, x, y - 118 * s, x + 23 * s, y - 56 * s, '#27624a');
}

function paintObservatory(ctx, alt) {
  sky(ctx, '#141b3d', '#3d4a7a');
  for (let i = 0; i < 46; i++) {
    const x = (i * 97) % 596 + 2, y = (i * 53) % 210 + 8;
    circle(ctx, x, y, i % 5 ? 1.6 : 2.6, 'rgba(255,246,220,.9)');
  }
  // moon
  circle(ctx, 96, 82, 34, '#f6ead2');
  circle(ctx, alt ? 78 : 114, 74, 30, '#1b2450');
  // star cluster
  star(ctx, 282, 62, 9, '#ffe9a3'); star(ctx, 312, 82, 7, '#fff6e8'); star(ctx, 300, 44, 6, '#ffd166');
  if (alt) { star(ctx, 332, 56, 8, '#ffe9a3'); star(ctx, 268, 88, 7, '#fff6e8'); }
  // comet
  if (!alt) {
    circle(ctx, 452, 92, 10, '#bfefff');
    for (let i = 0; i < 3; i++) line(ctx, 460, 86 + i * 6, 540, 52 + i * 12, 'rgba(150,220,255,.75)', 4 - i);
  }
  // hill + dome
  ctx.fillStyle = '#233a2e'; ctx.beginPath(); ctx.ellipse(300, 478, 430, 150, 0, Math.PI, 0); ctx.fill();
  rect(ctx, 158, 262, 168, 118, '#d8dee9');
  ctx.fillStyle = '#8fa3bd'; ctx.beginPath(); ctx.arc(242, 262, 88, Math.PI, 0); ctx.fill();
  rect(ctx, 228, 176, 30, 60, '#141b3d');
  windowPane(ctx, 182, 300, 30, 40, true);
  windowPane(ctx, 224, 224, 30, 30, !alt);
  rect(ctx, 272, 306, 36, 74, '#5d3d1e'); circle(ctx, 300, 344, 4, '#ffd166');
  // telescope on tripod
  ctx.save(); ctx.translate(392, 196); ctx.rotate(alt ? 0.32 : -0.5);
  rect(ctx, -70, -13, 140, 26, '#c1553b'); rect(ctx, 52, -16, 26, 32, '#f2c14e');
  rect(ctx, -84, -9, 16, 18, '#33475e'); ctx.restore();
  line(ctx, 392, 214, 356, 330, '#33475e', 6); line(ctx, 392, 214, 428, 330, '#33475e', 6);
  line(ctx, 392, 214, 392, 332, '#33475e', 6);
  // rocket model + flag
  tri(ctx, 492, 356, 512, 282, 532, 356, '#e8ecf4');
  circle(ctx, 512, 322, 10, '#4cc9f0');
  tri(ctx, 492, 356, 470, 384, 494, 384, '#e4572e'); tri(ctx, 532, 356, 554, 384, 530, 384, '#e4572e');
  line(ctx, 512, 282, 512, 252, '#d8dee9', 3);
  if (!alt) tri(ctx, 512, 252, 542, 260, 512, 270, '#ef476f');
  pine(ctx, 120, 392, 1); pine(ctx, 452, 404, 0.85);
  if (!alt) pine(ctx, 70, 366, 0.8);
  lantern(ctx, 356, 386, '#ffd97a');
}

function paintFair(ctx, alt) {
  sky(ctx, '#1d1440', '#5b2a6e');
  for (let i = 0; i < 34; i++) circle(ctx, (i * 83) % 596 + 2, (i * 41) % 150 + 6, 1.7, 'rgba(255,246,220,.85)');
  // firework
  const burst = (cx, cy, colour, rays) => {
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * Math.PI * 2;
      line(ctx, cx + Math.cos(a) * 10, cy + Math.sin(a) * 10,
        cx + Math.cos(a) * 38, cy + Math.sin(a) * 38, colour, 3.4);
      circle(ctx, cx + Math.cos(a) * 42, cy + Math.sin(a) * 42, 3.4, colour);
    }
  };
  burst(360, 76, alt ? '#4cc9f0' : '#ffd166', alt ? 12 : 8);
  burst(540, 66, '#ef476f', 8);
  rect(ctx, 0, 372, 600, 68, '#2c1e4a');
  // ferris wheel
  ring(ctx, 150, 186, 104, '#ffd97a', 5);
  ring(ctx, 150, 186, 78, 'rgba(255,217,122,.55)', 3);
  const cabinColours = ['#ef476f', '#4cc9f0', '#ffd166', '#2a9d8f', '#f2c14e', '#9d4edd', '#e4572e', '#43aa8b'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    const x = 150 + Math.cos(a) * 104, y = 186 + Math.sin(a) * 104;
    line(ctx, 150, 186, x, y, 'rgba(255,217,122,.7)', 3);
    const c = alt && i === 7 ? '#22252e' : cabinColours[i];
    rect(ctx, x - 15, y - 4, 30, 24, c); tri(ctx, x - 18, y - 4, x, y - 18, x + 18, y - 4, '#fff6e8');
  }
  circle(ctx, 150, 186, 12, '#fff6e8');
  line(ctx, 150, 196, 104, 384, '#8fa3bd', 7); line(ctx, 150, 196, 196, 384, '#8fa3bd', 7);
  // big tent
  tri(ctx, 252, 372, 330, 238, 408, 372, '#fff6e8');
  for (let i = 0; i < 4; i++) {
    tri(ctx, 252 + i * 39, 372, 330, 238, 291 + i * 39, 372,
      i % 2 ? (alt && i === 1 ? '#2a9d8f' : '#e63946') : '#fff6e8');
  }
  tri(ctx, 306, 372, 330, 318, 354, 372, '#2c1e4a');
  line(ctx, 330, 238, 330, 208, '#fff6e8', 3);
  tri(ctx, 330, 208, 358, 216, 330, 226, '#ffd166');
  // carousel
  rect(ctx, 452, 356, 112, 16, '#8a4b2a');
  line(ctx, 508, 356, 508, 268, '#ffd97a', 6);
  tri(ctx, 440, 272, 508, 222, 576, 272, '#7b2d8b');
  for (let i = 0; i < 5; i++) tri(ctx, 440 + i * 27, 272, 508, 222, 467 + i * 27, 272, i % 2 ? '#ffd166' : '#7b2d8b');
  const horse = (x, y, c) => {
    ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, 24, 13, 0, 0, Math.PI * 2); ctx.fill();
    circle(ctx, x + 24, y - 12, 9, c); line(ctx, x - 14, y + 10, x - 20, y + 26, c, 5);
    line(ctx, x + 14, y + 10, x + 20, y + 26, c, 5); rect(ctx, x - 9, y - 14, 18, 10, '#e63946');
  };
  horse(478, 326, '#f4f1de'); horse(536, 330, alt ? '#22252e' : '#f2c14e');
  // balloons
  const balloon = (x, y, c) => {
    ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, 17, 21, 0, 0, Math.PI * 2); ctx.fill();
    line(ctx, x, y + 21, x - 4, y + 52, 'rgba(255,246,232,.8)', 2);
  };
  balloon(446, 158, '#ef476f'); balloon(494, 140, '#4cc9f0');
  if (!alt) balloon(470, 108, '#ffd166');
  // ticket booth
  rect(ctx, 42, 330, 84, 62, '#4361ee'); tri(ctx, 34, 330, 84, 300, 134, 330, '#ffd166');
  rect(ctx, 54, 342, 60, 26, '#fff6e8');
  ctx.fillStyle = '#33475e'; ctx.font = 'bold 17px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(alt ? 'RIDE' : 'TIX', 84, 361);
  // string lights
  ctx.strokeStyle = 'rgba(255,246,232,.6)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(196, 92); ctx.quadraticCurveTo(330, 150, 452, 96); ctx.stroke();
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const x = (1 - t) * (1 - t) * 196 + 2 * (1 - t) * t * 330 + t * t * 452;
    const y = (1 - t) * (1 - t) * 92 + 2 * (1 - t) * t * 150 + t * t * 96;
    const dark = alt && i === 2;
    circle(ctx, x, y + 7, 6, dark ? '#3a3350' : ['#ffd166', '#ef476f', '#4cc9f0'][i % 3]);
  }
}

const PAINTERS = {
  harbor: paintHarbor, market: paintMarket, garden: paintGarden,
  bakery: paintBakery, observatory: paintObservatory, fair: paintFair,
};

function paintScene(ctx, levelId, alt) {
  PAINTERS[levelId](ctx, alt);
}
