// apps/dialyse/tijden.js
export function renderTijden(container, ctx) {
  const { getActive, updateActive, navigate } = ctx;
  const s = getActive();
  const today = new Date().toISOString().slice(0, 10);

  container.innerHTML = `
    <div class="back-bar">
      <div class="back-left">
        <button class="btn" id="btnBack">⬅ Dialyse</button>
        <h2 style="margin:0;">1. Tijden</h2>
      </div>
      <span style="color:var(--muted); font-size:0.85rem;">Sessie: ${s.id}</span>
    </div>

    <div class="card">
      <h3 style="margin-top:0;">Afspraak</h3>
      <div class="row">
        <div style="flex:1; min-width:160px;">
          <label>Afspraak datum</label>
          <input id="tAfspraakDatum" type="date" value="${s.afspraakDatum || today}" />
        </div>
        <div style="flex:1; min-width:140px;">
          <label>Afspraak tijd</label>
          <input id="tAfspraakTijd" type="time" value="${s.afspraakTijd || ''}" />
        </div>
      </div>

      <h3 style="margin-top:18px;">Start</h3>
      <div class="row">
        <div style="flex:1; min-width:160px;">
          <label>Start datum</label>
          <input id="tStartDatum" type="date" value="${s.startDatum || today}" />
        </div>
        <div style="flex:1; min-width:140px;">
          <label>Start tijd</label>
          <input id="tStartTijd" type="time" value="${s.startTijd || ''}" />
        </div>
      </div>

      <h3 style="margin-top:18px;">Stop</h3>
      <div class="row">
        <div style="flex:1; min-width:160px;">
          <label>Stop datum</label>
          <input id="tStopDatum" type="date" value="${s.stopDatum || s.eindDatum || today}" />
        </div>
        <div style="flex:1; min-width:140px;">
          <label>Stop tijd</label>
          <input id="tStopTijd" type="time" value="${s.stopTijd || s.eindTijd || ''}" />
        </div>
      </div>

      <div class="row" style="margin-top:18px;">
        <button class="btn btn-primary" id="btnNuStart">Nu starten</button>
        <button class="btn btn-primary" id="btnNuStop">Nu stoppen</button>
        <button class="btn btn-green" id="btnSave">Opslaan op regel</button>
      </div>
      <div class="msg" id="tijdenMsg"></div>
    </div>
  `;

  const nowDate = () => new Date().toISOString().slice(0, 10);
  const nowTime = () => new Date().toTimeString().slice(0, 5);

  document.getElementById('btnBack').addEventListener('click', () => navigate('dialyse'));

  document.getElementById('btnNuStart').addEventListener('click', () => {
    document.getElementById('tStartDatum').value = nowDate();
    document.getElementById('tStartTijd').value = nowTime();
  });

  document.getElementById('btnNuStop').addEventListener('click', () => {
    document.getElementById('tStopDatum').value = nowDate();
    document.getElementById('tStopTijd').value = nowTime();
  });

  document.getElementById('btnSave').addEventListener('click', () => {
    updateActive({
      afspraakDatum: document.getElementById('tAfspraakDatum').value,
      afspraakTijd: document.getElementById('tAfspraakTijd').value,
      startDatum: document.getElementById('tStartDatum').value,
      startTijd: document.getElementById('tStartTijd').value,
      stopDatum: document.getElementById('tStopDatum').value,
      stopTijd: document.getElementById('tStopTijd').value,
      eindDatum: document.getElementById('tStopDatum').value,
      eindTijd: document.getElementById('tStopTijd').value
    });
    document.getElementById('tijdenMsg').textContent = 'Afspraak-, start- en stoptijden opgeslagen op de actieve regel.';
  });
}
