// apps/dialyse/overzicht.js
export function renderDialyseOverzicht(container, ctx) {
  const { getDialyse, navigate, deleteRegel } = ctx;
  const d = getDialyse() || {};
  const actief = d.actief || null;
  const regels = Array.isArray(d.regels) ? d.regels : [];

  const renderCard = (r, isActive, idx) => {
    if (!r || typeof r !== 'object') return '';

    const namen = Array.isArray(r.verpleegkundigen) && r.verpleegkundigen.length
      ? r.verpleegkundigen.join(', ')
      : '—';
    const afspraak = r.afspraakDatum ? `${r.afspraakDatum} ${r.afspraakTijd || ''}` : '—';
    const start = r.startDatum ? `${r.startDatum} ${r.startTijd || ''}` : '—';
    const stop = (r.stopDatum || r.eindDatum) ? `${r.stopDatum || r.eindDatum} ${r.stopTijd || r.eindTijd || ''}` : '—';
    const ufAdv = r.ufAdvies != null ? `${Number(r.ufAdvies).toFixed(2)} L` : '—';
    const ingUf = r.ingesteldUf != null ? `${Number(r.ingesteldUf).toFixed(2)} L` : '—';
    const werkUf = r.werkelijkUf != null ? `${Number(r.werkelijkUf).toFixed(2)} L` : '—';
    const epoTxt = r.epoActief ? `Ja (${r.epoWaarde || '—'})` : 'Nee';
    const ijzerTxt = r.ijzerActief ? `Ja (${r.ijzerWaarde || '—'})` : 'Nee';
    const shuntTxt = r.shuntflowActief ? `Ja (${r.shuntflowResultaat || '—'})` : 'Nee';
    const bpHr = `${r.bpSys && r.bpDia ? `${r.bpSys}/${r.bpDia}` : '—'} | ${r.hartslag ? `${r.hartslag} bpm` : '—'}`;
    const verslag = r.verslag || r.verpleging || '';

    return `
      <div class="card" style="border-left: 4px solid ${isActive ? 'var(--accent)' : 'var(--green)'};">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px;">
          <strong style="font-size:1.05rem;">
            ${isActive ? 'ACTIEVE REGEL' : `Regel ${idx + 1} (${esc(r.id || '')})`}
          </strong>
          <div>
            ${isActive
              ? `<button class="btn btn-sm btn-primary" data-goto="dialyse:tijden">Bewerken</button>`
              : `<button class="btn btn-sm btn-red" data-del="${idx}">Verwijderen</button>`}
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:8px; font-size:0.92rem;">
          <div><span style="color:var(--muted);">Afspraak:</span> ${esc(afspraak)}</div>
          <div><span style="color:var(--muted);">Start:</span> ${esc(start)}</div>
          <div><span style="color:var(--muted);">Stop:</span> ${esc(stop)}</div>
          <div><span style="color:var(--muted);">Droog / Pre / Post:</span> ${esc(r.droogGewicht ?? '109')} / ${esc(r.preGewicht ?? '—')} / ${esc(r.postGewicht ?? '—')} kg</div>
          <div><span style="color:var(--muted);">UF Adv / Ing / Werk:</span> ${esc(ufAdv)} / ${esc(ingUf)} / ${esc(werkUf)}</div>
          <div><span style="color:var(--muted);">BP / HR:</span> ${esc(bpHr)}</div>
          <div><span style="color:var(--muted);">EPO:</span> ${esc(epoTxt)}</div>
          <div><span style="color:var(--muted);">IJzer:</span> ${esc(ijzerTxt)}</div>
          <div><span style="color:var(--muted);">Shuntflow:</span> ${esc(shuntTxt)}</div>
          <div><span style="color:var(--muted);">Verpleging:</span> ${esc(namen)}</div>
        </div>

        ${verslag ? `
          <div style="margin-top:10px; padding-top:10px; border-top:1px solid var(--border); font-size:0.92rem;">
            <span style="color:var(--muted);">Verslag:</span><br />
            ${esc(verslag).replace(/\n/g, '<br>')}
          </div>
        ` : ''}
      </div>
    `;
  };

  container.innerHTML = `
    <div class="back-bar">
      <div class="back-left">
        <button class="btn" id="btnBack">⬅ Dialyse</button>
        <h2 style="margin:0;">Dialyse Overzicht</h2>
      </div>
      <span style="color:var(--muted); font-size:0.9rem;">${regels.length} gearchiveerd</span>
    </div>

    ${actief ? renderCard(actief, true, -1) : ''}

    ${regels.length
      ? regels.map((r, i) => renderCard(r, false, i)).join('')
      : `<div class="card" style="color:var(--muted);">Nog geen gearchiveerde dialyseregels gevonden.</div>`
    }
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
