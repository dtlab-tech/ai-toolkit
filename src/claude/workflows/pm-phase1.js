export const meta = {
  controlPlaneVersion: 1,
  name: 'pm-phase1',
  description: 'Deterministic documentation workflow; returns Gate 1 evidence.',
  phases: [{ title: 'Discovery' }, { title: 'Requirements' }, { title: 'Tech-Spec' }, { title: 'Validation' }],
}

const c = control
const { featurePath, featureDir, prefix } = c.feature(args[0])
const force = args.includes('--force')
const SPLIT_CHECK_EXIT_CODES = new Set([0, 1])
// BR-04 / D-04: every failure path yields unavailable with a reason, never passed.
function unavailableCheck(reason) {
  return {
    status: 'unavailable',
    counts: null,
    thresholds: null,
    over: [],
    unavailable: [{ count: 'check-size', reason }],
    proposal: null,
  }
}
// Returns the parsed check-size JSON, or an unavailable result. Never throws.
function parseSplitCheck(result) {
  if (result === null || typeof result !== 'object') return unavailableCheck('check-size did not return a result')
  if (!SPLIT_CHECK_EXIT_CODES.has(result.exitCode)) return unavailableCheck(`check-size did not run (exit ${result.exitCode})`)
  if (typeof result.stdout !== 'string') return unavailableCheck('check-size produced no output')
  let parsed
  try {
    parsed = JSON.parse(result.stdout)
  } catch (err) {
    return unavailableCheck('check-size output is not JSON')
  }
  if (parsed === null || typeof parsed !== 'object' || typeof parsed.status !== 'string') return unavailableCheck('check-size output has no string status')
  return parsed
}
return c.run(meta.name, featureDir, prefix, async () => {
  const file = suffix => `${featureDir}/${prefix}-${suffix}.md`
  const fresh = (output, inputs = [featurePath]) => c.exists(output) && c.read(output).trim().length > 0 && inputs.every(input => c.exists(input) && c.mtime(output) >= c.mtime(input))
  // A long single-turn response (a feature complex enough to need many Use
  // Cases/sections) can exceed the model's configured output-token ceiling
  // mid-reply — confirmed against a real run where the CLI reported a clean
  // exit (exitCode 0, is_error false, stop_reason "end_turn") with nothing in
  // the response envelope signaling that anything was cut off. Only the
  // document's own expected structure can catch this. Both Requirements (9
  // top-level sections) and Tech-Spec (12) have a fixed, numbered skeleton
  // (see their own agent definitions' "Output Structure"), so a missing
  // "## N. " heading is a reliable, deterministic sign of truncation.
  // Checked both right after generation (fail fast with an attributable
  // error, not a silently-accepted half-document) and as part of the
  // freshness test (so a previously truncated file left on disk from an
  // earlier failed run is never mistaken for "fresh enough" on a later resume).
  const missingSections = (content, count) => Array.from({ length: count }, (_, i) => i + 1).filter(n => !new RegExp(`^## ${n}\\.\\s`, 'm').test(content))
  const assertCompleteSections = (label, content, count) => {
    const missing = missingSections(content, count)
    if (missing.length) throw new Error(`${label} output is incomplete: missing section(s) ${missing.join(', ')} of ${count} — likely truncated mid-generation (a model output-length ceiling was probably exceeded)`)
  }
  const reqId = 'gaia.agent.planner.requirements'
  const reqUcId = 'gaia.agent.planner.requirements-use-case'
  const specId = 'gaia.agent.planner.tech-spec'
  const specComponentId = 'gaia.agent.planner.tech-spec-component'
  const valId = 'gaia.agent.planner.validate-feature-docs'
  const output = (suffix, inputs = [featurePath]) => ({ path: file(suffix), inputs })
  // FTR-029/UC-04: bounded immediate retry, fixed constants (not externally configurable) for the
  // per-UC and per-component generation loops' own fail-fast validity check.
  const USE_CASE_RETRY_ATTEMPTS = 2
  const COMPONENT_RETRY_ATTEMPTS = 2
  const SKELETON_RETRY_ATTEMPTS = 2

  // A skeleton worker occasionally answers with a question or an apology instead of the document
  // ("I have not generated the skeleton yet ... I'm asking here"). The skeleton was written
  // straight onto req/index.md or spec/index.md and only checked afterwards, so one such reply
  // destroyed the good document that was there (FTR-034, revision cycle 2). The reply is now
  // checked for every numbered section BEFORE the target file is touched; on a bad reply the
  // worker is asked once more, and if that fails too the run stops with the existing file intact.
  async function writeSkeleton(label, workerId, basePrompt, sectionCount, outPath, transform) {
    let raw
    for (let attempt = 1; attempt <= SKELETON_RETRY_ATTEMPTS; attempt++) {
      const prompt = attempt === 1 ? basePrompt : basePrompt +
        '\n\nYour previous reply was not the document. This is a non-interactive run: nobody can answer a question. ' +
        'Reply with ONLY the complete document, every numbered section included, and with no preamble. Where feature.md ' +
        'leaves a point undecided, record it inside the document as an open question instead of asking.'
      raw = await c.worker(workerId, prompt, attempt === 1 ? undefined : { label: `${label}:skeleton:retry:${attempt}` })
      if (missingSections(raw, sectionCount).length === 0) {
        c.writeOutput(outPath, transform ? transform(raw) : raw)
        return
      }
    }
    // same message the post-write completeness check has always produced (truncation guard)
    try { assertCompleteSections(label, raw, sectionCount) } catch (e) {
      throw new Error(`${e.message}; after ${SKELETON_RETRY_ATTEMPTS} attempts the existing file was left untouched`)
    }
  }

  // Templates live under the toolkit's own installed scripts/templates/ — outside this project
  // for a globally-installed toolkit, which a non-interactive `--print` worker invocation has no
  // way to get permission for (no TTY to answer a prompt; confirmed by a real run failing with
  // "Worker permission denied: ...; tools: Read" against exactly this kind of path). The host
  // reads the template itself (a plain Node process, never subject to the Claude Code
  // tool-permission system) via the dedicated print-asset CLI command, and inlines its text
  // directly into the prompt — the agent is never asked to Read it. Same pattern FTR-025 already
  // established for inlining Requirements/Tech-Spec text into gaia-validate-feature-docs' prompt.
  function readTemplate(templateFile) {
    return c.command(['print-asset', `scripts/templates/${templateFile}`, '--project', c.root]).stdout
  }
  function withTemplate(prompt, label, templateFile) {
    return `${prompt}\n\nTemplate (${label}):\n${readTemplate(templateFile)}`
  }

  // Gaps the validator reported on the previous cycle, set only by the revision branch below
  // before it regenerates. Without this a "revision" was a blind full regeneration from
  // feature.md alone: the generators never saw what was wrong, so three cycles were three
  // independent attempts at the same input and convergence depended on luck.
  let revisionFindings = []
  function revisionSection(findings) {
    if (!findings.length) return ''
    return '\n\nThe previous version of these documents was validated and these gaps were reported. ' +
      'Resolve every one that concerns the document you are generating, and do not raise a new open ' +
      'question for anything feature.md already decides:\n' + findings.map(f => `- ${f}`).join('\n')
  }

  // The use-case agent is told not to write the "Related Business Rules"/"Related Acceptance
  // Criteria" lines (the host computes them from req/index.md and appends them), but it
  // sometimes writes its own anyway — with guessed IDs and "—" for the ACs it cannot see. Appending
  // the host's block after it left two conflicting blocks in the file. Drop anything the model
  // wrote from its first such line onward, so exactly one host-computed block remains.
  function stripModelCrossReferences(detail) {
    const idx = detail.search(/^\*\*Related (?:Business Rules|Acceptance Criteria):\*\*/m)
    return idx === -1 ? detail : detail.slice(0, idx)
  }

  // Deliberately NOT file('req') — same reasoning as FTR-020's wbsDir: this is a directory
  // nested inside the feature's own already-prefixed folder, so a second prefix would be
  // redundant.
  const reqDir = `${featureDir}/req`
  const reqIndexPath = `${reqDir}/index.md`
  const traceabilityPath = `${reqDir}/traceability.json`

  // Shared by every req/index.md table parser below — same section-finding/table-row algorithm
  // req-assembler.js's own findSectionRange/parseTableRows use, duplicated (not imported) since
  // pm-phase1.js's workflow-runner sandbox has no `require`.
  function findReqSection(lines, n) {
    let start = -1, end = lines.length
    for (let i = 0; i < lines.length; i++) {
      const m = lines[i].match(/^## (\d+)\.\s/)
      if (!m) continue
      const num = Number(m[1])
      if (num === n) start = i
      else if (start !== -1 && num > n) { end = i; break }
    }
    return { start, end }
  }
  function parseReqTableRows(lines, start, end) {
    // First table only: a second table in the same section (e.g. an AC mapping table) must not
    // be merged in — mirrors req-assembler.js's firstTableLines.
    const tableLines = []
    for (const l of lines.slice(start, end)) {
      if (l.trim().startsWith('|')) tableLines.push(l)
      else if (tableLines.length) break
    }
    if (tableLines.length < 2) return []
    return tableLines.slice(2).map(line =>
      line.split('|').map(c => c.trim()).filter((_, i, a) => i > 0 && i < a.length - 1))
  }

  function parseUseCaseIndexTable(indexContent) {
    const lines = indexContent.split('\n')
    const { start, end } = findReqSection(lines, 2)
    if (start === -1) throw new Error("req/index.md is missing section 2 (Use Cases)")
    return parseReqTableRows(lines, start, end).map(cells => {
      const [id, title, actor, priority, fileCol] = cells
      const fileMatch = fileCol && fileCol.match(/\(([^)]+)\)/)
      if (!fileMatch) throw new Error(`malformed File column for UC "${id}" in req/index.md`)
      return { id, title, actor, priority, file: fileMatch[1] }
    })
  }

  // FTR-027: resume-by-existence must not trust mere presence — a use-case file that exists but
  // is garbled/off-topic (e.g. echoes a different UC) should be regenerated, not skipped forever.
  // Only the ID fragment is checked, never the free-text title after the colon: the title is
  // prose the agent may legitimately phrase differently across a retry, and comparing it would
  // reject a valid regeneration for no real reason.
  function isValidUseCaseFile(content, ucId) {
    const escaped = ucId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(`^###\\s+${escaped}:\\s`).test(content.trimStart())
  }

  // A per-item generation agent occasionally prefixes its real deliverable with a short
  // conversational lead-in ("Now I'll generate the complete use case details for...") before the
  // heading it was explicitly instructed to start with — a real, recurring model habit confirmed
  // across multiple production runs and multiple agents (gaia-generate-requirements-use-case,
  // gaia-generate-tech-spec-component), not prevented by the agents' own existing "no preamble"
  // instruction alone. Tolerated here, bounded and conservative: only lines STRICTLY BEFORE the
  // first line satisfying headingTest, and only within the first few lines, are ever dropped —
  // content whose heading never appears at all within that short window (genuinely wrong/missing,
  // not just narrated) is returned completely unchanged and still fails the caller's own validity
  // check exactly as before this fix.
  const MAX_PREAMBLE_LINES = 5
  function stripLeadingNarration(content, headingTest) {
    const lines = content.split('\n')
    for (let i = 1; i < Math.min(lines.length, MAX_PREAMBLE_LINES); i++) {
      if (headingTest(lines[i])) return lines.slice(i).join('\n')
    }
    return content
  }

  // Business Rules' "Applies to" / Acceptance Criteria's "Related UC" columns are the same
  // cross-cutting-reference shape: a comma-separated UC-ID list, or the literal "All UCs". Both
  // are 100% mechanically derivable from req/index.md's own tables — no LLM judgment needed,
  // which is exactly why the per-UC generation agent is never given this data at all (see
  // gaia-generate-requirements-use-case.md: it must not re-read req/index.md itself, to avoid
  // re-deciding which UCs exist). The host computes and appends these cross-reference lines
  // itself, after the agent's own response, mirroring how applyComponentSlugs/computeDependsOnPhases
  // post-process agent/skeleton output elsewhere in this lineage.
  function parseBusinessRulesTable(indexContent) {
    const lines = indexContent.split('\n')
    const { start, end } = findReqSection(lines, 3)
    if (start === -1) throw new Error('req/index.md is missing section 3 (Business Rules)')
    return parseReqTableRows(lines, start, end).map(([id, rule, appliesTo]) => ({ id, appliesTo }))
  }
  function parseAcTableRelatedUc(indexContent) {
    const lines = indexContent.split('\n')
    const { start, end } = findReqSection(lines, 7)
    if (start === -1) throw new Error('req/index.md is missing section 7 (Acceptance Criteria)')
    return parseReqTableRows(lines, start, end).map(([id, criterion, relatedUc]) => ({ id, relatedUc }))
  }
  function idsApplyingToUc(rows, ucId, column) {
    return rows.filter(r => {
      const val = (r[column] || '').trim()
      return val.toLowerCase() === 'all ucs' || val.split(',').map(s => s.trim()).includes(ucId)
    }).map(r => r.id)
  }
  function ucCrossReferences(indexContent, ucId) {
    let brRows = parseBusinessRulesTable(indexContent), acRows = parseAcTableRelatedUc(indexContent)
    if (c.exists(traceabilityPath)) { // the named JSON fields win over the Markdown tables
      const t = c.json(traceabilityPath)
      const refs = r => (r.allUcs ? 'All UCs' : r.appliesTo ? r.appliesTo.join(', ') : r.relatedUc.join(', '))
      brRows = t.businessRules.map(r => ({ id: r.id, appliesTo: refs(r) }))
      acRows = t.acceptanceCriteria.map(r => ({ id: r.id, relatedUc: refs(r) }))
    }
    const relatedBRs = idsApplyingToUc(brRows, ucId, 'appliesTo')
    const relatedACs = idsApplyingToUc(acRows, ucId, 'relatedUc')
    return '\n\n**Related Business Rules:** ' + (relatedBRs.length ? relatedBRs.join(', ') : '—') +
      ' (see [index.md](../index.md#3-business-rules))\n\n**Related Acceptance Criteria:** ' +
      (relatedACs.length ? relatedACs.join(', ') : '—') + ' (see [index.md](../index.md#7-acceptance-criteria))\n'
  }

  function buildUcPrompt(row, ucTable, featurePathArg, ucTemplate) {
    const compactIndex = ucTable.map(r => `${r.id}: ${r.title} (${r.actor})`).join('\n')
    const base = `${featurePathArg}\n\nGenerate the full detail for this use case:\n` +
      `UC ID: ${row.id}\nTitle: ${row.title}\nActor: ${row.actor}\nPriority: ${row.priority}\n\n` +
      `Full use-case index (for cross-UC awareness, do not restate):\n${compactIndex}`
    return `${base}\n\nTemplate (req/use-cases/{UC-ID}.md):\n${ucTemplate}${revisionSection(revisionFindings)}`
  }

  // forceAll: bypasses resume-by-existence entirely, re-dispatching the skeleton and every
  // use case unconditionally, overwriting whatever is already on disk. Two call sites, two
  // different needs: the initial-generation branch wants resume-by-existence (UC-04 — only
  // pick up where a crashed/interrupted run left off); the needsRequirementsFix branch
  // (validator found a gap) wants a full blind regeneration, exactly like the pre-FTR-021
  // single-call behavior — by the time a fix is requested, every use case file already
  // exists from the prior full run, so resume-by-existence alone would skip every one of
  // them and silently reproduce the same (flagged-as-incomplete) document.
  async function generateRequirements(forceAll) {
    // A req/index.md that exists but is older than feature.md is NOT a resumable partial
    // run — it was generated against a feature.md that has since changed, so resuming from
    // it would keep stale skeleton content (UC list, Business Rules, AC table) forever.
    // Only an index.md that is both present AND still fresh relative to feature.md is
    // evidence of a genuine mid-run crash (UC-04) rather than staleness.
    // Staleness is BOTH an mtime check and a structural-completeness check — the same
    // combination the outer gate below uses to decide whether to call this function at all. A
    // skeleton can be mtime-fresh (just written this run) yet truncated (a model output-length
    // ceiling cut it off mid-reply); without the missingSections half here too, the outer gate
    // would correctly decide "this needs regeneration" while this inner decision disagreed and
    // silently reused the truncated skeleton anyway — found exactly this way, via a resume test
    // that corrupts the skeleton (not an assembled file, which no longer exists to corrupt).
    const skeletonStale = c.exists(reqIndexPath) &&
      (!fresh(reqIndexPath) || missingSections(c.read(reqIndexPath), 9).length > 0)
    const regenSkeleton = forceAll || skeletonStale || !c.exists(reqIndexPath)

    // 1. Skeleton (no declared worker() output — host writes it itself, mirroring FTR-020's
    // skeleton step)
    if (regenSkeleton) {
      await writeSkeleton('Requirements', reqId,
        withTemplate(featurePath, 'req/index.md', 'gaia-requirements-index-template.md') + revisionSection(revisionFindings),
        9, reqIndexPath)
    }

    // 1b. Extract the traceability data (ACs, Business Rules, feature.md->Requirements AC mapping)
    // into req/traceability.json — the source of truth from here on; the index.md tables are only
    // a view regenerated from it at assembly. Written only when the skeleton was (re)generated or
    // the file is missing, so a hand-edited traceability.json survives a resume.
    if (regenSkeleton || !c.exists(traceabilityPath)) {
      const res = c.command(['run-asset', 'scripts/req-traceability.js', '--project', c.root,
        '--', reqIndexPath], [0, 2])
      if (res.exitCode !== 0) throw new Error('Requirements traceability extraction failed: ' + res.stderr)
      c.writeOutput(traceabilityPath, res.stdout)
    }

    // 2. Structural self-consistency pre-check (req-skeleton-check.js, same
    // req-graph-checks.js functions — run via subprocess since this runtime has no `require`)
    await c.activity('req-skeleton-check', async () => {
      const res = c.command(['run-asset', 'scripts/req-skeleton-check.js', '--project', c.root,
        '--', reqIndexPath], [0, 1])
      const parsed = JSON.parse(res.stdout)
      if (typeof parsed.valid !== 'boolean' || !Array.isArray(parsed.errors) ||
          (res.exitCode === 0) !== parsed.valid) throw new Error('Invalid skeleton-check result')
      if (!parsed.valid) throw new Error('Requirements skeleton failed structural checks: ' + res.stdout)
      return parsed
    })

    // 3. Per-use-case generation, resume-by-existence, sequential
    const ucTable = parseUseCaseIndexTable(c.read(reqIndexPath))
    // Read once, outside the loop — the template is identical for every use case in this run.
    const ucTemplate = ucTable.length ? readTemplate('gaia-use-case-template.md') : null
    for (const row of ucTable) {
      const ucPath = `${reqDir}/${row.file}`
      // If the skeleton itself was just (re)generated, every use case must regenerate too —
      // an existing use-case file would have been written against the OLD skeleton's row
      // (title/actor/priority may have changed) and cannot be trusted as-is.
      if (!regenSkeleton && c.exists(ucPath) && isValidUseCaseFile(c.read(ucPath), row.id)) continue // resume: skip, no dispatch
      // FTR-029/UC-04: validate immediately, before writing to disk and before moving to the next
      // use case — same reasoning as the per-component loop above.
      const ucEscaped = row.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      const ucHeadingRe = new RegExp(`^###\\s+${ucEscaped}:\\s`)
      let detail, valid = false
      for (let attempt = 1; attempt <= USE_CASE_RETRY_ATTEMPTS && !valid; attempt++) {
        const raw = await c.worker(reqUcId, buildUcPrompt(row, ucTable, featurePath, ucTemplate),
          { label: `requirements-use-case:${row.id}:${attempt}` })
        detail = stripLeadingNarration(raw, l => ucHeadingRe.test(l))
        valid = isValidUseCaseFile(detail, row.id)
      }
      if (!valid) throw new Error(`Requirements use case "${row.id}" failed structural validation after ${USE_CASE_RETRY_ATTEMPTS} attempts — missing the required "### ${row.id}: " heading`)
      c.writeOutput(ucPath, stripModelCrossReferences(detail).trimEnd() + ucCrossReferences(c.read(reqIndexPath), row.id))
    }
    // No assembly/write step here — generation only ever produces req/index.md + its per-UC
    // files. Assembly happens in-memory, on demand, at the top level below (never persisted by
    // this function); a user who wants a single combined file runs assemble-docs.js explicitly.
  }

  // Deliberately NOT file('spec') — same reasoning as reqDir/wbsDir: this directory is nested
  // inside the feature's own already-prefixed folder, so a second prefix would be redundant.
  const specDir = `${featureDir}/spec`
  const specIndexPath = `${specDir}/index.md`

  // The permanent identity registry for Tech-Spec components, replacing fileSlug's own
  // per-table-position disambiguation. A slug used to be disambiguated only against the OTHER
  // slugs present in the SAME skeleton table, so the very same source file could be `App.tsx.md`
  // in one generation and `shell-app-App.tsx.md` in the next purely because the component set
  // around it changed — which also meant FTR-030's regen row-diffing (keyed on that slug) missed
  // exactly when the table changed, i.e. precisely when it was supposed to help, regenerating
  // everything and stranding the old files as orphans. Two append-only, sticky tables instead:
  // `pathHashes` (a directory's own short hash, computed once and reused for every sibling file
  // from that directory that ever needs disambiguating) and `components` (a filePath's own
  // permanently-assigned slug plus bookkeeping). Neither table is ever rewritten once an entry
  // exists — see assignComponentSlug's own comment for why that matters.
  const manifestPath = `${specDir}/components.manifest.json`
  function loadManifest() {
    if (!c.exists(manifestPath)) return { pathHashes: {}, components: {} }
    const parsed = c.json(manifestPath)
    return { pathHashes: parsed.pathHashes || {}, components: parsed.components || {} }
  }
  function saveManifest(manifest) {
    c.writeOutput(manifestPath, JSON.stringify(manifest, null, 2))
  }

  // Assigns (or reuses) one component's permanent slug. Basename-first for human readability —
  // `App.tsx.md` reads far better than any path-derived name — falling back to a directory-level
  // hash prefix ONLY when the basename collides with another file's ALREADY-assigned slug. The
  // hash is computed from the component's own directory (not its full path), and cached in
  // `pathHashes` so every other file from that same directory that ever needs disambiguating gets
  // the SAME prefix — siblings become visually recognizable as a group (`a1b2c3d4-App.tsx.md`,
  // `a1b2c3d4-main.tsx.md`) instead of each getting an unrelated-looking hash.
  //
  // Both lookups are permanent: an already-assigned slug is returned as-is, never recomputed, so a
  // LATER file claiming the same basename can never force an EARLIER file to rename — the exact
  // instability the old per-table disambiguation had (see the comment on loadManifest's own
  // declaration above for the production consequence this caused). One real, accepted side
  // effect: if the file that originally won a clean basename is later removed from the Tech-Spec,
  // its slug is never freed — every sibling that collided with it keeps its hash prefix even
  // though the collision is now only historical.
  // Writes a provisional `{ slug }` entry immediately (not just returns it), so a second file with
  // the same basename processed later in this SAME pass correctly sees the first as already taken.
  function assignComponentSlug(manifest, filePath) {
    const existing = manifest.components[filePath]
    if (existing) return existing.slug
    const basename = filePath.split('/').pop()
    const cleanSlug = `${basename}.md`
    const taken = Object.entries(manifest.components).some(([p, e]) => p !== filePath && e.slug === cleanSlug)
    let slug
    if (!taken) {
      slug = cleanSlug
    } else {
      const dir = filePath.slice(0, filePath.length - basename.length - 1) || '.'
      let dirHash = manifest.pathHashes[dir]
      if (!dirHash) {
        dirHash = c.hash(dir).replace(/^sha256:/, '').slice(0, 8)
        manifest.pathHashes[dir] = dirHash
      }
      slug = `${dirHash}-${basename}.md`
    }
    manifest.components[filePath] = { slug }
    return slug
  }

  // Rewrites every row's Spec-link in a freshly-generated skeleton to the manifest-assigned slug
  // — never trusting whatever the agent's own response contains there (the component template's
  // own contract already calls that link "provisional, not final" for exactly this reason: a real
  // skeleton omitted the ".md" suffix entirely on 20 of ~61 rows). Host-computed from `filePath`
  // alone, so a malformed, missing-suffix, or merely different-looking slug in the agent's own
  // text is irrelevant — only well-formed `(components/...)` rows are found at all; an entirely
  // absent Spec link is left for parseComponentsTable's own existing "malformed Spec column" error
  // to catch later, unchanged.
  //
  // Operates per-LINE, not via a global string .replace() over the whole document — same real bug
  // this function's FTR-027 predecessor (disambiguateFileSlugs) was written to avoid: when two
  // rows share byte-identical original Spec text, a global .replace() always rewrites the FIRST
  // occurrence, never the specific row actually being processed.
  function applyComponentSlugs(skeletonText, manifest) {
    const lines = skeletonText.split('\n')
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      if (!line.trim().startsWith('|')) continue
      const cells = line.split('|').map(c => c.trim()).filter((_, idx, a) => idx > 0 && idx < a.length - 1)
      if (cells.length < 5) continue
      const filePath = cells[0]
      const m = cells[4] && cells[4].match(/\(components\/([^)]+)\)/)
      if (!m) continue // header/separator row, or a row with no Spec link at all yet
      const slug = assignComponentSlug(manifest, filePath)
      const escaped = m[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      lines[i] = lines[i].replace(new RegExp(`components/${escaped}`, 'g'), `components/${slug}`)
    }
    return lines.join('\n')
  }

  // Duplicated (not imported) from tech-spec-assembler.js's own export of the same name — this
  // runtime has no `require`, so getting this via another c.command round-trip would be
  // unnecessary overhead for a parse already needed in-process to drive the per-component loop.
  function parseComponentsTable(indexContent) {
    const lines = indexContent.split('\n')
    let start = -1, end = lines.length
    for (let i = 0; i < lines.length; i++) {
      const m = lines[i].match(/^## (\d+)\.\s/)
      if (!m) continue
      const n = Number(m[1])
      if (n === 9) start = i
      else if (start !== -1 && n > 9) { end = i; break }
    }
    if (start === -1) throw new Error('spec/index.md is missing section 9 (File Inventory)')
    const entries = []
    for (const [heading, changeType] of [['New files', 'New'], ['Modified files', 'Modified']]) {
      let subStart = -1
      for (let i = start; i < end; i++) {
        if (lines[i].trim() === `### ${heading}`) { subStart = i; break }
      }
      if (subStart === -1) continue
      let subEnd = end
      for (let i = subStart + 1; i < end; i++) {
        if (/^#{2,3}\s/.test(lines[i])) { subEnd = i; break }
      }
      const tableLines = lines.slice(subStart, subEnd).filter(l => l.trim().startsWith('|'))
      if (tableLines.length < 2) continue
      for (const line of tableLines.slice(2)) {
        const cells = line.split('|').map(c => c.trim()).filter((_, i, a) => i > 0 && i < a.length - 1)
        // Column order: Addresses MUST stay 3rd (index 2) — the exact position
        // tech-spec-graph-checks.js's unmodified, positional parser already reads from a
        // 3-column legacy table (FTR-023). Domain/Spec are new trailing columns.
        const [filePath, purposeOrChange, addresses, domain, specLink] = cells
        const m = specLink && specLink.match(/\(components\/([^)]+)\)/)
        if (!m) throw new Error(`malformed Spec column for "${filePath}" in spec/index.md`)
        entries.push({ filePath, purposeOrChange, changeType, domain, addresses, fileSlug: m[1] })
      }
    }
    return entries
  }

  // FTR-027: duplicates tech-spec-assembler.js's parseComponentDetail's own fence-aware
  // "## Change"/"## Tests" heading scan (see that file for the full "why length-aware, not a
  // boolean toggle" rationale) — returns a boolean instead of throwing/returning parsed sections,
  // since every call site here only needs the yes/no "is this a structurally valid component
  // file" signal, for resume-by-existence: a component file that exists but fails this check
  // (e.g. a whole-response fence wrap, a truncated reply) must be regenerated, not skipped
  // forever — found via a real incident where exactly this silently blocked every retry.
  function _nonFencedHeadingIndexesLocal(lines, predicate) {
    let fenceLen = 0
    const indexes = []
    for (let i = 0; i < lines.length; i++) {
      const m = lines[i].match(/^(`{3,})/)
      if (m) {
        const runLen = m[1].length
        if (fenceLen === 0) fenceLen = runLen
        else if (runLen >= fenceLen) fenceLen = 0
        continue
      }
      if (fenceLen !== 0) continue
      if (predicate(lines[i])) indexes.push(i)
    }
    return indexes
  }
  function isValidComponentDetail(content) {
    const lines = content.split('\n')
    const changeIdx = _nonFencedHeadingIndexesLocal(lines, l => l.trim() === '## Change')[0] ?? -1
    const testsIdx = _nonFencedHeadingIndexesLocal(lines, l => l.trim() === '## Tests')[0] ?? -1
    return changeIdx !== -1 && testsIdx !== -1
  }

  // FTR-028/UC-02: purely deterministic, zero-LLM-cost AC<->component traceability check. Reuses
  // the two table parsers already duplicated in this file — no new parsing contract invented.
  // Both directions produce a "Tech-Spec: " finding (always closed by a Tech-Spec revision —
  // either add missing coverage, or fix a bad AC-ID reference).
  function computeAcComponentTraceabilityGaps(reqIndexContent, specIndexContent) {
    const acIds = new Set(parseAcTableRelatedUc(reqIndexContent).map(r => r.id))
    const components = parseComponentsTable(specIndexContent)
    const addressedAcIds = new Set()
    const findings = []
    for (const comp of components) {
      const refs = (comp.addresses || '').split(',').map(s => s.trim()).filter(s => s && s !== '—')
      for (const ref of refs) {
        addressedAcIds.add(ref)
        if (!acIds.has(ref)) findings.push(`Tech-Spec: component ${comp.filePath} references nonexistent ${ref}`)
      }
    }
    // FTR-030: a File-Inventory "Addresses" column only fits a positive, per-file deliverable — an
    // AC describing a negative/process constraint (e.g. "no files under _old/ were modified",
    // verified via git diff, never a dedicated component) can never be addressed that way, and was
    // confirmed as a real, permanent false-positive orphan finding (no amount of regeneration could
    // ever resolve it, since no component SHOULD exist for it). Section 12 (Risks & Mitigations) is
    // the Tech-Spec's own existing, real place such constraints are already documented (confirmed
    // against a real Tech-Spec) — an AC-ID mentioned there by its literal ID counts as addressed.
    const specLines = specIndexContent.split('\n')
    const { start: risksStart, end: risksEnd } = findReqSection(specLines, 12)
    const risksText = risksStart === -1 ? '' : specLines.slice(risksStart, risksEnd).join('\n')
    for (const id of acIds) {
      const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      if (new RegExp(`\\b${escapedId}\\b`).test(risksText)) addressedAcIds.add(id)
    }
    for (const id of acIds) {
      if (!addressedAcIds.has(id)) findings.push(`Tech-Spec: ${id} is not addressed by any Tech-Spec component`)
    }
    return findings
  }

  // FTR-028/UC-03: validates each needsComponentDetail entry's fileSlug against the real
  // component table (a hallucinated/mistyped reference is dropped and reported, never
  // dispatched), deduplicates by fileSlug (two claims against the same file collapse into one
  // batch slot), and splits the remaining unique components into groups of at most
  // DRILL_DOWN_BATCH_SIZE — never one call per claim, never one call covering every flagged
  // component regardless of count.
  const DRILL_DOWN_BATCH_SIZE = 8 // fixed constant, not externally configurable
  function prepareDrillDownBatches(needsComponentDetail, specIndexContent) {
    const validSlugs = new Set(parseComponentsTable(specIndexContent).map(c => c.fileSlug))
    const extraFindings = []
    const claimsByFileSlug = new Map()
    for (const entry of needsComponentDetail || []) {
      if (!validSlugs.has(entry.fileSlug)) {
        extraFindings.push(`Tech-Spec: component-detail check referenced a non-existent file "${entry.fileSlug}" for claim "${entry.claim}"`)
        continue
      }
      if (!claimsByFileSlug.has(entry.fileSlug)) claimsByFileSlug.set(entry.fileSlug, [])
      claimsByFileSlug.get(entry.fileSlug).push(entry.claim)
    }
    const fileSlugs = [...claimsByFileSlug.keys()]
    const batches = []
    for (let i = 0; i < fileSlugs.length; i += DRILL_DOWN_BATCH_SIZE) {
      batches.push(fileSlugs.slice(i, i + DRILL_DOWN_BATCH_SIZE)
        .map(slug => ({ fileSlug: slug, claims: claimsByFileSlug.get(slug) })))
    }
    return { batches, extraFindings }
  }

  // specDir is already absolute (derived from c.feature()'s realpath-resolved featureDir), so
  // this needs no extra path.resolve — same reasoning that already lets featurePath be handed to
  // agents directly elsewhere in this file.
  function buildDrillDownPrompt(batch) {
    return batch.map(({ fileSlug, claims }) =>
      claims.map(claim => `Claim: ${claim}\nComponent file: ${specDir}/components/${fileSlug}`).join('\n\n')
    ).join('\n\n')
  }

  const drillDownId = 'gaia.agent.planner.validate-tech-spec-component-detail'

  function buildComponentPrompt(row, components, featurePathArg, componentTemplate) {
    const compactIndex = components.map(c => `${c.filePath} (${c.domain})`).join('\n')
    const base = `${featurePathArg}\n\nGenerate the full technical design for this component:\n` +
      `Path: ${row.filePath}\nChange: ${row.changeType}\nDomain: ${row.domain}\nAddresses: ${row.addresses}\n\n` +
      `Full component index (for cross-component awareness, do not restate):\n${compactIndex}`
    return `${base}\n\nTemplate (spec/components/{fileSlug}.md):\n${componentTemplate}${revisionSection(revisionFindings)}`
  }

  // A row's own content fingerprint — the same four fields FTR-030's row-diffing has always
  // compared (changeType/purposeOrChange/addresses/domain), hashed instead of held onto and
  // compared field-by-field. Stored in the manifest so the NEXT generation's diff needs nothing
  // but this one value, not a re-parsed copy of the previous skeleton.
  function computeRowHash(comp) {
    return c.hash(JSON.stringify({
      changeType: comp.changeType, purposeOrChange: comp.purposeOrChange,
      addresses: comp.addresses, domain: comp.domain,
    }))
  }

  // Refreshes every current row's manifest bookkeeping (slug already settled by
  // applyComponentSlugs; this fills in rowHash and lastSeenInSkeleton) and reports, per filePath,
  // whether its row is byte-for-byte unchanged from what the manifest held BEFORE this call — the
  // same "did this component's own row actually change" signal FTR-030 introduced, now backed by
  // the manifest instead of a second parse of the prior skeleton file.
  //
  // Called unconditionally on every generateTechSpec pass (not just when the skeleton itself was
  // regenerated), so `lastSeenInSkeleton` stays current even on a pure per-component resume pass —
  // a component absent from this call for one or more passes becomes identifiable as orphaned
  // (its entry's lastSeenInSkeleton stops advancing) without any extra bookkeeping of its own.
  function updateManifestBookkeeping(manifest, components, nowIso) {
    const rowUnchangedByPath = new Map()
    for (const comp of components) {
      const prior = manifest.components[comp.filePath]
      const rowHash = computeRowHash(comp)
      rowUnchangedByPath.set(comp.filePath, !!prior && prior.rowHash === rowHash)
      manifest.components[comp.filePath] = { slug: comp.fileSlug, rowHash, lastSeenInSkeleton: nowIso }
    }
    return rowUnchangedByPath
  }

  // forceAll: bypasses resume-by-existence entirely, re-dispatching the skeleton and every
  // component unconditionally — same two-call-site reasoning as generateRequirements(forceAll).
  async function generateTechSpec(forceAll) {
    // See generateRequirements's identical comment — staleness is both an mtime check and a
    // structural-completeness check, consistent with the outer gate's own criteria.
    const skeletonStale = c.exists(specIndexPath) &&
      (!fresh(specIndexPath) || missingSections(c.read(specIndexPath), 12).length > 0)
    const regenSkeleton = forceAll || skeletonStale || !c.exists(specIndexPath)

    const manifest = loadManifest()
    // Bootstrap: a project with an existing spec/index.md but no manifest yet (upgrading onto
    // this scheme) has Spec-links assigned by the OLD per-table-position disambiguation. Adopt
    // those slugs as-is — never recompute/rename them — so the very first run after upgrading
    // does not rename every already-generated component file. This also covers the common
    // resume-only pass below (no regen at all): components are read from the EXISTING file, so
    // their current slug is simply what updateManifestBookkeeping records.
    if (Object.keys(manifest.components).length === 0 && c.exists(specIndexPath)) {
      try {
        for (const comp of parseComponentsTable(c.read(specIndexPath))) manifest.components[comp.filePath] = { slug: comp.fileSlug }
      } catch (e) { /* an unparseable existing skeleton has nothing to adopt — start fresh */ }
    }

    // 1. Skeleton (no declared worker() output — host writes it itself)
    if (regenSkeleton) {
      await writeSkeleton('Tech-Spec', specId,
        withTemplate(featurePath, 'spec/index.md', 'gaia-tech-spec-index-template.md') + revisionSection(revisionFindings),
        12, specIndexPath, skeleton => applyComponentSlugs(skeleton, manifest))
    }

    // 2. Structural pre-check (tech-spec-graph-checks.js, unmodified — FTR-023 — now pointed at
    // the skeleton instead of the assembled document, strictly before any per-component token
    // is spent)
    await c.activity('tech-spec-ac-check', async () => {
      const res = c.command(['run-asset', 'scripts/tech-spec-graph-checks.js', '--project', c.root,
        '--', specIndexPath, reqIndexPath], [0, 1])
      const parsed = JSON.parse(res.stdout)
      if (typeof parsed.valid !== 'boolean' || !Array.isArray(parsed.errors) ||
          (res.exitCode === 0) !== parsed.valid) throw new Error('Invalid tech-spec-ac-check result')
      if (!parsed.valid) throw new Error('Tech-Spec has dangling AC references: ' + res.stdout)
      return parsed
    })

    // 3. Per-component generation, resume-by-existence, sequential
    const components = parseComponentsTable(c.read(specIndexPath))
    // FTR-030, manifest-backed: refreshed on EVERY pass (not just when the skeleton itself was
    // regenerated), so lastSeenInSkeleton stays current even on a pure per-component resume —
    // see updateManifestBookkeeping's own comment. Persisted immediately, before any worker call,
    // so a crash mid-loop never loses slug/bookkeeping state already settled this pass.
    const rowUnchangedByPath = updateManifestBookkeeping(manifest, components, new Date().toISOString())
    saveManifest(manifest)
    // Read once, outside the loop — the template is identical for every component in this run.
    const componentTemplate = components.length ? readTemplate('gaia-component-template.md') : null
    for (const comp of components) {
      const compPath = `${specDir}/components/${comp.fileSlug}`
      // FTR-030: even when the skeleton itself was regenerated, a component whose OWN row is
      // byte-identical to its prior version doesn't need a new design call — only a row that is
      // NEW or actually CHANGED does. `regenSkeleton` alone used to force every component to
      // redispatch unconditionally the moment the skeleton changed at all; this narrows that to
      // rows that genuinely changed, while still regenerating any row that's new or different.
      // Deliberately ignored when forceAll is true: an explicit full regen (a `--force` run, or a
      // needsTechSpecFix revision cycle) means something was flagged wrong that per-row diffing
      // cannot see (e.g. a missing cross-reference only visible in a component's own body) — that
      // path keeps today's existing "regenerate everything unconditionally" behavior, unchanged.
      const rowUnchanged = !forceAll && !!rowUnchangedByPath.get(comp.filePath)
      if ((!regenSkeleton || rowUnchanged) && c.exists(compPath) && isValidComponentDetail(c.read(compPath))) continue // resume: skip, no dispatch
      // FTR-029/UC-04: validate immediately, before writing to disk and before moving to the next
      // component — a bad result otherwise silently continued through every remaining component,
      // only discovered (expensively) at final assembly or a later invocation's resume check.
      // isValidComponentDetail itself tolerates a leading preamble (it searches for ## Change/##
      // Tests anywhere, not anchored to the start), so it never hard-fails on one — but the file
      // actually WRITTEN to disk must not carry that narration forward silently; strip it first.
      let detail, valid = false
      for (let attempt = 1; attempt <= COMPONENT_RETRY_ATTEMPTS && !valid; attempt++) {
        const raw = await c.worker(specComponentId, buildComponentPrompt(comp, components, featurePath, componentTemplate),
          { label: `tech-spec-component:${comp.fileSlug}:${attempt}` })
        detail = stripLeadingNarration(raw, l => /^#\s+\S/.test(l))
        valid = isValidComponentDetail(detail)
      }
      if (!valid) throw new Error(`Tech-Spec component "${comp.filePath}" (${comp.fileSlug}) failed structural validation after ${COMPONENT_RETRY_ATTEMPTS} attempts — missing a real "## Change"/"## Tests" heading`)
      c.writeOutput(compPath, detail)
    }
    // No assembly/write step here — generation only ever produces spec/index.md + its
    // per-component files. Assembly happens in-memory, on demand, at the top level below (never
    // persisted by this function); a user who wants a single combined file runs assemble-docs.js
    // explicitly.
  }

  // In-memory assembly — same req-assembler.js/tech-spec-assembler.js subprocess calls
  // generation used to write to disk itself (FTR-025); now the host keeps their stdout only in
  // memory, for the validator's inlined prompt and docsDigest. Cheap and deterministic (no LLM
  // cost), so safe to (re)compute unconditionally, including on a fully-fresh resume where
  // neither generate function below is even called.
  function assembleRequirements() {
    return c.command(['run-asset', 'scripts/req-assembler.js', '--project', c.root, '--', reqDir]).stdout
  }
  function assembleTechSpec() {
    return c.command(['run-asset', 'scripts/tech-spec-assembler.js', '--project', c.root, '--', specDir]).stdout
  }

  // The outer gate deciding whether to even call generateRequirements/generateTechSpec must
  // notice a missing PER-ITEM file too, not just skeleton freshness/completeness — otherwise a
  // crash that left one use-case/component file missing (while the skeleton itself is perfectly
  // fine) would never be revisited on a non-force resume, since nothing about the skeleton's own
  // freshness changed. A real gap found via this exact resume scenario: this used to be covered
  // for free by gating on the assembled document's own freshness (which could never look
  // "complete" while a referenced item was missing) — removing that gate (FTR-025) removed this
  // side effect along with it, so it needs restating explicitly here.
  // FTR-027: "missing" now also means "present but invalid" — a structurally broken-but-existing
  // file must trigger re-entry into generation the same way an absent one already does, otherwise
  // the outer gate alone could never notice it (only the per-item loop would, one phase later).
  const anyUcFileMissing = indexContent => parseUseCaseIndexTable(indexContent).some(row => {
    const ucPath = `${reqDir}/${row.file}`
    return !c.exists(ucPath) || !isValidUseCaseFile(c.read(ucPath), row.id)
  })
  const anyComponentFileMissing = indexContent => parseComponentsTable(indexContent).some(comp => {
    const compPath = `${specDir}/components/${comp.fileSlug}`
    return !c.exists(compPath) || !isValidComponentDetail(c.read(compPath))
  })

  let changed = false
  if (force || !fresh(reqIndexPath) || missingSections(c.read(reqIndexPath), 9).length ||
      (c.exists(reqIndexPath) && anyUcFileMissing(c.read(reqIndexPath)))) {
    await generateRequirements(force)
    if (!c.exists(reqIndexPath)) throw new Error('Requirements output missing')
    assertCompleteSections('Requirements', c.read(reqIndexPath), 9)
    changed = true
  }
  if (force || changed || !fresh(specIndexPath, [featurePath, reqIndexPath]) || missingSections(c.read(specIndexPath), 12).length ||
      (c.exists(specIndexPath) && anyComponentFileMissing(c.read(specIndexPath)))) {
    await generateTechSpec(force)
    if (!c.exists(specIndexPath)) throw new Error('Tech-Spec output missing')
    assertCompleteSections('Tech-Spec', c.read(specIndexPath), 12)
    changed = true
  }
  let assembledRequirements = assembleRequirements()
  let assembledTechSpec = assembleTechSpec()
  let validationSummary = 'skipped (fresh)'
  // Gaps still open after the last revision cycle, handed to Gate 1 for a human decision.
  let openGaps = []
  if (force || changed || !fresh(file('Validation-Report'), [featurePath, reqIndexPath, specIndexPath])) {
    for (let cycle = 1; cycle <= 3; cycle++) {
      // needsRequirementsFix/needsTechSpecFix: explicit structured routing fields,
      // not inferred by substring-matching the free-text `findings` array (which a
      // finding mentioning both document names, or neither, would mis-route or
      // silently skip). The validator agent itself decides which document(s) its
      // own findings implicate.
      // FTR-028/UC-01: Tech-Spec text is the raw skeleton (c.read(specIndexPath)), never
      // assembledTechSpec's fully-spliced output — bounds this prompt's size to component COUNT,
      // not per-component prose length. Requirements stays assembledRequirements (full UC
      // detail), unchanged — no real incident has shown UC count x flow length to pose the same
      // risk.
      const result = await c.worker(valId,
        `${featurePath}\n\nRequirements:\n${assembledRequirements}\n\nTech-Spec:\n${c.read(specIndexPath)}\n\n` +
        'Validate only; the host owns the revision loop. Return valid, a findings array (one string per remaining gap), needsRequirementsFix/needsTechSpecFix (true only if at least one finding implicates that document), needsComponentDetail (claims needing a component\'s own design body to verify — see your own instructions for when to use this instead of a finding), and the full validation report content. Do not dispatch other agents.',
        { label: `validation:${cycle}`, outputs: [output('Validation-Report', [featurePath, reqIndexPath, specIndexPath])], schema: { type: 'object', properties: { valid: { type: 'boolean' }, findings: { type: 'array', items: { type: 'string' } }, needsRequirementsFix: { type: 'boolean' }, needsTechSpecFix: { type: 'boolean' }, report: { type: 'string' }, needsComponentDetail: { type: 'array', items: { type: 'object', properties: { claim: { type: 'string' }, fileSlug: { type: 'string' } }, required: ['claim', 'fileSlug'] } } }, required: ['valid', 'findings', 'report'] } })
        // FTR-029: needsRequirementsFix/needsTechSpecFix stay declared in `properties` (still
        // type-checked when present) but are no longer hard-required — confirmed against three
        // real evidence files that the model reasonably omits both when there is nothing to fix;
        // the host's own merge logic already treats an absent value as falsy
        // (mergedNeedsRequirementsFix/mergedNeedsTechSpecFix below), so no further change needed.
        // needsComponentDetail is declared in `properties` but deliberately NOT in the schema's
        // top-level `required` array: every pre-existing mocked test response for this agent
        // (predating this feature) omits the field entirely, and making it hard-required would
        // break every one of them for no real gain — prepareDrillDownBatches already treats an
        // absent/undefined value as "no entries" via `needsComponentDetail || []`.

      // Raw self-consistency guard on the MODEL'S OWN response, before any host-side merge: a
      // pending needsComponentDetail entry is itself a form of "not yet resolved", same as a
      // non-empty findings array — valid:true requires BOTH to be empty, valid:false requires at
      // least one to be non-empty. This is intentionally separate from mergedValid below (which
      // is NOT required to track this raw self-report: a valid:false caused only by
      // needsComponentDetail entries that the drill-down subsequently confirms must still resolve
      // to a clean cycle, not a false "contradiction").
      const rawHasOpenItems = result.findings.length > 0 || (result.needsComponentDetail || []).length > 0
      if (result.valid === rawHasOpenItems) {
        throw new Error(`Validation agent returned a contradictory result on cycle ${cycle}: valid=${result.valid} with ${result.findings.length} finding(s) and ${(result.needsComponentDetail || []).length} needsComponentDetail entry(ies)`)
      }

      // FTR-028/UC-02 + UC-03: every finding source for this cycle, computed/dispatched AFTER the
      // main call returns (re-reading the index files fresh, since a prior cycle may have
      // regenerated them). Zero added LLM cost when both come back empty (the common case).
      const reqIndexContent = c.read(reqIndexPath)
      const specIndexContent = c.read(specIndexPath)
      const structuralFindings = computeAcComponentTraceabilityGaps(reqIndexContent, specIndexContent)
      const { batches, extraFindings } = prepareDrillDownBatches(result.needsComponentDetail, specIndexContent)

      const drillDownFindings = []
      for (let b = 0; b < batches.length; b++) {
        const batchResult = await c.worker(drillDownId, buildDrillDownPrompt(batches[b]),
          { label: `validation:${cycle}:component-detail:${b + 1}`,
            schema: { type: 'object', properties: { findings: { type: 'array', items: { type: 'string' } } }, required: ['findings'] } })
        drillDownFindings.push(...batchResult.findings)
      }

      // BR-04: merge everything BEFORE the contradiction guard. A model returning valid:true
      // while the host's own independent checks found a real gap is not a self-contradiction (it
      // was never shown that gap) — it is simply now-invalid, same as any other unresolved
      // finding.
      const newFindings = [...structuralFindings, ...extraFindings, ...drillDownFindings]
      const mergedFindings = [...result.findings, ...newFindings]
      // Deliberately NOT `result.valid && ...`: result.valid may be false SOLELY because of
      // needsComponentDetail entries that the drill-down above has now fully confirmed (zero
      // drillDownFindings) — that must resolve to clean, not stay stuck on the model's own
      // now-stale self-report. The only authoritative signal for the final verdict is whether any
      // finding remains, from any source, after every check this cycle has run.
      const mergedValid = mergedFindings.length === 0
      // Routing reads the prefix of EVERY finding, the validator's own included: the validator is
      // required to prefix each finding with the document it concerns (gaia-validate-feature-docs,
      // output contract), and its own example verdict omits needsRequirementsFix/needsTechSpecFix
      // altogether. Reading the prefix only on host-computed findings made a verdict with prefixed
      // findings and no flags fail with "flagged neither document" (seen on FTR-034). A finding
      // with no prefix and no flag still fails closed below.
      const mergedNeedsTechSpecFix = result.needsTechSpecFix || mergedFindings.some(f => f.startsWith('Tech-Spec:'))
      const mergedNeedsRequirementsFix = result.needsRequirementsFix || mergedFindings.some(f => f.startsWith('Requirements:'))

      // c.worker() already wrote result.report verbatim via its own outputs[0] contract; only
      // overwrite it when this cycle actually added findings the LLM's own report text doesn't
      // mention — the common clean case (newFindings.length === 0) never re-writes the file.
      if (newFindings.length) {
        c.write(file('Validation-Report'), result.report +
          '\n\n## Additional findings (deterministic + component-detail drill-down)\n' +
          newFindings.map(f => `- ${f}`).join('\n') + '\n')
      }
      if (mergedValid) {
        if (!fresh(file('Validation-Report'), [featurePath, reqIndexPath, specIndexPath])) throw new Error('Validation agent did not produce its report')
        validationSummary = `0 gaps (clean on cycle ${cycle})`
        break
      }
      if (cycle === 3) {
        // The deterministic AC<->component traceability gaps stay a hard failure if the repair
        // below cannot close them: they are mechanical and the Work Breakdown relies on that
        // mapping. What the validator judges
        // (open design points, drill-down findings) is for a person to accept or reject, and Gate
        // 1 is that review: regenerating again cannot decide a point feature.md leaves undecided
        // (on FTR-034 three full runs of three cycles each never converged for that reason).
        //
        // A traceability gap found on the LAST cycle used to be unrecoverable: a Requirements
        // revision on cycle 2 can add acceptance criteria the Tech-Spec does not yet address, and
        // that gap is only routed to a Tech-Spec revision on the cycle after. Give it one repair:
        // regenerate the Tech-Spec once with the gaps as feedback, then re-check mechanically.
        let repaired = false
        if (structuralFindings.length) {
          revisionFindings = structuralFindings
          await generateTechSpec(true)
          assembledTechSpec = assembleTechSpec()
          if (computeAcComponentTraceabilityGaps(c.read(reqIndexPath), c.read(specIndexPath)).length) throw new Error('Validation gaps remain after 3 cycles')
          repaired = true
          c.append(file('Validation-Report'), '\n\n## Post-validation repair\nThe AC traceability findings listed above were repaired after the last validation cycle by regenerating the Tech-Spec once. The repaired Tech-Spec was checked mechanically (every AC is addressed) but was not re-validated by the validator.\n')
        }
        openGaps = mergedFindings.filter(f => !structuralFindings.includes(f))
        validationSummary = `${openGaps.length} open gap(s) after 3 cycles, left for Gate 1 review (see the Validation Report)` +
          (repaired ? '; the Tech-Spec was regenerated once to repair AC traceability and not re-validated' : '')
        break
      }
      if (!mergedNeedsRequirementsFix && !mergedNeedsTechSpecFix) throw new Error(`Validation agent reported gaps on cycle ${cycle} but flagged neither document for revision`)
      revisionFindings = mergedFindings
      if (mergedNeedsRequirementsFix) { await generateRequirements(true); assembledRequirements = assembleRequirements() }
      if (mergedNeedsTechSpecFix) { await generateTechSpec(true); assembledTechSpec = assembleTechSpec() }
    }
  }
  // A failure to run the check (spawn error, timeout, an exit code other than 0 or 1) is an unavailable result, never an exception.
  let checkRun = null
  let checkError = null
  try {
    checkRun = c.command(['run-asset', 'scripts/feature-split.js', '--project', c.root, '--',
      'check-size', '--feature-dir', featureDir, '--prefix', prefix], [0, 1])
  } catch (err) {
    checkError = err
  }
  const split_checkpoint = checkError
    ? unavailableCheck('check-size failed to run: ' + (checkError && checkError.message ? checkError.message : String(checkError)))
    : parseSplitCheck(checkRun)
  // Binds Gate 1's eventual approval to the EXACT Requirements/Tech-Spec bytes
  // produced here, not just "a file named *-Requirements.md exists" — SKILL.md's
  // Step 2 embeds this verbatim into Approvals.md, and pm-phase2.js's Gate 1 check
  // fails closed if the current file content no longer matches it (content
  // regenerated after approval, e.g. via a later --force run, must re-approve).
  // Computed on every path: a rejected split proposal continues to Gate 1 and needs it.
  const docsDigest = c.hash(assembledRequirements + '\u0000' + assembledTechSpec)
  if (split_checkpoint.status !== 'passed' && split_checkpoint.status !== 'skipped') {
    return {
      prefix, feature_dir: featureDir, feature_path: featurePath,
      requirements: { path: reqIndexPath, summary: 'Requirements ready (split; req/index.md + req/use-cases/*.md)' },
      tech_spec: { path: specIndexPath, summary: 'Tech-Spec ready (split; spec/index.md + spec/components/*.md)' },
      validation: { path: file('Validation-Report'), summary: validationSummary, open_gaps: openGaps },
      docs_digest: docsDigest,
      token_ledger: c.tokenLedger, errors: [], split_checkpoint,
    }
  }
  c.append(`${featureDir}/${prefix}-process-log.txt`, `[${new Date().toISOString()}] pm-phase1: ${validationSummary}; Gate 1 approval requested\n`)
  return {
    prefix, feature_dir: featureDir, feature_path: featurePath,
    requirements: { path: reqIndexPath, summary: 'Requirements ready (split; req/index.md + req/use-cases/*.md)' },
    tech_spec: { path: specIndexPath, summary: 'Tech-Spec ready (split; spec/index.md + spec/components/*.md)' },
    validation: { path: file('Validation-Report'), summary: validationSummary, open_gaps: openGaps },
    docs_digest: docsDigest,
    token_ledger: c.tokenLedger, errors: [], split_checkpoint,
  }
})
