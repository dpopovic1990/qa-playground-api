import { Link } from 'react-router-dom'

import {
    BookOpen,
    Clock,
    ArrowRight,
} from 'lucide-react'

import PageHeader from '../components/ui/PageHeader'
import DifficultyBadge from '../components/learning/DifficultyBadge'

import {
    getLearningPaths,
    getLessonsByPath,
} from '../services/learningContent.service'

export default function LearningPathsPage() {
    const paths = getLearningPaths()

    return (
        <div>

            <PageHeader
                eyebrow="Guided learning"
                title="Learning Paths"
                description="Develop practical technical QA skills
                     through structured learning sessions
                     and hands-on investigation."
            />

            <section
                aria-label="Available learning paths"
                className="grid gap-5 md:grid-cols-2"
            >
                {paths.map((path) => {
                    const lessons = getLessonsByPath(path.id)

                    const totalMinutes = lessons.reduce(
                        (total, lesson) =>
                            total + lesson.estimatedMinutes,
                        0
                    )

                    return (
                        <article
                            key={path.id}
                            className="flex flex-col rounded-xl
                         border border-slate-800
                         bg-[#141f30] p-6"
                        >
                            <div className="mb-5 flex items-center
                              justify-between">

                                <div className="rounded-lg
                                bg-teal-400/10 p-3">
                                    <BookOpen
                                        size={24}
                                        className="text-teal-400"
                                        aria-hidden="true"
                                    />
                                </div>

                                <DifficultyBadge
                                    difficulty={path.difficulty}
                                />

                            </div>

                            <h2 className="mb-3 text-xl
                             font-semibold text-white">
                                {path.title}
                            </h2>

                            <p className="mb-6 text-sm
                            leading-relaxed text-slate-400">
                                {path.description}
                            </p>

                            {lessons.length > 0 ? (
                                <>
                                    <div className="mb-4 flex flex-wrap
                                  gap-4 text-sm text-slate-400">

                                        <span className="flex items-center gap-2">
                                            <BookOpen
                                                size={16}
                                                aria-hidden="true"
                                            />

                                            {lessons.length}
                                            {' '}
                                            {lessons.length === 1
                                                ? 'lesson'
                                                : 'lessons'}
                                        </span>

                                        <span className="flex items-center gap-2">
                                            <Clock size={16} aria-hidden="true" />
                                            {totalMinutes} min
                                        </span>

                                    </div>

                                    <div className="mb-5 space-y-2
                                  border-t border-slate-800 pt-4">

                                        {lessons.map((lesson) => (
                                            <Link
                                                key={lesson.id}
                                                to={`/learning/${path.id}/${lesson.id}`}
                                                className="flex items-center
                                   justify-between gap-3
                                   rounded-lg bg-slate-900/50
                                   p-3 text-sm text-slate-200
                                   hover:text-teal-400
                                   focus-visible:outline-2
                                   focus-visible:outline-teal-400"
                                            >
                                                {lesson.title}

                                                <ArrowRight
                                                    size={16}
                                                    aria-hidden="true"
                                                    className="shrink-0"
                                                />

                                            </Link>
                                        ))}

                                    </div>

                                    <Link
                                        to={`/learning/${path.id}`}
                                        className="mt-auto inline-flex
                               items-center gap-2
                               text-sm font-medium
                               text-teal-400 hover:text-teal-300"
                                    >
                                        Explore learning path

                                        <ArrowRight
                                            size={17}
                                            aria-hidden="true"
                                        />
                                    </Link>

                                </>
                            ) : (
                                <span className="mt-auto text-sm
                                 text-slate-400">
                                    Coming soon
                                </span>
                            )}

                        </article>
                    )
                })}
            </section>

        </div>
    )
}