/* =====================================================================
   Sigma FM Academy — Integrated Educational Videos Library
   Files : vedio_1.mp4 … vedio_16.mp4  (same folder as index.html)
   Each video is explicitly linked to lesson codes from the MODULES
   array in index.html (field: lessons).
   ===================================================================== */
(function () {
  "use strict";

  var VIDEO_BASE = "./";

  var INTEGRATED_VIDEOS = [
    {
      id: "vid-01", n: 1, cat: "hvac", catAr: "التكييف", catEn: "HVAC",
      titleAr: "إزاي المباني الضخمة بتتنفس وتبرد؟ سر منظومة التكييف المركزي",
      titleEn: "How Large Buildings Breathe & Cool: Central HVAC Secrets",
      descAr: "شرح آلية التكييف المركزي وتوليد التبريد وتوزيع الهواء في المباني الكبيرة.",
      descEn: "Walkthrough of central HVAC cooling, air handling, and distribution in large buildings.",
      file: "vedio_1.mp4", thumb: "./sigma-hard-services.webp",
      topicAr: "التكييف المركزي (HVAC) وموازنة الهواء", topicEn: "Central HVAC & Air Balancing",
      lessons: ["1.01", "1.02", "1.15", "14.7"]
    },
    {
      id: "vid-02", n: 2, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "إزاي الـ RMU بتمنع انقطاع الكهربا؟",
      titleEn: "How RMU Prevents Power Outages",
      descAr: "دور وحدات الربط الحلقي (RMU) في عزل الأعطال والحفاظ على استمرارية التغذية.",
      descEn: "How Ring Main Units (RMU) isolate faults and maintain power continuity.",
      file: "vedio_2.mp4", thumb: "./sigma-courses.webp",
      topicAr: "رحلة الكهرباء والشبكات والمحطات الفرعية", topicEn: "Power Networks & Substations",
      lessons: ["2.01", "2.06", "2.24"]
    },
    {
      id: "vid-03", n: 3, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "إزاي بننقل وبنحمي شبكة الجهد المتوسط",
      titleEn: "How Medium Voltage Networks Are Transmitted & Protected",
      descAr: "مكونات شبكة الجهد المتوسط والتحويل إلى الجهد المنخفض وأنظمة الحماية والتأريض.",
      descEn: "Medium-voltage distribution, step-down transformation, protection, and grounding.",
      file: "vedio_3.mp4", thumb: "./sigma-hard-services.webp",
      topicAr: "رحلة الكهرباء والجهد المتوسط والحماية والتأريض", topicEn: "MV Networks, Protection & Earthing",
      lessons: ["2.06", "2.24", "2.25"]
    },
    {
      id: "vid-04", n: 4, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "سر الضغط العالي في شبكات الكهرباء",
      titleEn: "The Secret of High Voltage in Power Grids",
      descAr: "أهمية رفع الجهد لخفض التيار وتقليل فواقد الطاقة أثناء النقل لمسافات بعيدة.",
      descEn: "Why stepping up voltage reduces current and transmission losses over long distances.",
      file: "vedio_4.mp4", thumb: "./sigma-calculators.webp",
      topicAr: "رحلة الكهرباء ونقل الطاقة بالجهد العالي", topicEn: "High-Voltage Power Transmission",
      lessons: ["2.01", "2.04", "2.06"]
    },
    {
      id: "vid-05", n: 5, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف تختار مقطع الكابل لغذاء حمل بعيد",
      titleEn: "How to Select Cable Cross-Section for a Distant Load",
      descAr: "تنسيق القواطع وحساب مقطع الكابل لمراعاة المسافة والحد من هبوط الجهد.",
      descEn: "Breaker coordination and conductor sizing across long runs to limit voltage drop.",
      file: "vedio_5.mp4", thumb: "./sigma-calculators.webp",
      topicAr: "دليل كابلات الكهرباء وهبوط الجهد وتنسيق القواطع", topicEn: "Cable Sizing, Voltage Drop & Breaker Coordination",
      lessons: ["2.08", "2.18", "2.19"]
    },
    {
      id: "vid-06", n: 6, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف تسافر طاقة المدن دون أن تنصهر الأسلاك؟",
      titleEn: "How City Power Travels Without Melting Wires",
      descAr: "موازنة الجهد والتيار والقدرة عبر خطوط النقل للحفاظ على سلامة الموصلات.",
      descEn: "Balancing voltage, current, and power on transmission lines to prevent overheating.",
      file: "vedio_6.mp4", thumb: "./sigma-courses.webp",
      topicAr: "رحلة الكهرباء والكابلات وسلامة الموصلات", topicEn: "Conductors, Current Rating & Overheating",
      lessons: ["2.01", "2.08", "2.22"]
    },
    {
      id: "vid-07", n: 7, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف تحمي المحرك من فقدان الفازة",
      titleEn: "How to Protect a Motor Against Phase Loss",
      descAr: "مخاطر فقدان إحدى الفازات على المحركات ثلاثية الأطوار ودور مرحل الحماية في الفصل الفوري.",
      descEn: "Single-phasing risks on three-phase motors and rapid protection via phase-loss relays.",
      file: "vedio_7.mp4", thumb: "./sigma-calculators.webp",
      topicAr: "حماية المحركات الكهربائية وأنظمة التحكم", topicEn: "Motor Protection & Control",
      lessons: ["2.19", "2.25", "1.11"]
    },
    {
      id: "vid-08", n: 8, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف يدور المحرك الحثي أحادي الطور؟",
      titleEn: "How a Single-Phase Induction Motor Starts & Rotates",
      descAr: "توليد عزم البدء في المحركات أحادية الطور باستخدام الملفات المساعدة والمكثف.",
      descEn: "Creating starting torque in single-phase motors using auxiliary windings and capacitors.",
      file: "vedio_8.mp4", thumb: "./sigma-courses.webp",
      topicAr: "المحركات الكهربائية والمعدات الدوارة", topicEn: "Electric Motors & Rotating Equipment",
      lessons: ["2.02", "2.04"]
    },
    {
      id: "vid-09", n: 9, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف يدور المحرك الحثي دون تلامس؟",
      titleEn: "How an Induction Motor Rotates Without Contact",
      descAr: "المجال المغناطيسي الدوار والحث الكهرومغناطيسي ومفهوم الانزلاق (Slip) دون احتكاك ميكانيكي.",
      descEn: "Rotating magnetic fields, electromagnetic induction, and slip without sliding contacts.",
      file: "vedio_9.mp4", thumb: "./sigma-hard-services.webp",
      topicAr: "المحركات الحثية والحث الكهرومغناطيسي", topicEn: "Induction Motors & Electromagnetic Induction",
      lessons: ["2.02", "2.03"]
    },
    {
      id: "vid-10", n: 10, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف يعمل معامل القدرة الكهربائي",
      titleEn: "How Electrical Power Factor Works",
      descAr: "القدرة الفعالة والظاهرية والتفاعلية، وتحسين معامل القدرة بلوحات المكثفات لتجنب الغرامات.",
      descEn: "Real, apparent, and reactive power, and capacitor banks for power factor correction.",
      file: "vedio_10.mp4", thumb: "./sigma-calculators.webp",
      topicAr: "تحسين معامل القدرة ولوحات المكثفات", topicEn: "Power Factor Correction & Capacitor Banks",
      lessons: ["2.05", "2.12"]
    },
    {
      id: "vid-11", n: 11, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "مزامنة مصادر الطاقة على التوازي",
      titleEn: "Synchronizing Power Sources in Parallel",
      descAr: "شروط المزامنة الأربع (الجهد، التردد، الطور، ترتيب الأوجه) وتقاسم الأحمال الفعلية والتفاعلية.",
      descEn: "The four synchronization conditions and active/reactive load sharing in parallel operation.",
      file: "vedio_11.mp4", thumb: "./sigma-courses.webp",
      topicAr: "توليد الطاقة ومزامنة المولدات على التوازي", topicEn: "Generation & Parallel Synchronization",
      lessons: ["2.12", "2.24"]
    },
    {
      id: "vid-12", n: 12, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "أسرار غرفة طلمبات الحريق وكيف تعمل معاً",
      titleEn: "Fire Pump Room Secrets & Coordinated Operation",
      descAr: "تنسيق عمل مضخة الجوكي والمضخة الكهربائية الرئيسية ومضخة الديزل للحفاظ على ضغط الشبكة.",
      descEn: "Coordinated operation of jockey, main electric, and diesel fire pumps.",
      file: "vedio_12.mp4", thumb: "./sigma-topics.webp",
      topicAr: "السلامة من الحرائق وغرفة طلمبات الحريق", topicEn: "Fire Safety & Fire Pump Room",
      lessons: ["4.2", "4.14", "14.8"]
    },
    {
      id: "vid-13", n: 13, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "كيف تتحكم لوحة إنذار الحريق في المبنى بأكمله",
      titleEn: "How the Fire Alarm Panel Controls the Whole Building",
      descAr: "منطق السبب والنتيجة (Cause & Effect) لفصل التكييف واستدعاء المصاعد وتشغيل الإخلاء.",
      descEn: "Cause-and-effect sequences for HVAC shutdown, elevator recall, and evacuation.",
      file: "vedio_13.mp4", thumb: "./sigma-topics.webp",
      topicAr: "لوحة إنذار الحريق ومنطق السبب والنتيجة", topicEn: "Fire Alarm Panel & Cause-and-Effect Logic",
      lessons: ["4.1", "4.7", "4.12", "14.8"]
    },
    {
      id: "vid-14", n: 14, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "كيف تواجه المواقف المغلقة كوارث الحريق تلقائياً",
      titleEn: "How Enclosed Parking Garages Handle Fire Automatically",
      descAr: "الكواشف الحرارية المعنونة وسحب الدخان وتضغيط السلالم والرشاشات ومضخات الحريق والصاعد الرطب.",
      descEn: "Addressable heat detectors, smoke exhaust, stairwell pressurization, sprinklers, and standpipes.",
      file: "vedio_14.mp4", thumb: "./sigma-soft-services.webp",
      topicAr: "إدارة الدخان والتهوية والرشاشات في المواقف المغلقة", topicEn: "Smoke Control, Ventilation & Sprinklers in Parking",
      lessons: ["13.2", "4.1", "4.2", "4.6"]
    },
    {
      id: "vid-15", n: 15, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "كيف يواجه إنذار الحريق المعنون الكوارث آلياً",
      titleEn: "How Addressable Fire Alarm Handles Emergencies Automatically",
      descAr: "تحديد موقع الخطر بدقة عبر العناوين الرقمية وتفعيل الاستجابة الآلية في المباني متعددة الطوابق.",
      descEn: "Pinpointing fire locations via digital device addresses and automated emergency response.",
      file: "vedio_15.mp4", thumb: "./sigma-hard-services.webp",
      topicAr: "أنظمة إنذار الحريق المعنونة والاستجابة الآلية", topicEn: "Addressable Fire Alarm & Automated Response",
      lessons: ["4.1", "4.5", "4.9", "14.8"]
    },
    {
      id: "vid-16", n: 16, cat: "bms", catAr: "الأنظمة الذكية", catEn: "Smart Systems",
      titleAr: "كيف تفتح أنظمة الدخول الذكية أبوابها وقت الطوارئ؟",
      titleEn: "How Smart Access Control Unlocks Doors During Emergencies",
      descAr: "ربط التحكم في الدخول (Access Control) بلوحة الحريق لتحرير الأبواب وإغلاق حواجز العزل تلقائياً.",
      descEn: "Integrating access control with fire alarm signals to release egress doors and close fire barriers.",
      file: "vedio_16.mp4", thumb: "./sigma-calculators.webp",
      topicAr: "الأنظمة الذكية وELV والتحكم بالدخول وقت الطوارئ", topicEn: "Smart Systems, ELV & Emergency Access Control",
      lessons: ["8.1", "13.1", "14.8", "4.12"]
    }
  ];

  var activeVideoCat = "all";

  /* ---------- helpers ---------- */
  function lang() {
    try { return (typeof currentLang !== "undefined" && currentLang === "en") ? "en" : "ar"; }
    catch (e) { return "ar"; }
  }
  function esc(t) {
    return String(t == null ? "" : t)
      .replace(/&/g, "&amp;").replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function normalize(t) {
    return String(t == null ? "" : t).toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
  }
  function videoSrc(v) { return encodeURI(VIDEO_BASE + v.file); }
  function findVideo(id) {
    for (var i = 0; i < INTEGRATED_VIDEOS.length; i++) if (INTEGRATED_VIDEOS[i].id === id) return INTEGRATED_VIDEOS[i];
    return null;
  }
  function findLesson(code) {
    try {
      if (typeof MODULES === "undefined") return null;
      for (var i = 0; i < MODULES.length; i++) {
        for (var j = 0; j < MODULES[i].lessons.length; j++) {
          if (MODULES[i].lessons[j].code === code) return { module: MODULES[i], lesson: MODULES[i].lessons[j] };
        }
      }
    } catch (e) { /* MODULES not available */ }
    return null;
  }

  /* ---------- lesson / module linking ---------- */
  function getVideosForLesson(lessonCode) {
    return INTEGRATED_VIDEOS.filter(function (v) { return v.lessons.indexOf(String(lessonCode)) !== -1; });
  }

  function getVideosForModule(mod) {
    if (!mod || !mod.lessons) return [];
    var codes = mod.lessons.map(function (l) { return l.code; });
    return INTEGRATED_VIDEOS.filter(function (v) {
      return v.lessons.some(function (c) { return codes.indexOf(c) !== -1; });
    });
  }

  function chipHTML(v, isAr) {
    var label = isAr ? v.titleAr : v.titleEn;
    return '<button type="button" class="watch-btn video-chip" onclick="openVideoModal(\'' + v.id + '\')" title="' + esc(label) + '">' +
      '▶ vedio_' + v.n + ' — ' + esc(label) + '</button>';
  }

  function getLessonVideosHTML(lessonCode, isAr) {
    var list = getVideosForLesson(lessonCode);
    if (!list.length) return "";
    var heading = isAr ? "🎬 فيديوهات مرتبطة بالدرس:" : "🎬 Related lesson videos:";
    return '<div class="lesson-related-videos"><span class="lesson-related-title">' + heading + '</span>' +
      list.map(function (v) { return chipHTML(v, isAr); }).join("") + '</div>';
  }

  function getModuleVideosHTML(mod, isAr) {
    var list = getVideosForModule(mod);
    if (!list.length) return "";
    var heading = isAr ? "🎬 فيديوهات الموديول (" + list.length + "):" : "🎬 Module videos (" + list.length + "):";
    return '<div class="lesson-related-videos module-related-videos"><span class="lesson-related-title">' + heading + '</span>' +
      list.map(function (v) { return chipHTML(v, isAr); }).join("") + '</div>';
  }

  function lessonChipsHTML(v, isAr, closeFirst) {
    return v.lessons.map(function (code) {
      var hit = findLesson(code);
      var name = hit ? (isAr ? hit.lesson.ar : hit.lesson.en) : code;
      return '<button type="button" class="lesson-link-chip" title="' + esc(name) + '" ' +
        'onclick="' + (closeFirst ? "closeVideoModal(null,true);" : "") + "goToLesson('" + esc(code) + '\')">' +
        '📖 ' + esc(code) + '</button>';
    }).join("");
  }

  /* ---------- library grid ---------- */
  function renderVideos() {
    var isAr = lang() === "ar";
    var grid = document.getElementById("videosGrid");
    var catsEl = document.getElementById("videoCatPills");
    var searchEl = document.getElementById("videoSearchInput");
    if (!grid || !catsEl) return;

    if (searchEl) {
      searchEl.placeholder = isAr ? "ابحث عن فيديو أو نظام أو موضوع أو رقم درس..." : "Search videos, systems, topics or lesson code...";
    }

    var count = function (k) { return k === "all" ? INTEGRATED_VIDEOS.length : INTEGRATED_VIDEOS.filter(function (v) { return v.cat === k; }).length; };
    var categories = [
      { key: "all", ar: "الكل", en: "All" },
      { key: "elec", ar: "الكهرباء", en: "Electrical" },
      { key: "fire", ar: "الحريق والسلامة", en: "Fire & Safety" },
      { key: "hvac", ar: "التكييف", en: "HVAC" },
      { key: "bms", ar: "الأنظمة الذكية", en: "Smart Systems" }
    ];
    catsEl.innerHTML = categories.map(function (c) {
      return '<button type="button" class="vid-cat-btn ' + (activeVideoCat === c.key ? "active" : "") + '" onclick="selectVideoCat(\'' + c.key + '\')">' +
        (isAr ? c.ar : c.en) + ' (' + count(c.key) + ')</button>';
    }).join("");

    var query = normalize(searchEl ? searchEl.value.trim() : "");
    var filtered = INTEGRATED_VIDEOS.filter(function (v) {
      var okCat = activeVideoCat === "all" || v.cat === activeVideoCat;
      if (!okCat) return false;
      if (!query) return true;
      var text = normalize([v.file, "vedio " + v.n, v.titleAr, v.titleEn, v.descAr, v.descEn, v.catAr, v.catEn, v.topicAr, v.topicEn, v.lessons.join(" ")].join(" "));
      return text.indexOf(query) !== -1;
    });

    var badge = document.getElementById("videosCountBadge");
    if (badge) {
      badge.textContent = isAr
        ? filtered.length + " من " + INTEGRATED_VIDEOS.length + " فيديو (vedio_1 – vedio_16)"
        : filtered.length + " of " + INTEGRATED_VIDEOS.length + " Videos (vedio_1 – vedio_16)";
    }

    if (!filtered.length) {
      grid.innerHTML = '<div class="videos-empty">' + (isAr ? "لا توجد فيديوهات مطابقة للبحث." : "No matching videos found.") + '</div>';
      return;
    }

    grid.innerHTML = filtered.map(function (v) {
      var title = isAr ? v.titleAr : v.titleEn;
      var desc = isAr ? v.descAr : v.descEn;
      var catLabel = isAr ? v.catAr : v.catEn;
      var topic = isAr ? v.topicAr : v.topicEn;
      return '' +
        '<article class="video-card">' +
          '<div class="video-thumb" onclick="openVideoModal(\'' + v.id + '\')" role="button" tabindex="0" aria-label="' + esc(title) + '" ' +
            'onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();openVideoModal(\'' + v.id + '\')}">' +
            '<img src="' + encodeURI(v.thumb) + '" alt="' + esc(title) + '" loading="lazy" onerror="this.onerror=null;this.src=\'./sigma-courses.webp\'" />' +
            '<div class="video-play-overlay"><div class="video-play-btn-circle">▶</div></div>' +
          '</div>' +
          '<div class="video-body">' +
            '<span class="video-badge">' + esc(catLabel) + ' • vedio_' + v.n + '</span>' +
            '<h3 class="video-title">' + esc(title) + '</h3>' +
            '<p class="video-desc">' + esc(desc) + '</p>' +
            '<div class="video-topic">📌 ' + esc(topic) + '</div>' +
            '<div class="video-lessons"><span class="video-lessons-label">' + (isAr ? "الدروس المرتبطة:" : "Linked lessons:") + '</span>' + lessonChipsHTML(v, isAr, false) + '</div>' +
            '<div class="video-actions">' +
              '<button type="button" class="video-watch-btn" onclick="openVideoModal(\'' + v.id + '\')">▶ ' + (isAr ? "تشغيل الفيديو" : "Play Video") + '</button>' +
              '<a class="video-dl-link" href="' + videoSrc(v) + '" download="' + esc(v.file) + '" title="' + esc(isAr ? "تحميل الفيديو" : "Download Video") + '">⬇ MP4</a>' +
            '</div>' +
          '</div>' +
        '</article>';
    }).join("");
  }

  function selectVideoCat(catKey) {
    activeVideoCat = catKey;
    renderVideos();
  }

  /* ---------- player modal ---------- */
  function openVideoModal(videoId) {
    var vid = findVideo(videoId);
    if (!vid) return;
    var isAr = lang() === "ar";
    var modal = document.getElementById("videoPlayerModal");
    var titleEl = document.getElementById("videoModalTitle");
    var playerBox = document.getElementById("videoModalPlayerBox");
    var lessonsBox = document.getElementById("videoModalLessons");
    if (!modal || !titleEl || !playerBox) return;

    titleEl.textContent = "vedio_" + vid.n + " — " + (isAr ? vid.titleAr : vid.titleEn);

    playerBox.innerHTML = "";
    var video = document.createElement("video");
    video.controls = true;
    video.autoplay = true;
    video.setAttribute("playsinline", "");
    video.preload = "metadata";
    video.src = videoSrc(vid);
    video.addEventListener("error", function () {
      playerBox.innerHTML = '<div class="video-error">' +
        (isAr ? "تعذر تشغيل الملف: " : "Could not play file: ") + '<b dir="ltr">' + esc(vid.file) + '</b><br>' +
        (isAr ? "تأكد من رفع الملف في نفس مجلد index.html وبنفس الاسم تماماً." : "Make sure it is uploaded next to index.html with exactly the same name.") +
        '</div>';
    }, { once: true });
    playerBox.appendChild(video);

    if (lessonsBox) {
      lessonsBox.innerHTML = '<span class="video-lessons-label">' + (isAr ? "الدروس المرتبطة:" : "Linked lessons:") + '</span>' + lessonChipsHTML(vid, isAr, true);
    }

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeVideoModal(event, forceClose) {
    var modal = document.getElementById("videoPlayerModal");
    if (!modal) return;
    var onBackdrop = event && event.target && event.target.id === "videoPlayerModal";
    if (!(forceClose || onBackdrop)) return;
    var playerBox = document.getElementById("videoModalPlayerBox");
    if (playerBox) {
      var vidEl = playerBox.querySelector("video");
      if (vidEl) { vidEl.pause(); vidEl.removeAttribute("src"); vidEl.load(); }
      playerBox.innerHTML = "";
    }
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeVideoModal(null, true);
  });

  /* ---------- exports (used by index.html) ---------- */
  window.INTEGRATED_VIDEOS = INTEGRATED_VIDEOS;
  window.getVideosForLesson = getVideosForLesson;
  window.getVideosForModule = getVideosForModule;
  window.getLessonVideosHTML = getLessonVideosHTML;
  window.getModuleVideosHTML = getModuleVideosHTML;
  window.renderVideos = renderVideos;
  window.selectVideoCat = selectVideoCat;
  window.openVideoModal = openVideoModal;
  window.closeVideoModal = closeVideoModal;
})();
