import { Lightbulb } from 'lucide-react'

import HintCard from './HintCard'

import type { LearningHint } from '../../types/learning'

interface ProgressiveHintsProps {
    hints: LearningHint[]
    revealedHintIds: string[]
    onRevealHint: (hintId: string) => void
}

export default function ProgressiveHints({
    hints,
    revealedHintIds,
    onRevealHint,
}: ProgressiveHintsProps) {
    const revealedCount = hints.filter(
        (hint) => revealedHintIds.includes(hint.id)
    ).length

    const percentage = hints.length > 0
        ? Math.round(revealedCount / hints.length * 100)
        : 0

    const nextHint = hints.find(
        (hint) => !revealedHintIds.includes(hint.id)
    )

    const allRevealed =
        hints.length > 0 &&
        revealedCount === hints.length

    return (
        <div className="space-y-6">

            <header>
                <p className="mb-2 text-xs font-semibold
                      uppercase tracking-widest
                      text-teal-400">
                    Investigation guidance
                </p>

                <h2 className="mb-3 text-2xl font-semibold
                       text-white">
                    Need a hint?
                </h2>

                <p className="max-w-3xl text-sm
                      leading-relaxed text-slate-400">
                    Try investigating the problem independently
                    before revealing additional guidance.
                    Use hints to support your reasoning,
                    not to replace your investigation.
                </p>
            </header>

            <div className="rounded-xl border
                      border-slate-800 bg-[#0b1220] p-5">

                <div className="mb-4 flex items-center
                        justify-between gap-4">

                    <div>
                        <p className="font-medium text-white">
                            Hints revealed
                        </p>

                        <p
                            role="status"
                            className="mt-1 text-sm text-slate-400"
                        >
                            {revealedCount} of {hints.length}
                            {' '}hints revealed
                        </p>
                    </div>

                    <span className="text-2xl font-bold
                           text-teal-400">
                        {revealedCount} / {hints.length}
                    </span>

                </div>

                <div
                    role="progressbar"
                    aria-label="Hints revealed"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={percentage}
                    className="h-2 overflow-hidden
                     rounded-full bg-slate-800"
                >
                    <div
                        className="h-full rounded-full bg-teal-400
                       transition-all duration-300
                       motion-reduce:transition-none"
                        style={{ width: `${percentage}%` }}
                    />
                </div>

            </div>

            <div className="space-y-4">
                {hints.map((hint) => (
                    <HintCard
                        key={hint.id}
                        hint={hint}
                        revealed={revealedHintIds.includes(hint.id)}
                        canReveal={nextHint?.id === hint.id}
                        onReveal={() => onRevealHint(hint.id)}
                    />
                ))}
            </div>

            {allRevealed && (
                <div className="flex items-start gap-3
                        rounded-xl border
                        border-amber-400/20
                        bg-amber-400/5 p-5">

                    <Lightbulb
                        size={24}
                        aria-hidden="true"
                        className="shrink-0 text-amber-400"
                    />

                    <div>
                        <p className="font-semibold text-amber-300">
                            All available hints have been revealed.
                        </p>

                        <p className="mt-2 text-sm text-slate-400">
                            Return to the practical tasks and apply
                            what you have learned to your investigation.
                        </p>
                    </div>

                </div>
            )}

        </div>
    )
}