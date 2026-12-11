import { useId, useState } from 'react'

import {
    Brain,
    BookOpen,
    CheckCircle,
    Copy,
    Check,
    Info,
} from 'lucide-react'

import MarkdownRenderer from './MarkdownRenderer'

import type {
    ReflectionQuestion,
    ReflectionAnswers,
} from '../../types/learning'

import {
    hasReflectionAnswer,
    getReflectionProgress,
    formatReflectionSummary,
} from '../../utils/knowledgeReflection'

interface KnowledgeReflectionProps {
    lessonTitle: string
    questions: ReflectionQuestion[]
    answers: ReflectionAnswers
    revealedReferenceIds: string[]
    onAnswerChange: (
        questionId: string,
        answer: string
    ) => void
    onToggleReference: (
        questionId: string
    ) => void
}

export default function KnowledgeReflection({
    lessonTitle,
    questions,
    answers,
    revealedReferenceIds,
    onAnswerChange,
    onToggleReference,
}: KnowledgeReflectionProps) {
    const componentId = useId()

    const [copyStatus, setCopyStatus] =
        useState<'idle' | 'copied' | 'error'>('idle')

    const {
        answeredCount,
        totalQuestions,
        percentage,
        allAnswered,
    } = getReflectionProgress(
        questions,
        answers
    )

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(
                formatReflectionSummary(
                    lessonTitle,
                    questions,
                    answers
                )
            )

            setCopyStatus('copied')
        } catch {
            setCopyStatus('error')
        }
    }

    return (
        <div className="space-y-6">

            <header>
                <p className="mb-2 text-xs font-semibold
                    uppercase tracking-widest
                    text-teal-400">
                    Knowledge reflection
                </p>

                <div className="mb-3 flex items-center gap-3">
                    <Brain
                        size={26}
                        aria-hidden="true"
                        className="text-teal-400"
                    />

                    <h2 className="text-2xl font-semibold
                        text-white">
                        Reflect on what you learned
                    </h2>
                </div>

                <p className="max-w-3xl text-sm
                    leading-relaxed text-slate-400">
                    Explain the concepts in your own words.
                    Focus on technical reasoning rather
                    than memorizing definitions.
                </p>
            </header>

            <div className="rounded-xl border
                border-slate-800 bg-[#0b1220] p-5">

                <div className="mb-4 flex items-center
                    justify-between gap-4">

                    <div>
                        <p className="font-medium text-white">
                            Reflection progress
                        </p>

                        <p
                            role="status"
                            className="mt-1 text-sm text-slate-400"
                        >
                            {answeredCount} of {totalQuestions}
                            {' '}questions answered
                        </p>
                    </div>

                    <span className="text-2xl font-bold
                        text-teal-400">
                        {percentage}%
                    </span>
                </div>

                <div
                    role="progressbar"
                    aria-label="Reflection progress"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={percentage}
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
            </div>

            <div className="space-y-5">
                {questions.map((question) => {
                    const answer =
                        answers[question.id] ?? ''

                    const answered =
                        hasReflectionAnswer(answer)

                    const referenceRevealed =
                        revealedReferenceIds.includes(
                            question.id
                        )

                    const inputId =
                        `${componentId}-${question.id}-answer`

                    const referenceId =
                        `${componentId}-${question.id}-reference`

                    return (
                        <article
                            key={question.id}
                            className={`min-w-0 rounded-xl border
                                bg-[#101a2a] p-5 ${answered
                                    ? 'border-teal-500/30'
                                    : 'border-slate-800'
                                }`}
                        >
                            <div className="mb-3 flex flex-wrap
                                items-center justify-between
                                gap-2">

                                <p className="text-xs
                                    text-slate-400">
                                    Question {String(
                                        question.order
                                    ).padStart(2, '0')}
                                </p>

                                {answered && (
                                    <span className="inline-flex
                                        items-center gap-1.5
                                        text-xs text-teal-400">

                                        <CheckCircle
                                            size={14}
                                            aria-hidden="true"
                                        />

                                        Answer recorded
                                    </span>
                                )}
                            </div>

                            <h3 className="mb-3 font-semibold
                                text-white">
                                {question.title}
                            </h3>

                            <label
                                htmlFor={inputId}
                                className="mb-4 block text-sm
                                    leading-relaxed
                                    text-slate-300"
                            >
                                {question.question}
                            </label>

                            <textarea
                                id={inputId}
                                rows={4}
                                value={answer}
                                placeholder="Explain your reasoning in your own words..."
                                onChange={(event) => {
                                    setCopyStatus('idle')

                                    onAnswerChange(
                                        question.id,
                                        event.target.value
                                    )
                                }}
                                className="w-full resize-y
                                    rounded-lg border
                                    border-slate-800
                                    bg-[#0b1220] px-4 py-3
                                    text-sm leading-relaxed
                                    text-slate-200
                                    placeholder:text-slate-500
                                    focus:border-teal-400/50
                                    focus:outline-none
                                    focus:ring-1
                                    focus:ring-teal-400/30"
                            />

                            <div className="mt-4">
                                <button
                                    type="button"
                                    aria-expanded={referenceRevealed}
                                    aria-controls={referenceId}
                                    onClick={() =>
                                        onToggleReference(
                                            question.id
                                        )
                                    }
                                    className="inline-flex
                                        items-center gap-2
                                        rounded-lg border
                                        border-teal-500/30
                                        bg-teal-400/5 px-4 py-2
                                        text-sm text-teal-300
                                        hover:bg-teal-400/10
                                        focus-visible:outline-2
                                        focus-visible:outline-teal-400"
                                >
                                    <BookOpen
                                        size={16}
                                        aria-hidden="true"
                                    />

                                    {referenceRevealed
                                        ? 'Hide reference explanation'
                                        : 'Review reference explanation'}
                                </button>
                            </div>

                            <div
                                id={referenceId}
                                hidden={!referenceRevealed}
                            >
                                {referenceRevealed && (
                                    <div className="mt-5
                                        rounded-lg border
                                        border-teal-500/20
                                        bg-teal-400/5 p-5">

                                        <h4 className="mb-4
                                            text-sm font-semibold
                                            text-teal-300">
                                            Reference explanation
                                        </h4>

                                        <MarkdownRenderer
                                            content={question.content}
                                        />
                                    </div>
                                )}
                            </div>
                        </article>
                    )
                })}
            </div>

            {allAnswered && (
                <div className="flex items-start gap-3
                    rounded-xl border border-teal-500/30
                    bg-teal-400/5 p-5">

                    <CheckCircle
                        size={24}
                        aria-hidden="true"
                        className="shrink-0 text-teal-400"
                    />

                    <div>
                        <p className="font-semibold
                            text-teal-300">
                            All reflection questions answered.
                        </p>

                        <p className="mt-2 text-sm
                            text-slate-400">
                            Review your reasoning and compare
                            your answers with the reference
                            explanations.
                        </p>
                    </div>
                </div>
            )}

            <div className="rounded-xl border
                border-slate-800 bg-[#0b1220] p-5">

                <button
                    type="button"
                    disabled={answeredCount === 0}
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2
                        rounded-lg border border-teal-500/30
                        bg-teal-400/5 px-4 py-2.5
                        text-sm text-teal-300
                        hover:bg-teal-400/10
                        disabled:cursor-not-allowed
                        disabled:opacity-40
                        focus-visible:outline-2
                        focus-visible:outline-teal-400"
                >
                    {copyStatus === 'copied' ? (
                        <Check size={17} aria-hidden="true" />
                    ) : (
                        <Copy size={17} aria-hidden="true" />
                    )}

                    {copyStatus === 'copied'
                        ? 'Copied!'
                        : copyStatus === 'error'
                            ? 'Retry copy'
                            : 'Copy reflection summary'}
                </button>

                <span role="status" className="sr-only">
                    {copyStatus === 'copied'
                        ? 'Reflection summary copied.'
                        : ''}
                </span>

                {copyStatus === 'error' && (
                    <p
                        role="alert"
                        className="mt-3 text-xs text-amber-300"
                    >
                        Unable to copy the reflection summary.
                        Please try again.
                    </p>
                )}

                <div className="mt-4 flex items-start
                    gap-2 text-xs leading-relaxed
                    text-slate-400">

                    <Info
                        size={16}
                        aria-hidden="true"
                        className="shrink-0"
                    />

                    <p>
                        Reflection answers are not automatically
                        graded. Answers are kept during the
                        current lesson session. Copy your
                        summary before refreshing or leaving
                        the lesson.
                    </p>
                </div>
            </div>

        </div>
    )
}