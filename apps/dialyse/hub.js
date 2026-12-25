// apps/dialyse/hub.js
export function renderDialyseHub(container, openSubApp, state) {
  const d = state.dialyse || {};
  const actief = d.actief || {};
  const regelsCount = Array.isArray(d.regels) ? d.regels.length : 0;
  const lastWeight = actief.preGewicht != null ? `${actief.preGewicht} kg` : '—';
  const lastTime = actief.startDatum ? `${actief.startDatum} ${actief.startTijd || ''}` : 'Geen sessie';

  container.innerHTML = `
    <div class="back-bar">
      <div class="back-left">
        <button class="btn" data-nav="home">⬅ Terug</button>
        <h2 style="margin:0;">Dialyse</h2>
      </div>
    </div>
    <div class="grid">
      <div class="tile" data-sub="tijden">
        <div class="tile-icon">⏱️</div>
        <div class="tile-title">Tijden</div>
        <div class="tile-sub">${lastTime}</div>
      </div>
      <div class="tile" data-sub="gewicht">
        <div class="tile-icon">⚖️</div>
        <div class="tile-title">Gewicht</div>
        <div class="tile-sub">Pre: ${lastWeight}</div>
      </div>
      <div class="tile" data-sub="toediening">
        <div class="tile-icon">🧪</div>
        <div class="tile-title">Toediening / Test</div>
        <div class="tile-sub">EPO, IJzer &amp; Shunt</div>
      </div>
      <div class="tile" data-sub="verpleging">
        <div class="tile-icon">🩺</div>
        <div class="tile-title">Verpleging</div>
        <div class="tile-sub">Namen &amp; verslag</div>
      </div>
      <div class="tile" data-sub="overzicht">
        <div class="tile-icon">📋</div>
        <div class="tile-title">Overzicht</div>
        <div class="tile-sub">${regelsCount} regels</div>
      </div>
    </div>
  `;

  container.querySelector('[data-nav="home"]')?.addEventListener('click', () => openSubApp('home'));
  container.querySelectorAll('[data-sub]').forEach((tile) => {
    tile.addEventListener('click', () => openSubApp(`dialyse:${tile.dataset.sub}`));
  });
}
