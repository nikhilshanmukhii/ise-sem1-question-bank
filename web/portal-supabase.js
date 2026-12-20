/* ISE 1st-Year Question Bank & Notes Portal — Supabase Library & Subject Strips (Production v4)
 * Project: ise-question-bank (ap-south-1 Mumbai)
 * Access: 100% open read for questions, notes, PDFs, and lab videos.
 * Part 2: Clean 2-Row Library Drawer (min 560px desktop, ZERO dropdowns):
 *   - Compact 1st Sem / 2nd Sem toggle in header (defaults to active semester)
 *   - Row 1: Subject pills (green dot + count / red dot if 0)
 *   - Row 2: Module pills 34px min-height (All, M1..M5, Lab & Bank)
 *   - Search hides Rows 1 & 2 and shows "Showing X matches across all subjects · Clear"
 *   - Compact single-row cards matching Chemistry lab video density
 * Part 3: Auto-arranged live notes inside every Subject Dashboard:
 *   - Per-module Notes Strip right below the Module selector
 *   - Collapsible Lab & General Resources (N) bar
 *   - Active module green/red dot + file count badge next to module selector
 */
(function () {
  'use strict';

  const SUPABASE_URL = "https://wvcbtaeeplsddnuhtbyb.supabase.co";
  const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2Y2J0YWVlcGxzZGRudWh0YnliIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3MDQ3NDMsImV4cCI6MjExMzI4MDc0M30.XGgey_GhRSTJZ9T-5jdoD5psq-gpm4VgRYLhWB2vm0w";
  const ADMIN_EMAIL = 'nikhil.shanmukhii@gmail.com';
  const SHOW_AUTH_UI = false;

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

  const SHORT_LABELS = {
    BCSMAT111: 'Maths – I',
    BCSCHE112: 'Chemistry',
    BCSPSC115: 'C Prog',
    BFYETC113: 'AI',
    BECESC114: 'ECE',
    BCSMAT211: 'Maths – II',
    BCSPHY212: 'Physics',
    BEEESC214: 'EEE',
    BCSCAD213: 'CAED',
    BCSPLC215P: 'Python',
  };

  const ICONS = {
    library: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h5"/></svg>`,
    pdf: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h2.1a1.2 1.2 0 0 1 0 2.4H8V13zm0 2.4V18"/></svg>`,
    pptx: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4m-4 0h8"/><path d="M8 12v-2m4 2V8m4 4v-3"/></svg>`,
    docx: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/></svg>`,
    img: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 16-5-5-5 5-3-3-5 5"/></svg>`,
    video: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="14" height="14" rx="2"/><path d="m16.5 10 5-3v10l-5-3z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    dl: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16"/></svg>`,
    ext: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
    chev: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,
    upload: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m0 0-4 4m4-4 4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>`,
    close: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  };

  const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtBytes = b => {
    const n = Number(b) || 0;
    if (n >= 1048576) return (n / 1048576).toFixed(1) + ' MB';
    if (n >= 1024) return Math.round(n / 1024) + ' KB';
    return n + ' B';
  };
  const cleanTitle = t => String(t || '')
    .replace(/\s*\((?:PDF|PPTX|PPT|DOCX|DOC|JPG|PNG|WEBP|IMAGE)\)\s*$/i, '')
    .trim();
  const extOf = p => (String(p || '').split('.').pop() || '').toLowerCase();
  const kindOf = p => {
    const e = extOf(p);
    if (e === 'pdf') return { key: 'pdf', label: 'PDF' };
    if (e === 'pptx' || e === 'ppt') return { key: 'pptx', label: 'PPTX' };
    if (e === 'docx' || e === 'doc') return { key: 'docx', label: 'DOCX' };
    if (['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(e)) return { key: 'img', label: 'IMG' };
    return { key: 'pdf', label: (e || 'FILE').toUpperCase() };
  };
  const safeName = name => String(name || 'file').replace(/[^a-zA-Z0-9._-]+/g, '_').replace(/^_+|_+$/g, '');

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
  let selectedSubj = 'BCSMAT111';
  let selectedMod = 'ALL'; // 'ALL' | '1' | '2' | '3' | '4' | '5' | 'lab'
  let drawerQuery = '';
  let currentUser = null;
  let toastTimer = null;

  const isAdmin = () => !!(currentUser && String(currentUser.email || '').toLowerCase() === ADMIN_EMAIL);
  const PROG_TO_DB = { g: 'completed', r: 'review', u: 'in_progress' };
  const DB_TO_PROG = { completed: 'g', review: 'r', in_progress: 'u' };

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
    toastTimer = setTimeout(() => el.classList.remove('on'), 3200);
  }

  function shortLabel(code, fallback) {
    return SHORT_LABELS[code] || fallback || code;
  }

  function getCycleKeys() {
    return (typeof DATA !== 'undefined') ? Object.keys(DATA) : ['sem1_c_cycle'];
  }

  function getCyclePillLabel(ck) {
    if (ck === 'sem1_c_cycle') return '1st Sem';
    if (ck === 'sem2_p_cycle') return '2nd Sem';
    return (typeof DATA !== 'undefined' && DATA[ck]) ? DATA[ck].title : ck;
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
          name: s.name,
          short: shortLabel(s.code, s.name),
          id: s.id,
          cycle: ck,
          modTitles,
        });
      });
    }
    if (ck === 'sem1_c_cycle') {
      notes.forEach(n => {
        if (!seen.has(n.subject_code)) {
          seen.add(n.subject_code);
          out.push({ code: n.subject_code, name: n.subject_name, short: shortLabel(n.subject_code, n.subject_name), id: '', cycle: ck, modTitles: {} });
        }
      });
      // Friendly order matching prompt: Maths – I, Chemistry, C Prog, AI, ECE
      const order = ['BCSMAT111', 'BCSCHE112', 'BCSPSC115', 'BFYETC113', 'BECESC114'];
      out.sort((a, b) => {
        const ia = order.indexOf(a.code);
        const ib = order.indexOf(b.code);
        if (ia !== -1 || ib !== -1) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
        return a.code.localeCompare(b.code);
      });
    }
    return out;
  }

  function getAllSubjectsFlat() {
    return getCycleKeys().flatMap(getSubjectsForCycle);
  }

  function getSubjectMeta(code) {
    return getAllSubjectsFlat().find(s => s.code === code) || { code, name: code, short: shortLabel(code, code), id: '', modTitles: {} };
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

  function subjCodeForQuestion(qid) {
    if (typeof DATA === 'undefined') return 'GENERAL';
    for (const cyc of Object.values(DATA)) {
      for (const s of (cyc.subjects || [])) {
        for (const m of (s.modules || [])) {
          if ((m.questions || []).some(q => q.id === qid)) return s.code;
        }
      }
    }
    return 'GENERAL';
  }

  // ---------- Auto-Bucket Rule (100% Data-Driven from public.study_notes) ----------
  function resolveBucket(n) {
    const title = String(n.title || '');
    const fname = String(n.file_path || n.file_name || '').split('/').pop() || '';
    const hay = (title + ' ' + fname).toLowerCase();

    if (/\b(lab[\s_-]*manual|lab[\s_-]*record|bcspsl|question[\s_-]*bank|questionbank|syllabus)\b/i.test(hay)) {
      return 'lab';
    }
    const dbMod = n.module_number != null ? n.module_number : n.module_no;
    if (dbMod != null && dbMod !== '') {
      const num = Number(dbMod);
      if (Number.isInteger(num) && num >= 1 && num <= 5) return String(num);
    }
    const m = (title + ' ' + fname).match(/(?:^|[^a-zA-Z0-9])(?:module|mod|m)[\s._-]*([1-5])(?:$|[^0-9])/i);
    if (m && m[1]) return m[1];
    return 'lab';
  }

  function itemsForSubject(code) {
    const sNotes = notes.filter(n => n.subject_code === code);
    const sVids = code === CHEM_LAB_CODE ? CHEM_LAB_VIDEOS : [];
    return { sNotes, sVids, total: sNotes.length + sVids.length };
  }

  function moduleSlotsFor(code) {
    const meta = getSubjectMeta(code);
    const { sNotes, sVids } = itemsForSubject(code);
    const slots = [1, 2, 3, 4, 5].map(num => {
      const key = String(num);
      const t = meta.modTitles && meta.modTitles[key];
      const heading = t ? `Module ${num}: ${t}` : `Module ${num}`;
      const list = sNotes.filter(n => resolveBucket(n) === key);
      return { key, short: `M${num}`, heading, notes: list, vids: [], count: list.length };
    });
    const labNotes = sNotes.filter(n => resolveBucket(n) === 'lab');
    slots.push({
      key: 'lab',
      short: 'Lab & Bank',
      heading: code === CHEM_LAB_CODE ? 'Chemistry Lab Videos (Expts 01–08)' : 'Lab & Question Bank',
      notes: labNotes,
      vids: sVids,
      count: labNotes.length + sVids.length,
    });
    return slots;
  }

  function totalItemCount() {
    return notes.length + CHEM_LAB_VIDEOS.length;
  }

  // ---------- 1. Fetch public.study_notes ----------
  async function loadNotes() {
    if (!sb) {
      notesError = 'Notes are temporarily unavailable. Please check your internet connection.';
      notesLoaded = true;
      updateCounts();
      renderSubjectDashboardStrips();
      if (drawerOpen) renderDrawerAll();
      return;
    }
    try {
      const { data, error } = await sb
        .from('study_notes')
        .select('id,subject_code,subject_name,module_no,title,description,file_path,file_url,file_size_bytes,created_at')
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
    updateCounts();
    renderSubjectDashboardStrips();
    if (drawerOpen) renderDrawerAll();
  }

  // ---------- 2. Header Library Icon Button ----------
  function syncLibraryButtonAria(btn, count) {
    if (!btn) return;
    const label = `Open Library (${count} item${count === 1 ? '' : 's'})`;
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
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
    const total = totalItemCount();
    ctrls.innerHTML = `
      <button type="button" class="sb-lib-trigger" id="sbOpenLibrary" aria-haspopup="dialog" aria-controls="sbDrawerRoot">
        ${ICONS.library}
        <span>Library</span>
        <span class="sb-lib-count" id="sbLibCount">${total}</span>
      </button>
    `;
    const btn = document.getElementById('sbOpenLibrary');
    syncLibraryButtonAria(btn, total);
    if (btn) btn.onclick = () => {
      const curCy = (typeof st !== 'undefined' && st.cy) ? st.cy : 'sem1_c_cycle';
      const curCode = (typeof st !== 'undefined' && st.subj) ? subjCodeForId(st.subj) : '';
      openLibrary(curCode || pickDefaultSubject(curCy), curCy);
    };
  }

  function pickDefaultSubject(ck) {
    const list = getSubjectsForCycle(ck);
    const firstOk = list.find(s => itemsForSubject(s.code).total > 0);
    return firstOk ? firstOk.code : (list[0]?.code || 'BCSMAT111');
  }

  function updateCounts() {
    const total = totalItemCount();
    const c = document.getElementById('sbLibCount');
    if (c) c.textContent = String(total);
    syncLibraryButtonAria(document.getElementById('sbOpenLibrary'), total);
  }

  // ---------- 3. Compact Single-Row Card & Video Renderers ----------
  function noteRowHtml(n, metaLabel) {
    const k = kindOf(n.file_path);
    const title = cleanTitle(n.title);
    const bk = resolveBucket(n);
    const autoMeta = bk === 'lab' ? 'Lab & Bank' : `Module ${bk}`;
    const metaText = `${metaLabel ? metaLabel + ' · ' : autoMeta + ' · '}${fmtBytes(n.file_size_bytes)}`;
    const fname = (n.file_path || 'note').split('/').pop();
    const dlUrl = n.file_url + (n.file_url.includes('?') ? '&' : '?') + 'download=' + encodeURIComponent(fname);

    return `<article class="sb-row">
      <div class="sb-ext-badge sb-ico-${k.key}" aria-hidden="true">${ICONS[k.key] || ICONS.pdf}<span class="sb-ext">${k.label}</span></div>
      <div class="sb-row-main">
        <h5 class="sb-row-title">${h(title)}</h5>
        <p class="sb-row-meta">${h(metaText)}</p>
      </div>
      <div class="sb-row-acts">
        <a class="b sb-btn-sm" href="${h(n.file_url)}" target="_blank" rel="noopener">${ICONS.ext}<span>View</span></a>
        <a class="b p sb-btn-sm" href="${h(dlUrl)}" download>${ICONS.dl}<span>Download</span></a>
      </div>
    </article>`;
  }

  function videoRowHtml(v, showSubjectPrefix) {
    return `<a class="sb-vid-row" href="${h(v.url)}" target="_blank" rel="noopener">
      <span class="sb-vid-no">${h(v.no)}</span>
      <span class="sb-vid-main">
        <span class="sb-vid-title">${h(v.title)}</span>
        <span class="sb-vid-meta">${showSubjectPrefix ? 'Chemistry · ' : ''}Lab Video · Expt ${h(v.no)}</span>
      </span>
      <span class="sb-vid-watch">${ICONS.video}<span>Watch</span></span>
    </a>`;
  }

  // ---------- 4. Part 2 — Clean 2-Row Library Drawer (Zero Dropdowns) ----------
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
              <div class="sb-sem-seg" id="sbSemSeg" role="group" aria-label="Choose semester"></div>
            </div>
            <div class="sb-dr-acts">
              ${(SHOW_AUTH_UI || isAdmin()) ? `<button type="button" class="b p sb-btn-sm" id="sbDrawerUpload" hidden>${ICONS.upload}<span>Upload</span></button>` : ''}
              <button type="button" class="b ic" id="sbDrawerClose" aria-label="Close Library">${ICONS.close}</button>
            </div>
          </div>

          <label class="sb-dr-search" aria-label="Search across all subjects">
            ${ICONS.search}
            <input id="sbDrawerSearch" type="search" placeholder="Search notes, slides, lab videos..." autocomplete="off" spellcheck="false">
            <button type="button" class="sb-sclr" id="sbDrawerSearchClr" aria-label="Clear search" hidden>&times;</button>
          </label>

          <div class="sb-pill-rows" id="sbPillRows">
            <div class="sb-pill-row" id="sbSubjRow" role="tablist" aria-label="Subjects"></div>
            <div class="sb-pill-row" id="sbModRow" role="tablist" aria-label="Modules"></div>
          </div>
        </div>
        <div class="sb-dr-body" id="sbDrawerBody"></div>
      </aside>
    `;
    document.body.appendChild(root);

    root.querySelector('#sbDrawerScrim').onclick = closeLibrary;
    root.querySelector('#sbDrawerClose').onclick = closeLibrary;

    const si = root.querySelector('#sbDrawerSearch');
    const clr = root.querySelector('#sbDrawerSearchClr');
    si.addEventListener('input', e => {
      drawerQuery = e.target.value;
      clr.hidden = !drawerQuery;
      syncSearchMode();
      renderDrawerBody();
    });
    clr.onclick = clearDrawerSearch;

    const upBtn = root.querySelector('#sbDrawerUpload');
    if (upBtn) upBtn.onclick = openAdminUpload;

    return root;
  }

  function clearDrawerSearch() {
    drawerQuery = '';
    const si = document.getElementById('sbDrawerSearch');
    const clr = document.getElementById('sbDrawerSearchClr');
    if (si) si.value = '';
    if (clr) clr.hidden = true;
    syncSearchMode();
    renderDrawerAll();
    si?.focus();
  }

  function syncSearchMode() {
    const rows = document.getElementById('sbPillRows');
    if (rows) rows.hidden = !!drawerQuery.trim();
  }

  function openLibrary(subjectCode, cycleKey) {
    const root = ensureDrawer();
    activeCycle = cycleKey || ((typeof st !== 'undefined' && st.cy) ? st.cy : 'sem1_c_cycle');
    selectedSubj = subjectCode || pickDefaultSubject(activeCycle);
    selectedMod = 'ALL';
    drawerQuery = '';

    const si = root.querySelector('#sbDrawerSearch');
    const clr = root.querySelector('#sbDrawerSearchClr');
    if (si) si.value = '';
    if (clr) clr.hidden = true;

    drawerOpen = true;
    root.classList.add('open');
    root.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const upBtn = root.querySelector('#sbDrawerUpload');
    if (upBtn) upBtn.hidden = !isAdmin();

    updateCounts();
    syncSearchMode();
    renderDrawerAll();

    setTimeout(() => {
      root.querySelector('#sbDrawerClose')?.focus({ preventScroll: true });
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
    if (e.key === 'Escape' && drawerOpen) {
      const upl = document.getElementById('sbUplModal');
      if (upl && !upl.hidden) return;
      closeLibrary();
    }
  });

  function renderSemToggle() {
    const seg = document.getElementById('sbSemSeg');
    if (!seg) return;
    const keys = getCycleKeys();
    seg.innerHTML = keys.map(ck => `
      <button type="button" class="sb-sem-btn${ck === activeCycle ? ' on' : ''}" data-sb-sem="${h(ck)}" aria-pressed="${ck === activeCycle}">${h(getCyclePillLabel(ck))}</button>
    `).join('');
    seg.querySelectorAll('[data-sb-sem]').forEach(btn => {
      btn.onclick = () => {
        activeCycle = btn.dataset.sbSem;
        const list = getSubjectsForCycle(activeCycle);
        if (!list.some(s => s.code === selectedSubj)) {
          selectedSubj = pickDefaultSubject(activeCycle);
          selectedMod = 'ALL';
        }
        renderDrawerAll();
      };
    });
  }

  function renderSubjectPills() {
    const row = document.getElementById('sbSubjRow');
    if (!row) return;
    const subs = getSubjectsForCycle(activeCycle);
    row.innerHTML = subs.map(s => {
      const cnt = itemsForSubject(s.code).total;
      const ok = cnt > 0;
      const isOn = s.code === selectedSubj;
      return `<button type="button" role="tab" aria-selected="${isOn}" class="sb-subj-pill${isOn ? ' on' : ''}${ok ? '' : ' miss'}" data-sb-subj="${h(s.code)}" title="${h(s.name + ' (' + s.code + ')')}">
        <span class="sb-sdot ${ok ? 'ok' : 'miss'}" aria-hidden="true"></span>
        <span>${h(s.short)}</span>
        ${ok ? `<span class="sb-pill-n">${cnt}</span>` : ''}
      </button>`;
    }).join('');
    row.querySelectorAll('[data-sb-subj]').forEach(btn => {
      btn.onclick = () => {
        selectedSubj = btn.dataset.sbSubj;
        selectedMod = 'ALL';
        renderDrawerAll();
      };
    });
  }

  function renderModulePills() {
    const row = document.getElementById('sbModRow');
    if (!row) return;
    const slots = moduleSlotsFor(selectedSubj);
    const total = itemsForSubject(selectedSubj).total;

    const allPill = `<button type="button" role="tab" aria-selected="${selectedMod === 'ALL'}" class="sb-mod-pill${selectedMod === 'ALL' ? ' on' : ''}${total > 0 ? '' : ' miss'}" data-sb-mod="ALL">
      <span class="sb-sdot ${total > 0 ? 'ok' : 'miss'}" aria-hidden="true"></span>
      <span>All</span>
    </button>`;

    const modPills = slots.map(sl => {
      const ok = sl.count > 0;
      const isOn = selectedMod === sl.key;
      return `<button type="button" role="tab" aria-selected="${isOn}" class="sb-mod-pill${isOn ? ' on' : ''}${ok ? '' : ' miss'}" data-sb-mod="${h(sl.key)}" title="${h(sl.heading)}">
        <span class="sb-sdot ${ok ? 'ok' : 'miss'}" aria-hidden="true"></span>
        <span>${h(sl.short)}</span>
        ${ok ? `<span class="sb-pill-n">${sl.count}</span>` : ''}
      </button>`;
    }).join('');

    row.innerHTML = allPill + modPills;
    row.querySelectorAll('[data-sb-mod]').forEach(btn => {
      btn.onclick = () => {
        selectedMod = btn.dataset.sbMod;
        renderModulePills();
        renderDrawerBody();
      };
    });
  }

  function renderDrawerBody() {
    const body = document.getElementById('sbDrawerBody');
    if (!body) return;

    if (!notesLoaded) {
      body.innerHTML = `<div class="sb-empty-state"><p>Loading library...</p></div>`;
      return;
    }
    if (notesError) {
      body.innerHTML = `<p class="sb-err">${h(notesError)}</p>`;
      return;
    }

    const q = drawerQuery.trim().toLowerCase();

    // Search mode: hides Rows 1 & 2, searches across ALL subjects
    if (q) {
      const mNotes = notes.filter(n =>
        (n.title + ' ' + (n.description || '') + ' ' + n.file_path + ' ' + n.subject_code + ' ' + n.subject_name + ' module ' + (n.module_no || '')).toLowerCase().includes(q)
      );
      const mVids = CHEM_LAB_VIDEOS.filter(v =>
        ('bcsche112 chemistry lab video expt ' + v.no + ' ' + v.title).toLowerCase().includes(q)
      );
      const tot = mNotes.length + mVids.length;
      const bar = `<div class="sb-search-bar">
        <span>Showing ${tot} match${tot === 1 ? '' : 'es'} across all subjects</span>
        <button type="button" class="sb-clear-link" id="sbSearchBarClear">Clear</button>
      </div>`;

      if (!tot) {
        body.innerHTML = bar + `<div class="sb-empty-state"><span class="sb-sdot miss"></span><p>No files or lab videos match &ldquo;${h(drawerQuery.trim())}&rdquo;.</p></div>`;
        body.querySelector('#sbSearchBarClear')?.addEventListener('click', clearDrawerSearch);
        return;
      }

      const listHtml = [
        ...mNotes.map(n => {
          const sShort = shortLabel(n.subject_code, n.subject_name);
          const bk = resolveBucket(n);
          const modLbl = bk === 'lab' ? 'Lab & Bank' : `Module ${bk}`;
          return noteRowHtml(n, `${sShort} · ${modLbl}`);
        }),
        ...mVids.map(v => videoRowHtml(v, true)),
      ].join('');

      body.innerHTML = bar + `<div class="sb-grp-list">${listHtml}</div>`;
      body.querySelector('#sbSearchBarClear')?.addEventListener('click', clearDrawerSearch);
      return;
    }

    // Browse mode: Subject + Module pills
    const meta = getSubjectMeta(selectedSubj);
    const slots = moduleSlotsFor(selectedSubj);

    if (selectedMod !== 'ALL') {
      const sl = slots.find(s => s.key === selectedMod);
      if (!sl || sl.count === 0) {
        body.innerHTML = `<div class="sb-grp-block">
          <div class="sb-grp-head"><span class="sb-grp-title"><span class="sb-sdot miss"></span>${h(sl ? sl.heading : 'Module')}</span></div>
          <div class="sb-empty-state"><p>No notes uploaded for this module yet.</p></div>
        </div>`;
        return;
      }
      body.innerHTML = `<div class="sb-grp-block">
        <div class="sb-grp-head">
          <span class="sb-grp-title"><span class="sb-sdot ok"></span>${h(sl.heading)}</span>
          ${sl.vids.length ? `<a class="b sb-btn-sm" href="${h(CHEM_LAB_FOLDER)}" target="_blank" rel="noopener">${ICONS.ext}<span>Drive Folder</span></a>` : `<span class="sb-grp-cnt">${sl.count} file${sl.count === 1 ? '' : 's'}</span>`}
        </div>
        <div class="sb-grp-list">
          ${sl.notes.map(n => noteRowHtml(n)).join('')}
          ${sl.vids.map(v => videoRowHtml(v, false)).join('')}
        </div>
      </div>`;
      return;
    }

    const filled = slots.filter(s => s.count > 0);
    if (!filled.length) {
      body.innerHTML = `<div class="sb-empty-state">
        <span class="sb-sdot miss" aria-hidden="true"></span>
        <p>No notes uploaded for ${h(meta.short)} yet.</p>
      </div>`;
      return;
    }

    body.innerHTML = filled.map(sl => `
      <div class="sb-grp-block">
        <div class="sb-grp-head">
          <span class="sb-grp-title"><span class="sb-sdot ok"></span>${h(sl.heading)}</span>
          ${sl.vids.length ? `<a class="b sb-btn-sm" href="${h(CHEM_LAB_FOLDER)}" target="_blank" rel="noopener">${ICONS.ext}<span>Drive Folder</span></a>` : `<span class="sb-grp-cnt">${sl.count} file${sl.count === 1 ? '' : 's'}</span>`}
        </div>
        <div class="sb-grp-list">
          ${sl.notes.map(n => noteRowHtml(n)).join('')}
          ${sl.vids.map(v => videoRowHtml(v, false)).join('')}
        </div>
      </div>
    `).join('');
  }

  function renderDrawerAll() {
    renderSemToggle();
    renderSubjectPills();
    renderModulePills();
    syncSearchMode();
    renderDrawerBody();
  }

  // ---------- 5. Part 3 — Auto-Arranged Notes Inside Each Subject Dashboard ----------
  function renderSubjectDashboardStrips() {
    const app = document.getElementById('app');
    if (!app) return;

    // Clean any previously injected strips/badges
    app.querySelectorAll('#sbSubjStrips, .sb-mod-ind').forEach(el => el.remove());

    const curSubj = (typeof st !== 'undefined' && st.subj) ? st.subj : null;
    if (!curSubj) return;
    const code = subjCodeForId(curSubj);
    if (!code) return;

    const slots = moduleSlotsFor(code);
    const activeModKey = (typeof st !== 'undefined' && st.mod && Number(st.mod) >= 1 && Number(st.mod) <= 5)
      ? String(st.mod)
      : '1';
    const activeSlot = slots.find(s => s.key === activeModKey);
    const labSlot = slots.find(s => s.key === 'lab');

    // 3. Green/red indicator + file count badge next to Subject's Module dropdown (.sctl)
    const modSel = app.querySelector('.sctl select[data-f="mod"]');
    if (modSel && activeSlot) {
      const ok = activeSlot.count > 0;
      const badge = document.createElement('span');
      badge.className = `sb-mod-ind${ok ? '' : ' miss'}`;
      badge.title = `${activeSlot.heading}: ${ok ? activeSlot.count + ' file(s)' : 'No notes uploaded yet'}`;
      badge.innerHTML = `<span class="sb-sdot ${ok ? 'ok' : 'miss'}" aria-hidden="true"></span><span>${ok ? `${activeSlot.count} note${activeSlot.count === 1 ? '' : 's'}` : '0 notes'}</span>`;
      modSel.insertAdjacentElement('afterend', badge);
    }

    // 1. Per-Module Notes Strip + 2. Collapsible Lab & General Resources Bar
    const anchor = app.querySelector('.sbar') || app.querySelector('.bar') || app.firstElementChild;
    if (!anchor) return;

    const wrap = document.createElement('div');
    wrap.id = 'sbSubjStrips';
    wrap.className = 'sb-subj-strips noprint';

    // Per-module strip
    if (!notesLoaded) {
      wrap.innerHTML += `<div class="sb-inline-muted"><span>Loading module notes...</span></div>`;
    } else if (activeSlot && activeSlot.count > 0) {
      wrap.innerHTML += `<section class="sb-inline-strip">
        <div class="sb-inline-head">
          <span class="sb-inline-title"><span class="sb-sdot ok"></span>Module ${h(activeModKey)} Notes &amp; Files (${activeSlot.count})</span>
        </div>
        <div class="sb-inline-grid">${activeSlot.notes.map(n => noteRowHtml(n, `Module ${activeModKey}`)).join('')}</div>
      </section>`;
    } else {
      wrap.innerHTML += `<div class="sb-inline-muted">
        <span class="sb-sdot miss" aria-hidden="true"></span>
        <span>No notes uploaded for Module ${h(activeModKey)} yet</span>
      </div>`;
    }

    // Collapsible Lab & General Resources bar (only when populated)
    if (notesLoaded && labSlot && labSlot.count > 0) {
      wrap.innerHTML += `<details class="sb-lab-acc">
        <summary>
          <span class="sb-lab-acc-l">
            <span class="sb-chev">${ICONS.chev}</span>
            <span class="sb-sdot ok" aria-hidden="true"></span>
            <span>Lab &amp; General Resources (${labSlot.count})</span>
          </span>
          ${labSlot.vids.length ? `<a class="b sb-btn-sm" href="${h(CHEM_LAB_FOLDER)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${ICONS.ext}<span>Drive Folder</span></a>` : ''}
        </summary>
        <div class="sb-lab-acc-body">
          ${labSlot.notes.map(n => noteRowHtml(n, 'Lab & Bank')).join('')}
          ${labSlot.vids.map(v => videoRowHtml(v, false)).join('')}
        </div>
      </details>`;
    }

    anchor.insertAdjacentElement('afterend', wrap);
  }

  // ---------- 6. Backend Auth / Progress Sync / Admin Upload (kept intact, UI hidden) ----------
  async function signInWithGoogle() {
    if (!sb) return showToast('Service unavailable.', 'err');
    const redirectTo = window.location.origin + window.location.pathname;
    const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } });
    if (error) showToast('Sign-in failed: ' + error.message, 'err');
  }

  async function signOut() {
    if (!sb) return;
    await sb.auth.signOut();
    currentUser = null;
    showToast('Signed out.');
  }

  async function syncProgressFromCloud() {
    if (!sb || !currentUser || typeof PROG === 'undefined' || typeof STAR === 'undefined') return;
    try {
      const { data, error } = await sb.from('study_progress').select('question_id,subject_code,status,bookmarked').eq('user_id', currentUser.id);
      if (error) throw error;
      const cloudMap = new Map();
      (data || []).forEach(r => {
        cloudMap.set(r.question_id, r);
        if (DB_TO_PROG[r.status]) PROG[r.question_id] = DB_TO_PROG[r.status];
        if (r.bookmarked) STAR[r.question_id] = 1;
      });
      LS.set('qb_prog', PROG);
      LS.set('qb_star', STAR);
      const localIds = new Set([...Object.keys(PROG), ...Object.keys(STAR)]);
      const toUpsert = [];
      localIds.forEach(qid => {
        if (!cloudMap.has(qid) && (PROG[qid] || STAR[qid])) {
          toUpsert.push({ user_id: currentUser.id, question_id: qid, subject_code: subjCodeForQuestion(qid), status: PROG_TO_DB[PROG[qid]] || 'in_progress', bookmarked: !!STAR[qid], updated_at: new Date().toISOString() });
        }
      });
      if (toUpsert.length) await sb.from('study_progress').upsert(toUpsert, { onConflict: 'user_id,question_id' });
      if (typeof render === 'function') render();
    } catch (_) { /* localStorage fallback */ }
  }

  async function pushProgressItem(qid) {
    if (!sb || !currentUser || typeof PROG === 'undefined' || typeof STAR === 'undefined') return;
    const p = PROG[qid];
    const b = !!STAR[qid];
    try {
      if (!p && !b) await sb.from('study_progress').delete().eq('user_id', currentUser.id).eq('question_id', qid);
      else await sb.from('study_progress').upsert({ user_id: currentUser.id, question_id: qid, subject_code: subjCodeForQuestion(qid), status: PROG_TO_DB[p] || 'in_progress', bookmarked: b, updated_at: new Date().toISOString() }, { onConflict: 'user_id,question_id' });
    } catch (_) { /* localStorage fallback */ }
  }

  document.addEventListener('click', e => {
    const btn = e.target.closest && e.target.closest('[data-sa]');
    if (!btn) return;
    const qid = btn.dataset.id;
    if (qid && currentUser) setTimeout(() => pushProgressItem(qid), 0);
  }, false);

  function ensureUploadModal() {
    let modal = document.getElementById('sbUplModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'sbUplModal';
    modal.hidden = true;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'sbUplTitle');
    modal.innerHTML = `<div class="sb-modal-card">
      <div class="sb-dr-top" style="margin-bottom:14px">
        <div><span class="sb-eyebrow">Admin Upload</span><h2 id="sbUplTitle" style="margin:2px 0 0;font-size:20px">Upload Note / PDF</h2></div>
        <button type="button" class="b ic" id="sbUplClose" aria-label="Close">${ICONS.close}</button>
      </div>
      <form id="sbUplForm" class="sb-form">
        <div class="sb-form-row">
          <label>Subject<select class="b" id="sbUplSubj" required></select></label>
          <label>Module<select class="b" id="sbUplMod" required><option value="1">Module 1</option><option value="2">Module 2</option><option value="3">Module 3</option><option value="4">Module 4</option><option value="5">Module 5</option><option value="6">Lab &amp; Bank</option></select></label>
        </div>
        <label>Title<input class="b" id="sbUplName" type="text" required></label>
        <label>File<input class="b" id="sbUplFile" type="file" accept=".pdf,.pptx,.ppt,.docx,.doc,.jpg,.jpeg,.png,.webp" required></label>
        <p id="sbUplStatus" class="mute" style="margin:2px 0;font-size:13px" role="status"></p>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:6px">
          <button type="button" class="b" id="sbUplCancel">Cancel</button>
          <button type="submit" class="b p" id="sbUplSubmit">Upload &amp; Publish</button>
        </div>
      </form>
    </div>`;
    document.body.appendChild(modal);
    const close = () => { modal.hidden = true; };
    modal.querySelector('#sbUplClose').onclick = close;
    modal.querySelector('#sbUplCancel').onclick = close;
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    modal.querySelector('#sbUplForm').onsubmit = handleAdminUpload;
    return modal;
  }

  function openAdminUpload() {
    if (!isAdmin()) return showToast('Admin sign-in required.', 'err');
    const modal = ensureUploadModal();
    modal.querySelector('#sbUplSubj').innerHTML = getAllSubjectsFlat().map(s => `<option value="${h(s.code)}" data-name="${h(s.name)}">${h(s.code)} — ${h(s.short)}</option>`).join('');
    modal.querySelector('#sbUplStatus').textContent = '';
    modal.hidden = false;
  }

  async function handleAdminUpload(e) {
    e.preventDefault();
    if (!isAdmin() || !sb || !currentUser) return showToast('Unauthorized.', 'err');
    const modal = ensureUploadModal();
    const status = modal.querySelector('#sbUplStatus');
    const submitBtn = modal.querySelector('#sbUplSubmit');
    const subjSel = modal.querySelector('#sbUplSubj');
    const subject_code = subjSel.value;
    const subject_name = subjSel.options[subjSel.selectedIndex]?.dataset?.name || subject_code;
    const module_no = Number(modal.querySelector('#sbUplMod').value) || 1;
    const title = cleanTitle(modal.querySelector('#sbUplName').value);
    const file = modal.querySelector('#sbUplFile').files[0];
    if (!file) return;
    const file_path = `${subject_code}/${safeName(file.name)}`;
    submitBtn.disabled = true;
    status.textContent = `Uploading (${fmtBytes(file.size)})...`;
    try {
      const { error: upErr } = await sb.storage.from('study-pdfs').upload(file_path, file, { upsert: true, contentType: file.type || 'application/octet-stream' });
      if (upErr) throw upErr;
      const { data: urlData } = sb.storage.from('study-pdfs').getPublicUrl(file_path);
      const { error: dbErr } = await sb.from('study_notes').upsert({ subject_code, subject_name, module_no, title, description: '', file_path, file_url: urlData.publicUrl, file_size_bytes: file.size, uploaded_by: currentUser.id }, { onConflict: 'file_path' });
      if (dbErr) throw dbErr;
      status.textContent = 'Published live!';
      modal.querySelector('#sbUplForm').reset();
      await loadNotes();
      setTimeout(() => { modal.hidden = true; }, 500);
    } catch (err) {
      status.textContent = 'Error: ' + (err.message || err);
    } finally {
      submitBtn.disabled = false;
    }
  }

  window.__ISE_PORTAL__ = { openLibrary, closeLibrary, signInWithGoogle, signOut, openAdminUpload };

  // ---------- 7. Wrap render() & Boot ----------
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
    if (sb) {
      const { data } = await sb.auth.getSession();
      if (data && data.session && data.session.user) {
        currentUser = data.session.user;
        syncProgressFromCloud();
      }
      sb.auth.onAuthStateChange((event, session) => {
        const prev = currentUser && currentUser.id;
        currentUser = session ? session.user : null;
        if (event === 'SIGNED_IN' && currentUser && currentUser.id !== prev) syncProgressFromCloud();
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
