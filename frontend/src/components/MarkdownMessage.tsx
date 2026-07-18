import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface Props {
    content: string;
}

export default function MarkdownMessage({ content }: Props) {
    return (
        <div className="max-w-none text-gray-200 leading-8">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    h1: ({ children }) => (
                        <h1 className="mt-8 mb-4 text-3xl font-bold text-white border-b border-gray-700 pb-2">
                            {children}
                        </h1>
                    ),

                    h2: ({ children }) => (
                        <h2 className="mt-7 mb-3 text-2xl font-semibold text-white">
                            {children}
                        </h2>
                    ),

                    h3: ({ children }) => (
                        <h3 className="mt-6 mb-3 text-xl font-semibold text-white">
                            {children}
                        </h3>
                    ),

                    h4: ({ children }) => (
                        <h4 className="mt-5 mb-2 text-lg font-semibold text-white">
                            {children}
                        </h4>
                    ),

                    p: ({ children }) => (
                        <p className="mb-5 leading-8 text-gray-300">
                            {children}
                        </p>
                    ),

                    ul: ({ children }) => (
                        <ul className="mb-5 list-disc pl-6 space-y-2">
                            {children}
                        </ul>
                    ),

                    ol: ({ children }) => (
                        <ol className="mb-5 list-decimal pl-6 space-y-2">
                            {children}
                        </ol>
                    ),

                    li: ({ children }) => (
                        <li className="text-gray-300">
                            {children}
                        </li>
                    ),

                    blockquote: ({ children }) => (
                        <blockquote className="my-5 border-l-4 border-blue-500 bg-gray-800 px-4 py-3 italic text-gray-300">
                            {children}
                        </blockquote>
                    ),

                    table: ({ children }) => (
                        <div className="my-6 overflow-x-auto">
                            <table className="min-w-full border border-gray-700">
                                {children}
                            </table>
                        </div>
                    ),

                    thead: ({ children }) => (
                        <thead className="bg-gray-800">
                            {children}
                        </thead>
                    ),

                    th: ({ children }) => (
                        <th className="border border-gray-700 px-4 py-2 text-left font-semibold text-white">
                            {children}
                        </th>
                    ),

                    td: ({ children }) => (
                        <td className="border border-gray-700 px-4 py-2 text-gray-300">
                            {children}
                        </td>
                    ),

                    a: ({ href, children }) => (
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300 underline"
                        >
                            {children}
                        </a>
                    ),

                    hr: () => (
                        <hr className="my-8 border-gray-700" />
                    ),

                    code({ className, children }) {
                        const match = /language-(\w+)/.exec(className || "");

                        if (match) {
                            return (
                                <div className="my-5 overflow-hidden rounded-lg">
                                    <SyntaxHighlighter
                                        style={oneDark}
                                        language={match[1]}
                                        PreTag="div"
                                        customStyle={{
                                            margin: 0,
                                            borderRadius: "0.5rem",
                                            padding: "1rem",
                                        }}
                                    >
                                        {String(children).replace(/\n$/, "")}
                                    </SyntaxHighlighter>
                                </div>
                            );
                        }

                        return (
                            <code className="rounded bg-gray-800 px-1.5 py-1 font-mono text-sm text-green-400">
                                {children}
                            </code>
                        );
                    },
                }}
            >
                {content}
            </ReactMarkdown>
        </div>
    );
}