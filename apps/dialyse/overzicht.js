// apps/dialyse/overzicht.js
export function renderDialyseOverzicht(container, ctx) {
  const { getDialyse, navigate, deleteRegel } = ctx;
  const d = getDialyse();
  const actief = d.actief || {};
  const regels = Array.isArray(d.regels) ? d.regels : [];

  const formatRow = (r, isActive, idx) => {
    const namen = Array.isArray(r.verpleegkundigen) && r.verpleegkundigen.length
      ? r.verpleegkundigen.join(', ')
      : '—';
    const afspraak = r.afspraakDatum ? `${r.afspraakDatum} ${r.afspraakTijd || ''}` : '—';
    const start = r.startDatum ? `${r.startDatum} ${r.startTijd || ''}` : '—';
    const stop = r.stopDatum ? `${r.stopDatum} ${r.stopTijd || ''}` : '—';
    const ufAdv = r.ufAdvies != null ? `${Number(r.ufAdvies).toFixed(2)} L` : '—';
    const ingUf = r.ingesteldUf != null ? `${Number(r.ingesteldUf).toFixed(2)} L` : '—';
    const werkUf = r.werkelijkUf != null ? `${Number(r.werkelijkUf).toFixed(2)} L` : '—';
    const epoTxt = r.epoActief ? `Ja (${r.epoWaarde || '—'})` : 'Nee';
    const ijzerTxt = r.ijzerActief ? `Ja (${r.ijzerWaarde || '—'})` : 'Nee';
    const shuntTxt = r.shuntflowActief ? `Ja (${r.shuntflowResultaat || '—'})` : 'Nee';
    const bpHr = `${r.bpSys && r.bpDia ? `${r.bpSys}/${r.bpDia}` : '—'} / ${r.hartslag ? `${r.hartslag} bpm` : '—'}`;

    return `
      <tr>
        <td style="padding:10px; border-bottom:1px solid var(--border); white-space:nowrap;">${isActive ? '<strong>ACTIEF</strong>' : esc(r.id || '')}</td>
        <td style="padding:10px; border-bottom:1px solid var(--border); white-space:nowrap;">${esc(afspraak)}</td>
        <td style="padding:10px; border-bottom:1px solid var(--border); white-space:nowrap;">${esc(start)}</td>
        <td style="padding:10px; border-bottom:1px solid var(--border); white-space:nowrap;">${esc(stop)}</td>
        <td style="padding:10px; border-bottom:1px solid var(--border); white-space:nowrap;">${esc(r.droogGewicht ?? '109')} / ${esc(r.preGewicht ?? '—')} / ${esc(r.postGewicht ?? '—')}</td>
        <td style="padding:10px; border-bottom:1px solid var(--border); white-space:nowrap;">${esc(ufAdv)} / ${esc(ingUf)} / ${esc(werkUf)}</td>
        <td style="padding:10px; border-bottom:1px solid var(--border); white-space:nowrap;">EPO: ${esc(epoTxt)}<br>IJzer: ${esc(ijzerTxt)}<br>Shunt: ${esc(shuntTxt)}</td>
        <td style="padding:10px; border-bottom:1px solid var(--border); white-space:nowrap;">${esc(bpHr)}</td>
        <td style="padding:10px; border-bottom:1px solid var(--border);">${esc(namen)}</td>
        <td style="padding:10px; border-bottom:1px solid var(--border); min-width:200px;">${esc(r.verslag || r.verpleging || '')}</td>
        <td style="padding:10px; border-bottom:1px solid var(--border); white-space:nowrap;">
          ${isActive
            ? `<button class="btn btn-sm" data-goto="dialyse:tijden">Bewerken</button>`
            : `<button class="btn btn-red btn-sm" data-del="${idx}">✕</button>`}
        </td>
      </tr>
    `;
  };

  container.innerHTML = `
    <div class="back-bar">
      <div class="back-left">
        <button class="btn" id="btnBack">⬅ Dialyse</button>
        <h2 style="margin:0;">Dialyse Overzicht</h2>
      </div>
      <span style="color:var(--muted); font-size:0.85rem;">${regels.length} gearchiveerd</span>
    </div>

    <div class="card" style="overflow-x:auto;">
      <table style="width:100%; border-collapse:collapse; font-size:0.88rem;">
        <thead>
          <tr style="text-align:left; color:var(--muted);">
            <th style="padding:10px; border-bottom:1px solid var(--border);">Regel</th>
            <th style="padding:10px; border-bottom:1px solid var(--border);">Afspraak</th>
            <th style="padding:10px; border-bottom:1px solid var(--border);">Start</th>
            <th style="padding:10px; border-bottom:1px solid var(--border);">Stop</th>
            <th style="padding:10px; border-bottom:1px solid var(--border);">Dr/Pre/Post</th>
            <th style="padding:10px; border-bottom:1px solid var(--border);">UF Adv/Ing/Werk</th>
            <th style="padding:10px; border-bottom:1px solid var(--border);">Toediening / Shunt</th>
            <th style="padding:10px; border-bottom:1px solid var(--border);">BP / HR</th>
            <th style="padding:10px; border-bottom:1px solid var(--border);">Verpleging</th>
            <th style="padding:10px; border-bottom:1px solid var(--border);">Verslag</th>
            <th style="padding:10px; border-bottom:1px solid var(--border);">Actie</th>
          </tr>
        </thead>
        <tbody>
          ${formatRow(actief, true, -1)}
          ${regels.map((r, i) => formatRow(r, false, i)).join('')}
        </tbody>
      </table>
    </div>
  `;

  document.getElementById('btnBack').addEventListener('click', () => navigate('dialyse'));
  container.querySelector('[data-goto]')?.addEventListener('click', (e) => navigate(e.currentTarget.dataset.goto));
  container.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!confirm('Deze gearchiveerde dialyseregel verwijderen?')) return;
      deleteRegel(Number(btn.dataset.del));
      renderDialyseOverzicht(container, ctx);
    });
  });
}

function esc(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
