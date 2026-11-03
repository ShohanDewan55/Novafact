import fs from 'fs';
import path from 'path';

const rootDir = process.cwd();

const filesToInclude = [
  'types.ts',
  'services/multilingualBookSummaries.ts',
  'services/multilingualOfficialData.ts',
  'services/initialContent.ts',
  'services/firestoreService.ts',
  'services/geminiService.ts',
  'services/authService.ts',
  'services/analyticsService.ts',
  'services/firebase.ts',
  'services/bookImageUtils.ts',
  'services/personalityImageUtils.ts',
  'services/personalityDetails.ts',
  'components/BookSummariesScreen.tsx',
  'components/PersonalitiesScreen.tsx',
  'components/AdminScreen.tsx',
  'components/FactCard.tsx',
  'components/HomeScreen.tsx',
  'components/CategoryScreen.tsx',
  'components/Header.tsx',
  'components/FavoritesScreen.tsx',
  'components/HistoryScreen.tsx',
  'components/AuthModal.tsx',
  'components/AnnouncementModal.tsx',
  'components/ConfirmationModal.tsx',
  'components/ResearchModal.tsx',
  'components/Toast.tsx',
  'components/OfficialPortal.tsx',
  'components/UpgradeModal.tsx',
  'components/MarkdownRenderer.tsx',
  'components/LoadingSpinner.tsx',
  'components/constants.ts',
  'context/AppContext.tsx',
  'context/AuthContext.tsx',
  'hooks/useInteractiveAI.ts',
  'App.tsx',
  'index.tsx',
  'server.ts',
  'package.json',
];

let output = '';
output += '================================================================================\n';
output += 'NOVAFACT - COMPLETE UP-TO-DATE SOURCE CODE & DEEPSEEK BOOK PROMPT (A TO Z)\n';
output += `Generated: ${new Date().toISOString()}\n`;
output += '================================================================================\n\n';

output += `================================================================================
PART 1: DEEPSEEK MASTER PROMPT FOR GENERATING NEW BOOKS (12 LANGUAGES)
================================================================================

Copy the prompt below to DeepSeek or any AI to generate new books:

"""
You are an expert multilingual author and TypeScript software engineer for the "Novafact" application.
Generate a complete book entry for Novafact's "Book Summaries" category in the exact TypeScript format below.

REQUIRED 12 LANGUAGES:
1. en: English
2. bn: Bengali (বাংলা)
3. ru: Russian (Русский)
4. es: Spanish (Español)
5. zh: Mandarin Chinese (简体中文)
6. hi: Hindi (हिन्दी)
7. ar: Arabic (العربية)
8. fr: French (Français)
9. pt: Portuguese (Português)
10. de: German (Deutsch)
11. ja: Japanese (日本語)
12. ko: Korean (한국어)

REQUIRED 12 INTRO MODAL FIELDS (bookDetail):
1. originalName: Original title of the book
2. authorName: Author's full name
3. publishYear: Year of publication
4. publisher: Publishing company
5. originalLanguage: Language originally written in
6. genre: Categories / Genres
7. purpose: Core purpose of the book
8. mainTheme: Central philosophical / practical theme
9. chapterStructure: Structure of the chapters
10. targetAudience: Target readers
11. keyIdeas: 3-5 core concepts condensed
12. historicalImportance: Global impact & legacy

SUMMARY RULES:
- Write an engaging, rich, deep 3-4 paragraph summary.
- Include key takeaways / principles with bullet points.
- ALWAYS include a dedicated section at the end titled:
  ## Practical Application / ## বাস্তব জীবনে প্রয়োগ
- Provide this complete summary in ALL 12 languages.
"""

================================================================================
PART 2: COMPLETE SOURCE CODE FILES (A TO Z)
================================================================================
\n`;

for (const relPath of filesToInclude) {
  const fullPath = path.join(rootDir, relPath);
  if (fs.existsSync(fullPath)) {
    const content = fs.readFileSync(fullPath, 'utf8');
    output += `\n################################################################################\n`;
    output += `FILE: ${relPath}\n`;
    output += `################################################################################\n\n`;
    output += content;
    output += '\n\n';
  } else {
    console.warn(`File not found: ${relPath}`);
  }
}

// Write to public/code.txt and novafact_source_code.txt
fs.writeFileSync(path.join(rootDir, 'public', 'code.txt'), output, 'utf8');
fs.writeFileSync(path.join(rootDir, 'novafact_source_code.txt'), output, 'utf8');

const distDir = path.join(rootDir, 'dist');
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'code.txt'), output, 'utf8');
}

console.log(`Success! Bundle written to public/code.txt (${(output.length / 1024).toFixed(1)} KB)`);
