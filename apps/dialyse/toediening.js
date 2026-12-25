// apps/dialyse/toediening.js
export function renderToediening(container, ctx) {
  const { getActive, updateActive, navigate } = ctx;
  const s = getActive();

  const epoChecked = Boolean(s.epoActief);
  const ijzerChecked = Boolean(s.ijzerActief);
  const shuntChecked = Boolean(s.shuntflowActief);

  container.innerHTML = `
    <div class="back-bar">
      <div class="back-left">
        <button class="btn" id="btnBack">⬅ Dialyse</button>
        <h2 style="margin:0;">3. Toediening / Test</h2>
      </div>
      <span style="color:var(--muted); font-size:0.85rem;">Sessie: ${s.id}</span>
    </div>

    <div class="card">
      <div class="row" style="align-items:center;">
        <label style="display:flex; align-items:center; gap:10px; min-width:140px; cursor:pointer; font-weight:700;">
          <input id="chkEpo" type="checkbox" ${epoChecked ? 'checked' : ''} style="width:auto; transform:scale(1.35); margin:0;" />
          EPO
        </label>
        <div style="flex:1; min-width:200px;">
          <input id="valEpo" type="text" value="${s.epoWaarde || ''}" placeholder="Dosis / opmerking EPO (bijv. 2000 IE)" style="margin:0;" />
        </div>
      </div>

      <div class="row" style="align-items:center; margin-top:16px;">
        <label style="display:flex; align-items:center; gap:10px; min-width:140px; cursor:pointer; font-weight:700;">
          <input id="chkIjzer" type="checkbox" ${ijzerChecked ? 'checked' : ''} style="width:auto; transform:scale(1.35); margin:0;" />
          IJzer
        </label>
        <div style="flex:1; min-width:200px;">
          <input id="valIjzer" type="text" value="${s.ijzerWaarde || ''}" placeholder="Dosis / opmerking IJzer (bijv. Venofer)" style="margin:0;" />
        </div>
      </div>

      <div class="row" style="align-items:center; margin-top:16px;">
        <label style="display:flex; align-items:center; gap:10px; min-width:190px; cursor:pointer; font-weight:700;">
          <input id="chkShunt" type="checkbox" ${shuntChecked ? 'checked' : ''} style="width:auto; transform:scale(1.35); margin:0;" />
          Shuntflow meting
        </label>
        <div id="shuntResultWrap" style="flex:1; min-width:200px; display:${shuntChecked ? 'block' : 'none'};">
          <input id="valShunt" type="text" value="${s.shuntflowResultaat || ''}" placeholder="Resultaat shuntflow (bijv. 1150 ml/min)" style="margin:0;" />
        </div>
      </div>

      <label style="display:block; margin-top:18px;">Overige tests / bijzonderheden</label>
      <textarea id="tTests" rows="3" placeholder="bijv. Kt/V, bloedafname, lekkagecheck...">${s.tests || ''}</textarea>

      <div class="row" style="margin-top:16px;">
        <button class="btn btn-green" id="btnSave">Opslaan op regel</button>
      </div>
      <div class="msg" id="toedMsg"></div>
    </div>
  `;

  const chkShunt = document.getElementById('chkShunt');
  const shuntWrap = document.getElementById('shuntResultWrap');
  chkShunt.addEventListener('change', () => {
    shuntWrap.style.display = chkShunt.checked ? 'block' : 'none';
    if (chkShunt.checked) document.getElementById('valShunt').focus();
  });

  document.getElementById('btnBack').addEventListener('click', () => navigate('dialyse'));

  document.getElementById('btnSave').addEventListener('click', () => {
    const isShunt = chkShunt.checked;
    updateActive({
      epoActief: document.getElementById('chkEpo').checked,
      epoWaarde: document.getElementById('valEpo').value.trim(),
      ijzerActief: document.getElementById('chkIjzer').checked,
      ijzerWaarde: document.getElementById('valIjzer').value.trim(),
      shuntflowActief: isShunt,
      shuntflowResultaat: isShunt ? document.getElementById('valShunt').value.trim() : '',
      tests: document.getElementById('tTests').value.trim()
    });
    document.getElementById('toedMsg').textContent = 'EPO, IJzer, shuntflow en tests opgeslagen op de actieve regel.';
  });
}
