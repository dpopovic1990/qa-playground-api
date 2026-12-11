import {
    Lightbulb,
    Lock,
    Eye,
} from 'lucide-react'

import MarkdownRenderer from './MarkdownRenderer'

import type { LearningHint } from '../../types/learning'

interface HintCardProps {
    hint: LearningHint
    revealed: boolean
    canReveal: boolean
    onReveal: () => void
}

export default function HintCard({
    hint,
    revealed,
    canReveal,
    onReveal,
}: HintCardProps) {
    return (
        <article
            className={`overflow-hidden rounded-xl border
                  bg-[#101a2a] ${revealed
                    ? 'border-amber-400/30'
                    : 'border-slate-800'
                }`}
        >
            <div className="flex items-center gap-4 p-5">

                <div
                    className={`rounded-lg p-3 ${revealed
                            ? 'bg-amber-400/10'
                            : 'bg-slate-800'
                        }`}
                >
                    {revealed ? (
                        <Lightbulb
                            size={22}
                            aria-hidden="true"
                            className="text-amber-400"
                        />
                    ) : (
                        <Lock
                            size={22}
                            aria-hidden="true"
                            className="text-slate-500"
                        />
                    )}
                </div>

                <div className="min-w-0 flex-1">
                    <p className="mb-1 text-xs text-slate-400">
                        Hint {String(hint.order).padStart(2, '0')}
                    </p>

                    <h3 className="font-semibold text-white">
                        {revealed ? hint.title : 'Hidden hint'}
                    </h3>

                    {revealed && (
                        <p className="mt-1 text-xs text-amber-300">
                            Revealed
                        </p>
                    )}
                </div>

            </div>

            {revealed ? (
                <div className="border-t border-slate-800 p-5">
                    <MarkdownRenderer content={hint.content} />
                </div>
            ) : (
                <div className="border-t border-slate-800 p-5">

                    {canReveal ? (
                        <button
                            type="button"
                            onClick={onReveal}
                            aria-label={`Reveal hint ${hint.order}`}
                            className="inline-flex items-center gap-2
                         rounded-lg border
                         border-teal-500/40
                         bg-teal-400/5 px-4 py-2.5
                         text-sm font-medium text-teal-300
                         hover:bg-teal-400/10
                         focus-visible:outline-2
                         focus-visible:outline-teal-400"
                        >
                            <Eye size={17} aria-hidden="true" />
                            Reveal hint
                        </button>
                    ) : (
                        <p className="text-sm text-slate-400">
                            Reveal the previous hint first.
                        </p>
                    )}

                </div>
            )}

        </article>
    )
}