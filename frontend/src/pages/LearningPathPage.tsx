import { Link, useParams } from 'react-router-dom'

import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    Clock,
} from 'lucide-react'

import PageHeader from '../components/ui/PageHeader'
import DifficultyBadge from '../components/learning/DifficultyBadge'
import NotFoundPage from './NotFoundPage'

import {
    getLearningPathById,
} from '../services/learningContent.service'

export default function LearningPathPage() {
    const { pathId } = useParams()

    const path = getLearningPathById(pathId ?? '')

    if (!path) {
        return <NotFoundPage />
    }

    const totalMinutes = path.lessons.reduce(
        (total, lesson) => total + lesson.estimatedMinutes,
        0
    )

    return (
        <div>

            <Link
                to="/learning"
                className="mb-6 inline-flex items-center gap-2
                   text-sm text-teal-400 hover:text-teal-300"
            >
                <ArrowLeft size={17} aria-hidden="true" />
                Back to learning paths
            </Link>

            <PageHeader
                eyebrow="Learning path"
                title={path.title}
                description={path.description}
            />

            <div className="mb-8 flex flex-wrap items-center
                      gap-5 text-sm text-slate-400">

                <DifficultyBadge difficulty={path.difficulty} />

                <span className="flex items-center gap-2">
                    <BookOpen size={17} aria-hidden="true" />
                    {path.lessons.length} learning sessions
                </span>

                <span className="flex items-center gap-2">
                    <Clock size={17} aria-hidden="true" />
                    {totalMinutes} min
                </span>

            </div>

            <section
                aria-label="Learning sessions"
                className="space-y-4"
            >
                {path.lessons.length === 0 ? (
                    <div className="rounded-xl border
                          border-slate-800 bg-[#141f30] p-6">

                        <h2 className="mb-2 font-semibold text-white">
                            Coming soon
                        </h2>

                        <p className="text-sm text-slate-400">
                            Learning sessions for this path are
                            currently in development.
                        </p>

                    </div>
                ) : (
                    path.lessons.map((lesson) => (
                        <Link
                            key={lesson.id}
                            to={`/learning/${path.id}/${lesson.id}`}
                            className="group flex items-start gap-4
                         rounded-xl border border-slate-800
                         bg-[#141f30] p-5
                         hover:border-teal-500/50
                         focus-visible:outline-2
                         focus-visible:outline-teal-400"
                        >
                            <div className="rounded-lg bg-teal-400/10
                              p-3 text-teal-400">
                                {String(lesson.order).padStart(2, '0')}
                            </div>

                            <div className="min-w-0 flex-1">

                                <h2 className="mb-2 text-lg font-semibold
                               text-white">
                                    {lesson.title}
                                </h2>

                                <p className="mb-4 text-sm leading-relaxed
                              text-slate-400">
                                    {lesson.description}
                                </p>

                                <div className="flex flex-wrap items-center
                                gap-4 text-xs text-slate-400">

                                    <DifficultyBadge
                                        difficulty={lesson.difficulty}
                                    />

                                    <span className="flex items-center gap-2">
                                        <Clock size={15} aria-hidden="true" />
                                        {lesson.estimatedMinutes} min
                                    </span>

                                </div>

                            </div>

                            <ArrowRight
                                size={20}
                                aria-hidden="true"
                                className="mt-2 shrink-0 text-slate-500
                           group-hover:text-teal-400"
                            />

                        </Link>
                    ))
                )}
            </section>

        </div>
    )
}