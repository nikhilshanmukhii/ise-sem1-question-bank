/* ISE 1st-Year Question Bank & Notes Portal — Supabase Library Drawer
 * Project: ise-question-bank (ap-south-1 Mumbai)
 * Access: 100% open read for questions, notes, PDFs, and lab videos.
 * Inline Notes wall removed; single clean Library icon button opens an
 * auto-organized slide-over drawer (Subject tabs -> Module 1..5 + Lab & General).
 * Google Sign-In header UI is hidden for now (SHOW_AUTH_UI = false); backend
 * auth/sync/upload code stays intact for re-enabling anytime.
 */
(function () {
  'use strict';

  const SUPABASE_URL = "https://wvcbtaeeplsddnuhtbyb.supabase.co";
  const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2Y2J0YWVlcGxzZGRudWh0YnliIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3MDQ3NDMsImV4cCI6MjExMzI4MDc0M30.XGgey_GhRSTJZ9T-5jdoD5psq-gpm4VgRYLhWB2vm0w";
  const ADMIN_EMAIL = 'nikhil.shanmukhii@gmail.com';
  const SHOW_AUTH_UI = false; // Flip to true when Google OAuth is enabled in Supabase Dashboard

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

  // Ordered module buckets inside every subject tab
  const BUCKETS = [
    { key: '1', label: 'Module 1' },
    { key: '2', label: 'Module 2' },
    { key: '3', label: 'Module 3' },
    { key: '4', label: 'Module 4' },
    { key: '5', label: 'Module 5' },
    { key: 'lab', label: 'Lab & General' },
  ];

  const ICONS = {
    library: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h5"/></svg>`,
    pdf: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h2.2a1.3 1.3 0 0 1 0 2.6H8V13zm0 2.6V18"/><path d="M13 13v5m0-5h1.8a1.8 1.8 0 0 1 0 3.6H13"/></svg>`,
    pptx: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4m-4 0h8"/><path d="M8 12v-2m4 2V8m4 4v-3"/></svg>`,
    docx: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/></svg>`,
    img: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 16-5-5-5 5-3-3-5 5"/></svg>`,
    video: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="14" height="14" rx="2"/><path d="m16.5 10 5-3v10l-5-3z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    dl: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16"/></svg>`,
    ext: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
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
  let activeTab = 'ALL'; // 'ALL' or subject_code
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

  function getSubjectList() {
    const map = new Map();
    if (typeof DATA !== 'undefined') {
      Object.values(DATA).forEach(cyc => (cyc.subjects || []).forEach(s => {
        if (!map.has(s.code)) map.set(s.code, { code: s.code, name: s.name, id: s.id });
      }));
    }
    notes.forEach(n => {
      if (!map.has(n.subject_code)) map.set(n.subject_code, { code: n.subject_code, name: n.subject_name, id: '' });
    });
    if (!map.has(CHEM_LAB_CODE)) map.set(CHEM_LAB_CODE, { code: CHEM_LAB_CODE, name: CHEM_LAB_NAME, id: 'chem1' });
    return [...map.values()];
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

  // ---------- Auto-arrangement rule ----------
  // 1. Lab manuals, lab records, BCSPSL lab files, syllabus, and full-subject question banks -> 'lab' ("Lab & General")
  // 2. Otherwise use explicit module_number / module_no (1..5) from public.study_notes
  // 3. If null/missing, auto-detect Module 1..5 / Mod 1..5 / Mod1..5 / M1..5 from title or filename
  // 4. Fallback -> 'lab' ("Lab & General")
  function resolveBucket(n) {
    const title = String(n.title || '');
    const fname = String(n.file_path || n.file_name || '').split('/').pop() || '';
    const hay = (title + ' ' + fname).toLowerCase();

    const isLabOrGeneral = /\b(lab[\s_-]*manual|lab[\s_-]*record|bcspsl|question[\s_-]*bank|questionbank|syllabus)\b/i.test(hay);
    if (isLabOrGeneral) return 'lab';

    const dbMod = n.module_number != null ? n.module_number : n.module_no;
    if (dbMod != null && dbMod !== '') {
      const num = Number(dbMod);
      if (Number.isInteger(num) && num >= 1 && num <= 5) return String(num);
    }

    const m = (title + ' ' + fname).match(/(?:^|[^a-zA-Z0-9])(?:module|mod|m)[\s._-]*([1-5])(?:$|[^0-9])/i);
    if (m && m[1]) return m[1];

    return 'lab';
  }

  function totalItemCount() {
    return notes.length + CHEM_LAB_VIDEOS.length;
  }

  function countForSubject(code) {
    if (code === 'ALL') return totalItemCount();
    const nCount = notes.filter(n => n.subject_code === code).length;
    const vCount = code === CHEM_LAB_CODE ? CHEM_LAB_VIDEOS.length : 0;
    return nCount + vCount;
  }

  // ---------- 1. Fetch public.study_notes (100% open read) ----------
  async function loadNotes() {
    if (!sb) {
      notesError = 'Supabase client unavailable (check internet connection).';
      notesLoaded = true;
      updateCounts();
      if (drawerOpen) renderDrawerBody();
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
    if (drawerOpen) {
      renderDrawerTabs();
      renderDrawerBody();
    }
  }

  // ---------- 2. Header Library button + Subject View trigger ----------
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
      <button type="button" class="sb-lib-trigger" id="sbOpenLibrary" title="Open Library (${total} items)" aria-label="Open Library (${total} items)" aria-haspopup="dialog" aria-controls="sbDrawerRoot">
        ${ICONS.library}
        <span>Library</span>
        <span class="sb-lib-count" id="sbLibCount">${total}</span>
      </button>
    `;
    const btn = document.getElementById('sbOpenLibrary');
    if (btn) btn.onclick = () => {
      const curCode = (typeof st !== 'undefined' && st.subj) ? subjCodeForId(st.subj) : '';
      openLibrary(curCode || 'ALL');
    };
  }

  function injectSubjectLibraryButton() {
    const app = document.getElementById('app');
    if (!app) return;
    app.querySelectorAll('.sb-subj-lib-bar').forEach(el => el.remove());

    const curSubj = (typeof st !== 'undefined' && st.subj) ? st.subj : null;
    if (!curSubj) return;
    const code = subjCodeForId(curSubj);
    if (!code) return;

    const cnt = countForSubject(code);
    const bar = document.createElement('div');
    bar.className = 'sb-subj-lib-bar noprint';
    bar.innerHTML = `
      <button type="button" class="sb-subj-lib-btn" data-sb-open-subj="${h(code)}" title="Open ${h(code)} Library">
        ${ICONS.library}
        <span>Open Subject Library</span>
        <span class="sb-lib-count">${cnt}</span>
      </button>
    `;
    bar.querySelector('button').onclick = () => openLibrary(code);
    app.prepend(bar);
  }

  function updateCounts() {
    const c = document.getElementById('sbLibCount');
    if (c) c.textContent = String(totalItemCount());
    const sbBtn = document.querySelector('.sb-subj-lib-btn');
    if (sbBtn) {
      const code = sbBtn.dataset.sbOpenSubj;
      const badge = sbBtn.querySelector('.sb-lib-count');
      if (badge && code) badge.textContent = String(countForSubject(code));
    }
    const sub = document.getElementById('sbDrawerSub');
    if (sub) {
      sub.textContent = `${notes.length} file${notes.length === 1 ? '' : 's'} · ${CHEM_LAB_VIDEOS.length} Chemistry lab videos · open access`;
    }
  }

  // ---------- 3. Slide-Over Library Drawer ----------
  function ensureDrawer() {
    let root = document.getElementById('sbDrawerRoot');
    if (root) return root;
    root = document.createElement('div');
    root.id = 'sbDrawerRoot';
    root.setAttribute('aria-hidden', 'true');
    root.innerHTML = `
      <div class="sb-scrim" id="sbDrawerScrim"></div>
      <aside class="sb-drawer" role="dialog" aria-modal="true" aria-labelledby="sbDrawerTitle">
        <div class="sb-dr-head">
          <div class="sb-dr-top">
            <div>
              <span class="sb-eyebrow">Open Access · Auto-Organized</span>
              <h2 class="sb-dr-title" id="sbDrawerTitle">Library</h2>
              <p class="sb-dr-sub" id="sbDrawerSub">${notes.length} files · ${CHEM_LAB_VIDEOS.length} Chemistry lab videos · open access</p>
            </div>
            <div class="sb-dr-acts">
              ${(SHOW_AUTH_UI || isAdmin()) ? `<button type="button" class="b p sb-btn-sm" id="sbDrawerUpload" hidden>${ICONS.upload}<span>Upload</span></button>` : ''}
              <button type="button" class="b ic" id="sbDrawerClose" aria-label="Close Library">${ICONS.close}</button>
            </div>
          </div>
          <label class="sb-dr-search" aria-label="Search files, modules, and lab videos">
            ${ICONS.search}
            <input id="sbDrawerSearch" type="search" placeholder="Search notes, PDFs, slides, modules, lab videos..." autocomplete="off" spellcheck="false">
            <button type="button" class="sb-sclr" id="sbDrawerSearchClr" aria-label="Clear search" hidden>&times;</button>
          </label>
        </div>
        <div class="sb-dr-tabs" id="sbDrawerTabs" role="tablist" aria-label="Subjects"></div>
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

    return root;
  }

  function openLibrary(subjectCode) {
    const root = ensureDrawer();
    activeTab = subjectCode && subjectCode !== 'ALL' ? subjectCode : 'ALL';
    drawerOpen = true;
    root.classList.add('open');
    root.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    const upBtn = root.querySelector('#sbDrawerUpload');
    if (upBtn) upBtn.hidden = !isAdmin();

    updateCounts();
    renderDrawerTabs();
    renderDrawerBody();

    setTimeout(() => {
      const activeBtn = root.querySelector('.sb-tab.on');
      if (activeBtn && activeBtn.scrollIntoView) activeBtn.scrollIntoView({ inline: 'center', block: 'nearest' });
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

  function renderDrawerTabs() {
    const tabsEl = document.getElementById('sbDrawerTabs');
    if (!tabsEl) return;

    const allSubs = getSubjectList();
    const priority = ['BCSMAT111', 'BCSCHE112', 'BFYETC113', 'BECESC114', 'BCSPSC115', 'BCSPSL116'];
    allSubs.sort((a, b) => {
      const ca = countForSubject(a.code) > 0 ? 0 : 1;
      const cb = countForSubject(b.code) > 0 ? 0 : 1;
      if (ca !== cb) return ca - cb;
      const ia = priority.indexOf(a.code);
      const ib = priority.indexOf(b.code);
      if (ia !== -1 || ib !== -1) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      return a.code.localeCompare(b.code);
    });

    const tabs = [{ code: 'ALL', label: 'All', count: totalItemCount() }].concat(
      allSubs.map(s => ({ code: s.code, label: s.code, name: s.name, count: countForSubject(s.code) }))
    );

    tabsEl.innerHTML = tabs.map(t => `
      <button type="button" role="tab" aria-selected="${activeTab === t.code}" class="sb-tab${activeTab === t.code ? ' on' : ''}" data-sb-tab="${h(t.code)}" title="${h(t.name || 'All subjects')}">
        <span>${h(t.label)}</span>
        <span class="sb-tab-n">${t.count}</span>
      </button>
    `).join('');

    tabsEl.querySelectorAll('[data-sb-tab]').forEach(btn => {
      btn.onclick = () => {
        activeTab = btn.dataset.sbTab;
        renderDrawerTabs();
        renderDrawerBody();
      };
    });
  }

  function noteCardHtml(n) {
    const k = kindOf(n.file_path);
    const fname = (n.file_path || 'note').split('/').pop();
    const dlUrl = n.file_url + (n.file_url.includes('?') ? '&' : '?') + 'download=' + encodeURIComponent(fname);
    return `<article class="sb-note-card">
      <div class="sb-note-ico sb-ico-${k.key}">${ICONS[k.key] || ICONS.pdf}<span class="sb-ext">${k.label}</span></div>
      <div class="sb-note-body">
        <div class="sb-note-meta">
          <span class="sb-tag">${h(n.subject_code)}</span>
          <span class="sb-tag sb-tag-sz">${fmtBytes(n.file_size_bytes)}</span>
        </div>
        <h5 class="sb-note-title">${h(n.title)}</h5>
        ${n.description ? `<p class="sb-note-desc">${h(n.description)}</p>` : ''}
        <div class="sb-note-acts">
          <a class="b sb-btn-sm" href="${h(n.file_url)}" target="_blank" rel="noopener">${ICONS.ext}<span>View</span></a>
          <a class="b p sb-btn-sm" href="${h(dlUrl)}" download>${ICONS.dl}<span>Download</span></a>
        </div>
      </div>
    </article>`;
  }

  function videoRowHtml(v) {
    return `<a class="sb-vid-card" href="${h(v.url)}" target="_blank" rel="noopener">
      <span class="sb-vid-no">${h(v.no)}</span>
      <span class="sb-vid-title">${h(v.title)}</span>
      <span class="sb-vid-go">${ICONS.video}<span>Watch</span></span>
    </a>`;
  }

  function matchesQuery(text, q) {
    return !q || String(text || '').toLowerCase().includes(q);
  }

  function renderSubjectSection(subj, q, isAllView) {
    const sNotes = notes.filter(n => n.subject_code === subj.code && matchesQuery(
      n.title + ' ' + (n.description || '') + ' ' + n.file_path + ' ' + n.subject_code + ' ' + n.subject_name + ' module ' + (n.module_no || ''),
      q
    ));
    const sVids = subj.code === CHEM_LAB_CODE
      ? CHEM_LAB_VIDEOS.filter(v => matchesQuery(
          'bcsche112 chemistry lab video expt ' + v.no + ' ' + v.title,
          q
        ))
      : [];

    const totalMatches = sNotes.length + sVids.length;
    if ((isAllView || q) && totalMatches === 0) return '';

    const bucketMap = new Map(BUCKETS.map(b => [b.key, { notes: [], vids: [] }]));
    sNotes.forEach(n => {
      const bk = resolveBucket(n);
      (bucketMap.get(bk) || bucketMap.get('lab')).notes.push(n);
    });
    if (sVids.length) {
      bucketMap.get('lab').vids = sVids;
    }

    const accordions = BUCKETS.map(b => {
      const items = bucketMap.get(b.key);
      const cnt = items.notes.length + items.vids.length;
      if ((isAllView || q) && cnt === 0) return '';

      const isOpen = cnt > 0;
      const bodyHtml = cnt === 0
        ? `<p class="sb-empty-msg">No notes yet</p>`
        : `
          ${items.notes.length ? `<div class="sb-note-list">${items.notes.map(noteCardHtml).join('')}</div>` : ''}
          ${items.vids.length ? `
            <div class="sb-vid-head">
              <span>BIET Chemistry Lab Videos (Expts 01–08)</span>
              <a class="b sb-btn-sm" href="${h(CHEM_LAB_FOLDER)}" target="_blank" rel="noopener">${ICONS.ext}<span>Drive Folder</span></a>
            </div>
            <div class="sb-vid-list">${items.vids.map(videoRowHtml).join('')}</div>
          ` : ''}
        `;

      return `<details class="sb-acc${cnt === 0 ? ' empty' : ''}"${isOpen ? ' open' : ''}>
        <summary>
          <span class="sb-acc-l"><span class="sb-chev">${ICONS.chev}</span><span>${h(b.label)}</span></span>
          <span class="sb-acc-cnt">${cnt}</span>
        </summary>
        <div class="sb-acc-body">${bodyHtml}</div>
      </details>`;
    }).join('');

    return `<section class="sb-subj-block">
      <div class="sb-subj-hd">
        <span class="sb-tag">${h(subj.code)}</span>
        <h3>${h(subj.name)}</h3>
      </div>
      ${accordions}
    </section>`;
  }

  function renderDrawerBody() {
    const body = document.getElementById('sbDrawerBody');
    if (!body) return;

    if (!notesLoaded) {
      body.innerHTML = `<p class="mute" style="margin:8px 0">Loading notes from Supabase...</p>`;
      return;
    }
    if (notesError) {
      body.innerHTML = `<p class="sb-err">Could not load live notes: ${h(notesError)}</p>`;
      return;
    }

    const q = drawerQuery.trim().toLowerCase();
    const allSubs = getSubjectList();
    const targetSubs = activeTab === 'ALL'
      ? allSubs
      : allSubs.filter(s => s.code === activeTab);

    const priority = ['BCSMAT111', 'BCSCHE112', 'BFYETC113', 'BECESC114', 'BCSPSC115', 'BCSPSL116'];
    targetSubs.sort((a, b) => {
      const ia = priority.indexOf(a.code);
      const ib = priority.indexOf(b.code);
      if (ia !== -1 || ib !== -1) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      return a.code.localeCompare(b.code);
    });

    const html = targetSubs
      .map(s => renderSubjectSection(s, q, activeTab === 'ALL'))
      .filter(Boolean)
      .join('');

    if (!html) {
      body.innerHTML = `<p class="mute" style="margin:14px 0">${q ? `No files or lab videos match &ldquo;${h(drawerQuery.trim())}&rdquo;.` : 'No notes yet for this subject.'}</p>`;
      return;
    }

    const matchNote = q ? (() => {
      const nHit = notes.filter(n => (activeTab === 'ALL' || n.subject_code === activeTab) && matchesQuery(n.title + ' ' + (n.description || '') + ' ' + n.file_path + ' ' + n.subject_code + ' ' + n.subject_name + ' module ' + (n.module_no || ''), q)).length;
      const vHit = (activeTab === 'ALL' || activeTab === CHEM_LAB_CODE) ? CHEM_LAB_VIDEOS.filter(v => matchesQuery('bcsche112 chemistry lab video expt ' + v.no + ' ' + v.title, q)).length : 0;
      const tot = nHit + vHit;
      return `<p class="sb-match-bar">Showing ${tot} match${tot === 1 ? '' : 'es'} for &ldquo;${h(drawerQuery.trim())}&rdquo;</p>`;
    })() : '';

    body.innerHTML = matchNote + html;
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
    sel.innerHTML = getSubjectList().map(s => `<option value="${h(s.code)}" data-name="${h(s.name)}">${h(s.code)} — ${h(s.name)}</option>`).join('');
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

  // Keep auth helper accessible for future re-enable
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
