// Engineering Desk — Free Online Calculators
// Standard public reference data (ASME B36.10M/B36.19M, ISO 898-1, ISO 286-2)

const PIPE_DATA = [
  { dn: 'DN15 (1/2")', od: 21.3, wt: { '10S': 2.11, '40': 2.77, '80': 3.73 } },
  { dn: 'DN20 (3/4")', od: 26.7, wt: { '10S': 2.11, '40': 2.87, '80': 3.91 } },
  { dn: 'DN25 (1")', od: 33.4, wt: { '10S': 2.77, '40': 3.38, '80': 4.55 } },
  { dn: 'DN32 (1-1/4")', od: 42.2, wt: { '10S': 2.77, '40': 3.56, '80': 4.85 } },
  { dn: 'DN40 (1-1/2")', od: 48.3, wt: { '10S': 2.77, '40': 3.68, '80': 5.08 } },
  { dn: 'DN50 (2")', od: 60.3, wt: { '10S': 2.77, '40': 3.91, '80': 5.54 } },
  { dn: 'DN65 (2-1/2")', od: 73.0, wt: { '10S': 3.05, '40': 5.16, '80': 7.01 } },
  { dn: 'DN80 (3")', od: 88.9, wt: { '10S': 3.05, '40': 5.49, '80': 7.62 } },
  { dn: 'DN100 (4")', od: 114.3, wt: { '10S': 3.05, '40': 6.02, '80': 8.56 } },
  { dn: 'DN125 (5")', od: 141.3, wt: { '10S': 3.40, '40': 6.55, '80': 9.53 } },
  { dn: 'DN150 (6")', od: 168.3, wt: { '10S': 3.40, '40': 7.11, '80': 10.97 } },
  { dn: 'DN200 (8")', od: 219.1, wt: { '10S': 3.76, '40': 8.18, '80': 12.70 } },
  { dn: 'DN250 (10")', od: 273.1, wt: { '10S': 4.19, '40': 9.27, '80': 15.09 } },
  { dn: 'DN300 (12")', od: 323.9, wt: { '10S': 4.57, '40': 10.31, '80': 17.48 } },
  { dn: 'DN350 (14")', od: 355.6, wt: { '10S': 4.78, '40': 11.13, '80': 19.05 } },
  { dn: 'DN400 (16")', od: 406.4, wt: { '10S': 4.78, '40': 12.70, '80': 21.44 } },
  { dn: 'DN450 (18")', od: 457.2, wt: { '10S': 4.78, '40': 14.27, '80': 23.83 } },
  { dn: 'DN500 (20")', od: 508.0, wt: { '10S': 5.54, '40': 15.09, '80': 26.19 } },
  { dn: 'DN600 (24")', od: 609.6, wt: { '10S': 6.35, '40': 17.48, '80': 30.96 } }
];

const VELOCITY_LIMITS = {
  water_suction: { min: 0.9, max: 1.5, label: 'Liquid Suction (0.9–1.5 m/s)' },
  water_discharge: { min: 1.5, max: 3.0, label: 'Liquid Discharge (1.5–3.0 m/s)' },
  gas: { min: 10.0, max: 20.0, label: 'Gas / Compressed Air (10–20 m/s)' },
  steam: { min: 20.0, max: 40.0, label: 'Saturated Steam (20–40 m/s)' }
};

// Metric coarse bolts: diameter, pitch, stress area (mm2), tap drill (mm), ISO 273 medium clearance (mm)
const BOLT_DATA = [
  { name: 'M3', d: 3, p: 0.5, as: 5.03, tap: 2.5, clear: 3.4 },
  { name: 'M4', d: 4, p: 0.7, as: 8.78, tap: 3.3, clear: 4.5 },
  { name: 'M5', d: 5, p: 0.8, as: 14.2, tap: 4.2, clear: 5.5 },
  { name: 'M6', d: 6, p: 1.0, as: 20.1, tap: 5.0, clear: 6.6 },
  { name: 'M8', d: 8, p: 1.25, as: 36.6, tap: 6.8, clear: 9.0 },
  { name: 'M10', d: 10, p: 1.5, as: 58.0, tap: 8.5, clear: 11.0 },
  { name: 'M12', d: 12, p: 1.75, as: 84.3, tap: 10.2, clear: 13.5 },
  { name: 'M16', d: 16, p: 2.0, as: 157.0, tap: 14.0, clear: 17.5 },
  { name: 'M20', d: 20, p: 2.5, as: 245.0, tap: 17.5, clear: 22.0 },
  { name: 'M24', d: 24, p: 3.0, as: 353.0, tap: 21.0, clear: 26.0 },
  { name: 'M30', d: 30, p: 3.5, as: 561.0, tap: 26.5, clear: 33.0 },
  { name: 'M36', d: 36, p: 4.0, as: 817.0, tap: 32.0, clear: 39.0 }
];

// Proof stress (MPa) per ISO 898-1
const BOLT_PROOF = { '8.8': 600, '10.9': 830, '12.9': 970 };

// ISO 286-2 tolerance steps (upper bound inclusive, values in micrometers)
const ISO_STEPS = [
  { max: 3,    H7: [10, 0],  H8: [14, 0],  g6: [-2, -8],   h6: [0, -6],  k6: [6, 0],   p6: [12, 6],   f7: [-6, -16] },
  { max: 6,    H7: [12, 0],  H8: [18, 0],  g6: [-4, -12],  h6: [0, -8],  k6: [9, 1],   p6: [20, 12],  f7: [-10, -22] },
  { max: 10,   H7: [15, 0],  H8: [22, 0],  g6: [-5, -14],  h6: [0, -9],  k6: [10, 1],  p6: [24, 15],  f7: [-13, -28] },
  { max: 18,   H7: [18, 0],  H8: [27, 0],  g6: [-6, -17],  h6: [0, -11], k6: [12, 1],  p6: [29, 18],  f7: [-16, -34] },
  { max: 30,   H7: [21, 0],  H8: [33, 0],  g6: [-7, -20],  h6: [0, -13], k6: [15, 2],  p6: [35, 22],  f7: [-20, -41] },
  { max: 50,   H7: [25, 0],  H8: [39, 0],  g6: [-9, -25],  h6: [0, -16], k6: [18, 2],  p6: [42, 26],  f7: [-25, -50] },
  { max: 80,   H7: [30, 0],  H8: [46, 0],  g6: [-10, -29], h6: [0, -19], k6: [21, 2],  p6: [51, 32],  f7: [-30, -60] },
  { max: 120,  H7: [35, 0],  H8: [54, 0],  g6: [-12, -34], h6: [0, -22], k6: [25, 3],  p6: [59, 37],  f7: [-36, -71] },
  { max: 180,  H7: [40, 0],  H8: [63, 0],  g6: [-14, -39], h6: [0, -25], k6: [28, 3],  p6: [68, 43],  f7: [-43, -83] },
  { max: 250,  H7: [46, 0],  H8: [72, 0],  g6: [-15, -44], h6: [0, -29], k6: [33, 4],  p6: [79, 50],  f7: [-50, -96] },
  { max: 315,  H7: [52, 0],  H8: [81, 0],  g6: [-17, -49], h6: [0, -32], k6: [36, 4],  p6: [88, 56],  f7: [-56, -108] },
  { max: 400,  H7: [57, 0],  H8: [89, 0],  g6: [-18, -54], h6: [0, -36], k6: [40, 4],  p6: [98, 62],  f7: [-62, -119] },
  { max: 500,  H7: [63, 0],  H8: [97, 0],  g6: [-20, -60], h6: [0, -40], k6: [45, 5],  p6: [108, 68], f7: [-68, -131] }
];

function fmtSigned(v) {
  return (v > 0 ? '+' : '') + v;
}

function initTabs() {
  const buttons = document.querySelectorAll('.tab-btn');
  const panels = document.querySelectorAll('.panel');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      buttons.forEach(b => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      panels.forEach(p => {
        const show = p.id === targetId;
        p.classList.toggle('active', show);
        p.hidden = !show;
      });
    });
  });
}

function initPipeCalc() {
  const dnSel = document.getElementById('pipe-dn');
  PIPE_DATA.forEach((p, idx) => {
    const opt = document.createElement('option');
    opt.value = idx;
    opt.textContent = p.dn;
    if (p.dn.startsWith('DN80')) opt.selected = true;
    dnSel.appendChild(opt);
  });

  const schSel = document.getElementById('pipe-sch');
  const flowIn = document.getElementById('pipe-flow');
  const fluidSel = document.getElementById('pipe-fluid');

  function calc() {
    const pipe = PIPE_DATA[Number(dnSel.value)];
    const sch = schSel.value;
    const od = pipe.od;
    const wt = pipe.wt[sch];
    const id = od - 2 * wt;
    const areaM2 = Math.PI * Math.pow(id / 1000, 2) / 4;
    const areaCm2 = areaM2 * 10000;
    const flowM3h = Math.max(0, Number(flowIn.value) || 0);
    const vel = areaM2 > 0 ? (flowM3h / 3600) / areaM2 : 0;

    document.getElementById('res-pipe-od').textContent = od.toFixed(1);
    document.getElementById('res-pipe-wt').textContent = wt.toFixed(2);
    document.getElementById('res-pipe-id').textContent = id.toFixed(2);
    document.getElementById('res-pipe-area').textContent = areaCm2.toFixed(2);
    document.getElementById('res-pipe-vel').textContent = `${vel.toFixed(2)} m/s`;

    const lim = VELOCITY_LIMITS[fluidSel.value];
    const pill = document.getElementById('res-pipe-status');
    const note = document.getElementById('res-pipe-note');
    pill.className = 'status-pill';

    if (vel <= 0) {
      pill.classList.add('warn');
      pill.textContent = 'ENTER FLOW';
      note.textContent = `Recommended range for ${lim.label}.`;
    } else if (vel < lim.min) {
      pill.classList.add('warn');
      pill.textContent = 'LOW VELOCITY';
      note.textContent = `Below ${lim.label}. Consider smaller DN if fouling/settling is a concern.`;
    } else if (vel > lim.max) {
      pill.classList.add('high');
      pill.textContent = 'HIGH VELOCITY';
      note.textContent = `Exceeds ${lim.label}. Consider stepping up one pipe size to reduce pressure drop & erosion.`;
    } else {
      pill.classList.add('ok');
      pill.textContent = 'OPTIMAL';
      note.textContent = `Within recommended guideline for ${lim.label}.`;
    }
  }

  [dnSel, schSel, flowIn, fluidSel].forEach(el => el.addEventListener('input', calc));
  calc();
}

function initBoltCalc() {
  const sizeSel = document.getElementById('bolt-size');
  BOLT_DATA.forEach((b, idx) => {
    const opt = document.createElement('option');
    opt.value = idx;
    opt.textContent = `${b.name} (P = ${b.p} mm)`;
    if (b.name === 'M12') opt.selected = true;
    sizeSel.appendChild(opt);
  });

  const gradeSel = document.getElementById('bolt-grade');
  const kSel = document.getElementById('bolt-k');

  function calc() {
    const bolt = BOLT_DATA[Number(sizeSel.value)];
    const proofMpa = BOLT_PROOF[gradeSel.value];
    const k = Number(kSel.value);
    const preloadN = 0.75 * proofMpa * bolt.as;
    const torqueNm = k * preloadN * (bolt.d / 1000);
    const torqueFtLb = torqueNm * 0.737562;

    document.getElementById('res-bolt-pitch').textContent = bolt.p.toFixed(2);
    document.getElementById('res-bolt-tap').textContent = bolt.tap.toFixed(1);
    document.getElementById('res-bolt-clear').textContent = bolt.clear.toFixed(1);
    document.getElementById('res-bolt-preload').textContent = (preloadN / 1000).toFixed(1);
    document.getElementById('res-bolt-torque').textContent = `${torqueNm.toFixed(1)} N·m`;
    document.getElementById('res-bolt-ftlb').textContent = `${torqueFtLb.toFixed(1)} ft·lb`;
  }

  [sizeSel, gradeSel, kSel].forEach(el => el.addEventListener('input', calc));
  calc();
}

function initFitCalc() {
  const diaIn = document.getElementById('fit-dia');
  const typeSel = document.getElementById('fit-type');

  function calc() {
    const dRaw = Number(diaIn.value) || 25;
    const d = Math.min(500, Math.max(1, dRaw));
    const row = ISO_STEPS.find(s => d <= s.max) || ISO_STEPS[ISO_STEPS.length - 1];
    const [holeKey, shaftKey] = typeSel.value.split('/');
    const [ES, EI] = row[holeKey];
    const [es, ei] = row[shaftKey];

    const maxGap = ES - ei; // >0 clearance
    const minGap = EI - es; // <0 interference

    document.getElementById('res-fit-hole').textContent = `${fmtSigned(ES)} / ${fmtSigned(EI)}`;
    document.getElementById('res-fit-shaft').textContent = `${fmtSigned(es)} / ${fmtSigned(ei)}`;
    document.getElementById('res-fit-max').textContent = `${fmtSigned(maxGap)}`;
    document.getElementById('res-fit-min').textContent = `${fmtSigned(minGap)}`;

    const badge = document.getElementById('res-fit-badge');
    const summary = document.getElementById('res-fit-summary');
    badge.className = 'status-pill';

    if (minGap >= 0) {
      badge.classList.add('ok');
      badge.textContent = 'CLEARANCE';
      summary.textContent = `Gap: ${minGap} to ${maxGap} µm`;
    } else if (maxGap <= 0) {
      badge.classList.add('high');
      badge.textContent = 'INTERFERENCE';
      summary.textContent = `Press: ${Math.abs(maxGap)} to ${Math.abs(minGap)} µm`;
    } else {
      badge.classList.add('warn');
      badge.textContent = 'TRANSITION';
      summary.textContent = `${fmtSigned(minGap)} to +${maxGap} µm`;
    }
  }

  [diaIn, typeSel].forEach(el => el.addEventListener('input', calc));
  calc();
}

function initPumpCalc() {
  const flowIn = document.getElementById('pump-flow');
  const headIn = document.getElementById('pump-head');
  const sgIn = document.getElementById('pump-sg');
  const effIn = document.getElementById('pump-eff');

  function calc() {
    const q = Math.max(0, Number(flowIn.value) || 0);
    const h = Math.max(0, Number(headIn.value) || 0);
    const sg = Math.max(0.01, Number(sgIn.value) || 1);
    const eff = Math.min(100, Math.max(1, Number(effIn.value) || 70)) / 100;

    const gpm = q * 4.40287;
    const lpm = q * 16.6667;
    const bar = (h * sg * 9.80665) / 100;
    const psi = bar * 14.5038;
    const hydKw = (q * sg * 1000 * 9.80665 * h) / 3600000;
    const shaftKw = hydKw / eff;
    const shaftHp = shaftKw * 1.34102;

    document.getElementById('res-pump-gpm').textContent = gpm.toFixed(1);
    document.getElementById('res-pump-lpm').textContent = lpm.toFixed(1);
    document.getElementById('res-pump-bar').textContent = bar.toFixed(2);
    document.getElementById('res-pump-psi').textContent = psi.toFixed(1);
    document.getElementById('res-pump-shaft').textContent = `${shaftKw.toFixed(2)} kW`;
    document.getElementById('res-pump-hyd').textContent = `Hyd: ${hydKw.toFixed(2)} kW`;
    document.getElementById('res-pump-hp').textContent =
      `Equivalent Shaft Power: ${shaftHp.toFixed(2)} HP (at ${(eff * 100).toFixed(0)}% efficiency). Apply motor service factor (e.g., 1.10–1.25) when selecting motor size.`;
  }

  [flowIn, headIn, sgIn, effIn].forEach(el => el.addEventListener('input', calc));
  calc();
}

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initPipeCalc();
  initBoltCalc();
  initFitCalc();
  initPumpCalc();
});
