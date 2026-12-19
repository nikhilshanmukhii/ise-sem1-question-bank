/* ISE 1st-Year Question Bank & Notes Portal — Supabase Integration
 * Project: ise-question-bank (ap-south-1 Mumbai)
 * Access: 100% open read for questions, notes, PDFs, and lab videos.
 * Optional Google Sign-In syncs progress to public.study_progress (localStorage fallback).
 * Admin upload button is shown only when signed in as nikhil.shanmukhii@gmail.com.
 */
(function () {
  'use strict';

  const SUPABASE_URL = "https://wvcbtaeeplsddnuhtbyb.supabase.co";
  const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind2Y2J0YWVlcGxzZGRudWh0YnliIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3MDQ3NDMsImV4cCI6MjExMzI4MDc0M30.XGgey_GhRSTJZ9T-5jdoD5psq-gpm4VgRYLhWB2vm0w";
  const ADMIN_EMAIL = 'nikhil.shanmukhii@gmail.com';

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
    pdf: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h2.2a1.3 1.3 0 0 1 0 2.6H8V13zm0 2.6V18"/><path d="M13 13v5m0-5h1.8a1.8 1.8 0 0 1 0 3.6H13"/></svg>`,
    pptx: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4m-4 0h8"/><path d="M8 12v-2m4 2V8m4 4v-3"/></svg>`,
    docx: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/></svg>`,
    img: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 16-5-5-5 5-3-3-5 5"/></svg>`,
    video: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="14" height="14" rx="2"/><path d="m16.5 10 5-3v10l-5-3z"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
    dl: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 19h16"/></svg>`,
    ext: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
    upload: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m0 0-4 4m4-4 4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>`,
    google: `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>`,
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
  let activeSubjFilter = '';
  let searchQuery = '';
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

  // ---------- 1. Fetch public.study_notes (no login required) ----------
  async function loadNotes() {
    if (!sb) {
      notesError = 'Supabase client unavailable (check internet connection).';
      notesLoaded = true;
      renderPanels();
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
    renderPanels();
  }

  // ---------- 2. Optional Auth & public.study_progress sync ----------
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
    const existingSearch = ctrls.querySelector('#sbSearchInput');
    const keepFocus = document.activeElement === existingSearch;
    const caret = existingSearch ? existingSearch.selectionStart : null;

    const authHtml = currentUser
      ? `${isAdmin() ? `<button type="button" class="b p sb-btn-sm" id="sbOpenUpload">${ICONS.upload}<span>+ Upload Note / PDF</span></button>` : ''}
         <span class="sb-user" title="${h(currentUser.email)}">
           <span class="sb-avatar">${h((currentUser.user_metadata && currentUser.user_metadata.full_name || currentUser.email || 'U').slice(0, 1).toUpperCase())}</span>
           <span class="sb-uname">${h((currentUser.user_metadata && currentUser.user_metadata.full_name || currentUser.email || '').split(' ')[0])}</span>
         </span>
         <button type="button" class="b sb-btn-sm" id="sbSignOut">Sign out</button>`
      : `<button type="button" class="b sb-btn-sm sb-google-btn" id="sbSignIn">${ICONS.google}<span>Sign in with Google</span></button>`;

    ctrls.innerHTML = `
      <label class="sb-search" aria-label="Search subjects, modules, questions, and notes">
        ${ICONS.search}
        <input id="sbSearchInput" type="search" placeholder="Search questions, notes, modules..." value="${h(searchQuery)}" autocomplete="off" spellcheck="false">
        ${searchQuery ? `<button type="button" class="sb-sclr" id="sbSearchClear" aria-label="Clear search">&times;</button>` : ''}
      </label>
      <div class="sb-auth">${authHtml}</div>
    `;

    const si = document.getElementById('sbSearchInput');
    if (si) {
      si.addEventListener('input', e => {
        searchQuery = e.target.value;
        const clr = document.getElementById('sbSearchClear');
        if (searchQuery && !clr) {
          const b = document.createElement('button');
          b.type = 'button'; b.id = 'sbSearchClear'; b.className = 'sb-sclr';
          b.setAttribute('aria-label', 'Clear search'); b.innerHTML = '&times;';
          b.onclick = () => { searchQuery = ''; si.value = ''; b.remove(); renderSearchPanel(); si.focus(); };
          si.parentNode.appendChild(b);
        } else if (!searchQuery && clr) {
          clr.remove();
        }
        renderSearchPanel();
      });
      si.addEventListener('keydown', e => {
        if (e.key === 'Escape' && searchQuery) {
          searchQuery = ''; si.value = ''; renderSearchPanel();
          const clr = document.getElementById('sbSearchClear'); if (clr) clr.remove();
        }
      });
      if (keepFocus) {
        si.focus();
        if (caret !== null) try { si.setSelectionRange(caret, caret); } catch (_) {}
      }
    }
    const clrBtn = document.getElementById('sbSearchClear');
    if (clrBtn) clrBtn.onclick = () => { searchQuery = ''; renderHeaderControls(); renderSearchPanel(); document.getElementById('sbSearchInput')?.focus(); };

    const signInBtn = document.getElementById('sbSignIn');
    if (signInBtn) signInBtn.onclick = signInWithGoogle;
    const signOutBtn = document.getElementById('sbSignOut');
    if (signOutBtn) signOutBtn.onclick = signOut;
    const upBtn = document.getElementById('sbOpenUpload');
    if (upBtn) upBtn.onclick = openAdminUpload;
  }

  async function signInWithGoogle() {
    if (!sb) return showToast('Supabase unavailable.', 'err');
    const redirectTo = window.location.origin + window.location.pathname;
    const { error } = await sb.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo }
    });
    if (error) showToast('Sign-in failed: ' + error.message, 'err');
  }

  async function signOut() {
    if (!sb) return;
    await sb.auth.signOut();
    currentUser = null;
    renderHeaderControls();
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

      // Push any local-only items up to cloud so nothing is lost on first sign-in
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
      showToast('Progress synced with your Google account.');
    } catch (err) {
      showToast('Could not sync progress: ' + (err.message || err), 'err');
    }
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
    } catch (_) { /* silent fallback to localStorage */ }
  }

  // Hook existing rate/star buttons so signed-in users sync transparently
  document.addEventListener('click', e => {
    const btn = e.target.closest && e.target.closest('[data-sa]');
    if (!btn) return;
    const qid = btn.dataset.id;
    if (qid && currentUser) setTimeout(() => pushProgressItem(qid), 0);
  }, false);

  // ---------- 3. On-Demand Instant Search Panel ----------
  function renderSearchPanel() {
    const app = document.getElementById('app');
    if (!app) return;
    let panel = document.getElementById('sbSearchPanel');
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      if (panel) panel.remove();
      return;
    }
    if (!panel) {
      panel = document.createElement('section');
      panel.id = 'sbSearchPanel';
      panel.className = 'sb-search-panel';
      app.prepend(panel);
    }

    // Match subjects
    const mSubs = getSubjectList().filter(s =>
      (s.code + ' ' + s.name).toLowerCase().includes(q)
    );
    // Match notes
    const mNotes = notes.filter(n =>
      (n.title + ' ' + (n.description || '') + ' ' + n.subject_code + ' ' + n.subject_name + ' module ' + n.module_no).toLowerCase().includes(q)
    );
    // Match chemistry lab videos
    const mVids = CHEM_LAB_VIDEOS.filter(v =>
      ('bcsche112 chemistry lab video expt ' + v.no + ' ' + v.title).toLowerCase().includes(q)
    );
    // Match questions across all cycles
    const mQs = [];
    if (typeof DATA !== 'undefined') {
      for (const [ck, cyc] of Object.entries(DATA)) {
        for (const s of (cyc.subjects || [])) {
          for (const m of (s.modules || [])) {
            for (const x of (m.questions || [])) {
              const hay = (x.text + ' ' + (x.topic || '') + ' ' + s.code + ' ' + s.name + ' module ' + m.moduleNo + ' ' + (m.title || '')).toLowerCase();
              if (hay.includes(q)) {
                mQs.push({ ck, s, m, x });
              }
            }
          }
        }
      }
    }

    const total = mSubs.length + mNotes.length + mVids.length + mQs.length;
    panel.innerHTML = `
      <div class="sb-sp-head">
        <div>
          <span class="sb-eyebrow">Instant Search</span>
          <h3>${total} result${total === 1 ? '' : 's'} for &ldquo;${h(searchQuery.trim())}&rdquo;</h3>
        </div>
        <button type="button" class="b sb-btn-sm" id="sbCloseSearch">Close</button>
      </div>
      ${total === 0 ? `<p class="mute" style="margin:12px 0 4px">No matching subjects, modules, questions, notes, or lab videos found.</p>` : ''}
      ${mSubs.length ? `<div class="sb-sp-sec"><h4>Subjects (${mSubs.length})</h4><div class="sb-chip-row">${mSubs.map(s => `<button type="button" class="sb-subj-pill" data-sb-jump="${h(s.id)}"><b>${h(s.code)}</b> ${h(s.name)}</button>`).join('')}</div></div>` : ''}
      ${mNotes.length ? `<div class="sb-sp-sec"><h4>Study Notes &amp; Files (${mNotes.length})</h4><div class="sb-note-grid">${mNotes.slice(0, 12).map(noteCardHtml).join('')}</div></div>` : ''}
      ${mVids.length ? `<div class="sb-sp-sec"><h4>Chemistry Lab Videos — BCSCHE112 (${mVids.length})</h4><div class="sb-vid-grid">${mVids.map(videoRowHtml).join('')}</div></div>` : ''}
      ${mQs.length ? `<div class="sb-sp-sec"><h4>Questions (${mQs.length}${mQs.length > 15 ? ' · showing top 15' : ''})</h4><div class="sb-q-list">${mQs.slice(0, 15).map(({ ck, s, m, x }) => `
        <button type="button" class="sb-q-hit" data-sb-qcyc="${h(ck)}" data-sb-qsub="${h(s.id)}" data-sb-qmod="${h(m.moduleNo)}">
          <div class="sb-q-meta"><span>${h(s.code)}</span><span>·</span><span>${m.isProg ? h(m.title) : 'Module ' + h(m.moduleNo)}</span>${Number(x.marks) > 0 ? `<span class="sb-badge">${h(x.marks)}M</span>` : ''}</div>
          <div class="sb-q-txt">${h(x.text.length > 180 ? x.text.slice(0, 180) + '…' : x.text)}</div>
        </button>`).join('')}</div></div>` : ''}
    `;

    panel.querySelector('#sbCloseSearch')?.addEventListener('click', () => {
      searchQuery = '';
      renderHeaderControls();
      renderSearchPanel();
    });
    panel.querySelectorAll('[data-sb-jump]').forEach(btn => {
      btn.onclick = () => {
        const sid = btn.dataset.sbJump;
        if (!sid) return;
        for (const [ck, cyc] of Object.entries(DATA)) {
          if (cyc.subjects.some(s => s.id === sid)) {
            st.cy = ck; st.subj = sid; st.mod = ''; st.fixed = false; st.q = '';
            searchQuery = ''; renderHeaderControls(); render(); window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
        }
      };
    });
    panel.querySelectorAll('[data-sb-qsub]').forEach(btn => {
      btn.onclick = () => {
        st.cy = btn.dataset.sbQcyc;
        st.subj = btn.dataset.sbQsub;
        st.mod = btn.dataset.sbQmod;
        st.fixed = false;
        st.exam = '';
        st.q = searchQuery.trim();
        searchQuery = '';
        renderHeaderControls();
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
    });
  }

  // ---------- 4. Notes Library & Chemistry Lab Videos Renderers ----------
  function noteCardHtml(n) {
    const k = kindOf(n.file_path);
    const dlUrl = n.file_url + (n.file_url.includes('?') ? '&' : '?') + 'download=' + encodeURIComponent((n.file_path || 'note').split('/').pop());
    return `<article class="sb-note-card">
      <div class="sb-note-ico sb-ico-${k.key}">${ICONS[k.key] || ICONS.pdf}<span class="sb-ext">${k.label}</span></div>
      <div class="sb-note-body">
        <div class="sb-note-meta">
          <span class="sb-tag">${h(n.subject_code)}</span>
          <span class="sb-tag sb-tag-m">Module ${h(n.module_no)}</span>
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

  function chemLabSectionHtml() {
    return `<section class="sb-section sb-chem-lab" id="sbChemLab">
      <div class="sb-sec-head">
        <div>
          <span class="sb-eyebrow">BCSCHE112 · Laboratory</span>
          <h2 class="sb-sec-title">BIET Chemistry Lab Videos (Expts 01–08)</h2>
          <p class="mute sb-sec-sub">Open directly on Google Drive — no sign-in required.</p>
        </div>
        <a class="b sb-btn-sm" href="${h(CHEM_LAB_FOLDER)}" target="_blank" rel="noopener">${ICONS.ext}<span>Open Drive Folder</span></a>
      </div>
      <div class="sb-vid-grid">${CHEM_LAB_VIDEOS.map(videoRowHtml).join('')}</div>
    </section>`;
  }

  function notesLibrarySectionHtml(scopedCode) {
    const allCodes = [...new Set(notes.map(n => n.subject_code))].sort();
    const filterCode = scopedCode || activeSubjFilter;
    const filtered = filterCode ? notes.filter(n => n.subject_code === filterCode) : notes;

    // Group by subject_code -> module_no
    const groups = new Map();
    filtered.forEach(n => {
      const gKey = n.subject_code;
      if (!groups.has(gKey)) groups.set(gKey, { code: n.subject_code, name: n.subject_name, mods: new Map() });
      const modMap = groups.get(gKey).mods;
      if (!modMap.has(n.module_no)) modMap.set(n.module_no, []);
      modMap.get(n.module_no).push(n);
    });

    const filterChips = !scopedCode && allCodes.length > 1
      ? `<div class="sb-filter-row" role="tablist" aria-label="Filter notes by subject">
          <button type="button" class="sb-chip${!activeSubjFilter ? ' on' : ''}" data-sb-f="">All (${notes.length})</button>
          ${allCodes.map(c => `<button type="button" class="sb-chip${activeSubjFilter === c ? ' on' : ''}" data-sb-f="${h(c)}">${h(c)} (${notes.filter(x => x.subject_code === c).length})</button>`).join('')}
        </div>`
      : '';

    let content = '';
    if (!notesLoaded) {
      content = `<p class="mute" style="margin:12px 0">Loading live notes library from Supabase...</p>`;
    } else if (notesError) {
      content = `<p class="sb-err">Could not load live notes: ${h(notesError)}</p>`;
    } else if (!filtered.length) {
      content = `<p class="mute" style="margin:12px 0">${scopedCode ? 'No uploaded notes yet for ' + h(scopedCode) + '.' : 'No study notes found.'}</p>`;
    } else {
      content = [...groups.values()].map(g => {
        const modBlocks = [...g.mods.entries()].sort((a, b) => a[0] - b[0]).map(([mno, list]) => `
          <div class="sb-mod-grp">
            <h4 class="sb-mod-h">Module ${h(mno)} <span class="mute">(${list.length})</span></h4>
            <div class="sb-note-grid">${list.map(noteCardHtml).join('')}</div>
          </div>
        `).join('');
        return `<div class="sb-subj-grp">
          ${!scopedCode ? `<div class="sb-subj-h"><span class="sb-tag">${h(g.code)}</span><h3>${h(g.name)}</h3></div>` : ''}
          ${modBlocks}
        </div>`;
      }).join('');
    }

    return `<section class="sb-section" id="sbNotesLib">
      <div class="sb-sec-head">
        <div>
          <span class="sb-eyebrow">Open Access · Live Library</span>
          <h2 class="sb-sec-title">${scopedCode ? h(scopedCode) + ' Notes & Downloads' : 'Notes & Resources Library'}</h2>
          <p class="mute sb-sec-sub">${notesLoaded && !notesError ? filtered.length + ' file' + (filtered.length === 1 ? '' : 's') + ' available · 100% open without login' : 'PDFs, slides, DOCX notes, and question sheets stored on Supabase Storage.'}</p>
        </div>
        ${isAdmin() ? `<button type="button" class="b p sb-btn-sm" id="sbInlineUpload">${ICONS.upload}<span>+ Upload Note / PDF</span></button>` : ''}
      </div>
      ${filterChips}
      ${content}
    </section>`;
  }

  function renderPanels() {
    const app = document.getElementById('app');
    if (!app) return;
    // Remove previous injected panels to avoid duplication
    app.querySelectorAll('#sbNotesLib, #sbChemLab').forEach(el => el.remove());

    const curSubj = (typeof st !== 'undefined' && st.subj) ? st.subj : null;
    const curCode = subjCodeForId(curSubj);

    if (curSubj) {
      // Subject view: show Chemistry Lab Videos for chem1, and subject-scoped notes library if applicable
      if (curCode === 'BCSCHE112') {
        app.insertAdjacentHTML('beforeend', chemLabSectionHtml());
      }
      if (curCode && notes.some(n => n.subject_code === curCode)) {
        app.insertAdjacentHTML('beforeend', notesLibrarySectionHtml(curCode));
      }
    } else {
      // Dashboard view: show full live Notes Library + Chemistry Lab Videos
      app.insertAdjacentHTML('beforeend', notesLibrarySectionHtml(''));
      app.insertAdjacentHTML('beforeend', chemLabSectionHtml());
    }

    app.querySelectorAll('[data-sb-f]').forEach(btn => {
      btn.onclick = () => { activeSubjFilter = btn.dataset.sbF; renderPanels(); };
    });
    const iu = app.querySelector('#sbInlineUpload');
    if (iu) iu.onclick = openAdminUpload;

    renderSearchPanel();
  }

  // ---------- 5. Admin-Only Live Upload Modal ----------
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
        <div class="sb-sec-head" style="margin-bottom:14px">
          <div>
            <span class="sb-eyebrow">Admin Upload</span>
            <h2 id="sbUplTitle" style="margin:2px 0 0;font-size:20px">Upload Note / PDF</h2>
          </div>
          <button type="button" class="b ic" id="sbUplClose" aria-label="Close">&times;</button>
        </div>
        <form id="sbUplForm" class="sb-form">
          <div class="sb-form-row">
            <label>Subject
              <select class="b" id="sbUplSubj" required></select>
            </label>
            <label>Module
              <select class="b" id="sbUplMod" required>
                <option value="1">Module 1</option>
                <option value="2">Module 2</option>
                <option value="3">Module 3</option>
                <option value="4">Module 4</option>
                <option value="5">Module 5</option>
                <option value="6">Module 6</option>
              </select>
            </label>
          </div>
          <label>Title
            <input class="b" id="sbUplName" type="text" placeholder="e.g. Module 2 — Vector Calculus Notes" required>
          </label>
          <label>Description (optional)
            <input class="b" id="sbUplDesc" type="text" placeholder="Brief note about what's inside">
          </label>
          <label>File (PDF, PPTX, DOCX, JPG, PNG, WebP)
            <input class="b" id="sbUplFile" type="file" accept=".pdf,.pptx,.ppt,.docx,.doc,.jpg,.jpeg,.png,.webp" required>
          </label>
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
    const subsList = getSubjectList();
    sel.innerHTML = subsList.map(s => `<option value="${h(s.code)}" data-name="${h(s.name)}">${h(s.code)} — ${h(s.name)}</option>`).join('');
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
      const { error: upErr } = await sb.storage
        .from('study-pdfs')
        .upload(file_path, file, { upsert: true, contentType: file.type || 'application/octet-stream' });
      if (upErr) throw upErr;

      const { data: urlData } = sb.storage.from('study-pdfs').getPublicUrl(file_path);
      const file_url = urlData.publicUrl;

      const { error: dbErr } = await sb.from('study_notes').upsert({
        subject_code,
        subject_name,
        module_no,
        title,
        description,
        file_path,
        file_url,
        file_size_bytes: file.size,
        uploaded_by: currentUser.id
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

  // ---------- 6. Wrap render() & Boot ----------
  function hookRender() {
    if (typeof window.render === 'function' && !window.render.__sbHooked) {
      const orig = window.render;
      const wrapped = function () {
        const r = orig.apply(this, arguments);
        renderPanels();
        return r;
      };
      wrapped.__sbHooked = true;
      window.render = wrapped;
    }
  }

  async function init() {
    renderHeaderControls();
    hookRender();
    renderPanels();
    await loadNotes();

    if (sb) {
      const { data } = await sb.auth.getSession();
      if (data && data.session && data.session.user) {
        currentUser = data.session.user;
        renderHeaderControls();
        renderPanels();
        syncProgressFromCloud();
      }
      sb.auth.onAuthStateChange((event, session) => {
        const prev = currentUser && currentUser.id;
        currentUser = session ? session.user : null;
        renderHeaderControls();
        renderPanels();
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
