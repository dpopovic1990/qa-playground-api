import test from 'node:test'
import assert from 'node:assert/strict'

import {
    hasReflectionAnswer,
    getReflectionProgress,
    formatReflectionSummary,
} from '../src/utils/knowledgeReflection.ts'

function createQuestions() {
    return [
        {
            id: 'first-question',
            title: 'First Question',
            question: 'What did you learn?',
            order: 1,
        },
        {
            id: 'second-question',
            title: 'Second Question',
            question: 'How would you verify this?',
            order: 2,
        },
        {
            id: 'third-question',
            title: 'Third Question',
            question: 'What remains unverified?',
            order: 3,
        },
    ]
}

// Answer validation

test('recognizes a populated reflection answer', () => {
    assert.equal(
        hasReflectionAnswer('HTTP 200'),
        true
    )
})

test('rejects empty reflection answers', () => {
    assert.equal(hasReflectionAnswer(''), false)
})

test('rejects whitespace-only reflection answers', () => {
    assert.equal(
        hasReflectionAnswer(' \n\t '),
        false
    )
})

test('handles undefined reflection answers', () => {
    assert.equal(
        hasReflectionAnswer(undefined),
        false
    )
})

// Reflection progress

test('returns zero progress when no questions are answered', () => {
    assert.deepEqual(
        getReflectionProgress(createQuestions(), {}),
        {
            answeredCount: 0,
            totalQuestions: 3,
            percentage: 0,
            allAnswered: false,
        }
    )
})

test('calculates partial reflection progress', () => {
    assert.deepEqual(
        getReflectionProgress(createQuestions(), {
            'first-question': 'My answer',
        }),
        {
            answeredCount: 1,
            totalQuestions: 3,
            percentage: 33,
            allAnswered: false,
        }
    )
})

test('returns full progress when all questions are answered', () => {
    assert.deepEqual(
        getReflectionProgress(createQuestions(), {
            'first-question': 'First answer',
            'second-question': 'Second answer',
            'third-question': 'Third answer',
        }),
        {
            answeredCount: 3,
            totalQuestions: 3,
            percentage: 100,
            allAnswered: true,
        }
    )
})

test('handles an empty reflection question collection', () => {
    assert.deepEqual(
        getReflectionProgress([], {}),
        {
            answeredCount: 0,
            totalQuestions: 0,
            percentage: 0,
            allAnswered: false,
        }
    )
})

test('ignores answers belonging to unknown questions', () => {
    const progress = getReflectionProgress(
        createQuestions(),
        {
            'first-question': 'Valid answer',
            'unknown-question': 'Unknown answer',
        }
    )

    assert.equal(progress.answeredCount, 1)
    assert.equal(progress.percentage, 33)
})

test('does not count whitespace-only answers in progress', () => {
    const progress = getReflectionProgress(
        createQuestions(),
        {
            'first-question': 'Valid answer',
            'second-question': '   ',
            'third-question': '\n\t',
        }
    )

    assert.equal(progress.answeredCount, 1)
    assert.equal(progress.allAnswered, false)
})

// Summary formatting

test('includes the lesson title in the reflection summary', () => {
    const summary = formatReflectionSummary(
        'Understanding REST APIs',
        createQuestions(),
        {}
    )

    assert.ok(
        summary.startsWith(
            '# Knowledge Reflection: Understanding REST APIs'
        )
    )
})

test('formats reflection questions and answers in Markdown', () => {
    const summary = formatReflectionSummary(
        'API Testing',
        createQuestions().slice(0, 1),
        {
            'first-question': 'HTTP status is not enough.',
        }
    )

    const expected = [
        '# Knowledge Reflection: API Testing',
        '## First Question',
        'What did you learn?',
        'HTTP status is not enough.',
    ].join('\n\n')

    assert.equal(summary, expected)
})

test('includes placeholders for unanswered questions', () => {
    const summary = formatReflectionSummary(
        'API Testing',
        createQuestions(),
        {
            'first-question': 'My answer',
        }
    )

    const placeholders =
        summary.match(/Not answered\./g) ?? []

    assert.equal(placeholders.length, 2)
})

test('preserves multiline reflection answers', () => {
    const answer =
        'First observation.\nSecond observation.'

    const summary = formatReflectionSummary(
        'API Testing',
        createQuestions(),
        {
            'first-question': answer,
        }
    )

    assert.ok(summary.includes(answer))
})

test('trims surrounding whitespace from reflection answers', () => {
    const summary = formatReflectionSummary(
        'API Testing',
        createQuestions(),
        {
            'first-question': '  My answer  ',
        }
    )

    assert.ok(
        summary.includes('\n\nMy answer\n\n')
    )
})

test('formats questions in metadata order', () => {
    const questions = createQuestions().reverse()

    const summary = formatReflectionSummary(
        'API Testing',
        questions,
        {}
    )

    assert.ok(
        summary.indexOf('## First Question') <
        summary.indexOf('## Second Question')
    )

    assert.ok(
        summary.indexOf('## Second Question') <
        summary.indexOf('## Third Question')
    )
})

test('does not include answers to unknown questions in summaries', () => {
    const summary = formatReflectionSummary(
        'API Testing',
        createQuestions(),
        {
            'unknown-question': 'Unknown answer',
        }
    )

    assert.ok(
        !summary.includes('Unknown answer')
    )
})

test('does not mutate reflection questions or answers', () => {
    const questions = createQuestions().reverse()

    const answers = {
        'first-question': '  My answer  ',
    }

    const originalQuestions =
        structuredClone(questions)

    const originalAnswers =
        structuredClone(answers)

    getReflectionProgress(questions, answers)

    formatReflectionSummary(
        'API Testing',
        questions,
        answers
    )

    assert.deepEqual(
        questions,
        originalQuestions
    )

    assert.deepEqual(
        answers,
        originalAnswers
    )
})