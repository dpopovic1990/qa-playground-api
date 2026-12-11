import {
    CheckCircle,
    Circle,
    ChevronDown,
    ChevronUp,
    NotebookPen,
} from 'lucide-react'

import MarkdownRenderer from './MarkdownRenderer'
import InvestigationNotesPanel from './InvestigationNotesPanel'

import type { LearningTask } from '../../types/learning'

import type {
    InvestigationNotes,
    InvestigationNoteField,
} from '../../types/investigation'

import {
    hasInvestigationNotes,
} from '../../utils/investigationNotes'

interface TaskCardProps {
    task: LearningTask
    completed: boolean
    expanded: boolean
    notes: InvestigationNotes
    onToggleExpanded: () => void
    onToggleCompleted: () => void
    onNotesChange: (
        field: InvestigationNoteField,
        value: string
    ) => void
}

export default function TaskCard({
    task,
    completed,
    expanded,
    notes,
    onToggleExpanded,
    onToggleCompleted,
    onNotesChange,
}: TaskCardProps) {
    const panelId = `task-content-${task.id}`

    const hasNotes = hasInvestigationNotes(notes)

    return (
        <article
            className={`overflow-hidden rounded-xl border
                  bg-[#101a2a] ${completed
                    ? 'border-teal-500/40'
                    : 'border-slate-800'
                }`}
        >
            <h3>
                <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={onToggleExpanded}
                    className="flex w-full items-center gap-4
                        p-5 text-left
                        hover:bg-slate-800/40
                        focus-visible:outline-2
                        focus-visible:outline-teal-400"
                >
                    {completed ? (
                        <CheckCircle
                            size={22}
                            className="shrink-0 text-teal-400"
                            aria-hidden="true"
                        />
                    ) : (
                        <Circle
                            size={22}
                            className="shrink-0 text-slate-500"
                            aria-hidden="true"
                        />
                    )}

                    <span className="min-w-0 flex-1">
                        <span className="mb-1 block text-xs
                            text-slate-400">
                            Exercise {String(task.order).padStart(2, '0')}
                        </span>

                        <span className="block font-semibold text-white">
                            {task.title}
                        </span>

                        <span className="mt-1 flex flex-wrap
                            items-center gap-3">

                            {completed && (
                                <span className="text-xs text-teal-400">
                                    Completed
                                </span>
                            )}

                            {hasNotes && (
                                <span className="inline-flex
                                    items-center gap-1.5
                                    text-xs text-slate-400">
                                    <NotebookPen
                                        size={13}
                                        aria-hidden="true"
                                    />
                                    Notes recorded
                                </span>
                            )}

                        </span>
                    </span>

                    {expanded ? (
                        <ChevronUp
                            size={20}
                            className="shrink-0 text-slate-400"
                            aria-hidden="true"
                        />
                    ) : (
                        <ChevronDown
                            size={20}
                            className="shrink-0 text-slate-400"
                            aria-hidden="true"
                        />
                    )}
                </button>
            </h3>

            <div
                id={panelId}
                hidden={!expanded}
                className="border-t border-slate-800 p-5"
            >
                {expanded && (
                    <>
                        <MarkdownRenderer
                            content={task.content}
                        />

                        <InvestigationNotesPanel
                            taskTitle={task.title}
                            notes={notes}
                            onChange={onNotesChange}
                        />

                        <div className="mt-6 border-t
                            border-slate-800 pt-5">

                            <label className="flex cursor-pointer
                                items-center gap-3
                                text-sm text-slate-300">

                                <input
                                    type="checkbox"
                                    checked={completed}
                                    onChange={onToggleCompleted}
                                    aria-label={`Mark ${task.title} as completed`}
                                    className="h-5 w-5 shrink-0
                                        accent-teal-400
                                        focus-visible:outline-2
                                        focus-visible:outline-teal-400"
                                />

                                Mark exercise as completed

                            </label>
                        </div>
                    </>
                )}
            </div>
        </article>
    )
}