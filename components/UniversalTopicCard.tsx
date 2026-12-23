import React, { useState } from 'react';
import { getSubjectSymbol } from './SymbolicIcons';
import { getSubjectTheme, type SubjectThemePalette } from '../services/subjectThemeConfig';
import type {
  NormalizedExpandableItem,
  NormalizedRelatedConcept,
  NormalizedSourceItem,
  NormalizedTopicSection,
  NormalizedUniversalTopicCardData,
} from '../services/topicCardAdapter';
import type { Language } from '../types';

const TOPIC_CARD_UI: Record<Language, {
  diagramPlaceholder: string;
  relatedConcepts: string;
  tapToPreview: string;
  closePreview: string;
  readFullTopic: string;
  sourcesAndRefs: string;
  viewSource: string;
  prevTopic: string;
  nextTopic: string;
  allTopics: string;
  summaryFooterHint: string;
  openTopic: string;
}> = {
  en: {
    diagramPlaceholder: 'Reserved space for scientific diagram or visual illustration',
    relatedConcepts: 'Related Concepts',
    tapToPreview: 'Tap to preview',
    closePreview: 'Close preview',
    readFullTopic: 'Read full topic',
    sourcesAndRefs: 'Sources & References',
    viewSource: 'View source',
    prevTopic: 'Previous Topic',
    nextTopic: 'Next Topic',
    allTopics: '← All Topics',
    summaryFooterHint: 'Core concept, observation & real-life examples',
    openTopic: 'Open topic →',
  },
  bn: {
    diagramPlaceholder: 'দৃশ্যমান চিত্র ও বৈজ্ঞানিক ডায়াগ্রামের নির্ধারিত স্থান',
    relatedConcepts: 'সম্পর্কিত ধারণা',
    tapToPreview: 'সংক্ষিপ্ত পরিচিতির জন্য চাপুন',
    closePreview: 'বন্ধ করুন',
    readFullTopic: 'এই টপিকটি সম্পূর্ণ পড়ুন',
    sourcesAndRefs: 'আরও জানার সূত্র ও তথ্যসূত্র',
    viewSource: 'সূত্র দেখুন',
    prevTopic: 'পূর্ববর্তী পাঠ',
    nextTopic: 'পরবর্তী পাঠ',
    allTopics: '← সকল টপিকে ফিরে যান',
    summaryFooterHint: 'মূল ধারণা, পর্যবেক্ষণ ও বাস্তব উদাহরণ',
    openTopic: 'পাঠটি খুলুন →',
  },
  ru: {
    diagramPlaceholder: 'Место для научной схемы или визуальной иллюстрации',
    relatedConcepts: 'Связанные понятия',
    tapToPreview: 'Нажмите для просмотра',
    closePreview: 'Закрыть',
    readFullTopic: 'Читать тему полностью',
    sourcesAndRefs: 'Источники и ссылки',
    viewSource: 'Источник',
    prevTopic: 'Предыдущая тема',
    nextTopic: 'Следующая тема',
    allTopics: '← Все темы',
    summaryFooterHint: 'Основная концепция, наблюдения и примеры из жизни',
    openTopic: 'Открыть тему →',
  },
  es: {
    diagramPlaceholder: 'Espacio reservado para diagrama científico o ilustración visual',
    relatedConcepts: 'Conceptos relacionados',
    tapToPreview: 'Toca para vista previa',
    closePreview: 'Cerrar vista previa',
    readFullTopic: 'Leer tema completo',
    sourcesAndRefs: 'Fuentes y referencias',
    viewSource: 'Ver fuente',
    prevTopic: 'Tema anterior',
    nextTopic: 'Siguiente tema',
    allTopics: '← Todos los temas',
    summaryFooterHint: 'Concepto clave, observación y ejemplos reales',
    openTopic: 'Abrir tema →',
  },
  zh: {
    diagramPlaceholder: '科学图表或视觉插图预留区域',
    relatedConcepts: '相关概念',
    tapToPreview: '点击预览',
    closePreview: '关闭预览',
    readFullTopic: '阅读完整主题',
    sourcesAndRefs: '来源与参考资料',
    viewSource: '查看来源',
    prevTopic: '上一主题',
    nextTopic: '下一主题',
    allTopics: '← 所有主题',
    summaryFooterHint: '核心概念、观察与现实生活示例',
    openTopic: '打开主题 →',
  },
  hi: {
    diagramPlaceholder: 'वैज्ञानिक आरेख या दृश्य चित्रण के लिए निर्धारित स्थान',
    relatedConcepts: 'संबंधित अवधारणाएं',
    tapToPreview: 'संक्षिप्त परिचय के लिए टैप करें',
    closePreview: 'बंद करें',
    readFullTopic: 'यह टॉपिक पूरा पढ़ें',
    sourcesAndRefs: 'स्रोत और संदर्भ',
    viewSource: 'स्रोत देखें',
    prevTopic: 'पिछला पाठ',
    nextTopic: 'अगला पाठ',
    allTopics: '← सभी टॉपिक्स पर वापस जाएं',
    summaryFooterHint: 'मूल अवधारणा, अवलोकन और वास्तविक जीवन के उदाहरण',
    openTopic: 'पाठ खोलें →',
  },
  ar: {
    diagramPlaceholder: 'مساحة مخصصة للمخطط العلمي أو الرسم التوضيحي',
    relatedConcepts: 'مفاهيم ذات صلة',
    tapToPreview: 'اضغط للمعاينة',
    closePreview: 'إغلاق المعاينة',
    readFullTopic: 'قراءة الموضوع كاملاً',
    sourcesAndRefs: 'المصادر والمراجع',
    viewSource: 'عرض المصدر',
    prevTopic: 'الدرس السابق',
    nextTopic: 'الدرس التالي',
    allTopics: '← جميع المواضيع',
    summaryFooterHint: 'المفهوم الأساسي والملاحظة وأمثلة من الواقع',
    openTopic: 'فتح الدرس →',
  },
  fr: {
    diagramPlaceholder: 'Espace réservé au schéma scientifique ou à l’illustration visuelle',
    relatedConcepts: 'Concepts associés',
    tapToPreview: 'Appuyez pour un aperçu',
    closePreview: 'Fermer l’aperçu',
    readFullTopic: 'Lire le sujet complet',
    sourcesAndRefs: 'Sources et références',
    viewSource: 'Voir la source',
    prevTopic: 'Sujet précédent',
    nextTopic: 'Sujet suivant',
    allTopics: '← Tous les sujets',
    summaryFooterHint: 'Concept clé, observation et exemples concrets',
    openTopic: 'Ouvrir le sujet →',
  },
  pt: {
    diagramPlaceholder: 'Espaço reservado para diagrama científico ou ilustração visual',
    relatedConcepts: 'Conceitos Relacionados',
    tapToPreview: 'Toque para visualizar',
    closePreview: 'Fechar prévia',
    readFullTopic: 'Ler tópico completo',
    sourcesAndRefs: 'Fontes e Referências',
    viewSource: 'Ver fonte',
    prevTopic: 'Tópico Anterior',
    nextTopic: 'Próximo Tópico',
    allTopics: '← Todos os Tópicos',
    summaryFooterHint: 'Conceito central, observação e exemplos reais',
    openTopic: 'Abrir tópico →',
  },
  de: {
    diagramPlaceholder: 'Reservierter Bereich für wissenschaftliches Diagramm oder Illustration',
    relatedConcepts: 'Verwandte Konzepte',
    tapToPreview: 'Für Vorschau tippen',
    closePreview: 'Vorschau schließen',
    readFullTopic: 'Vollständiges Thema lesen',
    sourcesAndRefs: 'Quellen & Referenzen',
    viewSource: 'Quelle ansehen',
    prevTopic: 'Vorheriges Thema',
    nextTopic: 'Nächstes Thema',
    allTopics: '← Alle Themen',
    summaryFooterHint: 'Kernkonzept, Beobachtung & Beispiele aus dem Alltag',
    openTopic: 'Thema öffnen →',
  },
  ja: {
    diagramPlaceholder: '科学図解・ビジュアルイラスト用のスペース',
    relatedConcepts: '関連する概念',
    tapToPreview: 'タップしてプレビュー',
    closePreview: 'プレビューを閉じる',
    readFullTopic: 'トピックの全文を読む',
    sourcesAndRefs: '出典・参考文献',
    viewSource: '出典を見る',
    prevTopic: '前のトピック',
    nextTopic: '次のトピック',
    allTopics: '← すべてのトピック',
    summaryFooterHint: '基本概念・観察・実生活の例',
    openTopic: 'トピックを開く →',
  },
  ko: {
    diagramPlaceholder: '과학 다이어그램 및 시각 자료 영역',
    relatedConcepts: '관련 개념',
    tapToPreview: '탭하여 미리보기',
    closePreview: '미리보기 닫기',
    readFullTopic: '주제 전체 읽기',
    sourcesAndRefs: '출처 및 참고문헌',
    viewSource: '출처 보기',
    prevTopic: '이전 주제',
    nextTopic: '다음 주제',
    allTopics: '← 모든 주제',
    summaryFooterHint: '핵심 개념, 관찰 및 실생활 예시',
    openTopic: '주제 열기 →',
  },
};

// ============================================================================
// A. SubjectHeader (Part 5.A)
// ============================================================================
export interface SubjectHeaderProps {
  subjectId: string;
  subjectName: string;
  categoryLabel?: string;
  theme: SubjectThemePalette;
}

export const SubjectHeader: React.FC<SubjectHeaderProps> = ({
  subjectId,
  subjectName,
  categoryLabel,
  theme,
}) => {
  return (
    <div className="flex items-center gap-2 text-[12px] leading-[1.4] font-semibold tracking-wide">
      <span
        className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
        style={{
          backgroundColor: theme.accentBackground,
          color: theme.accent,
        }}
        aria-hidden="true"
      >
        {getSubjectSymbol(subjectId, 'w-3.5 h-3.5')}
      </span>
      <span style={{ color: theme.accent }} className="dark:text-blue-300">
        {subjectName}
      </span>
      {categoryLabel && (
        <>
          <span className="text-[#64748B] dark:text-slate-500" aria-hidden="true">
            ·
          </span>
          <span className="text-[#64748B] dark:text-slate-400 font-normal">
            {categoryLabel}
          </span>
        </>
      )}
    </div>
  );
};

// ============================================================================
// B. LevelHeader (Part 5.B)
// ============================================================================
export interface LevelHeaderProps {
  numberLabel: string;
  name: string;
  description?: string;
}

export const LevelHeader: React.FC<LevelHeaderProps> = ({
  numberLabel,
  name,
  description,
}) => {
  return (
    <div className="text-[11.5px] sm:text-[12px] leading-[1.45] text-[#64748B] dark:text-slate-400">
      <div className="flex flex-wrap items-center gap-1.5 font-medium">
        <span>{numberLabel}</span>
        <span aria-hidden="true">·</span>
        <span>{name}</span>
      </div>
      {description && (
        <p className="mt-0.5 text-[12px] text-[#64748B] dark:text-slate-400 font-normal">
          {description}
        </p>
      )}
    </div>
  );
};

// ============================================================================
// C. TopicHeader (Part 5.C)
// ============================================================================
export interface TopicHeaderProps {
  topicNumberLabel: string;
  title: string;
  subtitle?: string;
  theme: SubjectThemePalette;
}

export const TopicHeader: React.FC<TopicHeaderProps> = ({
  topicNumberLabel,
  title,
  subtitle,
  theme,
}) => {
  return (
    <header className="pt-1">
      <div
        className="text-[12px] font-semibold tracking-wide mb-1.5"
        style={{ color: theme.accent }}
      >
        {topicNumberLabel}
      </div>
      <h1 className="text-[25px] sm:text-[28px] font-bold text-[#172638] dark:text-slate-100 leading-[1.35] tracking-tight break-words">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 text-[15px] leading-[1.6] text-[#64748B] dark:text-slate-300 font-normal">
          {subtitle}
        </p>
      )}
    </header>
  );
};

// ============================================================================
// D. TopicImageArea (Part 5.D — 16:9 Reserved Frame & Balanced Empty Placeholder)
// ============================================================================
export interface TopicImageAreaProps {
  subjectId: string;
  imageUrl?: string;
  alt: string;
  caption?: string;
  language: Language;
  theme: SubjectThemePalette;
}

export const TopicImageArea: React.FC<TopicImageAreaProps> = ({
  subjectId,
  imageUrl,
  alt,
  caption,
  language,
  theme,
}) => {
  const ui = TOPIC_CARD_UI[language] || TOPIC_CARD_UI.en;

  return (
    <figure className="w-full">
      <div
        className="relative w-full aspect-[16/9] rounded-[12px] overflow-hidden border border-[#E7EBF0] dark:border-slate-700/80 bg-[#F1F5F9] dark:bg-slate-800/70 flex items-center justify-center"
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={alt}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          /* Refined Scientific Editorial Placeholder (16:9 reserved area) */
          <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center select-none">
            {/* Subtle Editorial Coordinate Grid Lines */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none opacity-45 dark:opacity-20"
               xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <pattern
                  id={`editorial-grid-${subjectId}`}
                  width="32"
                  height="32"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 32 0 L 0 0 0 32"
                    fill="none"
                    stroke="#E7EBF0"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#editorial-grid-${subjectId})`} />
            </svg>

            {/* Minimal Visual Anchor */}
            <div
              className="relative z-10 w-12 h-12 rounded-xl flex items-center justify-center mb-2.5 border"
              style={{
                backgroundColor: theme.accentBackground,
                borderColor: theme.accentBorder,
                color: theme.accent,
              }}
            >
              {getSubjectSymbol(subjectId, 'w-6 h-6')}
            </div>

            <span className="relative z-10 text-[12.5px] sm:text-[13px] font-medium text-[#64748B] dark:text-slate-400">
              {ui.diagramPlaceholder}
            </span>
          </div>
        )}
      </div>

      {caption && (
        <figcaption className="mt-2 text-[12.5px] leading-[1.5] text-[#64748B] dark:text-slate-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

// ============================================================================
// E. MainExplanation (Part 5.E)
// ============================================================================
export interface MainExplanationProps {
  paragraphs: string[];
}

export const MainExplanation: React.FC<MainExplanationProps> = ({ paragraphs }) => {
  if (!paragraphs || paragraphs.length === 0) return null;

  return (
    <div className="space-y-4">
      {paragraphs.map((paragraph, index) => (
        <p
          key={index}
          className="text-[15.5px] sm:text-[16px] text-[#172638] dark:text-slate-200 leading-[1.85] font-normal tracking-[0.005em]"
        >
          {paragraph}
        </p>
      ))}
    </div>
  );
};

// ============================================================================
// F. TopicSection & ImportantInfoBlock (Part 5.F)
// ============================================================================
export interface TopicSectionProps {
  section: NormalizedTopicSection;
  theme: SubjectThemePalette;
}

export const TopicSection: React.FC<TopicSectionProps> = ({ section, theme }) => {
  return (
    <section className="pt-5 border-t border-[#E7EBF0] dark:border-slate-700/70 space-y-3">
      <h2 className="text-[17px] font-semibold text-[#172638] dark:text-slate-100 leading-[1.45]">
        {section.heading}
      </h2>

      {section.paragraphs.length > 0 && (
        <div className="space-y-3.5">
          {section.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="text-[15.5px] sm:text-[16px] text-[#172638] dark:text-slate-200 leading-[1.85]"
            >
              {p}
            </p>
          ))}
        </div>
      )}

      {section.bullets.length > 0 && (
        <ul className="space-y-2 pt-1">
          {section.bullets.map((bullet, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-[15px] sm:text-[15.5px] text-[#172638] dark:text-slate-200 leading-[1.75]"
            >
              <span
                className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0"
                style={{ backgroundColor: theme.accent }}
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {section.highlight && (
        <div
          className="p-3.5 rounded-xl text-[14.5px] leading-[1.7] text-[#172638] dark:text-slate-200"
          style={{ backgroundColor: theme.accentBackground }}
        >
          {section.highlight}
        </div>
      )}
    </section>
  );
};

export interface ImportantInfoBlockProps {
  info: NormalizedTopicSection;
  theme: SubjectThemePalette;
}

export const ImportantInfoBlock: React.FC<ImportantInfoBlockProps> = ({ info, theme }) => {
  return (
    <div
      className="p-4 sm:p-5 rounded-xl border space-y-2"
      style={{
        backgroundColor: theme.accentBackground,
        borderColor: theme.accentBorder,
      }}
    >
      <h3
        className="text-[14px] font-semibold leading-[1.4]"
        style={{ color: theme.accent }}
      >
        {info.heading}
      </h3>
      {info.paragraphs.map((p, idx) => (
        <p
          key={idx}
          className="text-[15px] text-[#172638] dark:text-slate-200 leading-[1.75]"
        >
          {p}
        </p>
      ))}
    </div>
  );
};

// ============================================================================
// G. RelatedConcepts (Part 5.G)
// ============================================================================
export interface RelatedConceptsProps {
  concepts: NormalizedRelatedConcept[];
  language: Language;
  theme: SubjectThemePalette;
  onSelectTopic?: (topicId: string) => void;
}

export const RelatedConcepts: React.FC<RelatedConceptsProps> = ({
  concepts,
  language,
  theme,
  onSelectTopic,
}) => {
  const [activeConceptId, setActiveConceptId] = useState<string | null>(null);
  const ui = TOPIC_CARD_UI[language] || TOPIC_CARD_UI.en;

  if (!concepts || concepts.length === 0) return null;

  const activeConcept = concepts.find((c) => c.id === activeConceptId) || null;

  const handleToggleConcept = (id: string) => {
    setActiveConceptId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="pt-5 border-t border-[#E7EBF0] dark:border-slate-700/70">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-[13px] font-semibold text-[#64748B] dark:text-slate-400 tracking-wide">
          {ui.relatedConcepts}
        </h2>
        <span className="text-[11.5px] text-[#64748B] dark:text-slate-500">
          {ui.tapToPreview}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {concepts.map((concept) => {
          const isSelected = activeConceptId === concept.id;
          return (
            <button
              key={concept.id}
              type="button"
              onClick={() => handleToggleConcept(concept.id)}
              aria-expanded={isSelected}
              className={`px-3.5 py-2 rounded-lg text-[13.5px] font-medium transition-colors duration-150 cursor-pointer border text-start flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 ${
                isSelected
                  ? 'dark:!bg-blue-950/60 dark:!border-blue-400/70 dark:!text-blue-300'
                  : 'bg-[#F1F5F9] dark:bg-slate-800 border-[#E7EBF0] dark:border-slate-700 text-[#172638] dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-700/80'
              }`}
              style={
                isSelected
                  ? {
                      backgroundColor: theme.accentBackground,
                      borderColor: theme.accent,
                      color: theme.accent,
                    }
                  : undefined
              }
            >
              <span>{concept.title}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  isSelected ? 'rotate-180' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          );
        })}
      </div>

      {/* Inline Concept Preview Panel (opens smoothly on tap) */}
      {activeConcept && (
        <div
          className="mt-3 p-4 rounded-xl border border-[#E7EBF0] dark:border-slate-700 bg-[#F1F5F9] dark:bg-slate-800/80 space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              {activeConcept.topicOrderLabel && (
                <span
                  className="text-[11.5px] font-semibold"
                  style={{ color: theme.accent }}
                >
                  {activeConcept.topicOrderLabel}
                </span>
              )}
              <h3 className="text-[14.5px] font-semibold text-[#172638] dark:text-slate-100 truncate">
                {activeConcept.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setActiveConceptId(null)}
              className="text-[12px] text-[#64748B] hover:text-[#172638] dark:hover:text-slate-200 px-1.5 py-0.5 cursor-pointer"
              aria-label={ui.closePreview}
            >
              ✕
            </button>
          </div>

          {activeConcept.summary && (
            <p className="text-[13.5px] sm:text-[14px] text-[#172638] dark:text-slate-300 leading-[1.7]">
              {activeConcept.summary}
            </p>
          )}

          {activeConcept.topicId && onSelectTopic && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => onSelectTopic(activeConcept.topicId!)}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold cursor-pointer hover:underline"
                style={{ color: theme.accent }}
              >
                <span>
                  {ui.readFullTopic}
                </span>
                <span aria-hidden="true" className="inline-block rtl:rotate-180">→</span>
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

// ============================================================================
// Part 6 — ExpandableSection (Independent Accordion Row)
// ============================================================================
export interface ExpandableSectionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export const ExpandableSection: React.FC<ExpandableSectionProps> = ({
  title,
  children,
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(defaultOpen);

  return (
    <div className="border-b border-[#E7EBF0] dark:border-slate-700/70 last:border-b-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full py-3.5 flex items-center justify-between gap-3 text-start cursor-pointer focus:outline-none group"
      >
        <span className="text-[14.5px] sm:text-[15px] font-semibold text-[#172638] dark:text-slate-200 group-hover:text-[#285A9E] dark:group-hover:text-blue-400 transition-colors">
          {title}
        </span>
        <span className="w-6 h-6 rounded-md flex items-center justify-center text-[#64748B] dark:text-slate-400 shrink-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`w-4 h-4 transition-transform duration-150 ${
              isOpen ? 'rotate-180' : ''
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>

      {isOpen && (
        <div className="pb-4 pt-0.5 space-y-3 text-[14.5px] sm:text-[15px] text-[#172638] dark:text-slate-300 leading-[1.8]">
          {children}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// AdditionalInformation (Part 6.A, 6.B, 6.C)
// ============================================================================
export interface AdditionalInformationProps {
  sections: NormalizedExpandableItem[];
  theme: SubjectThemePalette;
}

export const AdditionalInformation: React.FC<AdditionalInformationProps> = ({
  sections,
  theme,
}) => {
  if (!sections || sections.length === 0) return null;

  return (
    <section className="pt-4 border-t border-[#E7EBF0] dark:border-slate-700/70">
      <div className="rounded-xl bg-[#F1F5F9] dark:bg-slate-800/60 px-4 border border-[#E7EBF0] dark:border-slate-700/70">
        {sections.map((sec) => (
          <ExpandableSection key={sec.id} title={sec.title}>
            {sec.paragraphs.map((p, idx) => (
              <p key={idx} className="leading-[1.8]">
                {p}
              </p>
            ))}
            {sec.bullets.length > 0 && (
              <ul className="space-y-2">
                {sec.bullets.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0"
                      style={{ backgroundColor: theme.accent }}
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </ExpandableSection>
        ))}
      </div>
    </section>
  );
};

// ============================================================================
// H. SourceReferences (Part 5.H & Part 6.D)
// ============================================================================
export interface SourceReferencesProps {
  sources: NormalizedSourceItem[];
  language: Language;
  theme: SubjectThemePalette;
}

export const SourceReferences: React.FC<SourceReferencesProps> = ({
  sources,
  language,
  theme,
}) => {
  if (!sources || sources.length === 0) return null;
  const ui = TOPIC_CARD_UI[language] || TOPIC_CARD_UI.en;

  return (
    <section className="pt-3 border-t border-[#E7EBF0] dark:border-slate-700/70">
      <ExpandableSection
        title={ui.sourcesAndRefs}
      >
        <ul className="space-y-2 text-[13px] text-[#64748B] dark:text-slate-400">
          {sources.map((src, idx) => (
            <li key={idx} className="flex flex-col sm:flex-row sm:items-center gap-1">
              <span className="font-medium text-[#172638] dark:text-slate-200">
                {src.title}
              </span>
              {src.publicationOrAuthor && (
                <span className="text-[#64748B] dark:text-slate-400">
                  — {src.publicationOrAuthor}
                  {src.year ? ` (${src.year})` : ''}
                </span>
              )}
              {src.url && (
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-medium"
                  style={{ color: theme.accent }}
                >
                  {ui.viewSource}
                </a>
              )}
            </li>
          ))}
        </ul>
      </ExpandableSection>
    </section>
  );
};

// ============================================================================
// UniversalTopicCard (Main Detail Card Orchestrator — Part 5, 7, 8, 9, 10)
// ============================================================================
export interface TopicAdjacentLink {
  id: string;
  topicNumberLabel: string;
  title: string;
}

export interface UniversalTopicCardProps {
  data: NormalizedUniversalTopicCardData;
  language: Language;
  onSelectTopic?: (topicId: string) => void;
  onBack?: () => void;
  prevTopic?: TopicAdjacentLink | null;
  nextTopic?: TopicAdjacentLink | null;
}

export const UniversalTopicCard: React.FC<UniversalTopicCardProps> = ({
  data,
  language,
  onSelectTopic,
  onBack,
  prevTopic,
  nextTopic,
}) => {
  const theme = getSubjectTheme(data.subjectId);
  const ui = TOPIC_CARD_UI[language] || TOPIC_CARD_UI.en;

  return (
    <article
      className="w-full rounded-[16px] bg-[#FFFFFF] dark:bg-slate-850 border border-[#E7EBF0] dark:border-slate-700/80 p-[20px] sm:p-7 md:p-8 space-y-[20px] sm:space-y-[24px] shadow-[0_1px_3px_rgba(23,38,56,0.04)]"
    >
      {/* 1. Subject & Level Identification (Part 5.A & 5.B) */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-[#E7EBF0] dark:border-slate-700/70">
        <SubjectHeader
          subjectId={data.subjectId}
          subjectName={data.subjectName}
          categoryLabel={data.subjectCategoryLabel}
          theme={theme}
        />
        {data.levelInfo && (
          <LevelHeader
            numberLabel={data.levelInfo.numberLabel}
            name={data.levelInfo.name}
            description={data.levelInfo.description}
          />
        )}
      </div>

      {/* 2. Topic Header (Part 5.C) */}
      <TopicHeader
        topicNumberLabel={data.topicNumberLabel}
        title={data.title}
        subtitle={data.subtitle}
        theme={theme}
      />

      {/* 3. Image Area — 16:9 Reserved Frame (Part 5.D) */}
      <TopicImageArea
        subjectId={data.subjectId}
        imageUrl={data.image?.url}
        alt={data.image?.alt || data.title}
        caption={data.image?.caption}
        language={language}
        theme={theme}
      />

      {/* 4. Main Explanation (Part 5.E) */}
      <MainExplanation paragraphs={data.mainExplanationParagraphs} />

      {/* 5. Optional Concept Explanation Sections & Key Info (Part 5.F) */}
      {data.conceptSections.map((section) => (
        <TopicSection key={section.id} section={section} theme={theme} />
      ))}

      {data.importantInfo && (
        <ImportantInfoBlock info={data.importantInfo} theme={theme} />
      )}

      {/* 6. Related Concepts (Part 5.G) */}
      <RelatedConcepts
        concepts={data.relatedConcepts}
        language={language}
        theme={theme}
        onSelectTopic={onSelectTopic}
      />

      {/* 7. Optional Expandable Information (Part 6) */}
      <AdditionalInformation
        sections={data.expandableSections}
        theme={theme}
      />

      {/* 8. Sources and References (Part 5.H) */}
      <SourceReferences
        sources={data.sources}
        language={language}
        theme={theme}
      />

      {/* Progressive Sequence Navigation (Prev / Next Topic) */}
      {(prevTopic || nextTopic) && onSelectTopic && (
        <div className="pt-5 border-t border-[#E7EBF0] dark:border-slate-700/70 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prevTopic ? (
            <button
              type="button"
              onClick={() => onSelectTopic(prevTopic.id)}
              className="p-3.5 rounded-xl border border-[#E7EBF0] dark:border-slate-700 bg-[#F1F5F9]/70 dark:bg-slate-800/60 hover:bg-[#EAF1F9] dark:hover:bg-slate-800 transition-colors text-start cursor-pointer"
            >
              <span className="block text-[11.5px] font-medium text-[#64748B] dark:text-slate-400">
                <span aria-hidden="true" className="inline-block rtl:rotate-180 me-1">←</span>
                {ui.prevTopic} ({prevTopic.topicNumberLabel})
              </span>
              <span className="mt-0.5 block text-[14px] font-semibold text-[#172638] dark:text-slate-100 line-clamp-1">
                {prevTopic.title}
              </span>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextTopic && (
            <button
              type="button"
              onClick={() => onSelectTopic(nextTopic.id)}
              className="p-3.5 rounded-xl border text-start sm:text-end transition-colors cursor-pointer dark:!bg-blue-950/30 dark:!border-blue-500/40"
              style={{
                backgroundColor: theme.accentBackground,
                borderColor: theme.accentBorder,
              }}
            >
              <span
                className="block text-[11.5px] font-semibold dark:!text-blue-300"
                style={{ color: theme.accent }}
              >
                {ui.nextTopic} ({nextTopic.topicNumberLabel}) <span aria-hidden="true" className="inline-block rtl:rotate-180 ms-0.5">→</span>
              </span>
              <span className="mt-0.5 block text-[14px] font-semibold text-[#172638] dark:text-slate-100 line-clamp-1">
                {nextTopic.title}
              </span>
            </button>
          )}
        </div>
      )}

      {/* Subtle Editorial Footer Action */}
      {onBack && (
        <div className="pt-4 border-t border-[#E7EBF0] dark:border-slate-700/70 flex items-center justify-between">
          <span className="text-[12.5px] text-[#64748B] dark:text-slate-400">
            {data.subjectName} · {data.topicNumberLabel}
          </span>
          <button
            type="button"
            onClick={onBack}
            className="px-3.5 py-1.5 rounded-lg text-[13px] font-semibold transition-colors cursor-pointer dark:!bg-slate-800 dark:!text-blue-300"
            style={{
              backgroundColor: theme.accentBackground,
              color: theme.accent,
            }}
          >
            {ui.allTopics}
          </button>
        </div>
      )}
    </article>
  );
};

// ============================================================================
// UniversalTopicSummaryCard (Topic Card for Subject / Level Overview)
// ============================================================================
export interface UniversalTopicSummaryCardProps {
  subjectId: string;
  topicNumberLabel: string;
  levelLabel?: string;
  categoryLabel?: string;
  title: string;
  subtitleOrPreview: string;
  language: Language;
  onClick: () => void;
}

export const UniversalTopicSummaryCard: React.FC<UniversalTopicSummaryCardProps> = ({
  subjectId,
  topicNumberLabel,
  levelLabel,
  categoryLabel,
  title,
  subtitleOrPreview,
  language,
  onClick,
}) => {
  const theme = getSubjectTheme(subjectId);
  const ui = TOPIC_CARD_UI[language] || TOPIC_CARD_UI.en;

  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-start rounded-[16px] bg-[#FFFFFF] dark:bg-slate-850 border border-[#E7EBF0] dark:border-slate-700/80 p-[18px] sm:p-[20px] transition-colors duration-150 hover:border-[#285A9E]/50 dark:hover:border-blue-400/50 cursor-pointer group focus:outline-none focus-visible:ring-2"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1 space-y-1.5">
          {/* Top Metadata Line (Clean unboxed editorial metadata) */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] sm:text-[12px] leading-[1.4]">
            <span
              className="font-semibold"
              style={{ color: theme.accent }}
            >
              {topicNumberLabel}
            </span>
            {levelLabel && (
              <>
                <span className="text-[#64748B]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#64748B] dark:text-slate-400 font-medium">
                  {levelLabel}
                </span>
              </>
            )}
            {categoryLabel && (
              <>
                <span className="text-[#64748B]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#64748B] dark:text-slate-400">
                  {categoryLabel}
                </span>
              </>
            )}
          </div>

          {/* Main Topic Title */}
          <h3 className="text-[17px] sm:text-[18.5px] font-bold text-[#172638] dark:text-slate-100 leading-[1.4] group-hover:text-[#285A9E] dark:group-hover:text-blue-400 transition-colors">
            {title}
          </h3>

          {/* Subtitle / Concise Concept Preview */}
          <p className="text-[14px] sm:text-[14.5px] text-[#64748B] dark:text-slate-300 leading-[1.65] line-clamp-2">
            {subtitleOrPreview}
          </p>
        </div>

        {/* Subtle Read Arrow Indicator */}
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-1 transition-colors"
          style={{
            backgroundColor: theme.accentBackground,
            color: theme.accent,
          }}
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4 rtl:rotate-180"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      <div className="mt-3 pt-2.5 border-t border-[#E7EBF0] dark:border-slate-700/60 flex items-center justify-between text-[12px] text-[#64748B] dark:text-slate-400">
        <span>
          {ui.summaryFooterHint}
        </span>
        <span
          className="font-semibold"
          style={{ color: theme.accent }}
        >
          {ui.openTopic}
        </span>
      </div>
    </button>
  );
};

export default UniversalTopicCard;
