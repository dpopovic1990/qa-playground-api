import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const defaultContentRoot = fileURLToPath(
    new URL('../src/content/learning/', import.meta.url)
)

const difficulties = [
    'beginner',
    'intermediate',
    'advanced',
]

const requiredMarkdownFiles = [
    'lesson.md',
    'solution.md',
]

function isObject(value) {
    return (
        value !== null &&
        typeof value === 'object' &&
        !Array.isArray(value)
    )
}

function isNonEmptyString(value) {
    return (
        typeof value === 'string' &&
        value.trim().length > 0
    )
}

function isPositiveInteger(value) {
    return Number.isInteger(value) && value > 0
}

function isStringArray(value) {
    return (
        Array.isArray(value) &&
        value.every(isNonEmptyString)
    )
}

function isValidId(value) {
    return (
        typeof value === 'string' &&
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
    )
}

function readJson(filePath, errors) {
    try {
        return JSON.parse(
            fs.readFileSync(filePath, 'utf8')
        )
    } catch (error) {
        errors.push(
            `${filePath}: ${error.message}`
        )

        return undefined
    }
}

function findMetadataFiles(directory) {
    const files = []

    for (const entry of fs.readdirSync(directory, {
        withFileTypes: true,
    })) {
        const fullPath = path.join(
            directory,
            entry.name
        )

        if (entry.isDirectory()) {
            files.push(
                ...findMetadataFiles(fullPath)
            )
        } else if (entry.name === 'metadata.json') {
            files.push(fullPath)
        }
    }

    return files
}

function validateCommonFields(item, label, errors) {
    if (!isValidId(item.id)) {
        errors.push(`${label}: invalid id`)
    }

    for (const field of ['title', 'description']) {
        if (!isNonEmptyString(item[field])) {
            errors.push(
                `${label}: ${field} must be a non-empty string`
            )
        }
    }

    if (!difficulties.includes(item.difficulty)) {
        errors.push(`${label}: invalid difficulty`)
    }

    if (!isPositiveInteger(item.order)) {
        errors.push(`${label}: invalid order`)
    }
}

function validateContentItems(
    items,
    directory,
    label,
    errors,
    collectionName,
    itemName
) {
    if (!Array.isArray(items) || items.length === 0) {
        errors.push(
            `${label}: ${collectionName} must be a non-empty array`
        )
        return
    }

    const itemIds = new Set()
    const itemOrders = new Set()
    const expectedFiles = new Set()

    const contentDirectory = path.join(
        directory,
        collectionName
    )

    for (const item of items) {
        if (!isObject(item)) {
            errors.push(
                `${label}: invalid ${itemName} object`
            )
            continue
        }

        const itemLabel =
            `${label}, ${itemName} ${item.id}`

        const validId = isValidId(item.id)

        if (!validId) {
            errors.push(
                `${itemLabel}: invalid ${itemName} id`
            )
        }

        if (!isNonEmptyString(item.title)) {
            errors.push(
                `${itemLabel}: ${itemName} title must be a non-empty string`
            )
        }

        if (!isPositiveInteger(item.order)) {
            errors.push(
                `${itemLabel}: invalid ${itemName} order`
            )
        }

        if (itemIds.has(item.id)) {
            errors.push(
                `${itemLabel}: duplicate ${itemName} id`
            )
        }

        if (itemOrders.has(item.order)) {
            errors.push(
                `${itemLabel}: duplicate ${itemName} order`
            )
        }

        itemIds.add(item.id)
        itemOrders.add(item.order)

        if (!validId) {
            continue
        }

        const fileName = `${item.id}.md`

        expectedFiles.add(fileName)

        const filePath = path.join(
            contentDirectory,
            fileName
        )

        if (!fs.existsSync(filePath)) {
            errors.push(
                `${itemLabel}: missing ${itemName} file ${fileName}`
            )
            continue
        }

        if (!fs.statSync(filePath).isFile()) {
            errors.push(
                `${itemLabel}: ${itemName} content is not a file`
            )
            continue
        }

        const content = fs.readFileSync(
            filePath,
            'utf8'
        )

        if (!content.trim()) {
            errors.push(
                `${itemLabel}: empty ${itemName} content`
            )
        }
    }

    if (
        !fs.existsSync(contentDirectory) ||
        !fs.statSync(contentDirectory).isDirectory()
    ) {
        errors.push(
            `${label}: missing ${collectionName} directory`
        )
        return
    }

    for (const entry of fs.readdirSync(
        contentDirectory,
        { withFileTypes: true }
    )) {
        if (
            entry.isFile() &&
            entry.name.endsWith('.md') &&
            !expectedFiles.has(entry.name)
        ) {
            errors.push(
                `${label}: orphan ${itemName} file ${entry.name}`
            )
        }
    }
}

function validateTasks(
    lesson,
    directory,
    label,
    errors
) {
    validateContentItems(
        lesson.tasks,
        directory,
        label,
        errors,
        'tasks',
        'task'
    )
}


function validateHints(
    lesson,
    directory,
    label,
    errors
) {
    validateContentItems(
        lesson.hints,
        directory,
        label,
        errors,
        'hints',
        'hint'
    )
}

function validateReflection(
    lesson,
    directory,
    label,
    errors
) {
    validateContentItems(
        lesson.reflection,
        directory,
        label,
        errors,
        'reflection',
        'reflection question'
    )

    if (!Array.isArray(lesson.reflection)) {
        return
    }

    for (const question of lesson.reflection) {
        if (!isObject(question)) {
            continue
        }

        if (!isNonEmptyString(question.question)) {
            errors.push(
                `${label}, reflection question ${question.id}: question must be a non-empty string`
            )
        }
    }
}

export function validateLearningContent(
    contentRoot = defaultContentRoot
) {
    const errors = []
    const pathIds = new Set()
    const pathOrders = new Set()
    const lessonIds = new Set()
    const lessonOrders = new Set()

    const paths = readJson(
        path.join(contentRoot, 'paths.json'),
        errors
    )

    if (!Array.isArray(paths) || paths.length === 0) {
        errors.push(
            'paths.json must contain a non-empty array'
        )

        return errors
    }

    for (const learningPath of paths) {
        if (!isObject(learningPath)) {
            errors.push('Invalid learning path object')
            continue
        }

        const label = `Path ${learningPath.id}`

        validateCommonFields(
            learningPath,
            label,
            errors
        )

        if (pathIds.has(learningPath.id)) {
            errors.push(`${label}: duplicate path id`)
        }

        if (pathOrders.has(learningPath.order)) {
            errors.push(`${label}: duplicate path order`)
        }

        pathIds.add(learningPath.id)
        pathOrders.add(learningPath.order)
    }

    const metadataFiles =
        findMetadataFiles(contentRoot)

    if (metadataFiles.length === 0) {
        errors.push('No learning lessons found')
    }

    for (const metadataFile of metadataFiles) {
        const lesson = readJson(metadataFile, errors)

        if (!isObject(lesson)) {
            errors.push(
                `${metadataFile}: invalid lesson metadata`
            )
            continue
        }

        const label = `Lesson ${lesson.id}`

        validateCommonFields(lesson, label, errors)

        if (!pathIds.has(lesson.pathId)) {
            errors.push(
                `${label}: unknown pathId ${lesson.pathId}`
            )
        }

        const lessonKey =
            `${lesson.pathId}/${lesson.id}`

        if (lessonIds.has(lessonKey)) {
            errors.push(`${label}: duplicate lesson id`)
        }

        lessonIds.add(lessonKey)

        const orderKey =
            `${lesson.pathId}/${lesson.order}`

        if (lessonOrders.has(orderKey)) {
            errors.push(`${label}: duplicate lesson order`)
        }

        lessonOrders.add(orderKey)

        if (!isPositiveInteger(lesson.estimatedMinutes)) {
            errors.push(
                `${label}: invalid estimatedMinutes`
            )
        }

        for (const field of [
            'tags',
            'prerequisites',
            'objectives',
        ]) {
            if (!isStringArray(lesson[field])) {
                errors.push(
                    `${label}: ${field} must be an array of non-empty strings`
                )
            }
        }

        if (
            Array.isArray(lesson.objectives) &&
            lesson.objectives.length === 0
        ) {
            errors.push(
                `${label}: at least one objective is required`
            )
        }

        const directory = path.dirname(metadataFile)

        validateTasks(
            lesson,
            directory,
            label,
            errors
        )

        validateHints(
            lesson,
            directory,
            label,
            errors
        )

        validateReflection(
            lesson,
            directory,
            label,
            errors
        )

        const relativeDirectory = path.relative(
            contentRoot,
            directory
        )

        const expectedDirectory = path.join(
            String(lesson.pathId),
            String(lesson.id)
        )

        if (relativeDirectory !== expectedDirectory) {
            errors.push(
                `${label}: directory does not match pathId and id`
            )
        }

        for (const file of requiredMarkdownFiles) {
            const filePath = path.join(directory, file)

            if (!fs.existsSync(filePath)) {
                errors.push(
                    `${label}: missing ${file}`
                )
                continue
            }

            if (!fs.statSync(filePath).isFile()) {
                errors.push(
                    `${label}: ${file} is not a file`
                )
                continue
            }

            const content = fs.readFileSync(
                filePath,
                'utf8'
            )

            if (!content.trim()) {
                errors.push(
                    `${label}: empty ${file}`
                )
            }
        }
    }

    return errors
}