import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

import hljs from '../../config/syntaxHighlighting'

interface CodeBlockProps {
    code: string
    language?: string
}

export default function CodeBlock({
    code,
    language = 'plaintext',
}: CodeBlockProps) {
    const [copyStatus, setCopyStatus] =
        useState<'idle' | 'copied' | 'error'>('idle')

    const normalizedLanguage = language.toLowerCase()

    const supportedLanguage =
        hljs.getLanguage(normalizedLanguage)
            ? normalizedLanguage
            : 'plaintext'

    const highlightedCode = hljs.highlight(code, {
        language: supportedLanguage,
        ignoreIllegals: true,
    }).value

    async function handleCopy() {
        try {
            await navigator.clipboard.writeText(code)
            setCopyStatus('copied')
        } catch {
            setCopyStatus('error')
        }
    }

    return (
        <div className="learning-code-block">

            <div className="flex items-center justify-between
                      gap-3 border-b border-slate-800
                      bg-[#101a2a] px-4 py-2">

                <span className="text-xs font-medium
                         uppercase tracking-wider
                         text-slate-400">
                    {language}
                </span>

                <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy code to clipboard"
                    className="inline-flex items-center gap-2
                     rounded-md px-3 py-1.5
                     text-xs text-slate-400
                     transition-colors
                     hover:bg-slate-800
                     hover:text-teal-300
                     focus-visible:outline-2
                     focus-visible:outline-teal-400"
                >
                    {copyStatus === 'copied' ? (
                        <Check
                            size={15}
                            className="text-teal-400"
                            aria-hidden="true"
                        />
                    ) : (
                        <Copy size={15} aria-hidden="true" />
                    )}

                    <span>
                        {copyStatus === 'copied'
                            ? 'Copied!'
                            : copyStatus === 'error'
                                ? 'Retry copy'
                                : 'Copy'}
                    </span>

                </button>

                <span
                    role="status"
                    className="sr-only"
                >
                    {copyStatus === 'copied'
                        ? 'Code copied to clipboard.'
                        : copyStatus === 'error'
                            ? 'Unable to copy code to clipboard.'
                            : ''}
                </span>

            </div>

            {copyStatus === 'error' && (
                <p className="px-4 py-2 text-xs text-amber-300">
                    Clipboard access failed. Select and copy
                    the code manually or try again.
                </p>
            )}

            <pre
                tabIndex={0}
                aria-label={`${language} code example`}
            >
                <code
                    className={`hljs language-${supportedLanguage}`}
                    dangerouslySetInnerHTML={{
                        __html: highlightedCode,
                    }}
                />
            </pre>

        </div>
    )
}