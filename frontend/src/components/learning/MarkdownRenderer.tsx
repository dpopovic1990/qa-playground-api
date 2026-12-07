import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface MarkdownRendererProps {
    content: string
}

export default function MarkdownRenderer({
    content,
}: MarkdownRendererProps) {
    return (
        <div className="learning-markdown">
            <Markdown remarkPlugins={[remarkGfm]}>
                {content}
            </Markdown>
        </div>
    )
}