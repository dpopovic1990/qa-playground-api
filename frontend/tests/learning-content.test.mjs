import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import {
    validateLearningContent,
} from '../scripts/validate-learning-content.mjs'

function createFixture(t) {
    const root = fs.mkdtempSync(
        path.join(os.tmpdir(), 'qa-learning-')
    )

    t.after(() => {
        fs.rmSync(root, {
            recursive: true,
            force: true,
        })
    })

    const learningPath = {
        id: 'api-testing',
        title: 'API Testing',
        description: 'Learn API testing.',
        difficulty: 'beginner',
        order: 1,
    }

    const metadata = {
        id: 'first-lesson',
        pathId: 'api-testing',
        title: 'First Lesson',
        description: 'Learn HTTP requests.',
        difficulty: 'beginner',
        estimatedMinutes: 30,
        order: 1,
        tags: ['HTTP'],
        prerequisites: [],
        objectives: ['Understand HTTP'],
    }

    const lessonDirectory = path.join(
        root,
        'api-testing',
        'first-lesson'
    )

    fs.mkdirSync(lessonDirectory, {
        recursive: true,
    })

    const pathsFile = path.join(root, 'paths.json')

    const metadataFile = path.join(
        lessonDirectory,
        'metadata.json'
    )

    function writeJson(file, data) {
        fs.writeFileSync(
            file,
            JSON.stringify(data, null, 2)
        )
    }

    writeJson(pathsFile, [learningPath])
    writeJson(metadataFile, metadata)

    for (const file of [
        'lesson.md',
        'tasks.md',
        'hints.md',
        'solution.md',
    ]) {
        fs.writeFileSync(
            path.join(lessonDirectory, file),
            '# Example content'
        )
    }

    return {
        root,
        metadata,
        learningPath,
        lessonDirectory,
        metadataFile,
        pathsFile,
        writeJson,
    }
}

test('repository learning content is valid', () => {
    const errors = validateLearningContent()

    assert.deepEqual(errors, [])
})

test('accepts a valid learning content fixture', (t) => {
    const fixture = createFixture(t)

    assert.deepEqual(
        validateLearningContent(fixture.root),
        []
    )
})

test('rejects duplicate learning path IDs', (t) => {
    const fixture = createFixture(t)

    fixture.writeJson(fixture.pathsFile, [
        fixture.learningPath,
        {
            ...fixture.learningPath,
            order: 2,
        },
    ])

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('duplicate path id')
        )
    )
})

test('rejects unknown learning path references', (t) => {
    const fixture = createFixture(t)

    fixture.writeJson(fixture.metadataFile, {
        ...fixture.metadata,
        pathId: 'unknown-path',
    })

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('unknown pathId')
        )
    )
})

test('rejects invalid lesson difficulty', (t) => {
    const fixture = createFixture(t)

    fixture.writeJson(fixture.metadataFile, {
        ...fixture.metadata,
        difficulty: 'expert',
    })

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('invalid difficulty')
        )
    )
})

test('rejects invalid estimated duration', (t) => {
    const fixture = createFixture(t)

    fixture.writeJson(fixture.metadataFile, {
        ...fixture.metadata,
        estimatedMinutes: -10,
    })

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('invalid estimatedMinutes')
        )
    )
})

test('rejects missing required Markdown files', (t) => {
    const fixture = createFixture(t)

    fs.unlinkSync(
        path.join(
            fixture.lessonDirectory,
            'solution.md'
        )
    )

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('missing solution.md')
        )
    )
})

test('rejects empty Markdown content', (t) => {
    const fixture = createFixture(t)

    fs.writeFileSync(
        path.join(
            fixture.lessonDirectory,
            'tasks.md'
        ),
        '   '
    )

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('empty tasks.md')
        )
    )
})

test('rejects missing learning objectives', (t) => {
    const fixture = createFixture(t)

    fixture.writeJson(fixture.metadataFile, {
        ...fixture.metadata,
        objectives: [],
    })

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('at least one objective')
        )
    )
})

test('rejects malformed metadata JSON', (t) => {
    const fixture = createFixture(t)

    fs.writeFileSync(
        fixture.metadataFile,
        '{ invalid json'
    )

    const errors = validateLearningContent(fixture.root)

    assert.ok(errors.length > 0)
})

test('rejects duplicate lesson IDs', (t) => {
    const fixture = createFixture(t)

    fs.cpSync(
        fixture.lessonDirectory,
        path.join(fixture.root, 'api-testing', 'copy'),
        { recursive: true }
    )

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('duplicate lesson id')
        )
    )
})

test('rejects duplicate lesson ordering', (t) => {
    const fixture = createFixture(t)

    const secondDirectory = path.join(
        fixture.root,
        'api-testing',
        'second-lesson'
    )

    fs.cpSync(
        fixture.lessonDirectory,
        secondDirectory,
        { recursive: true }
    )

    fixture.writeJson(
        path.join(secondDirectory, 'metadata.json'),
        {
            ...fixture.metadata,
            id: 'second-lesson',
        }
    )

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('duplicate lesson order')
        )
    )
})