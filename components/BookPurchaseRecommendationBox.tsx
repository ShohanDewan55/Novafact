import React from 'react';
import type { Fact, Language } from '../types';
import { BOOK_RECOMMENDATION_I18N, getBookPurchaseLink } from '../services/bookPurchaseLinks';

interface BookPurchaseRecommendationBoxProps {
  book: Fact;
  language: Language;
  bookTitle?: string;
  authorName?: string;
}

export const BookPurchaseRecommendationBox: React.FC<BookPurchaseRecommendationBoxProps> = ({
  book,
  language,
  bookTitle,
  authorName,
}) => {
  const i18n = BOOK_RECOMMENDATION_I18N[language] || BOOK_RECOMMENDATION_I18N.en;
  const purchaseUrl = getBookPurchaseLink(book, language);

  const displayTitle = bookTitle || (
    typeof book.title === 'string'
      ? book.title
      : (book.title?.[language] || book.title?.en || book.title?.bn || book.bookDetail?.originalName?.[language] || book.bookDetail?.originalName?.en || 'Book')
  );

  const displayAuthor = authorName || (
    typeof book.subtitle === 'string'
      ? book.subtitle
      : (book.subtitle?.[language] || book.subtitle?.en || book.subtitle?.bn || book.bookDetail?.authorName?.[language] || book.bookDetail?.authorName?.en || '')
  );

  return (
    <div className="mt-10 mb-6 p-5 sm:p-7 rounded-2xl bg-gradient-to-br from-amber-500/[0.07] via-orange-500/[0.04] to-slate-100/80 dark:from-slate-800/90 dark:via-slate-800/60 dark:to-slate-900 border border-amber-300/50 dark:border-slate-700 shadow-sm relative overflow-hidden transition-all">
      {/* Decorative subtle background icon */}
      <div className="absolute -end-4 -bottom-4 text-amber-500/10 dark:text-amber-400/5 pointer-events-none select-none">
        <svg className="w-36 h-36" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 21l3.52-.93C9.36 20.64 10.64 21 12 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 16c-1.2 0-2.33-.32-3.32-.88l-.24-.14-2.47.65.66-2.4-.15-.25C5.9 14.98 5.6 13.52 5.6 12c0-3.53 2.87-6.4 6.4-6.4s6.4 2.87 6.4 6.4-2.87 6.4-6.4 6.4z" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Top Header Badge */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold tracking-wide uppercase bg-amber-500/20 text-amber-900 dark:text-amber-300 border border-amber-400/30">
            <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <span>{i18n.badge}</span>
          </div>
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {i18n.originalWorkNotice}
          </span>
        </div>

        {/* Heading */}
        <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight leading-snug mb-2">
          {i18n.title}
        </h3>

        {/* Short natural recommendation explanation */}
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
          {i18n.description}
        </p>

        {/* Book card preview snippet */}
        <div className="flex items-center justify-between flex-wrap gap-4 p-3.5 sm:p-4 rounded-xl bg-white/80 dark:bg-slate-900/70 border border-amber-200/50 dark:border-slate-800 mb-4 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 dark:bg-amber-400/10 flex items-center justify-center text-amber-600 dark:text-amber-400 shrink-0">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 line-clamp-1">
                {displayTitle}
              </h4>
              {displayAuthor && (
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 line-clamp-1">
                  {displayAuthor}
                </p>
              )}
            </div>
          </div>

          {/* Action button */}
          <a
            href={purchaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 shadow-md hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer w-full sm:w-auto text-center"
          >
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span>{i18n.buyButton}</span>
            <svg className="w-4 h-4 ms-0.5 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        {/* Affiliate Disclosure */}
        <p className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-500 dark:text-slate-400/90 leading-normal border-t border-slate-200/60 dark:border-slate-700/60 pt-3">
          <svg className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{i18n.disclosure}</span>
        </p>
      </div>
    </div>
  );
};
