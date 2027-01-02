/* =====================================================================
   Sigma FM Academy — Integrated Educational Videos Library
   Files : Video_1.mp4 … Video_43.mp4  (same folder as index.html)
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
      file: "Video_1.mp4", youtubeId: "mJB5FnPsjTw", thumb: "./video-01.webp",
      topicAr: "التكييف المركزي (HVAC) وموازنة الهواء", topicEn: "Central HVAC & Air Balancing",
      lessons: ["2.03", "2.05", "2.04", "8.7"], primaryLesson: "2.03",
      calcs: ["cooling", "calc_8", "calc_10", "calc_11"], topics: [10, 16]
    },
    {
      id: "vid-02", n: 2, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "إزاي الـ RMU بتمنع انقطاع الكهربا؟",
      titleEn: "How RMU Prevents Power Outages",
      descAr: "دور وحدات الربط الحلقي (RMU) في عزل الأعطال والحفاظ على استمرارية التغذية.",
      descEn: "How Ring Main Units (RMU) isolate faults and maintain power continuity.",
      file: "Video_2.mp4", youtubeId: "ns8YDk1JfzE", thumb: "./video-02.webp",
      topicAr: "رحلة الكهرباء والشبكات والمحطات الفرعية", topicEn: "Power Networks & Substations",
      lessons: ["3.16", "3.18", "3.70", "3.71"], primaryLesson: "3.18",
      calcs: [], topics: [2, 18, 19, 20, 22]
    },
    {
      id: "vid-03", n: 3, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "إزاي بننقل وبنحمي شبكة الجهد المتوسط",
      titleEn: "How Medium Voltage Networks Are Transmitted & Protected",
      descAr: "مكونات شبكة الجهد المتوسط والتحويل إلى الجهد المنخفض وأنظمة الحماية والتأريض.",
      descEn: "Medium-voltage distribution, step-down transformation, protection, and grounding.",
      file: "Video_3.mp4", youtubeId: "BS63CXs6ZwI", thumb: "./video-03.webp",
      topicAr: "رحلة الكهرباء والجهد المتوسط والحماية والتأريض", topicEn: "MV Networks, Protection & Earthing",
      lessons: ["3.16", "3.24", "3.70", "3.71"], primaryLesson: "3.16",
      calcs: ["calc_4", "calc_5"], topics: [2, 18, 19, 20, 22]
    },
    {
      id: "vid-04", n: 4, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "سر الضغط العالي في شبكات الكهرباء",
      titleEn: "The Secret of High Voltage in Power Grids",
      descAr: "أهمية رفع الجهد لخفض التيار وتقليل فواقد الطاقة أثناء النقل لمسافات بعيدة.",
      descEn: "Why stepping up voltage reduces current and transmission losses over long distances.",
      file: "Video_4.mp4", youtubeId: "W0VR0HuqYXM", thumb: "./video-04.webp",
      topicAr: "رحلة الكهرباء ونقل الطاقة بالجهد العالي", topicEn: "High-Voltage Power Transmission",
      lessons: ["3.03", "3.16", "3.45"], primaryLesson: "3.16",
      calcs: [], topics: [2, 18, 19, 20]
    },
    {
      id: "vid-05", n: 5, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف تختار مقطع الكابل لغذاء حمل بعيد",
      titleEn: "How to Select Cable Cross-Section for a Distant Load",
      descAr: "تنسيق القواطع وحساب مقطع الكابل لمراعاة المسافة والحد من هبوط الجهد.",
      descEn: "Breaker coordination and conductor sizing across long runs to limit voltage drop.",
      file: "Video_5.mp4", youtubeId: "tu_eC6FuVx4", thumb: "./video-05.webp",
      topicAr: "دليل كابلات الكهرباء وهبوط الجهد وتنسيق القواطع", topicEn: "Cable Sizing, Voltage Drop & Breaker Coordination",
      lessons: ["3.04", "3.21", "3.22"], primaryLesson: "3.04",
      calcs: ["calc_4", "calc_5"], topics: [1, 7, 18]
    },
    {
      id: "vid-06", n: 6, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف تسافر طاقة المدن دون أن تنصهر الأسلاك؟",
      titleEn: "How City Power Travels Without Melting Wires",
      descAr: "موازنة الجهد والتيار والقدرة عبر خطوط النقل للحفاظ على سلامة الموصلات.",
      descEn: "Balancing voltage, current, and power on transmission lines to prevent overheating.",
      file: "Video_6.mp4", youtubeId: "Z4bEZ8J7_5U", thumb: "./video-06.webp",
      topicAr: "رحلة الكهرباء والكابلات وسلامة الموصلات", topicEn: "Conductors, Current Rating & Overheating",
      lessons: ["3.03", "3.16", "3.21"], primaryLesson: "3.03",
      calcs: ["calc_4", "calc_5"], topics: [1, 2, 20]
    },
    {
      id: "vid-07", n: 7, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف تحمي المحرك من فقدان الفازة",
      titleEn: "How to Protect a Motor Against Phase Loss",
      descAr: "مخاطر فقدان إحدى الفازات على المحركات ثلاثية الأطوار ودور مرحل الحماية في الفصل الفوري.",
      descEn: "Single-phasing risks on three-phase motors and rapid protection via phase-loss relays.",
      file: "Video_7.mp4", youtubeId: "rebfTLUtv-w", thumb: "./video-07.webp",
      topicAr: "حماية المحركات الكهربائية وأنظمة التحكم", topicEn: "Motor Protection & Control",
      lessons: ["3.13", "3.12", "2.16"], primaryLesson: "3.13",
      calcs: ["calc_10"], topics: [7, 17, 21]
    },
    {
      id: "vid-08", n: 8, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف يدور المحرك الحثي أحادي الطور؟",
      titleEn: "How a Single-Phase Induction Motor Starts & Rotates",
      descAr: "توليد عزم البدء في المحركات أحادية الطور باستخدام الملفات المساعدة والمكثف.",
      descEn: "Creating starting torque in single-phase motors using auxiliary windings and capacitors.",
      file: "Video_8.mp4", youtubeId: "gDFyBMKBPyE", thumb: "./video-08.webp",
      topicAr: "المحركات الكهربائية والمعدات الدوارة", topicEn: "Electric Motors & Rotating Equipment",
      lessons: ["3.13", "3.14"], primaryLesson: "3.13",
      calcs: ["calc_10"], topics: [7, 21]
    },
    {
      id: "vid-09", n: 9, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف يدور المحرك الحثي دون تلامس؟",
      titleEn: "How an Induction Motor Rotates Without Contact",
      descAr: "المجال المغناطيسي الدوار والحث الكهرومغناطيسي ومفهوم الانزلاق (Slip) دون احتكاك ميكانيكي.",
      descEn: "Rotating magnetic fields, electromagnetic induction, and slip without sliding contacts.",
      file: "Video_9.mp4", youtubeId: "m-N3IAC2svY", thumb: "./video-09.webp",
      topicAr: "المحركات الحثية والحث الكهرومغناطيسي", topicEn: "Induction Motors & Electromagnetic Induction",
      lessons: ["3.13", "3.03"], primaryLesson: "3.13",
      calcs: ["calc_10"], topics: [7, 21]
    },
    {
      id: "vid-10", n: 10, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف يعمل معامل القدرة الكهربائي",
      titleEn: "How Electrical Power Factor Works",
      descAr: "القدرة الفعالة والظاهرية والتفاعلية، وتحسين معامل القدرة بلوحات المكثفات لتجنب الغرامات.",
      descEn: "Real, apparent, and reactive power, and capacitor banks for power factor correction.",
      file: "Video_10.mp4", youtubeId: "xHGfdnNE9-A", thumb: "./video-10.webp",
      topicAr: "تحسين معامل القدرة ولوحات المكثفات", topicEn: "Power Factor Correction & Capacitor Banks",
      lessons: ["3.02", "3.30"], primaryLesson: "3.02",
      calcs: ["pf", "calc_15", "calc_16"], topics: [7, 17]
    },
    {
      id: "vid-11", n: 11, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "مزامنة مصادر الطاقة على التوازي",
      titleEn: "Synchronizing Power Sources in Parallel",
      descAr: "شروط المزامنة الأربع (الجهد، التردد، الطور، ترتيب الأوجه) وتقاسم الأحمال الفعلية والتفاعلية.",
      descEn: "The four synchronization conditions and active/reactive load sharing in parallel operation.",
      file: "Video_11.mp4", youtubeId: "qQEyRfKDEN4", thumb: "./video-11.webp",
      topicAr: "توليد الطاقة ومزامنة المولدات على التوازي", topicEn: "Generation & Parallel Synchronization",
      lessons: ["3.26", "3.27", "3.03"], primaryLesson: "3.26",
      calcs: ["calc_6"], topics: [2, 7, 17, 18]
    },
    {
      id: "vid-12", n: 12, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "أسرار غرفة طلمبات الحريق وكيف تعمل معاً",
      titleEn: "Fire Pump Room Secrets & Coordinated Operation",
      descAr: "تنسيق عمل مضخة الجوكي والمضخة الكهربائية الرئيسية ومضخة الديزل للحفاظ على ضغط الشبكة.",
      descEn: "Coordinated operation of jockey, main electric, and diesel fire pumps.",
      file: "Video_12.mp4", youtubeId: "TAlMmFajuFg", thumb: "./video-12.webp",
      topicAr: "السلامة من الحرائق وغرفة طلمبات الحريق", topicEn: "Fire Safety & Fire Pump Room",
      lessons: ["5.2", "5.14", "8.8"], primaryLesson: "5.2",
      calcs: ["calc_13", "calc_10", "calc_11"], topics: [9, 11, 21]
    },
    {
      id: "vid-13", n: 13, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "كيف تتحكم لوحة إنذار الحريق في المبنى بأكمله",
      titleEn: "How the Fire Alarm Panel Controls the Whole Building",
      descAr: "منطق السبب والنتيجة (Cause & Effect) لفصل التكييف واستدعاء المصاعد وتشغيل الإخلاء.",
      descEn: "Cause-and-effect sequences for HVAC shutdown, elevator recall, and evacuation.",
      file: "Video_13.mp4", youtubeId: "w2n4khVH84o", thumb: "./video-13.webp",
      topicAr: "لوحة إنذار الحريق ومنطق السبب والنتيجة", topicEn: "Fire Alarm Panel & Cause-and-Effect Logic",
      lessons: ["5.1", "5.7", "5.12", "8.8"], primaryLesson: "5.1",
      calcs: ["calc_12"], topics: [6]
    },
    {
      id: "vid-14", n: 14, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "كيف تواجه المواقف المغلقة كوارث الحريق تلقائياً",
      titleEn: "How Enclosed Parking Garages Handle Fire Automatically",
      descAr: "الكواشف الحرارية المعنونة وسحب الدخان وتضغيط السلالم والرشاشات ومضخات الحريق والصاعد الرطب.",
      descEn: "Addressable heat detectors, smoke exhaust, stairwell pressurization, sprinklers, and standpipes.",
      file: "Video_14.mp4", youtubeId: "lmtqZ8z3dhA", thumb: "./video-14.webp",
      topicAr: "إدارة الدخان والتهوية والرشاشات في المواقف المغلقة", topicEn: "Smoke Control, Ventilation & Sprinklers in Parking",
      lessons: ["15.2", "5.1", "5.2", "5.6"], primaryLesson: "15.2",
      calcs: ["calc_12", "calc_13", "calc_24"], topics: [6, 11]
    },
    {
      id: "vid-15", n: 15, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "كيف يواجه إنذار الحريق المعنون الكوارث آلياً",
      titleEn: "How Addressable Fire Alarm Handles Emergencies Automatically",
      descAr: "تحديد موقع الخطر بدقة عبر العناوين الرقمية وتفعيل الاستجابة الآلية في المباني متعددة الطوابق.",
      descEn: "Pinpointing fire locations via digital device addresses and automated emergency response.",
      file: "Video_15.mp4", youtubeId: "-5HG3MAA1_k", thumb: "./video-15.webp",
      topicAr: "أنظمة إنذار الحريق المعنونة والاستجابة الآلية", topicEn: "Addressable Fire Alarm & Automated Response",
      lessons: ["5.1", "5.5", "5.9", "8.8"], primaryLesson: "5.1",
      calcs: ["calc_12"], topics: [6]
    },
    {
      id: "vid-16", n: 16, cat: "bms", catAr: "الأنظمة الذكية", catEn: "Smart Systems",
      titleAr: "كيف تفتح أنظمة الدخول الذكية أبوابها وقت الطوارئ؟",
      titleEn: "How Smart Access Control Unlocks Doors During Emergencies",
      descAr: "ربط التحكم في الدخول (Access Control) بلوحة الحريق لتحرير الأبواب وإغلاق حواجز العزل تلقائياً.",
      descEn: "Integrating access control with fire alarm signals to release egress doors and close fire barriers.",
      file: "Video_16.mp4", youtubeId: "7K1AAvu5Fug", thumb: "./video-16.webp",
      topicAr: "الأنظمة الذكية وELV والتحكم بالدخول وقت الطوارئ", topicEn: "Smart Systems, ELV & Emergency Access Control",
      lessons: ["10.1", "15.1", "8.8", "5.12"], primaryLesson: "10.1",
      calcs: [], topics: [6, 17]
    },
    /* ---------- New Videos (V17 – V39) ---------- */
    {
      id: "vid-17", n: 17, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "٤ أسرار عن أنظمة الـ UPS ومولدات الطوارئ",
      titleEn: "4 Engineering Secrets of UPS & Emergency Generators",
      descAr: "دور بطاريات الـ UPS في تغطية أول 10 ثوانٍ حتى استقرار المولد، اختيار Online (VFI)، أثر الحرارة على عمر البطاريات، ومعامل التقادم 1.25 عند التصميم.",
      descEn: "Bridging the ~10 s generator start gap, choosing Online (VFI) UPS, battery room cooling, and the 1.25 aging sizing factor.",
      file: "Video_17.mp4", youtubeId: "WYD4zt-M2rw", thumb: "./video-17.webp",
      topicAr: "أنظمة الـ UPS ومولدات الطوارئ وتحجيم البطاريات", topicEn: "UPS Systems, Emergency Generators & Sizing",
      lessons: ["3.28", "3.26", "3.27", "3.85"], primaryLesson: "3.28",
      calcs: ["calc_6", "calc_7"], topics: [3, 17]
    },
    {
      id: "vid-18", n: 18, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "4 مكونات أساسية في لوحة كنترول المواتير",
      titleEn: "4 Core Components Inside a Motor Control Panel",
      descAr: "الكونتاكتور، الأوفر لود الحراري، ريلاي مراقبة الفازات، وتايمر ستار-دلتا مع تسلسل مرور الطاقة وحماية المحرك.",
      descEn: "Contactor, thermal overload relay, phase monitoring relay, and star-delta timer with their protection sequence.",
      file: "Video_18.mp4", thumb: "./video-18.webp",
      topicAr: "لوحات التحكم بالمواتير ومكونات الحماية", topicEn: "Motor Control Panels & Protection Components",
      lessons: ["3.12", "3.14", "3.46"], primaryLesson: "3.12",
      calcs: ["calc_10"], topics: [7, 21]
    },
    {
      id: "vid-19", n: 19, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "إزاي الزون كنترول بيكلم لوحة الإنذار؟",
      titleEn: "How the Zone Control Valve Talks to the Fire Alarm Panel",
      descAr: "آلية ربط محطة صمام التحكم بالدور (ZCV) بلوحة الإنذار عبر وحدات المراقبة باستخدام حساس التدفق (Waterflow) ومفتاح العبث (Tamper).",
      descEn: "Interfacing Zone Control Valve stations with the FACP via monitor modules for Waterflow alarm and Tamper supervisory signals.",
      file: "Video_19.mp4", youtubeId: "rtlq7zU1dPk", thumb: "./video-19.webp",
      topicAr: "محطة الزون كنترول وربطها بلوحة إنذار الحريق", topicEn: "ZCV Station & Fire Alarm Panel Integration",
      lessons: ["5.19", "5.39", "5.40", "5.6"], primaryLesson: "5.19",
      calcs: ["calc_13"], topics: [6, 11, 12]
    },
    {
      id: "vid-20", n: 20, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "إزاي الكهربا مابتقطعش عن الأماكن الحساسة أبدًا",
      titleEn: "How Critical Facilities Never Lose Power",
      descAr: "خطة الاستمرارية ذات المراحل الثلاث: Online UPS بزمن تحويل صفر مللي ثانية، ثم ATS ومولد احتياطي خلال 10 ثوانٍ، وقواعد تغذية طلمبات الحريق.",
      descEn: "Three-stage power continuity: Online UPS (0 ms), ATS with NFPA 110 Type 10 standby generator, and dedicated fire pump rules.",
      file: "Video_20.mp4", youtubeId: "4AqA4s5C-3M", thumb: "./video-20.webp",
      topicAr: "استمرارية التغذية للأحمال الحرجة والـ ATS والمولدات", topicEn: "Critical Load Continuity, ATS & Standby Power",
      lessons: ["3.28", "3.26", "3.27", "3.35", "5.2"], primaryLesson: "3.28",
      calcs: ["calc_6", "calc_7"], topics: [3, 17, 18]
    },
    {
      id: "vid-21", n: 21, cat: "plumb", catAr: "السباكة والمياه", catEn: "Water & Plumbing",
      titleAr: "إزاي الماية بتوصل للأدوار العالية في المباني؟",
      titleEn: "How Water Reaches Upper Floors in Tall Buildings",
      descAr: "مسار التغذية في مبنى 10 أدوار من شبكة المدينة للخزان الأرضي ثم المضخات والخزان العلوي وصواعد التوزيع وصمامات عدم الرجوع.",
      descEn: "Domestic water supply path in a 10-story building: municipal feed, ground tank, booster pumps, roof tank, gravity risers, and check valves.",
      file: "Video_21.mp4", youtubeId: "li-w5uBVPiI", thumb: "./video-21.webp",
      topicAr: "تغذية المياه ومضخات الرفع للمباني متعددة الأدوار", topicEn: "Domestic Water Supply & Booster Pumping",
      lessons: ["4.4", "4.7", "4.49", "4.51", "4.52", "4.54"], primaryLesson: "4.4",
      calcs: ["calc_9", "calc_10", "calc_11"], topics: [21]
    },
    {
      id: "vid-22", n: 22, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "إزاي أنظمة إنذار الحريق الذكية بتعرف مكان الخطر؟",
      titleEn: "How Smart Addressable Fire Alarm Systems Pinpoint Danger",
      descAr: "الفرق بين كواشف الدخان والحرارة وأماكن استخدامها، مسافات التركيب، العنوان الرقمي لكل كاشف، وتنفيذ مصفوفة السبب والنتيجة.",
      descEn: "Smoke vs. heat detectors, spacing rules, digital device addressing, second-detector verification, and Cause & Effect actions.",
      file: "Video_22.mp4", youtubeId: "oqHPzA6bEhw", thumb: "./video-22.webp",
      topicAr: "أنظمة الإنذار المعنونة ومصفوفة السبب والنتيجة", topicEn: "Addressable Fire Alarm & Cause-and-Effect",
      lessons: ["5.5", "5.6", "5.7", "5.12", "5.28", "5.29"], primaryLesson: "5.5",
      calcs: ["calc_12"], topics: [6]
    },
    {
      id: "vid-23", n: 23, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "إزاي بنطفي حرايق غرف الكهرباء من غير مية؟",
      titleEn: "How Electrical Room Fires Are Extinguished Without Water",
      descAr: "الإطفاء بالغازات النظيفة (FM-200) ومقارنتها بـ CO2، تفعيل الكاشفين المزدوج، العد التنازلي، فصل التكييف، الإطلاق خلال أقل من 10 ثوانٍ، وحكم إغلاق الغرفة.",
      descEn: "Clean agent suppression (FM-200) vs CO2, double-knock detection, pre-discharge countdown, HVAC shutdown, <10 s discharge, and room integrity.",
      file: "Video_23.mp4", youtubeId: "SsXFqdAJHbE", thumb: "./video-23.webp",
      topicAr: "الإطفاء بالغازات النظيفة (FM-200 وCO2) لغرف الكهرباء", topicEn: "Gas Fire Suppression (FM-200 & CO2)",
      lessons: ["5.21", "5.22", "5.49", "5.50", "5.59"], primaryLesson: "5.21",
      calcs: [], topics: [8, 13, 14, 15]
    },
    {
      id: "vid-24", n: 24, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "إزاي تختار ستارتر الموتور المناسب لشغلك",
      titleEn: "How to Choose the Right Motor Starter for Your Job",
      descAr: "مقارنة عملية بين التشغيل المباشر (DOL)، ستار-دلتا، السوفت ستارتر (Soft Starter)، والإنفرتر (VFD) من حيث تيار البدء والسلاسة والتحكم بالسرعة.",
      descEn: "Practical comparison of DOL, Star-Delta, Soft Starter, and VFD by starting current, mechanical smoothness, and speed control.",
      file: "Video_24.mp4", youtubeId: "NVAdT9AbQ-U", thumb: "./video-24.webp",
      topicAr: "طرق بدء تشغيل المحركات (DOL / Star-Delta / Soft Starter / VFD)", topicEn: "Motor Starting Methods & VFD Selection",
      lessons: ["3.14", "3.15", "3.13", "3.12"], primaryLesson: "3.14",
      calcs: ["calc_6", "calc_10"], topics: [7, 21]
    },
    {
      id: "vid-25", n: 25, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "إزاي شبكة مياه الحريق بتحمي المباني؟",
      titleEn: "How the Fire Water Network Protects Buildings",
      descAr: "غرفة الطلمبات (كهرباء، ديزل، جوكي)، الصاعد الرطب، صناديق الحريق، الرشاشات ذات البلبة الحرارية المستقلة، والاختبارات الدورية.",
      descEn: "Pump room coordination, wet riser, fire hose cabinets (FHC), independent thermal-bulb sprinklers, and weekly/annual testing.",
      file: "Video_25.mp4", youtubeId: "hm1exfa-rVQ", thumb: "./video-25.webp",
      topicAr: "شبكة مياه الحريق والرشاشات والصاعد الرطب", topicEn: "Fire Water Network, Sprinklers & Standpipes",
      lessons: ["5.2", "5.35", "5.41", "5.19"], primaryLesson: "5.2",
      calcs: ["calc_13", "calc_11", "calc_9"], topics: [9, 11, 12, 21]
    },
    {
      id: "vid-26", n: 26, cat: "plumb", catAr: "السباكة والمياه", catEn: "Water & Plumbing",
      titleAr: "أسرار شبكة الصرف المدفونة",
      titleEn: "Secrets of the Buried Drainage Network",
      descAr: "نموذج ثلاثي الأبعاد يوضح ميول المواسير الأفقية، الوصلات المائلة، عمود الصرف الرأسي، عمود التهوية، طبة التسليك، غرفة التفتيش، والربط بالصرف الرئيسي.",
      descEn: "3D walkthrough of sloped branch pipes, swept junctions, soil stack, vent pipe, cleanout cap, inspection chamber, and main sewer tie-in.",
      file: "Video_26.mp4", youtubeId: "HxoYR3ZwAhw", thumb: "./video-26.webp",
      topicAr: "شبكات الصرف الصحي المدفونة والتهوية وغرف التفتيش", topicEn: "Buried Drainage Networks, Stacks & Inspection Chambers",
      lessons: ["4.9", "4.21", "4.25", "4.27", "4.29", "4.30", "4.31"], primaryLesson: "4.9",
      calcs: ["calc_11"], topics: [3]
    },
    {
      id: "vid-27", n: 27, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "محاكاة للوحة تحسين معامل القدرة (APFC)",
      titleEn: "APFC Panel Simulation: Automatic Power Factor Control",
      descAr: "محاكاة ثلاثية الأبعاد لمكونات لوحة تحسين معامل القدرة الأوتوماتيكية: التغذية ثلاثية الأطوار، الباسبار النحاسي، محول التيار (CT Sensing)، متحكم معامل القدرة (PFC Controller)، قواطع وكونتاكتورات المكثفات، وبنك المكثفات لتعويض القدرة التفاعلية.",
      descEn: "3D simulation of an Automatic Power Factor Control (APFC) panel showing three-phase supply, copper busbars, CT sensing, PFC controller, breakers/contactors, and capacitor bank switching for reactive power compensation.",
      file: "Video_27.mp4", youtubeId: "dQhXuAM8z_o", thumb: "./video-27.webp",
      topicAr: "لوحات تحسين معامل القدرة (APFC) وبنك المكثفات", topicEn: "APFC Panels & Reactive Power Compensation",
      lessons: ["3.30", "3.02", "3.18"], primaryLesson: "3.30",
      calcs: ["pf", "calc_15", "calc_16"], topics: [3, 7, 17]
    },
    {
      id: "vid-28", n: 28, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "مكونات لوحة التوزيع الرئيسية وقاطع التفريغ (VCB)",
      titleEn: "Main Switchgear Panel & Vacuum Circuit Breaker (VCB) Components",
      descAr: "محاكاة ثلاثية الأبعاد لمكونات خلية التوزيع الرئيسية للجهد المتوسط: الباسبار النحاسي (R, Y, B)، قاطع التفريغ (Vacuum Interrupter)، محولات التيار (CT)، ريلاي الحماية، ومفتاح التأريض.",
      descEn: "3D cutaway of a main MV switchgear panel showing copper busbars (R, Y, B), vacuum interrupter, current transformers (CT), protection relay, earthing switch, and trip action.",
      file: "Video_28.mp4", youtubeId: "FBSJNjQvRLA", thumb: "./video-28.webp",
      topicAr: "لوحات التوزيع الرئيسية وخلايا الجهد المتوسط (VCB)", topicEn: "Main Switchgear & MV Vacuum Circuit Breakers",
      lessons: ["3.18", "3.08", "3.20", "3.71"], primaryLesson: "3.18",
      calcs: ["calc_4"], topics: [2, 18, 19, 20, 22]
    },
    {
      id: "vid-29", n: 29, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "مكونات المولد الديزل الاحتياطي وآلية تشغيله",
      titleEn: "Diesel Generator (DG) Components & Automatic Backup Operation",
      descAr: "عرض تفكيكي ثلاثي الأبعاد لأجزاء المولد الديزل: المحرك، المولد (Alternator)، الرديتر، العادم، بطارية البدء، وحدة التحكم (DG Controller)، والتشغيل التلقائي وقت الطوارئ.",
      descEn: "3D exploded view of a standby diesel generator covering the engine, alternator, radiator, exhaust silencer, starting battery, DG controller, and automatic startup.",
      file: "Video_29.mp4", thumb: "./video-29.webp",
      topicAr: "المولدات الاحتياطية (Diesel Generator) والتشغيل التلقائي", topicEn: "Standby Diesel Generators & Backup Supply",
      lessons: ["3.26", "3.27", "3.29"], primaryLesson: "3.26",
      calcs: ["calc_6"], topics: [3, 17]
    },
    {
      id: "vid-30", n: 30, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "مكونات توربين الرياح (الطاحونة الهوائية)",
      titleEn: "Wind Turbine Components & Clean Power Generation",
      descAr: "تشريح ثلاثي الأبعاد لتوربين الرياح: ريش الدوار، محور الدوران الرئيسي، صندوق التروس (Gearbox)، المولد الكهربائي، نظام الكبح، نظام التوجيه (Yaw Drive)، البرج، والربط بالشبكة.",
      descEn: "3D breakdown of a wind turbine: rotor blades, hub, main shaft, gearbox, generator, brake system, yaw drive, nacelle, tower, and substation grid connection.",
      file: "Video_30.mp4", thumb: "./video-30.webp",
      topicAr: "توليد الطاقة المتجددة وتوربينات الرياح", topicEn: "Renewable Energy & Wind Turbines",
      lessons: ["3.42", "3.43", "3.02"], primaryLesson: "3.42",
      calcs: ["calc_15", "calc_16"], topics: [2]
    },
    {
      id: "vid-31", n: 31, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "ليه مش كل اللمبات بتطفي لما الكهربا تقطع؟ (أولويات الأحمال)",
      titleEn: "Why Some Lights Stay On During an Outage (Load Prioritization)",
      descAr: "تقسيم الأحمال في المنشآت الحرجة إلى 3 مستويات: أحمال حيوية عبر Online UPS (0 مللي ثانية)، أحمال طوارئ وسلامة عبر ATS والمولد (10 ثوانٍ)، وأحمال اختيارية تُفصل عمداً لحماية المولد.",
      descEn: "Three-tier emergency load shedding: vital loads on Online UPS (0 ms), life-safety loads on ATS + generator (10 s), and optional loads intentionally shed to protect generator capacity.",
      file: "Video_31.mp4", thumb: "./video-31.webp",
      topicAr: "ترتيب أولويات الأحمال وفصل الأحمال غير الحرجة (Load Shedding)", topicEn: "Emergency Load Prioritization & Load Shedding",
      lessons: ["3.35", "3.28", "3.29", "3.86"], primaryLesson: "3.35",
      calcs: ["calc_6", "calc_7", "calc_14"], topics: [17]
    },
    {
      id: "vid-32", n: 32, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "لغز لوحات الكنترول: الفرق بين الكونتاكتور والريليه",
      titleEn: "Control Panel Explained: Contactor vs Relay & Protection Teams",
      descAr: "تقسيم مكونات لوحة التحكم إلى 3 فرق: الحماية (القاطع مقابل الفيوز)، العضلات والمخ (الكونتاكتور للأحمال الثقيلة مقابل الريليه لإشارات التحكم)، والتخصص (الأوفر لود والتايمر).",
      descEn: "Breaking a control panel into 3 teams: protection (CB vs fuse), muscles & brain (contactor vs relay), and specialists (thermal overload & timers).",
      file: "Video_32.mp4", thumb: "./video-32.webp",
      topicAr: "الفرق بين الكونتاكتور والريليه والقواطع والفيوزات", topicEn: "Contactor vs Relay & Control Panel Components",
      lessons: ["3.12", "3.14"], primaryLesson: "3.12",
      calcs: [], topics: [7]
    },
    {
      id: "vid-33", n: 33, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "كيف يروّض بادئ الحركة المباشر (DOL) طاقة المحركات؟",
      titleEn: "How a Direct-On-Line (DOL) Starter Safely Starts Motors",
      descAr: "شرح تفصيلي لدائرة التشغيل المباشر (DOL): تيار الإقلاع (حتى 10 أضعاف)، دور الكونتاكتور المغناطيسي، وآلية حماية الأوفر لود الحراري عبر تقوس الشرائح المعدنية (Bimetal).",
      descEn: "Deep dive into DOL starting: 10× inrush current, magnetic contactor switching, and bimetal thermal overload relay protection during stalled or prolonged starts.",
      file: "Video_33.mp4", thumb: "./video-33.webp",
      topicAr: "التشغيل المباشر (DOL) وحماية المحركات من تيار الإقلاع", topicEn: "DOL Starter & Bimetal Overload Protection",
      lessons: ["3.14", "3.12", "3.13"], primaryLesson: "3.14",
      calcs: ["calc_10", "calc_6"], topics: [7, 21]
    },
    {
      id: "vid-34", n: 34, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "إزاي المنشآت بتدير الطاقة الشمسية والكهربا مع بعض؟",
      titleEn: "How Facilities Manage Solar, Batteries, Grid & Generators Together",
      descAr: "دور الإنفرتر الهجين (Hybrid Inverter) وتقنية MPPT في ترتيب أولوية الطاقة (الشمس ← البطاريات ← الشبكة/المولد)، وتبريد بطاريات الطوارئ، والنقل السلس عبر مفتاح ATS المغلق.",
      descEn: "How Hybrid Inverters with MPPT manage solar, battery, grid, and generator priorities, battery cooling requirements, and closed-transition ATS transfers under 100 ms.",
      file: "Video_34.mp4", youtubeId: "vr4ov1_ltYY", thumb: "./video-34.webp",
      topicAr: "الإنفرتر الهجين (Hybrid Inverter) والطاقة الشمسية والـ ATS", topicEn: "Hybrid Solar Inverters, MPPT & Closed-Transition ATS",
      lessons: ["3.42", "3.43", "3.44"], primaryLesson: "3.42",
      calcs: ["solar", "calc_18", "calc_19", "calc_20"], topics: [17]
    },
    {
      id: "vid-35", n: 35, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "إزاي بنحسب حجم خزان الحريق بدقة؟",
      titleEn: "How to Accurately Calculate Fire Water Tank Volume",
      descAr: "مثال حسابي وفق NFPA 13 لمبنى خطورة عادية: تدفق الرشاشات (225 GPM) + احتياطي الخراطيم (250 GPM) = 475 GPM × 60 دقيقة ≈ أكثر من 100 م³ (28,500 جالون) مخصصة للطوارئ.",
      descEn: "Step-by-step NFPA 13 Ordinary Hazard calculation: 225 GPM sprinklers + 250 GPM hose allowance = 475 GPM × 60 min ≈ 100+ m³ (28,500 gal) dedicated reserve.",
      file: "Video_35.mp4", youtubeId: "mGOt0v1Ej5g", thumb: "./video-35.webp",
      topicAr: "حساب سعة خزانات مياه الحريق وفق NFPA 13", topicEn: "Fire Water Tank Sizing (NFPA 13)",
      lessons: ["5.2", "5.41", "5.19"], primaryLesson: "5.2",
      calcs: ["calc_9", "calc_13"], topics: [9, 11]
    },
    {
      id: "vid-36", n: 36, cat: "fire", catAr: "الحريق والسلامة", catEn: "Fire & Safety",
      titleAr: "إزاي بنحسب سعة مضخة الحريق؟ (طريقة الكثافة والمساحة)",
      titleEn: "How to Size a Fire Pump (Density-Area Method)",
      descAr: "شرح طريقة الكثافة والمساحة لتحديد تدفق مضخة الحريق بدقة: مساحة تشغيل 1500 قدم² × كثافة 0.15 = 225 GPM للرشاشات + 250 GPM احتياطي خراطيم = 475 GPM.",
      descEn: "Calculating fire pump flow rate via the density-area method: 1,500 ft² × 0.15 GPM/ft² = 225 GPM sprinklers + 250 GPM hose allowance = 475 GPM total.",
      file: "Video_36.mp4", youtubeId: "PTm8_2IpI7o", thumb: "./video-36.webp",
      topicAr: "حساب سعة وتدفق مضخات الحريق (GPM)", topicEn: "Fire Pump Capacity Sizing (Density-Area)",
      lessons: ["5.2", "5.35", "5.41"], primaryLesson: "5.2",
      calcs: ["calc_13", "calc_10", "calc_11"], topics: [9, 11, 21]
    },
    {
      id: "vid-37", n: 37, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "إزاي تختار الـ UPS الصح؟ (Offline مقابل Line-Interactive مقابل Online)",
      titleEn: "How to Choose the Right UPS: Offline vs Line-Interactive vs Online",
      descAr: "مقارنة عملية بين أنواع الـ UPS الثلاثة: Offline لأجهزة المكاتب العادية، Line-Interactive المزود بمنظم جهد (AVR)، وOnline Double Conversion بزمن تحويل صفر للأحمال الحرجة.",
      descEn: "Practical comparison of Offline UPS, Line-Interactive UPS with AVR, and Online Double Conversion UPS (0 ms transfer time) for critical loads.",
      file: "Video_37.mp4", youtubeId: "A5emgQ6C7Y4", thumb: "./video-37.webp",
      topicAr: "أنواع الـ UPS الثلاثة ومعايير الاختيار", topicEn: "UPS Topologies & Selection Guide",
      lessons: ["3.28", "3.29", "3.35"], primaryLesson: "3.28",
      calcs: ["calc_7"], topics: [3, 17]
    },
    {
      id: "vid-38", n: 38, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "إزاي تفهم أي لوحة تحكم كهربائية؟ (MCB وRCD والكونتاكتور)",
      titleEn: "How to Understand Any Electrical Control Panel (MCB, RCD & Protection)",
      descAr: "بناء لوحة التحكم خطوة بخطوة: حماية الأجهزة بقاطع MCB، حماية الإنسان من الصعق بقاطع التسريب الأرضي RCD بحساسية 30 مللي أمبير، الكونتاكتور، الأوفر لود، التايمر، وريلاي الفازات.",
      descEn: "Step-by-step control panel architecture covering MCB short-circuit protection, RCD (30 mA) shock protection, contactor, thermal overload, timer, and phase relay.",
      file: "Video_38.mp4", thumb: "./video-38.webp",
      topicAr: "فهم لوحات التحكم وحماية التسريب الأرضي (RCD 30mA)", topicEn: "Control Panel Wiring & RCD Shock Protection",
      lessons: ["3.06", "3.09", "3.12", "3.19"], primaryLesson: "3.19",
      calcs: ["calc_4"], topics: [7, 17]
    },
    {
      id: "vid-39", n: 39, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "الباس واي (Busway): مكوناته وطريقة تركيبه خطوة بخطوة",
      titleEn: "Busway (Busduct): Components & Step-by-Step Installation",
      descAr: "مقارنة الباس واي (Busduct) بصواني الكابلات، مقطعه الداخلي (3P+N+PE)، ربط الوصلات بمفتاح العزم، قطع التوجيه والتمدد، صناديق التغذية (Plug-in وBolt-on)، حواجز الحريق، واختبار الميجر قبل التشغيل.",
      descEn: "Busway vs. cable tray overview, 3P+N+PE cross-section, torque-wrench joint tightening, fittings and expansion units, plug-in vs. bolt-on tap-off boxes, fire barriers, and Megger insulation testing.",
      file: "Video_39.mp4", thumb: "./video-39.webp",
      topicAr: "أنظمة القضبان المغلفة (Busway / Busduct) وتركيبها", topicEn: "Busway / Busduct Systems & Installation",
      lessons: ["3.20", "3.18", "3.38"], primaryLesson: "3.20",
      calcs: ["calc_5"], topics: [1, 2, 18, 22]
    },
    {
      id: "vid-40", n: 40, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "أنواع القواطع الكهربائية والفرق بين MCB وMCCB وACB",
      titleEn: "Circuit Breaker Types: MCB vs. MCCB vs. ACB",
      descAr: "مقارنة شاملة بين القواطع الفرعية MCB (منحنيات B/C/D، معيار IEC 60898-1)، والقواطع المقولبة MCCB (25–150 kA)، والقواطع الهوائية ACB (الانتقائية Icw، معيار IEC 60947-2)، وقاعدة الاختيار Icu > Isc وIb ≤ In ≤ Iz.",
      descEn: "Comprehensive comparison of MCB (B/C/D curves, IEC 60898-1), MCCB (16–1600 A, 25–150 kA), and ACB (630–6300 A, Icw selectivity, IEC 60947-2) with Icu > Isc and Ib ≤ In ≤ Iz sizing rules.",
      file: "Video_40.mp4", youtubeId: "3z6-Um1H7lQ", thumb: "./video-40.webp",
      topicAr: "مقارنة القواطع الكهربائية ومعايير اختيارها (IEC)", topicEn: "Circuit Breaker Types & IEC Selection Criteria",
      lessons: ["3.06", "3.07", "3.08", "3.24"], primaryLesson: "3.06",
      calcs: ["calc_4"], topics: [7, 18, 20, 22]
    },
    {
      id: "vid-41", n: 41, cat: "elec", catAr: "الكهرباء", catEn: "Electrical",
      titleAr: "دفن كابلات الجهد المنخفض والمتوسط: ما الفرق؟",
      titleEn: "Direct-Buried LV vs. MV Cables: Depth & Protection",
      descAr: "أعماق الدفن القياسية لكابلات الجهد المنخفض (~70–80 سم) والمتوسط (~1 متر)، الفرشة الرملية، البلاط أو الطوب الواقي، شريط التحذير (~30 سم تحت سطح الأرض)، ومواسير العبور (Duct Bank) تحت الطرق.",
      descEn: "Standard trench depths for LV (~70–80 cm) vs. MV (~1 m) cables, sand bedding, protective tiles/bricks, warning tape (~30 cm below grade), and road-crossing duct banks.",
      file: "Video_41.mp4", thumb: "./video-41.webp",
      topicAr: "حفر ودفن وحماية كابلات الجهد المنخفض والمتوسط", topicEn: "LV & MV Cable Trenching, Bedding & Protection",
      lessons: ["3.21", "3.38", "3.39", "3.04"], primaryLesson: "3.21",
      calcs: ["calc_4", "calc_5"], topics: [1, 18, 19, 20, 22]
    },
    {
      id: "vid-42", n: 42, cat: "plumb", catAr: "السباكة والمياه", catEn: "Water & Plumbing",
      titleAr: "سر ماسورة السطوح: إزاي شبكة الصرف الصحي بتشتغل؟",
      titleEn: "The Rooftop Vent Pipe Secret: How Drainage Works",
      descAr: "توازن الضغط داخل شبكة الصرف بالجاذبية، دور الحاجز المائي (P-Trap)، ظاهرة الشفط العكسي بالضغط السالب، أهمية ماسورة التهوية على السطح، واختبار الدخان (Smoke Test) وفق IPC 2021.",
      descEn: "Pressure balance in gravity drainage, P-trap water seals, negative-pressure siphoning prevention, rooftop vent stacks, and smoke testing per IPC 2021.",
      file: "Video_42.mp4", thumb: "./video-42.webp",
      topicAr: "تهوية شبكة الصرف الصحي والـ P-Trap واختبار الدخان", topicEn: "Drainage Venting, P-Traps & Smoke Testing",
      lessons: ["4.9", "4.21", "4.25", "4.27", "4.29", "4.30"], primaryLesson: "4.9",
      calcs: ["calc_11"], topics: [3]
    },
    {
      id: "vid-43", n: 43, cat: "elev", catAr: "المصاعد", catEn: "Elevators",
      titleAr: "فكرة عمل المصاعد الكهربائية وأنظمة الأمان",
      titleEn: "How Elevators Work: Mechanics & Safety Systems",
      descAr: "مبدأ عمل المصعد: البئر، المحرك الكهربائي وبكرة الجر، ثقل الموازنة، قضبان التوجيه، منظم السرعة الزائدة وفرامل الأمان، حساسات الأدوار، وأقفال الأبواب الأوتوماتيكية.",
      descEn: "Core elevator principles covering the shaft, traction motor and sheave, counterweight, guide rails, overspeed governor and safety brakes, floor sensors, and door interlocks.",
      file: "Video_43.mp4", thumb: "./video-43.webp",
      topicAr: "مبدأ عمل المصاعد ومكوناتها وأنظمة الأمان", topicEn: "Elevator Working Principles & Safety Systems",
      lessons: ["6.1"], primaryLesson: "6.1",
      calcs: ["calc_27"], topics: [3, 17]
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
    if (vid.youtubeId) {
      var frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(vid.youtubeId) + "?autoplay=1&rel=0";
      frame.title = titleEl.textContent;
      frame.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.style.cssText = "width:min(100%,420px);aspect-ratio:9/16;max-height:75vh;border:0;display:block;margin:0 auto;background:#000";
      playerBox.appendChild(frame);
    } else {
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
    }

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