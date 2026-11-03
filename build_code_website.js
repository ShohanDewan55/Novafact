import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const rootDir = process.cwd();

// Define all source directories and files to include
const includeDirs = [
  'components',
  'services',
  'hooks',
  'context',
  'utils'
];

const rootFiles = [
  'App.tsx',
  'index.tsx',
  'index.html',
  'index.css',
  'types.ts',
  'server.ts',
  'package.json',
  'vite.config.ts',
  'tsconfig.json',
  'firestore.rules',
  'firebase-applet-config.json'
];

function getAllFiles(dirPath, arrayOfFiles = []) {
  if (!fs.existsSync(dirPath)) return arrayOfFiles;
  const files = fs.readdirSync(dirPath);

  files.forEach((file) => {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
    } else {
      if (
        (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.css') || file.endsWith('.json') || file.endsWith('.html')) &&
        !file.endsWith('.d.ts')
      ) {
        arrayOfFiles.push(path.relative(rootDir, fullPath));
      }
    }
  });

  return arrayOfFiles;
}

let allFiles = [...rootFiles];
for (const dir of includeDirs) {
  allFiles = allFiles.concat(getAllFiles(path.join(rootDir, dir)));
}

// Remove duplicates and filter existing files
allFiles = Array.from(new Set(allFiles)).filter(f => fs.existsSync(path.join(rootDir, f)));
allFiles.sort();

console.log(`Found ${allFiles.length} project source files.`);

// 1. Build code.txt bundle
let txtBundle = '================================================================================\n';
txtBundle += 'NOVAFACT - COMPLETE UP-TO-DATE APPLICATION SOURCE CODE (ALL FILES)\n';
txtBundle += `Generated: ${new Date().toISOString()}\n`;
txtBundle += `Total Files: ${allFiles.length}\n`;
txtBundle += '================================================================================\n\n';

const fileContentsMap = {};

for (const relPath of allFiles) {
  const fullPath = path.join(rootDir, relPath);
  const content = fs.readFileSync(fullPath, 'utf8');
  fileContentsMap[relPath] = content;

  txtBundle += `\n################################################################################\n`;
  txtBundle += `FILE: ${relPath}\n`;
  txtBundle += `################################################################################\n\n`;
  txtBundle += content;
  txtBundle += '\n\n';
}

fs.writeFileSync(path.join(rootDir, 'public', 'code.txt'), txtBundle, 'utf8');
fs.writeFileSync(path.join(rootDir, 'novafact_source_code.txt'), txtBundle, 'utf8');
console.log(`Wrote public/code.txt and novafact_source_code.txt (${(txtBundle.length / 1024).toFixed(1)} KB)`);

// 2. Create ZIP using Python
const filesListPath = path.join(rootDir, 'temp_files_to_zip.json');
fs.writeFileSync(filesListPath, JSON.stringify(allFiles), 'utf8');

const pythonScript = `
import zipfile, json, os

with open('temp_files_to_zip.json', 'r') as f:
    files = json.load(f)

with zipfile.ZipFile('public/novafact-source-code.zip', 'w', zipfile.ZIP_DEFLATED) as zipf:
    for file in files:
        if os.path.exists(file):
            zipf.write(file)
print("ZIP created successfully with", len(files), "files")
`;

fs.writeFileSync(path.join(rootDir, 'temp_zip.py'), pythonScript, 'utf8');
try {
  execSync('python3 temp_zip.py', { stdio: 'inherit' });
} catch (e) {
  console.error("ZIP creation error:", e);
} finally {
  if (fs.existsSync(path.join(rootDir, 'temp_files_to_zip.json'))) fs.unlinkSync(path.join(rootDir, 'temp_files_to_zip.json'));
  if (fs.existsSync(path.join(rootDir, 'temp_zip.py'))) fs.unlinkSync(path.join(rootDir, 'temp_zip.py'));
}

// 3. Build public/code.html - The standalone Web Code Explorer
const filesJsonString = JSON.stringify(fileContentsMap).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');

const htmlWebsite = `<!DOCTYPE html>
<html lang="bn" class="dark">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Novafact - সম্পূর্ণ অ্যাপের সোর্স কোড (Source Code)</title>
  <meta name="description" content="Novafact অ্যাপের সম্পূর্ণ আপ-টু-ডেট সোর্স কোড ও ফাইল এক্সপ্লোরার">
  <link rel="icon" type="image/svg+xml" href="/vite.svg">
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            slate: {
              850: '#151e2e',
              950: '#0b1120',
            }
          }
        }
      }
    }
  </script>
  <style>
    pre code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
      font-size: 13px;
      line-height: 1.6;
    }
    .custom-scroll::-webkit-scrollbar {
      width: 6px;
      height: 6px;
    }
    .custom-scroll::-webkit-scrollbar-track {
      background: rgba(15, 23, 42, 0.6);
    }
    .custom-scroll::-webkit-scrollbar-thumb {
      background: rgba(100, 116, 139, 0.5);
      border-radius: 4px;
    }
    .custom-scroll::-webkit-scrollbar-thumb:hover {
      background: rgba(148, 163, 184, 0.8);
    }
  </style>
</head>
<body class="bg-slate-950 text-slate-100 min-h-screen flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white">

  <!-- Top Header Navigation -->
  <header class="border-b border-slate-800 bg-slate-900/90 backdrop-blur-md sticky top-0 z-50 px-4 sm:px-6 py-3 flex items-center justify-between">
    <div class="flex items-center gap-3">
      <a href="/" class="flex items-center gap-2.5 text-blue-400 hover:text-blue-300 transition-colors group">
        <div class="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </div>
        <span class="text-xs sm:text-sm font-semibold text-slate-300 group-hover:text-white">অ্যাপে ফিরুন</span>
      </a>
      <div class="h-5 w-px bg-slate-700 hidden sm:block"></div>
      <div class="flex items-center gap-2">
        <h1 class="text-base sm:text-lg font-bold text-white flex items-center gap-2">
          <span>⚡ Novafact সোর্স কোড হাব</span>
        </h1>
        <span class="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hidden md:inline-block">
          ${allFiles.length} Files Ready
        </span>
      </div>
    </div>

    <!-- Download & Action Buttons -->
    <div class="flex items-center gap-2 sm:gap-3">
      <a
        href="/public/novafact-source-code.zip"
        download="novafact-source-code.zip"
        class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md hover:shadow-emerald-900/40 transition-all cursor-pointer"
        title="সম্পূর্ণ প্রজেক্টের জিপ ফাইল ডাউনলোড করুন"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        <span class="hidden sm:inline">Download ZIP</span>
      </a>

      <a
        href="/code.txt"
        target="_blank"
        class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold transition-all cursor-pointer"
        title="একক টেক্সট ফাইলে সম্পূর্ণ কোড দেখুন"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <span>Raw code.txt</span>
      </a>

      <button
        id="copy-current-file-btn"
        class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
        title="বর্তমান ফাইলের কোড কপি করুন"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
        </svg>
        <span id="copy-btn-text">Copy File</span>
      </button>
    </div>
  </header>

  <!-- Main Split Layout (File Tree on left, Code on right) -->
  <div class="flex-1 flex overflow-hidden">
    
    <!-- Left Sidebar: File Tree -->
    <aside class="w-64 sm:w-80 border-r border-slate-800 bg-slate-900/60 flex flex-col shrink-0">
      
      <!-- Search Filter -->
      <div class="p-3 border-b border-slate-800">
        <div class="relative">
          <input
            type="text"
            id="file-search-input"
            placeholder="ফাইল খুঁজুন (e.g. App.tsx, Creature...)"
            class="w-full bg-slate-950 border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500"
          >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-slate-500 absolute left-2.5 top-2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <!-- File List -->
      <div id="file-list-container" class="flex-1 overflow-y-auto custom-scroll p-2 space-y-1">
        <!-- Rendered by JS -->
      </div>

      <!-- Quick Summary Footer in Sidebar -->
      <div class="p-3 border-t border-slate-800 text-[11px] text-slate-400 bg-slate-950/50 flex items-center justify-between">
        <span>মোট ফাইল: <strong id="file-count-label" class="text-white">${allFiles.length}</strong></span>
        <button id="copy-all-btn" class="text-blue-400 hover:text-blue-300 font-semibold cursor-pointer">সব কোড কপি</button>
      </div>
    </aside>

    <!-- Right Side: Code Viewer -->
    <main class="flex-1 flex flex-col bg-slate-950 overflow-hidden min-w-0">
      
      <!-- File Metadata Header -->
      <div class="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
        <div class="flex items-center gap-2 truncate">
          <span class="text-slate-500">📄</span>
          <span id="active-file-path" class="font-mono font-semibold text-slate-200 truncate">App.tsx</span>
        </div>
        <div class="flex items-center gap-3 shrink-0 text-[11px]">
          <span id="active-file-lines" class="font-mono">-- lines</span>
          <span id="active-file-size" class="font-mono">-- KB</span>
        </div>
      </div>

      <!-- Code Content View -->
      <div class="flex-1 overflow-auto custom-scroll p-4 font-mono text-xs sm:text-sm bg-slate-950">
        <pre><code id="code-display" class="text-slate-200 whitespace-pre">কোড লোড হচ্ছে...</code></pre>
      </div>
    </main>
  </div>

  <script>
    const FILES = ${filesJsonString};
    const fileKeys = Object.keys(FILES);
    let activeFile = fileKeys.includes('App.tsx') ? 'App.tsx' : fileKeys[0];

    const fileListEl = document.getElementById('file-list-container');
    const searchInput = document.getElementById('file-search-input');
    const activePathEl = document.getElementById('active-file-path');
    const activeLinesEl = document.getElementById('active-file-lines');
    const activeSizeEl = document.getElementById('active-file-size');
    const codeDisplayEl = document.getElementById('code-display');
    const copyFileBtn = document.getElementById('copy-current-file-btn');
    const copyBtnText = document.getElementById('copy-btn-text');
    const copyAllBtn = document.getElementById('copy-all-btn');

    function renderFileList(query = '') {
      const q = query.toLowerCase().trim();
      const filtered = fileKeys.filter(f => f.toLowerCase().includes(q));
      
      fileListEl.innerHTML = '';
      if (filtered.length === 0) {
        fileListEl.innerHTML = '<div class="p-3 text-center text-xs text-slate-500">কোনো ফাইল পাওয়া যায়নি</div>';
        return;
      }

      filtered.forEach(filePath => {
        const btn = document.createElement('button');
        const isActive = filePath === activeFile;
        btn.type = 'button';
        btn.className = 'w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-mono flex items-center justify-between transition-colors truncate cursor-pointer ' + 
          (isActive 
            ? 'bg-blue-600 text-white font-semibold shadow-xs' 
            : 'text-slate-300 hover:bg-slate-800 hover:text-white');

        const parts = filePath.split('/');
        const fileName = parts.pop();
        const dir = parts.join('/');

        btn.innerHTML = '<span class="truncate"><strong>' + fileName + '</strong> ' + 
          (dir ? '<span class="text-[10px] opacity-60">(' + dir + ')</span>' : '') + 
          '</span>';

        btn.onclick = () => selectFile(filePath);
        fileListEl.appendChild(btn);
      });
    }

    function selectFile(filePath) {
      if (!FILES[filePath]) return;
      activeFile = filePath;
      activePathEl.textContent = filePath;

      const code = FILES[filePath];
      const lines = code.split('\\n').length;
      const sizeKb = (new Blob([code]).size / 1024).toFixed(1);

      activeLinesEl.textContent = lines + ' lines';
      activeSizeEl.textContent = sizeKb + ' KB';
      codeDisplayEl.textContent = code;

      renderFileList(searchInput.value);
    }

    searchInput.addEventListener('input', (e) => {
      renderFileList(e.target.value);
    });

    copyFileBtn.addEventListener('click', async () => {
      const code = FILES[activeFile] || '';
      try {
        await navigator.clipboard.writeText(code);
        copyBtnText.textContent = 'Copied!';
        setTimeout(() => { copyBtnText.textContent = 'Copy File'; }, 2000);
      } catch (err) {
        alert('কপি করতে ব্যর্থ হয়েছে');
      }
    });

    copyAllBtn.addEventListener('click', async () => {
      let allCombined = '';
      for (const [name, content] of Object.entries(FILES)) {
        allCombined += '\\n\\n// ==================== ' + name + ' ====================\\n\\n' + content;
      }
      try {
        await navigator.clipboard.writeText(allCombined);
        alert('সম্পূর্ণ ' + Object.keys(FILES).length + 'টি ফাইলের কোড সফলভাবে ক্লিপবোর্ডে কপি হয়েছে!');
      } catch (err) {
        alert('কপি করতে ব্যর্থ হয়েছে');
      }
    });

    // Initialize with App.tsx
    selectFile(activeFile);
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(rootDir, 'public', 'code.html'), htmlWebsite, 'utf8');
console.log('Wrote public/code.html');
