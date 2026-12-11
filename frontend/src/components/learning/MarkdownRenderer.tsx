import { isValidElement } from 'react'
import type { ReactNode } from 'react'

import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import CodeBlock from './CodeBlock'

interface MarkdownRendererProps {
    content: string
}

interface CodeElementProps {
    className?: string
    children?: ReactNode
}

export default function MarkdownRenderer({
    content,
}: MarkdownRendererProps) {
    return (
        <div className="learning-markdown">
            <Markdown
                remarkPlugins={[remarkGfm]}
                components={{
                    pre({ children }) {
                        if (
                            isValidElement<CodeElementProps>(children) &&
                            children.type === 'code'
                        ) {
                            const className =
                                children.props.className ?? ''

                            const language =
                                /language-([\w-]+)/.exec(className)?.[1]
                                ?? 'plaintext'

                            const code = String(
                                children.props.children ?? ''
                            ).replace(/\n$/, '')

                            return (
                                <CodeBlock
                                    code={code}
                                    language={language}
                                />
                            )
                        }

                        return <pre>{children}</pre>
                    },
                }}
            >
                {content}
            </Markdown>
        </div>
    )
}