export type Difficulty =
    | 'beginner'
    | 'intermediate'
    | 'advanced'

export interface LearningPath {
    id: string
    title: string
    description: string
    difficulty: Difficulty
    order: number
}

export interface LessonMetadata {
    id: string
    pathId: string
    title: string
    description: string
    difficulty: Difficulty
    estimatedMinutes: number
    order: number
    tags: string[]
    prerequisites: string[]
    objectives: string[]
}

export interface LessonContent {
    lesson: string
    tasks: string
    hints: string
    solution: string
}

export interface LearningLesson extends LessonMetadata {
    content: LessonContent
}

export interface LearningPathWithLessons
    extends LearningPath {
    lessons: LearningLesson[]
}