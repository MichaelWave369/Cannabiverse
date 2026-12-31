import { validateFeed, filterClaims, LANES, STRENGTH_LABELS } from './synthase-core.mjs';
const $ = id => document.getElementById(id);
const exhibit = $('exhibit'), stages = $('stages'), lane = $('lane'), reset = $('reset'),
  claims = $('claims'), sources = $('sources'), status = $('status');
let data, stage = 'all';
function el(tag, value, cls) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (cls) node.className = cls;
  return node;
}
function link(label, href, external = false) {
  const a = el('a', label);
  a.href = href;
  if (external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
  return a;
}
function render() {
  const visible = filterClaims(data, {stage, lane: lane.value});
  for (const btn of stages.querySelectorAll('button')) btn.setAttribute('aria-pressed', String(btn.dataset.stage === stage));
  claims.replaceChildren();
  for (const c of visible) {
    const uncertain = c.evidence_strength !== 'reported_primary_experiment';
    const card = el('article', undefined, 'card');
    card.append(
      el('p', LANES[c.lane] + ' · ' + STRENGTH_LABELS[c.evidence_strength], uncertain ? 'tag uncertain' : 'tag'),
      el('h3', c.title), el('p', c.summary),
      el('p', 'Model: ' + c.model + ' · Method: ' + c.method, 'muted'),
      el('p', 'Limit: ' + c.boundary, 'boundary')
    );
    if (c.related_compounds.length) {
      card.append(el('p', 'Contextual citations to canonical molecules (not evidence promotion)', 'muted'));
      const refs = el('div', undefined, 'refs');
      for (const ref of c.related_compounds) refs.append(link(ref.name, '../bridge/?id=' + encodeURIComponent(ref.atlas_id)));
      card.append(refs);
    }
    const receipt = el('p', undefined, 'muted');
    for (const sid of c.source_ids) {
      const source = data.sources.find(s => s.id === sid);
      receipt.append(link('Primary paper · ' + c.source_locator, source.url, true));
    }
    receipt.append(document.createTextNode(' · ' + c.id));
    card.append(receipt); claims.append(card);
  }
  if (!visible.length) claims.append(el('p', 'No claims match these filters. Choose another research area or show all claims.'));
  status.textContent = visible.length + ' of ' + data.claims.length + ' claims · ' + data.sources.length + ' primary study · curated ' + data.release_date;
}
async function init() {
  try {
    const response = await fetch('../../data/evolution/synthase-evidence-v1.json', {cache:'no-cache'});
    if (!response.ok) throw new Error('Evidence unavailable');
    data = validateFeed(await response.json());
    for (const item of data.stages) {
      const btn = el('button', undefined, 'stage');
      btn.type = 'button'; btn.dataset.stage = item.id;
      btn.append(el('strong', item.title), el('span', item.description));
      btn.addEventListener('click', () => { stage = item.id; render(); });
      stages.append(btn);
    }
    for (const key of [...new Set(data.claims.map(c => c.lane))]) {
      const option = el('option', LANES[key]); option.value = key; lane.append(option);
    }
    lane.addEventListener('change', render);
    reset.addEventListener('click', () => { stage = 'all'; lane.value = 'all'; render(); });
    for (const source of data.sources) {
      const panel = el('article', undefined, 'panel');
      panel.append(el('h2', 'Primary publication'), el('h3', source.title), el('p', source.authors, 'muted'),
        el('p', source.journal + ' · ' + source.year + ' · ' + source.volume + '(' + source.issue + '): ' + source.pages),
        link('Read original publication · DOI ' + source.doi, source.url, true), el('p', data.editorial_notice, 'muted'));
      sources.append(panel);
    }
    exhibit.hidden = false; render();
  } catch {
    exhibit.hidden = true; claims.replaceChildren(); sources.replaceChildren();
    status.textContent = 'Evidence unavailable or incompatible. No unverified claims are displayed.';
  }
}
init();
