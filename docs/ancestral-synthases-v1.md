# Ancestral cannabinoid synthases — evidence exhibit v1

## Placement and scope

The existing [population simulator](../app/evolution/) illustrates synthetic inheritance, drift and selection. It does not model real cannabinoid synthases or recover ancient genomes. The new [evidence exhibit](../app/evolution/synthases.html) is its companion: a browseable, cited account of molecular-level evolutionary research, not a predictive simulator.

The evidence feed lives at [data/evolution/synthase-evidence-v1.json](../data/evolution/synthase-evidence-v1.json). The unchanged v2 Research Bridge transport indexes it as a separate domain (content release 6.0.0); existing canonical records are untouched. The bridge's molecule links identify mentions, not changes to identity, occurrence, biosynthesis or clinical efficacy.

## Primary source

Villard C, Baser I, van de Peppel AC, Cankar K, Schranz ME, van Velzen R. *Resurrected Ancestral Cannabis Enzymes Unveil the Origin and Functional Evolution of Cannabinoid Synthases*. Plant Biotechnology Journal 24(4), 2685–2697 (April 2026). Published online December 26, 2025. [DOI: 10.1111/pbi.70475](https://doi.org/10.1111/pbi.70475) · [PubMed](https://pubmed.ncbi.nlm.nih.gov/41454532/).

The exhibit paraphrases selected results and discussion boundaries and provides section locators. It does not reproduce figures, sequences or experimental protocols. Ancestral sequence reconstruction statistically estimates earlier proteins from living relatives; activity measured on such a reconstruction is distinct from the inferred historical activity of an actual extinct organism.

## Evidence firewall

- **Reconstructed protein ≠ recovered ancient DNA.**
- **Observed activity ≠ historical date or composition.** The divergence estimate is not an origin date for cannabinoid chemistry.
- **CBCA-first ≠ established ancestral product.** The paper proposes it; the historical order remains uncertain.
- **Acid products ≠ neutral cannabinoids ≠ clinical effects.**
- **Comparative expression ≠ demonstrated industrial economics.**
- No production guidance, yield estimates, optimization, or therapeutic advice is provided.

Each claim carries a stable ID, evidence lane and strength, study/model, explicit limitation, primary-source ID and locator. Existing chemical IDs are contextual mentions only. No canonical chemistry records, graph edges, claims, simulation parameters or evidence priorities are changed. This is a selective single-paper curation, not independent replication or a systematic review.

## Verification and future curation

Run `npm run validate:synthase-evolution` and `npm run validate:bridge`. The module validator checks schema, allowed classes, links, source and stage resolution, the hypothesized/experimental split, and Bridge registration. New claims should append source receipts; any corrections must preserve prior versions and explicitly distinguish historical inference from laboratory observation. A passing validator confirms data contracts, not the truth of an evolutionary theory.
