import React, { useState, useEffect } from 'react';

type AtomicHabitsIconType =
    | 'book-open'
    | 'lightbulb'
    | 'brain'
    | 'bookmark-check'
    | 'footprints'
    | 'flag'
    | 'feather'
    | 'globe'
    | 'compass'
    | 'scale';

const renderAtomicHabitsIcon = (iconType: AtomicHabitsIconType, customColorClass?: string, customSizeClass?: string) => {
    const svgProps = {
        className: `${customSizeClass || 'w-6 h-6'} shrink-0 ${customColorClass || 'text-[#1E293B] dark:text-slate-100'}`,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.9,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
    };

    switch (iconType) {
        case 'book-open':
            return (
                <svg {...svgProps}>
                    <path d="M12 7v14" />
                    <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                </svg>
            );
        case 'lightbulb':
            return (
                <svg {...svgProps}>
                    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
                    <path d="M9 18h6" />
                    <path d="M10 22h4" />
                </svg>
            );
        case 'brain':
            return (
                <svg {...svgProps}>
                    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
                    <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
                    <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
                    <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
                    <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
                    <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
                    <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
                    <path d="M6 18a4 4 0 0 1-1.967-.516" />
                    <path d="M19.967 17.484A4 4 0 0 1 18 18" />
                </svg>
            );
        case 'bookmark-check':
            return (
                <svg {...svgProps}>
                    <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" />
                    <path d="m9 10 2 2 4-4" />
                </svg>
            );
        case 'footprints':
            return (
                <svg {...svgProps}>
                    <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z" />
                    <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z" />
                    <path d="M16 17h4" />
                    <path d="M4 13h4" />
                </svg>
            );
        case 'flag':
            return (
                <svg {...svgProps}>
                    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                    <line x1="4" x2="4" y1="22" y2="15" />
                </svg>
            );
        case 'feather':
            return (
                <svg {...svgProps}>
                    <path d="M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z" />
                    <path d="M16 8 2 22" />
                    <path d="M17.5 15H9" />
                </svg>
            );
        case 'globe':
            return (
                <svg {...svgProps}>
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                    <path d="M2 12h20" />
                </svg>
            );
        case 'compass':
            return (
                <svg {...svgProps}>
                    <circle cx="12" cy="12" r="10" />
                    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                </svg>
            );
        case 'scale':
            return (
                <svg {...svgProps}>
                    <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
                    <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
                    <path d="M7 21h10" />
                    <path d="M12 3v18" />
                    <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
                </svg>
            );
    }
};

const MarkdownRenderer: React.FC<{
    text: string;
    cleanEditorial?: boolean;
    atomicHabitsRefinement?: boolean;
}> = ({ text, cleanEditorial = false, atomicHabitsRefinement = false }) => {
    const [isAppOpen, setIsAppOpen] = useState(false);

    useEffect(() => {
        setIsAppOpen(false);
    }, [text]);

    const lines = text.split('\n');
    
    const sections: { title: string, content: string[] }[] = [];
    let currentSection = { title: '', content: [] as string[] };
    
    lines.forEach(line => {
        if (line.trim().startsWith('## ')) {
            if (currentSection.title || currentSection.content.length > 0) {
                sections.push(currentSection);
            }
            currentSection = { title: line.trim().substring(3).replace(/\*/g, '').trim(), content: [] };
        } else {
            currentSection.content.push(line);
        }
    });
    if (currentSection.title || currentSection.content.length > 0) {
        sections.push(currentSection);
    }

    const renderWithBold = (content: string, keyPrefix: string | number, customBoldColorClass?: string) => {
        const normalizedContent = content.replace(/(?<!\d)\$([^\s$\n](?:[^$\n]*[^\s$\n])?)\$(?!\d)/g, '$1');
        const parts = normalizedContent.split(/(\*\*\*.*?\*\*\*|\*\*.*?\*\*)/g);
        return parts.map((part, i) => {
            if ((part.startsWith('***') && part.endsWith('***')) || (part.startsWith('**') && part.endsWith('**'))) {
                const cleanBoldText = part.replace(/\*/g, '');
                if (!cleanBoldText) return null;
                return (
                    <strong
                        key={`${keyPrefix}-${i}`}
                        className={`font-bold ${customBoldColorClass || 'text-slate-900 dark:text-slate-100'}`}
                    >
                        {cleanBoldText}
                    </strong>
                );
            }
            return part.replace(/\*/g, '');
        });
    };

    const renderContent = (contentLines: string[], sectionIndex: number, customBodyColorClass?: string) => {
        const elements: React.ReactNode[] = [];
        let listItems: React.ReactNode[] = [];
        let pBuffer: string[] = [];
        const textColorClass = customBodyColorClass || 'text-slate-700 dark:text-slate-300';

        const flushBuffers = () => {
            if (pBuffer.length > 0) {
                const content = pBuffer.join(' ').trim();
                if (content) {
                    elements.push(
                        <p key={`p-${sectionIndex}-${elements.length}`} className={`${textColorClass} leading-relaxed my-3`}>
                            {renderWithBold(content, `p-${sectionIndex}-${elements.length}`, customBodyColorClass)}
                        </p>
                    );
                }
                pBuffer = [];
            }
            if (listItems.length > 0) {
                elements.push(
                    <ul
                        key={`ul-${sectionIndex}-${elements.length}`}
                        className={
                            cleanEditorial
                                ? `space-y-2.5 my-4 ${textColorClass}`
                                : `list-disc list-inside space-y-3 my-4 ps-4 ${textColorClass}`
                        }
                    >
                        {listItems}
                    </ul>
                );
                listItems = [];
            }
        };

        contentLines.forEach((line, index) => {
            const trimmedLine = line.trim().replace(/^>\s*/, '').trim();
            if (trimmedLine.startsWith('### ')) {
                flushBuffers();
                const headingText = trimmedLine.substring(4).trim();
                elements.push(
                    <h3 key={`h3-${sectionIndex}-${index}`} className={`text-lg sm:text-xl font-bold ${customBodyColorClass || 'text-slate-800 dark:text-slate-100'} mt-6 mb-3`}>
                        {renderWithBold(headingText, `h3-${sectionIndex}-${index}`, customBodyColorClass)}
                    </h3>
                );
            } else if (trimmedLine.startsWith('* ') || trimmedLine.startsWith('- ') || trimmedLine.startsWith('• ')) {
                if (pBuffer.length > 0) flushBuffers();
                const content = trimmedLine.substring(2).trim();
                if (content) {
                    listItems.push(
                        cleanEditorial ? (
                            <li key={`li-${sectionIndex}-${index}`} className="leading-relaxed flex items-start gap-3">
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 shrink-0 mt-2.5" />
                                <span>{renderWithBold(content, `li-${sectionIndex}-${index}`, customBodyColorClass)}</span>
                            </li>
                        ) : (
                            <li key={`li-${sectionIndex}-${index}`} className="leading-relaxed">
                                {renderWithBold(content, `li-${sectionIndex}-${index}`, customBodyColorClass)}
                            </li>
                        )
                    );
                }
            } else if (/^\d+\.\s+/.test(trimmedLine)) {
                if (pBuffer.length > 0) flushBuffers();
                const content = trimmedLine.replace(/^\d+\.\s+/, '').trim();
                if (content) {
                    listItems.push(
                        <li key={`num-li-${sectionIndex}-${index}`} className="leading-relaxed list-decimal">
                            {renderWithBold(content, `num-li-${sectionIndex}-${index}`, customBodyColorClass)}
                        </li>
                    );
                }
            } else if (trimmedLine === '' || trimmedLine === '---') {
                flushBuffers();
            } else {
                if (listItems.length > 0) flushBuffers();
                pBuffer.push(trimmedLine);
            }
        });
        flushBuffers();
        return elements;
    };

    return (
        <div className="space-y-8 mt-2">
            {sections.map((section, index) => {
                if (!section.title && section.content.length === 0) return null;

                const titleLower = (section.title || '').toLowerCase();
                const isApplication = !cleanEditorial && (
                    titleLower.includes('practical application') ||
                    titleLower.includes('সংক্ষিপ্ত প্রয়োগ') ||
                    titleLower.includes('বাস্তবিক প্রয়োগ') ||
                    titleLower.includes('বাস্তব জীবনে প্রয়োগ') ||
                    titleLower.includes('संक्षिप्त उपयोग') ||
                    titleLower.includes('संक्षिप्त अनुप्रयोग') ||
                    titleLower.includes('व्यावहारिक अनुप्रयोग') ||
                    titleLower.includes('संक्षिप्त प्रयोग') ||
                    titleLower.includes('aplicación práctica') ||
                    titleLower.includes('практическое применение') ||
                    titleLower.includes('实践应用') ||
                    titleLower.includes('简明实践') ||
                    titleLower.includes('简明应用') ||
                    titleLower.includes('تطبيق عملي') ||
                    titleLower.includes('brève application') ||
                    titleLower.includes('application pratique') ||
                    titleLower.includes('breve aplicação') ||
                    titleLower.includes('aplicação prática') ||
                    titleLower.includes('praktische anwendung') ||
                    titleLower.includes('実践法') ||
                    titleLower.includes('簡潔な実践') ||
                    titleLower.includes('간결한 실천') ||
                    titleLower.includes('간단한 실천')
                );

                const isReflectionCard = !cleanEditorial && atomicHabitsRefinement && !isApplication && (
                    titleLower.includes('deep reflection') ||
                    titleLower.includes('literary reflection') ||
                    titleLower.includes('জীবনবোধ ও প্রতিফলন') ||
                    titleLower.includes('গভীর উপলব্ধি ও প্রতিফলন') ||
                    titleLower.includes('गहन चिंतन') ||
                    titleLower.includes('साहित्यिक चिंतन') ||
                    titleLower.includes('reflexión profunda') ||
                    titleLower.includes('глубокое осмысление') ||
                    titleLower.includes('深度思考') ||
                    titleLower.includes('文学沉思') ||
                    titleLower.includes('تأمل عميق') ||
                    titleLower.includes('réflexion profonde') ||
                    titleLower.includes('reflexão profunda') ||
                    titleLower.includes('tiefe reflexion') ||
                    titleLower.includes('深い省察') ||
                    titleLower.includes('깊은 성찰')
                );

                if (isApplication) {
                    if (atomicHabitsRefinement) {
                        return (
                            <div
                                key={index}
                                className="bg-[#F0F6EF] dark:bg-emerald-950/35 border border-[#DFE9DC] dark:border-emerald-800/50 rounded-2xl shadow-sm mt-8 overflow-hidden"
                            >
                                <button
                                    type="button"
                                    onClick={() => setIsAppOpen(prev => !prev)}
                                    aria-expanded={isAppOpen}
                                    className="w-full px-4 py-3.5 sm:px-6 sm:py-4 flex items-center justify-between gap-3 text-start cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#365C43]/40 dark:focus-visible:ring-emerald-400/40"
                                >
                                    <div className="flex items-center gap-3 min-w-0 flex-1">
                                        <span className="p-2 bg-[#E0EBDD] dark:bg-emerald-900/50 rounded-xl text-[#365C43] dark:text-emerald-300 flex items-center justify-center shrink-0">
                                            {renderAtomicHabitsIcon('footprints', 'text-[#365C43] dark:text-emerald-300', 'w-5 h-5')}
                                        </span>
                                        <span className="text-base sm:text-xl font-bold text-[#365C43] dark:text-emerald-300 leading-snug">
                                            {section.title.replace(/💡/, '').trim()}
                                        </span>
                                    </div>
                                    <svg
                                        className={`w-5 h-5 text-[#365C43] dark:text-emerald-300 shrink-0 transition-transform duration-200 ease-out ${isAppOpen ? 'rotate-180' : 'rotate-0'}`}
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="m6 9 6 6 6-6" />
                                    </svg>
                                </button>
                                <div
                                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                                        isAppOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                                    }`}
                                    aria-hidden={!isAppOpen}
                                >
                                    <div className="overflow-hidden">
                                        <div className="px-4 pb-6 pt-3 sm:px-8 sm:pb-8 sm:pt-4 border-t border-[#DFE9DC] dark:border-emerald-800/50 max-w-none text-base sm:text-lg text-[#29312B] dark:text-slate-200">
                                            {renderContent(section.content, index, 'text-[#29312B] dark:text-slate-200')}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    }

                    return (
                        <div key={index} className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 border border-amber-200/50 dark:border-amber-800/50 rounded-2xl p-6 sm:p-8 shadow-sm mt-8">
                            <h3 className="text-xl sm:text-2xl font-bold text-amber-900 dark:text-amber-400 mb-5 flex items-center gap-3">
                                <span className="p-2 bg-amber-100 dark:bg-amber-900/50 rounded-xl text-amber-600 dark:text-amber-300">💡</span>
                                {section.title.replace(/💡/, '').trim()}
                            </h3>
                            <div className="prose prose-amber dark:prose-invert max-w-none text-base sm:text-lg">
                                {renderContent(section.content, index)}
                            </div>
                        </div>
                    );
                }

                if (isReflectionCard) {
                    return (
                        <div
                            key={index}
                            className="bg-[#F6F4EF] dark:bg-stone-900/55 border border-[#E5DFD3] dark:border-stone-700/60 rounded-2xl shadow-sm mt-8 overflow-hidden"
                        >
                            <button
                                type="button"
                                onClick={() => setIsAppOpen(prev => !prev)}
                                aria-expanded={isAppOpen}
                                className="w-full px-4 py-3.5 sm:px-6 sm:py-4 flex items-center justify-between gap-3 text-start cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5A4A36]/40 dark:focus-visible:ring-amber-300/40"
                            >
                                <div className="flex items-center gap-3 min-w-0 flex-1">
                                    <span className="p-2 bg-[#EAE4D7] dark:bg-stone-800 rounded-xl text-[#5A4A36] dark:text-amber-200 flex items-center justify-center shrink-0">
                                        {renderAtomicHabitsIcon('feather', 'text-[#5A4A36] dark:text-amber-200', 'w-5 h-5')}
                                    </span>
                                    <span className="text-base sm:text-xl font-bold text-[#4A3D2D] dark:text-amber-200 leading-snug">
                                        {section.title.replace(/💡/, '').trim()}
                                    </span>
                                </div>
                                <svg
                                    className={`w-5 h-5 text-[#5A4A36] dark:text-amber-200 shrink-0 transition-transform duration-200 ease-out ${isAppOpen ? 'rotate-180' : 'rotate-0'}`}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="m6 9 6 6 6-6" />
                                </svg>
                            </button>
                            <div
                                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                                    isAppOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                                }`}
                                aria-hidden={!isAppOpen}
                            >
                                <div className="overflow-hidden">
                                    <div className="px-4 pb-6 pt-3 sm:px-8 sm:pb-8 sm:pt-4 border-t border-[#E5DFD3] dark:border-stone-700/60 max-w-none text-base sm:text-lg text-[#36312A] dark:text-stone-200">
                                        {renderContent(section.content, index, 'text-[#36312A] dark:text-stone-200')}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                }

                // Standardized monochrome book icon mapping
                let atomicIcon: AtomicHabitsIconType | null = null;
                if (atomicHabitsRefinement && !cleanEditorial) {
                    if (
                        titleLower.includes('book introduction') ||
                        titleLower.includes('about the book') ||
                        titleLower.includes('পরিচিতি') ||
                        titleLower.includes('পটভূমি') ||
                        titleLower.includes('परिचय') ||
                        titleLower.includes('पृष्ठभूमि') ||
                        titleLower.includes('introducción') ||
                        titleLower.includes('введение') ||
                        titleLower.includes('简介') ||
                        titleLower.includes('مقدمة') ||
                        titleLower.includes('présentation') ||
                        titleLower.includes('introduction au livre') ||
                        titleLower.includes('introduction du livre') ||
                        titleLower.includes('introdução') ||
                        titleLower.includes('bucheinführung') ||
                        titleLower.includes('紹介') ||
                        titleLower.includes('소개')
                    ) {
                        atomicIcon = 'book-open';
                    } else if (
                        titleLower.includes('story and themes') ||
                        titleLower.includes('narrative and symbolism') ||
                        titleLower.includes('poetic themes') ||
                        titleLower.includes('কাহিনি') ||
                        titleLower.includes('গল্পের প্রবাহ') ||
                        titleLower.includes('কবিতার') ||
                        titleLower.includes('कथा और') ||
                        titleLower.includes('काव्य और') ||
                        titleLower.includes('historia y temas') ||
                        titleLower.includes('narrativa y') ||
                        titleLower.includes('сюжет и') ||
                        titleLower.includes('故事与') ||
                        titleLower.includes('诗歌与') ||
                        titleLower.includes('القصة و') ||
                        titleLower.includes('السرد و') ||
                        titleLower.includes('récit et') ||
                        titleLower.includes('história e') ||
                        titleLower.includes('handlung und') ||
                        titleLower.includes('物語と') ||
                        titleLower.includes('이야기와')
                    ) {
                        atomicIcon = 'feather';
                    } else if (
                        titleLower.includes('main idea') ||
                        titleLower.includes('central thesis') ||
                        titleLower.includes('central question') ||
                        titleLower.includes('core vision') ||
                        titleLower.includes('মূল ভাবনা') ||
                        titleLower.includes('মূল প্রশ্ন') ||
                        titleLower.includes('মূল দৃষ্টিভঙ্গি') ||
                        titleLower.includes('মূল দর্শন') ||
                        titleLower.includes('মূল বিচার') ||
                        titleLower.includes('मूल विचार') ||
                        titleLower.includes('मूल प्रश्न') ||
                        titleLower.includes('मुख्य विचार') ||
                        titleLower.includes('idea principal') ||
                        titleLower.includes('tesis central') ||
                        titleLower.includes('главная мысль') ||
                        titleLower.includes('главная идея') ||
                        titleLower.includes('核心主旨') ||
                        titleLower.includes('核心思想') ||
                        titleLower.includes('الفكرة الأساسية') ||
                        titleLower.includes('الفكرة الرئيسية') ||
                        titleLower.includes('idée centrale') ||
                        titleLower.includes('idée principale') ||
                        titleLower.includes('ideia central') ||
                        titleLower.includes('ideia principal') ||
                        titleLower.includes('hauptidee') ||
                        titleLower.includes('hauptgedanke') ||
                        titleLower.includes('メインアイデア') ||
                        titleLower.includes('中心的な考え') ||
                        titleLower.includes('中心となる考え') ||
                        titleLower.includes('핵심 아이디어')
                    ) {
                        atomicIcon = 'lightbulb';
                    } else if (
                        titleLower.includes('evidence and analysis') ||
                        titleLower.includes('scientific exploration') ||
                        titleLower.includes('historical analysis') ||
                        titleLower.includes('economic foundations') ||
                        titleLower.includes('economic analysis') ||
                        titleLower.includes('প্রমাণ ও বিশ্লেষণ') ||
                        titleLower.includes('বৈজ্ঞানিক অনুসন্ধান') ||
                        titleLower.includes('ঐতিহাসিক বিশ্লেষণ') ||
                        titleLower.includes('অর্থনৈতিক') ||
                        titleLower.includes('वैज्ञानिक प्रमाण') ||
                        titleLower.includes('ऐतिहासिक विश्लेषण') ||
                        titleLower.includes('आर्थिक') ||
                        titleLower.includes('evidencia y análisis') ||
                        titleLower.includes('exploración científica') ||
                        titleLower.includes('análisis histórico') ||
                        titleLower.includes('fundamentos económicos') ||
                        titleLower.includes('научные доказательства') ||
                        titleLower.includes('научное исследование') ||
                        titleLower.includes('исторический анализ') ||
                        titleLower.includes('экономические основы') ||
                        titleLower.includes('科学探索') ||
                        titleLower.includes('证据与分析') ||
                        titleLower.includes('历史分析') ||
                        titleLower.includes('经济原理') ||
                        titleLower.includes('الأدلة والتحليل') ||
                        titleLower.includes('الاستكشاف العلمي') ||
                        titleLower.includes('التحليل التاريخي') ||
                        titleLower.includes('الأسس الاقتصادية') ||
                        titleLower.includes('preuves et analyse') ||
                        titleLower.includes('exploration scientifique') ||
                        titleLower.includes('analyse historique') ||
                        titleLower.includes('fondements économiques') ||
                        titleLower.includes('evidências e análise') ||
                        titleLower.includes('exploração científica') ||
                        titleLower.includes('análise histórica') ||
                        titleLower.includes('fundamentos econômicos') ||
                        titleLower.includes('wissenschaftliche analyse') ||
                        titleLower.includes('wissenschaftliche erforschung') ||
                        titleLower.includes('historische analyse') ||
                        titleLower.includes('wirtschaftliche grundlagen') ||
                        titleLower.includes('科学的探求') ||
                        titleLower.includes('歴史と分析') ||
                        titleLower.includes('経済の原理') ||
                        titleLower.includes('과학적 탐구') ||
                        titleLower.includes('역사와 분석') ||
                        titleLower.includes('경제 원리')
                    ) {
                        atomicIcon = 'globe';
                    } else if (
                        titleLower.includes('philosophical teachings') ||
                        titleLower.includes('life journey') ||
                        titleLower.includes('strategic principles') ||
                        titleLower.includes('দার্শনিক শিক্ষা') ||
                        titleLower.includes('জীবনযাত্রা') ||
                        titleLower.includes('রণনীতি') ||
                        titleLower.includes('दार्शनिक') ||
                        titleLower.includes('जीवन यात्रा') ||
                        titleLower.includes('रणनीतिक') ||
                        titleLower.includes('enseñanzas filosóficas') ||
                        titleLower.includes('camino de vida') ||
                        titleLower.includes('principios estratégicos') ||
                        titleLower.includes('философские') ||
                        titleLower.includes('жизненный путь') ||
                        titleLower.includes('стратегические принципы') ||
                        titleLower.includes('哲学') ||
                        titleLower.includes('人生历程') ||
                        titleLower.includes('战略原则') ||
                        titleLower.includes('الفلسفية') ||
                        titleLower.includes('مسيرة الحياة') ||
                        titleLower.includes('المبادئ الاستراتيجية') ||
                        titleLower.includes('enseignements philosophiques') ||
                        titleLower.includes('parcours de vie') ||
                        titleLower.includes('principes stratégiques') ||
                        titleLower.includes('ensinamentos filosóficos') ||
                        titleLower.includes('jornada de vida') ||
                        titleLower.includes('princípios estratégicos') ||
                        titleLower.includes('philosophische') ||
                        titleLower.includes('lebensweg') ||
                        titleLower.includes('strategische prinzipien') ||
                        titleLower.includes('哲学の教え') ||
                        titleLower.includes('人生の歩み') ||
                        titleLower.includes('戦略の原則') ||
                        titleLower.includes('철학적 가르침') ||
                        titleLower.includes('삶의 여정') ||
                        titleLower.includes('전략 원칙')
                    ) {
                        atomicIcon = 'compass';
                    } else if (
                        titleLower.includes('limits and') ||
                        titleLower.includes('সীমাবদ্ধতা') ||
                        titleLower.includes('सीमा') ||
                        titleLower.includes('límites y') ||
                        titleLower.includes('ограничения') ||
                        titleLower.includes('局限与') ||
                        titleLower.includes('الحدود و') ||
                        titleLower.includes('limites et') ||
                        titleLower.includes('limites e') ||
                        titleLower.includes('grenzen und') ||
                        titleLower.includes('限界と') ||
                        titleLower.includes('한계와')
                    ) {
                        atomicIcon = 'scale';
                    } else if (
                        titleLower.includes('major concepts') ||
                        titleLower.includes('প্রধান ধারণা') ||
                        titleLower.includes('মতবাদ') ||
                        titleLower.includes('তত্ত্ব') ||
                        titleLower.includes('प्रमुख अवधारणाएं') ||
                        titleLower.includes('प्रमुख अवधारणाएँ') ||
                        titleLower.includes('conceptos principales') ||
                        titleLower.includes('conceptos y argumentos') ||
                        titleLower.includes('ключевые концепции') ||
                        titleLower.includes('основные концепции') ||
                        titleLower.includes('主要概念') ||
                        titleLower.includes('المفاهيم') ||
                        titleLower.includes('concepts majeurs') ||
                        titleLower.includes('concepts et arguments') ||
                        titleLower.includes('conceitos principais') ||
                        titleLower.includes('principais conceitos') ||
                        titleLower.includes('conceitos e argumentos principais') ||
                        titleLower.includes('wichtigste konzepte') ||
                        titleLower.includes('wichtige konzepte') ||
                        titleLower.includes('主要な概念') ||
                        titleLower.includes('주요 개념')
                    ) {
                        atomicIcon = 'brain';
                    } else if (
                        titleLower.includes('important lessons') ||
                        titleLower.includes('key insights') ||
                        titleLower.includes('গুরুত্বপূর্ণ শিক্ষা') ||
                        titleLower.includes('মূল উপলব্ধি') ||
                        titleLower.includes('কী শেখা যায়') ||
                        titleLower.includes('महत्वपूर्ण सीख') ||
                        titleLower.includes('महत्वपूर्ण शिक्षाएं') ||
                        titleLower.includes('मुख्य अंतर्दृष्टि') ||
                        titleLower.includes('क्या सीख') ||
                        titleLower.includes('lecciones importantes') ||
                        titleLower.includes('ideas clave') ||
                        titleLower.includes('важнейшие уроки') ||
                        titleLower.includes('важные уроки') ||
                        titleLower.includes('ключевые выводы') ||
                        titleLower.includes('重要启示') ||
                        titleLower.includes('深刻洞见') ||
                        titleLower.includes('دروس وعبر') ||
                        titleLower.includes('دروس هامة') ||
                        titleLower.includes('أهم الرؤى') ||
                        titleLower.includes('الدروس المستفادة') ||
                        titleLower.includes('leçons importantes') ||
                        titleLower.includes('idées clés') ||
                        titleLower.includes('lições importantes') ||
                        titleLower.includes('lições essenciais') ||
                        titleLower.includes('bedeutende lehren') ||
                        titleLower.includes('wichtige lehren') ||
                        titleLower.includes('zentrale erkenntnisse') ||
                        titleLower.includes('重要な教訓') ||
                        titleLower.includes('重要な洞察') ||
                        titleLower.includes('중요한 교훈') ||
                        titleLower.includes('핵심 통찰')
                    ) {
                        atomicIcon = 'bookmark-check';
                    } else if (
                        titleLower.includes('takeaway') ||
                        titleLower.includes('enduring legacy') ||
                        titleLower.includes('lasting reflection') ||
                        titleLower.includes('চূড়ান্ত শিক্ষা') ||
                        titleLower.includes('চূড়ান্ত শিক্ষা') ||
                        titleLower.includes('চূড়ান্ত বার্তা') ||
                        titleLower.includes('চিরন্তন আবেদন') ||
                        titleLower.includes('अंतिम निष्कर्ष') ||
                        titleLower.includes('शाश्वत संदेश') ||
                        titleLower.includes('conclusión final') ||
                        titleLower.includes('legado') ||
                        titleLower.includes('главный вывод') ||
                        titleLower.includes('итоговый вывод') ||
                        titleLower.includes('终极结语') ||
                        titleLower.includes('最终总结') ||
                        titleLower.includes('最终结语') ||
                        titleLower.includes('الخلاصة النهائية') ||
                        titleLower.includes('enseignement final') ||
                        titleLower.includes('conclusion finale') ||
                        titleLower.includes('lição final') ||
                        titleLower.includes('conclusão final') ||
                        titleLower.includes('schlussfolgerung') ||
                        titleLower.includes('abschließendes fazit') ||
                        titleLower.includes('最終的な結論') ||
                        titleLower.includes('最終的なまとめ') ||
                        titleLower.includes('최종 교훈') ||
                        titleLower.includes('최종 요약') ||
                        titleLower.includes('최종 결론')
                    ) {
                        atomicIcon = 'flag';
                    }
                }

                // Default icon mapping for all other books / screens
                let icon = '';
                if (!cleanEditorial && !atomicHabitsRefinement) {
                    if (titleLower.includes('book introduction') || titleLower.includes('পরিচিতি') || titleLower.includes('परिचय') || titleLower.includes('introducción') || titleLower.includes('введение') || titleLower.includes('简介') || titleLower.includes('مقدمة') || titleLower.includes('présentation') || titleLower.includes('bucheinführung') || titleLower.includes('紹介') || titleLower.includes('소개')) {
                        icon = '📖';
                    } else if (titleLower.includes('কেন তিনি') || titleLower.includes('why ') || titleLower.includes('important') || titleLower.includes('গুরুত্বপূর্ণ') || titleLower.includes('महत्वपूर्ण') || titleLower.includes('importante') || titleLower.includes('важн') || titleLower.includes('重要') || titleLower.includes('مهم') || titleLower.includes('bedeutend') || titleLower.includes('중요')) {
                        icon = '✨';
                    } else if (titleLower.includes('মানুষ হিসেবে') || titleLower.includes('চিন্তা') || titleLower.includes('স্বভাব') || titleLower.includes('worldview') || titleLower.includes('person') || titleLower.includes('mindset') || titleLower.includes('विचार') || titleLower.includes('filosofía') || titleLower.includes('мировоззрение') || titleLower.includes('思想') || titleLower.includes('فكر') || titleLower.includes('weltanschauung') || titleLower.includes('사상')) {
                        icon = '🧭';
                    } else if (titleLower.includes('কাজ') || titleLower.includes('সৃষ্টি') || titleLower.includes('আবিষ্কার') || titleLower.includes('সাহিত্য') || titleLower.includes('আন্দোলন') || titleLower.includes('work') || titleLower.includes('discover') || titleLower.includes('creation') || titleLower.includes('कृति') || titleLower.includes('खोज') || titleLower.includes('obras') || titleLower.includes('труды') || titleLower.includes('открытия') || titleLower.includes('作品') || titleLower.includes('أعمال') || titleLower.includes('œuvres') || titleLower.includes('werke') || titleLower.includes('業績') || titleLower.includes('업적')) {
                        icon = '💼';
                    } else if (titleLower.includes('ঘটনা') || titleLower.includes('সময়ের ক্রমে') || titleLower.includes('জীবনপ্রবাহ') || titleLower.includes('timeline') || titleLower.includes('life events') || titleLower.includes('समयरेखा') || titleLower.includes('घटना') || titleLower.includes('cronología') || titleLower.includes('хронология') || titleLower.includes('时间线') || titleLower.includes('الخط الزمني') || titleLower.includes('chronologie') || titleLower.includes('zeitleiste') || titleLower.includes('年表') || titleLower.includes('연표')) {
                        icon = '⏳';
                    } else if (titleLower.includes('প্রভাব') || titleLower.includes('অবদান') || titleLower.includes('অর্জন') || titleLower.includes('impact') || titleLower.includes('achievement') || titleLower.includes('legacy') || titleLower.includes('प्रभाव') || titleLower.includes('उपलब्धि') || titleLower.includes('impacto') || titleLower.includes('влияние') || titleLower.includes('影响') || titleLower.includes('أثر') || titleLower.includes('einfluss') || titleLower.includes('影響') || titleLower.includes('영향')) {
                        icon = '🌍';
                    } else if (titleLower.includes('সমালোচনা') || titleLower.includes('মতভেদ') || titleLower.includes('বিতর্ক') || titleLower.includes('criticism') || titleLower.includes('controvers') || titleLower.includes('challenge') || titleLower.includes('आलोचना') || titleLower.includes('crítica') || titleLower.includes('критика') || titleLower.includes('争议') || titleLower.includes('نقد') || titleLower.includes('kritik') || titleLower.includes('批判') || titleLower.includes('비판')) {
                        icon = '⚖️';
                    } else if (titleLower.includes('সূত্র') || titleLower.includes('তথ্যসূত্র') || titleLower.includes('আরও জানতে') || titleLower.includes('source') || titleLower.includes('related') || titleLower.includes('स्रोत') || titleLower.includes('fuentes') || titleLower.includes('источники') || titleLower.includes('来源') || titleLower.includes('مصادر') || titleLower.includes('quellen') || titleLower.includes('出典') || titleLower.includes('출처')) {
                        icon = '📜';
                    } else if (titleLower.includes('main idea') || titleLower.includes('মূল ভাবনা') || titleLower.includes('मूल विचार') || titleLower.includes('idea principal') || titleLower.includes('главная мысль') || titleLower.includes('核心主旨') || titleLower.includes('الفكرة الأساسية') || titleLower.includes('idée centrale') || titleLower.includes('ideia central') || titleLower.includes('hauptidee') || titleLower.includes('メインアイデア') || titleLower.includes('핵심 아이디어')) {
                        icon = '🎯';
                    } else if (titleLower.includes('major concepts') || titleLower.includes('প্রধান ধারণা') || titleLower.includes('মতবাদ') || titleLower.includes('তত্ত্ব') || titleLower.includes('प्रमुख अवधारणाएं') || titleLower.includes('conceptos principales') || titleLower.includes('ключевые концепции') || titleLower.includes('主要概念') || titleLower.includes('المفاهيم') || titleLower.includes('concepts majeurs') || titleLower.includes('wichtigste konzepte') || titleLower.includes('主要な概念') || titleLower.includes('주요 개념')) {
                        icon = '🧠';
                    } else if (titleLower.includes('important lessons') || titleLower.includes('গুরুত্বপূর্ণ শিক্ষা') || titleLower.includes('কী শেখা যায়') || titleLower.includes('ভাবনার') || titleLower.includes('महत्वपूर्ण सीख') || titleLower.includes('क्या सीख') || titleLower.includes('lecciones importantes') || titleLower.includes('важнейшие уроки') || titleLower.includes('重要启示') || titleLower.includes('دروس وعبر') || titleLower.includes('leçons importantes') || titleLower.includes('lições importantes') || titleLower.includes('bedeutende lehren') || titleLower.includes('重要な教訓') || titleLower.includes('중요한 교훈')) {
                        icon = '🎓';
                    } else if (titleLower.includes('takeaway') || titleLower.includes('চূড়ান্ত শিক্ষা') || titleLower.includes('अंतिम निष्कर्ष') || titleLower.includes('conclusión final') || titleLower.includes('главный вывод') || titleLower.includes('终极结语') || titleLower.includes('الخلاصة النهائية') || titleLower.includes('enseignement final') || titleLower.includes('lição final') || titleLower.includes('schlussfolgerung') || titleLower.includes('最終的な結論') || titleLower.includes('최종 교훈')) {
                        icon = '🌟';
                    }
                }

                return (
                    <div key={index} className="prose prose-slate dark:prose-invert max-w-none">
                        {section.title && (
                            cleanEditorial ? (
                                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 mt-0 mb-4 flex items-center gap-3 border-b border-slate-200/80 dark:border-slate-700/80 pb-2.5 tracking-tight">
                                    <span className="w-1 h-5 rounded-full bg-amber-600 dark:bg-amber-500 shrink-0" />
                                    <span>{section.title.replace(/📖|🎯|🧠|🎓|🌟|💡|✨|🧭|💼|⏳|🌍|⚖️|📜/g, '').trim()}</span>
                                </h2>
                            ) : (
                                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 dark:text-slate-100 mt-0 mb-5 flex items-center gap-3 border-b border-slate-200 dark:border-slate-800/60 pb-3">
                                    {atomicHabitsRefinement && atomicIcon ? (
                                        renderAtomicHabitsIcon(atomicIcon)
                                    ) : (
                                        icon && <span className="text-2xl">{icon}</span>
                                    )}
                                    <span>{section.title.replace(/📖|🎯|🧠|🎓|🌟|💡|✨/g, '').trim()}</span>
                                </h2>
                            )
                        )}
                        <div className="text-base sm:text-lg">
                            {renderContent(section.content, index)}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default MarkdownRenderer;

