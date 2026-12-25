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
  const { getActive, updateActive, archiveActiveAndStartNew, navigate, getNurses, addNurse } = ctx;
  const s = getActive();
  const nurses = getNurses ? getNurses() : [];
  const selected = Array.isArray(s.verpleegkundigen) ? s.verpleegkundigen : [];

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
      <label>Zelflerende verpleegkundige-dropdown (klik om toe te voegen aan selectie)</label>
      <div class="row">
        <select id="nurseDropdown" style="flex:1; min-width:200px; margin:0;">
          <option value="">-- Kies of typ hieronder een nieuwe naam --</option>
          ${nurses.map((n) => `<option value="${escapeAttr(n)}">${escapeHtml(n)}</option>`).join('')}
        </select>
        <input id="nurseNewInput" list="nurseDatalist" type="text" placeholder="Nieuwe naam (leert automatisch)" style="flex:1; min-width:200px; margin:0;" />
        <datalist id="nurseDatalist">
          ${nurses.map((n) => `<option value="${escapeAttr(n)}"></option>`).join('')}
        </datalist>
        <button class="btn btn-primary" id="btnAddNurse">+ Toevoegen</button>
      </div>

      <div style="margin-top:12px;">
        <div style="font-size:0.85rem; color:var(--muted); margin-bottom:6px;">Geselecteerde namen (meerdere mogelijk):</div>
        <div id="selectedNurses" class="row" style="margin:0;"></div>
      </div>

      <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:16px;">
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

      <div class="row" style="margin-top:12px;">
        <div style="flex:1; min-width:110px;">
          <label>BP sys</label>
          <input id="vSys" type="number" value="${s.bpSys ?? ''}" placeholder="128" />
        </div>
        <div style="flex:1; min-width:110px;">
          <label>BP dia</label>
          <input id="vDia" type="number" value="${s.bpDia ?? ''}" placeholder="78" />
        </div>
        <div style="flex:1; min-width:110px;">
          <label>Hartslag</label>
          <input id="vHr" type="number" value="${s.hartslag ?? ''}" placeholder="72" />
        </div>
      </div>

      <label style="display:block; margin-top:14px;">Verslag verpleging</label>
      <textarea id="vVerslag" rows="8" placeholder="Uitgebreid verslag, verloop van de nacht, klachten, overdracht...">${s.verslag || s.verpleging || ''}</textarea>

      <div class="row" style="margin-top:16px;">
        <button class="btn btn-green" id="btnSave">Opslaan op regel</button>
        <button class="btn btn-primary" id="btnCloseSession">Sessie afronden &amp; archiveren</button>
      </div>
      <div class="msg" id="verpMsg"></div>
    </div>
  `;

  let currentSelection = [...selected];

  function renderChips() {
    const wrap = document.getElementById('selectedNurses');
    if (!currentSelection.length) {
      wrap.innerHTML = '<span style="color:var(--muted); font-size:0.9rem;">Nog geen namen geselecteerd.</span>';
      return;
    }
    wrap.innerHTML = currentSelection.map((name, idx) => `
      <button type="button" class="btn btn-sm" data-rm="${idx}" style="border-color:var(--accent);">
        ${escapeHtml(name)} ✕
      </button>
    `).join('');
    wrap.querySelectorAll('[data-rm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentSelection.splice(Number(btn.dataset.rm), 1);
        renderChips();
      });
    });
  }

  function addNameToSelection(rawName) {
    const name = (rawName || '').trim();
    if (!name) return;
    if (addNurse) addNurse(name);
    if (!currentSelection.includes(name)) currentSelection.push(name);
    document.getElementById('nurseNewInput').value = '';
    document.getElementById('nurseDropdown').value = '';
    renderChips();
  }

  renderChips();

  document.getElementById('nurseDropdown').addEventListener('change', (e) => {
    if (e.target.value) addNameToSelection(e.target.value);
  });

  document.getElementById('btnAddNurse').addEventListener('click', () => {
    const typed = document.getElementById('nurseNewInput').value;
    const picked = document.getElementById('nurseDropdown').value;
    addNameToSelection(typed || picked);
  });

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
    currentSelection.forEach((n) => addNurse && addNurse(n));

    updateActive({
      verpleegkundigen: [...currentSelection],
      bpSys: Number.isFinite(sys) ? sys : null,
      bpDia: Number.isFinite(dia) ? dia : null,
      hartslag: Number.isFinite(hr) ? hr : null,
      verslag: document.getElementById('vVerslag').value
    });
  }

  document.getElementById('btnSave').addEventListener('click', () => {
    saveCurrent();
    document.getElementById('verpMsg').textContent = 'Verpleegkundigen, BP/HR en verslag opgeslagen op de actieve regel.';
  });

  document.getElementById('btnCloseSession').addEventListener('click', () => {
    saveCurrent();
    if (!confirm('Deze dialyseregel archiveren en een nieuwe lege regel starten?')) return;
    archiveActiveAndStartNew();
    navigate('dialyse:overzicht');
  });
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, '&quot;');
}
