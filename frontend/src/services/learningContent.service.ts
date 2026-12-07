import pathsData from '../content/learning/paths.json'

import type {
    LearningPath,
    LearningLesson,
    LearningPathWithLessons,
    LessonMetadata,
} from '../types/learning'

const metadataFiles = import.meta.glob<LessonMetadata>(
    '../content/learning/**/metadata.json',
    {
        eager: true,
        import: 'default',
    }
)

const markdownFiles = import.meta.glob<string>(
    '../content/learning/**/*.md',
    {
        eager: true,
        query: '?raw',
        import: 'default',
    }
)

const learningPaths = pathsData as LearningPath[]

function getMarkdownContent(filePath: string): string {
    const content = markdownFiles[filePath]

    if (typeof content !== 'string') {
        throw new Error(
            `Missing learning content file: ${filePath}`
        )
    }

    return content
}

function loadLessons(): LearningLesson[] {
    return Object.entries(metadataFiles)
        .map(([filePath, metadata]) => {
            const directory = filePath.replace(
                /\/metadata\.json$/,
                ''
            )

            return {
                ...metadata,
                content: {
                    lesson: getMarkdownContent(
                        `${directory}/lesson.md`
                    ),
                    tasks: getMarkdownContent(
                        `${directory}/tasks.md`
                    ),
                    hints: getMarkdownContent(
                        `${directory}/hints.md`
                    ),
                    solution: getMarkdownContent(
                        `${directory}/solution.md`
                    ),
                },
            }
        })
        .sort((a, b) => a.order - b.order)
}

const lessons = loadLessons()

export function getLearningPaths(): LearningPath[] {
    return [...learningPaths].sort(
        (a, b) => a.order - b.order
    )
}

export function getLessons(): LearningLesson[] {
    return [...lessons]
}

export function getLessonsByPath(
    pathId: string
): LearningLesson[] {
    return lessons.filter(
        (lesson) => lesson.pathId === pathId
    )
}

export function getLearningPathById(
    pathId: string
): LearningPathWithLessons | undefined {
    const path = learningPaths.find(
        (item) => item.id === pathId
    )

    if (!path) {
        return undefined
    }

    return {
        ...path,
        lessons: getLessonsByPath(pathId),
    }
}

export function getLessonById(
    pathId: string,
    lessonId: string
): LearningLesson | undefined {
    return lessons.find(
        (lesson) =>
            lesson.pathId === pathId &&
            lesson.id === lessonId
    )
}