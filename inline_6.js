
  (() => {
    "use strict";
    // Supabase Project URL + Publishable (public) key only. Never place service_role/secret keys here.
    const SUPABASE_URL = "https://yucrrkccmqtokisupiun.supabase.co";
    const SUPABASE_KEY = "sb_publishable_QTXYn2BZugCR2d6M2ERBOQ_zeSQHjUo";

    const $ = (id) => document.getElementById(id);
    const form = $("authForm"), f = form.elements;
    const msg = (t) => { $("auMsg").textContent = String(t || ""); };
    const authGate = $("authGate");
    const STORAGE_KEY = "sigma_fm_v5_progress";
    const OWNER = "sigma_progress_owner";
    const ADMIN_EMAIL = "sherifmhsalama@gmail.com";
    const nativeSet = Storage.prototype.setItem;
    let db = null, user = null, mode = "login", recovering = false, pendingUser = null, timer = null;
    let busy = false, enteringUserId = null, saveInFlight = null;

    const MODES = {
      login:   { title: "تسجيل الدخول", intro: "سجّل الدخول لفتح الدروس والفيديوهات والملفات والحاسبات.", btn: "دخول", show: ["email", "password"] },
      signup:  { title: "إنشاء حساب", intro: "تسجيل لأول مرة. اختر كلمة مرور من 8 أحرف على الأقل.", btn: "إنشاء الحساب", show: ["profile", "email", "password", "confirm"] },
      forgot:  { title: "تعيين كلمة المرور", intro: "نرسل إلى بريدك رابطاً لتعيين كلمة مرور. حسابك وتقدمك محفوظان.", btn: "إرسال الرابط", show: ["email"] },
      newpass: { title: "كلمة مرور جديدة", intro: "أدخل كلمة المرور الجديدة وأكدها.", btn: "حفظ كلمة المرور", show: ["password", "confirm"] },
      profile: { title: "استكمال البيانات", intro: "أكمل بياناتك لفتح المحتوى.", btn: "حفظ ومتابعة", show: ["profile"] }
    };
    function setMode(next) {
      mode = next;
      const m = MODES[next];
      $("authTitle").textContent = m.title;
      $("auIntro").textContent = m.intro;
      $("auBtn").textContent = m.btn;
      $("auProfile").hidden = !m.show.includes("profile");
      ["email", "password", "confirm"].forEach((n) => { f[n].hidden = !m.show.includes(n); });
      f.password.value = f.confirm.value = "";
      f.password.autocomplete = next === "login" ? "current-password" : "new-password";
      $("auSwitch").hidden = next === "newpass" || next === "profile";
      $("auSwitch").textContent = next === "login" ? "ليس لديك حساب؟ أنشئ حساباً" : "لديك حساب؟ سجّل الدخول";
      $("auForgot").hidden = next !== "login" && next !== "signup";
      msg("");
    }
    const openGate = () => { authGate.style.display = "block"; };
    const closeGate = () => { authGate.style.display = "none"; };

    // Guests can browse sections and topic titles; these actions require an account.
    const PROTECTED = [
      ".watch-btn", ".video-chip", ".video-thumb", ".video-watch-btn", ".lesson-chk",
      ".lesson-diagram-img", ".zoom-pill-btn", ".pro-card", ".calc-link-chip", ".topic-link-chip",
      ".lesson-link-chip", ".calc-run-btn", ".pdf-btn", ".topic-file-link", "#calcSelect",
      "a[download]", 'a[href*=".pdf" i]', 'a[href*=".mp4" i]',
      ...["markModuleDone", "openVideoModal", "selectCalc", "openDiagramLightbox", "goToLesson",
          "jumpToCalc", "jumpToTopic", "downloadWorkshopPDF", "printMepChecklist", "slaExport"]
        .map((n) => '[onclick*="' + n + '("]')
    ].join(",");
    const guard = (e) => {
      if (user || !e.target.closest || e.target.closest("#authGate")) return;
      if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
      if (!e.target.closest(PROTECTED)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (mode !== "newpass" && mode !== "profile") setMode(mode);
      openGate();
    };
    ["click", "auxclick", "change", "keydown", "contextmenu"].forEach((t) => window.addEventListener(t, guard, true));

    // Lesson plates for the FM and elevator modules are fetched only after authentication.
    function unlockProtectedModuleImages() {
      window.sigmaFmElevatorUnlocked = true;
      document.querySelectorAll("img[data-auth-src]").forEach((img) => {
        if (!img.getAttribute("src")) {
          img.setAttribute("src", img.getAttribute("data-auth-src"));
          img.removeAttribute("data-auth-src");
        }
      });
    }
    setMode("login");
    $("loginBtn").onclick = () => { setMode("login"); openGate(); };
    $("auClose").onclick = closeGate;
    $("auSwitch").onclick = () => setMode(mode === "login" ? "signup" : "login");
    $("auForgot").onclick = () => setMode("forgot");

    // Read the email link type before Supabase consumes the URL.
    const linkHash = location.hash;
    const REDIRECT = location.origin + location.pathname;

    if (!SUPABASE_URL || !SUPABASE_KEY) {
      msg("لم يتم إعداد الاتصال بخدمة الحسابات. يرجى التواصل مع إدارة الأكاديمية.");
      $("auBtn").disabled = true;
      return;
    }
    if (!window.supabase || typeof window.supabase.createClient !== "function") {
      msg("تعذر تحميل خدمة تسجيل الدخول. تحقق من الاتصال بالإنترنت ثم أعد المحاولة.");
      $("auBtn").disabled = true;
      return;
    }

    try {
      db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
    } catch (e) {
      msg("تعذر تهيئة خدمة الحسابات. أعد تحميل الصفحة أو تواصل مع الإدارة.");
      $("auBtn").disabled = true;
      return;
    }

    const el = (tag, text, parent, css) => {
      const n = document.createElement(tag);
      n.textContent = text;
      if (css) n.style.cssText = css;
      parent.appendChild(n);
      return n;
    };
    const pct = (p, lessons) => lessons.length
      ? Math.round((lessons.filter((l) => p && p[l.code]).length / lessons.length) * 100) : 0;
    const bar = (label, value, parent) => {
      const safeValue = Math.max(0, Math.min(100, Number(value) || 0));
      el("div", label + " — " + safeValue + "%", parent, "font-size:13px;margin-top:8px");
      const track = el("div", "", parent, "height:6px;background:#2b325c;border-radius:4px;overflow:hidden");
      el("div", "", track, "height:6px;border-radius:4px;background:#0ea5e9;width:" + safeValue + "%");
    };
    const normalizeEmail = (value) => String(value || "").trim().toLowerCase()
      .replace(/[\s"'\u061C\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, "");
    const isProgressObject = (value) => value && typeof value === "object" && !Array.isArray(value);

    async function openDash() {
      if (!user || !user.email || user.email.toLowerCase() !== ADMIN_EMAIL) {
        $("dashBody").textContent = "غير مصرح لك بفتح لوحة المتابعة.";
        $("dash").style.display = "block";
        return;
      }
      const body = $("dashBody");
      $("dash").style.display = "block";
      body.textContent = "جارٍ التحميل...";
      const { data, error } = await db.from("profiles")
        .select("full_name,email,job_title,progress")
        .order("full_name");
      if (error) {
        body.textContent = "تعذر التحميل. تحقق من سياسة صلاحيات المسؤول (RLS) في Supabase.";
        return;
      }
      body.textContent = "";
      const rows = Array.isArray(data) ? data : [];
      const all = MODULES.flatMap((m) => m.lessons);
      const avg = (lessons) => rows.length
        ? Math.round(rows.reduce((n, r) => n + pct(r.progress || {}, lessons), 0) / rows.length) : 0;
      el("p", "عدد المتدربين: " + rows.length + " • متوسط الإنجاز: " + avg(all) + "%", body);
      const card = "background:#141830;border:1px solid #2b325c;border-radius:12px;padding:12px;margin-bottom:10px";
      const topics = el("details", "", body, card);
      el("summary", "متوسط التقدم في كل موضوع", topics);
      MODULES.forEach((m) => bar(m.titleAr + " (" + m.lessons.length + " درس)", avg(m.lessons), topics));
      el("h3", "المتدربون", body);
      rows.forEach((r) => {
        const box = el("details", "", body, card);
        el("summary", (r.full_name || r.email || "متدرب") + " — " + pct(r.progress || {}, all) + "%", box);
        el("div", [r.job_title, r.email].filter(Boolean).join(" • "), box, "font-size:12px;color:#9aa4c7");
        MODULES.forEach((m) => bar(m.titleAr, pct(r.progress || {}, m.lessons), box));
      });
    }
    $("dashBtn").onclick = openDash;
    $("dashClose").onclick = () => { $("dash").style.display = "none"; };

    const showProgress = () => {
      const total = MODULES.reduce((n, m) => n + m.lessons.length, 0);
      const done = MODULES.reduce((n, m) => n + m.lessons.filter((l) => completedLessons[l.code]).length, 0);
      const percent = total ? Math.round((done / total) * 100) : 0;
      $("userInfo").textContent = (user ? user.email : "") + " — نسبة الإنجاز " + percent + "%";
      return percent;
    };

    // The account (cloud) is the source of truth. This device only queues the lessons
    // changed here, so an old tab or a second phone cannot overwrite newer progress.
    let base = {}, chain = Promise.resolve();
    const pendingKey = (id) => "sigma_pending_" + id;
    const readPending = (id) => {
      try { return JSON.parse(localStorage.getItem(pendingKey(id))) || {}; } catch (e) { return {}; }
    };
    const writePending = (id, p) => nativeSet.call(localStorage, pendingKey(id), JSON.stringify(p));
    const percentOf = (done) => {
      const all = MODULES.flatMap((m) => m.lessons);
      return all.length ? Math.round(all.filter((l) => done[l.code]).length / all.length * 100) : 0;
    };

    async function sync(u) {
      const sent = readPending(u.id);
      const { data, error } = await db.from("profiles").select("progress").eq("id", u.id).single();
      if (error) throw error;
      const merged = { ...(isProgressObject(data.progress) ? data.progress : {}), ...sent };
      if (Object.keys(sent).length) {
        const res = await db.from("profiles")
          .update({ progress: merged, percent: percentOf(merged) }).eq("id", u.id);
        if (res.error) throw res.error;
      }
      const left = readPending(u.id);
      Object.keys(sent).forEach((c) => { if (left[c] === sent[c]) delete left[c]; });
      writePending(u.id, left);
      if (!user || user.id !== u.id) return;
      const view = { ...merged, ...left };
      const differs = MODULES.some((m) => m.lessons.some((l) => !!view[l.code] !== !!completedLessons[l.code]));
      completedLessons = view;
      base = { ...view };
      nativeSet.call(localStorage, STORAGE_KEY, JSON.stringify(view));
      if (differs) {
        renderCourses();
        renderOverviewCards("hard", "hardOverviewGrid");
        renderOverviewCards("soft", "softOverviewGrid");
      }
      showProgress();
    }

    function save() {
      if (!user || !db) return Promise.resolve(true);
      const u = user;
      const run = chain.then(() => sync(u)).then(() => true, () => {
        $("userInfo").textContent = u.email + " — تعذر حفظ التقدم. احتفظنا بالنسخة المحلية.";
        return false;
      });
      chain = run;
      return run;
    }

    Storage.prototype.setItem = function (k, v) {
      nativeSet.call(this, k, v);
      if (this === localStorage && k === STORAGE_KEY && user) {
        const next = JSON.parse(v), changed = readPending(user.id);
        Object.keys({ ...base, ...next }).forEach((c) => { if (!!base[c] !== !!next[c]) changed[c] = !!next[c]; });
        base = { ...next };
        writePending(user.id, changed);
        clearTimeout(timer);
        timer = setTimeout(() => { save(); }, 900);
      }
    };
    document.addEventListener("visibilitychange", () => { if (!document.hidden) save(); });

    async function enter(u) {
      if (!u || !u.id || enteringUserId === u.id || (user && user.id === u.id)) return;
      enteringUserId = u.id;
      msg("جارٍ تحميل بيانات حسابك...");
      try {
        let { data: row, error } = await db.from("profiles")
          .select("id,email,full_name,job_title,progress,percent")
          .eq("id", u.id).maybeSingle();
        if (error) {
          msg("تعذر تحميل ملف المتدرب. راجع إعدادات جدول profiles وسياسات RLS في Supabase.");
          return;
        }
        if (!row) {
          const d = u.user_metadata || {};
          if (!d.full_name || !d.job_title) {
            pendingUser = u;
            setMode("profile");
            openGate();
            return;
          }
          const candidate = {
            id: u.id, email: u.email, full_name: d.full_name,
            job_title: d.job_title, progress: {}, percent: 0
          };
          const ins = await db.from("profiles").insert(candidate).select().single();
          if (ins.error) {
            msg("تعذر إنشاء ملف المتدرب. تحقق من سياسات INSERT في Supabase.");
            return;
          }
          row = ins.data;
        }

        // Never import progress from a different account on this browser.
        const ownerId = localStorage.getItem(OWNER);
        const remote = isProgressObject(row.progress) ? row.progress : {};
        const pending = readPending(u.id);
        const SYNCED = "sigma_synced_" + u.id;
        // Once per device: keep lessons saved only on this device by the previous version.
        if (!localStorage.getItem(SYNCED) && (!ownerId || ownerId === u.id) && isProgressObject(completedLessons)) {
          Object.keys(completedLessons).forEach((c) => { if (completedLessons[c] && !(c in remote)) pending[c] = true; });
        }
        writePending(u.id, pending);
        nativeSet.call(localStorage, SYNCED, "1");
        completedLessons = { ...remote, ...pending };
        base = { ...completedLessons };
        user = u;
        window.sigmaFmElevatorUnlocked = true;
        nativeSet.call(localStorage, OWNER, u.id);
        nativeSet.call(localStorage, STORAGE_KEY, JSON.stringify(completedLessons));
        renderAll();
        // Apply protected image URLs after the course renderer has recreated the lesson DOM.
        unlockProtectedModuleImages();
        closeGate();
        $("loginBtn").style.display = "none";
        $("userBar").style.display = "block";
        $("dashBtn").style.display = u.email && u.email.toLowerCase() === ADMIN_EMAIL ? "inline-block" : "none";
        showProgress();

        await save();
      } catch (e) {
        msg("حدث خطأ أثناء تحميل الحساب. أعد المحاولة بعد التحقق من الاتصال.");
      } finally {
        enteringUserId = null;
      }
    }

    const cleanName = () => f.full_name.value.trim().replace(/\s+/g, " ");
    function problem() {
      const show = MODES[mode].show;
      if (show.includes("profile")) {
        if (cleanName().split(" ").filter(Boolean).length < 3) return "يرجى إدخال الاسم الثلاثي على الأقل.";
        if (!f.job_title.value.trim()) return "يرجى إدخال المسمى الوظيفي.";
      }
      if (show.includes("email") && (!f.email.value || !f.email.checkValidity())) return "أدخل بريداً إلكترونياً صحيحاً.";
      if (show.includes("password") && !f.password.value) return "أدخل كلمة المرور.";
      if (show.includes("confirm")) {
        if (f.password.value.length < 8) return "كلمة المرور 8 أحرف على الأقل.";
        if (f.password.value !== f.confirm.value) return "كلمتا المرور غير متطابقتين.";
      }
      return "";
    }
    f.email.oninput = () => {
      const clean = normalizeEmail(f.email.value);
      if (clean !== f.email.value) f.email.value = clean;
    };

    form.onsubmit = async (e) => {
      e.preventDefault();
      if (busy || !db) return;
      const bad = problem();
      if (bad) { msg(bad); return; }
      busy = true;
      $("auBtn").disabled = true;
      msg("لحظة من فضلك...");
      const email = normalizeEmail(f.email.value), password = f.password.value;
      const profile = { full_name: cleanName(), job_title: f.job_title.value.trim() };
      try {
        if (mode === "login") {
          const { data, error } = await db.auth.signInWithPassword({ email, password });
          if (error) {
            console.warn("Sigma sign-in rejected:", error);
            msg(/not confirmed/i.test(error.message)
              ? "أكّد بريدك أولاً من الرسالة المرسلة إليك."
              : (/invalid api key|apikey/i.test(error.message)
                ? "مفتاح الاتصال بخدمة الحسابات غير مقبول. راجع إعدادات Supabase."
                : "تعذر تسجيل الدخول: " + (error.message || "تحقق من البريد وكلمة المرور.") ));
          } else await enter(data.user);
        } else if (mode === "signup") {
          const { data, error } = await db.auth.signUp({ email, password, options: { data: profile, emailRedirectTo: REDIRECT } });
          if (error) {
            console.warn("Sigma sign-up rejected:", error);
            msg("تعذر إنشاء الحساب: " + (error.message || "حاول مرة أخرى."));
          }
          else if (data.session) await enter(data.user);
          else if (data.user && data.user.identities && !data.user.identities.length) {
            setMode("forgot");
            msg("هذا البريد مسجل بالفعل. أرسل رابط تعيين كلمة المرور.");
          } else {
            setMode("login");
            msg("أرسلنا رابط التأكيد إلى بريدك. افتحه ثم سجّل الدخول.");
          }
        } else if (mode === "forgot") {
          const { error } = await db.auth.resetPasswordForEmail(email, { redirectTo: REDIRECT });
          msg(error ? "تعذر إرسال الرابط الآن. حاول بعد قليل."
                    : "إن كان البريد مسجلاً فسيصلك رابط تعيين كلمة المرور.");
        } else if (mode === "newpass") {
          const { data, error } = await db.auth.updateUser({ password });
          if (error) msg("تعذر الحفظ. اختر كلمة مرور مختلفة، أو اطلب رابطاً جديداً.");
          else { recovering = false; setMode("login"); await enter(data.user); }
        } else if (mode === "profile") {
          const { data, error } = await db.auth.updateUser({ data: profile });
          if (error) msg("تعذر حفظ البيانات. حاول مرة أخرى.");
          else { pendingUser = null; await enter(data.user); }
        }
      } catch (err) {
        console.error("Sigma auth operation failed:", err);
        const detail = err && err.message ? String(err.message) : "";
        msg(detail
          ? "تعذر إكمال العملية: " + detail + " — تحقق من الاتصال وإعدادات Supabase ثم حاول مرة أخرى."
          : "تعذر إكمال العملية بسبب مشكلة اتصال. تحقق من الإنترنت ثم حاول مرة أخرى.");
      } finally {
        busy = false;
        $("auBtn").disabled = false;
      }
    };

    $("logoutBtn").onclick = async () => {
      if (busy) return;
      busy = true;
      $("logoutBtn").disabled = true;
      clearTimeout(timer);
      try {
        let saved = await save();
        if (saved && Object.keys(readPending(user.id)).length) saved = await save();
        if (!saved) {
          $("userInfo").textContent = (user ? user.email : "") + " — تعذرت مزامنة التقدم؛ لم يتم تسجيل الخروج حفاظاً على بياناتك.";
          return;
        }
        const { error } = await db.auth.signOut();
        if (error) {
          $("userInfo").textContent += " — تعذر تسجيل الخروج. حاول مرة أخرى.";
          return;
        }
        user = null;
        // Progress is saved in the account, so guests on this device should not see it.
        localStorage.removeItem(STORAGE_KEY);
        // Keep the owner marker: the next account on this browser must not inherit this user's local progress.
        location.reload();
      } catch (e) {
        $("userInfo").textContent += " — تعذر تسجيل الخروج بسبب الاتصال.";
      } finally {
        busy = false;
        $("logoutBtn").disabled = false;
      }
    };

    // Keep the UI synchronized with Supabase session changes. The callback does not await network work.
    function startRecovery() {
      recovering = true;
      setMode("newpass");
      openGate();
    }
    db.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        startRecovery();
      } else if (session && session.user) {
        if (!recovering && !pendingUser) setTimeout(() => { enter(session.user); }, 0);
      } else if (event === "SIGNED_OUT") {
        user = null;
        $("userBar").style.display = "none";
        $("loginBtn").style.display = "block";
      }
    });
    if (/type=recovery/.test(linkHash)) recovering = true;

    db.auth.getSession().then(({ data, error }) => {
      if (error) { msg("تعذر التحقق من الجلسة. أعد تحميل الصفحة."); return; }
      const u = data && data.session && data.session.user;
      if (u && recovering) startRecovery();
      else if (u) enter(u);
      else if (/error_code=|error_description=/.test(linkHash)) {
        recovering = false;
        setMode("forgot");
        msg("انتهت صلاحية الرابط أو استُخدم من قبل. اطلب رابطاً جديداً.");
        openGate();
      }
    }).catch(() => msg("تعذر الاتصال بخدمة الحسابات. تحقق من الإنترنت."));
  })();
  