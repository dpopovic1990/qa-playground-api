import {
    CheckCircle,
    BookOpen,
    ArrowRight,
} from 'lucide-react'

import type { LearningLesson } from '../../types/learning'

interface LessonOverviewProps {
    lesson: LearningLesson
    onStart: () => void
}

export default function LessonOverview({
    lesson,
    onStart,
}: LessonOverviewProps) {
    return (
        <div className="space-y-8">

            <section>
                <h2 className="mb-5 text-xl font-semibold text-white">
                    Learning objectives
                </h2>

                <ul className="space-y-4">
                    {lesson.objectives.map((objective) => (
                        <li
                            key={objective}
                            className="flex items-start gap-3"
                        >
                            <CheckCircle
                                size={19}
                                aria-hidden="true"
                                className="mt-1 shrink-0 text-teal-400"
                            />

                            <span className="text-sm leading-relaxed
                               text-slate-300">
                                {objective}
                            </span>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="border-t border-slate-800 pt-8">

                <h2 className="mb-5 text-xl font-semibold text-white">
                    Prerequisites
                </h2>

                <ul className="space-y-4">
                    {lesson.prerequisites.map((prerequisite) => (
                        <li
                            key={prerequisite}
                            className="flex items-start gap-3"
                        >
                            <BookOpen
                                size={18}
                                aria-hidden="true"
                                className="mt-1 shrink-0 text-slate-400"
                            />

                            <span className="text-sm leading-relaxed
                               text-slate-300">
                                {prerequisite}
                            </span>
                        </li>
                    ))}
                </ul>

            </section>

            <div className="border-t border-slate-800 pt-6">

                <button
                    type="button"
                    onClick={onStart}
                    className="inline-flex items-center gap-3
                     rounded-lg bg-teal-400 px-5 py-3
                     text-sm font-semibold text-slate-950
                     hover:bg-teal-300
                     focus-visible:outline-2
                     focus-visible:outline-offset-4
                     focus-visible:outline-teal-400"
                >
                    Start learning

                    <ArrowRight
                        size={18}
                        aria-hidden="true"
                    />
                </button>

            </div>
        </div>
    )
}