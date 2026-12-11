import { useState } from 'react'
import { CheckCircle, NotebookPen } from 'lucide-react'

import TaskCard from './TaskCard'

import type { LearningTask } from '../../types/learning'

import type {
    TaskInvestigationNotes,
    InvestigationNoteField,
} from '../../types/investigation'

import {
    createEmptyInvestigationNotes,
    hasInvestigationNotes,
} from '../../utils/investigationNotes'

interface TaskChecklistProps {
    tasks: LearningTask[]
    completedTaskIds: string[]
    investigationNotes: TaskInvestigationNotes
    onToggleTask: (taskId: string) => void
    onNotesChange: (
        taskId: string,
        field: InvestigationNoteField,
        value: string
    ) => void
}

export default function TaskChecklist({
    tasks,
    completedTaskIds,
    investigationNotes,
    onToggleTask,
    onNotesChange,
}: TaskChecklistProps) {
    const [expandedTaskIds, setExpandedTaskIds] =
        useState<string[]>(
            tasks[0] ? [tasks[0].id] : []
        )

    const completedCount = tasks.filter(
        (task) => completedTaskIds.includes(task.id)
    ).length

    const documentedCount = tasks.filter((task) => {
        const notes = investigationNotes[task.id]

        return notes
            ? hasInvestigationNotes(notes)
            : false
    }).length

    const percentage = tasks.length > 0
        ? Math.round(completedCount / tasks.length * 100)
        : 0

    const allCompleted =
        tasks.length > 0 &&
        completedCount === tasks.length

    function toggleExpanded(taskId: string) {
        setExpandedTaskIds((current) =>
            current.includes(taskId)
                ? current.filter((id) => id !== taskId)
                : [...current, taskId]
        )
    }

    return (
        <div className="space-y-6">

            <header>
                <p className="mb-2 text-xs font-semibold
                    uppercase tracking-widest
                    text-teal-400">
                    Practical exercises
                </p>

                <h2 className="mb-3 text-2xl font-semibold
                    text-white">
                    Your practical tasks
                </h2>

                <p className="text-sm leading-relaxed
                    text-slate-400">
                    Complete each exercise independently and
                    collect evidence to support your findings.
                </p>
            </header>

            <div className="rounded-xl border
                border-slate-800 bg-[#0b1220] p-5">

                <div className="mb-4 flex items-center
                    justify-between gap-4">

                    <div>
                        <p className="font-medium text-white">
                            Task completion
                        </p>

                        <p
                            role="status"
                            className="mt-1 text-sm text-slate-400"
                        >
                            {completedCount} of {tasks.length}
                            {' '}exercises completed
                        </p>
                    </div>

                    <span className="text-2xl font-bold
                        text-teal-400">
                        {percentage}%
                    </span>

                </div>

                <div
                    role="progressbar"
                    aria-label="Practical task completion"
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

                <div className="mt-4 flex items-center gap-2
                    border-t border-slate-800 pt-4">

                    <NotebookPen
                        size={16}
                        aria-hidden="true"
                        className="shrink-0 text-slate-400"
                    />

                    <p
                        role="status"
                        className="text-xs text-slate-400"
                    >
                        {documentedCount} of {tasks.length}
                        {' '}exercises have investigation notes
                    </p>

                </div>

            </div>

            <div className="space-y-4">
                {tasks.map((task) => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        completed={completedTaskIds.includes(task.id)}
                        expanded={expandedTaskIds.includes(task.id)}
                        notes={
                            investigationNotes[task.id]
                            ?? createEmptyInvestigationNotes()
                        }
                        onToggleExpanded={() =>
                            toggleExpanded(task.id)
                        }
                        onToggleCompleted={() =>
                            onToggleTask(task.id)
                        }
                        onNotesChange={(field, value) =>
                            onNotesChange(
                                task.id,
                                field,
                                value
                            )
                        }
                    />
                ))}
            </div>

            {allCompleted && (
                <div className="flex items-start gap-3
                    rounded-xl border
                    border-teal-500/30
                    bg-teal-400/5 p-5">

                    <CheckCircle
                        size={24}
                        className="shrink-0 text-teal-400"
                        aria-hidden="true"
                    />

                    <div>
                        <p className="font-semibold text-teal-300">
                            All practical exercises completed.
                        </p>

                        <p className="mt-2 text-sm text-slate-400">
                            Review your findings and compare your
                            investigation with the provided solution.
                        </p>
                    </div>

                </div>
            )}

        </div>
    )
}