// apps/dialyse/gewicht.js
const DEFAULT_DRY_WEIGHT = 109.0;

function calcUfAdvice(pre, dry) {
  if (!Number.isFinite(pre) || !Number.isFinite(dry)) return null;
  return Number((pre - dry + 0.3).toFixed(2));
}

function ufColor(uf) {
  if (uf === null) return 'var(--muted)';
  if (uf >= 4.5) return 'var(--red)';
  if (uf >= 4.0) return 'var(--orange)';
  return 'var(--green)';
}

export function renderGewicht(container, ctx) {
  const { getActive, updateActive, navigate } = ctx;
  const s = getActive();

  const dry = s.droogGewicht ?? DEFAULT_DRY_WEIGHT;
  const pre = s.preGewicht ?? '';
  const post = s.postGewicht ?? '';
  const uf = pre !== '' ? calcUfAdvice(Number(pre), Number(dry)) : null;

  container.innerHTML = `
    <div class="back-bar">
      <div class="back-left">
        <button class="btn" id="btnBack">⬅ Dialyse</button>
        <h2 style="margin:0;">2. Gewicht &amp; UF-advies</h2>
      </div>
      <span style="color:var(--muted); font-size:0.85rem;">Sessie: ${s.id}</span>
    </div>

    <div class="card" style="text-align:center;">
      <div style="color:var(--muted); font-size:0.9rem;">UF-advies (pre − droog + 0.3)</div>
      <div id="ufDisplay" style="font-size:2.4rem; font-weight:800; margin-top:6px; color:${ufColor(uf)};">
        ${uf !== null ? `${uf.toFixed(2)} L` : '—'}
      </div>
      <div style="font-size:0.8rem; color:var(--muted); margin-top:4px;">
        Groen &lt; 4.0 | Oranje ≥ 4.0 | Rood ≥ 4.5
      </div>
    </div>

    <div class="card">
      <label>Drooggewicht (kg)</label>
      <input id="gDry" type="number" step="0.1" value="${dry}" />

      <label style="display:block; margin-top:12px;">Pre-gewicht (kg)</label>
      <input id="gPre" type="number" step="0.1" value="${pre}" placeholder="bijv. 112.4" />

      <label style="display:block; margin-top:12px;">Post-gewicht (kg)</label>
      <input id="gPost" type="number" step="0.1" value="${post}" placeholder="bijv. 109.1" />

      <div class="row" style="margin-top:16px;">
        <button class="btn btn-green" id="btnSave">Opslaan op regel</button>
      </div>
      <div class="msg" id="gewichtMsg"></div>
    </div>
  `;

  function refreshUf() {
    const dVal = parseFloat(document.getElementById('gDry').value);
    const pVal = parseFloat(document.getElementById('gPre').value);
    const val = calcUfAdvice(pVal, dVal);
    const el = document.getElementById('ufDisplay');
    el.textContent = val !== null ? `${val.toFixed(2)} L` : '—';
    el.style.color = ufColor(val);
  }

  document.getElementById('gDry').addEventListener('input', refreshUf);
  document.getElementById('gPre').addEventListener('input', refreshUf);
  document.getElementById('btnBack').addEventListener('click', () => navigate('dialyse'));

  document.getElementById('btnSave').addEventListener('click', () => {
    const dVal = parseFloat(document.getElementById('gDry').value);
    const pVal = parseFloat(document.getElementById('gPre').value);
    const postVal = parseFloat(document.getElementById('gPost').value);
    const ufVal = calcUfAdvice(pVal, dVal);

    updateActive({
      droogGewicht: Number.isFinite(dVal) ? dVal : DEFAULT_DRY_WEIGHT,
      preGewicht: Number.isFinite(pVal) ? pVal : null,
      postGewicht: Number.isFinite(postVal) ? postVal : null,
      ufAdvies: ufVal
    });
    document.getElementById('gewichtMsg').textContent = 'Gewicht & UF-advies opgeslagen in de actieve dialyseregel.';
  });
}
