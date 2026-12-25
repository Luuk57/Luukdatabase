// apps/dialyse/tijden.js
export function renderTijden(container, ctx) {
  const { getActive, updateActive, navigate } = ctx;
  const s = getActive();

  const today = new Date().toISOString().slice(0, 10);
  const startDatum = s.startDatum || today;
  const eindDatum = s.eindDatum || today;

  container.innerHTML = `
    <div class="back-bar">
      <div class="back-left">
        <button class="btn" id="btnBack">⬅ Dialyse</button>
        <h2 style="margin:0;">1. Tijden</h2>
      </div>
      <span style="color:var(--muted); font-size:0.85rem;">Sessie: ${s.id}</span>
    </div>

    <div class="card">
      <label>Startdatum (avond)</label>
      <input id="dStartDatum" type="date" value="${startDatum}" />

      <label style="display:block; margin-top:12px;">Starttijd</label>
      <input id="dStartTijd" type="time" value="${s.startTijd || ''}" />

      <label style="display:block; margin-top:12px;">Einddatum (ochtend)</label>
      <input id="dEindDatum" type="date" value="${eindDatum}" />

      <label style="display:block; margin-top:12px;">Eindtijd</label>
      <input id="dEindTijd" type="time" value="${s.eindTijd || ''}" />

      <div class="row" style="margin-top:16px;">
        <button class="btn btn-primary" id="btnNuStart">Nu starten</button>
        <button class="btn btn-primary" id="btnNuEind">Nu afronden</button>
        <button class="btn btn-green" id="btnSave">Opslaan op regel</button>
      </div>
      <div class="msg" id="tijdenMsg"></div>
    </div>
  `;

  const nowTime = () => new Date().toTimeString().slice(0, 5);
  const nowDate = () => new Date().toISOString().slice(0, 10);

  document.getElementById('btnBack').addEventListener('click', () => navigate('dialyse'));

  document.getElementById('btnNuStart').addEventListener('click', () => {
    document.getElementById('dStartDatum').value = nowDate();
    document.getElementById('dStartTijd').value = nowTime();
  });

  document.getElementById('btnNuEind').addEventListener('click', () => {
    document.getElementById('dEindDatum').value = nowDate();
    document.getElementById('dEindTijd').value = nowTime();
  });

  document.getElementById('btnSave').addEventListener('click', () => {
    const patch = {
      startDatum: document.getElementById('dStartDatum').value,
      startTijd: document.getElementById('dStartTijd').value,
      eindDatum: document.getElementById('dEindDatum').value,
      eindTijd: document.getElementById('dEindTijd').value
    };
    updateActive(patch);
    document.getElementById('tijdenMsg').textContent = 'Tijden opgeslagen in de actieve dialyseregel.';
  });
}
