export interface NavigableLesson {
    id: string
    pathId: string
    title: string
    order: number
}

export interface LessonNavigationData {
    currentPosition: number
    totalLessons: number
    previousLesson: NavigableLesson | null
    nextLesson: NavigableLesson | null
}

export function getLessonNavigation(
    lessons: readonly NavigableLesson[],
    pathId: string,
    lessonId: string
): LessonNavigationData | null {
    const orderedLessons = lessons
        .filter((lesson) => lesson.pathId === pathId)
        .sort((a, b) => a.order - b.order)

    const currentIndex = orderedLessons.findIndex(
        (lesson) => lesson.id === lessonId
    )

    if (currentIndex === -1) {
        return null
    }

    return {
        currentPosition: currentIndex + 1,
        totalLessons: orderedLessons.length,
        previousLesson:
            orderedLessons[currentIndex - 1] ?? null,
        nextLesson:
            orderedLessons[currentIndex + 1] ?? null,
    }
}