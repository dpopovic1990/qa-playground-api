import test from 'node:test'
import assert from 'node:assert/strict'

import {
    createEmptyInvestigationNotes,
    countFilledFields,
    hasInvestigationNotes,
    formatInvestigationSummary,
} from '../src/utils/investigationNotes.ts'

// Empty investigation notes

test('creates empty investigation notes with all required fields', () => {
    const notes = createEmptyInvestigationNotes()

    assert.deepEqual(notes, {
        expectedBehavior: '',
        actualBehavior: '',
        technicalEvidence: '',
        hypothesis: '',
        conclusion: '',
        furtherInvestigation: '',
    })
})

test('creates independent investigation note objects', () => {
    const first = createEmptyInvestigationNotes()
    const second = createEmptyInvestigationNotes()

    first.expectedBehavior = 'HTTP 200'

    assert.equal(second.expectedBehavior, '')
    assert.notStrictEqual(first, second)
})

// Filled field counting

test('returns zero filled fields for empty notes', () => {
    const notes = createEmptyInvestigationNotes()

    assert.equal(countFilledFields(notes), 0)
})

test('counts a single populated field', () => {
    const notes = {
        ...createEmptyInvestigationNotes(),
        expectedBehavior: 'HTTP 200',
    }

    assert.equal(countFilledFields(notes), 1)
})

test('counts multiple populated fields', () => {
    const notes = {
        ...createEmptyInvestigationNotes(),
        expectedBehavior: 'HTTP 200',
        actualBehavior: 'HTTP 500',
        hypothesis: 'Database connection failure',
    }

    assert.equal(countFilledFields(notes), 3)
})

test('counts all six populated fields', () => {
    const notes = {
        expectedBehavior: 'HTTP 200',
        actualBehavior: 'HTTP 500',
        technicalEvidence: 'Database connection error',
        hypothesis: 'Database unavailable',
        conclusion: 'Request failed',
        furtherInvestigation: 'Inspect database logs',
    }

    assert.equal(countFilledFields(notes), 6)
})

test('does not count whitespace-only fields', () => {
    const notes = {
        ...createEmptyInvestigationNotes(),
        expectedBehavior: '   ',
        actualBehavior: '\n\t',
        conclusion: 'Valid conclusion',
    }

    assert.equal(countFilledFields(notes), 1)
})

test('counts multiline technical evidence as one field', () => {
    const notes = {
        ...createEmptyInvestigationNotes(),
        technicalEvidence: '{\n  "status": "ok"\n}',
    }

    assert.equal(countFilledFields(notes), 1)
})

// Investigation notes presence

test('returns false when no investigation notes exist', () => {
    const notes = createEmptyInvestigationNotes()

    assert.equal(hasInvestigationNotes(notes), false)
})

test('returns true when investigation notes exist', () => {
    const notes = {
        ...createEmptyInvestigationNotes(),
        hypothesis: 'Possible validation issue',
    }

    assert.equal(hasInvestigationNotes(notes), true)
})

test('returns false for whitespace-only investigation notes', () => {
    const notes = {
        ...createEmptyInvestigationNotes(),
        expectedBehavior: '   ',
        technicalEvidence: '\n\t',
    }

    assert.equal(hasInvestigationNotes(notes), false)
})

// Investigation summary formatting

test('includes the task title in the investigation summary', () => {
    const summary = formatInvestigationSummary(
        'Verify Application Availability',
        createEmptyInvestigationNotes()
    )

    assert.ok(
        summary.startsWith(
            '# Investigation: Verify Application Availability'
        )
    )
})

test('formats a complete investigation summary in Markdown', () => {
    const notes = {
        expectedBehavior: 'HTTP 200',
        actualBehavior: 'HTTP 500',
        technicalEvidence: 'Connection refused',
        hypothesis: 'Database unavailable',
        conclusion: 'Request failed',
        furtherInvestigation: 'Inspect database logs',
    }

    const summary = formatInvestigationSummary(
        'Investigate API Failure',
        notes
    )

    const expected = [
        '# Investigation: Investigate API Failure',
        '## Expected behavior\n\nHTTP 200',
        '## Actual behavior\n\nHTTP 500',
        '## Technical evidence\n\nConnection refused',
        '## Hypothesis\n\nDatabase unavailable',
        '## Conclusion\n\nRequest failed',
        '## Further investigation\n\nInspect database logs',
    ].join('\n\n')

    assert.equal(summary, expected)
})

test('includes placeholders for all empty sections', () => {
    const summary = formatInvestigationSummary(
        'Empty Investigation',
        createEmptyInvestigationNotes()
    )

    const placeholders =
        summary.match(/Not recorded\./g) ?? []

    assert.equal(placeholders.length, 6)
})

test('includes placeholders only for unfilled sections', () => {
    const notes = {
        ...createEmptyInvestigationNotes(),
        expectedBehavior: 'HTTP 200',
        actualBehavior: 'HTTP 200 OK',
    }

    const summary = formatInvestigationSummary(
        'Partial Investigation',
        notes
    )

    const placeholders =
        summary.match(/Not recorded\./g) ?? []

    assert.equal(placeholders.length, 4)

    assert.ok(
        summary.includes(
            '## Expected behavior\n\nHTTP 200'
        )
    )

    assert.ok(
        summary.includes(
            '## Actual behavior\n\nHTTP 200 OK'
        )
    )
})

test('preserves multiline technical evidence', () => {
    const evidence = [
        '{',
        '  "status": "ok",',
        '  "service": "qa-playground-api"',
        '}',
    ].join('\n')

    const notes = {
        ...createEmptyInvestigationNotes(),
        technicalEvidence: evidence,
    }

    const summary = formatInvestigationSummary(
        'Inspect API Response',
        notes
    )

    assert.ok(
        summary.includes(
            `## Technical evidence\n\n${evidence}`
        )
    )
})

test('trims surrounding whitespace from summary values', () => {
    const notes = {
        ...createEmptyInvestigationNotes(),
        conclusion: '  API is available.  ',
    }

    const summary = formatInvestigationSummary(
        'Verify Availability',
        notes
    )

    assert.ok(
        summary.includes(
            '## Conclusion\n\nAPI is available.\n\n'
        )
    )
})

test('treats whitespace-only summary values as empty', () => {
    const notes = {
        ...createEmptyInvestigationNotes(),
        hypothesis: ' \n\t ',
    }

    const summary = formatInvestigationSummary(
        'Investigate Behavior',
        notes
    )

    assert.ok(
        summary.includes(
            '## Hypothesis\n\nNot recorded.'
        )
    )
})

test('does not mutate the original investigation notes', () => {
    const notes = {
        ...createEmptyInvestigationNotes(),
        expectedBehavior: '  HTTP 200  ',
        technicalEvidence: '{\n  "status": "ok"\n}',
    }

    const original = structuredClone(notes)

    countFilledFields(notes)
    hasInvestigationNotes(notes)

    formatInvestigationSummary(
        'Verify Availability',
        notes
    )

    assert.deepEqual(notes, original)
})