import React from 'react';

const MarkdownRenderer: React.FC<{ text: string }> = ({ text }) => {
    const lines = text.split('\n');
    // Using React.ReactNode for broader type compatibility to avoid potential JSX namespace issues.
    const elements: React.ReactNode[] = [];
    let listItems: React.ReactNode[] = [];
    let pBuffer: string[] = [];

    const renderWithBold = (content: string, keyPrefix: string | number) => {
        const parts = content.split(/(\*\*.*?\*\*)/g);
        return parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={`${keyPrefix}-${i}`}>{part.slice(2, -2)}</strong>;
            }
            return part;
        });
    };

    const flushBuffers = () => {
        if (pBuffer.length > 0) {
            const content = pBuffer.join(' ');
            elements.push(<p key={`p-${elements.length}`} className="text-slate-700 dark:text-slate-300 leading-relaxed my-3">{renderWithBold(content, `p-${elements.length}`)}</p>);
            pBuffer = [];
        }
        if (listItems.length > 0) {
            elements.push(<ul key={`ul-${elements.length}`} className="list-disc list-inside space-y-2 my-4 pl-4">{listItems}</ul>);
            listItems = [];
        }
    };

    lines.forEach((line, index) => {
        const trimmedLine = line.trim();

        if (trimmedLine.startsWith('## ')) {
            flushBuffers();
            elements.push(<h2 key={index} className="text-xl font-bold text-slate-800 dark:text-slate-200 mt-6 mb-2">{renderWithBold(trimmedLine.substring(3), index)}</h2>);
        } else if (trimmedLine.startsWith('* ') || trimmedLine.startsWith('- ')) {
            if (pBuffer.length > 0) flushBuffers();
            const content = trimmedLine.substring(2).trim();
            if (content) {
                listItems.push(<li key={index} className="text-slate-700 dark:text-slate-300 leading-relaxed">{renderWithBold(content, index)}</li>);
            }
        } else if (trimmedLine === '') {
            flushBuffers();
        } else {
            if (listItems.length > 0) flushBuffers();
            pBuffer.push(trimmedLine);
        }
    });

    flushBuffers();
    return <div className="prose prose-slate max-w-none">{elements}</div>;
};

export default MarkdownRenderer;