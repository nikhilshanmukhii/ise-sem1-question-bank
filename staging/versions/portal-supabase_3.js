/* ISE 1st-Year Question Bank & Notes Portal — Supabase Library Drawer (Staging Preview v3)
 * Project: ise-question-bank (ap-south-1 Mumbai)
 * Access: 100% open read for questions, notes, PDFs, and lab videos.
 * Redesign: Two sleek custom pill dropdown pickers (Subject + Module) with live
 *   Green (#16A34A) = Uploaded / Red (#EF4444) = Missing status dots, dynamic
 *   syllabus module titles from DATA, 1-line slot coverage summary ("Uploaded: X / 6 slots"),
 *   and cross-subject instant search. Auto-synced with public.study_notes.
 */
(function () {
  'use strict';

  const SUPABASE_URL = "https://wvcbtaeeplsddnuhtbyb.supabase.co";
  const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2Y2J0YWVlcGxzZGRudWh0YnliIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3MDQ3NDMsImV4cCI6MjExMzI4MDc0M30.XGgey_GhRSTJZ9T-5jdoD5psq-gpm4VgRYLhWB2vm0w";
  const ADMIN_EMAIL = 'nikhil.shanmukhii@gmail.com';
  const SHOW_AUTH_UI = false;

  const CHEM_LAB_CODE = 'BCSCHE112';
  const CHEM_LAB_NAME = 'Chemistry';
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

  const ICONS = {
    library: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h5"/></svg>`,
    pdf: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h2.1a1.2 1.2 0 0 1 0 2.4H8V13zm0 2.4V18"/></svg>`,
    pptx: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4m-4 0h8"/><path d="M8 12v-2m4 2V8m4 4v-3"/></svg>`,
    docx: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/></svg>`,
    img: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 16-5-5-5 5-3-3-5 5"/></svg>`,
    video: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="14" height="14" rx="2"/><path d="m16.5 10 5-3v10l-5-3z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    dl: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16"/></svg>`,
    ext: `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
    chevDown: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`,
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
  let selectedSubj = 'BCSMAT111';
  let selectedMod = 'ALL'; // 'ALL' | '1' | '2' | '3' | '4' | '5' | 'lab'
  let openPicker = ''; // '' | 'subj' | 'mod'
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

  // ---------- Subject & Syllabus Module Catalog (live from DATA + study_notes) ----------
  function getAllCyclesCatalog() {
    const groups = [];
    const seenCodes = new Set();

    if (typeof DATA !== 'undefined') {
      for (const [ck, cyc] of Object.entries(DATA)) {
        const subs = (cyc.subjects || []).map(s => {
          seenCodes.add(s.code);
          const modTitles = {};
          (s.modules || []).forEach(m => {
            if (!m.isProg && m.moduleNo >= 1 && m.moduleNo <= 5 && m.title) {
              modTitles[String(m.moduleNo)] = m.title;
            }
          });
          return { code: s.code, name: s.name, id: s.id, cycle: ck, cycleTitle: cyc.title, modTitles };
        });
        groups.push({ key: ck, title: cyc.title, subjects: subs });
      }
    }

    // Any extra subject codes present in study_notes
    const extras = [];
    notes.forEach(n => {
      if (!seenCodes.has(n.subject_code)) {
        seenCodes.add(n.subject_code);
        extras.push({ code: n.subject_code, name: n.subject_name, id: '', cycle: 'extra', cycleTitle: 'Other', modTitles: {} });
      }
    });
    if (extras.length) groups.push({ key: 'extra', title: 'Other Subjects', subjects: extras });

    return groups;
  }

  function getFlatSubjects() {
    return getAllCyclesCatalog().flatMap(g => g.subjects);
  }

  function getSubjectMeta(code) {
    return getFlatSubjects().find(s => s.code === code) || { code, name: code, id: '', modTitles: {} };
  }

  function subjCodeForId(sid) {
    if (!sid || typeof DATA === 'undefined') return '';
    for (const cyc of Object.values(DATA)) {
      const s = (cyc.subjects || []).find(z => z.id === sid);
      if (s) return s.code;
    }
    return '';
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
  // Lab manuals, lab records, BCSPSL files, syllabus, and full-subject question banks -> 'lab'
  // Otherwise explicit module_number / module_no (1..5), or regex fallback (Module/Mod/M 1..5).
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
      const label = t ? `Module ${num}: ${t}` : `Module ${num}`;
      const list = sNotes.filter(n => resolveBucket(n) === key);
      return { key, short: `M${num}`, label, shortTitle: t || `Module ${num}`, notes: list, vids: [], count: list.length };
    });
    const labNotes = sNotes.filter(n => resolveBucket(n) === 'lab');
    slots.push({
      key: 'lab',
      short: 'Lab',
      label: 'Lab & General',
      shortTitle: 'Lab manuals, records, videos & question banks',
      notes: labNotes,
      vids: sVids,
      count: labNotes.length + sVids.length,
    });
    return slots;
  }

  function totalItemCount() {
    return notes.length + CHEM_LAB_VIDEOS.length;
  }

  // ---------- 1. Fetch public.study_notes (100% open read) ----------
  async function loadNotes() {
    if (!sb) {
      notesError = 'Supabase client unavailable (check internet connection).';
      notesLoaded = true;
      updateCounts();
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
    if (drawerOpen) renderDrawerAll();
  }

  // ---------- 2. Header Library button + Subject View trigger ----------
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
      const curCode = (typeof st !== 'undefined' && st.subj) ? subjCodeForId(st.subj) : '';
      openLibrary(curCode || pickDefaultSubject());
    };
  }

  function pickDefaultSubject() {
    const all = getFlatSubjects();
    const firstOk = all.find(s => itemsForSubject(s.code).total > 0);
    return firstOk ? firstOk.code : (all[0]?.code || 'BCSMAT111');
  }

  function injectSubjectLibraryButton() {
    const app = document.getElementById('app');
    if (!app) return;
    app.querySelectorAll('.sb-subj-lib-bar').forEach(el => el.remove());

    const curSubj = (typeof st !== 'undefined' && st.subj) ? st.subj : null;
    if (!curSubj) return;
    const code = subjCodeForId(curSubj);
    if (!code) return;

    const cnt = itemsForSubject(code).total;
    const dotCls = cnt > 0 ? 'ok' : 'miss';
    const bar = document.createElement('div');
    bar.className = 'sb-subj-lib-bar noprint';
    bar.innerHTML = `
      <button type="button" class="sb-subj-lib-btn" data-sb-open-subj="${h(code)}" title="Open ${h(code)} Library (${cnt} item${cnt === 1 ? '' : 's'})" aria-label="Open ${h(code)} Library (${cnt} item${cnt === 1 ? '' : 's'})">
        <span class="sb-sdot ${dotCls}" aria-hidden="true"></span>
        ${ICONS.library}
        <span>Open Subject Library</span>
        <span class="sb-lib-count">${cnt}</span>
      </button>
    `;
    bar.querySelector('button').onclick = () => openLibrary(code);
    app.prepend(bar);
  }

  function updateCounts() {
    const total = totalItemCount();
    const c = document.getElementById('sbLibCount');
    if (c) c.textContent = String(total);
    syncLibraryButtonAria(document.getElementById('sbOpenLibrary'), total);

    const sbBtn = document.querySelector('.sb-subj-lib-btn');
    if (sbBtn) {
      const code = sbBtn.dataset.sbOpenSubj;
      const cnt = itemsForSubject(code).total;
      const badge = sbBtn.querySelector('.sb-lib-count');
      const dot = sbBtn.querySelector('.sb-sdot');
      if (badge) badge.textContent = String(cnt);
      if (dot) dot.className = `sb-sdot ${cnt > 0 ? 'ok' : 'miss'}`;
      sbBtn.setAttribute('aria-label', `Open ${code} Library (${cnt} item${cnt === 1 ? '' : 's'})`);
      sbBtn.setAttribute('title', `Open ${code} Library (${cnt} item${cnt === 1 ? '' : 's'})`);
    }

    const sub = document.getElementById('sbDrawerSub');
    if (sub) {
      sub.textContent = `${notes.length} file${notes.length === 1 ? '' : 's'} · ${CHEM_LAB_VIDEOS.length} Chemistry lab videos · open access`;
    }
  }

  // ---------- 3. Custom Pill Dropdown Library Drawer ----------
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
            <div>
              <span class="sb-eyebrow">Open Access · Auto-Synced</span>
              <h2 class="sb-dr-title" id="sbDrawerTitle">Library</h2>
              <p class="sb-dr-sub" id="sbDrawerSub">${notes.length} files · ${CHEM_LAB_VIDEOS.length} Chemistry lab videos · open access</p>
            </div>
            <div class="sb-dr-acts">
              ${(SHOW_AUTH_UI || isAdmin()) ? `<button type="button" class="b p sb-btn-sm" id="sbDrawerUpload" hidden>${ICONS.upload}<span>Upload</span></button>` : ''}
              <button type="button" class="b ic" id="sbDrawerClose" aria-label="Close Library">${ICONS.close}</button>
            </div>
          </div>

          <label class="sb-dr-search" aria-label="Search across all subjects and modules">
            ${ICONS.search}
            <input id="sbDrawerSearch" type="search" placeholder="Search across all subjects &amp; modules..." autocomplete="off" spellcheck="false">
            <button type="button" class="sb-sclr" id="sbDrawerSearchClr" aria-label="Clear search" hidden>&times;</button>
          </label>

          <div class="sb-picker-grid">
            <div class="sb-picker sb-picker-subj" id="sbSubjPicker"></div>
            <div class="sb-picker sb-picker-mod" id="sbModPicker"></div>
          </div>

          <div class="sb-slot-summary" id="sbSlotSummary"></div>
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
      closePickers();
      renderDrawerBody();
    });
    clr.onclick = () => {
      drawerQuery = '';
      si.value = '';
      clr.hidden = true;
      renderDrawerBody();
      si.focus();
    };
    const upBtn = root.querySelector('#sbDrawerUpload');
    if (upBtn) upBtn.onclick = openAdminUpload;

    // Close custom dropdown menus on click outside
    root.querySelector('.sb-drawer').addEventListener('click', e => {
      if (!e.target.closest('.sb-picker')) closePickers();
    });

    return root;
  }

  function closePickers() {
    openPicker = '';
    document.querySelectorAll('.sb-picker.open').forEach(el => {
      el.classList.remove('open');
      el.querySelector('.sb-pick-btn')?.setAttribute('aria-expanded', 'false');
    });
  }

  function togglePicker(which) {
    const next = openPicker === which ? '' : which;
    closePickers();
    openPicker = next;
    if (next) {
      const el = document.getElementById(next === 'subj' ? 'sbSubjPicker' : 'sbModPicker');
      if (el) {
        el.classList.add('open');
        el.querySelector('.sb-pick-btn')?.setAttribute('aria-expanded', 'true');
      }
    }
  }

  function openLibrary(subjectCode) {
    const root = ensureDrawer();
    selectedSubj = subjectCode || pickDefaultSubject();
    selectedMod = 'ALL';
    drawerQuery = '';
    openPicker = '';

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
    renderDrawerAll();

    setTimeout(() => {
      root.querySelector('#sbDrawerClose')?.focus({ preventScroll: true });
    }, 60);
  }

  function closeLibrary() {
    const root = document.getElementById('sbDrawerRoot');
    if (!root) return;
    closePickers();
    drawerOpen = false;
    root.classList.remove('open');
    root.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawerOpen) {
      if (openPicker) {
        closePickers();
        return;
      }
      const upl = document.getElementById('sbUplModal');
      if (upl && !upl.hidden) return;
      closeLibrary();
    }
  });

  function renderSubjectPicker() {
    const wrap = document.getElementById('sbSubjPicker');
    if (!wrap) return;
    const cur = getSubjectMeta(selectedSubj);
    const curTotal = itemsForSubject(selectedSubj).total;
    const groups = getAllCyclesCatalog();

    const menuHtml = groups.map(g => {
      const rows = g.subjects.map(s => {
        const cnt = itemsForSubject(s.code).total;
        const ok = cnt > 0;
        const isSel = s.code === selectedSubj;
        return `<button type="button" role="option" aria-selected="${isSel}" class="sb-opt${isSel ? ' sel' : ''}" data-sb-pick-subj="${h(s.code)}">
          <span class="sb-opt-l">
            <span class="sb-sdot ${ok ? 'ok' : 'miss'}" aria-hidden="true"></span>
            <span class="sb-opt-txt">
              <span class="sb-opt-title">${h(s.name)}</span>
              <span class="sb-opt-sub">${h(s.code)}</span>
            </span>
          </span>
          <span class="sb-opt-badge ${ok ? 'ok' : 'miss'}">${ok ? cnt : 'Missing'}</span>
        </button>`;
      }).join('');
      return `<div class="sb-menu-grp">${h(g.title)}</div>${rows}`;
    }).join('');

    wrap.className = 'sb-picker sb-picker-subj' + (openPicker === 'subj' ? ' open' : '');
    wrap.innerHTML = `
      <span class="sb-picker-lbl">Subject</span>
      <button type="button" class="sb-pick-btn" id="sbSubjBtn" aria-haspopup="listbox" aria-expanded="${openPicker === 'subj'}" title="${h(cur.code + ' — ' + cur.name)}">
        <span class="sb-pick-l">
          <span class="sb-sdot ${curTotal > 0 ? 'ok' : 'miss'}" aria-hidden="true"></span>
          <span class="sb-pick-txt">${h(cur.code)} · ${h(cur.name)}</span>
        </span>
        <span class="sb-pick-r">
          <span class="sb-opt-badge ${curTotal > 0 ? 'ok' : 'miss'}">${curTotal > 0 ? curTotal : 'Missing'}</span>
          <span class="sb-pick-chev">${ICONS.chevDown}</span>
        </span>
      </button>
      <div class="sb-menu" role="listbox" aria-label="Choose subject">${menuHtml}</div>
    `;

    wrap.querySelector('#sbSubjBtn').onclick = () => togglePicker('subj');
    wrap.querySelectorAll('[data-sb-pick-subj]').forEach(btn => {
      btn.onclick = () => {
        selectedSubj = btn.dataset.sbPickSubj;
        selectedMod = 'ALL';
        closePickers();
        renderDrawerAll();
      };
    });
  }

  function renderModulePicker() {
    const wrap = document.getElementById('sbModPicker');
    if (!wrap) return;
    const slots = moduleSlotsFor(selectedSubj);
    const total = itemsForSubject(selectedSubj).total;

    const activeLabel = selectedMod === 'ALL'
      ? 'All Uploaded'
      : (slots.find(s => s.key === selectedMod)?.label || 'All Uploaded');
    const activeCount = selectedMod === 'ALL'
      ? total
      : (slots.find(s => s.key === selectedMod)?.count || 0);

    const allOpt = `<button type="button" role="option" aria-selected="${selectedMod === 'ALL'}" class="sb-opt${selectedMod === 'ALL' ? ' sel' : ''}" data-sb-pick-mod="ALL">
      <span class="sb-opt-l">
        <span class="sb-sdot ${total > 0 ? 'ok' : 'miss'}" aria-hidden="true"></span>
        <span class="sb-opt-txt">
          <span class="sb-opt-title">All Uploaded</span>
          <span class="sb-opt-sub">Show all available files for ${h(selectedSubj)}</span>
        </span>
      </span>
      <span class="sb-opt-badge ${total > 0 ? 'ok' : 'miss'}">${total > 0 ? total : 'Missing'}</span>
    </button>`;

    const modOpts = slots.map(sl => {
      const ok = sl.count > 0;
      const isSel = selectedMod === sl.key;
      return `<button type="button" role="option" aria-selected="${isSel}" class="sb-opt${isSel ? ' sel' : ''}" data-sb-pick-mod="${h(sl.key)}">
        <span class="sb-opt-l">
          <span class="sb-sdot ${ok ? 'ok' : 'miss'}" aria-hidden="true"></span>
          <span class="sb-opt-txt">
            <span class="sb-opt-title">${h(sl.label)}</span>
            ${sl.key === 'lab' ? `<span class="sb-opt-sub">Lab manuals, records, videos &amp; question banks</span>` : ''}
          </span>
        </span>
        <span class="sb-opt-badge ${ok ? 'ok' : 'miss'}">${ok ? sl.count : 'Missing'}</span>
      </button>`;
    }).join('');

    wrap.className = 'sb-picker sb-picker-mod' + (openPicker === 'mod' ? ' open' : '');
    wrap.innerHTML = `
      <span class="sb-picker-lbl">Module</span>
      <button type="button" class="sb-pick-btn" id="sbModBtn" aria-haspopup="listbox" aria-expanded="${openPicker === 'mod'}" title="${h(activeLabel)}">
        <span class="sb-pick-l">
          <span class="sb-sdot ${activeCount > 0 ? 'ok' : 'miss'}" aria-hidden="true"></span>
          <span class="sb-pick-txt">${h(activeLabel)}</span>
        </span>
        <span class="sb-pick-r">
          <span class="sb-opt-badge ${activeCount > 0 ? 'ok' : 'miss'}">${activeCount > 0 ? activeCount : 'Missing'}</span>
          <span class="sb-pick-chev">${ICONS.chevDown}</span>
        </span>
      </button>
      <div class="sb-menu" role="listbox" aria-label="Choose module">
        ${allOpt}
        <div class="sb-menu-grp">Modules &amp; Lab</div>
        ${modOpts}
      </div>
    `;

    wrap.querySelector('#sbModBtn').onclick = () => togglePicker('mod');
    wrap.querySelectorAll('[data-sb-pick-mod]').forEach(btn => {
      btn.onclick = () => {
        selectedMod = btn.dataset.sbPickMod;
        closePickers();
        renderModulePicker();
        renderSlotSummary();
        renderDrawerBody();
      };
    });
  }

  function renderSlotSummary() {
    const el = document.getElementById('sbSlotSummary');
    if (!el) return;
    const slots = moduleSlotsFor(selectedSubj);
    const filled = slots.filter(s => s.count > 0).length;

    const chips = slots.map(sl => {
      const ok = sl.count > 0;
      const isOn = selectedMod === sl.key;
      return `<button type="button" class="sb-slot-chip${isOn ? ' on' : ''}${ok ? '' : ' miss'}" data-sb-slot="${h(sl.key)}" title="${h(sl.label)} — ${ok ? sl.count + ' uploaded' : 'Missing'}">
        <span class="sb-sdot ${ok ? 'ok' : 'miss'}" aria-hidden="true"></span>
        <span>${h(sl.short)}</span>
      </button>`;
    }).join('');

    el.innerHTML = `
      <span class="sb-slot-pill">
        <span class="sb-sdot ${filled > 0 ? 'ok' : 'miss'}" aria-hidden="true"></span>
        <span>Uploaded: ${filled} / ${slots.length} slots</span>
      </span>
      <div class="sb-slot-dots">${chips}</div>
    `;

    el.querySelectorAll('[data-sb-slot]').forEach(btn => {
      btn.onclick = () => {
        selectedMod = selectedMod === btn.dataset.sbSlot ? 'ALL' : btn.dataset.sbSlot;
        closePickers();
        renderModulePicker();
        renderSlotSummary();
        renderDrawerBody();
      };
    });
  }

  // ---------- Card / Video Row Renderers ----------
  function noteRowHtml(n, showSubjectTag) {
    const k = kindOf(n.file_path);
    const bk = resolveBucket(n);
    const modTag = bk === 'lab' ? 'Lab & General' : `Module ${bk}`;
    const fname = (n.file_path || 'note').split('/').pop();
    const dlUrl = n.file_url + (n.file_url.includes('?') ? '&' : '?') + 'download=' + encodeURIComponent(fname);

    return `<article class="sb-row">
      <div class="sb-ext-badge sb-ico-${k.key}" aria-hidden="true">${ICONS[k.key] || ICONS.pdf}<span class="sb-ext">${k.label}</span></div>
      <div class="sb-row-main">
        <div class="sb-row-top">
          <h5 class="sb-row-title">${h(n.title)}</h5>
          ${showSubjectTag ? `<span class="sb-meta-pill">${h(n.subject_code)}</span>` : ''}
          ${showSubjectTag ? `<span class="sb-meta-pill">${h(modTag)}</span>` : ''}
          <span class="sb-meta-pill">${fmtBytes(n.file_size_bytes)}</span>
        </div>
        ${n.description ? `<p class="sb-row-desc" title="${h(n.description)}">${h(n.description)}</p>` : ''}
      </div>
      <div class="sb-row-acts">
        <a class="b sb-btn-sm" href="${h(n.file_url)}" target="_blank" rel="noopener">${ICONS.ext}<span>View</span></a>
        <a class="b p sb-btn-sm" href="${h(dlUrl)}" download>${ICONS.dl}<span>Download</span></a>
      </div>
    </article>`;
  }

  function videoRowHtml(v, showSubjectTag) {
    return `<a class="sb-vid-row" href="${h(v.url)}" target="_blank" rel="noopener">
      <span class="sb-vid-no">${h(v.no)}</span>
      <span class="sb-vid-main">
        <span class="sb-vid-title">${h(v.title)}</span>
        ${showSubjectTag ? `<span class="sb-meta-pill">BCSCHE112</span><span class="sb-meta-pill">Lab Video</span>` : ''}
      </span>
      <span class="sb-vid-watch">${ICONS.video}<span>Watch</span></span>
    </a>`;
  }

  function renderDrawerBody() {
    const body = document.getElementById('sbDrawerBody');
    if (!body) return;

    if (!notesLoaded) {
      body.innerHTML = `<div class="sb-empty-state"><p>Loading library from Supabase...</p></div>`;
      return;
    }
    if (notesError) {
      body.innerHTML = `<p class="sb-err">Could not load live notes: ${h(notesError)}</p>`;
      return;
    }

    const q = drawerQuery.trim().toLowerCase();

    // Global Search across ALL subjects and modules
    if (q) {
      const mNotes = notes.filter(n =>
        (n.title + ' ' + (n.description || '') + ' ' + n.file_path + ' ' + n.subject_code + ' ' + n.subject_name + ' module ' + (n.module_no || '')).toLowerCase().includes(q)
      );
      const mVids = CHEM_LAB_VIDEOS.filter(v =>
        ('bcsche112 chemistry lab video expt ' + v.no + ' ' + v.title).toLowerCase().includes(q)
      );
      const tot = mNotes.length + mVids.length;
      if (!tot) {
        body.innerHTML = `<div class="sb-empty-state"><span class="sb-sdot miss"></span><h3>No matches found</h3><p>No files or lab videos match &ldquo;${h(drawerQuery.trim())}&rdquo; across any subject or module.</p></div>`;
        return;
      }
      body.innerHTML = `
        <div class="sb-match-bar"><span>${tot} match${tot === 1 ? '' : 'es'} across all subjects &amp; modules</span></div>
        ${mNotes.length ? `<div class="sb-grp-block"><div class="sb-grp-head"><span class="sb-grp-title"><span class="sb-sdot ok"></span>Study Notes &amp; Files (${mNotes.length})</span></div><div class="sb-grp-list">${mNotes.map(n => noteRowHtml(n, true)).join('')}</div></div>` : ''}
        ${mVids.length ? `<div class="sb-grp-block"><div class="sb-grp-head"><span class="sb-grp-title"><span class="sb-sdot ok"></span>Chemistry Lab Videos (${mVids.length})</span><a class="b sb-btn-sm" href="${h(CHEM_LAB_FOLDER)}" target="_blank" rel="noopener">${ICONS.ext}<span>Drive Folder</span></a></div><div class="sb-grp-list">${mVids.map(v => videoRowHtml(v, true)).join('')}</div></div>` : ''}
      `;
      return;
    }

    // Filtered Subject + Module view
    const meta = getSubjectMeta(selectedSubj);
    const slots = moduleSlotsFor(selectedSubj);

    if (selectedMod !== 'ALL') {
      const sl = slots.find(s => s.key === selectedMod);
      if (!sl || sl.count === 0) {
        body.innerHTML = `<div class="sb-empty-state">
          <span class="sb-sdot miss" aria-hidden="true"></span>
          <h3>No notes uploaded for ${h(sl ? sl.label : 'this module')} yet.</h3>
          <p>When a PDF or note is uploaded to ${h(selectedSubj)}, this module flips from red to green automatically.</p>
        </div>`;
        return;
      }
      const parts = [];
      if (sl.notes.length) {
        parts.push(`<div class="sb-grp-block">
          <div class="sb-grp-head"><span class="sb-grp-title"><span class="sb-sdot ok"></span>${h(sl.label)} (${sl.notes.length})</span></div>
          <div class="sb-grp-list">${sl.notes.map(n => noteRowHtml(n, false)).join('')}</div>
        </div>`);
      }
      if (sl.vids.length) {
        parts.push(`<div class="sb-grp-block">
          <div class="sb-grp-head">
            <span class="sb-grp-title"><span class="sb-sdot ok"></span>BIET Chemistry Lab Videos (01–08)</span>
            <a class="b sb-btn-sm" href="${h(CHEM_LAB_FOLDER)}" target="_blank" rel="noopener">${ICONS.ext}<span>Drive Folder</span></a>
          </div>
          <div class="sb-grp-list">${sl.vids.map(v => videoRowHtml(v, false)).join('')}</div>
        </div>`);
      }
      body.innerHTML = parts.join('');
      return;
    }

    // All Uploaded for selected subject
    const filledSlots = slots.filter(s => s.count > 0);
    if (!filledSlots.length) {
      body.innerHTML = `<div class="sb-empty-state">
        <span class="sb-sdot miss" aria-hidden="true"></span>
        <h3>No notes uploaded for ${h(meta.name)} yet.</h3>
        <p>${h(meta.code)} currently has 0 uploaded files. As soon as notes are added to Supabase, they appear here automatically.</p>
      </div>`;
      return;
    }

    body.innerHTML = filledSlots.map(sl => `
      <div class="sb-grp-block">
        <div class="sb-grp-head">
          <span class="sb-grp-title"><span class="sb-sdot ok"></span>${h(sl.label)} (${sl.count})</span>
          ${sl.vids.length ? `<a class="b sb-btn-sm" href="${h(CHEM_LAB_FOLDER)}" target="_blank" rel="noopener">${ICONS.ext}<span>Drive Folder</span></a>` : ''}
        </div>
        <div class="sb-grp-list">
          ${sl.notes.map(n => noteRowHtml(n, false)).join('')}
          ${sl.vids.map(v => videoRowHtml(v, false)).join('')}
        </div>
      </div>
    `).join('');
  }

  function renderDrawerAll() {
    renderSubjectPicker();
    renderModulePicker();
    renderSlotSummary();
    renderDrawerBody();
  }

  // ---------- 4. Backend Auth / Progress Sync / Admin Upload (kept intact, UI hidden) ----------
  async function signInWithGoogle() {
    if (!sb) return showToast('Supabase unavailable.', 'err');
    const redirectTo = window.location.origin + window.location.pathname;
    const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo } });
    if (error) showToast('Sign-in failed: ' + error.message, 'err');
  }

  async function signOut() {
    if (!sb) return;
    await sb.auth.signOut();
    currentUser = null;
    showToast('Signed out. Progress continues saving locally.');
  }

  async function syncProgressFromCloud() {
    if (!sb || !currentUser || typeof PROG === 'undefined' || typeof STAR === 'undefined') return;
    try {
      const { data, error } = await sb
        .from('study_progress')
        .select('question_id,subject_code,status,bookmarked')
        .eq('user_id', currentUser.id);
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
          toUpsert.push({
            user_id: currentUser.id,
            question_id: qid,
            subject_code: subjCodeForQuestion(qid),
            status: PROG_TO_DB[PROG[qid]] || 'in_progress',
            bookmarked: !!STAR[qid],
            updated_at: new Date().toISOString()
          });
        }
      });
      if (toUpsert.length) {
        await sb.from('study_progress').upsert(toUpsert, { onConflict: 'user_id,question_id' });
      }
      if (typeof render === 'function') render();
    } catch (_) { /* silent localStorage fallback */ }
  }

  async function pushProgressItem(qid) {
    if (!sb || !currentUser || typeof PROG === 'undefined' || typeof STAR === 'undefined') return;
    const p = PROG[qid];
    const b = !!STAR[qid];
    try {
      if (!p && !b) {
        await sb.from('study_progress').delete().eq('user_id', currentUser.id).eq('question_id', qid);
      } else {
        await sb.from('study_progress').upsert({
          user_id: currentUser.id,
          question_id: qid,
          subject_code: subjCodeForQuestion(qid),
          status: PROG_TO_DB[p] || 'in_progress',
          bookmarked: b,
          updated_at: new Date().toISOString()
        }, { onConflict: 'user_id,question_id' });
      }
    } catch (_) { /* silent localStorage fallback */ }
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
    modal.innerHTML = `
      <div class="sb-modal-card">
        <div class="sb-dr-top" style="margin-bottom:14px">
          <div>
            <span class="sb-eyebrow">Admin Upload</span>
            <h2 id="sbUplTitle" style="margin:2px 0 0;font-size:20px">Upload Note / PDF</h2>
          </div>
          <button type="button" class="b ic" id="sbUplClose" aria-label="Close">${ICONS.close}</button>
        </div>
        <form id="sbUplForm" class="sb-form">
          <div class="sb-form-row">
            <label>Subject<select class="b" id="sbUplSubj" required></select></label>
            <label>Module
              <select class="b" id="sbUplMod" required>
                <option value="1">Module 1</option>
                <option value="2">Module 2</option>
                <option value="3">Module 3</option>
                <option value="4">Module 4</option>
                <option value="5">Module 5</option>
                <option value="6">Lab &amp; General</option>
              </select>
            </label>
          </div>
          <label>Title<input class="b" id="sbUplName" type="text" placeholder="e.g. Module 2 — Vector Calculus Notes" required></label>
          <label>Description (optional)<input class="b" id="sbUplDesc" type="text" placeholder="Brief note about what is inside"></label>
          <label>File (PDF, PPTX, DOCX, JPG, PNG, WebP)<input class="b" id="sbUplFile" type="file" accept=".pdf,.pptx,.ppt,.docx,.doc,.jpg,.jpeg,.png,.webp" required></label>
          <p id="sbUplStatus" class="mute" style="margin:2px 0;font-size:13px" role="status"></p>
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:6px">
            <button type="button" class="b" id="sbUplCancel">Cancel</button>
            <button type="submit" class="b p" id="sbUplSubmit">Upload &amp; Publish</button>
          </div>
        </form>
      </div>
    `;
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
    const sel = modal.querySelector('#sbUplSubj');
    sel.innerHTML = getFlatSubjects().map(s => `<option value="${h(s.code)}" data-name="${h(s.name)}">${h(s.code)} — ${h(s.name)}</option>`).join('');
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
    const title = modal.querySelector('#sbUplName').value.trim();
    const description = modal.querySelector('#sbUplDesc').value.trim();
    const file = modal.querySelector('#sbUplFile').files[0];
    if (!file) return;

    const cleanFile = safeName(file.name);
    const file_path = `${subject_code}/${cleanFile}`;
    submitBtn.disabled = true;
    status.textContent = `Uploading ${cleanFile} (${fmtBytes(file.size)})...`;
    try {
      const { error: upErr } = await sb.storage.from('study-pdfs').upload(file_path, file, { upsert: true, contentType: file.type || 'application/octet-stream' });
      if (upErr) throw upErr;
      const { data: urlData } = sb.storage.from('study-pdfs').getPublicUrl(file_path);
      const { error: dbErr } = await sb.from('study_notes').upsert({
        subject_code, subject_name, module_no, title, description, file_path, file_url: urlData.publicUrl, file_size_bytes: file.size, uploaded_by: currentUser.id
      }, { onConflict: 'file_path' });
      if (dbErr) throw dbErr;
      status.textContent = 'Published live!';
      showToast(`Uploaded "${title}" to ${subject_code}.`);
      modal.querySelector('#sbUplForm').reset();
      await loadNotes();
      setTimeout(() => { modal.hidden = true; }, 500);
    } catch (err) {
      status.textContent = 'Error: ' + (err.message || err);
      showToast('Upload failed: ' + (err.message || err), 'err');
    } finally {
      submitBtn.disabled = false;
    }
  }

  window.__ISE_PORTAL__ = { openLibrary, closeLibrary, signInWithGoogle, signOut, openAdminUpload };

  // ---------- 5. Wrap render() & Boot ----------
  function hookRender() {
    if (typeof window.render === 'function' && !window.render.__sbHooked) {
      const orig = window.render;
      const wrapped = function () {
        const r = orig.apply(this, arguments);
        injectSubjectLibraryButton();
        return r;
      };
      wrapped.__sbHooked = true;
      window.render = wrapped;
    }
  }

  async function init() {
    renderHeaderControls();
    hookRender();
    injectSubjectLibraryButton();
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
        if (event === 'SIGNED_IN' && currentUser && currentUser.id !== prev) {
          syncProgressFromCloud();
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
