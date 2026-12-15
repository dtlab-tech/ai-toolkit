'use strict'

const fs = require('fs')
const os = require('os')
const path = require('path')
const { execFileSync } = require('child_process')
const { extractTraceability, validateTraceabilitySchema, applyTraceability } =
  require('../src/claude/scripts/req-traceability')
const { loadRequirements, AssemblyError } = require('../src/claude/scripts/req-assembler')

const INDEX = [
  '# X — Functional Requirements (Index)', '',
  '## 1. Introduction', '', 'intro', '',
  '## 2. Use Cases', '',
  '| UC ID | Title | Actor | Priority | File |', '|---|---|---|---|---|',
  '| UC-01 | t | a | Must | [use-cases/UC-01.md](use-cases/UC-01.md) |', '',
  '## 3. Business Rules', '',
  '| ID | Rule | Applies to |', '|---|---|---|',
  '| BR-01 | r | All UCs |', '',
  '## 4. Data', '', 'd', '',
  '## 7. Acceptance Criteria', '',
  '| ID | Criterion | Related UC | Priority |', '|---|---|---|---|',
  '| AC-01 | c1 | UC-01 | Must |', '| AC-02 | c2 | All UCs | Should |', '',
  '> **Legend:** cols.', '',
  '| feature.md AC | Requirements AC |', '|---|---|',
  '| AC-06 | AC-01 |', '| AC-07, AC-08 | AC-02 |', '',
  '## 8. Deps', '',
].join('\n')

describe('extractTraceability()', () => {
  test('reads named fields from the AC table, BR table and the mapping table', () => {
    const t = extractTraceability(INDEX)
    expect(t.acceptanceCriteria).toEqual([
      { id: 'AC-01', criterion: 'c1', relatedUc: ['UC-01'], allUcs: false, priority: 'Must', featureAc: ['AC-06'] },
      { id: 'AC-02', criterion: 'c2', relatedUc: [], allUcs: true, priority: 'Should', featureAc: ['AC-07', 'AC-08'] },
    ])
    expect(t.businessRules).toEqual([{ id: 'BR-01', rule: 'r', appliesTo: [], allUcs: true }])
  })

  test('the mapping table is never read as acceptance criteria', () => {
    expect(extractTraceability(INDEX).acceptanceCriteria.map(a => a.id)).toEqual(['AC-01', 'AC-02'])
  })
})

describe('validateTraceabilitySchema()', () => {
  test('accepts extracted data', () => {
    expect(validateTraceabilitySchema(extractTraceability(INDEX))).toEqual([])
  })
  test('rejects a missing array and wrong field types', () => {
    expect(validateTraceabilitySchema({ businessRules: [] }).length).toBeGreaterThan(0)
    const t = extractTraceability(INDEX)
    t.acceptanceCriteria[0].relatedUc = 'UC-01'
    expect(validateTraceabilitySchema(t)[0].category).toBe('INVALID_TRACEABILITY_JSON')
  })
})

describe('applyTraceability()', () => {
  test('regenerates the tables from the JSON, keeping the rest of the document', () => {
    const t = extractTraceability(INDEX)
    t.acceptanceCriteria[0].criterion = 'edited in JSON'
    const out = applyTraceability(INDEX, t)
    expect(out).toContain('| AC-01 | edited in JSON | UC-01 | Must |')
    expect(out).toContain('| AC-06 | AC-01 |')
    expect(out).toContain('> **Legend:** cols.')
    expect(out).toContain('## 4. Data')
    expect(extractTraceability(out)).toEqual(t) // round trip
  })

  test('inserts a mapping table after the legend when the Markdown has none', () => {
    const noMap = INDEX.split('\n').filter(l => !/feature\.md AC|^\|---\|---\|$|AC-06 \| AC-01|AC-07, AC-08/.test(l)).join('\n')
    const base = extractTraceability(noMap)
    expect(base.acceptanceCriteria[0].featureAc).toEqual([])
    base.acceptanceCriteria[0].featureAc = ['AC-09']
    const out = applyTraceability(noMap, base)
    expect(extractTraceability(out).acceptanceCriteria[0].featureAc).toEqual(['AC-09'])
  })
})

describe('integration with assembly and the skeleton check', () => {
  let dir
  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'req-trace-'))
    fs.mkdirSync(path.join(dir, 'use-cases'))
    fs.writeFileSync(path.join(dir, 'index.md'), INDEX)
    fs.writeFileSync(path.join(dir, 'use-cases', 'UC-01.md'), '### UC-01: t\n')
  })
  afterEach(() => fs.rmSync(dir, { recursive: true, force: true }))

  const check = () => {
    try {
      return { code: 0, out: JSON.parse(execFileSync('node',
        [path.join(__dirname, '../src/claude/scripts/req-skeleton-check.js'), path.join(dir, 'index.md')],
        { encoding: 'utf8' })) }
    } catch (e) { return { code: e.status, out: JSON.parse(e.stdout) } }
  }

  test('skeleton check passes on a skeleton with an AC mapping table (the original incident)', () => {
    expect(check().code).toBe(0)
  })

  test('skeleton check reads traceability.json and flags a dangling UC reference by named field', () => {
    const t = extractTraceability(INDEX)
    t.acceptanceCriteria[0].relatedUc = ['UC-99']
    fs.writeFileSync(path.join(dir, 'traceability.json'), JSON.stringify(t))
    const r = check()
    expect(r.code).toBe(1)
    expect(r.out.errors[0]).toMatchObject({ category: 'DANGLING_AC_UC_REFERENCE', id: 'AC-01', ucId: 'UC-99' })
  })

  test('assembly renders the AC table from traceability.json', () => {
    const t = extractTraceability(INDEX)
    t.acceptanceCriteria[1].criterion = 'from json'
    fs.writeFileSync(path.join(dir, 'traceability.json'), JSON.stringify(t))
    expect(loadRequirements(dir)).toContain('| AC-02 | from json | All UCs | Should |')
  })

  test('assembly rejects a schema-invalid traceability.json', () => {
    fs.writeFileSync(path.join(dir, 'traceability.json'), '{"acceptanceCriteria": 1, "businessRules": []}')
    expect(() => loadRequirements(dir)).toThrow(AssemblyError)
  })
})

describe('req-assembler.js as a CLI with traceability.json present', () => {
  test('renders from the JSON (the lazy back-require must see complete exports)', () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'req-trace-cli-'))
    try {
      fs.mkdirSync(path.join(dir, 'use-cases'))
      fs.writeFileSync(path.join(dir, 'index.md'), INDEX)
      fs.writeFileSync(path.join(dir, 'use-cases', 'UC-01.md'), '### UC-01: t\n')
      fs.writeFileSync(path.join(dir, 'traceability.json'), JSON.stringify(extractTraceability(INDEX)))
      const out = execFileSync('node', [path.join(__dirname, '../src/claude/scripts/req-assembler.js'), dir], { encoding: 'utf8' })
      expect(out).toContain('| AC-01 | c1 | UC-01 | Must |')
    } finally { fs.rmSync(dir, { recursive: true, force: true }) }
  })
})
