/* ISE 1st-Year Question Bank & Notes Portal — Full-Screen Library Dashboard
 * Project: ise-question-bank (ap-south-1 Mumbai, ref: wvcbtaeeplsddnuhtbyb)
 * Access: 100% open read for questions, notes, PDFs, ZIPs, and lab videos.
 * Scope: Upgrades ONLY the Library view into a full-screen dashboard overlay
 *        while leaving the original Question Bank homepage 100% untouched.
 * Auth: Public anon key only (no sign-in gate for direct upload/delete).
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

  // Clean human-readable names ONLY (codes remain strictly internal)
  const DISPLAY_NAMES = {
    BCSMAT111: 'Maths – I',
    BCSCHE112: 'Chemistry',
    BECESC114: 'Basic ECE',
    BFYETC113: 'AI',
    BCSPSC115: 'C Programming',
    BHSIDL118: 'IDT',
    'Communicative English': 'English',
    BCSMAT211: 'Maths – II',
    BCSPHY212: 'Physics',
    BEEESC214: 'Basic Electrical',
    BCSCAD213: 'CAED',
    BCSPLC215P: 'Python Programming',
  };

  // Core subjects counted in the 5×5 module coverage matrix (19 / 25)
  const CORE_SEM1_CODES = ['BCSMAT111', 'BCSCHE112', 'BECESC114', 'BFYETC113', 'BCSPSC115'];
  // Preferred display order in the Left Subject Rail
  const SEM1_ORDER = ['BCSMAT111', 'BCSCHE112', 'BECESC114', 'BFYETC113', 'BCSPSC115', 'BHSIDL118', 'Communicative English'];
  // Supporting-only subjects (no misleading 0/5 module dots in Status Table)
  const SUPPORTING_ONLY_CODES = new Set(['BHSIDL118']);

  // Deterministic primary group order
  const GROUP_ORDER = [
    { key: '1', label: 'Module 1', isMod: true },
    { key: '2', label: 'Module 2', isMod: true },
    { key: '3', label: 'Module 3', isMod: true },
    { key: '4', label: 'Module 4', isMod: true },
    { key: '5', label: 'Module 5', isMod: true },
    { key: 'lab', label: 'Lab Manuals & Videos', slug: 'lab-manuals-videos' },
    { key: 'qb', label: 'Question Banks', slug: 'others' },
    { key: 'exam', label: 'Exam Papers', slug: 'others' },
    { key: 'syllabus', label: 'Syllabus & Others', slug: 'syllabus-textbooks' },
  ];

  // Upload form other-section options (keeps exact existing slugs)
  const UPLOAD_OTHER_SECTIONS = [
    { key: 'lab', label: 'Lab Manuals & Videos', slug: 'lab-manuals-videos' },
    { key: 'syllabus', label: 'Syllabus & Textbooks', slug: 'syllabus-textbooks' },
    { key: 'others', label: 'Others', slug: 'others' },
  ];

  const TYPE_CHIPS = [
    { key: 'all', label: 'All' },
    { key: 'notes', label: 'Notes' },
    { key: 'ppts', label: 'PPTs' },
    { key: 'exams', label: 'Exam Papers' },
    { key: 'labs', label: 'Labs' },
  ];

  const ICONS = {
    library: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h5"/></svg>`,
    back: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    grid: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
    dl: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16"/></svg>`,
    eye: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    ext: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
    chev: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
    prev: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,
    next: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>`,
    close: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  };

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

  // ---------- Utility Helpers ----------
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
    .replace(/\s*\((?:BCS|BEC|BFY|BHS|BEE)\w*\)\s*$/i, '')
    .trim();
  const safeSlug = s => String(s || 'file').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'file';
  const safeFilename = name => String(name || 'file').replace(/[^a-zA-Z0-9._-]+/g, '_').replace(/^_+|_+$/g, '') || 'file';
  const normPath = p => String(p || '').replace(/\\/g, '/').replace(/^\.\//, '').replace(/^\/+/, '').trim();
  const extOf = p => {
    const base = String(p || '').split('?')[0].split('/').pop() || '';
    const idx = base.lastIndexOf('.');
    return idx === -1 ? '' : base.slice(idx + 1).toLowerCase();
  };
  const isExternalRow = n => String(n.file_path || '').startsWith('ext/');
  const displayNameFor = (code, fallback) => DISPLAY_NAMES[code] || fallback || 'Other';

  const kindOfItem = item => {
    if (item.isVideo) return { key: 'video', label: 'VIDEO', isZip: false, isLink: true, isVideo: true };
    if (isExternalRow(item)) return { key: 'link', label: 'LINK', isZip: false, isLink: true, isVideo: false };
    const e = extOf(item.file_path || item.file_url);
    if (e === 'zip') return { key: 'zip', label: 'ZIP', isZip: true, isLink: false, isVideo: false };
    if (e === 'pdf') return { key: 'pdf', label: 'PDF', isZip: false, isLink: false, isVideo: false };
    if (e === 'pptx' || e === 'ppt') return { key: 'pptx', label: 'PPTX', isZip: false, isLink: false, isVideo: false };
    if (e === 'docx' || e === 'doc') return { key: 'docx', label: 'DOCX', isZip: false, isLink: false, isVideo: false };
    if (['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(e)) return { key: 'img', label: 'IMG', isZip: false, isLink: false, isVideo: false };
    return { key: 'pdf', label: (e || 'FILE').toUpperCase().slice(0, 4), isZip: false, isLink: false, isVideo: false };
  };

  // Strip internal subject codes out of displayed titles so zero codes appear in UI
  const stripCodesFromTitle = t => {
    const cleaned = cleanTitle(t)
      .replace(/\b(?:BCSMAT|BCSCHE|BECESC|BFYETC|BCSPSC|BCSPSL|BHSIDL|BFYETC213|BCSMAT211|BCSPHY212|BEEESC214|BCSCAD213|BCSPLC215P)[0-9A-Z]*\b\s*[-—:·]?\s*/gi, '')
      .replace(/\s{2,}/g, ' ')
      .replace(/^[-—:·\s]+|[-—:·\s]+$/g, '')
      .trim();
    return cleaned || cleanTitle(t);
  };

  // Supabase Client
  const sb = (window.supabase && window.supabase.createClient)
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      })
    : null;

  // ---------- Application State ----------
  let notes = [];          // Raw public.study_notes rows
  let allResources = [];   // Normalized store: study_notes + 8 static Chem Lab Videos
  let notesLoaded = false;
  let notesError = '';

  let libOpen = false;
  let activeCycle = 'sem1_c_cycle';
  let activeSubj = 'ALL';      // 'ALL' | subject_code
  let activeModFilter = 'ALL'; // 'ALL' | '1'..'5' | 'lab' | 'qb' | 'exam' | 'syllabus'
  let activeType = 'all';      // 'all' | 'notes' | 'ppts' | 'exams' | 'labs'
  let libView = 'files';       // 'files' | 'status'
  let libQuery = '';
  let adminMode = false;       // OFF by default

  // Upload Modal State
  let uploadModalOpen = false;
  let uploadMode = 'file'; // 'file' | 'link' | 'bulk'
  let uploadSem = 'sem1_c_cycle';
  let uploadSubj = 'BCSMAT111';
  let uploadSection = '1';
  let bulkState = null;
  let jszipPromise = null;

  // Inline Reader Modal State
  let readerOpen = false;
  let readerList = [];
  let readerIdx = 0;

  let toastTimer = null;

  // ---------- Classification & Deterministic Sorting ----------
  function classifyGroup(item) {
    if (item.isVideo) return 'lab';
    const fp = String(item.file_path || '').toLowerCase();
    const titleLow = String(item.title || '').toLowerCase();
    const hay = `${titleLow} ${fp.split('/').pop() || ''}`;

    // Specific non-module categories checked first when file is in non-module folder or clearly named
    const inOtherFolder = fp.includes('/others/') || fp.includes('/lab-manuals-videos/') || fp.includes('/syllabus-textbooks/');
    const dbMod = item.module_no != null ? Number(item.module_no) : 0;

    if (/\b(syllabus|textbook|text[\s_-]*book|course[\s_-]*material|reference[\s_-]*slides|presentation[\s_-]*schedule|circular|front[\s_-]*page|report[\s_-]*template)\b/i.test(hay)) {
      if (!(dbMod >= 1 && dbMod <= 5 && !inOtherFolder && !/\b(syllabus|circular|front[\s_-]*page|report[\s_-]*template)\b/i.test(hay))) {
        return 'syllabus';
      }
    }
    if (/\b(lab[\s_-]*manual|lab[\s_-]*record|bcspsl|lab[\s_-]*video|lab[\s_-]*questions|practical[\s_-]*writing)\b/i.test(hay)) return 'lab';
    if (/\b(model[\s_-]*question[\s_-]*paper|official[\s_-]*exam[\s_-]*paper|exam[\s_-]*paper|mqp|ia[\s_-]*test|quiz[\s_-]*1|feb\s*2026|jan\/feb\s*2026)\b/i.test(hay)) return 'exam';
    if (/\b(question[\s_-]*bank|questionbank|mcq[\s_-]*question)\b/i.test(hay)) {
      if (inOtherFolder || !(dbMod >= 1 && dbMod <= 5)) return 'qb';
    }

    // Honor explicit path module-1..5
    const pathMod = fp.match(/\/module-([1-5])\//);
    if (pathMod && pathMod[1]) return pathMod[1];

    // Explicit DB module_no (1..5)
    if (Number.isInteger(dbMod) && dbMod >= 1 && dbMod <= 5) return String(dbMod);

    if (fp.includes('/lab-manuals-videos/')) return 'lab';
    if (fp.includes('/syllabus-textbooks/')) return 'syllabus';

    const m = hay.match(/(?:^|[^a-z0-9])(?:module|mod|m)[\s._-]*([1-5])(?:$|[^0-9])/i);
    if (m && m[1]) return m[1];

    return 'syllabus';
  }

  function classifyTypeChip(item) {
    if (item.isVideo) return 'labs';
    const grp = item._group;
    const kind = item._kind.key;
    const hay = `${item.title || ''} ${item.file_path || ''}`.toLowerCase();
    if (grp === 'lab' || /\b(lab[\s_-]*manual|lab[\s_-]*record|practical)\b/i.test(hay)) return 'labs';
    if (grp === 'exam' || grp === 'qb' || /\b(question[\s_-]*bank|questionbank|exam[\s_-]*paper|model[\s_-]*question|mqp|ia[\s_-]*test)\b/i.test(hay)) return 'exams';
    if (kind === 'pptx' || /\b(ppt|pptx|slides)\b/i.test(hay)) return 'ppts';
    return 'notes';
  }

  // Secondary sort priority inside each group: Notes (PDF) -> Slides (PPTX) -> QB -> Exam Paper -> Lab Video -> A-Z
  function secondaryRank(item) {
    if (item.isVideo) return 5;
    const hay = `${item.title || ''} ${item.file_path || ''}`.toLowerCase();
    if (item._group === 'exam' || /\b(exam[\s_-]*paper|model[\s_-]*question|mqp|ia[\s_-]*test)\b/i.test(hay)) return 4;
    if (item._group === 'qb' || /\b(question[\s_-]*bank|questionbank|mcq)\b/i.test(hay)) return 3;
    if (item._kind.key === 'pptx') return 2;
    if (item._kind.key === 'pdf' || item._kind.key === 'docx' || item._kind.key === 'img') return 1;
    return 6;
  }

  function groupOrderIndex(key) {
    const idx = GROUP_ORDER.findIndex(g => g.key === key);
    return idx === -1 ? 99 : idx;
  }

  function groupLabelFor(key, code) {
    const g = GROUP_ORDER.find(x => x.key === key);
    if (!g) return 'Syllabus & Others';
    if (g.isMod && code) {
      const meta = getSubjectMeta(code);
      const t = meta.modTitles && meta.modTitles[key];
      return t ? `Module ${key}: ${t}` : `Module ${key}`;
    }
    return g.label;
  }

  function groupShortLabel(key) {
    const g = GROUP_ORDER.find(x => x.key === key);
    if (!g) return 'Others';
    if (g.isMod) return `M${key}`;
    if (key === 'lab') return 'Lab';
    if (key === 'qb') return 'Question Bank';
    if (key === 'exam') return 'Exam Paper';
    return 'Syllabus / Other';
  }

  function sortItemsDeterministically(list) {
    return list.slice().sort((a, b) => {
      const ga = groupOrderIndex(a._group);
      const gb = groupOrderIndex(b._group);
      if (ga !== gb) return ga - gb;
      const ra = secondaryRank(a);
      const rb = secondaryRank(b);
      if (ra !== rb) return ra - rb;
      return a._cleanTitle.localeCompare(b._cleanTitle, undefined, { numeric: true, sensitivity: 'base' });
    });
  }

  function rebuildNormalizedStore() {
    const fromDb = notes.map(n => {
      const item = {
        ...n,
        _uid: `db:${n.id}`,
        _cleanTitle: stripCodesFromTitle(n.title),
        _subjName: displayNameFor(n.subject_code, n.subject_name),
        _kind: kindOfItem(n),
        isVideo: false,
      };
      item._group = classifyGroup(item);
      item._type = classifyTypeChip(item);
      item._cycle = cycleForSubjectCode(n.subject_code);
      return item;
    });

    const fromVids = CHEM_LAB_VIDEOS.map(v => {
      const item = {
        id: `vid-${v.no}`,
        _uid: `vid:${v.no}`,
        subject_code: CHEM_LAB_CODE,
        subject_name: 'Chemistry',
        module_no: 6,
        title: v.title,
        _cleanTitle: v.title,
        _subjName: 'Chemistry',
        file_path: `ext/chem-lab-video-${v.no}`,
        file_url: v.url,
        file_size_bytes: 0,
        _kind: kindOfItem({ isVideo: true }),
        isVideo: true,
        videoNo: v.no,
      };
      item._group = 'lab';
      item._type = 'labs';
      item._cycle = 'sem1_c_cycle';
      return item;
    });

    allResources = sortItemsDeterministically(fromDb.concat(fromVids));
  }

  // ---------- Subject & Cycle Catalog ----------
  function getCycleKeys() {
    return (typeof DATA !== 'undefined') ? Object.keys(DATA) : ['sem1_c_cycle', 'sem2_p_cycle'];
  }
  function getCycleShort(ck) {
    if (ck === 'sem1_c_cycle') return '1st Sem (C)';
    if (ck === 'sem2_p_cycle') return '2nd Sem (P)';
    return (typeof DATA !== 'undefined' && DATA[ck]) ? DATA[ck].title : ck;
  }
  function getCycleSlug(ck) {
    return ck === 'sem2_p_cycle' ? 'sem2' : 'sem1';
  }
  function getSubjectsInCycleRaw(ck) {
    if (typeof DATA !== 'undefined' && DATA[ck]) return (DATA[ck].subjects || []).map(s => s.code);
    return [];
  }
  function getSubjectsForCycle(ck) {
    const out = [];
    const seen = new Set();
    if (typeof DATA !== 'undefined' && DATA[ck]) {
      (DATA[ck].subjects || []).forEach(s => {
        seen.add(s.code);
        const modTitles = {};
        (s.modules || []).forEach(m => {
          if (!m.isProg && m.moduleNo >= 1 && m.moduleNo <= 5 && m.title) modTitles[String(m.moduleNo)] = m.title;
        });
        out.push({ code: s.code, name: displayNameFor(s.code, s.name), rawName: s.name, id: s.id, cycle: ck, modTitles });
      });
    }
    if (ck === 'sem1_c_cycle') {
      const sem2Codes = new Set(getSubjectsInCycleRaw('sem2_p_cycle'));
      allResources.forEach(item => {
        if (!seen.has(item.subject_code) && !sem2Codes.has(item.subject_code)) {
          seen.add(item.subject_code);
          out.push({ code: item.subject_code, name: displayNameFor(item.subject_code, item.subject_name), rawName: item.subject_name, id: '', cycle: ck, modTitles: {} });
        }
      });
      out.sort((a, b) => {
        const ia = SEM1_ORDER.indexOf(a.code);
        const ib = SEM1_ORDER.indexOf(b.code);
        if (ia !== -1 || ib !== -1) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
        return a.name.localeCompare(b.name);
      });
    }
    return out;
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
    return 'sem1_c_cycle';
  }

  function coreCoverageStats(ck) {
    const subs = getSubjectsForCycle(ck);
    const coreSubs = ck === 'sem1_c_cycle'
      ? CORE_SEM1_CODES.map(c => subs.find(s => s.code === c)).filter(Boolean)
      : subs;
    let covered = 0;
    const total = coreSubs.length * 5;
    const missingBySubj = [];
    for (const s of coreSubs) {
      const sItems = allResources.filter(i => i.subject_code === s.code);
      const miss = [];
      for (let m = 1; m <= 5; m++) {
        if (sItems.some(i => i._group === String(m))) covered++;
        else miss.push(`M${m}`);
      }
      if (miss.length) missingBySubj.push(`${s.name} (${miss.join(', ')})`);
    }
    return { covered, total, missingCount: total - covered, missingBySubj, coreSubs };
  }

  // ---------- Toast ----------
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

  // ---------- Fetch public.study_notes ----------
  async function loadNotes() {
    if (!sb) {
      notesError = 'Notes are temporarily unavailable. Please check your internet connection.';
      notesLoaded = true;
      rebuildNormalizedStore();
      updateHeaderCount();
      renderSubjectDashboardStrips();
      if (libOpen) renderDashboard();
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
    rebuildNormalizedStore();
    updateHeaderCount();
    renderSubjectDashboardStrips();
    if (libOpen) renderDashboard();
  }

  // ---------- Header Library Button (on untouched homepage) ----------
  function updateHeaderCount() {
    const total = allResources.length;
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
      <button type="button" class="sb-lib-trigger" id="sbOpenLibrary" aria-haspopup="dialog" aria-controls="sbLibDash">
        ${ICONS.library}
        <span>Library</span>
        <span class="sb-lib-count" id="sbLibCount">${allResources.length}</span>
      </button>
    `;
    updateHeaderCount();
    document.getElementById('sbOpenLibrary').onclick = () => {
      const curCy = (typeof st !== 'undefined' && st.cy) ? st.cy : 'sem1_c_cycle';
      const curCode = (typeof st !== 'undefined' && st.subj) ? subjCodeForId(st.subj) : '';
      openLibrary(curCode || 'ALL', curCy);
    };
  }

  // ---------- Filtering ----------
  function cycleItems(ck) {
    return allResources.filter(i => i._cycle === ck);
  }

  function getFilteredItems(ignoreType) {
    const q = libQuery.trim().toLowerCase();
    let list = q ? allResources.slice() : cycleItems(activeCycle);

    if (!q && activeSubj !== 'ALL') {
      list = list.filter(i => i.subject_code === activeSubj);
    }
    if (!q && activeModFilter !== 'ALL') {
      if (activeModFilter === 'others') {
        list = list.filter(i => ['lab', 'qb', 'exam', 'syllabus'].includes(i._group));
      } else {
        list = list.filter(i => i._group === activeModFilter);
      }
    }
    if (q) {
      list = list.filter(i => {
        const hay = `${i._cleanTitle} ${i.title} ${i._subjName} ${i.subject_name || ''} ${groupLabelFor(i._group, i.subject_code)} ${groupShortLabel(i._group)} ${i.isVideo ? 'lab video expt ' + i.videoNo : ''}`.toLowerCase();
        return hay.includes(q);
      });
    }
    if (!ignoreType && activeType !== 'all') {
      list = list.filter(i => i._type === activeType);
    }
    return sortItemsDeterministically(list);
  }

  // ---------- Inline Resource Reader Modal ----------
  function ensureReaderModal() {
    let back = document.getElementById('sbReaderBack');
    if (back) return back;
    back = document.createElement('div');
    back.id = 'sbReaderBack';
    back.className = 'sb-modal-back';
    back.setAttribute('role', 'dialog');
    back.setAttribute('aria-modal', 'true');
    back.innerHTML = `
      <div class="sb-modal sb-reader-modal">
        <div class="sb-modal-head">
          <h3 class="sb-modal-title" id="sbReaderTitle">Preview</h3>
          <div class="sb-reader-acts">
            <button type="button" class="sb-act-btn" id="sbReaderPrev" title="Previous">${ICONS.prev}<span class="sb-btn-txt">Prev</span></button>
            <button type="button" class="sb-act-btn" id="sbReaderNext" title="Next"><span class="sb-btn-txt">Next</span>${ICONS.next}</button>
            <a class="sb-act-btn" id="sbReaderOpen" href="#" target="_blank" rel="noopener">${ICONS.ext}<span class="sb-btn-txt">New Tab</span></a>
            <a class="sb-act-btn dl" id="sbReaderDl" href="#" download>${ICONS.dl}<span class="sb-btn-txt">Download</span></a>
            <button type="button" class="sb-close-btn" id="sbReaderClose" aria-label="Close preview">${ICONS.close}</button>
          </div>
        </div>
        <div class="sb-reader-body" id="sbReaderBody"></div>
      </div>
    `;
    document.body.appendChild(back);
    back.addEventListener('click', e => { if (e.target === back) closeReader(); });
    back.querySelector('#sbReaderClose').onclick = closeReader;
    back.querySelector('#sbReaderPrev').onclick = () => { if (readerIdx > 0) { readerIdx--; renderReader(); } };
    back.querySelector('#sbReaderNext').onclick = () => { if (readerIdx < readerList.length - 1) { readerIdx++; renderReader(); } };
    return back;
  }

  function toPreviewUrl(item) {
    const url = item.file_url || '';
    if (item.isVideo || /drive\.google\.com\/file\/d\//i.test(url)) {
      const m = url.match(/\/file\/d\/([^/]+)/);
      if (m && m[1]) return { kind: 'iframe', url: `https://drive.google.com/file/d/${m[1]}/preview` };
    }
    const kind = item._kind.key;
    if (kind === 'pdf') return { kind: 'iframe', url };
    if (kind === 'img') return { kind: 'img', url };
    if (kind === 'pptx' || kind === 'docx') {
      return { kind: 'iframe', url: `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(url)}` };
    }
    return { kind: 'fallback', url };
  }

  function openReader(uid, contextList) {
    const list = (contextList && contextList.length) ? contextList.filter(i => !i._kind.isZip) : allResources.filter(i => !i._kind.isZip);
    const idx = list.findIndex(i => i._uid === uid);
    if (idx === -1) return;
    readerList = list;
    readerIdx = idx;
    readerOpen = true;
    const back = ensureReaderModal();
    back.classList.add('open');
    renderReader();
  }

  function renderReader() {
    const item = readerList[readerIdx];
    if (!item) return;
    document.getElementById('sbReaderTitle').textContent = item._cleanTitle;
    const prevBtn = document.getElementById('sbReaderPrev');
    const nextBtn = document.getElementById('sbReaderNext');
    prevBtn.disabled = readerIdx <= 0;
    nextBtn.disabled = readerIdx >= readerList.length - 1;

    const openLink = document.getElementById('sbReaderOpen');
    openLink.href = item.file_url;

    const dlLink = document.getElementById('sbReaderDl');
    if (item._kind.isLink || item.isVideo) {
      dlLink.hidden = true;
    } else {
      dlLink.hidden = false;
      const fname = (item.file_path || 'resource').split('/').pop().replace(/^\d{10,}_/, '');
      dlLink.href = item.file_url + (item.file_url.includes('?') ? '&' : '?') + 'download=' + encodeURIComponent(fname);
    }

    const body = document.getElementById('sbReaderBody');
    const p = toPreviewUrl(item);
    if (p.kind === 'iframe') {
      body.innerHTML = `<iframe class="sb-reader-frame" src="${h(p.url)}" title="${h(item._cleanTitle)}" allow="autoplay; fullscreen"></iframe>`;
    } else if (p.kind === 'img') {
      body.innerHTML = `<img class="sb-reader-img" src="${h(p.url)}" alt="${h(item._cleanTitle)}">`;
    } else {
      body.innerHTML = `<div class="sb-reader-fallback">
        <p>Inline preview is not available for this file type.</p>
        <a class="sb-act-btn dl" href="${h(item.file_url)}" target="_blank" rel="noopener">${ICONS.ext}<span>Open in new tab</span></a>
      </div>`;
    }
  }

  function closeReader() {
    readerOpen = false;
    const back = document.getElementById('sbReaderBack');
    if (back) {
      back.classList.remove('open');
      const body = back.querySelector('#sbReaderBody');
      if (body) body.innerHTML = '';
    }
  }

  // ---------- Upload Modal (Preserves File, External Link, & Bulk ZIP Import) ----------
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

  function inferCycleFromText(str, fallbackCycle) {
    const t = String(str || '').toLowerCase();
    if (/2nd[\s_-]*sem|sem[\s_-]*2|p[\s_-]*cycle/.test(t)) return 'sem2_p_cycle';
    if (/1st[\s_-]*sem|sem[\s_-]*1|c[\s_-]*cycle/.test(t)) return 'sem1_c_cycle';
    return fallbackCycle || 'sem1_c_cycle';
  }

  function mapSubjectFromManifestOrPath(subjectCode, subjectName, pathStr, fallbackCycle) {
    const allSubs = getAllSubjectsFlat();
    const codeClean = String(subjectCode || '').trim();
    if (codeClean) {
      const byCode = allSubs.find(s => s.code.toLowerCase() === codeClean.toLowerCase());
      if (byCode) return { code: byCode.code, name: byCode.name, cycle: byCode.cycle };
      return { code: codeClean, name: displayNameFor(codeClean, subjectName || codeClean), cycle: fallbackCycle };
    }
    const nameClean = String(subjectName || '').trim().toLowerCase();
    if (nameClean) {
      const byName = allSubs.find(s => s.name.toLowerCase() === nameClean || (s.rawName || '').toLowerCase() === nameClean);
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
      { re: /\b(bhsidl118|idt|design[\s_-]*thinking)\b/i, code: 'BHSIDL118' },
      { re: /\b(english|communicative)\b/i, code: 'Communicative English' },
    ];
    for (const r of rules) {
      if (r.re.test(hay)) {
        const meta = getSubjectMeta(r.code);
        return { code: meta.code, name: meta.name, cycle: cycleForSubjectCode(meta.code) };
      }
    }
    const fb = getSubjectsForCycle(fallbackCycle)[0] || { code: 'BCSPSC115', name: 'C Programming', cycle: fallbackCycle };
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
        tripleSet.add(`${String(n.subject_code || '').toUpperCase()}|${classifyGroup(n)}|${rawName}`);
      }
    }
    return { pathSet, tripleSet };
  }

  async function inspectBulkZip(file) {
    bulkState = { zipName: file.name, items: [], readyCount: 0, dupCount: 0, overCount: 0, ignoredCount: 0, busy: true, doneText: '', error: '', progressPct: 0, progressLabel: 'Reading ZIP archive...' };
    renderUploadModal();
    try {
      const JSZip = await loadJSZip();
      const zip = await JSZip.loadAsync(file);
      const allEntries = Object.values(zip.files);

      let manifest = null;
      let manifestPrefix = '';
      const manifestEntry = allEntries.find(e => {
        if (e.dir) return false;
        const np = normPath(e.name);
        if (np.startsWith('__MACOSX/')) return false;
        return np.toLowerCase() === 'manifest.json' || /^[^/]+\/manifest\.json$/i.test(np);
      });
      if (manifestEntry) {
        const txt = await manifestEntry.async('string');
        manifest = JSON.parse(txt);
        const np = normPath(manifestEntry.name);
        const slash = np.lastIndexOf('/');
        manifestPrefix = slash !== -1 ? np.slice(0, slash + 1) : '';
      }

      const manifestByPath = new Map();
      if (manifest && Array.isArray(manifest.files)) {
        for (const mf of manifest.files) {
          if (mf && mf.path) manifestByPath.set(normPath(mf.path).toLowerCase(), mf);
        }
      }
      const manifestCycle = manifest && manifest.semester ? inferCycleFromText(manifest.semester, uploadSem) : uploadSem;

      const { pathSet, tripleSet } = existingFileKeySet();
      const seenInBatch = new Set();
      const items = [];
      let ignoredCount = 0, readyCount = 0, dupCount = 0, overCount = 0;

      for (const entry of allEntries) {
        if (entry.dir) continue;
        const fullPath = normPath(entry.name);
        const baseName = fullPath.split('/').pop() || '';
        const lowerBase = baseName.toLowerCase();
        if (!baseName || fullPath.startsWith('__MACOSX/') || lowerBase === '.ds_store' || lowerBase === 'thumbs.db' || lowerBase === 'upload_guide.txt' || lowerBase === 'manifest.json') {
          ignoredCount++;
          continue;
        }
        const relPath = (manifestPrefix && fullPath.startsWith(manifestPrefix)) ? fullPath.slice(manifestPrefix.length) : fullPath;
        const mf = manifestByPath.get(normPath(relPath).toLowerCase()) || manifestByPath.get(fullPath.toLowerCase()) || null;
        const cycle = mf && mf.semester ? inferCycleFromText(mf.semester, manifestCycle) : inferCycleFromText(relPath, manifestCycle);
        const subj = mapSubjectFromManifestOrPath(mf && mf.subject_code, mf && mf.subject_name, relPath, cycle);
        const secKey = mapSectionFromString(mf && mf.section, relPath);
        const isMod = /^[1-5]$/.test(secKey);
        const module_no = isMod ? Number(secKey) : 6;
        const sectionSlug = isMod ? `module-${secKey}` : (UPLOAD_OTHER_SECTIONS.find(s => s.key === secKey)?.slug || 'others');
        const sectionLabel = isMod ? `Module ${secKey}` : (UPLOAD_OTHER_SECTIONS.find(s => s.key === secKey)?.label || 'Others');

        const cleanFile = safeFilename(baseName);
        const rawTitle = (mf && mf.title) ? mf.title : baseName.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
        const title = cleanTitle(rawTitle) || cleanFile;
        const sizeBytes = Number(entry._data && entry._data.uncompressedSize) || 0;
        const tripleKey = `${subj.code.toUpperCase()}|${secKey}|${cleanFile.toLowerCase()}`;
        const plainFilePath = `${subj.code}/${cleanFile}`.toLowerCase();

        let status = 'ready';
        if (sizeBytes > MAX_FILE_BYTES) { status = 'oversized'; overCount++; }
        else if (tripleSet.has(tripleKey) || pathSet.has(plainFilePath) || seenInBatch.has(tripleKey)) { status = 'duplicate'; dupCount++; }
        else { seenInBatch.add(tripleKey); readyCount++; }

        items.push({ entry, fullPath, baseName, cleanFile, title, sizeBytes, cycle: subj.cycle || cycle, subject_code: subj.code, subject_name: subj.name, secKey, module_no, sectionSlug, sectionLabel, status });
      }

      bulkState = { zipName: file.name, hasManifest: !!manifest, items, readyCount, dupCount, overCount, ignoredCount, busy: false, doneText: '', error: items.length === 0 ? 'No uploadable files found in this ZIP.' : '', progressPct: 0, progressLabel: '' };
    } catch (err) {
      bulkState = { zipName: file.name, hasManifest: false, items: [], readyCount: 0, dupCount: 0, overCount: 0, ignoredCount: 0, busy: false, doneText: '', error: err.message || 'Could not read ZIP file.', progressPct: 0, progressLabel: '' };
    }
    renderUploadModal();
  }

  async function runBulkUpload() {
    if (!sb || !bulkState || bulkState.busy) return;
    const readyItems = bulkState.items.filter(i => i.status === 'ready');
    if (!readyItems.length) return;
    bulkState.busy = true; bulkState.error = ''; bulkState.doneText = '';
    let uploaded = 0, skipped = bulkState.dupCount + bulkState.overCount, failed = 0;
    const errors = [];

    const setProg = (text, pct) => {
      bulkState.progressLabel = text; bulkState.progressPct = pct;
      const msgEl = document.getElementById('sbUpMsg');
      const barEl = document.querySelector('#sbBulkPbar > i');
      if (msgEl) msgEl.textContent = text;
      if (barEl) barEl.style.width = `${pct}%`;
    };
    const startBtn = document.getElementById('sbBulkStartBtn');
    if (startBtn) startBtn.disabled = true;

    for (let i = 0; i < readyItems.length; i++) {
      const it = readyItems[i];
      setProg(`Uploading ${i + 1} / ${readyItems.length} — ${it.baseName}`, Math.round((i / readyItems.length) * 100));
      try {
        const blob = await it.entry.async('blob');
        if (blob.size > MAX_FILE_BYTES) { it.status = 'oversized'; skipped++; continue; }
        const ext = extOf(it.baseName);
        const contentType = MIME_BY_EXT[ext] || blob.type || 'application/octet-stream';
        const file_path = `${getCycleSlug(it.cycle)}/${safeSlug(it.subject_code)}/${it.sectionSlug}/${Date.now()}_${it.cleanFile}`;
        const { error: upErr } = await sb.storage.from('study-pdfs').upload(file_path, blob, { upsert: false, contentType });
        if (upErr) throw upErr;
        const { data: urlData } = sb.storage.from('study-pdfs').getPublicUrl(file_path);
        const { error: dbErr } = await sb.from('study_notes').insert({
          subject_code: it.subject_code, subject_name: it.subject_name, module_no: it.module_no,
          title: it.title, description: '', file_path, file_url: urlData.publicUrl, file_size_bytes: blob.size, uploaded_by: null,
        });
        if (dbErr) throw dbErr;
        it.status = 'uploaded'; uploaded++;
      } catch (err) {
        it.status = 'failed'; failed++; errors.push(`${it.baseName}: ${err.message || err}`);
      }
    }

    const summary = `Uploaded ${uploaded}, Skipped ${skipped}, Failed ${failed}`;
    bulkState.busy = false; bulkState.progressPct = 100; bulkState.progressLabel = summary; bulkState.doneText = summary;
    if (errors.length) bulkState.error = errors.slice(0, 3).join(' | ');
    showToast(summary, failed > 0 ? 'err' : 'ok');
    await loadNotes();
    if (uploadModalOpen) renderUploadModal();
  }

  function ensureUploadModal() {
    let back = document.getElementById('sbUploadBack');
    if (back) return back;
    back = document.createElement('div');
    back.id = 'sbUploadBack';
    back.className = 'sb-modal-back';
    back.setAttribute('role', 'dialog');
    back.setAttribute('aria-modal', 'true');
    back.innerHTML = `
      <div class="sb-modal">
        <div class="sb-modal-head">
          <h3 class="sb-modal-title">Upload Resource</h3>
          <button type="button" class="sb-close-btn" id="sbUploadClose" aria-label="Close upload modal">${ICONS.close}</button>
        </div>
        <div class="sb-modal-body" id="sbUploadBody"></div>
      </div>
    `;
    document.body.appendChild(back);
    back.addEventListener('click', e => { if (e.target === back && !(bulkState && bulkState.busy)) closeUploadModal(); });
    back.querySelector('#sbUploadClose').onclick = () => { if (!(bulkState && bulkState.busy)) closeUploadModal(); };
    return back;
  }

  function openUploadModal(prefillSubj, prefillSection) {
    uploadSem = activeCycle;
    const semSubs = getSubjectsForCycle(uploadSem);
    if (prefillSubj && semSubs.some(s => s.code === prefillSubj)) uploadSubj = prefillSubj;
    else if (activeSubj !== 'ALL' && semSubs.some(s => s.code === activeSubj)) uploadSubj = activeSubj;
    else uploadSubj = semSubs[0]?.code || 'BCSMAT111';
    uploadSection = prefillSection || '1';
    uploadMode = 'file';
    uploadModalOpen = true;
    ensureUploadModal().classList.add('open');
    renderUploadModal();
  }

  function closeUploadModal() {
    uploadModalOpen = false;
    const back = document.getElementById('sbUploadBack');
    if (back) back.classList.remove('open');
  }

  function renderUploadModal() {
    const body = document.getElementById('sbUploadBody');
    if (!body) return;
    const semSubs = getSubjectsForCycle(uploadSem);
    if (!semSubs.some(s => s.code === uploadSubj)) uploadSubj = semSubs[0]?.code || '';

    const secOpts = [1, 2, 3, 4, 5].map(num => `<option value="${num}"${uploadSection === String(num) ? ' selected' : ''}>${h(groupLabelFor(String(num), uploadSubj))}</option>`).join('')
      + `<optgroup label="Other Sections">`
      + UPLOAD_OTHER_SECTIONS.map(sec => `<option value="${sec.key}"${uploadSection === sec.key ? ' selected' : ''}>${h(sec.label)}</option>`).join('')
      + `</optgroup>`;

    const modeSeg = `<div class="sb-mode-seg" role="group" aria-label="Upload mode">
      <button type="button" class="sb-mode-btn${uploadMode === 'file' ? ' on' : ''}" data-sb-upmode="file">Upload File</button>
      <button type="button" class="sb-mode-btn${uploadMode === 'link' ? ' on' : ''}" data-sb-upmode="link">External Link</button>
      <button type="button" class="sb-mode-btn${uploadMode === 'bulk' ? ' on' : ''}" data-sb-upmode="bulk">Bulk ZIP Import</button>
    </div>`;

    if (uploadMode === 'bulk') {
      const bs = bulkState;
      const previewHtml = bs ? `
        <div class="sb-bulk-summary">
          <div class="sb-bulk-stats">${bs.busy && !bs.items.length ? h(bs.progressLabel || 'Reading ZIP archive...') : `${bs.readyCount} ready · ${bs.dupCount} duplicate${bs.dupCount === 1 ? '' : 's'} skipped${bs.overCount ? ` · ${bs.overCount} over 50 MB` : ''}${bs.hasManifest ? ' · manifest.json' : ''}`}</div>
          ${bs.items.length ? `<div class="sb-bulk-list">${bs.items.slice(0, 60).map(it => {
            const tagCls = it.status === 'uploaded' || it.status === 'ready' ? 'ok' : (it.status === 'failed' || it.status === 'oversized' ? 'err' : '');
            const tagTxt = it.status === 'ready' ? 'Ready' : it.status === 'duplicate' ? 'Duplicate' : it.status === 'oversized' ? '>50 MB' : it.status === 'uploaded' ? 'Done' : 'Failed';
            return `<div class="sb-bulk-item${it.status === 'duplicate' || it.status === 'oversized' ? ' skip' : ''}">
              <span class="sb-bulk-item-l">
                <span class="sb-bulk-item-t">${h(it.title)}</span>
                <span class="sb-bulk-item-m">${h(it.subject_name)} · ${h(it.sectionLabel)}${it.sizeBytes ? ' · ' + fmtBytes(it.sizeBytes) : ''}</span>
              </span>
              <span class="sb-bulk-tag ${tagCls}">${tagTxt}</span>
            </div>`;
          }).join('')}${bs.items.length > 60 ? `<div class="sb-bulk-item-m">+ ${bs.items.length - 60} more files in archive</div>` : ''}</div>` : ''}
          ${(bs.busy || bs.progressPct > 0) ? `<div class="sb-pbar" id="sbBulkPbar"><i style="width:${bs.progressPct}%"></i></div>` : ''}
        </div>
      ` : '';
      body.innerHTML = `<div class="sb-form">
        ${modeSeg}
        <label class="sb-field">Default Semester
          <select class="sb-input" id="sbUpSem">${getCycleKeys().map(ck => `<option value="${h(ck)}"${ck === uploadSem ? ' selected' : ''}>${h(getCycleShort(ck))}</option>`).join('')}</select>
        </label>
        <label class="sb-field">Select .zip archive (50 MB max per extracted file)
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
      body.innerHTML = `<form class="sb-form" id="sbUploadForm">
        ${modeSeg}
        <div class="sb-form-2">
          <label class="sb-field">Semester
            <select class="sb-input" id="sbUpSem">${getCycleKeys().map(ck => `<option value="${h(ck)}"${ck === uploadSem ? ' selected' : ''}>${h(getCycleShort(ck))}</option>`).join('')}</select>
          </label>
          <label class="sb-field">Subject
            <select class="sb-input" id="sbUpSubj" required>${semSubs.map(s => `<option value="${h(s.code)}" data-name="${h(s.name)}"${s.code === uploadSubj ? ' selected' : ''}>${h(s.name)}</option>`).join('')}</select>
          </label>
        </div>
        <label class="sb-field">Section
          <select class="sb-input" id="sbUpSection" required>${secOpts}</select>
        </label>
        ${uploadMode === 'file'
          ? `<label class="sb-field">File (PDF, PPTX, DOCX, PNG/JPG/WEBP, ZIP — max 50 MB)
              <input class="sb-file-input" id="sbUpFile" type="file" accept=".pdf,.pptx,.ppt,.docx,.doc,.png,.jpg,.jpeg,.webp,.zip,application/zip,application/x-zip-compressed" required>
            </label>`
          : `<label class="sb-field">External URL (Google Drive, YouTube, etc.)
              <input class="sb-input" id="sbUpUrl" type="url" placeholder="https://drive.google.com/..." required>
            </label>`}
        <label class="sb-field">Title (auto-filled from filename if blank)
          <input class="sb-input" id="sbUpTitle" type="text" placeholder="e.g. Module 2 — Sensors and Corrosion Notes">
        </label>
        <p class="sb-prog-msg" id="sbUpMsg" role="status"></p>
        <div class="sb-form-acts">
          <span class="sb-grp-cnt">${uploadMode === 'file' ? 'Direct upload to Library' : 'Saved directly to Library'}</span>
          <button type="submit" class="sb-submit-btn" id="sbUpSubmit">${uploadMode === 'file' ? 'Upload &amp; Publish' : 'Add Link'}</button>
        </div>
      </form>`;
    }

    body.querySelectorAll('[data-sb-upmode]').forEach(btn => {
      btn.onclick = () => {
        if (bulkState && bulkState.busy) return;
        uploadMode = btn.dataset.sbUpmode;
        renderUploadModal();
      };
    });
    body.querySelector('#sbUpSem')?.addEventListener('change', e => {
      uploadSem = e.target.value;
      renderUploadModal();
    });
    body.querySelector('#sbUpSubj')?.addEventListener('change', e => {
      uploadSubj = e.target.value;
      renderUploadModal();
    });
    body.querySelector('#sbUpSection')?.addEventListener('change', e => { uploadSection = e.target.value; });
    body.querySelector('#sbBulkZipInput')?.addEventListener('change', e => { const f = e.target.files[0]; if (f) inspectBulkZip(f); });
    body.querySelector('#sbBulkStartBtn')?.addEventListener('click', runBulkUpload);
    body.querySelector('#sbUpFile')?.addEventListener('change', e => {
      const f = e.target.files[0];
      const titleInput = body.querySelector('#sbUpTitle');
      if (f && titleInput && !titleInput.value.trim()) {
        titleInput.value = cleanTitle(f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim());
      }
    });
    body.querySelector('#sbUploadForm')?.addEventListener('submit', async e => {
      e.preventDefault();
      if (!sb) return showToast('Supabase unavailable.', 'err');
      const semSel = body.querySelector('#sbUpSem');
      const subjSel = body.querySelector('#sbUpSubj');
      const secSel = body.querySelector('#sbUpSection');
      const titleInput = body.querySelector('#sbUpTitle');
      const msg = body.querySelector('#sbUpMsg');
      const submitBtn = body.querySelector('#sbUpSubmit');

      const semSlug = getCycleSlug(semSel.value);
      const subject_code = subjSel.value;
      const subject_name = subjSel.options[subjSel.selectedIndex]?.dataset?.name || displayNameFor(subject_code);
      const secVal = secSel.value;
      const isMod = /^[1-5]$/.test(secVal);
      const module_no = isMod ? Number(secVal) : 6;
      const sectionSlug = isMod ? `module-${secVal}` : (UPLOAD_OTHER_SECTIONS.find(s => s.key === secVal)?.slug || 'others');
      const ts = Date.now();

      submitBtn.disabled = true;
      try {
        let file_path = '', file_url = '', file_size_bytes = 0, title = titleInput.value.trim();
        if (uploadMode === 'file') {
          const file = body.querySelector('#sbUpFile').files[0];
          if (!file) throw new Error('Please choose a file.');
          if (file.size > MAX_FILE_BYTES) throw new Error('File exceeds 50 MB limit.');
          if (!title) title = cleanTitle(file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim());
          const cleanFile = safeFilename(file.name);
          file_path = `${semSlug}/${safeSlug(subject_code)}/${sectionSlug}/${ts}_${cleanFile}`;
          file_size_bytes = file.size;
          const contentType = file.type || MIME_BY_EXT[extOf(file.name)] || 'application/octet-stream';
          msg.textContent = `Uploading ${cleanFile} (${fmtBytes(file.size)})...`;
          const { error: upErr } = await sb.storage.from('study-pdfs').upload(file_path, file, { upsert: false, contentType });
          if (upErr) throw upErr;
          const { data: urlData } = sb.storage.from('study-pdfs').getPublicUrl(file_path);
          file_url = urlData.publicUrl;
        } else {
          const rawUrl = body.querySelector('#sbUpUrl').value.trim();
          if (!/^https?:\/\//i.test(rawUrl)) throw new Error('Please enter a valid http(s) URL.');
          if (!title) throw new Error('Please enter a title for the link.');
          file_path = `ext/${semSlug}/${safeSlug(subject_code)}/${sectionSlug}/${ts}_${safeSlug(title)}`;
          file_url = rawUrl;
          msg.textContent = 'Saving link...';
        }
        const { error: dbErr } = await sb.from('study_notes').insert({
          subject_code, subject_name, module_no, title, description: '',
          file_path, file_url, file_size_bytes, uploaded_by: null,
        });
        if (dbErr) throw dbErr;
        showToast(`Published "${title}" to ${subject_name}.`);
        activeCycle = semSel.value;
        activeSubj = subject_code;
        activeModFilter = 'ALL';
        closeUploadModal();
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
    if (!window.confirm(`Delete "${stripCodesFromTitle(row.title)}" from the Library?`)) return;
    try {
      const { error: dbErr } = await sb.from('study_notes').delete().eq('id', row.id);
      if (dbErr) throw dbErr;
      if (!isExternalRow(row) && row.file_path) {
        const { error: stErr } = await sb.storage.from('study-pdfs').remove([row.file_path]);
        if (stErr) console.warn('Storage remove warning:', stErr.message);
      }
      showToast(`Deleted "${stripCodesFromTitle(row.title)}".`);
      await loadNotes();
    } catch (err) {
      showToast('Delete failed: ' + (err.message || err), 'err');
    }
  }

  // ---------- Full-Screen Library Dashboard Shell ----------
  function ensureDashboard() {
    let root = document.getElementById('sbLibDash');
    if (root) return root;
    root = document.createElement('div');
    root.id = 'sbLibDash';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Library Dashboard');
    root.innerHTML = `
      <header class="sb-cmdbar">
        <div class="sb-cmd-left">
          <button type="button" class="sb-back-btn" id="sbBackHome" aria-label="Back to Question Bank">
            ${ICONS.back}<span class="sb-back-txt">Back to Question Bank</span>
          </button>
          <h2 class="sb-brand">Library</h2>
          <div class="sb-seg" id="sbSemSeg" role="group" aria-label="Choose semester"></div>
        </div>
        <label class="sb-cmd-search" aria-label="Search all resources">
          ${ICONS.search}
          <input id="sbLibSearch" type="search" placeholder="Search all resources..." autocomplete="off" spellcheck="false">
          <button type="button" class="sb-sclr" id="sbLibSearchClr" aria-label="Clear search" hidden>&times;</button>
        </label>
        <div class="sb-cmd-right">
          <button type="button" class="sb-hdr-btn" id="sbStatusBtn" title="Module Coverage Status Table" aria-pressed="false">
            ${ICONS.grid}<span class="sb-status-txt">Status Table</span><span class="sb-hdr-pill" id="sbStatusPill">0/0</span>
          </button>
          <button type="button" class="sb-hdr-btn primary" id="sbOpenUpload">
            ${ICONS.plus}<span>Upload</span>
          </button>
          <button type="button" class="sb-admin-toggle" id="sbAdminToggle" aria-pressed="false" title="Toggle Admin Mode to show Delete buttons">
            <span class="sb-sw" aria-hidden="true"></span><span class="sb-admin-txt">Admin Mode</span>
          </button>
        </div>
      </header>
      <div class="sb-workspace">
        <nav class="sb-rail" aria-label="Subjects">
          <div class="sb-rail-label">Subjects</div>
          <div class="sb-rail-list" id="sbRailList"></div>
        </nav>
        <section class="sb-main" id="sbMain">
          <div class="sb-main-inner" id="sbMainInner"></div>
        </section>
      </div>
    `;
    document.body.appendChild(root);

    root.querySelector('#sbBackHome').onclick = closeLibrary;
    root.querySelector('#sbStatusBtn').onclick = () => {
      libView = libView === 'status' ? 'files' : 'status';
      renderDashboard();
    };
    root.querySelector('#sbOpenUpload').onclick = () => openUploadModal();
    root.querySelector('#sbAdminToggle').onclick = () => {
      adminMode = !adminMode;
      renderDashboard();
    };

    const si = root.querySelector('#sbLibSearch');
    const clr = root.querySelector('#sbLibSearchClr');
    si.addEventListener('input', e => {
      libQuery = e.target.value;
      clr.hidden = !libQuery;
      if (libView === 'status' && libQuery.trim()) libView = 'files';
      renderDashboard();
    });
    clr.onclick = clearSearch;

    return root;
  }

  function clearSearch() {
    libQuery = '';
    const si = document.getElementById('sbLibSearch');
    const clr = document.getElementById('sbLibSearchClr');
    if (si) si.value = '';
    if (clr) clr.hidden = true;
    renderDashboard();
    si?.focus();
  }

  function openLibrary(subjectCode, cycleKey) {
    const root = ensureDashboard();
    activeCycle = cycleKey || ((typeof st !== 'undefined' && st.cy) ? st.cy : 'sem1_c_cycle');
    activeSubj = subjectCode || 'ALL';
    activeModFilter = 'ALL';
    activeType = 'all';
    libView = 'files';
    libQuery = '';
    const si = root.querySelector('#sbLibSearch');
    const clr = root.querySelector('#sbLibSearchClr');
    if (si) si.value = '';
    if (clr) clr.hidden = true;
    libOpen = true;
    root.classList.add('open');
    document.body.style.overflow = 'hidden';
    renderDashboard();
    setTimeout(() => root.querySelector('#sbBackHome')?.focus({ preventScroll: true }), 40);
  }

  function closeLibrary() {
    if (readerOpen) closeReader();
    if (uploadModalOpen) closeUploadModal();
    const root = document.getElementById('sbLibDash');
    if (!root) return;
    libOpen = false;
    root.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (readerOpen) { closeReader(); return; }
      if (uploadModalOpen) { if (!(bulkState && bulkState.busy)) closeUploadModal(); return; }
      if (libOpen) closeLibrary();
    }
  });

  // ---------- Row Renderer ----------
  function resourceRowHtml(item, showSubjPill, allowDelete) {
    const k = item._kind;
    const sizeTxt = item.isVideo ? 'Video' : (k.isLink ? 'Link' : fmtBytes(item.file_size_bytes));
    const fname = item.isVideo ? '' : (item.file_path || 'resource').split('/').pop().replace(/^\d{10,}_/, '');
    const dlUrl = (k.isLink || item.isVideo)
      ? item.file_url
      : (item.file_url + (item.file_url.includes('?') ? '&' : '?') + 'download=' + encodeURIComponent(fname));
    const modPill = groupShortLabel(item._group);

    let acts = '';
    if (k.isZip) {
      acts = `<a class="sb-act-btn dl" href="${h(dlUrl)}" download>${ICONS.dl}<span>Download</span></a>`;
    } else if (item.isVideo) {
      acts = `<button type="button" class="sb-act-btn" data-sb-view="${h(item._uid)}">${ICONS.eye}<span>View</span></button>`
        + `<a class="sb-act-btn dl" href="${h(item.file_url)}" target="_blank" rel="noopener">${ICONS.ext}<span>Watch</span></a>`;
    } else if (k.isLink) {
      acts = `<a class="sb-act-btn" href="${h(item.file_url)}" target="_blank" rel="noopener">${ICONS.ext}<span>Open</span></a>`;
    } else {
      acts = `<button type="button" class="sb-act-btn" data-sb-view="${h(item._uid)}">${ICONS.eye}<span>View</span></button>`
        + `<a class="sb-act-btn dl" href="${h(dlUrl)}" download>${ICONS.dl}<span>Download</span></a>`;
    }

    if (allowDelete && !item.isVideo && item.id) {
      acts += `<button type="button" class="sb-act-btn del" data-sb-del="${h(item.id)}" title="Delete" aria-label="Delete ${h(item._cleanTitle)}">${ICONS.trash}</button>`;
    }

    return `<article class="sb-row">
      <span class="sb-ext-badge sb-ico-${k.key}" aria-hidden="true">${h(k.label)}</span>
      <div class="sb-row-main">
        <h4 class="sb-row-title" title="${h(item._cleanTitle)}">${h(item._cleanTitle)}</h4>
        <div class="sb-row-pills">
          ${showSubjPill ? `<span class="sb-pill">${h(item._subjName)}</span>` : ''}
          <span class="sb-pill">${h(modPill)}</span>
          <span class="sb-size">${h(sizeTxt)}</span>
        </div>
      </div>
      <div class="sb-row-acts">${acts}</div>
    </article>`;
  }

  // ---------- Render Dashboard ----------
  function renderTopBarControls() {
    const semSeg = document.getElementById('sbSemSeg');
    if (semSeg) {
      semSeg.innerHTML = getCycleKeys().map(ck => `
        <button type="button" class="sb-seg-btn${ck === activeCycle ? ' on' : ''}" data-sb-sem="${h(ck)}" aria-pressed="${ck === activeCycle}">${h(getCycleShort(ck))}</button>
      `).join('');
      semSeg.querySelectorAll('[data-sb-sem]').forEach(btn => {
        btn.onclick = () => {
          activeCycle = btn.dataset.sbSem;
          activeSubj = 'ALL';
          activeModFilter = 'ALL';
          renderDashboard();
        };
      });
    }

    const cov = coreCoverageStats(activeCycle);
    const statusBtn = document.getElementById('sbStatusBtn');
    const statusPill = document.getElementById('sbStatusPill');
    if (statusPill) statusPill.textContent = `${cov.covered}/${cov.total}`;
    if (statusBtn) {
      statusBtn.classList.toggle('active', libView === 'status');
      statusBtn.setAttribute('aria-pressed', String(libView === 'status'));
    }

    const adm = document.getElementById('sbAdminToggle');
    if (adm) {
      adm.classList.toggle('on', adminMode);
      adm.setAttribute('aria-pressed', String(adminMode));
    }
  }

  function renderRail() {
    const listEl = document.getElementById('sbRailList');
    if (!listEl) return;
    const subs = getSubjectsForCycle(activeCycle);
    const cyItems = cycleItems(activeCycle);

    const rows = [{ code: 'ALL', name: 'All Resources', count: cyItems.length }].concat(
      subs.map(s => ({
        code: s.code,
        name: s.name,
        count: cyItems.filter(i => i.subject_code === s.code).length,
      }))
    );

    listEl.innerHTML = rows.map(r => {
      const on = libView === 'files' && activeSubj === r.code;
      return `<button type="button" class="sb-rail-btn${on ? ' on' : ''}" data-sb-subj="${h(r.code)}" aria-pressed="${on}">
        <span class="sb-rail-name">${h(r.name)}</span>
        <span class="sb-rail-cnt">${r.count}</span>
      </button>`;
    }).join('');

    listEl.querySelectorAll('[data-sb-subj]').forEach(btn => {
      btn.onclick = () => {
        activeSubj = btn.dataset.sbSubj;
        activeModFilter = 'ALL';
        libView = 'files';
        renderDashboard();
      };
    });
  }

  function renderStatusView(inner) {
    const cov = coreCoverageStats(activeCycle);
    const subs = getSubjectsForCycle(activeCycle);
    const missingStrip = cov.missingCount > 0
      ? `<div class="sb-missing-strip" role="status" aria-live="polite"><strong>Missing Modules (${cov.missingCount}):</strong> ${h(cov.missingBySubj.join(' · '))}</div>`
      : `<div class="sb-missing-strip all-ok" role="status" aria-live="polite"><strong>Missing Modules (0):</strong> All modules uploaded.</div>`;

    const rowsHtml = subs.map(s => {
      const sItems = allResources.filter(i => i.subject_code === s.code);
      const isSupporting = SUPPORTING_ONLY_CODES.has(s.code);
      const otherCnt = sItems.filter(i => ['lab', 'qb', 'exam', 'syllabus'].includes(i._group)).length;

      if (isSupporting) {
        return `<tr>
          <td>
            <span class="sb-mx-subj">${h(s.name)}</span>
            <span class="sb-mx-sub">Supporting resources (${sItems.length})</span>
          </td>
          <td colspan="5"><span class="sb-mx-na">No module split — ${sItems.length} supporting file${sItems.length === 1 ? '' : 's'}</span></td>
          <td class="sb-mx-cell">
            <button type="button" class="sb-mx-btn" data-sb-jump-subj="${h(s.code)}" data-sb-jump-mod="ALL" title="${h(s.name + ' — ' + sItems.length + ' files')}">
              <span class="sb-mx-dot ok" aria-hidden="true"></span><span>${sItems.length}</span>
            </button>
          </td>
        </tr>`;
      }

      const modCells = [1, 2, 3, 4, 5].map(m => {
        const key = String(m);
        const cnt = sItems.filter(i => i._group === key).length;
        const ok = cnt > 0;
        const lbl = groupLabelFor(key, s.code);
        const tip = ok ? `${lbl} — ${cnt} file${cnt === 1 ? '' : 's'} (click to view)` : `${lbl} — Missing (click to upload)`;
        return `<td class="sb-mx-cell">
          <button type="button" class="sb-mx-btn" data-sb-mx="${ok ? 'open' : 'upload'}" data-sb-mx-subj="${h(s.code)}" data-sb-mx-mod="${key}" title="${h(tip)}" aria-label="${h(s.name + ' ' + tip)}">
            <span class="sb-mx-dot ${ok ? 'ok' : 'miss'}" aria-hidden="true"></span>${ok ? `<span>${cnt}</span>` : ''}
          </button>
        </td>`;
      }).join('');

      const otherCell = `<td class="sb-mx-cell">
        <button type="button" class="sb-mx-btn" data-sb-jump-subj="${h(s.code)}" data-sb-jump-mod="others" title="${h(s.name + ' Labs, Question Banks & Others')}">
          ${otherCnt > 0 ? `<span class="sb-mx-dot ok" aria-hidden="true"></span><span>${otherCnt}</span>` : `<span>—</span>`}
        </button>
      </td>`;

      return `<tr>
        <td>
          <span class="sb-mx-subj">${h(s.name)}</span>
          <span class="sb-mx-sub">${sItems.length} resource${sItems.length === 1 ? '' : 's'}</span>
        </td>
        ${modCells}
        ${otherCell}
      </tr>`;
    }).join('');

    inner.innerHTML = `
      <div class="sb-view-head">
        <div>
          <h3 class="sb-view-title">Module Coverage Status</h3>
          <p class="sb-view-sub">Click a green cell to open its files, or a red cell to upload into that module.</p>
        </div>
        <button type="button" class="sb-hdr-btn" id="sbBackToFiles">${ICONS.back}<span>Back to Files</span></button>
      </div>
      ${missingStrip}
      <div class="sb-matrix-card">
        <table class="sb-matrix" aria-label="Module coverage status table">
          <thead>
            <tr>
              <th>Subject</th>
              <th>M1</th>
              <th>M2</th>
              <th>M3</th>
              <th>M4</th>
              <th>M5</th>
              <th>Others</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
      <div class="sb-mx-legend">
        <span class="sb-mx-leg-items">
          <span class="sb-mx-leg-item"><span class="sb-mx-dot ok" aria-hidden="true"></span>Uploaded (click to view)</span>
          <span class="sb-mx-leg-item"><span class="sb-mx-dot miss" aria-hidden="true"></span>Missing (click to upload)</span>
        </span>
        <span class="sb-mx-total">${cov.covered} / ${cov.total} core modules covered</span>
      </div>
    `;

    inner.querySelector('#sbBackToFiles')?.addEventListener('click', () => { libView = 'files'; renderDashboard(); });
    inner.querySelectorAll('[data-sb-mx]').forEach(btn => {
      btn.onclick = () => {
        const sCode = btn.dataset.sbMxSubj;
        const mKey = btn.dataset.sbMxMod;
        if (btn.dataset.sbMx === 'open') {
          activeSubj = sCode;
          activeModFilter = mKey;
          activeType = 'all';
          libView = 'files';
          renderDashboard();
        } else {
          openUploadModal(sCode, mKey);
        }
      };
    });
    inner.querySelectorAll('[data-sb-jump-subj]').forEach(btn => {
      btn.onclick = () => {
        activeSubj = btn.dataset.sbJumpSubj;
        activeModFilter = btn.dataset.sbJumpMod;
        activeType = 'all';
        libView = 'files';
        renderDashboard();
      };
    });
  }

  function renderFilesView(inner) {
    if (!notesLoaded) {
      inner.innerHTML = `<div class="sb-empty-state"><p>Loading library...</p></div>`;
      return;
    }
    if (notesError) {
      inner.innerHTML = `<p class="sb-err">${h(notesError)}</p>`;
      return;
    }

    const q = libQuery.trim();
    const baseItems = getFilteredItems(true);
    const filtered = getFilteredItems(false);

    const typeCounts = {
      all: baseItems.length,
      notes: baseItems.filter(i => i._type === 'notes').length,
      ppts: baseItems.filter(i => i._type === 'ppts').length,
      exams: baseItems.filter(i => i._type === 'exams').length,
      labs: baseItems.filter(i => i._type === 'labs').length,
    };

    const headingTitle = q
      ? 'Search Results'
      : (activeSubj === 'ALL' ? 'All Resources' : displayNameFor(activeSubj));
    const headingSub = q
      ? `${filtered.length} match${filtered.length === 1 ? '' : 'es'} across all subjects`
      : `${filtered.length} resource${filtered.length === 1 ? '' : 's'}${activeModFilter !== 'ALL' ? ' · ' + (activeModFilter === 'others' ? 'Labs, Question Banks & Others' : groupLabelFor(activeModFilter, activeSubj === 'ALL' ? '' : activeSubj)) : ''}`;

    const chipsHtml = `<div class="sb-chip-row" role="group" aria-label="Filter by resource type">${TYPE_CHIPS.map(c => `
      <button type="button" class="sb-chip${activeType === c.key ? ' on' : ''}" data-sb-type="${c.key}" aria-pressed="${activeType === c.key}">
        <span>${c.label}</span><span class="sb-chip-cnt">${typeCounts[c.key] ?? 0}</span>
      </button>
    `).join('')}</div>`;

    const activeFilterBar = (q || activeModFilter !== 'ALL')
      ? `<div class="sb-search-bar">
          <span>${q ? `Showing ${filtered.length} match${filtered.length === 1 ? '' : 'es'} for "${h(q)}"` : `Filtered to ${h(activeModFilter === 'others' ? 'Labs, Question Banks & Others' : groupLabelFor(activeModFilter, activeSubj))}`}</span>
          <button type="button" class="sb-clear-link" id="sbClearFilter">${q ? 'Clear search' : 'Show all modules'}</button>
        </div>`
      : '';

    let contentHtml = '';
    if (!filtered.length) {
      contentHtml = `<div class="sb-empty-state"><p>${q ? `No resources match "${h(q)}".` : 'No resources uploaded for this view yet.'}</p></div>`;
    } else if (activeSubj !== 'ALL' && !q) {
      // Deterministic grouped view inside a single subject
      const groups = new Map();
      for (const item of filtered) {
        if (!groups.has(item._group)) groups.set(item._group, []);
        groups.get(item._group).push(item);
      }
      const orderedKeys = [...groups.keys()].sort((a, b) => groupOrderIndex(a) - groupOrderIndex(b));
      contentHtml = orderedKeys.map(gk => {
        const list = groups.get(gk);
        const hasChemVids = list.some(i => i.isVideo);
        const rightHtml = hasChemVids
          ? `<a class="sb-act-btn" href="${h(CHEM_LAB_FOLDER)}" target="_blank" rel="noopener">${ICONS.ext}<span>Drive Folder</span></a>`
          : `<span class="sb-grp-cnt">${list.length} item${list.length === 1 ? '' : 's'}</span>`;
        return `<div class="sb-grp-block">
          <div class="sb-grp-head">
            <h4 class="sb-grp-title">${h(groupLabelFor(gk, activeSubj))}</h4>
            <div class="sb-grp-r">${rightHtml}</div>
          </div>
          <div class="sb-grp-list">${list.map(it => resourceRowHtml(it, false, adminMode)).join('')}</div>
        </div>`;
      }).join('');
    } else {
      // Flat sorted list across all subjects (or search results)
      contentHtml = `<div class="sb-grp-block"><div class="sb-grp-list">${filtered.map(it => resourceRowHtml(it, true, adminMode)).join('')}</div></div>`;
    }

    inner.innerHTML = `
      <div class="sb-view-head">
        <div>
          <h3 class="sb-view-title">${h(headingTitle)}</h3>
          <p class="sb-view-sub">${h(headingSub)}</p>
        </div>
      </div>
      ${chipsHtml}
      ${activeFilterBar}
      ${contentHtml}
    `;

    inner.querySelectorAll('[data-sb-type]').forEach(btn => {
      btn.onclick = () => { activeType = btn.dataset.sbType; renderDashboard(); };
    });
    inner.querySelector('#sbClearFilter')?.addEventListener('click', () => {
      if (q) clearSearch();
      else { activeModFilter = 'ALL'; renderDashboard(); }
    });
    inner.querySelectorAll('[data-sb-view]').forEach(btn => {
      btn.onclick = () => openReader(btn.dataset.sbView, filtered);
    });
    inner.querySelectorAll('[data-sb-del]').forEach(btn => {
      btn.onclick = () => handleDeleteNote(btn.dataset.sbDel);
    });
  }

  function renderDashboard() {
    renderTopBarControls();
    renderRail();
    const inner = document.getElementById('sbMainInner');
    if (!inner) return;
    if (libView === 'status') renderStatusView(inner);
    else renderFilesView(inner);
  }

  // ---------- Preserved Subject-Dashboard Strips (on untouched homepage subject view) ----------
  function renderSubjectDashboardStrips() {
    const app = document.getElementById('app');
    if (!app) return;
    app.querySelectorAll('#sbSubjStrips, .sb-mod-ind').forEach(el => el.remove());

    const curSubj = (typeof st !== 'undefined' && st.subj) ? st.subj : null;
    if (!curSubj) return;
    if (typeof st !== 'undefined' && st.cie2) return;
    const code = subjCodeForId(curSubj);
    if (!code) return;

    const sItems = allResources.filter(i => i.subject_code === code);
    const activeModKey = (typeof st !== 'undefined' && st.mod && Number(st.mod) >= 1 && Number(st.mod) <= 5) ? String(st.mod) : '1';
    const modItems = sItems.filter(i => i._group === activeModKey);
    const otherItems = sItems.filter(i => !['1', '2', '3', '4', '5'].includes(i._group));

    const modSel = app.querySelector('.sctl select[data-f="mod"]');
    if (modSel && !(code === 'BCSMAT111' && activeModKey === '5' && modItems.length === 0)) {
      const ok = modItems.length > 0;
      const badge = document.createElement('span');
      badge.className = `sb-mod-ind${ok ? '' : ' miss'}`;
      badge.innerHTML = `<span class="sb-sdot ${ok ? 'ok' : 'miss'}" aria-hidden="true"></span><span>${ok ? `${modItems.length} note${modItems.length === 1 ? '' : 's'}` : '0 notes'}</span>`;
      modSel.insertAdjacentElement('afterend', badge);
    }

    const anchor = app.querySelector('.sbar') || app.querySelector('.bar') || app.firstElementChild;
    if (!anchor) return;

    const wrap = document.createElement('div');
    wrap.id = 'sbSubjStrips';
    wrap.className = 'sb-subj-strips noprint';

    if (!notesLoaded) {
      wrap.innerHTML += `<div class="sb-inline-muted"><span>Loading module notes...</span></div>`;
    } else if (modItems.length > 0) {
      wrap.innerHTML += `<section class="sb-inline-strip">
        <div class="sb-inline-head"><span class="sb-inline-title"><span class="sb-sdot ok"></span>Module ${h(activeModKey)} Notes &amp; Files (${modItems.length})</span></div>
        <div class="sb-inline-grid">${modItems.map(i => resourceRowHtml(i, false, false)).join('')}</div>
      </section>`;
    } else if (!(code === 'BCSMAT111' && activeModKey === '5')) {
      wrap.innerHTML += `<div class="sb-inline-muted"><span class="sb-sdot miss" aria-hidden="true"></span><span>No notes uploaded for Module ${h(activeModKey)} yet</span></div>`;
    }

    if (notesLoaded && otherItems.length > 0) {
      const hasVids = otherItems.some(i => i.isVideo);
      wrap.innerHTML += `<details class="sb-lab-acc">
        <summary>
          <span class="sb-lab-acc-l"><span class="sb-chev">${ICONS.chev}</span><span class="sb-sdot ok" aria-hidden="true"></span><span>Lab &amp; General Resources (${otherItems.length})</span></span>
          ${hasVids ? `<a class="sb-act-btn" href="${h(CHEM_LAB_FOLDER)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${ICONS.ext}<span>Drive Folder</span></a>` : ''}
        </summary>
        <div class="sb-lab-acc-body">${otherItems.map(i => resourceRowHtml(i, false, false)).join('')}</div>
      </details>`;
    }

    anchor.insertAdjacentElement('afterend', wrap);
    wrap.querySelectorAll('[data-sb-view]').forEach(btn => {
      btn.onclick = () => openReader(btn.dataset.sbView, sItems);
    });
  }

  // ---------- Expose API, Hook Homepage render(), & Boot ----------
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
    rebuildNormalizedStore();
    renderHeaderControls();
    hookRender();
    renderSubjectDashboardStrips();
    await loadNotes();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
