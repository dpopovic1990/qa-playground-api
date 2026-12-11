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
        tasks: [
            {
                id: 'first-task',
                title: 'First Task',
                order: 1,
            },
            {
                id: 'second-task',
                title: 'Second Task',
                order: 2,
            },
        ],
        hints: [
            {
                id: 'first-hint',
                title: 'First Hint',
                order: 1,
            },
            {
                id: 'second-hint',
                title: 'Second Hint',
                order: 2,
            },
        ],
        reflection: [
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
        ],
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
        'solution.md',
    ]) {
        fs.writeFileSync(
            path.join(lessonDirectory, file),
            '# Example content'
        )
    }

    const tasksDirectory = path.join(
        lessonDirectory,
        'tasks'
    )

    fs.mkdirSync(tasksDirectory, {
        recursive: true,
    })

    for (const task of metadata.tasks) {
        fs.writeFileSync(
            path.join(
                tasksDirectory,
                `${task.id}.md`
            ),
            '# Example task content'
        )
    }

    const hintsDirectory = path.join(
        lessonDirectory,
        'hints'
    )

    fs.mkdirSync(hintsDirectory, {
        recursive: true,
    })

    for (const hint of metadata.hints) {
        fs.writeFileSync(
            path.join(
                hintsDirectory,
                `${hint.id}.md`
            ),
            '# Example hint content'
        )
    }

    const reflectionDirectory = path.join(
        lessonDirectory,
        'reflection'
    )

    fs.mkdirSync(reflectionDirectory, {
        recursive: true,
    })

    for (const question of metadata.reflection) {
        fs.writeFileSync(
            path.join(
                reflectionDirectory,
                `${question.id}.md`
            ),
            '# Example reference explanation'
        )
    }

    return {
        root,
        metadata,
        learningPath,
        lessonDirectory,
        metadataFile,
        pathsFile,
        tasksDirectory,
        hintsDirectory,
        reflectionDirectory,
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
            'lesson.md'
        ),
        '   '
    )

    const errors = validateLearningContent(
        fixture.root
    )

    assert.ok(
        errors.some((error) =>
            error.includes('empty lesson.md')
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

test('rejects lessons without tasks', (t) => {
    const fixture = createFixture(t)

    fixture.writeJson(fixture.metadataFile, {
        ...fixture.metadata,
        tasks: [],
    })

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('tasks must be a non-empty array')
        )
    )
})

test('rejects missing tasks metadata', (t) => {
    const fixture = createFixture(t)

    const metadata = { ...fixture.metadata }

    delete metadata.tasks

    fixture.writeJson(
        fixture.metadataFile,
        metadata
    )

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('tasks must be a non-empty array')
        )
    )
})

test('rejects invalid task objects', (t) => {
    const fixture = createFixture(t)

    fixture.writeJson(fixture.metadataFile, {
        ...fixture.metadata,
        tasks: [null],
    })

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('invalid task object')
        )
    )
})

test('rejects duplicate task IDs', (t) => {
    const fixture = createFixture(t)

    fixture.writeJson(fixture.metadataFile, {
        ...fixture.metadata,
        tasks: [
            ...fixture.metadata.tasks,
            {
                ...fixture.metadata.tasks[0],
                order: 3,
            },
        ],
    })

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('duplicate task id')
        )
    )
})

test('rejects duplicate task ordering', (t) => {
    const fixture = createFixture(t)

    fixture.writeJson(fixture.metadataFile, {
        ...fixture.metadata,
        tasks: [
            fixture.metadata.tasks[0],
            {
                ...fixture.metadata.tasks[1],
                order: 1,
            },
        ],
    })

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('duplicate task order')
        )
    )
})

test('rejects invalid task IDs', (t) => {
    const fixture = createFixture(t)

    fixture.writeJson(fixture.metadataFile, {
        ...fixture.metadata,
        tasks: [
            {
                ...fixture.metadata.tasks[0],
                id: 'Invalid Task ID',
            },
            fixture.metadata.tasks[1],
        ],
    })

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('invalid task id')
        )
    )
})

test('rejects empty task titles', (t) => {
    const fixture = createFixture(t)

    fixture.writeJson(fixture.metadataFile, {
        ...fixture.metadata,
        tasks: [
            {
                ...fixture.metadata.tasks[0],
                title: '   ',
            },
            fixture.metadata.tasks[1],
        ],
    })

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes(
                'task title must be a non-empty string'
            )
        )
    )
})

test('rejects invalid task order', (t) => {
    const fixture = createFixture(t)

    fixture.writeJson(fixture.metadataFile, {
        ...fixture.metadata,
        tasks: [
            {
                ...fixture.metadata.tasks[0],
                order: 0,
            },
            fixture.metadata.tasks[1],
        ],
    })

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('invalid task order')
        )
    )
})

test('rejects missing task files', (t) => {
    const fixture = createFixture(t)

    fs.unlinkSync(
        path.join(
            fixture.tasksDirectory,
            'first-task.md'
        )
    )

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes(
                'missing task file first-task.md'
            )
        )
    )
})

test('rejects empty task content', (t) => {
    const fixture = createFixture(t)

    fs.writeFileSync(
        path.join(
            fixture.tasksDirectory,
            'first-task.md'
        ),
        '   '
    )

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('empty task content')
        )
    )
})

test('rejects orphan task files', (t) => {
    const fixture = createFixture(t)

    fs.writeFileSync(
        path.join(
            fixture.tasksDirectory,
            'orphan-task.md'
        ),
        '# Unregistered task'
    )

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes(
                'orphan task file orphan-task.md'
            )
        )
    )
})

test('rejects missing tasks directory', (t) => {
    const fixture = createFixture(t)

    fs.rmSync(fixture.tasksDirectory, {
        recursive: true,
        force: true,
    })

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('missing tasks directory')
        )
    )
})

test('rejects directories used as task files', (t) => {
    const fixture = createFixture(t)

    const taskFile = path.join(
        fixture.tasksDirectory,
        'first-task.md'
    )

    fs.unlinkSync(taskFile)
    fs.mkdirSync(taskFile)

    const errors = validateLearningContent(fixture.root)

    assert.ok(
        errors.some((error) =>
            error.includes('task content is not a file')
        )
    )
})

const hintMetadataCases = [
    {
        name: 'rejects lessons without hints',
        mutate: (metadata) => {
            metadata.hints = []
        },
        expected: 'hints must be a non-empty array',
    },
    {
        name: 'rejects missing hints metadata',
        mutate: (metadata) => {
            delete metadata.hints
        },
        expected: 'hints must be a non-empty array',
    },
    {
        name: 'rejects invalid hint objects',
        mutate: (metadata) => {
            metadata.hints = [null]
        },
        expected: 'invalid hint object',
    },
    {
        name: 'rejects duplicate hint IDs',
        mutate: (metadata) => {
            metadata.hints.push({
                ...metadata.hints[0],
                order: 3,
            })
        },
        expected: 'duplicate hint id',
    },
    {
        name: 'rejects duplicate hint ordering',
        mutate: (metadata) => {
            metadata.hints[1].order = 1
        },
        expected: 'duplicate hint order',
    },
    {
        name: 'rejects invalid hint IDs',
        mutate: (metadata) => {
            metadata.hints[0].id = 'Invalid Hint ID'
        },
        expected: 'invalid hint id',
    },
    {
        name: 'rejects empty hint titles',
        mutate: (metadata) => {
            metadata.hints[0].title = '   '
        },
        expected: 'hint title must be a non-empty string',
    },
    {
        name: 'rejects invalid hint order',
        mutate: (metadata) => {
            metadata.hints[0].order = 0
        },
        expected: 'invalid hint order',
    },
]

for (const scenario of hintMetadataCases) {
    test(scenario.name, (t) => {
        const fixture = createFixture(t)

        const metadata = structuredClone(
            fixture.metadata
        )

        scenario.mutate(metadata)

        fixture.writeJson(
            fixture.metadataFile,
            metadata
        )

        const errors = validateLearningContent(
            fixture.root
        )

        assert.ok(
            errors.some((error) =>
                error.includes(scenario.expected)
            ),
            `Expected validation error: ${scenario.expected}
Actual errors: ${errors.join('\n')}`
        )
    })
}

const hintFileCases = [
    {
        name: 'rejects missing hint files',
        mutate: (fixture) => {
            fs.unlinkSync(
                path.join(
                    fixture.hintsDirectory,
                    'first-hint.md'
                )
            )
        },
        expected: 'missing hint file first-hint.md',
    },
    {
        name: 'rejects empty hint content',
        mutate: (fixture) => {
            fs.writeFileSync(
                path.join(
                    fixture.hintsDirectory,
                    'first-hint.md'
                ),
                '   '
            )
        },
        expected: 'empty hint content',
    },
    {
        name: 'rejects orphan hint files',
        mutate: (fixture) => {
            fs.writeFileSync(
                path.join(
                    fixture.hintsDirectory,
                    'orphan-hint.md'
                ),
                '# Unregistered hint'
            )
        },
        expected: 'orphan hint file orphan-hint.md',
    },
    {
        name: 'rejects missing hints directory',
        mutate: (fixture) => {
            fs.rmSync(fixture.hintsDirectory, {
                recursive: true,
                force: true,
            })
        },
        expected: 'missing hints directory',
    },
    {
        name: 'rejects directories used as hint files',
        mutate: (fixture) => {
            const hintFile = path.join(
                fixture.hintsDirectory,
                'first-hint.md'
            )

            fs.unlinkSync(hintFile)
            fs.mkdirSync(hintFile)
        },
        expected: 'hint content is not a file',
    },
]

for (const scenario of hintFileCases) {
    test(scenario.name, (t) => {
        const fixture = createFixture(t)

        scenario.mutate(fixture)

        const errors = validateLearningContent(
            fixture.root
        )

        assert.ok(
            errors.some((error) =>
                error.includes(scenario.expected)
            ),
            `Expected validation error: ${scenario.expected}
Actual errors: ${errors.join('\n')}`
        )
    })
}

const reflectionMetadataCases = [
    {
        name: 'rejects lessons without reflection questions',
        mutate: (metadata) => {
            metadata.reflection = []
        },
        expected: 'reflection must be a non-empty array',
    },
    {
        name: 'rejects missing reflection metadata',
        mutate: (metadata) => {
            delete metadata.reflection
        },
        expected: 'reflection must be a non-empty array',
    },
    {
        name: 'rejects invalid reflection question objects',
        mutate: (metadata) => {
            metadata.reflection = [null]
        },
        expected: 'invalid reflection question object',
    },
    {
        name: 'rejects duplicate reflection question IDs',
        mutate: (metadata) => {
            metadata.reflection.push({
                ...metadata.reflection[0],
                order: 3,
            })
        },
        expected: 'duplicate reflection question id',
    },
    {
        name: 'rejects duplicate reflection question ordering',
        mutate: (metadata) => {
            metadata.reflection[1].order = 1
        },
        expected: 'duplicate reflection question order',
    },
    {
        name: 'rejects invalid reflection question IDs',
        mutate: (metadata) => {
            metadata.reflection[0].id = 'Invalid ID'
        },
        expected: 'invalid reflection question id',
    },
    {
        name: 'rejects empty reflection question titles',
        mutate: (metadata) => {
            metadata.reflection[0].title = '   '
        },
        expected:
            'reflection question title must be a non-empty string',
    },
    {
        name: 'rejects invalid reflection question order',
        mutate: (metadata) => {
            metadata.reflection[0].order = 0
        },
        expected: 'invalid reflection question order',
    },
    {
        name: 'rejects missing reflection question text',
        mutate: (metadata) => {
            delete metadata.reflection[0].question
        },
        expected: 'question must be a non-empty string',
    },
    {
        name: 'rejects empty reflection question text',
        mutate: (metadata) => {
            metadata.reflection[0].question = '   '
        },
        expected: 'question must be a non-empty string',
    },
    {
        name: 'rejects non-string reflection question text',
        mutate: (metadata) => {
            metadata.reflection[0].question = 123
        },
        expected: 'question must be a non-empty string',
    },
]

for (const scenario of reflectionMetadataCases) {
    test(scenario.name, (t) => {
        const fixture = createFixture(t)

        const metadata = structuredClone(
            fixture.metadata
        )

        scenario.mutate(metadata)

        fixture.writeJson(
            fixture.metadataFile,
            metadata
        )

        const errors = validateLearningContent(
            fixture.root
        )

        assert.ok(
            errors.some((error) =>
                error.includes(scenario.expected)
            ),
            `Expected validation error: ${scenario.expected}
Actual errors: ${errors.join('\n')}`
        )
    })
}

const reflectionFileCases = [
    {
        name: 'rejects missing reflection reference files',
        mutate: (fixture) => {
            fs.unlinkSync(
                path.join(
                    fixture.reflectionDirectory,
                    'first-question.md'
                )
            )
        },
        expected:
            'missing reflection question file first-question.md',
    },
    {
        name: 'rejects empty reflection reference content',
        mutate: (fixture) => {
            fs.writeFileSync(
                path.join(
                    fixture.reflectionDirectory,
                    'first-question.md'
                ),
                '   '
            )
        },
        expected: 'empty reflection question content',
    },
    {
        name: 'rejects orphan reflection reference files',
        mutate: (fixture) => {
            fs.writeFileSync(
                path.join(
                    fixture.reflectionDirectory,
                    'orphan-question.md'
                ),
                '# Unregistered question'
            )
        },
        expected:
            'orphan reflection question file orphan-question.md',
    },
    {
        name: 'rejects missing reflection directory',
        mutate: (fixture) => {
            fs.rmSync(fixture.reflectionDirectory, {
                recursive: true,
                force: true,
            })
        },
        expected: 'missing reflection directory',
    },
    {
        name: 'rejects directories used as reflection files',
        mutate: (fixture) => {
            const file = path.join(
                fixture.reflectionDirectory,
                'first-question.md'
            )

            fs.unlinkSync(file)
            fs.mkdirSync(file)
        },
        expected: 'reflection question content is not a file',
    },
]

for (const scenario of reflectionFileCases) {
    test(scenario.name, (t) => {
        const fixture = createFixture(t)

        scenario.mutate(fixture)

        const errors = validateLearningContent(
            fixture.root
        )

        assert.ok(
            errors.some((error) =>
                error.includes(scenario.expected)
            ),
            `Expected validation error: ${scenario.expected}
Actual errors: ${errors.join('\n')}`
        )
    })
}
