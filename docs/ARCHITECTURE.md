# Sändeman Core Architecture

> Status: the full architecture below is a design proposal. Only the [local pilot CLI](PILOT.md#kör-den-lokala-rapporten) is implemented: manual input, evidence grouping and a next-step report. It does not ingest sources or perform historical replay.

## Purpose

Sändeman is evolving from a prompt-driven research framework into a temporal venture-intelligence system.

The existing research policy remains valid:

`Research Scope → Core Scan → Filter → Deep Dive → Evaluation → Opportunity Log → Weekly Radar`

The new Core Engine sits underneath that workflow and converts fragmented source material into persistent, comparable and falsifiable signals.

## Core principle

Sändeman should not reason directly from a pile of URLs.

The canonical machine pipeline is:

```text
SOURCE REGISTRY
      ↓
INGESTION
      ↓
RAW DOCUMENT
      ↓
NORMALIZATION
      ↓
DEDUPLICATION + PROVENANCE
      ↓
OBSERVATION
      ↓
EVENT EXTRACTION
      ↓
ENTITY RESOLUTION
      ↓
TEMPORAL STORE
      ↓
SIGNAL CLUSTERING
      ↓
SIGNAL ENGINE
      ↓
EVIDENCE / CLAIM GRAPH
      ↓
CORE SCAN
      ↓
DEEP DIVE
      ↓
HYPOTHESIS
      ↓
OPPORTUNITY
      ↓
TRACK / TEST / INVALIDATE
```

## Separation of concerns

### Deterministic code owns

- ingestion state
- source identity
- timestamps
- historical cutoffs
- deduplication
- provenance
- arithmetic/scoring
- threshold logic
- persistence
- reproducibility

### LLMs may assist with bounded tasks

- event extraction
- claim extraction
- classification
- entity-link fallback
- cluster description
- counter-evidence synthesis
- hypothesis synthesis

The LLM must not be the system of record.

## Sändeman Core vs research profiles

The Core Engine should be profile-agnostic.

Profiles may change:

- sectors
- geographies
- source weights
- signal weights
- escalation thresholds
- feasibility constraints
- output format

Potential profiles:

- Founder Opportunity
- VC Scout
- Corporate Strategy
- PE / Diligence

The first profile is Founder Opportunity, scoped to enterprise infrastructure and emerging B2B software ([D-008 and D-009](DECISIONS.md#d-008--v1-is-founder-opportunity-first)). Other profiles are out of scope for the pilot.

## Temporal architecture

Historical replay is a first-class requirement, not a later analytics feature.

For historical replay, `as_of` limits the evidence to versions demonstrably available by that date. A publication date alone is not sufficient: a page published in 2024 may have been edited in 2026. Preserve an immutable capture or verifiable archived version with its availability evidence. If that version cannot be established, exclude it from the historical evidence and report the coverage gap. Today’s capture of an old URL may be used for a current scan, not as proof of what the system could have seen then.

Required temporal fields should include at minimum:

- `published_at`
- `first_seen_at`
- `ingested_at`
- `valid_from` where applicable

Conceptual execution:

```bash
sandeman research --profile founder-opportunity --as-of 2024-03-01
```

## Evidence independence

Five URLs are not automatically five independent pieces of evidence.

Sändeman must track source ancestry and shared origins so that syndicated or derivative documents do not inflate convergence.

Example:

```text
Company filing
   ↓
Reuters
 ↙     ↘
Blog A  Newsletter B
   ↓
Reddit
```

This is primarily one evidence root unless separate observations independently corroborate the claim.

## Implementation priority

Do not start this implementation sequence before the [manual pilot](PILOT.md) identifies a real bottleneck. If it does, implement the smallest useful part first. This list describes the longer-term architecture, not the next sprint:

1. Source Registry
2. Canonical data models
3. Observation → Event pipeline
4. Provenance + deduplication
5. Entity resolution
6. Signal clustering
7. Internal signal vector
8. Historical replay
9. Benchmark/evaluation harness

The UI should expose the intelligence produced by the engine, not substitute for it.
