import React, { useState, useEffect } from 'react';
import type { Language } from '../types';

interface DeepResearchLoadingProps {
  language: Language;
}

const RESEARCH_STEPS: Record<string, string[]> = {
  bn: [
    'তথ্যের উৎস ও নির্ভরযোগ্য তথ্যসূত্র অনুসন্ধান করা হচ্ছে...',
    'তথ্যের সত্যতা ও মূল প্রমাণসমূহ যাচাই করা হচ্ছে...',
    'ঐতিহাসিক পটভূমি ও প্রাসঙ্গিক প্রেক্ষাপট সংকলন করা হচ্ছে...',
    'গভীর তথ্য বিশ্লেষণ ও সারসংক্ষেপ তৈরি করা হচ্ছে...',
    'ঘটনাক্রম, টাইমলাইন ও বিভিন্ন দৃষ্টিকোণ বিন্যাস করা হচ্ছে...',
    'চূড়ান্ত ডিপ রিসার্চ রিপোর্ট প্রস্তুত করা হচ্ছে...',
  ],
  en: [
    'Searching and verifying reliable sources...',
    'Cross-referencing factual evidence and claims...',
    'Gathering historical background and context...',
    'Synthesizing in-depth analysis and key findings...',
    'Structuring chronological timeline and viewpoints...',
    'Finalizing deep research report...',
  ],
  ru: [
    'Поиск и проверка достоверных источников...',
    'Перекрестная проверка фактов и доказательств...',
    'Сбор исторического контекста и предыстории...',
    'Синтез глубокого анализа и ключевых выводов...',
    'Формирование хронологии и различных точек зрения...',
    'Подготовка итогового отчета исследования...',
  ],
  es: [
    'Buscando y verificando fuentes confiables...',
    'Contrastando evidencias y afirmaciones clave...',
    'Recopilando antecedentes históricos y contexto...',
    'Sintetizando análisis en profundidad y hallazgos...',
    'Estructurando cronología y diferentes perspectivas...',
    'Finalizando el informe detallado de investigación...',
  ],
  hi: [
    'विश्वसनीय स्रोतों की खोज और सत्यापन किया जा रहा है...',
    'तथ्यों और साक्ष्यों की पुष्टि की जा रही है...',
    'ऐतिहासिक पृष्ठभूमि और प्रासंगिक संदर्भ संकलित किया जा रहा है...',
    'गहन विश्लेषण और मुख्य निष्कर्ष तैयार किए जा रहे हैं...',
    'समयरेखा और विभिन्न दृष्टिकोण व्यवस्थित किए जा रहे हैं...',
    'अंतिम शोध रिपोर्ट तैयार की जा रही है...',
  ],
  zh: [
    '正在搜索并验证可靠的参考来源...',
    '正在核实核心证据与事实依据...',
    '正在整理历史背景与现实语境...',
    '正在生成深度分析与核心结论...',
    '正在梳理时间线与多元视角...',
    '正在生成最终深度研究报告...',
  ],
  ar: [
    'جارٍ البحث عن المصادر الموثوقة والتحقق منها...',
    'جارٍ مطابقة الأدلة والتحقق من صحة الوقائع...',
    'جارٍ جمع الخلفية التاريخية والسياق الواقعي...',
    'جارٍ استخلاص التحليل المتعمق والنتائج...',
    'جارٍ ترتيب التسلسل الزمني ومختلف وجهات النظر...',
    'جارٍ تجهيز تقرير البحث النهائي...',
  ],
  fr: [
    'Recherche et vérification des sources fiables...',
    'Recoupement des preuves et des faits clés...',
    'Collecte du contexte historique et de l\'arrière-plan...',
    'Synthèse de l\'analyse approfondie et des conclusions...',
    'Structuration de la chronologie et des perspectives...',
    'Finalisation du rapport de recherche approfondie...',
  ],
  pt: [
    'Pesquisando e verificando fontes confiáveis...',
    'Cruzando evidências e fatos principais...',
    'Reunindo contexto histórico e antecedentes...',
    'Sintetizando análise detalhada e descobertas...',
    'Estruturando cronologia e diferentes perspectivas...',
    'Finalizando o relatório de pesquisa aprofundada...',
  ],
  de: [
    'Zuverlässige Quellen werden gesucht und geprüft...',
    'Fakten und Belege werden abgeglichen...',
    'Historischer Hintergrund und Kontext werden gesammelt...',
    'Tiefgehende Analyse und Kernergebnisse werden erstellt...',
    'Zeitstrahl und Perspektiven werden strukturiert...',
    'Abschließender Forschungsbericht wird vorbereitet...',
  ],
  ja: [
    '信頼できる情報源を検索・検証しています...',
    '事実関係と根拠を照合しています...',
    '歴史的背景と関連コンテキストを収集しています...',
    '詳細な分析と重要な知見をまとめています...',
    '時系列タイムラインと多様な視点を整理しています...',
    '最終的な詳細調査レポートを作成しています...',
  ],
  ko: [
    '신뢰할 수 있는 출처를 검색 및 검증하는 중...',
    '핵심 근거와 사실을 교차 확인하는 중...',
    '역사적 배경과 맥락을 수집하는 중...',
    '심층 분석과 주요 결과를 종합하는 중...',
    '연대기 타임라인과 다양한 관점을 정리하는 중...',
    '최종 심층 연구 보고서를 마무리하는 중...',
  ],
};

export const DeepResearchLoading: React.FC<DeepResearchLoadingProps> = ({ language }) => {
  const [stepIndex, setStepIndex] = useState(0);

  const langKey = language || 'en';
  const steps = RESEARCH_STEPS[langKey] || RESEARCH_STEPS['en'] || RESEARCH_STEPS['bn'];

  useEffect(() => {
    // Step forward every 2.4 seconds, but stay on the final step
    // Never reset/loop to step 0 so it never looks fake
    const interval = setInterval(() => {
      setStepIndex(prev => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 2400);

    return () => clearInterval(interval);
  }, [steps.length]);

  const currentText = steps[stepIndex] || steps[0];

  return (
    <div className="py-14 px-4 flex flex-col items-center justify-center text-center">
      {/* Clean standard pulse-dot spinner matching NovaFact brand */}
      <div className="flex items-center space-x-2">
        <style>
          {`
            @keyframes pulse-dot-simple {
              0%, 100% { opacity: 1; transform: scale(1); }
              50% { opacity: 0.35; transform: scale(0.85); }
            }
            .dr-dot-1 { animation: pulse-dot-simple 1.4s infinite ease-in-out; animation-delay: 0s; }
            .dr-dot-2 { animation: pulse-dot-simple 1.4s infinite ease-in-out; animation-delay: 0.2s; }
            .dr-dot-3 { animation: pulse-dot-simple 1.4s infinite ease-in-out; animation-delay: 0.4s; }
          `}
        </style>
        <svg className="h-8 w-8 text-blue-600 dark:text-blue-400" viewBox="0 0 120 30" fill="currentColor">
          <circle className="dr-dot-1" cx="15" cy="15" r="14" />
          <circle className="dr-dot-2" cx="60" cy="15" r="14" />
          <circle className="dr-dot-3" cx="105" cy="15" r="14" />
        </svg>
      </div>

      {/* Simple, clean loading text without clutter or excessive colors */}
      <div className="mt-5 min-h-[44px] flex items-center justify-center max-w-md">
        <p
          key={stepIndex}
          className="text-sm sm:text-base text-slate-700 dark:text-slate-300 font-medium leading-relaxed transition-opacity duration-300"
        >
          {currentText}
        </p>
      </div>
    </div>
  );
};

export default DeepResearchLoading;
