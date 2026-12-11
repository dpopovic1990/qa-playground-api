import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import {
    ArrowLeft,
    ArrowRight,
    Clock,
    BookOpen,
    Eye,
} from 'lucide-react'

import PageHeader from '../components/ui/PageHeader'
import MarkdownRenderer from '../components/learning/MarkdownRenderer'
import DifficultyBadge from '../components/learning/DifficultyBadge'
import LessonOverview from '../components/learning/LessonOverview'
import NotFoundPage from './NotFoundPage'
import TaskChecklist from '../components/learning/TaskChecklist'
import ProgressiveHints from '../components/learning/ProgressiveHints'
import LessonNavigation from '../components/learning/LessonNavigation'
import KnowledgeReflection from '../components/learning/KnowledgeReflection'

import type {
    LearningLesson,
    ReflectionAnswers,
} from '../types/learning'

import type {
    TaskInvestigationNotes,
    InvestigationNoteField,
} from '../types/investigation'

import type {
    LessonNavigationData,
} from '../utils/lessonNavigation'

import {
    createEmptyInvestigationNotes,
} from '../utils/investigationNotes'

import {
    getLessonNavigation,
} from '../utils/lessonNavigation'

import {
    getLearningPathById,
    getLessonById,
} from '../services/learningContent.service'

type LessonSection =
    | 'overview'
    | 'lesson'
    | 'tasks'
    | 'hints'
    | 'solution'
    | 'reflection'

const sections: {
    id: LessonSection
    label: string
}[] = [
        { id: 'overview', label: 'Overview' },
        { id: 'lesson', label: 'Lesson' },
        { id: 'tasks', label: 'Tasks' },
        { id: 'hints', label: 'Hints' },
        { id: 'solution', label: 'Solution' },
        { id: 'reflection', label: 'Reflection' },
    ]

interface LessonViewerProps {
    lesson: LearningLesson
    pathTitle: string
    navigation: LessonNavigationData
}

function LessonViewer({
    lesson,
    pathTitle,
    navigation,
}: LessonViewerProps) {
    const [activeSection, setActiveSection] =
        useState<LessonSection>('overview')

    const [solutionRevealed, setSolutionRevealed] =
        useState(false)

    const [completedTaskIds, setCompletedTaskIds] =
        useState<string[]>([])

    const [revealedHintIds, setRevealedHintIds] =
        useState<string[]>([])

    const [investigationNotes, setInvestigationNotes] =
        useState<TaskInvestigationNotes>({})

    const [reflectionAnswers, setReflectionAnswers] =
        useState<ReflectionAnswers>({})

    const [revealedReferenceIds, setRevealedReferenceIds] =
        useState<string[]>([])

    function toggleTaskCompletion(taskId: string) {
        setCompletedTaskIds((current) =>
            current.includes(taskId)
                ? current.filter((id) => id !== taskId)
                : [...current, taskId]
        )
    }

    function revealHint(hintId: string) {
        setRevealedHintIds((current) => {
            const nextHint = lesson.investigationHints.find(
                (hint) => !current.includes(hint.id)
            )

            if (nextHint?.id !== hintId) {
                return current
            }

            return [...current, hintId]
        })
    }

    function updateInvestigationNotes(
        taskId: string,
        field: InvestigationNoteField,
        value: string
    ) {
        setInvestigationNotes((current) => {
            const currentNotes =
                current[taskId]
                ?? createEmptyInvestigationNotes()

            return {
                ...current,

                [taskId]: {
                    ...currentNotes,
                    [field]: value,
                },
            }
        })
    }

    function updateReflectionAnswer(
        questionId: string,
        answer: string
    ) {
        setReflectionAnswers((current) => ({
            ...current,
            [questionId]: answer,
        }))
    }

    function toggleReferenceExplanation(
        questionId: string
    ) {
        setRevealedReferenceIds((current) =>
            current.includes(questionId)
                ? current.filter(
                    (id) => id !== questionId
                )
                : [...current, questionId]
        )
    }

    return (
        <div>

            <Link
                to={`/learning/${lesson.pathId}`}
                className="mb-6 inline-flex items-center gap-2
                    text-sm text-teal-400 hover:text-teal-300"
            >
                <ArrowLeft size={17} aria-hidden="true" />
                Back to learning path
            </Link>

            <PageHeader
                eyebrow={`${pathTitle} / Lesson ${navigation.currentPosition}`}
                title={lesson.title}
                description={lesson.description}
            />

            <div className="mb-5 flex flex-wrap items-center
                gap-4 text-sm text-slate-400">

                <DifficultyBadge
                    difficulty={lesson.difficulty}
                />

                <span className="flex items-center gap-2">
                    <Clock size={17} aria-hidden="true" />
                    {lesson.estimatedMinutes} min
                </span>

                <span className="flex items-center gap-2">
                    <BookOpen size={17} aria-hidden="true" />
                    Guided learning
                </span>

            </div>

            <div className="mb-8 flex flex-wrap gap-2">
                {lesson.tags.map((tag) => (
                    <span
                        key={tag}
                        className="rounded-md bg-slate-800
                            px-3 py-1 text-xs text-slate-300"
                    >
                        {tag}
                    </span>
                ))}
            </div>

            <nav
                aria-label="Lesson sections"
                className="mb-6 flex flex-wrap gap-2
                    border-b border-slate-800 pb-3"
            >
                {sections.map((section) => (
                    <button
                        key={section.id}
                        type="button"
                        aria-pressed={activeSection === section.id}
                        onClick={() => setActiveSection(section.id)}
                        className={`rounded-lg px-4 py-2.5
                            text-sm font-medium
                            transition-colors
                            focus-visible:outline-2
                            focus-visible:outline-teal-400 ${activeSection === section.id
                                ? 'bg-teal-400/10 text-teal-400'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                    >
                        {section.label}
                    </button>
                ))}
            </nav>

            <section
                aria-label={`${activeSection} content`}
                className="min-w-0 rounded-xl border
                    border-slate-800 bg-[#141f30]
                    p-5 sm:p-8"
            >
                {activeSection === 'overview' ? (
                    <LessonOverview
                        lesson={lesson}
                        onStart={() => setActiveSection('lesson')}
                    />
                ) : activeSection === 'tasks' ? (
                    <TaskChecklist
                        tasks={lesson.practicalTasks}
                        completedTaskIds={completedTaskIds}
                        investigationNotes={investigationNotes}
                        onToggleTask={toggleTaskCompletion}
                        onNotesChange={updateInvestigationNotes}
                    />
                ) : activeSection === 'hints' ? (
                    <ProgressiveHints
                        hints={lesson.investigationHints}
                        revealedHintIds={revealedHintIds}
                        onRevealHint={revealHint}
                    />
                ) : activeSection === 'reflection' ? (
                    <KnowledgeReflection
                        lessonTitle={lesson.title}
                        questions={lesson.reflectionQuestions}
                        answers={reflectionAnswers}
                        revealedReferenceIds={revealedReferenceIds}
                        onAnswerChange={updateReflectionAnswer}
                        onToggleReference={toggleReferenceExplanation}
                    />
                ) : activeSection === 'solution' &&
                    !solutionRevealed ? (
                    <div className="py-8 text-center">

                        <Eye
                            size={32}
                            aria-hidden="true"
                            className="mx-auto mb-4 text-teal-400"
                        />

                        <h2 className="mb-3 text-xl font-semibold
                            text-white">
                            Ready to review the solution?
                        </h2>

                        <p className="mx-auto mb-6 max-w-lg
                            text-sm leading-relaxed
                            text-slate-400">
                            Try completing the practical exercises
                            independently before reviewing the
                            solution. The goal is to develop your
                            investigation and analytical skills.
                        </p>

                        <button
                            type="button"
                            onClick={() => setSolutionRevealed(true)}
                            className="rounded-lg bg-teal-400
                                px-5 py-3 text-sm font-semibold
                                text-slate-950 hover:bg-teal-300
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                                focus-visible:outline-teal-400"
                        >
                            Reveal solution
                        </button>

                    </div>
                ) : (
                    <MarkdownRenderer
                        content={lesson.content[activeSection]}
                    />
                )}

                {activeSection === 'lesson' && (
                    <div className="mt-8 border-t
                        border-slate-800 pt-6">

                        <button
                            type="button"
                            onClick={() => setActiveSection('tasks')}
                            className="inline-flex items-center gap-3
                                rounded-lg bg-teal-400 px-5 py-3
                                text-sm font-semibold
                                text-slate-950 hover:bg-teal-300
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                                focus-visible:outline-teal-400"
                        >
                            Continue to practical tasks

                            <ArrowRight
                                size={18}
                                aria-hidden="true"
                            />
                        </button>

                    </div>
                )}

                {activeSection === 'solution' &&
                    solutionRevealed && (
                        <div className="mt-8 border-t
                        border-slate-800 pt-6">

                            <button
                                type="button"
                                onClick={() =>
                                    setActiveSection('reflection')
                                }
                                className="inline-flex items-center gap-3
                                rounded-lg bg-teal-400 px-5 py-3
                                text-sm font-semibold
                                text-slate-950 hover:bg-teal-300
                                focus-visible:outline-2
                                focus-visible:outline-offset-4
                                focus-visible:outline-teal-400"
                            >
                                Continue to knowledge reflection

                                <ArrowRight
                                    size={18}
                                    aria-hidden="true"
                                />
                            </button>

                        </div>
                    )}

            </section>

            <LessonNavigation
                pathId={lesson.pathId}
                pathTitle={pathTitle}
                navigation={navigation}
            />

        </div>
    )
}

export default function LessonPage() {
    const { pathId, lessonId } = useParams()

    const path = getLearningPathById(pathId ?? '')

    const lesson = getLessonById(
        pathId ?? '',
        lessonId ?? ''
    )

    if (!path || !lesson) {
        return <NotFoundPage />
    }

    const navigation = getLessonNavigation(
        path.lessons,
        path.id,
        lesson.id
    )

    if (!navigation) {
        return <NotFoundPage />
    }

    return (
        <LessonViewer
            key={`${path.id}/${lesson.id}`}
            lesson={lesson}
            pathTitle={path.title}
            navigation={navigation}
        />
    )
}