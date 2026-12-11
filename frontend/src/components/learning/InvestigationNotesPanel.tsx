import { useId, useState } from 'react'

import {
    NotebookPen,
    Copy,
    Check,
    Info,
} from 'lucide-react'

import type {
    InvestigationNotes,
    InvestigationNoteField,
} from '../../types/investigation'

import {
    countFilledFields,
    formatInvestigationSummary,
} from '../../utils/investigationNotes'

interface InvestigationNotesPanelProps {
    taskTitle: string
    notes: InvestigationNotes
    onChange: (
        field: InvestigationNoteField,
        value: string
    ) => void
}

interface NoteFieldConfig {
    key: InvestigationNoteField
    label: string
    description: string
    placeholder: string
    rows: number
}

const fields: NoteFieldConfig[] = [
    {
        key: 'expectedBehavior',
        label: 'Expected behavior',
        description:
            'What do you expect the system to do?',
        placeholder:
            'Describe the expected result...',
        rows: 3,
    },
    {
        key: 'actualBehavior',
        label: 'Actual behavior',
        description:
            'What did the system actually return?',
        placeholder:
            'Describe the observed behavior...',
        rows: 3,
    },
    {
        key: 'technicalEvidence',
        label: 'Technical evidence',
        description:
            'Record HTTP responses, SQL results, logs or measurements.',
        placeholder:
            'Paste or describe your technical evidence...',
        rows: 5,
    },
    {
        key: 'hypothesis',
        label: 'Hypothesis',
        description:
            'What could explain the observed behavior?',
        placeholder:
            'Describe a possible explanation...',
        rows: 3,
    },
    {
        key: 'conclusion',
        label: 'Conclusion',
        description:
            'What can you conclude from the available evidence?',
        placeholder:
            'Summarize your findings...',
        rows: 3,
    },
    {
        key: 'furtherInvestigation',
        label: 'Further investigation',
        description:
            'What remains unverified?',
        placeholder:
            'Describe additional checks or open questions...',
        rows: 3,
    },
]

export default function InvestigationNotesPanel({
    taskTitle,
    notes,
    onChange,
}: InvestigationNotesPanelProps) {
    const panelId = useId()

    const [copyStatus, setCopyStatus] =
        useState<'idle' | 'copied' | 'error'>('idle')

    const filledCount = countFilledFields(notes)

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(
                formatInvestigationSummary(
                    taskTitle,
                    notes
                )
            )

            setCopyStatus('copied')
        } catch {
            setCopyStatus('error')
        }
    }

    return (
        <section
            className="mt-6 rounded-xl border
                 border-slate-800 bg-[#0b1220] p-5"
        >
            <header className="mb-6">
                <div className="mb-3 flex items-center gap-3">
                    <div className="rounded-lg
                          bg-teal-400/10 p-3">
                        <NotebookPen
                            size={22}
                            aria-hidden="true"
                            className="text-teal-400"
                        />
                    </div>

                    <div>
                        <h4 className="font-semibold text-white">
                            Investigation notes
                        </h4>

                        <p className="mt-1 text-xs text-slate-400">
                            {taskTitle}
                        </p>
                    </div>
                </div>

                <p className="text-sm leading-relaxed
                      text-slate-400">
                    Document your observations and collect
                    evidence to support your conclusions.
                </p>
            </header>

            <div className="space-y-5">
                {fields.map((field) => {
                    const fieldId = `${panelId}-${field.key}`
                    const descriptionId = `${fieldId}-description`

                    return (
                        <div key={field.key}>
                            <label
                                htmlFor={fieldId}
                                className="mb-1 block text-sm
                           font-medium text-slate-200"
                            >
                                {field.label}
                            </label>

                            <p
                                id={descriptionId}
                                className="mb-2 text-xs
                           text-slate-400"
                            >
                                {field.description}
                            </p>

                            <textarea
                                id={fieldId}
                                aria-describedby={descriptionId}
                                value={notes[field.key]}
                                placeholder={field.placeholder}
                                rows={field.rows}
                                onChange={(event) => {
                                    setCopyStatus('idle')

                                    onChange(
                                        field.key,
                                        event.target.value
                                    )
                                }}
                                className={`w-full resize-y rounded-lg
                            border border-slate-800
                            bg-[#101a2a] px-4 py-3
                            text-sm leading-relaxed
                            text-slate-200
                            placeholder:text-slate-500
                            focus:border-teal-400/50
                            focus:outline-none
                            focus:ring-1
                            focus:ring-teal-400/30 ${field.key === 'technicalEvidence'
                                        ? 'font-mono'
                                        : ''
                                    }`}
                            />
                        </div>
                    )
                })}
            </div>

            <div className="mt-6 flex flex-wrap
                      items-center justify-between
                      gap-3 border-t
                      border-slate-800 pt-5">
                <p
                    role="status"
                    className="text-xs text-slate-400"
                >
                    {filledCount} of {fields.length}
                    {' '}sections filled
                </p>

                <button
                    type="button"
                    disabled={filledCount === 0}
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2
                     rounded-lg border
                     border-teal-500/30
                     bg-teal-400/5 px-4 py-2
                     text-sm text-teal-300
                     hover:bg-teal-400/10
                     disabled:cursor-not-allowed
                     disabled:opacity-40
                     focus-visible:outline-2
                     focus-visible:outline-teal-400"
                >
                    {copyStatus === 'copied' ? (
                        <Check size={16} aria-hidden="true" />
                    ) : (
                        <Copy size={16} aria-hidden="true" />
                    )}

                    {copyStatus === 'copied'
                        ? 'Copied!'
                        : copyStatus === 'error'
                            ? 'Retry copy'
                            : 'Copy summary'}
                </button>
            </div>

            {copyStatus === 'error' && (
                <p
                    role="alert"
                    className="mt-3 text-xs text-amber-300"
                >
                    Unable to copy the investigation summary.
                    Please try again.
                </p>
            )}

            <div className="mt-4 flex items-start
                      gap-2 text-xs text-slate-400">
                <Info
                    size={15}
                    aria-hidden="true"
                    className="shrink-0"
                />

                <p>
                    Notes are kept during the current lesson
                    session. Copy your summary before
                    refreshing or leaving the lesson.
                </p>
            </div>
        </section>
    )
}