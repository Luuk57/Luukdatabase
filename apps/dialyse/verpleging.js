// apps/dialyse/verpleging.js
function bpBadgeColor(sys, dia) {
  if (!Number.isFinite(sys) || !Number.isFinite(dia)) return 'var(--muted)';
  if (sys >= 160 || sys < 90 || dia >= 100 || dia < 55) return 'var(--red)';
  if (sys >= 140 || dia >= 90) return 'var(--orange)';
  return 'var(--green)';
}

function hrBadgeColor(hr) {
  if (!Number.isFinite(hr)) return 'var(--muted)';
  if (hr >= 110 || hr < 50) return 'var(--red)';
  if (hr >= 95 || hr < 58) return 'var(--orange)';
  return 'var(--green)';
}

export function renderVerpleging(container, ctx) {
  const { getActive, updateActive, archiveActiveAndStartNew, navigate } = ctx;
  const s = getActive();

  const bpCol = bpBadgeColor(Number(s.bpSys), Number(s.bpDia));
  const hrCol = hrBadgeColor(Number(s.hartslag));

  container.innerHTML = `
    <div class="back-bar">
      <div class="back-left">
        <button class="btn" id="btnBack">⬅ Dialyse</button>
        <h2 style="margin:0;">4. Verpleging</h2>
      </div>
      <span style="color:var(--muted); font-size:0.85rem;">Sessie: ${s.id}</span>
    </div>

    <div class="card">
      <div style="display:flex; gap:12px; flex-wrap:wrap; margin-bottom:12px;">
        <div style="flex:1; min-width:140px; padding:12px; border:1px solid var(--border); border-radius:10px; text-align:center;">
          <div style="font-size:0.8rem; color:var(--muted);">Bloeddruk</div>
          <div id="bpBadge" style="font-size:1.4rem; font-weight:700; color:${bpCol};">
            ${s.bpSys && s.bpDia ? `${s.bpSys}/${s.bpDia}` : '—'}
          </div>
        </div>
        <div style="flex:1; min-width:140px; padding:12px; border:1px solid var(--border); border-radius:10px; text-align:center;">
          <div style="font-size:0.8rem; color:var(--muted);">Hartslag</div>
          <div id="hrBadge" style="font-size:1.4rem; font-weight:700; color:${hrCol};">
            ${s.hartslag ? `${s.hartslag} bpm` : '—'}
          </div>
        </div>
      </div>

      <label>Bloeddruk bovendruk (sys)</label>
      <input id="vSys" type="number" value="${s.bpSys ?? ''}" placeholder="bijv. 128" />

      <label style="display:block; margin-top:12px;">Bloeddruk onderdruk (dia)</label>
      <input id="vDia" type="number" value="${s.bpDia ?? ''}" placeholder="bijv. 78" />

      <label style="display:block; margin-top:12px;">Hartslag (bpm)</label>
      <input id="vHr" type="number" value="${s.hartslag ?? ''}" placeholder="bijv. 72" />

      <label style="display:block; margin-top:12px;">Naam verpleegkundige / bijzonderheden</label>
      <textarea id="vNote" rows="3" placeholder="Opmerkingen...">${s.verpleging || ''}</textarea>

      <div class="row" style="margin-top:16px;">
        <button class="btn btn-green" id="btnSave">Opslaan op regel</button>
        <button class="btn btn-primary" id="btnCloseSession">Sessie afronden &amp; archiveren</button>
      </div>
      <div class="msg" id="verpMsg"></div>
    </div>
  `;

  function updateBadges() {
    const sys = parseInt(document.getElementById('vSys').value, 10);
    const dia = parseInt(document.getElementById('vDia').value, 10);
    const hr = parseInt(document.getElementById('vHr').value, 10);

    const bpEl = document.getElementById('bpBadge');
    bpEl.textContent = Number.isFinite(sys) && Number.isFinite(dia) ? `${sys}/${dia}` : '—';
    bpEl.style.color = bpBadgeColor(sys, dia);

    const hrEl = document.getElementById('hrBadge');
    hrEl.textContent = Number.isFinite(hr) ? `${hr} bpm` : '—';
    hrEl.style.color = hrBadgeColor(hr);
  }

  document.getElementById('vSys').addEventListener('input', updateBadges);
  document.getElementById('vDia').addEventListener('input', updateBadges);
  document.getElementById('vHr').addEventListener('input', updateBadges);
  document.getElementById('btnBack').addEventListener('click', () => navigate('dialyse'));

  function saveCurrent() {
    const sys = parseInt(document.getElementById('vSys').value, 10);
    const dia = parseInt(document.getElementById('vDia').value, 10);
    const hr = parseInt(document.getElementById('vHr').value, 10);
    updateActive({
      bpSys: Number.isFinite(sys) ? sys : null,
      bpDia: Number.isFinite(dia) ? dia : null,
      hartslag: Number.isFinite(hr) ? hr : null,
      verpleging: document.getElementById('vNote').value.trim()
    });
  }

  document.getElementById('btnSave').addEventListener('click', () => {
    saveCurrent();
    document.getElementById('verpMsg').textContent = 'Verplegingsgegevens opgeslagen in de actieve dialyseregel.';
  });

  document.getElementById('btnCloseSession').addEventListener('click', () => {
    saveCurrent();
    if (!confirm('Deze dialyseregel archiveren en een nieuwe lege regel starten?')) return;
    archiveActiveAndStartNew();
    navigate('dialyse');
  });
}
