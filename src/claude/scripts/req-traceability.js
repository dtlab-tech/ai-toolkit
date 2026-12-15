#!/usr/bin/env node
'use strict'

// Structured traceability data for the split Requirements format: req/traceability.json is the
// single source of truth for Acceptance Criteria, Business Rules and the feature.md-AC ->
// Requirements-AC mapping. The Markdown tables in req/index.md (sections 3 and 7) are a view
// generated from it (req-assembler.js applies it on assembly), and the structural checks read
// the named JSON fields instead of inferring meaning from table headers.
//
//   {
//     "acceptanceCriteria": [
//       { "id": "AC-01", "criterion": "...", "relatedUc": ["UC-01"], "allUcs": false,
//         "priority": "Must", "featureAc": ["AC-03"] }
//     ],
//     "businessRules": [ { "id": "BR-01", "rule": "...", "appliesTo": ["UC-01"], "allUcs": false } ]
//   }
//
// CLI: node req-traceability.js <path-to-req-index.md>   -> prints the extracted JSON on stdout.

const fs = require('fs')
const { findSectionRange, parseTableRows } = require('./req-assembler')

const ALL_UCS = 'all ucs'

function splitList(raw) {
  return (raw || '').split(',').map(s => s.trim()).filter(Boolean)
}

function ucRefs(raw) {
  const isAll = (raw || '').trim().toLowerCase() === ALL_UCS
  return { allUcs: isAll, ucs: isAll ? [] : splitList(raw) }
}

// Index (within `lines`) of every table inside [start, end): [{ from, to }] with `to` exclusive.
function tableBlocks(lines, start, end) {
  const blocks = []
  let from = -1
  for (let i = start; i < end; i++) {
    const isRow = lines[i].trim().startsWith('|')
    if (isRow && from === -1) from = i
    else if (!isRow && from !== -1) { blocks.push({ from, to: i }); from = -1 }
  }
  if (from !== -1) blocks.push({ from, to: end })
  return blocks
}

function cellsOf(line) {
  return line.split('|').map(c => c.trim()).filter((_, i, a) => i > 0 && i < a.length - 1)
}

// A mapping table is any table after the first one in section 7 whose header names a
// "feature" column and a "Requirements" column.
function findMappingBlock(lines, start, end) {
  const blocks = tableBlocks(lines, start, end).slice(1)
  for (const b of blocks) {
    const h = cellsOf(lines[b.from])
    if (h.length >= 2 && /feature/i.test(h[0]) && /requirements/i.test(h[1])) return b
  }
  return null
}

function extractTraceability(indexContent) {
  const ac7 = findSectionRange(indexContent, 7)
  const acRows = parseTableRows(ac7.lines, ac7.start, ac7.end)
  const featureByReq = new Map()
  const mapping = findMappingBlock(ac7.lines, ac7.start, ac7.end)
  if (mapping) {
    for (const line of ac7.lines.slice(mapping.from + 2, mapping.to)) {
      const [featureCell, reqCell] = cellsOf(line)
      for (const reqAc of splitList(reqCell)) {
        const list = featureByReq.get(reqAc) || []
        for (const f of splitList(featureCell)) if (!list.includes(f)) list.push(f)
        featureByReq.set(reqAc, list)
      }
    }
  }
  const acceptanceCriteria = acRows.map(([id, criterion, relatedUc, priority]) => {
    const { allUcs, ucs } = ucRefs(relatedUc)
    return { id, criterion, relatedUc: ucs, allUcs, priority, featureAc: featureByReq.get(id) || [] }
  })

  const br3 = findSectionRange(indexContent, 3)
  const businessRules = parseTableRows(br3.lines, br3.start, br3.end).map(([id, rule, appliesTo]) => {
    const { allUcs, ucs } = ucRefs(appliesTo)
    return { id, rule, appliesTo: ucs, allUcs }
  })
  return { acceptanceCriteria, businessRules }
}

// Schema check for a (possibly hand-edited) traceability.json. Returns an array of error objects.
function validateTraceabilitySchema(data) {
  const err = message => ({ category: 'INVALID_TRACEABILITY_JSON', severity: 'error', message })
  if (!data || typeof data !== 'object') return [err('traceability.json must be a JSON object')]
  const errors = []
  const list = (key, required) => {
    if (!Array.isArray(data[key])) { errors.push(err(`"${key}" must be an array`)); return }
    data[key].forEach((row, i) => {
      const where = `${key}[${i}]`
      if (!row || typeof row.id !== 'string' || !row.id) { errors.push(err(`${where}.id must be a non-empty string`)); return }
      if (typeof row.allUcs !== 'boolean') errors.push(err(`${where} (${row.id}).allUcs must be a boolean`))
      for (const f of required) {
        if (!Array.isArray(row[f]) || row[f].some(x => typeof x !== 'string')) {
          errors.push(err(`${where} (${row.id}).${f} must be an array of strings`))
        }
      }
    })
  }
  list('acceptanceCriteria', ['relatedUc', 'featureAc'])
  list('businessRules', ['appliesTo'])
  return errors
}

const refCell = (allUcs, ucs) => (allUcs ? 'All UCs' : ucs.join(', '))

function renderAcTable(data) {
  const out = ['| ID | Criterion | Related UC | Priority |', '|----|-----------|-------------|----------|']
  for (const a of data.acceptanceCriteria) {
    out.push(`| ${a.id} | ${a.criterion} | ${refCell(a.allUcs, a.relatedUc)} | ${a.priority} |`)
  }
  return out
}

function renderBrTable(data) {
  const out = ['| ID | Rule | Applies to |', '|----|------|-----------|']
  for (const b of data.businessRules) out.push(`| ${b.id} | ${b.rule} | ${refCell(b.allUcs, b.appliesTo)} |`)
  return out
}

function renderMappingTable(data) {
  const out = ['| feature.md AC | Requirements AC |', '|---------------|-----------------|']
  for (const a of data.acceptanceCriteria) for (const f of a.featureAc) out.push(`| ${f} | ${a.id} |`)
  return out
}

// Replaces the first table of section `n` (header, separator and rows) with `tableLines`.
function replaceFirstTable(lines, n, tableLines) {
  const { start, end } = findSectionRange(lines.join('\n'), n)
  const [first] = tableBlocks(lines, start, end)
  if (!first) return lines
  return [...lines.slice(0, first.from), ...tableLines, ...lines.slice(first.to)]
}

// Returns indexContent with sections 3 and 7's tables regenerated from `data`. Any generated
// feature.md -> Requirements AC mapping table is replaced; one is inserted after the AC table's
// legend when `data` carries mappings and the Markdown has none. Everything else is untouched.
function applyTraceability(indexContent, data) {
  let lines = indexContent.split('\n')
  lines = replaceFirstTable(lines, 3, renderBrTable(data))
  lines = replaceFirstTable(lines, 7, renderAcTable(data))

  const hasMappings = data.acceptanceCriteria.some(a => a.featureAc.length)
  const range = () => findSectionRange(lines.join('\n'), 7)
  const existing = findMappingBlock(lines, range().start, range().end)
  if (existing) {
    lines = [...lines.slice(0, existing.from), ...(hasMappings ? renderMappingTable(data) : []), ...lines.slice(existing.to)]
  } else if (hasMappings) {
    const { start, end } = range()
    const [acBlock] = tableBlocks(lines, start, end)
    let at = acBlock.to
    // skip the AC table's legend (blank + blockquote lines) so the mapping follows it
    let j = at
    while (j < end && (lines[j].trim() === '' || lines[j].trim().startsWith('>'))) j++
    if (j > at) at = lines.slice(at, j).some(l => l.trim().startsWith('>')) ? j : at
    lines = [...lines.slice(0, at), ...(lines[at - 1].trim() === '' ? [] : ['']),
      ...renderMappingTable(data), '', ...lines.slice(at)]
  }
  return lines.join('\n')
}

function main() {
  const indexPath = process.argv[2]
  if (!indexPath) {
    process.stderr.write('Usage: node req-traceability.js <path-to-req-index.md>\n')
    process.exit(2)
  }
  try {
    process.stdout.write(JSON.stringify(extractTraceability(fs.readFileSync(indexPath, 'utf8')), null, 2) + '\n')
  } catch (e) {
    process.stderr.write(`Error: ${e.message}\n`)
    process.exit(2)
  }
}

if (require.main === module) main()

module.exports = { extractTraceability, validateTraceabilitySchema, applyTraceability }
