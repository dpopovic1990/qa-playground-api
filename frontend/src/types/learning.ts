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

export interface LearningTaskMetadata {
    id: string
    title: string
    order: number
}

export interface LearningTask extends LearningTaskMetadata {
    content: string
}

export interface LearningHintMetadata {
    id: string
    title: string
    order: number
}

export interface LearningHint extends LearningHintMetadata {
    content: string
}

export interface ReflectionQuestionMetadata {
    id: string
    title: string
    question: string
    order: number
}

export interface ReflectionQuestion
    extends ReflectionQuestionMetadata {
    content: string
}

export type ReflectionAnswers = Record<string, string>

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
    tasks: LearningTaskMetadata[]
    hints: LearningHintMetadata[]
    reflection: ReflectionQuestionMetadata[]
}

export interface LessonContent {
    lesson: string
    solution: string
}

export interface LearningLesson extends LessonMetadata {
    content: LessonContent
    practicalTasks: LearningTask[]
    investigationHints: LearningHint[]
    reflectionQuestions: ReflectionQuestion[]
}

export interface LearningPathWithLessons
    extends LearningPath {
    lessons: LearningLesson[]
}