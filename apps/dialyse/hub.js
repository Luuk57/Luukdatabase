// apps/dialyse/hub.js
export function renderDialyseHub(container, openSubApp, state) {
  const d = state.dialyse || {};
  const lastWeight = d.gewicht?.laatste ?? '—';
  const lastTime = d.tijden?.samenvatting ?? 'Geen sessie';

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
        <div class="tile-sub">Laatste: ${lastWeight}</div>
      </div>
      <div class="tile" data-sub="toediening">
        <div class="tile-icon">🧪</div>
        <div class="tile-title">Toediening / Test</div>
        <div class="tile-sub">Logs &amp; checks</div>
      </div>
      <div class="tile" data-sub="verpleging">
        <div class="tile-icon">🩺</div>
        <div class="tile-title">Verpleging</div>
        <div class="tile-sub">BP, HR &amp; notities</div>
      </div>
    </div>
  `;

  container.querySelector('[data-nav="home"]')?.addEventListener('click', () => openSubApp('home'));
  container.querySelectorAll('[data-sub]').forEach((tile) => {
    tile.addEventListener('click', () => openSubApp(`dialyse:${tile.dataset.sub}`));
  });
}
