/* ISE 1st-Year Question Bank & Notes Portal — Supabase Library & Owner Upload
 * Project: ise-question-bank (ap-south-1 Mumbai, ref: wvcbtaeeplsddnuhtbyb)
 * Access: 100% open read for questions, notes, PDFs, ZIPs, and lab videos.
 * Features:
 *   Part 1: 2 stacked full-width native <select> dropdowns (Subject + Module/Section),
 *           clean monochrome Download + outlined View/Watch buttons, zero clutter dots.
 *   Part 2: "Files" | "Status" toggle with 5×5 coverage matrix (green/red dots, tooltip,
 *           click cell to jump straight to that Subject + Module in Files view).
 *   Part 3: Direct Upload Resource form inside the Library drawer (no sign-in
 *           required; PDF, PPTX, DOCX, IMG, ZIP up to 50 MB, or External Link)
 *           + direct Delete button (DB row + Storage object). Anon key only.
 */
(function () {
  'use strict';

  const SUPABASE_URL = "https://wvcbtaeeplsddnuhtbyb.supabase.co";
  const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2Y2J0YWVlcGxzZGRudWh0YnliIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3MDQ3NDMsImV4cCI6MjExMzI4MDc0M30.XGgey_GhRSTJZ9T-5jdoD5psq-gpm4VgRYLhWB2vm0w";
  const MAX_FILE_BYTES = 50 * 1024 * 1024; // 50 MB

  const CHEM_LAB_CODE = 'BCSCHE112';
  const CHEM_LAB_FOLDER = 'https://drive.google.com/drive/folders/1TS4l8Gcoir3XzEUZyAul5LrUhrSTBCNV';
  const CHEM_LAB_VIDEOS = [
    { no: '01', title: 'Total Hardness of Water (EDTA Method)', url: 'https://drive.google.com/file/d/1z2OpL-BA6vXh-HWs9BnqpyJVvnphi4dU/view?usp=drivesdk' },
    { no: '02', title: 'Estimation of CaO in Cement', url: 'https://drive.google.com/file/d/1cI-ejSuJSzBrv9Yzay4elMVMPQnZ_mtS/view?usp=drivesdk' },
    { no: '03', title: 'Chemical Oxygen Demand (COD) of Industrial Effluent', url: 'https://drive.google.com/file/d/1j1Sp9sVViFI9VEgGRgjbzhtAQ09-Wm0p/view?usp=drivesdk' },
    { no: '04', title: 'Estimation of Iron in TMT Bar', url: 'https://drive.google.com/file/d/1C3CkY2isc4TBE5HyPydzzUkDG8-MIP44/view?usp=drivesdk' },
    { no: '05', title: 'Estimation of Copper (Colorimetry)', url: 'https://drive.google.com/file/d/1lDlFzbrln0DthW7JRHxOuxsN2qPEQQwF/view?usp=drivesdk' },
    { no: '06', title: 'Acid Mixture Titration (Conductometry)', url: 'https://drive.google.com/file/d/1-RxX-8tO3-47433LZ0K7y5P68GnkiYtz/view?usp=drivesdk' },
    { no: '07', title: 'Determination of pKa of Weak Acid (pH Meter)', url: 'https://drive.google.com/file/d/1aiQoCjgkdknkOH6-z9VorMPjsuVzx8md/view?usp=drivesdk' },
    { no: '08', title: 'Estimation of Iron Rust (Potentiometry)', url: 'https://drive.google.com/file/d/1I3rXhNnKhAjfwkZbilRtyA2vY5ZpyEgO/view?usp=drivesdk' },
  ];

  // Clean readable subject names for Dropdown 1 & Status table
  const DISPLAY_NAMES = {
    BCSMAT111: 'Mathematics – I',
    BCSCHE112: 'Engineering Chemistry',
    BCSPSC115: 'C Programming',
    BFYETC113: 'AI / Machine Intelligence',
    BECESC114: 'Basic ECE',
    BCSMAT211: 'Mathematics – II',
    BCSPHY212: 'Engineering Physics',
    BEEESC214: 'Basic Electrical (EEE)',
    BCSCAD213: 'CAED',
    BCSPLC215P: 'Python Programming',
  };

  // Exactly three non-module sections required
  const OTHER_SECTIONS = [
    { key: 'lab', label: 'Lab Manuals & Videos', slug: 'lab-manuals-videos' },
    { key: 'syllabus', label: 'Syllabus & Textbooks', slug: 'syllabus-textbooks' },
    { key: 'others', label: 'Others', slug: 'others' },
  ];

  const ICONS = {
    library: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h5"/></svg>`,
    pdf: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h2.1a1.2 1.2 0 0 1 0 2.4H8V13zm0 2.4V18"/></svg>`,
    pptx: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4m-4 0h8"/><path d="M8 12v-2m4 2V8m4 4v-3"/></svg>`,
    docx: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/></svg>`,
    img: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 16-5-5-5 5-3-3-5 5"/></svg>`,
    zip: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M10 9h1M10 12h1M10 15h1"/><rect x="9" y="17" width="3" height="2" rx=".5"/></svg>`,
    link: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    video: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="14" height="14" rx="2"/><path d="m16.5 10 5-3v10l-5-3z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    dl: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16"/></svg>`,
    ext: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
    chevDown: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
    chev: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>`,
    close: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  };

  const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtBytes = b => {
    const n = Number(b) || 0;
    if (n <= 0) return 'Link';
    if (n >= 1048576) return (n / 1048576).toFixed(1) + ' MB';
    if (n >= 1024) return Math.round(n / 1024) + ' KB';
    return n + ' B';
  };
  const cleanTitle = t => String(t || '')
    .replace(/\s*\((?:PDF|PPTX|PPT|DOCX|DOC|JPG|PNG|WEBP|IMAGE|ZIP)\)\s*$/i, '')
    .trim();
  const safeSlug = s => String(s || 'file').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'file';
  const safeFilename = name => String(name || 'file').replace(/[^a-zA-Z0-9._-]+/g, '_').replace(/^_+|_+$/g, '') || 'file';
  const extOf = p => {
    const base = String(p || '').split('?')[0].split('/').pop() || '';
    const idx = base.lastIndexOf('.');
    return idx === -1 ? '' : base.slice(idx + 1).toLowerCase();
  };
  const isExternalRow = n => String(n.file_path || '').startsWith('ext/');
  const kindOf = n => {
    if (isExternalRow(n)) return { key: 'link', label: 'LINK', isZip: false, isLink: true };
    const e = extOf(n.file_path || n.file_url);
    if (e === 'zip') return { key: 'zip', label: 'ZIP', isZip: true, isLink: false };
    if (e === 'pdf') return { key: 'pdf', label: 'PDF', isZip: false, isLink: false };
    if (e === 'pptx' || e === 'ppt') return { key: 'pptx', label: 'PPTX', isZip: false, isLink: false };
    if (e === 'docx' || e === 'doc') return { key: 'docx', label: 'DOCX', isZip: false, isLink: false };
    if (['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(e)) return { key: 'img', label: 'IMG', isZip: false, isLink: false };
    return { key: 'pdf', label: (e || 'FILE').toUpperCase().slice(0, 4), isZip: false, isLink: false };
  };

  const sb = (window.supabase && window.supabase.createClient)
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      })
    : null;

  let notes = [];
  let notesLoaded = false;
  let notesError = '';
  let drawerOpen = false;
  let activeCycle = 'sem1_c_cycle';
  let drawerView = 'files'; // 'files' | 'status'
  let selectedSubj = 'BCSCHE112';
  let selectedSection = 'ALL'; // 'ALL' | '1'..'5' | 'lab' | 'syllabus' | 'others'
  let drawerQuery = '';
  let uploadMode = 'file'; // 'file' | 'link' | 'bulk'
  let uploadAccOpen = false;
  let uploadSem = 'sem1_c_cycle';
  let bulkState = null; // { zipName, items: [...], readyCount, dupCount, overCount, ignoredCount, busy, doneText, error, progressPct, progressLabel }
  let jszipPromise = null;
  let toastTimer = null;

  const JSZIP_CDN = 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js';
  const MIME_BY_EXT = {
    pdf: 'application/pdf',
    pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    ppt: 'application/vnd.ms-powerpoint',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    doc: 'application/msword',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    png: 'image/png',
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    webp: 'image/webp',
    gif: 'image/gif',
    zip: 'application/zip',
    txt: 'text/plain',
  };

  function loadJSZip() {
    if (window.JSZip) return Promise.resolve(window.JSZip);
    if (jszipPromise) return jszipPromise;
    jszipPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = JSZIP_CDN;
      s.async = true;
      s.onload = () => window.JSZip ? resolve(window.JSZip) : reject(new Error('JSZip failed to initialize.'));
      s.onerror = () => { jszipPromise = null; reject(new Error('Could not load JSZip from CDN.')); };
      document.head.appendChild(s);
    });
    return jszipPromise;
  }

  function normPath(p) {
    return String(p || '').replace(/\\/g, '/').replace(/^\.\//, '').replace(/^\/+/, '').trim();
  }

  function inferCycleFromText(str, fallbackCycle) {
    const t = String(str || '').toLowerCase();
    if (/2nd[\s_-]*sem|sem[\s_-]*2|p[\s_-]*cycle/.test(t)) return 'sem2_p_cycle';
    if (/1st[\s_-]*sem|sem[\s_-]*1|c[\s_-]*cycle/.test(t)) return 'sem1_c_cycle';
    return fallbackCycle || 'sem1_c_cycle';
  }

  function mapSubjectFromManifestOrPath(subjectCode, subjectName, pathStr, fallbackCycle) {
    const allSubs = getAllSubjectsFlat();
    const codeClean = String(subjectCode || '').trim().toUpperCase();
    if (codeClean) {
      const byCode = allSubs.find(s => s.code.toUpperCase() === codeClean);
      if (byCode) return { code: byCode.code, name: byCode.name, cycle: byCode.cycle };
      return { code: codeClean, name: displayNameFor(codeClean, subjectName || codeClean), cycle: fallbackCycle };
    }
    const nameClean = String(subjectName || '').trim().toLowerCase();
    if (nameClean) {
      const byName = allSubs.find(s => s.name.toLowerCase() === nameClean || s.rawName.toLowerCase() === nameClean);
      if (byName) return { code: byName.code, name: byName.name, cycle: byName.cycle };
    }
    const hay = String(pathStr || '').toLowerCase();
    const codeMatch = allSubs.find(s => hay.includes(s.code.toLowerCase()));
    if (codeMatch) return { code: codeMatch.code, name: codeMatch.name, cycle: codeMatch.cycle };
    const rules = [
      { re: /\b(bcsmat111|math(?:s|ematics)?[\s_-]*(?:1|i)|calculus|linear[\s_-]*algebra|vector)\b/i, code: 'BCSMAT111' },
      { re: /\b(bcsche112|chem(?:istry)?|corrosion|polymer|e[\s_-]*waste|energy[\s_-]*device)\b/i, code: 'BCSCHE112' },
      { re: /\b(bcspsc115|bcspsl116|bpops|pic|c[\s_-]*prog(?:ramming)?|pointer)\b/i, code: 'BCSPSC115' },
      { re: /\b(bfyetc113|machine[\s_-]*intelligence|prompt[\s_-]*eng|robotics|\bai\b)\b/i, code: 'BFYETC113' },
      { re: /\b(becesc114|ece|electronics|oscillator|amplifier|op[\s_-]*amp|modulation)\b/i, code: 'BECESC114' },
      { re: /\b(bcsmat211|math(?:s|ematics)?[\s_-]*(?:2|ii)|interpolat|numerical)\b/i, code: 'BCSMAT211' },
      { re: /\b(bcsphy212|phys(?:ics)?|quantum|semiconductor)\b/i, code: 'BCSPHY212' },
      { re: /\b(beeesc214|eee|electrical|three[\s_-]*phase|dc[\s_-]*circuit)\b/i, code: 'BEEESC214' },
      { re: /\b(bcscad213|caed|orthographic|cad)\b/i, code: 'BCSCAD213' },
      { re: /\b(bcsplc215p|python|tuple)\b/i, code: 'BCSPLC215P' },
    ];
    for (const r of rules) {
      if (r.re.test(hay)) {
        const meta = getSubjectMeta(r.code);
        return { code: meta.code, name: meta.name, cycle: cycleForSubjectCode(meta.code) };
      }
    }
    const defList = getSubjectsForCycle(fallbackCycle);
    const fb = defList.find(s => s.code === selectedSubj) || defList[0] || { code: 'BCSPSC115', name: 'C Programming', cycle: fallbackCycle };
    return { code: fb.code, name: fb.name, cycle: fb.cycle || fallbackCycle };
  }

  function mapSectionFromString(sectionStr, pathStr) {
    const s = String(sectionStr || '').trim().toLowerCase();
    if (s) {
      const m = s.match(/^(?:module|mod|m)[\s._:-]*([1-5])(?:\b|$)/i);
      if (m) return m[1];
      if (/lab|manual|record|video|practical/.test(s)) return 'lab';
      if (/syllabus|textbook|text[\s_-]*book|reference/.test(s)) return 'syllabus';
      if (/other|question[\s_-]*bank|qb|model/.test(s)) return 'others';
    }
    const p = String(pathStr || '').toLowerCase();
    if (/(?:^|\/)(?:lab[\s_-]*manuals?|labs?|lab[\s_-]*records?|bcspsl)/.test(p) || /lab[\s_-]*manual|lab[\s_-]*record|bcspsl/i.test(p)) return 'lab';
    if (/(?:^|\/)(?:syllabus|textbooks?|references?)/.test(p) || /syllabus|textbook/i.test(p)) return 'syllabus';
    if (/question[\s_-]*bank|questionbank|model[\s_-]*paper/i.test(p)) return 'others';
    const pm = p.match(/(?:^|[^a-z0-9])(?:module|mod|m)[\s._-]*([1-5])(?:$|[^0-9])/i);
    if (pm) return pm[1];
    return 'others';
  }

  function existingFileKeySet() {
    const pathSet = new Set();
    const tripleSet = new Set();
    for (const n of notes) {
      const fp = normPath(n.file_path).toLowerCase();
      if (fp) pathSet.add(fp);
      const rawName = (fp.split('/').pop() || '').replace(/^\d{10,}_/, '');
      if (rawName) {
        tripleSet.add(`${String(n.subject_code || '').toUpperCase()}|${resolveSection(n)}|${rawName}`);
      }
    }
    return { pathSet, tripleSet };
  }

  async function inspectBulkZip(file) {
    bulkState = { zipName: file.name, items: [], readyCount: 0, dupCount: 0, overCount: 0, ignoredCount: 0, busy: true, doneText: '', error: '', progressPct: 0, progressLabel: 'Reading ZIP archive...' };
    renderDrawerBody();
    try {
      const JSZip = await loadJSZip();
      const zip = await JSZip.loadAsync(file);
      const allEntries = Object.values(zip.files);

      // Find optional manifest.json at ZIP root (or inside a single top-level wrapper folder)
      let manifest = null;
      let manifestPrefix = '';
      const manifestEntry = allEntries.find(e => {
        if (e.dir) return false;
        const np = normPath(e.name);
        if (np.startsWith('__MACOSX/')) return false;
        return np.toLowerCase() === 'manifest.json' || /^[^/]+\/manifest\.json$/i.test(np);
      });
      if (manifestEntry) {
        try {
          const txt = await manifestEntry.async('string');
          manifest = JSON.parse(txt);
          const np = normPath(manifestEntry.name);
          const slash = np.lastIndexOf('/');
          manifestPrefix = slash !== -1 ? np.slice(0, slash + 1) : '';
        } catch (mErr) {
          throw new Error('Invalid manifest.json: ' + (mErr.message || mErr));
        }
      }

      const manifestByPath = new Map();
      if (manifest && Array.isArray(manifest.files)) {
        for (const mf of manifest.files) {
          if (mf && mf.path) {
            manifestByPath.set(normPath(mf.path).toLowerCase(), mf);
          }
        }
      }
      const manifestCycle = manifest && manifest.semester
        ? inferCycleFromText(manifest.semester, uploadSem)
        : uploadSem;

      const { pathSet, tripleSet } = existingFileKeySet();
      const seenInBatch = new Set();
      const items = [];
      let ignoredCount = 0;
      let readyCount = 0;
      let dupCount = 0;
      let overCount = 0;

      for (const entry of allEntries) {
        if (entry.dir) continue;
        const fullPath = normPath(entry.name);
        const baseName = fullPath.split('/').pop() || '';
        const lowerBase = baseName.toLowerCase();

        if (!baseName || fullPath.startsWith('__MACOSX/') || lowerBase === '.ds_store' || lowerBase === 'thumbs.db' || lowerBase === 'upload_guide.txt' || lowerBase === 'manifest.json') {
          ignoredCount++;
          continue;
        }

        const relPath = (manifestPrefix && fullPath.startsWith(manifestPrefix))
          ? fullPath.slice(manifestPrefix.length)
          : fullPath;
        const mf = manifestByPath.get(normPath(relPath).toLowerCase()) || manifestByPath.get(fullPath.toLowerCase()) || null;

        const cycle = mf && mf.semester
          ? inferCycleFromText(mf.semester, manifestCycle)
          : inferCycleFromText(relPath, manifestCycle);
        const subj = mapSubjectFromManifestOrPath(mf && mf.subject_code, mf && mf.subject_name, relPath, cycle);
        const secKey = mapSectionFromString(mf && mf.section, relPath);
        const isMod = /^[1-5]$/.test(secKey);
        const module_no = isMod ? Number(secKey) : 6;
        const sectionSlug = isMod ? `module-${secKey}` : (OTHER_SECTIONS.find(s => s.key === secKey)?.slug || 'others');
        const sectionLabel = isMod ? `Module ${secKey}` : (OTHER_SECTIONS.find(s => s.key === secKey)?.label || 'Others');

        const cleanFile = safeFilename(baseName);
        const rawTitle = (mf && mf.title)
          ? mf.title
          : baseName.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
        const title = cleanTitle(rawTitle) || cleanFile;

        // Size from ZIP metadata (uncompressedSize) when available
        const sizeBytes = Number(entry._data && entry._data.uncompressedSize) || 0;
        const tripleKey = `${subj.code.toUpperCase()}|${secKey}|${cleanFile.toLowerCase()}`;
        const plainFilePath = `${subj.code}/${cleanFile}`.toLowerCase();

        let status = 'ready';
        if (sizeBytes > MAX_FILE_BYTES) {
          status = 'oversized';
          overCount++;
        } else if (tripleSet.has(tripleKey) || pathSet.has(plainFilePath) || seenInBatch.has(tripleKey)) {
          status = 'duplicate';
          dupCount++;
        } else {
          seenInBatch.add(tripleKey);
          readyCount++;
        }

        items.push({
          entry,
          fullPath,
          baseName,
          cleanFile,
          title,
          sizeBytes,
          cycle: subj.cycle || cycle,
          subject_code: subj.code,
          subject_name: subj.name,
          secKey,
          module_no,
          sectionSlug,
          sectionLabel,
          status,
          tripleKey,
        });
      }

      bulkState = {
        zipName: file.name,
        hasManifest: !!manifest,
        items,
        readyCount,
        dupCount,
        overCount,
        ignoredCount,
        busy: false,
        doneText: '',
        error: items.length === 0 ? 'No uploadable files found in this ZIP.' : '',
        progressPct: 0,
        progressLabel: '',
      };
    } catch (err) {
      bulkState = {
        zipName: file.name,
        hasManifest: false,
        items: [],
        readyCount: 0,
        dupCount: 0,
        overCount: 0,
        ignoredCount: 0,
        busy: false,
        doneText: '',
        error: err.message || 'Could not read ZIP file.',
        progressPct: 0,
        progressLabel: '',
      };
    }
    renderDrawerBody();
  }

  async function runBulkUpload() {
    if (!sb || !bulkState || bulkState.busy) return;
    const readyItems = bulkState.items.filter(i => i.status === 'ready');
    if (!readyItems.length) return;

    bulkState.busy = true;
    bulkState.error = '';
    bulkState.doneText = '';
    let uploaded = 0;
    let skipped = bulkState.dupCount + bulkState.overCount;
    let failed = 0;
    const errors = [];

    const updateProgress = (text, pct) => {
      bulkState.progressLabel = text;
      bulkState.progressPct = pct;
      const msgEl = document.getElementById('sbUpMsg');
      const barEl = document.querySelector('#sbBulkPbar > i');
      if (msgEl) msgEl.textContent = text;
      if (barEl) barEl.style.width = `${pct}%`;
    };

    const startBtn = document.getElementById('sbBulkStartBtn');
    if (startBtn) startBtn.disabled = true;

    for (let i = 0; i < readyItems.length; i++) {
      const it = readyItems[i];
      const idx = i + 1;
      const pct = Math.round((i / readyItems.length) * 100);
      updateProgress(`Uploading ${idx} / ${readyItems.length} — ${it.baseName}`, pct);

      try {
        const blob = await it.entry.async('blob');
        if (blob.size > MAX_FILE_BYTES) {
          it.status = 'oversized';
          skipped++;
          continue;
        }
        const ext = extOf(it.baseName);
        const contentType = MIME_BY_EXT[ext] || blob.type || 'application/octet-stream';
        const semSlug = getCycleSlug(it.cycle);
        const subjectSlug = safeSlug(it.subject_code);
        const file_path = `${semSlug}/${subjectSlug}/${it.sectionSlug}/${Date.now()}_${it.cleanFile}`;

        const { error: upErr } = await sb.storage
          .from('study-pdfs')
          .upload(file_path, blob, { upsert: false, contentType });
        if (upErr) throw upErr;

        const { data: urlData } = sb.storage.from('study-pdfs').getPublicUrl(file_path);
        const { error: dbErr } = await sb.from('study_notes').insert({
          subject_code: it.subject_code,
          subject_name: it.subject_name,
          module_no: it.module_no,
          title: it.title,
          description: '',
          file_path,
          file_url: urlData.publicUrl,
          file_size_bytes: blob.size,
          uploaded_by: null,
        });
        if (dbErr) throw dbErr;

        it.status = 'uploaded';
        uploaded++;
      } catch (err) {
        it.status = 'failed';
        failed++;
        errors.push(`${it.baseName}: ${err.message || err}`);
      }
    }

    const summary = `Uploaded ${uploaded}, Skipped ${skipped}, Failed ${failed}`;
    bulkState.busy = false;
    bulkState.progressPct = 100;
    bulkState.progressLabel = summary;
    bulkState.doneText = summary;
    if (errors.length) bulkState.error = errors.slice(0, 3).join(' | ');
    showToast(summary, failed > 0 ? 'err' : 'ok');

    await loadNotes();
  }

  function showToast(msg, kind) {
    let el = document.getElementById('sbToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'sbToast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.className = 'sb-toast on' + (kind === 'err' ? ' err' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('on'), 3400);
  }

  // ---------- Subject & Syllabus Catalog ----------
  function displayNameFor(code, fallback) {
    return DISPLAY_NAMES[code] || fallback || code;
  }

  function getCycleKeys() {
    return (typeof DATA !== 'undefined') ? Object.keys(DATA) : ['sem1_c_cycle', 'sem2_p_cycle'];
  }

  function getCycleShort(ck) {
    if (ck === 'sem1_c_cycle') return '1st Sem';
    if (ck === 'sem2_p_cycle') return '2nd Sem';
    return (typeof DATA !== 'undefined' && DATA[ck]) ? DATA[ck].title : ck;
  }

  function getCycleSlug(ck) {
    return ck === 'sem2_p_cycle' ? 'sem2' : 'sem1';
  }

  function getSubjectsForCycle(ck) {
    const out = [];
    const seen = new Set();
    if (typeof DATA !== 'undefined' && DATA[ck]) {
      (DATA[ck].subjects || []).forEach(s => {
        seen.add(s.code);
        const modTitles = {};
        (s.modules || []).forEach(m => {
          if (!m.isProg && m.moduleNo >= 1 && m.moduleNo <= 5 && m.title) {
            modTitles[String(m.moduleNo)] = m.title;
          }
        });
        out.push({
          code: s.code,
          name: displayNameFor(s.code, s.name),
          rawName: s.name,
          id: s.id,
          cycle: ck,
          modTitles,
        });
      });
    }
    if (ck === 'sem1_c_cycle') {
      notes.forEach(n => {
        if (!seen.has(n.subject_code) && !getSubjectsInCycleRaw('sem2_p_cycle').includes(n.subject_code)) {
          seen.add(n.subject_code);
          out.push({ code: n.subject_code, name: displayNameFor(n.subject_code, n.subject_name), rawName: n.subject_name, id: '', cycle: ck, modTitles: {} });
        }
      });
      const order = ['BCSCHE112', 'BCSPSC115', 'BCSMAT111', 'BFYETC113', 'BECESC114'];
      out.sort((a, b) => {
        const ia = order.indexOf(a.code);
        const ib = order.indexOf(b.code);
        if (ia !== -1 || ib !== -1) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
        return a.code.localeCompare(b.code);
      });
    }
    return out;
  }

  function getSubjectsInCycleRaw(ck) {
    if (typeof DATA !== 'undefined' && DATA[ck]) {
      return (DATA[ck].subjects || []).map(s => s.code);
    }
    return [];
  }

  function getAllSubjectsFlat() {
    return getCycleKeys().flatMap(getSubjectsForCycle);
  }

  function getSubjectMeta(code) {
    return getAllSubjectsFlat().find(s => s.code === code) || { code, name: displayNameFor(code, code), rawName: code, id: '', modTitles: {} };
  }

  function subjCodeForId(sid) {
    if (!sid || typeof DATA === 'undefined') return '';
    for (const cyc of Object.values(DATA)) {
      const s = (cyc.subjects || []).find(z => z.id === sid);
      if (s) return s.code;
    }
    return '';
  }

  function cycleForSubjectCode(code) {
    if (typeof DATA !== 'undefined') {
      for (const [ck, cyc] of Object.entries(DATA)) {
        if ((cyc.subjects || []).some(s => s.code === code)) return ck;
      }
    }
    return (typeof st !== 'undefined' && st.cy) ? st.cy : 'sem1_c_cycle';
  }

  // ---------- Section Classification (Modules 1-5 + 3 Other Sections) ----------
  function resolveSection(n) {
    const fp = String(n.file_path || '').toLowerCase();
    // 1. Honor exact section slug embedded in uploaded file_path
    if (fp.includes('/lab-manuals-videos/')) return 'lab';
    if (fp.includes('/syllabus-textbooks/')) return 'syllabus';
    if (fp.includes('/others/')) return 'others';
    const pathMod = fp.match(/\/module-([1-5])\//);
    if (pathMod && pathMod[1]) return pathMod[1];

    // 2. Map legacy files cleanly into Modules 1-5 or the 3 Other Sections
    const hay = (String(n.title || '') + ' ' + (fp.split('/').pop() || '')).toLowerCase();
    if (/\b(lab[\s_-]*manual|lab[\s_-]*record|bcspsl|lab[\s_-]*video)\b/i.test(hay)) return 'lab';
    if (/\b(syllabus|textbook|text[\s_-]*book|reference[\s_-]*book)\b/i.test(hay)) return 'syllabus';
    if (/\b(question[\s_-]*bank|questionbank|model[\s_-]*paper)\b/i.test(hay)) return 'others';

    // 3. Explicit module_no (1..5) from public.study_notes
    const dbMod = n.module_number != null ? n.module_number : n.module_no;
    if (dbMod != null && dbMod !== '') {
      const num = Number(dbMod);
      if (Number.isInteger(num) && num >= 1 && num <= 5) return String(num);
    }

    // 4. Regex fallback from title/filename
    const m = hay.match(/(?:^|[^a-z0-9])(?:module|mod|m)[\s._-]*([1-5])(?:$|[^0-9])/i);
    if (m && m[1]) return m[1];

    return 'others';
  }

  function sectionLabelFor(code, key) {
    if (key === 'lab') return 'Lab Manuals & Videos';
    if (key === 'syllabus') return 'Syllabus & Textbooks';
    if (key === 'others') return 'Others';
    const meta = getSubjectMeta(code);
    const t = meta.modTitles && meta.modTitles[String(key)];
    return t ? `Module ${key}: ${t}` : `Module ${key}`;
  }

  function itemsForSubject(code) {
    const sNotes = notes.filter(n => n.subject_code === code);
    const sVids = code === CHEM_LAB_CODE ? CHEM_LAB_VIDEOS : [];
    return { sNotes, sVids, total: sNotes.length + sVids.length };
  }

  function sectionsForSubject(code) {
    const { sNotes, sVids } = itemsForSubject(code);
    const mods = [1, 2, 3, 4, 5].map(num => {
      const key = String(num);
      const list = sNotes.filter(n => resolveSection(n) === key);
      return { key, group: 'modules', label: sectionLabelFor(code, key), notes: list, vids: [], count: list.length };
    });
    const others = OTHER_SECTIONS.map(sec => {
      const list = sNotes.filter(n => resolveSection(n) === sec.key);
      const vids = sec.key === 'lab' ? sVids : [];
      return { key: sec.key, group: 'others', label: sec.label, notes: list, vids, count: list.length + vids.length };
    });
    return { mods, others, all: mods.concat(others) };
  }

  function totalItemCount() {
    return notes.length + CHEM_LAB_VIDEOS.length;
  }

  // ---------- 1. Fetch public.study_notes (100% open read) ----------
  async function loadNotes() {
    if (!sb) {
      notesError = 'Notes are temporarily unavailable. Please check your internet connection.';
      notesLoaded = true;
      updateHeaderCount();
      renderSubjectDashboardStrips();
      if (drawerOpen) renderDrawerAll();
      return;
    }
    try {
      const { data, error } = await sb
        .from('study_notes')
        .select('id,subject_code,subject_name,module_no,title,description,file_path,file_url,file_size_bytes,uploaded_by,created_at')
        .order('subject_code', { ascending: true })
        .order('module_no', { ascending: true })
        .order('created_at', { ascending: false });
      if (error) throw error;
      notes = data || [];
      notesError = '';
    } catch (err) {
      notesError = err.message || 'Could not load study notes.';
    }
    notesLoaded = true;
    updateHeaderCount();
    renderSubjectDashboardStrips();
    if (drawerOpen) renderDrawerAll();
  }

  // ---------- 2. Header Library Trigger Button ----------
  function updateHeaderCount() {
    const total = totalItemCount();
    const btn = document.getElementById('sbOpenLibrary');
    const cnt = document.getElementById('sbLibCount');
    if (cnt) cnt.textContent = String(total);
    if (btn) {
      const lbl = `Open Library (${total} item${total === 1 ? '' : 's'})`;
      btn.setAttribute('aria-label', lbl);
      btn.setAttribute('title', lbl);
    }
  }

  function renderHeaderControls() {
    const topIn = document.querySelector('header.top .in');
    if (!topIn) return;
    let ctrls = document.getElementById('sbHeaderControls');
    if (!ctrls) {
      ctrls = document.createElement('div');
      ctrls.id = 'sbHeaderControls';
      ctrls.className = 'sb-hctrls';
      topIn.appendChild(ctrls);
    }
    ctrls.innerHTML = `
      <button type="button" class="sb-lib-trigger" id="sbOpenLibrary" aria-haspopup="dialog" aria-controls="sbDrawerRoot">
        ${ICONS.library}
        <span>Library</span>
        <span class="sb-lib-count" id="sbLibCount">${totalItemCount()}</span>
      </button>
    `;
    updateHeaderCount();
    document.getElementById('sbOpenLibrary').onclick = () => {
      const curCy = (typeof st !== 'undefined' && st.cy) ? st.cy : 'sem1_c_cycle';
      const curCode = (typeof st !== 'undefined' && st.subj) ? subjCodeForId(st.subj) : '';
      openLibrary(curCode || pickDefaultSubject(curCy), curCy);
    };
  }

  function pickDefaultSubject(ck) {
    const list = getSubjectsForCycle(ck);
    const firstOk = list.find(s => itemsForSubject(s.code).total > 0);
    return firstOk ? firstOk.code : (list[0]?.code || 'BCSCHE112');
  }

  // ---------- 3. Compact File & Video Row Renderers ----------
  function noteRowHtml(n, metaOverride, allowDelete) {
    const k = kindOf(n);
    const title = cleanTitle(n.title);
    const secKey = resolveSection(n);
    const secShort = secKey === 'lab' ? 'Lab Manuals & Videos'
      : secKey === 'syllabus' ? 'Syllabus & Textbooks'
      : secKey === 'others' ? 'Others'
      : `Module ${secKey}`;
    const sizeTxt = k.isLink ? 'External Link' : fmtBytes(n.file_size_bytes);
    const metaText = metaOverride ? `${metaOverride} · ${sizeTxt}` : `${secShort} · ${sizeTxt}`;
    const fname = (n.file_path || 'resource').split('/').pop().replace(/^\d{10,}_/, '');
    const dlUrl = k.isLink ? n.file_url : (n.file_url + (n.file_url.includes('?') ? '&' : '?') + 'download=' + encodeURIComponent(fname));

    let actions = '';
    if (k.isZip) {
      actions = `<a class="sb-act-btn dl" href="${h(dlUrl)}" download title="Download ZIP">${ICONS.dl}<span>Download</span></a>`;
    } else if (k.isLink) {
      actions = `<a class="sb-act-btn" href="${h(n.file_url)}" target="_blank" rel="noopener">${ICONS.ext}<span>Open</span></a>`;
    } else {
      actions = `
        <a class="sb-act-btn" href="${h(n.file_url)}" target="_blank" rel="noopener">${ICONS.ext}<span>View</span></a>
        <a class="sb-act-btn dl" href="${h(dlUrl)}" download>${ICONS.dl}<span>Download</span></a>
      `;
    }

    if (allowDelete && n.id) {
      actions += `<button type="button" class="sb-act-btn del" data-sb-del="${h(n.id)}" title="Delete resource" aria-label="Delete ${h(title)}">${ICONS.trash}</button>`;
    }

    return `<article class="sb-row">
      <div class="sb-ext-badge sb-ico-${k.key}" aria-hidden="true">${ICONS[k.key] || ICONS.pdf}<span class="sb-ext">${k.label}</span></div>
      <div class="sb-row-main">
        <h5 class="sb-row-title">${h(title)}</h5>
        <p class="sb-row-meta">${h(metaText)}</p>
      </div>
      <div class="sb-row-acts">${actions}</div>
    </article>`;
  }

  function videoRowHtml(v, showSubjectPrefix) {
    return `<a class="sb-vid-row" href="${h(v.url)}" target="_blank" rel="noopener">
      <span class="sb-vid-no">${h(v.no)}</span>
      <span class="sb-vid-main">
        <span class="sb-vid-title">${h(v.title)}</span>
        <span class="sb-vid-meta">${showSubjectPrefix ? 'Engineering Chemistry · ' : ''}Lab Video · Expt ${h(v.no)}</span>
      </span>
      <span class="sb-act-btn">${ICONS.video}<span>Watch</span></span>
    </a>`;
  }

  // ---------- 4. Library Drawer Shell ----------
  function ensureDrawer() {
    let root = document.getElementById('sbDrawerRoot');
    if (root) return root;
    root = document.createElement('div');
    root.id = 'sbDrawerRoot';
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `
      <div class="sb-scrim" id="sbDrawerScrim"></div>
      <aside class="sb-drawer" role="dialog" aria-modal="true" aria-labelledby="sbDrawerTitle">
        <div class="sb-dr-sticky">
          <div class="sb-dr-top">
            <div class="sb-dr-title-wrap">
              <h2 class="sb-dr-title" id="sbDrawerTitle">Library</h2>
            </div>
            <div class="sb-dr-acts" id="sbDrHeaderActs"></div>
          </div>

          <div class="sb-subbar">
            <div class="sb-seg" id="sbSemSeg" role="group" aria-label="Choose semester"></div>
            <div class="sb-seg" id="sbViewSeg" role="group" aria-label="Library view mode"></div>
          </div>

          <div class="sb-dr-controls" id="sbDrControls">
            <label class="sb-dr-search" aria-label="Search across all subjects">
              ${ICONS.search}
              <input id="sbDrawerSearch" type="search" placeholder="Search notes, slides, lab videos..." autocomplete="off" spellcheck="false">
              <button type="button" class="sb-sclr" id="sbDrawerSearchClr" aria-label="Clear search" hidden>&times;</button>
            </label>
            <div class="sb-select-stack" id="sbSelectStack">
              <div class="sb-select-wrap">
                <select id="sbSubjSelect" aria-label="Select subject"></select>
                <span class="sb-sel-chev">${ICONS.chevDown}</span>
              </div>
              <div class="sb-select-wrap">
                <select id="sbModSelect" aria-label="Select module or section"></select>
                <span class="sb-sel-chev">${ICONS.chevDown}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="sb-dr-body" id="sbDrawerBody"></div>
      </aside>
    `;
    document.body.appendChild(root);

    root.querySelector('#sbDrawerScrim').onclick = closeLibrary;

    const si = root.querySelector('#sbDrawerSearch');
    const clr = root.querySelector('#sbDrawerSearchClr');
    si.addEventListener('input', e => {
      drawerQuery = e.target.value;
      clr.hidden = !drawerQuery;
      document.getElementById('sbSelectStack').hidden = !!drawerQuery.trim();
      renderDrawerBody();
    });
    clr.onclick = clearDrawerSearch;

    root.querySelector('#sbSubjSelect').addEventListener('change', e => {
      selectedSubj = e.target.value;
      selectedSection = 'ALL';
      renderModuleSelect();
      renderDrawerBody();
    });

    root.querySelector('#sbModSelect').addEventListener('change', e => {
      selectedSection = e.target.value;
      renderDrawerBody();
    });

    return root;
  }

  function clearDrawerSearch() {
    drawerQuery = '';
    const si = document.getElementById('sbDrawerSearch');
    const clr = document.getElementById('sbDrawerSearchClr');
    if (si) si.value = '';
    if (clr) clr.hidden = true;
    const stack = document.getElementById('sbSelectStack');
    if (stack) stack.hidden = false;
    renderDrawerBody();
    si?.focus();
  }

  function openLibrary(subjectCode, cycleKey) {
    const root = ensureDrawer();
    activeCycle = cycleKey || ((typeof st !== 'undefined' && st.cy) ? st.cy : 'sem1_c_cycle');
    selectedSubj = subjectCode || pickDefaultSubject(activeCycle);
    selectedSection = 'ALL';
    drawerView = 'files';
    drawerQuery = '';

    const si = root.querySelector('#sbDrawerSearch');
    const clr = root.querySelector('#sbDrawerSearchClr');
    if (si) si.value = '';
    if (clr) clr.hidden = true;

    drawerOpen = true;
    root.classList.add('open');
    root.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    updateHeaderCount();
    renderDrawerAll();

    setTimeout(() => {
      root.querySelector('#sbCloseBtn')?.focus({ preventScroll: true });
    }, 60);
  }

  function closeLibrary() {
    const root = document.getElementById('sbDrawerRoot');
    if (!root) return;
    drawerOpen = false;
    root.classList.remove('open');
    root.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawerOpen) closeLibrary();
  });

  // ---------- 5. Header Controls, Semester & View Toggles ----------
  function renderDrawerHeaderActs() {
    const el = document.getElementById('sbDrHeaderActs');
    if (!el) return;
    el.innerHTML = `
      <button type="button" class="sb-hdr-btn${uploadAccOpen ? ' on' : ''}" id="sbUploadToggle">${ICONS.plus}<span>Upload</span></button>
      <button type="button" class="sb-close-btn" id="sbCloseBtn" aria-label="Close Library">${ICONS.close}</button>
    `;
    el.querySelector('#sbCloseBtn').onclick = closeLibrary;
    el.querySelector('#sbUploadToggle').onclick = () => {
      uploadAccOpen = !uploadAccOpen;
      if (uploadAccOpen) uploadSem = activeCycle;
      renderDrawerHeaderActs();
      renderDrawerBody();
    };
  }

  function renderSemToggle() {
    const seg = document.getElementById('sbSemSeg');
    if (!seg) return;
    seg.innerHTML = getCycleKeys().map(ck => `
      <button type="button" class="sb-seg-btn${ck === activeCycle ? ' on' : ''}" data-sb-sem="${h(ck)}" aria-pressed="${ck === activeCycle}">${h(getCycleShort(ck))}</button>
    `).join('');
    seg.querySelectorAll('[data-sb-sem]').forEach(btn => {
      btn.onclick = () => {
        activeCycle = btn.dataset.sbSem;
        const list = getSubjectsForCycle(activeCycle);
        if (!list.some(s => s.code === selectedSubj)) {
          selectedSubj = pickDefaultSubject(activeCycle);
          selectedSection = 'ALL';
        }
        renderDrawerAll();
      };
    });
  }

  function renderViewToggle() {
    const seg = document.getElementById('sbViewSeg');
    if (!seg) return;
    seg.innerHTML = `
      <button type="button" class="sb-seg-btn${drawerView === 'files' ? ' on' : ''}" data-sb-view="files" aria-pressed="${drawerView === 'files'}">Files</button>
      <button type="button" class="sb-seg-btn${drawerView === 'status' ? ' on' : ''}" data-sb-view="status" aria-pressed="${drawerView === 'status'}">Status</button>
    `;
    seg.querySelectorAll('[data-sb-view]').forEach(btn => {
      btn.onclick = () => {
        drawerView = btn.dataset.sbView;
        renderDrawerAll();
      };
    });
  }

  // ---------- 6. Two Stacked Full-Width Native <select> Dropdowns ----------
  function renderSubjectSelect() {
    const sel = document.getElementById('sbSubjSelect');
    if (!sel) return;
    const subs = getSubjectsForCycle(activeCycle);
    if (!subs.some(s => s.code === selectedSubj)) {
      selectedSubj = pickDefaultSubject(activeCycle);
    }
    sel.innerHTML = subs.map(s => {
      const cnt = itemsForSubject(s.code).total;
      return `<option value="${h(s.code)}"${s.code === selectedSubj ? ' selected' : ''}>${h(s.name)} (${cnt})</option>`;
    }).join('');
  }

  function renderModuleSelect() {
    const sel = document.getElementById('sbModSelect');
    if (!sel) return;
    const total = itemsForSubject(selectedSubj).total;
    const { mods, others } = sectionsForSubject(selectedSubj);

    const optHtml = s => {
      const suffix = s.count > 0 ? ` (${s.count})` : '';
      return `<option value="${h(s.key)}"${selectedSection === s.key ? ' selected' : ''}>${h(s.label + suffix)}</option>`;
    };

    sel.innerHTML = `
      <option value="ALL"${selectedSection === 'ALL' ? ' selected' : ''}>All Resources (${total})</option>
      <optgroup label="Modules">${mods.map(optHtml).join('')}</optgroup>
      <optgroup label="Other Sections">${others.map(optHtml).join('')}</optgroup>
    `;
  }

  // ---------- 7. Direct Upload Resource Form & Delete Logic (no sign-in gate) ----------
  function ownerPanelHtml() {
    if (!uploadAccOpen) return '';

    const semSubs = getSubjectsForCycle(uploadSem);
    const activeUploadSubj = semSubs.some(s => s.code === selectedSubj) ? selectedSubj : (semSubs[0]?.code || '');
    const secOpts = [1, 2, 3, 4, 5].map(num => `<option value="${num}">${h(sectionLabelFor(activeUploadSubj, String(num)))}</option>`).join('')
      + `<optgroup label="Other Sections">`
      + OTHER_SECTIONS.map(sec => `<option value="${sec.key}">${h(sec.label)}</option>`).join('')
      + `</optgroup>`;

    const modeSeg = `<div class="sb-mode-seg" role="group" aria-label="Resource type">
            <button type="button" class="sb-mode-btn${uploadMode === 'file' ? ' on' : ''}" data-sb-upmode="file">Upload File</button>
            <button type="button" class="sb-mode-btn${uploadMode === 'link' ? ' on' : ''}" data-sb-upmode="link">External Link</button>
            <button type="button" class="sb-mode-btn${uploadMode === 'bulk' ? ' on' : ''}" data-sb-upmode="bulk">Bulk ZIP Import</button>
          </div>`;

    let bodyHtml = '';
    if (uploadMode === 'bulk') {
      const bs = bulkState;
      const previewHtml = bs ? `
        <div class="sb-bulk-summary">
          <div class="sb-bulk-stats">
            ${bs.busy && !bs.items.length
              ? h(bs.progressLabel || 'Reading ZIP archive...')
              : `${bs.readyCount} file${bs.readyCount === 1 ? '' : 's'} ready · ${bs.dupCount} duplicate${bs.dupCount === 1 ? '' : 's'} skipped${bs.overCount ? ` · ${bs.overCount} over 50 MB` : ''}${bs.hasManifest ? ' · manifest.json' : ''}`}
          </div>
          ${bs.items.length ? `<div class="sb-bulk-list">${bs.items.slice(0, 60).map(it => {
            const tagCls = it.status === 'uploaded' || it.status === 'ready' ? 'ok' : (it.status === 'failed' || it.status === 'oversized' ? 'err' : '');
            const tagTxt = it.status === 'ready' ? 'Ready' : it.status === 'duplicate' ? 'Duplicate' : it.status === 'oversized' ? '>50 MB' : it.status === 'uploaded' ? 'Done' : 'Failed';
            return `<div class="sb-bulk-item${it.status === 'duplicate' || it.status === 'oversized' ? ' skip' : ''}">
              <span class="sb-bulk-item-l">
                <span class="sb-bulk-item-t">${h(it.title)}</span>
                <span class="sb-bulk-item-m">${h(it.subject_code)} · ${h(it.sectionLabel)}${it.sizeBytes ? ' · ' + fmtBytes(it.sizeBytes) : ''}</span>
              </span>
              <span class="sb-bulk-tag ${tagCls}">${tagTxt}</span>
            </div>`;
          }).join('')}${bs.items.length > 60 ? `<div class="sb-bulk-item-m">+ ${bs.items.length - 60} more files in archive</div>` : ''}</div>` : ''}
          ${(bs.busy || bs.progressPct > 0) ? `<div class="sb-pbar" id="sbBulkPbar"><i style="width:${bs.progressPct}%"></i></div>` : ''}
        </div>
      ` : '';

      bodyHtml = `<div class="sb-form" id="sbBulkForm">
        ${modeSeg}
        <label class="sb-field">Default Semester (used if not in manifest/folder path)
          <select class="sb-input" id="sbUpSem">
            ${getCycleKeys().map(ck => `<option value="${h(ck)}"${ck === uploadSem ? ' selected' : ''}>${h(getCycleShort(ck))}</option>`).join('')}
          </select>
        </label>
        <label class="sb-field">Select .zip archive (no cap on ZIP size; 50 MB max per extracted file)
          <input class="sb-file-input" id="sbBulkZipInput" type="file" accept=".zip,application/zip,application/x-zip-compressed"${bs && bs.busy ? ' disabled' : ''}>
        </label>
        ${previewHtml}
        <p class="sb-prog-msg" id="sbUpMsg" role="status">${h(bs ? (bs.error || bs.doneText || bs.progressLabel || '') : '')}</p>
        <div class="sb-form-acts">
          <span class="sb-grp-cnt">${bs && bs.zipName ? h(bs.zipName) : 'Auto-routes via manifest.json or folder path'}</span>
          <button type="button" class="sb-submit-btn" id="sbBulkStartBtn"${!bs || bs.busy || bs.readyCount === 0 ? ' disabled' : ''}>Start Bulk Upload</button>
        </div>
      </div>`;
    } else {
      bodyHtml = `<form class="sb-form" id="sbUploadForm">
          <div class="sb-form-2">
            <label class="sb-field">Semester
              <select class="sb-input" id="sbUpSem">
                ${getCycleKeys().map(ck => `<option value="${h(ck)}"${ck === uploadSem ? ' selected' : ''}>${h(getCycleShort(ck))}</option>`).join('')}
              </select>
            </label>
            <label class="sb-field">Subject
              <select class="sb-input" id="sbUpSubj" required>
                ${semSubs.map(s => `<option value="${h(s.code)}" data-name="${h(s.name)}"${s.code === activeUploadSubj ? ' selected' : ''}>${h(s.name)}</option>`).join('')}
              </select>
            </label>
          </div>
          <label class="sb-field">Section
            <select class="sb-input" id="sbUpSection" required>${secOpts}</select>
          </label>
          ${modeSeg}
          ${uploadMode === 'file'
            ? `<label class="sb-field">File (PDF, PPTX, DOCX, PNG/JPG/WEBP, ZIP — max 50 MB)
                <input class="sb-file-input" id="sbUpFile" type="file" accept=".pdf,.pptx,.ppt,.docx,.doc,.png,.jpg,.jpeg,.webp,.zip,application/zip,application/x-zip-compressed" required>
              </label>`
            : `<label class="sb-field">External URL (Google Drive, YouTube, etc.)
                <input class="sb-input" id="sbUpUrl" type="url" placeholder="https://drive.google.com/..." required>
              </label>`}
          <label class="sb-field">Title (auto-filled from filename if left blank)
            <input class="sb-input" id="sbUpTitle" type="text" placeholder="e.g. Module 2 — Sensors and Corrosion Notes">
          </label>
          <p class="sb-prog-msg" id="sbUpMsg" role="status"></p>
          <div class="sb-form-acts">
            <span class="sb-grp-cnt">${uploadMode === 'file' ? 'Bucket: study-pdfs' : 'Saved to study_notes'}</span>
            <button type="submit" class="sb-submit-btn" id="sbUpSubmit">${uploadMode === 'file' ? 'Upload &amp; Publish' : 'Add Link'}</button>
          </div>
        </form>`;
    }

    return `<details class="sb-upload-acc" id="sbUploadAcc" open>
      <summary>
        <span>Upload Resource</span>
        <span class="sb-grp-cnt">Direct upload</span>
      </summary>
      <div class="sb-upload-body">${bodyHtml}</div>
    </details>`;
  }

  function wireOwnerPanelEvents(container) {
    const acc = container.querySelector('#sbUploadAcc');
    if (acc) {
      acc.addEventListener('toggle', () => {
        if (!acc.open) {
          uploadAccOpen = false;
          renderDrawerHeaderActs();
        }
      });
    }

    container.querySelector('#sbUpSem')?.addEventListener('change', e => {
      uploadSem = e.target.value;
      renderDrawerBody();
    });

    container.querySelector('#sbUpSubj')?.addEventListener('change', e => {
      const code = e.target.value;
      const secSel = container.querySelector('#sbUpSection');
      if (secSel) {
        secSel.innerHTML = [1, 2, 3, 4, 5].map(num => `<option value="${num}">${h(sectionLabelFor(code, String(num)))}</option>`).join('')
          + `<optgroup label="Other Sections">`
          + OTHER_SECTIONS.map(sec => `<option value="${sec.key}">${h(sec.label)}</option>`).join('')
          + `</optgroup>`;
      }
    });

    container.querySelectorAll('[data-sb-upmode]').forEach(btn => {
      btn.onclick = () => {
        if (bulkState && bulkState.busy) return;
        uploadMode = btn.dataset.sbUpmode;
        renderDrawerBody();
      };
    });

    container.querySelector('#sbBulkZipInput')?.addEventListener('change', e => {
      const f = e.target.files[0];
      if (f) inspectBulkZip(f);
    });

    container.querySelector('#sbBulkStartBtn')?.addEventListener('click', runBulkUpload);

    container.querySelector('#sbUpFile')?.addEventListener('change', e => {
      const f = e.target.files[0];
      const titleInput = container.querySelector('#sbUpTitle');
      if (f && titleInput && !titleInput.value.trim()) {
        const base = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
        titleInput.value = cleanTitle(base);
      }
    });

    container.querySelector('#sbUploadForm')?.addEventListener('submit', async e => {
      e.preventDefault();
      if (!sb) return showToast('Supabase unavailable.', 'err');
      const semSel = container.querySelector('#sbUpSem');
      const subjSel = container.querySelector('#sbUpSubj');
      const secSel = container.querySelector('#sbUpSection');
      const titleInput = container.querySelector('#sbUpTitle');
      const msg = container.querySelector('#sbUpMsg');
      const submitBtn = container.querySelector('#sbUpSubmit');

      const semSlug = getCycleSlug(semSel.value);
      const subject_code = subjSel.value;
      const subject_name = subjSel.options[subjSel.selectedIndex]?.dataset?.name || displayNameFor(subject_code);
      const subjectSlug = safeSlug(subject_code);
      const secVal = secSel.value;
      const isMod = /^[1-5]$/.test(secVal);
      const module_no = isMod ? Number(secVal) : 6;
      const sectionSlug = isMod
        ? `module-${secVal}`
        : (OTHER_SECTIONS.find(s => s.key === secVal)?.slug || 'others');
      const ts = Date.now();

      submitBtn.disabled = true;
      try {
        let file_path = '';
        let file_url = '';
        let file_size_bytes = 0;
        let title = titleInput.value.trim();

        if (uploadMode === 'file') {
          const file = container.querySelector('#sbUpFile').files[0];
          if (!file) throw new Error('Please choose a file.');
          if (file.size > MAX_FILE_BYTES) throw new Error('File exceeds 50 MB limit.');
          if (!title) {
            title = cleanTitle(file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim());
          }
          const cleanFile = safeFilename(file.name);
          file_path = `${semSlug}/${subjectSlug}/${sectionSlug}/${ts}_${cleanFile}`;
          file_size_bytes = file.size;

          const ext = extOf(file.name);
          const contentType = file.type || (ext === 'zip' ? 'application/zip' : 'application/octet-stream');

          msg.textContent = `Uploading ${cleanFile} (${fmtBytes(file.size)})...`;
          const { error: upErr } = await sb.storage
            .from('study-pdfs')
            .upload(file_path, file, { upsert: false, contentType });
          if (upErr) throw upErr;

          const { data: urlData } = sb.storage.from('study-pdfs').getPublicUrl(file_path);
          file_url = urlData.publicUrl;
        } else {
          const rawUrl = container.querySelector('#sbUpUrl').value.trim();
          if (!/^https?:\/\//i.test(rawUrl)) throw new Error('Please enter a valid http(s) URL.');
          if (!title) throw new Error('Please enter a title for the link.');
          file_path = `ext/${semSlug}/${subjectSlug}/${sectionSlug}/${ts}_${safeSlug(title)}`;
          file_url = rawUrl;
          file_size_bytes = 0;
          msg.textContent = 'Saving link...';
        }

        const { error: dbErr } = await sb.from('study_notes').insert({
          subject_code,
          subject_name,
          module_no,
          title,
          description: '',
          file_path,
          file_url,
          file_size_bytes,
          uploaded_by: null,
        });
        if (dbErr) throw dbErr;

        msg.textContent = '';
        showToast(`Published "${title}" to ${subject_name}.`);
        activeCycle = semSel.value;
        selectedSubj = subject_code;
        selectedSection = secVal;
        uploadAccOpen = false;
        await loadNotes();
      } catch (err) {
        msg.textContent = err.message || 'Upload failed.';
        showToast(err.message || 'Upload failed.', 'err');
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  async function handleDeleteNote(id) {
    if (!sb) return;
    const row = notes.find(n => n.id === id);
    if (!row) return;
    if (!window.confirm(`Delete "${cleanTitle(row.title)}" from the Library?`)) return;

    try {
      const { error: dbErr } = await sb.from('study_notes').delete().eq('id', row.id);
      if (dbErr) throw dbErr;

      if (!isExternalRow(row) && row.file_path) {
        const { error: stErr } = await sb.storage.from('study-pdfs').remove([row.file_path]);
        if (stErr) console.warn('Storage remove warning:', stErr.message);
      }

      showToast(`Deleted "${cleanTitle(row.title)}".`);
      await loadNotes();
    } catch (err) {
      showToast('Delete failed: ' + (err.message || err), 'err');
    }
  }

  // ---------- 8. Drawer Body Renderers ("Files" & "Status" 5×5 Matrix) ----------
  function renderStatusMatrix(body) {
    const subs = getSubjectsForCycle(activeCycle);
    let uploadedSlots = 0;
    const totalSlots = subs.length * 5;
    const missingBySubj = [];

    const rowsHtml = subs.map(s => {
      const { mods } = sectionsForSubject(s.code);
      const missingMods = [];
      const cells = mods.map(m => {
        const ok = m.count > 0;
        if (ok) uploadedSlots++;
        else missingMods.push(`M${m.key}`);
        const tip = `${m.label} — ${ok ? `${m.count} file${m.count === 1 ? '' : 's'}` : 'Not uploaded yet'}`;
        return `<td class="sb-mx-cell">
          <button type="button" class="sb-mx-btn" data-sb-jump-subj="${h(s.code)}" data-sb-jump-mod="${h(m.key)}" title="${h(tip)}" aria-label="${h(s.name + ' ' + tip)}">
            <span class="sb-mx-dot ${ok ? 'ok' : 'miss'}" aria-hidden="true"></span>
          </button>
        </td>`;
      }).join('');
      if (missingMods.length) {
        missingBySubj.push(`${s.name} (${missingMods.join(', ')})`);
      }
      return `<tr>
        <td>
          <span class="sb-mx-subj" title="${h(s.name)}">${h(s.name)}</span>
          <span class="sb-mx-code">${h(s.code)}</span>
        </td>
        ${cells}
      </tr>`;
    }).join('');

    const missingCount = totalSlots - uploadedSlots;
    const missingStripHtml = missingCount > 0
      ? `<div class="sb-missing-strip" role="status" aria-live="polite"><strong>Missing Modules (${missingCount}):</strong> ${h(missingBySubj.join(' · '))}</div>`
      : `<div class="sb-missing-strip all-ok" role="status" aria-live="polite"><strong>Missing Modules (0):</strong> All modules uploaded.</div>`;

    body.innerHTML = ownerPanelHtml() + missingStripHtml + `
      <div class="sb-matrix-card">
        <table class="sb-matrix" aria-label="Module upload status matrix">
          <thead>
            <tr>
              <th>Subject</th>
              <th>M1</th>
              <th>M2</th>
              <th>M3</th>
              <th>M4</th>
              <th>M5</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      <div class="sb-mx-legend">
        <span class="sb-mx-leg-items">
          <span class="sb-mx-leg-item"><span class="sb-mx-dot ok" aria-hidden="true"></span>Uploaded</span>
          <span class="sb-mx-leg-item"><span class="sb-mx-dot miss" aria-hidden="true"></span>Missing</span>
        </span>
        <span class="sb-mx-total">${uploadedSlots} / ${totalSlots} modules uploaded</span>
      </div>
    `;

    wireOwnerPanelEvents(body);
    body.querySelectorAll('[data-sb-jump-subj]').forEach(btn => {
      btn.onclick = () => {
        selectedSubj = btn.dataset.sbJumpSubj;
        selectedSection = btn.dataset.sbJumpMod;
        drawerView = 'files';
        renderDrawerAll();
      };
    });
  }

  function renderDrawerBody() {
    const body = document.getElementById('sbDrawerBody');
    if (!body) return;

    const controls = document.getElementById('sbDrControls');
    if (controls) controls.hidden = drawerView === 'status';

    if (!notesLoaded) {
      body.innerHTML = ownerPanelHtml() + `<div class="sb-empty-state"><p>Loading library...</p></div>`;
      wireOwnerPanelEvents(body);
      return;
    }
    if (notesError) {
      body.innerHTML = ownerPanelHtml() + `<p class="sb-err">${h(notesError)}</p>`;
      wireOwnerPanelEvents(body);
      return;
    }

    if (drawerView === 'status') {
      renderStatusMatrix(body);
      return;
    }

    const q = drawerQuery.trim().toLowerCase();
    const stack = document.getElementById('sbSelectStack');
    if (stack) stack.hidden = !!q;

    // Global Search across ALL subjects and sections
    if (q) {
      const mNotes = notes.filter(n =>
        (n.title + ' ' + (n.description || '') + ' ' + n.file_path + ' ' + n.subject_code + ' ' + n.subject_name + ' module ' + (n.module_no || '')).toLowerCase().includes(q)
      );
      const mVids = CHEM_LAB_VIDEOS.filter(v =>
        ('bcsche112 engineering chemistry lab video expt ' + v.no + ' ' + v.title).toLowerCase().includes(q)
      );
      const tot = mNotes.length + mVids.length;
      const bar = `<div class="sb-search-bar">
        <span>Showing ${tot} match${tot === 1 ? '' : 'es'} across all subjects</span>
        <button type="button" class="sb-clear-link" id="sbSearchBarClear">Clear</button>
      </div>`;

      if (!tot) {
        body.innerHTML = ownerPanelHtml() + bar + `<div class="sb-empty-state"><p>No files or lab videos match &ldquo;${h(drawerQuery.trim())}&rdquo;.</p></div>`;
        wireOwnerPanelEvents(body);
        body.querySelector('#sbSearchBarClear')?.addEventListener('click', clearDrawerSearch);
        return;
      }

      const listHtml = [
        ...mNotes.map(n => {
          const sName = displayNameFor(n.subject_code, n.subject_name);
          const sk = resolveSection(n);
          const sLbl = sk === 'lab' ? 'Lab Manuals & Videos'
            : sk === 'syllabus' ? 'Syllabus & Textbooks'
            : sk === 'others' ? 'Others'
            : `Module ${sk}`;
          return noteRowHtml(n, `${sName} · ${sLbl}`, true);
        }),
        ...mVids.map(v => videoRowHtml(v, true)),
      ].join('');

      body.innerHTML = ownerPanelHtml() + bar + `<div class="sb-grp-list">${listHtml}</div>`;
      wireOwnerPanelEvents(body);
      wireDeleteButtons(body);
      body.querySelector('#sbSearchBarClear')?.addEventListener('click', clearDrawerSearch);
      return;
    }

    // Filtered Subject + Module/Section view (zero green/red clutter dots)
    const meta = getSubjectMeta(selectedSubj);
    const { all } = sectionsForSubject(selectedSubj);

    const renderGroup = sec => {
      const cntTxt = sec.vids.length && !sec.notes.length
        ? `${sec.vids.length} videos`
        : `${sec.count} file${sec.count === 1 ? '' : 's'}`;
      const rightHtml = sec.vids.length
        ? `<a class="sb-act-btn" href="${h(CHEM_LAB_FOLDER)}" target="_blank" rel="noopener">${ICONS.ext}<span>Drive Folder</span></a>`
        : `<span class="sb-grp-cnt">${cntTxt}</span>`;

      return `<div class="sb-grp-block">
        <div class="sb-grp-head">
          <h3 class="sb-grp-title">${h(sec.label)}</h3>
          <div class="sb-grp-r">${rightHtml}</div>
        </div>
        <div class="sb-grp-list">
          ${sec.notes.map(n => noteRowHtml(n, null, true)).join('')}
          ${sec.vids.map(v => videoRowHtml(v, false)).join('')}
        </div>
      </div>`;
    };

    if (selectedSection !== 'ALL') {
      const sec = all.find(s => s.key === selectedSection);
      if (!sec || sec.count === 0) {
        body.innerHTML = ownerPanelHtml() + `<div class="sb-grp-block">
          <div class="sb-grp-head"><h3 class="sb-grp-title">${h(sec ? sec.label : 'Section')}</h3></div>
          <div class="sb-empty-state"><p>No resources uploaded for this section yet.</p></div>
        </div>`;
        wireOwnerPanelEvents(body);
        return;
      }
      body.innerHTML = ownerPanelHtml() + renderGroup(sec);
      wireOwnerPanelEvents(body);
      wireDeleteButtons(body);
      return;
    }

    const filled = all.filter(s => s.count > 0);
    if (!filled.length) {
      body.innerHTML = ownerPanelHtml() + `<div class="sb-empty-state"><p>No resources uploaded for ${h(meta.name)} yet.</p></div>`;
      wireOwnerPanelEvents(body);
      return;
    }

    body.innerHTML = ownerPanelHtml() + filled.map(renderGroup).join('');
    wireOwnerPanelEvents(body);
    wireDeleteButtons(body);
  }

  function wireDeleteButtons(container) {
    container.querySelectorAll('[data-sb-del]').forEach(btn => {
      btn.onclick = () => handleDeleteNote(btn.dataset.sbDel);
    });
  }

  function renderDrawerAll() {
    renderDrawerHeaderActs();
    renderSemToggle();
    renderViewToggle();
    renderSubjectSelect();
    renderModuleSelect();
    renderDrawerBody();
  }

  // ---------- 9. Preserved Subject-Dashboard Strips (uses updated clean cards) ----------
  function renderSubjectDashboardStrips() {
    const app = document.getElementById('app');
    if (!app) return;

    app.querySelectorAll('#sbSubjStrips, .sb-mod-ind').forEach(el => el.remove());

    const curSubj = (typeof st !== 'undefined' && st.subj) ? st.subj : null;
    if (!curSubj) return;
    const code = subjCodeForId(curSubj);
    if (!code) return;

    const { mods, others } = sectionsForSubject(code);
    const activeModKey = (typeof st !== 'undefined' && st.mod && Number(st.mod) >= 1 && Number(st.mod) <= 5)
      ? String(st.mod)
      : '1';
    const activeSlot = mods.find(s => s.key === activeModKey);
    const labItems = others.flatMap(o => o.notes);
    const labVids = others.flatMap(o => o.vids);
    const labTotal = labItems.length + labVids.length;

    const modSel = app.querySelector('.sctl select[data-f="mod"]');
    if (modSel && activeSlot) {
      const ok = activeSlot.count > 0;
      const badge = document.createElement('span');
      badge.className = `sb-mod-ind${ok ? '' : ' miss'}`;
      badge.title = `${activeSlot.label}: ${ok ? activeSlot.count + ' file(s)' : 'No notes uploaded yet'}`;
      badge.innerHTML = `<span class="sb-sdot ${ok ? 'ok' : 'miss'}" aria-hidden="true"></span><span>${ok ? `${activeSlot.count} note${activeSlot.count === 1 ? '' : 's'}` : '0 notes'}</span>`;
      modSel.insertAdjacentElement('afterend', badge);
    }

    const anchor = app.querySelector('.sbar') || app.querySelector('.bar') || app.firstElementChild;
    if (!anchor) return;

    const wrap = document.createElement('div');
    wrap.id = 'sbSubjStrips';
    wrap.className = 'sb-subj-strips noprint';

    if (!notesLoaded) {
      wrap.innerHTML += `<div class="sb-inline-muted"><span>Loading module notes...</span></div>`;
    } else if (activeSlot && activeSlot.count > 0) {
      wrap.innerHTML += `<section class="sb-inline-strip">
        <div class="sb-inline-head">
          <span class="sb-inline-title"><span class="sb-sdot ok"></span>Module ${h(activeModKey)} Notes &amp; Files (${activeSlot.count})</span>
        </div>
        <div class="sb-inline-grid">${activeSlot.notes.map(n => noteRowHtml(n, `Module ${activeModKey}`, false)).join('')}</div>
      </section>`;
    } else {
      wrap.innerHTML += `<div class="sb-inline-muted">
        <span class="sb-sdot miss" aria-hidden="true"></span>
        <span>No notes uploaded for Module ${h(activeModKey)} yet</span>
      </div>`;
    }

    if (notesLoaded && labTotal > 0) {
      wrap.innerHTML += `<details class="sb-lab-acc">
        <summary>
          <span class="sb-lab-acc-l">
            <span class="sb-chev">${ICONS.chev}</span>
            <span class="sb-sdot ok" aria-hidden="true"></span>
            <span>Lab &amp; General Resources (${labTotal})</span>
          </span>
          ${labVids.length ? `<a class="sb-act-btn" href="${h(CHEM_LAB_FOLDER)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${ICONS.ext}<span>Drive Folder</span></a>` : ''}
        </summary>
        <div class="sb-lab-acc-body">
          ${labItems.map(n => noteRowHtml(n, null, false)).join('')}
          ${labVids.map(v => videoRowHtml(v, false)).join('')}
        </div>
      </details>`;
    }

    anchor.insertAdjacentElement('afterend', wrap);
  }

  // ---------- 10. Expose API, Wrap render(), & Boot ----------
  window.__ISE_PORTAL__ = {
    openLibrary,
    closeLibrary,
    refreshNotes: loadNotes,
  };

  function hookRender() {
    if (typeof window.render === 'function' && !window.render.__sbHooked) {
      const orig = window.render;
      const wrapped = function () {
        const r = orig.apply(this, arguments);
        renderSubjectDashboardStrips();
        return r;
      };
      wrapped.__sbHooked = true;
      window.render = wrapped;
    }
  }

  async function init() {
    renderHeaderControls();
    hookRender();
    renderSubjectDashboardStrips();
    await loadNotes();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
