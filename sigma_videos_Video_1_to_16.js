/* =====================================================================
   Sigma FM Academy — Integrated Educational Videos Library
   Files : Video_1.mp4 … Video_16.mp4  (same folder as index.html)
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
      file: "Video_1.mp4", thumb: "./video-01.webp",
      topicAr: "التكييف المركزي (HVAC) وموازنة الهواء", topicEn: "Central HVAC & Air Balancing",
      lessons: ["1.01", "1.02", "1.15", "7.7"], primaryLesson: "1.01",
      calcs: ["cooling", "calc_8", "calc_10", "calc_11"], topics: [10, 16]
    },
    {
      id: "vid-02", n: 2, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "إزاي الـ RMU بتمنع انقطاع الكهربا؟",
      titleEn: "How RMU Prevents Power Outages",
      descAr: "دور وحدات الربط الحلقي (RMU) في عزل الأعطال والحفاظ على استمرارية التغذية.",
      descEn: "How Ring Main Units (RMU) isolate faults and maintain power continuity.",
      file: "Video_2.mp4", thumb: "./video-02.webp",
      topicAr: "رحلة الكهرباء والشبكات والمحطات الفرعية", topicEn: "Power Networks & Substations",
      lessons: ["2.01", "2.06", "2.24"], primaryLesson: "2.01",
      calcs: [], topics: [2, 18, 19, 20, 22]
    },
    {
      id: "vid-03", n: 3, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "إزاي بننقل وبنحمي شبكة الجهد المتوسط",
      titleEn: "How Medium Voltage Networks Are Transmitted & Protected",
      descAr: "مكونات شبكة الجهد المتوسط والتحويل إلى الجهد المنخفض وأنظمة الحماية والتأريض.",
      descEn: "Medium-voltage distribution, step-down transformation, protection, and grounding.",
      file: "Video_3.mp4", thumb: "./video-03.webp",
      topicAr: "رحلة الكهرباء والجهد المتوسط والحماية والتأريض", topicEn: "MV Networks, Protection & Earthing",
      lessons: ["2.06", "2.24", "2.25"], primaryLesson: "2.06",
      calcs: ["calc_4", "calc_5"], topics: [2, 18, 19, 20, 22]
    },
    {
      id: "vid-04", n: 4, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "سر الضغط العالي في شبكات الكهرباء",
      titleEn: "The Secret of High Voltage in Power Grids",
      descAr: "أهمية رفع الجهد لخفض التيار وتقليل فواقد الطاقة أثناء النقل لمسافات بعيدة.",
      descEn: "Why stepping up voltage reduces current and transmission losses over long distances.",
      file: "Video_4.mp4", thumb: "./video-04.webp",
      topicAr: "رحلة الكهرباء ونقل الطاقة بالجهد العالي", topicEn: "High-Voltage Power Transmission",
      lessons: ["2.01", "2.04", "2.06"], primaryLesson: "2.01",
      calcs: [], topics: [2, 18, 19, 20]
    },
    {
      id: "vid-05", n: 5, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف تختار مقطع الكابل لغذاء حمل بعيد",
      titleEn: "How to Select Cable Cross-Section for a Distant Load",
      descAr: "تنسيق القواطع وحساب مقطع الكابل لمراعاة المسافة والحد من هبوط الجهد.",
      descEn: "Breaker coordination and conductor sizing across long runs to limit voltage drop.",
      file: "Video_5.mp4", thumb: "./video-05.webp",
      topicAr: "دليل كابلات الكهرباء وهبوط الجهد وتنسيق القواطع", topicEn: "Cable Sizing, Voltage Drop & Breaker Coordination",
      lessons: ["2.08", "2.18", "2.19"], primaryLesson: "2.08",
      calcs: ["calc_4", "calc_5"], topics: [1, 7, 18]
    },
    {
      id: "vid-06", n: 6, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف تسافر طاقة المدن دون أن تنصهر الأسلاك؟",
      titleEn: "How City Power Travels Without Melting Wires",
      descAr: "موازنة الجهد والتيار والقدرة عبر خطوط النقل للحفاظ على سلامة الموصلات.",
      descEn: "Balancing voltage, current, and power on transmission lines to prevent overheating.",
      file: "Video_6.mp4", thumb: "./video-06.webp",
      topicAr: "رحلة الكهرباء والكابلات وسلامة الموصلات", topicEn: "Conductors, Current Rating & Overheating",
      lessons: ["2.01", "2.08", "2.22"], primaryLesson: "2.01",
      calcs: ["calc_4", "calc_5"], topics: [1, 2, 20]
    },
    {
      id: "vid-07", n: 7, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف تحمي المحرك من فقدان الفازة",
      titleEn: "How to Protect a Motor Against Phase Loss",
      descAr: "مخاطر فقدان إحدى الفازات على المحركات ثلاثية الأطوار ودور مرحل الحماية في الفصل الفوري.",
      descEn: "Single-phasing risks on three-phase motors and rapid protection via phase-loss relays.",
      file: "Video_7.mp4", thumb: "./video-07.webp",
      topicAr: "حماية المحركات الكهربائية وأنظمة التحكم", topicEn: "Motor Protection & Control",
      lessons: ["2.19", "2.25", "1.11"], primaryLesson: "2.19",
      calcs: ["calc_10"], topics: [7, 17, 21]
    },
    {
      id: "vid-08", n: 8, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف يدور المحرك الحثي أحادي الطور؟",
      titleEn: "How a Single-Phase Induction Motor Starts & Rotates",
      descAr: "توليد عزم البدء في المحركات أحادية الطور باستخدام الملفات المساعدة والمكثف.",
      descEn: "Creating starting torque in single-phase motors using auxiliary windings and capacitors.",
      file: "Video_8.mp4", thumb: "./video-08.webp",
      topicAr: "المحركات الكهربائية والمعدات الدوارة", topicEn: "Electric Motors & Rotating Equipment",
      lessons: ["2.02", "2.04"], primaryLesson: "2.02",
      calcs: ["calc_10"], topics: [7, 21]
    },
    {
      id: "vid-09", n: 9, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف يدور المحرك الحثي دون تلامس؟",
      titleEn: "How an Induction Motor Rotates Without Contact",
      descAr: "المجال المغناطيسي الدوار والحث الكهرومغناطيسي ومفهوم الانزلاق (Slip) دون احتكاك ميكانيكي.",
      descEn: "Rotating magnetic fields, electromagnetic induction, and slip without sliding contacts.",
      file: "Video_9.mp4", thumb: "./video-09.webp",
      topicAr: "المحركات الحثية والحث الكهرومغناطيسي", topicEn: "Induction Motors & Electromagnetic Induction",
      lessons: ["2.02", "2.03"], primaryLesson: "2.02",
      calcs: ["calc_10"], topics: [7, 21]
    },
    {
      id: "vid-10", n: 10, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف يعمل معامل القدرة الكهربائي",
      titleEn: "How Electrical Power Factor Works",
      descAr: "القدرة الفعالة والظاهرية والتفاعلية، وتحسين معامل القدرة بلوحات المكثفات لتجنب الغرامات.",
      descEn: "Real, apparent, and reactive power, and capacitor banks for power factor correction.",
      file: "Video_10.mp4", thumb: "./video-10.webp",
      topicAr: "تحسين معامل القدرة ولوحات المكثفات", topicEn: "Power Factor Correction & Capacitor Banks",
      lessons: ["2.05", "2.12"], primaryLesson: "2.05",
      calcs: ["pf", "calc_15", "calc_16"], topics: [7, 17]
    },
    {
      id: "vid-11", n: 11, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "مزامنة مصادر الطاقة على التوازي",
      titleEn: "Synchronizing Power Sources in Parallel",
      descAr: "شروط المزامنة الأربع (الجهد، التردد، الطور، ترتيب الأوجه) وتقاسم الأحمال الفعلية والتفاعلية.",
      descEn: "The four synchronization conditions and active/reactive load sharing in parallel operation.",
      file: "Video_11.mp4", thumb: "./video-11.webp",
      topicAr: "توليد الطاقة ومزامنة المولدات على التوازي", topicEn: "Generation & Parallel Synchronization",
      lessons: ["2.12", "2.24"], primaryLesson: "2.12",
      calcs: ["calc_6"], topics: [2, 7, 17, 18]
    },
    {
      id: "vid-12", n: 12, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "أسرار غرفة طلمبات الحريق وكيف تعمل معاً",
      titleEn: "Fire Pump Room Secrets & Coordinated Operation",
      descAr: "تنسيق عمل مضخة الجوكي والمضخة الكهربائية الرئيسية ومضخة الديزل للحفاظ على ضغط الشبكة.",
      descEn: "Coordinated operation of jockey, main electric, and diesel fire pumps.",
      file: "Video_12.mp4", thumb: "./video-12.webp",
      topicAr: "السلامة من الحرائق وغرفة طلمبات الحريق", topicEn: "Fire Safety & Fire Pump Room",
      lessons: ["4.2", "4.14", "7.8"], primaryLesson: "4.2",
      calcs: ["calc_13", "calc_10", "calc_11"], topics: [9, 11, 21]
    },
    {
      id: "vid-13", n: 13, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "كيف تتحكم لوحة إنذار الحريق في المبنى بأكمله",
      titleEn: "How the Fire Alarm Panel Controls the Whole Building",
      descAr: "منطق السبب والنتيجة (Cause & Effect) لفصل التكييف واستدعاء المصاعد وتشغيل الإخلاء.",
      descEn: "Cause-and-effect sequences for HVAC shutdown, elevator recall, and evacuation.",
      file: "Video_13.mp4", thumb: "./video-13.webp",
      topicAr: "لوحة إنذار الحريق ومنطق السبب والنتيجة", topicEn: "Fire Alarm Panel & Cause-and-Effect Logic",
      lessons: ["4.1", "4.7", "4.12", "7.8"], primaryLesson: "4.1",
      calcs: ["calc_12"], topics: [6]
    },
    {
      id: "vid-14", n: 14, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "كيف تواجه المواقف المغلقة كوارث الحريق تلقائياً",
      titleEn: "How Enclosed Parking Garages Handle Fire Automatically",
      descAr: "الكواشف الحرارية المعنونة وسحب الدخان وتضغيط السلالم والرشاشات ومضخات الحريق والصاعد الرطب.",
      descEn: "Addressable heat detectors, smoke exhaust, stairwell pressurization, sprinklers, and standpipes.",
      file: "Video_14.mp4", thumb: "./video-14.webp",
      topicAr: "إدارة الدخان والتهوية والرشاشات في المواقف المغلقة", topicEn: "Smoke Control, Ventilation & Sprinklers in Parking",
      lessons: ["14.2", "4.1", "4.2", "4.6"], primaryLesson: "14.2",
      calcs: ["calc_12", "calc_13", "calc_24"], topics: [6, 11]
    },
    {
      id: "vid-15", n: 15, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "كيف يواجه إنذار الحريق المعنون الكوارث آلياً",
      titleEn: "How Addressable Fire Alarm Handles Emergencies Automatically",
      descAr: "تحديد موقع الخطر بدقة عبر العناوين الرقمية وتفعيل الاستجابة الآلية في المباني متعددة الطوابق.",
      descEn: "Pinpointing fire locations via digital device addresses and automated emergency response.",
      file: "Video_15.mp4", thumb: "./video-15.webp",
      topicAr: "أنظمة إنذار الحريق المعنونة والاستجابة الآلية", topicEn: "Addressable Fire Alarm & Automated Response",
      lessons: ["4.1", "4.5", "4.9", "7.8"], primaryLesson: "4.1",
      calcs: ["calc_12"], topics: [6]
    },
    {
      id: "vid-16", n: 16, cat: "bms", catAr: "الأنظمة الذكية", catEn: "Smart Systems",
      titleAr: "كيف تفتح أنظمة الدخول الذكية أبوابها وقت الطوارئ؟",
      titleEn: "How Smart Access Control Unlocks Doors During Emergencies",
      descAr: "ربط التحكم في الدخول (Access Control) بلوحة الحريق لتحرير الأبواب وإغلاق حواجز العزل تلقائياً.",
      descEn: "Integrating access control with fire alarm signals to release egress doors and close fire barriers.",
      file: "Video_16.mp4", thumb: "./video-16.webp",
      topicAr: "الأنظمة الذكية وELV والتحكم بالدخول وقت الطوارئ", topicEn: "Smart Systems, ELV & Emergency Access Control",
      lessons: ["9.1", "14.1", "7.8", "4.12"], primaryLesson: "9.1",
      calcs: [], topics: [6, 17]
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

  function chipHTML(v, isAr, isPrimary) {
    var label = isAr ? v.titleAr : v.titleEn;
    return '<button type="button" class="watch-btn video-chip' + (isPrimary ? ' video-chip-primary' : '') + '" onclick="openVideoModal(\'' + v.id + '\')" title="' + esc(label) + '">' +
      (isPrimary ? '⭐ ' : '▶ ') + 'Video_' + v.n + ' — ' + esc(label) + '</button>';
  }

  function getLessonVideosHTML(lessonCode, isAr) {
    var code = String(lessonCode);
    var list = getVideosForLesson(code);
    if (!list.length) return "";
    var primary = list.filter(function (v) { return String(v.primaryLesson || (v.lessons && v.lessons[0])) === code; });
    var related = list.filter(function (v) { return primary.indexOf(v) === -1; });
    var out = '<div class="lesson-related-videos">';
    if (primary.length) {
      out += '<div class="lesson-videos-primary"><span class="lesson-related-title">' +
        (isAr ? "⭐ فيديو الدرس الأساسي:" : "⭐ Primary lesson video:") + '</span>' +
        primary.map(function (v) { return chipHTML(v, isAr, true); }).join("") + '</div>';
    }
    if (related.length) {
      out += '<div class="lesson-videos-related"><span class="lesson-related-title">' +
        (isAr ? "🎬 فيديوهات مرتبطة:" : "🎬 Related videos:") + '</span>' +
        related.map(function (v) { return chipHTML(v, isAr, false); }).join("") + '</div>';
    }
    return out + '</div>';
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
      var isPrimary = String(v.primaryLesson || (v.lessons && v.lessons[0])) === String(code);
      return '<button type="button" class="lesson-link-chip' + (isPrimary ? ' primary' : '') + '" title="' + (isPrimary ? (isAr ? 'الدرس الأساسي: ' : 'Primary lesson: ') : '') + esc(name) + '" ' +
        'onclick="' + (closeFirst ? "closeVideoModal(null,true);" : "") + "goToLesson('" + esc(code) + '\')">' +
        (isPrimary ? '⭐ ' : '📖 ') + esc(code) + '</button>';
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
      searchEl.placeholder = isAr ? "ابحث عن فيديو أو حاسبة أو موضوع أو رقم درس..." : "Search videos, calculators, topics or lesson code...";
    }

    var count = function (k) { return k === "all" ? INTEGRATED_VIDEOS.length : INTEGRATED_VIDEOS.filter(function (v) { return v.cat === k; }).length; };
    var categories = [
      { key: "all", ar: "الكل", en: "All" },
      { key: "elec", ar: "الكهرباء", en: "Electrical" },
      { key: "fire", ar: "الحريق والسلامة", en: "Fire & Safety" },
      { key: "plumb", ar: "السباكة والمياه", en: "Water & Plumbing" },
      { key: "hvac", ar: "التكييف", en: "HVAC" },
      { key: "bms", ar: "الأنظمة الذكية", en: "Smart Systems" },
      { key: "elev", ar: "المصاعد", en: "Elevators" }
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
      var text = normalize([v.file, "Video " + v.n, "V" + v.n, v.titleAr, v.titleEn, v.descAr, v.descEn, v.catAr, v.catEn, v.topicAr, v.topicEn, v.lessons.join(" "), (v.calcs || []).map(function (c) { return CALC_LABELS[c] ? CALC_LABELS[c].ar + " " + CALC_LABELS[c].en : c; }).join(" "), (v.topics || []).map(function (t) { return TOPIC_LABELS[String(t)] ? TOPIC_LABELS[String(t)].ar + " " + TOPIC_LABELS[String(t)].en : t; }).join(" ")].join(" "));
      return text.indexOf(query) !== -1;
    });

    var badge = document.getElementById("videosCountBadge");
    if (badge) {
      var maxN = INTEGRATED_VIDEOS.length;
      badge.textContent = isAr
        ? filtered.length + " من " + maxN + " فيديو (Video_1 – Video_" + maxN + ")"
        : filtered.length + " of " + maxN + " Videos (Video_1 – Video_" + maxN + ")";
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
            '<span class="video-badge">' + esc(catLabel) + ' • Video_' + v.n + '</span>' +
            '<h3 class="video-title">' + esc(title) + '</h3>' +
            '<p class="video-desc">' + esc(desc) + '</p>' +
            '<div class="video-topic">📌 ' + esc(topic) + '</div>' +
            '<div class="video-lessons"><span class="video-lessons-label">' + (isAr ? "الدروس المرتبطة:" : "Linked lessons:") + '</span>' + lessonChipsHTML(v, isAr, false) + '</div>' +
            relatedLinksChipsHTML(v, isAr) +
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

    titleEl.textContent = "Video_" + vid.n + " — " + (isAr ? vid.titleAr : vid.titleEn);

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
      lessonsBox.innerHTML += relatedLinksChipsHTML(vid, isAr);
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


  var CALC_LABELS = {"pf": {"ar": "معامل القدرة", "en": "Power Factor"}, "cooling": {"ar": "حمل التكييف", "en": "Cooling Load"}, "solar": {"ar": "الطاقة الشمسية", "en": "Solar PV"}, "calc_4": {"ar": "مقطع الكابل", "en": "Cable Size"}, "calc_5": {"ar": "هبوط الجهد", "en": "Voltage Drop"}, "calc_6": {"ar": "مولد الديزل", "en": "Generator"}, "calc_7": {"ar": "الـ UPS والبطاريات", "en": "UPS & Battery"}, "calc_8": {"ar": "تدفق الهواء CFM", "en": "Airflow CFM"}, "calc_9": {"ar": "خزان المياه", "en": "Water Tank"}, "calc_10": {"ar": "قدرة المضخة", "en": "Pump Power"}, "calc_11": {"ar": "قطر الماسورة", "en": "Pipe Diameter"}, "calc_12": {"ar": "كواشف الدخان", "en": "Smoke Detectors"}, "calc_13": {"ar": "مضخة الحريق", "en": "Fire Pump"}, "calc_14": {"ar": "الإضاءة Lux", "en": "Illuminance"}, "calc_15": {"ar": "تكلفة الطاقة", "en": "Energy Cost"}, "calc_16": {"ar": "فترة الاسترداد", "en": "ROI / Payback"}, "calc_17": {"ar": "مؤشر الطاقة EUI", "en": "Building EUI"}, "calc_18": {"ar": "عدد الألواح", "en": "PV Panels"}, "calc_19": {"ar": "بطاريات الشمسية", "en": "Solar Battery"}, "calc_20": {"ar": "فاقد التظليل", "en": "Shading Loss"}, "calc_24": {"ar": "مواقف السيارات", "en": "Parking"}, "calc_27": {"ar": "الإتاحة وMTBF", "en": "Availability"}};
  var TOPIC_LABELS = {"1": {"ar": "كابلات الكهرباء", "en": "Electrical Cables"}, "2": {"ar": "رحلة الكهرباء", "en": "Electricity Journey"}, "3": {"ar": "نماذج الصيانة الوقائية", "en": "MEP PM Forms"}, "5": {"ar": "فحص طفايات الحريق", "en": "Extinguisher Checklist"}, "6": {"ar": "كود NFPA 72", "en": "NFPA 72"}, "7": {"ar": "100 سؤال مقابلة كهرباء", "en": "100 Electrical Qs"}, "8": {"ar": "أنواع طفايات الحريق", "en": "Extinguisher Types"}, "9": {"ar": "خراطيم وصناديق الحريق", "en": "Fire Hoses"}, "10": {"ar": "مخارج الهواء", "en": "Air Outlets"}, "11": {"ar": "رشاشات الحريق", "en": "Fire Sprinklers"}, "12": {"ar": "محابس الزونة ZCV", "en": "Zone Valves (ZCV)"}, "13": {"ar": "دليل طفايات الحريق", "en": "Extinguishers Guide"}, "14": {"ar": "إطفاء FM-200", "en": "FM-200 System"}, "15": {"ar": "إطفاء بالغاز CO2", "en": "CO2 Suppression"}, "16": {"ar": "المياه المثلجة", "en": "Chilled Water"}, "17": {"ar": "مهام مهندس التشغيل", "en": "O&M Duties"}, "18": {"ar": "شبكة الجهد المتوسط", "en": "MV Network"}, "19": {"ar": "دليل التوزيع PDP", "en": "PDP Guide"}, "20": {"ar": "شبكات التوزيع المبسطة", "en": "SEC Dist. Guide"}, "21": {"ar": "المضخات الطاردة", "en": "Centrifugal Pumps"}, "22": {"ar": "اختبارات التشغيل والصيانة", "en": "O&M Testing"}};

  function getVideosForCalc(calcId) {
    return INTEGRATED_VIDEOS.filter(function (v) { return Array.isArray(v.calcs) && v.calcs.indexOf(calcId) !== -1; });
  }
  function getVideosForTopic(topicId) {
    var tid = Number(topicId);
    return INTEGRATED_VIDEOS.filter(function (v) { return Array.isArray(v.topics) && v.topics.indexOf(tid) !== -1; });
  }

  function jumpToCalc(calcId) {
    closeVideoModal(null, true);
    if (typeof window.selectCalc === "function") window.selectCalc(calcId);
    var sec = document.getElementById("calculators-section");
    if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function jumpToTopic(topicId) {
    closeVideoModal(null, true);
    if (typeof window.switchResourceTab === "function") window.switchResourceTab("topics");
    if (typeof window.openTopic === "function") window.openTopic(Number(topicId));
    var sec = document.getElementById("workshop-section");
    if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function relatedLinksChipsHTML(v, isAr) {
    var out = "";
    if (Array.isArray(v.calcs) && v.calcs.length) {
      out += '<div class="video-lessons"><span class="video-lessons-label">' + (isAr ? "الحاسبات المرتبطة:" : "Linked calculators:") + '</span>' +
        v.calcs.map(function (cid) {
          var lbl = CALC_LABELS[cid] ? (isAr ? CALC_LABELS[cid].ar : CALC_LABELS[cid].en) : cid;
          return '<button type="button" class="lesson-link-chip calc-link-chip" onclick="jumpToCalc(\'' + esc(cid) + '\')">🧮 ' + esc(lbl) + '</button>';
        }).join("") + '</div>';
    }
    if (Array.isArray(v.topics) && v.topics.length) {
      out += '<div class="video-lessons"><span class="video-lessons-label">' + (isAr ? "الموضوعات المهمة:" : "Important topics:") + '</span>' +
        v.topics.map(function (tid) {
          var lbl = TOPIC_LABELS[String(tid)] ? (isAr ? TOPIC_LABELS[String(tid)].ar : TOPIC_LABELS[String(tid)].en) : ("#" + tid);
          return '<button type="button" class="lesson-link-chip topic-link-chip" onclick="jumpToTopic(' + Number(tid) + ')">📌 ' + esc(lbl) + '</button>';
        }).join("") + '</div>';
    }
    return out;
  }

  function videoChipsBlockHTML(vids, isAr, titleAr, titleEn, extraClass) {
    if (!vids.length) return "";
    return '<div class="lesson-related-videos ' + (extraClass || "") + '">' +
      '<span class="lesson-related-title">🎬 ' + (isAr ? titleAr : titleEn) + ' (' + vids.length + '):</span>' +
      vids.map(function (v) {
        var t = isAr ? v.titleAr : v.titleEn;
        return '<button type="button" class="video-chip" onclick="openVideoModal(\'' + v.id + '\')">▶ ' + esc(t) + '</button>';
      }).join("") +
    '</div>';
  }

  function getCalcVideosHTML(calcId, isAr) {
    var vids = getVideosForCalc(calcId);
    return videoChipsBlockHTML(vids, isAr, "فيديوهات شرح مرتبطة بهذه الحاسبة", "Related explainer videos for this calculator", "calc-related-videos");
  }
  function getTopicVideosHTML(topicId, isAr) {
    var vids = getVideosForTopic(topicId);
    return videoChipsBlockHTML(vids, isAr, "فيديوهات شرح مرتبطة بهذا الموضوع", "Related explainer videos for this topic", "topic-related-videos");
  }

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
  window.getVideosForCalc = getVideosForCalc;
  window.getVideosForTopic = getVideosForTopic;
  window.getCalcVideosHTML = getCalcVideosHTML;
  window.getTopicVideosHTML = getTopicVideosHTML;
  window.jumpToCalc = jumpToCalc;
  window.jumpToTopic = jumpToTopic;
})();