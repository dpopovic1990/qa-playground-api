import test from 'node:test'
import assert from 'node:assert/strict'

import {
    getLessonNavigation,
} from '../src/utils/lessonNavigation.ts'

function createLessons() {
    return [
        {
            id: 'first-lesson',
            pathId: 'api-testing',
            title: 'First Lesson',
            order: 1,
        },
        {
            id: 'second-lesson',
            pathId: 'api-testing',
            title: 'Second Lesson',
            order: 2,
        },
        {
            id: 'third-lesson',
            pathId: 'api-testing',
            title: 'Third Lesson',
            order: 3,
        },
    ]
}

// Navigation boundaries

test('returns no previous or next lesson for a single lesson', () => {
    const lessons = createLessons().slice(0, 1)

    const navigation = getLessonNavigation(
        lessons,
        'api-testing',
        'first-lesson'
    )

    assert.deepEqual(navigation, {
        currentPosition: 1,
        totalLessons: 1,
        previousLesson: null,
        nextLesson: null,
    })
})

test('returns only the next lesson for the first lesson', () => {
    const lessons = createLessons()

    const navigation = getLessonNavigation(
        lessons,
        'api-testing',
        'first-lesson'
    )

    assert.equal(navigation.previousLesson, null)

    assert.deepEqual(
        navigation.nextLesson,
        lessons[1]
    )
})

test('returns previous and next lessons for a middle lesson', () => {
    const lessons = createLessons()

    const navigation = getLessonNavigation(
        lessons,
        'api-testing',
        'second-lesson'
    )

    assert.deepEqual(
        navigation.previousLesson,
        lessons[0]
    )

    assert.deepEqual(
        navigation.nextLesson,
        lessons[2]
    )
})

test('returns only the previous lesson for the last lesson', () => {
    const lessons = createLessons()

    const navigation = getLessonNavigation(
        lessons,
        'api-testing',
        'third-lesson'
    )

    assert.deepEqual(
        navigation.previousLesson,
        lessons[1]
    )

    assert.equal(navigation.nextLesson, null)
})

// Unknown or unavailable content

test('returns null for an unknown lesson ID', () => {
    const navigation = getLessonNavigation(
        createLessons(),
        'api-testing',
        'unknown-lesson'
    )

    assert.equal(navigation, null)
})

test('returns null for an empty lesson collection', () => {
    const navigation = getLessonNavigation(
        [],
        'api-testing',
        'first-lesson'
    )

    assert.equal(navigation, null)
})

// Ordering and position

test('sorts unsorted lessons by metadata order', () => {
    const lessons = createLessons()

    const unsortedLessons = [
        lessons[2],
        lessons[0],
        lessons[1],
    ]

    const navigation = getLessonNavigation(
        unsortedLessons,
        'api-testing',
        'second-lesson'
    )

    assert.equal(navigation.currentPosition, 2)

    assert.deepEqual(
        navigation.previousLesson,
        lessons[0]
    )

    assert.deepEqual(
        navigation.nextLesson,
        lessons[2]
    )
})

test('supports non-consecutive lesson order values', () => {
    const lessons = createLessons().map(
        (lesson, index) => ({
            ...lesson,
            order: (index + 1) * 10,
        })
    )

    const navigation = getLessonNavigation(
        lessons,
        'api-testing',
        'second-lesson'
    )

    assert.equal(navigation.currentPosition, 2)

    assert.equal(
        navigation.previousLesson.order,
        10
    )

    assert.equal(
        navigation.nextLesson.order,
        30
    )
})

test('returns the correct current lesson position', () => {
    const lessons = createLessons()

    for (let index = 0; index < lessons.length; index++) {
        const navigation = getLessonNavigation(
            lessons,
            'api-testing',
            lessons[index].id
        )

        assert.equal(
            navigation.currentPosition,
            index + 1
        )
    }
})

test('returns the correct total lesson count', () => {
    const navigation = getLessonNavigation(
        createLessons(),
        'api-testing',
        'second-lesson'
    )

    assert.equal(navigation.totalLessons, 3)
})

// Input immutability

test('does not mutate the original lesson collection', () => {
    const lessons = createLessons().reverse()

    const original = structuredClone(lessons)

    getLessonNavigation(
        lessons,
        'api-testing',
        'second-lesson'
    )

    assert.deepEqual(lessons, original)
})

// Learning path isolation

test('does not navigate across different learning paths', () => {
    const lessons = [
        ...createLessons(),
        {
            id: 'first-lesson',
            pathId: 'database-testing',
            title: 'Database Fundamentals',
            order: 1,
        },
        {
            id: 'database-lesson',
            pathId: 'database-testing',
            title: 'Database Queries',
            order: 2,
        },
    ]

    const navigation = getLessonNavigation(
        lessons,
        'api-testing',
        'third-lesson'
    )

    assert.equal(navigation.totalLessons, 3)

    assert.equal(
        navigation.previousLesson.id,
        'second-lesson'
    )

    assert.equal(
        navigation.previousLesson.pathId,
        'api-testing'
    )

    assert.equal(navigation.nextLesson, null)

    const unknownPathNavigation = getLessonNavigation(
        lessons,
        'unknown-path',
        'first-lesson'
    )

    assert.equal(unknownPathNavigation, null)

    const databaseNavigation = getLessonNavigation(
        lessons,
        'database-testing',
        'first-lesson'
    )

    assert.equal(databaseNavigation.totalLessons, 2)

    assert.equal(
        databaseNavigation.nextLesson.id,
        'database-lesson'
    )
})