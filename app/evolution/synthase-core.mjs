export const DATASET_ID = 'cannabiverse-synthase-evolution-evidence';
export const CONTRACT_VERSION = '1.0.0';

export const LANES = Object.freeze({
  experimental_enzyme_activity: 'Experimental activity',
  experimental_observation: 'Experimental observation',
  historical_inference: 'Historical inference',
  evolutionary_interpretation: 'Evolutionary interpretation',
  hypothesis: 'Hypothesis',
  interpretive_boundary: 'Evidence boundary'
});
const STRENGTHS = {
  experimental_enzyme_activity: ['reported_primary_experiment'],
  experimental_observation: ['reported_primary_experiment'],
  historical_inference: ['unresolved'],
  evolutionary_interpretation: ['source_supported_inference'],
  hypothesis: ['not_established'],
  interpretive_boundary: ['not_established']
};
export const STRENGTH_LABELS = Object.freeze({
  reported_primary_experiment: 'Reported in primary study',
  unresolved: 'Unresolved',
  source_supported_inference: 'Source-supported inference',
  not_established: 'Not established'
});
const text = v => typeof v === 'string' && v.trim().length > 0;
const require = (ok, message) => { if (!ok) throw new Error(message); };
function ids(items, label) {
  require(Array.isArray(items) && items.length, 'Missing ' + label);
  const set = new Set();
  for (const item of items) {
    require(item && text(item.id) && !set.has(item.id), 'Missing/duplicate ' + label + ' ID');
    set.add(item.id);
  }
  return set;
}
function doiUrl(source) {
  return /^10\.\d{4,9}\/[A-Za-z0-9._;()/:-]+$/.test(source.doi) &&
    source.url === 'https://doi.org/' + source.doi;
}
export function validateFeed(feed, canonIds = null) {
  require(feed && feed.dataset_id === DATASET_ID && feed.contract_version === CONTRACT_VERSION, 'Incompatible evidence feed');
  require(/^\d{4}-\d{2}-\d{2}$/.test(feed.release_date) && text(feed.editorial_notice) && text(feed.medical_boundary), 'Missing release and boundaries');
  const stages = ids(feed.stages, 'stage'), sources = ids(feed.sources, 'source');
  ids(feed.claims, 'claim');
  for (const stage of feed.stages) require(text(stage.title) && text(stage.description), 'Missing stage description');
  for (const source of feed.sources) require(text(source.title) && text(source.authors) && Number.isInteger(source.year) && source.kind === 'peer_reviewed_primary_study' && doiUrl(source), 'Invalid primary source');
  for (const c of feed.claims) {
    require(stages.has(c.stage_id), 'Unresolved stage: ' + c.id);
    require(Object.hasOwn(STRENGTHS, c.lane) && STRENGTHS[c.lane].includes(c.evidence_strength), 'Ungoverned evidence class: ' + c.id);
    for (const k of ['title','summary','method','model','boundary','source_locator']) require(text(c[k]), 'Missing ' + k + ': ' + c.id);
    require(Array.isArray(c.source_ids) && c.source_ids.length && new Set(c.source_ids).size === c.source_ids.length && c.source_ids.every(s => sources.has(s)), 'Unresolved source: ' + c.id);
    require(Array.isArray(c.mechanism_steps) && c.mechanism_steps.length === 0, 'Protocols not supported');
    require(Array.isArray(c.related_compounds), 'Missing contextual references');
    require(c.link_scope === (c.related_compounds.length ? 'mentioned_in_cited_claim_only' : 'literature_context_only'), 'Noncontextual chemical link');
    const refs = new Set();
    for (const ref of c.related_compounds) {
      require(ref && /^CPA-CAN-\d{4}$/.test(ref.atlas_id) && text(ref.name) && !refs.has(ref.atlas_id) && (!canonIds || canonIds.has(ref.atlas_id)), 'Invalid contextual molecule: ' + c.id);
      refs.add(ref.atlas_id);
    }
  }
  return feed;
}
export function filterClaims(feed, {stage = 'all', lane = 'all'} = {}) {
  return feed.claims.filter(c => (stage === 'all' || c.stage_id === stage) && (lane === 'all' || c.lane === lane));
}
