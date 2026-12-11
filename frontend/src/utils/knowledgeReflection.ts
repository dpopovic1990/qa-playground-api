import type {
    ReflectionQuestionMetadata,
    ReflectionAnswers,
} from '../types/learning'

export interface ReflectionProgress {
    answeredCount: number
    totalQuestions: number
    percentage: number
    allAnswered: boolean
}

export function hasReflectionAnswer(
    answer: string | undefined
): boolean {
    return typeof answer === 'string'
        && answer.trim().length > 0
}

export function getReflectionProgress(
    questions: readonly ReflectionQuestionMetadata[],
    answers: ReflectionAnswers
): ReflectionProgress {
    const totalQuestions = questions.length

    const answeredCount = questions.filter(
        (question) =>
            hasReflectionAnswer(answers[question.id])
    ).length

    const percentage = totalQuestions > 0
        ? Math.round(
            answeredCount / totalQuestions * 100
        )
        : 0

    return {
        answeredCount,
        totalQuestions,
        percentage,
        allAnswered:
            totalQuestions > 0 &&
            answeredCount === totalQuestions,
    }
}

export function formatReflectionSummary(
    lessonTitle: string,
    questions: readonly ReflectionQuestionMetadata[],
    answers: ReflectionAnswers
): string {
    const orderedQuestions = [...questions].sort(
        (a, b) => a.order - b.order
    )

    return [
        `# Knowledge Reflection: ${lessonTitle}`,

        ...orderedQuestions.map((question) => {
            const answer = answers[question.id]

            return [
                `## ${question.title}`,
                question.question,
                hasReflectionAnswer(answer)
                    ? answer.trim()
                    : 'Not answered.',
            ].join('\n\n')
        }),
    ].join('\n\n')
}