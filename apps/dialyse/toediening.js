// apps/dialyse/toediening.js
export function renderToediening(container, ctx) {
  const { getActive, updateActive, navigate } = ctx;
  const s = getActive();

  container.innerHTML = `
    <div class="back-bar">
      <div class="back-left">
        <button class="btn" id="btnBack">⬅ Dialyse</button>
        <h2 style="margin:0;">3. Toediening / Test</h2>
      </div>
      <span style="color:var(--muted); font-size:0.85rem;">Sessie: ${s.id}</span>
    </div>

    <div class="card">
      <label>Toedieningen / Medicatie</label>
      <textarea id="tMed" rows="3" placeholder="bijv. Heparine, IJzer, EPO...">${s.toedieningen || ''}</textarea>

      <label style="display:block; margin-top:12px;">Tests / Controles</label>
      <textarea id="tTest" rows="3" placeholder="bijv. Kt/V, bloedafname, lekkagecheck...">${s.tests || ''}</textarea>

      <div class="row" style="margin-top:16px;">
        <button class="btn btn-green" id="btnSave">Opslaan op regel</button>
      </div>
      <div class="msg" id="toedMsg"></div>
    </div>
  `;

  document.getElementById('btnBack').addEventListener('click', () => navigate('dialyse'));

  document.getElementById('btnSave').addEventListener('click', () => {
    updateActive({
      toedieningen: document.getElementById('tMed').value.trim(),
      tests: document.getElementById('tTest').value.trim()
    });
    document.getElementById('toedMsg').textContent = 'Toediening & tests opgeslagen in de actieve dialyseregel.';
  });
}
