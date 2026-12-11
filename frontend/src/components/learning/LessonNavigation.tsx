import { Link } from 'react-router-dom'

import {
    ArrowLeft,
    ArrowRight,
    List,
    BookOpen,
} from 'lucide-react'

import type {
    LessonNavigationData,
} from '../../utils/lessonNavigation'

interface LessonNavigationProps {
    pathId: string
    pathTitle: string
    navigation: LessonNavigationData
}

export default function LessonNavigation({
    pathId,
    pathTitle,
    navigation,
}: LessonNavigationProps) {
    const {
        currentPosition,
        totalLessons,
        previousLesson,
        nextLesson,
    } = navigation

    const percentage = totalLessons > 0
        ? Math.round(
            currentPosition / totalLessons * 100
        )
        : 0

    return (
        <nav
            aria-label="Lesson navigation"
            className="mt-8 rounded-xl border
                border-slate-800 bg-[#141f30]
                p-5 sm:p-6"
        >
            <div className="mb-4 flex flex-wrap
                items-center justify-between gap-3">

                <div className="flex items-center gap-2">
                    <BookOpen
                        size={17}
                        aria-hidden="true"
                        className="text-teal-400"
                    />

                    <p className="text-xs font-semibold
                        uppercase tracking-widest
                        text-teal-400">
                        {pathTitle}
                    </p>
                </div>

                <p className="text-sm text-slate-400">
                    Lesson {currentPosition} of {totalLessons}
                </p>

            </div>

            <div
                role="progressbar"
                aria-label="Position within learning path"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percentage}
                aria-valuetext={`Lesson ${currentPosition} of ${totalLessons}`}
                className="h-2 overflow-hidden
                    rounded-full bg-slate-800"
            >
                <div
                    className="h-full rounded-full
                        bg-teal-400 transition-all
                        duration-300
                        motion-reduce:transition-none"
                    style={{ width: `${percentage}%` }}
                />
            </div>

            {(previousLesson || nextLesson) && (
                <div className="mt-6 grid gap-4
                    sm:grid-cols-2">

                    {previousLesson && (
                        <Link
                            to={`/learning/${pathId}/${previousLesson.id}`}
                            className="group min-w-0
                                rounded-xl border
                                border-slate-800
                                bg-[#101a2a] p-5
                                transition-colors
                                hover:border-teal-500/40
                                focus-visible:outline-2
                                focus-visible:outline-teal-400"
                        >
                            <div className="mb-3 flex
                                items-center gap-2
                                text-xs text-slate-400">

                                <ArrowLeft
                                    size={16}
                                    aria-hidden="true"
                                />

                                Previous lesson
                            </div>

                            <p className="font-semibold
                                text-white
                                group-hover:text-teal-300">
                                {previousLesson.title}
                            </p>
                        </Link>
                    )}

                    {nextLesson && (
                        <Link
                            to={`/learning/${pathId}/${nextLesson.id}`}
                            className="group min-w-0
                                rounded-xl border
                                border-teal-500/30
                                bg-teal-400/5 p-5
                                transition-colors
                                hover:border-teal-400/60
                                hover:bg-teal-400/10
                                focus-visible:outline-2
                                focus-visible:outline-teal-400
                                sm:col-start-2"
                        >
                            <div className="mb-3 flex
                                items-center justify-between
                                gap-2 text-xs text-teal-400">

                                Next lesson

                                <ArrowRight
                                    size={16}
                                    aria-hidden="true"
                                />
                            </div>

                            <p className="font-semibold
                                text-white
                                group-hover:text-teal-300">
                                {nextLesson.title}
                            </p>
                        </Link>
                    )}

                </div>
            )}

            {!previousLesson && !nextLesson && (
                <p className="mt-5 text-sm
                    leading-relaxed text-slate-400">
                    This is currently the only available
                    lesson in this learning path.
                </p>
            )}

            <div className="mt-6 flex justify-center
                border-t border-slate-800 pt-5">

                <Link
                    to={`/learning/${pathId}`}
                    className="inline-flex items-center
                        gap-2 text-sm text-slate-400
                        hover:text-teal-300
                        focus-visible:outline-2
                        focus-visible:outline-teal-400"
                >
                    <List
                        size={17}
                        aria-hidden="true"
                    />

                    Back to learning path
                </Link>

            </div>
        </nav>
    )
}