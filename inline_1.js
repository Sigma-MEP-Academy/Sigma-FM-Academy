
    const STORAGE_KEY = "sigma_fm_v5_progress";
    let completedLessons = {};
    try {
      completedLessons = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch (e) {
      completedLessons = {};
    }

    function saveProgress() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(completedLessons));
      } catch (e) {}
    }

    // Smart image path resolver: tries "./<same-dir-as-html>/<file>" first, then "./hvac course images/" or "./electrical course images/"
    const escAttr = (t) => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

    window.getDiagramSrc = function(moduleId, fileName) {
      return encodeURI("./" + fileName);
    };

    window.getDiagramFallbackSrc = function(moduleId, fileName) {
      const folder = Number(moduleId) === 1 ? "hvac course images" : "electrical course images";
      return encodeURI("./" + folder + "/" + fileName);
    };

    window.handleDiagramImgError = function(imgEl) {
      const stage = Number(imgEl.getAttribute("data-stage") || "0");
      const fileName = String(imgEl.getAttribute("data-file") || "").replace(/^\.\//, "");
      const modId = Number(imgEl.getAttribute("data-module") || "2");
      const baseName = fileName.split("/").pop();
      let candidates = [];
      const add = (p) => { if (p && !candidates.includes(p)) candidates.push(p); };

      // For FM and elevator plates, data-file already contains the folder name.
      // Never prepend the same folder twice; try the canonical folder, case variants,
      // common legacy folders, and finally the repository root.
      if (modId === 0 || modId === 5) {
        const primary = modId === 0 ? "fm-plates" : "elevator-plates";
        const variants = modId === 0
          ? ["fm-plates", "FM-plates", "FM-Plates", "images", "assets"]
          : ["elevator-plates", "Elevator-plates", "Elevator-Plates", "images", "assets"];
        if (fileName.includes("/")) add("./" + fileName);
        variants.forEach(folder => add("./" + folder + "/" + baseName));
        add("./" + baseName);
      } else {
        const folders = modId >= 8 ? ["soft-services-images", "images", "assets"] : modId === 1
          ? ["hvac course images", "hvac-course-images", "Air Filters", "Air balance", "images", "assets"]
          : modId === 3 ? ["plumbing-course-images", "plumbing course images", "images", "assets"]
          : modId === 4 ? ["fire-course-images", "fire course images", "images", "assets"]
          : modId === 7 ? ["bms course images", "bms-course-images", "electrical course images", "electrical-course-images", "images", "assets"]
          : ["electrical course images", "electrical-course-images", "images", "assets"];
        if (fileName.includes("/")) add("./" + fileName);
        folders.forEach(folder => { add("./" + folder + "/" + baseName); add("./" + folder + "/" + baseName.toLowerCase()); });
        add("./" + baseName.toLowerCase());
      }

      if (stage < candidates.length && fileName) {
        imgEl.setAttribute("data-stage", String(stage + 1));
        imgEl.src = new URL(encodeURI(candidates[stage]), document.baseURI).href;
      } else {
        const wrap = imgEl.closest(".lesson-diagram-wrap");
        if (wrap) wrap.style.display = "none";
        else imgEl.style.display = "none";
        console.warn("Sigma Academy: image unavailable", { module: modId, file: fileName, tried: candidates });
      }
    };

    window.openDiagramLightbox = function(src, caption) {
      const modal = document.getElementById("diagramLightbox");
      const img = document.getElementById("lightboxImg");
      const cap = document.getElementById("lightboxCaption");
      img.src = src;
      cap.textContent = caption;
      modal.classList.add("open");
    };

    window.closeDiagramLightbox = function(event, forceClose) {
      if (forceClose || event.target.id === "diagramLightbox") {
        document.getElementById("diagramLightbox").classList.remove("open");
      }
    };

    const MODULES = [
      // Hard Services (1 - 7)
      {
        id: 1, group: "hard",
        titleAr: "1. التكييف والتهوية (HVAC)", titleEn: "1. HVAC Systems",
        levelAr: "متوسط إلى متقدم", levelEn: "Intermediate to Advanced",
        durationAr: "34 درساً ولوحة", durationEn: "34 lessons & plates",
        learnAr: [
          "فهم محطات التبريد (Chillers) ودورتها ومؤشرات الأداء (kW/RT وCOP وIPLV) ومكوناتها الرئيسية",
          "تصميم وتشغيل شبكات المياه المبردة وتحديد أقطار المواسير، وأبراج التبريد ودوائر مياه المكثف",
          "إتقان أنظمة VRF/VRV: الأنواع والتكوينات والوحدات الداخلية والخارجية ومواسير النحاس وREFNET",
          "التركيب والاختبار والتشغيل والتحكم الكهربائي، والتصميم والحسابات، وأعطال الصيانة الوقائية وتنفيذ المشروع المتكامل",
          "أنواع فلاتر الهواء وتصنيفها وخطوات موازنة الهواء والتقرير النهائي"
        ],
        learnEn: [
          "Understand chiller plants, their cycle, performance indicators (kW/RT, COP, IPLV) and major components",
          "Design and operate chilled water networks, size pipes, and handle cooling towers and condenser water loops",
          "Master VRF/VRV systems: types, configurations, indoor/outdoor units, copper piping and REFNET joints",
          "Install, test, commission and control VRF systems; design calculations, troubleshooting, PM and full project execution",
          "Air filter types and ratings, air balancing procedure and final report"
        ],
        lessons: [
          { secAr: "1) أساسيات ومفاهيم التبريد والتكييف", secEn: "1) Refrigeration & Air-Conditioning Fundamentals", code: "1.01", ar: "نظرة عامة على محطات التبريد (Chillers) ودورة التبريد (01)", en: "Chiller Plant Overview & Refrigeration Cycle (01)", imgFile: "hvac-01-chiller-overview-cycle.jpg", noteAr: "تعريف المبرد وأهداف التعلم، ودورة الانضغاط البخاري، ومؤشرات الأداء: سعة التبريد (1 RT = 12,000 Btu/h = 3.517 kW) وkW/RT وCOP وIPLV. المرجع: AHRI 550/590 وASHRAE 90.1، وفي السعودية SBC 601.", noteEn: "What a chiller is, the vapour-compression cycle and key performance indicators: capacity (1 RT = 12,000 Btu/h = 3.517 kW), kW/RT, COP and IPLV. Reference: AHRI 550/590, ASHRAE 90.1 and SBC 601 in Saudi Arabia." },
          { secAr: "1) أساسيات ومفاهيم التبريد والتكييف", secEn: "1) Refrigeration & Air-Conditioning Fundamentals", code: "1.15", ar: "معايير تصميم واختيار أنظمة HVAC (15)", en: "HVAC Design & Selection Criteria (15)", imgFile: "hvac-15-design-selection-criteria.jpg", noteAr: "معايير الاختيار (الأحمال، السعات، معامل التنوع، نسبة التوافق، حدود المواسير)، وحساب الحمل الكلي Qtotal = Qsensible + Qlatent، ومعامل التنوع النموذجي 70% – 90% (مثال: حمل موصل 20 kW × 0.8 = 16 kW). المرجع: ASHRAE Handbook Fundamentals وSBC 601.", noteEn: "Selection criteria (loads, capacities, diversity, combination ratio, piping limits), total load Qtotal = Qsensible + Qlatent, and typical diversity of 70% – 90% (example: 20 kW connected × 0.8 = 16 kW). Reference: ASHRAE Handbook Fundamentals and SBC 601." },
          { secAr: "2) مكونات وأنواع أنظمة التكييف المركزي", secEn: "2) Central Air-Conditioning Components & Types", code: "1.02", ar: "المعدات الرئيسية ومكونات المبرد (02)", en: "Chiller Major Equipment & Components (02)", imgFile: "hvac-02-chiller-components.jpg", noteAr: "المخطط النموذجي لمحطة التبريد: الضاغط والمكثف والمبخر ومضخات الماء المثلج ومياه المكثف وبرج التبريد، ودور كل مكوّن في نقل الحرارة. المرجع: SBC 501 (الكود الميكانيكي السعودي) وASHRAE 15 لسلامة أنظمة التبريد.", noteEn: "Typical chiller plant layout: compressor, condenser, evaporator, chilled and condenser water pumps and cooling tower, and the role of each component in heat transfer. Reference: SBC 501 (Saudi Mechanical Code) and ASHRAE 15 for refrigeration safety." },
          { secAr: "2) مكونات وأنواع أنظمة التكييف المركزي", secEn: "2) Central Air-Conditioning Components & Types", code: "1.03", ar: "شبكة المياه المبردة CHW وتحديد أقطار المواسير (03)", en: "Chilled Water (CHW) System Layout & Pipe Sizing (03)", imgFile: "hvac-03-chw-layout-pipe-sizing.jpg", noteAr: "أنظمة Primary Only وPrimary-Secondary، ومخطط التغذية بالمياه المبردة (إمداد ≈ 6°C) إلى وحدات AHU وFCU، وأسس اختيار قطر الماسورة (DN) حسب التدفق والسرعة. المرجع: ASHRAE Handbook (HVAC Systems and Equipment) وSBC 501.", noteEn: "Primary-only and primary-secondary systems, the CHW supply layout (≈ 6°C) feeding AHUs and FCUs, and pipe-size selection (DN) from flow and velocity. Reference: ASHRAE Handbook (HVAC Systems and Equipment) and SBC 501." },
          { secAr: "2) مكونات وأنواع أنظمة التكييف المركزي", secEn: "2) Central Air-Conditioning Components & Types", code: "1.04", ar: "أبراج التبريد ودائرة مياه المكثف (04)", en: "Cooling Tower & Condenser Water System (04)", imgFile: "hvac-04-cooling-tower-cw.jpg", noteAr: "طرد حرارة المكثف إلى الجو، وأنواع الأبراج (Counter Flow وCross Flow)، ومسار المياه الساخنة والمبردة، وتقليل استهلاك المياه ومنع نمو بكتيريا الليجيونيلا. المرجع: ASHRAE 188 وCTI وSBC 501.", noteEn: "Rejecting condenser heat to atmosphere, tower types (counter flow and cross flow), hot/cooled water paths, water-use control and Legionella prevention. Reference: ASHRAE 188, CTI and SBC 501." },
          { secAr: "2) مكونات وأنواع أنظمة التكييف المركزي", secEn: "2) Central Air-Conditioning Components & Types", code: "1.19", ar: "عداد BTU في منظومة الماء المبرد", en: "BTU Meter in a Chilled Water System", imgFile: "hvac-btu-meter-chilled-water.jpg", noteAr: "يقيس العداد الطاقة الحرارية التي يسحبها المستهلك من الماء المبرد من تدفق الماء وفرق الحرارة بين الراجع والمغذي: Q = GPM × 500 × ΔT (BTU/ساعة). المكونات: حساس تدفق (مغناطيسي أو فوق صوتي)، حساسا حرارة على خطي المغذي والراجع، ووحدة حاسب BTU للعرض والتسجيل والفوترة. يُركَّب على الخط الراجع (أو المغذي) مع طول مستقيم قبل حساس التدفق وبعده وفق تعليمات المصنّع.", noteEn: "The meter measures the heat a consumer draws from chilled water from the flow rate and the supply-return temperature difference: Q = GPM x 500 x delta-T (BTU/h). Components: a flow sensor (electromagnetic or ultrasonic), two temperature sensors on supply and return lines, and a BTU calculator unit for display, logging and billing. Install on the return (or supply) line with straight pipe before and after the flow sensor per the manufacturer." },
          { secAr: "3) نظام الـ VRF / VRV", secEn: "3) VRF / VRV Systems", code: "1.17", ar: "مقدمة أنظمة VRF وDX والمقارنة بينهما (17)", en: "Introduction to VRF & DX Systems and Comparison (17)", imgFile: "hvac-17-vrf-dx-intro.jpg", noteAr: "تعريف VRF وDX (التمدد المباشر)، ودائرة التبريد الأساسية (ضاغط، مكثف، مبخر، صمام تمدد)، وأمثلة لأنظمة Split، والمقارنة بين النظامين.", noteEn: "Defining VRF and DX (direct expansion), the basic refrigeration circuit (compressor, condenser, evaporator, expansion valve), split-system examples, and comparing the two systems." },
          { secAr: "3) نظام الـ VRF / VRV", secEn: "3) VRF / VRV Systems", code: "1.05", ar: "VRF/VRV الجزء 01: من الأساسيات إلى المتقدم (05)", en: "VRF & VRV Part 01: Basic to Advanced (05)", imgFile: "hvac-05-vrf-p01-basics.jpg", noteAr: "تعريف VRF (Variable Refrigerant Flow) وVRV (Variable Refrigerant Volume)، والمكونات الأساسية: وحدة خارجية ووحدات داخلية متعددة ومواسير نحاس. المرجع: ASHRAE 15 وISO 5149 وEN 378 لسلامة وسائط التبريد.", noteEn: "Definition of VRF (Variable Refrigerant Flow) and VRV (Variable Refrigerant Volume) and the basic components: outdoor unit, multiple indoor units and copper piping. Reference: ASHRAE 15, ISO 5149 and EN 378 for refrigerant safety." },
          { secAr: "3) نظام الـ VRF / VRV", secEn: "3) VRF / VRV Systems", code: "1.06", ar: "VRF/VRV الجزء 02: الأنواع والتكوينات (06)", en: "VRF & VRV Part 02: System Types & Configurations (06)", imgFile: "hvac-06-vrf-p02-types.jpg", noteAr: "المقارنة بين نظام الأنبوبين (Heat Pump: تبريد أو تدفئة) ونظام الثلاثة أنابيب (Heat Recovery: تبريد وتدفئة في وقت واحد)، ومتى يناسب كل منهما حسب طبيعة المبنى. تصحيح لمثال الحساب في اللوحة: عند نسبة توافق Combination Ratio = 110% تكون سعة الوحدة الخارجية = الحمل ÷ 1.1 = 150 ÷ 1.1 ≈ 136.4 kW (وليس ÷ 0.9).", noteEn: "Comparing 2-pipe heat-pump systems (cooling or heating) with 3-pipe heat-recovery systems (simultaneous cooling and heating) and when each suits the building. Correction to the plate calculation example: at a combination ratio of 110%, outdoor capacity = load ÷ 1.1 = 150 ÷ 1.1 ≈ 136.4 kW (not ÷ 0.9)." },
          { secAr: "3) نظام الـ VRF / VRV", secEn: "3) VRF / VRV Systems", code: "1.07", ar: "VRF/VRV الجزء 03: الوحدات الخارجية والداخلية (07)", en: "VRF & VRV Part 03: Outdoor & Indoor Units (07)", imgFile: "hvac-07-vrf-p03-units.jpg", noteAr: "الوحدة الخارجية (المكثف) وأنواع الوحدات الداخلية (كاسيت، مخفية Ducted وغيرها) واختيار الوحدة الداخلية حسب استخدام الفراغ وتوزيع الهواء.", noteEn: "The outdoor (condensing) unit and indoor unit types (cassette, ducted and others), and selecting indoor units by space use and air distribution." },
          { secAr: "3) نظام الـ VRF / VRV", secEn: "3) VRF / VRV Systems", code: "1.08", ar: "VRF/VRV الجزء 04: مواسير النحاس الخاصة بالفريون (08)", en: "VRF & VRV Part 04: Copper Refrigerant Piping (08)", imgFile: "hvac-08-vrf-p04-copper-piping.jpg", noteAr: "مخطط مواسير النحاس (خط السائل وخط الغاز) ووصلات REFNET، والعزل، واللحام بالنحاس مع تمرير النيتروجين لمنع الأكسدة الداخلية. المرجع: ASTM B280 لمواسير ACR وتعليمات الشركة المصنعة وSBC 501.", noteEn: "Copper piping layout (liquid and gas lines), REFNET joints, insulation, and brazing with nitrogen flow to prevent internal oxidation. Reference: ASTM B280 for ACR tube, manufacturer instructions and SBC 501." },
          { secAr: "3) نظام الـ VRF / VRV", secEn: "3) VRF / VRV Systems", code: "1.09", ar: "VRF/VRV الجزء 05: التركيب والتنفيذ بالموقع (09)", en: "VRF & VRV Part 05: Installation & Site Execution (09)", imgFile: "hvac-09-vrf-p05-installation.jpg", noteAr: "فحوصات ما قبل التركيب، وتعليق الوحدات والمواسير من السقف، وتركيب المواسير المعزولة، وأخطاء التنفيذ الشائعة مثل ميول التصريف غير الكافية. المرجع: دليل التركيب للشركة المصنعة وSBC 501.", noteEn: "Pre-installation checks, ceiling suspension of units and pipes, insulated pipe installation, and common site mistakes such as inadequate drain slope. Reference: manufacturer installation manual and SBC 501." },
          { secAr: "3) نظام الـ VRF / VRV", secEn: "3) VRF / VRV Systems", code: "1.10", ar: "VRF/VRV الجزء 06: الاختبار والتشغيل (10)", en: "VRF & VRV Part 06: Testing & Commissioning (10)", imgFile: "hvac-10-vrf-p06-commissioning.jpg", noteAr: "اختبار التسريب بالنيتروجين، والتفريغ، والتحقق من الأداء وضبط التشغيل، وتوثيق النتائج. المرجع: ASHRAE Guideline 0 (عملية التشغيل التجريبي) وتعليمات الشركة المصنعة.", noteEn: "Nitrogen leak testing, evacuation, performance verification, operation tuning and documentation of results. Reference: ASHRAE Guideline 0 (commissioning process) and manufacturer instructions." },
          { secAr: "3) نظام الـ VRF / VRV", secEn: "3) VRF / VRV Systems", code: "1.11", ar: "VRF/VRV الجزء 07: الكهرباء ونظام التحكم (11)", en: "VRF & VRV Part 07: Electrical & Control System (11)", imgFile: "hvac-11-vrf-p07-electrical-control.jpg", noteAr: "التغذية الكهربائية للوحدات، ومخطط التحكم (وحدة تحكم مركزية وربط اختياري مع BMS)، وفصل كابلات القدرة عن كابلات التحكم. المرجع: IEC 60364 وSBC 401، وبروتوكول BACnet (ASHRAE 135) عند الربط مع BMS.", noteEn: "Unit power supply, control layout (centralized controller and optional BMS link), and separating power from control cables. Reference: IEC 60364, SBC 401, and BACnet (ASHRAE 135) for BMS integration." },
          { secAr: "3) نظام الـ VRF / VRV", secEn: "3) VRF / VRV Systems", code: "1.12", ar: "VRF/VRV الجزء 08: التصميم والحسابات الهندسية (12)", en: "VRF & VRV Part 08: Design & Engineering Calculations (12)", imgFile: "hvac-12-vrf-p08-design-calcs.jpg", noteAr: "حساب حمل التبريد، واختيار الوحدات الداخلية والخارجية ونسبة التوافق Combination Ratio، وتصميم المواسير ضمن حدود الأطوال والارتفاعات. المرجع: ASHRAE Handbook Fundamentals وSBC 601.", noteEn: "Cooling-load calculation, indoor/outdoor unit selection and combination ratio, and piping design within length and elevation limits. Reference: ASHRAE Handbook Fundamentals and SBC 601." },
          { secAr: "3) نظام الـ VRF / VRV", secEn: "3) VRF / VRV Systems", code: "1.13", ar: "VRF/VRV الجزء 09: اكتشاف الأعطال والصيانة الوقائية (13)", en: "VRF & VRV Part 09: Troubleshooting & Preventive Maintenance (13)", imgFile: "hvac-13-vrf-p09-troubleshooting.jpg", noteAr: "منهجية فحص الأعطال وحلها، والتأكد من شحنة وسيط التبريد الصحيحة، ونظافة النظام (فلاتر ومبادلات)، وأخطاء التركيب التي تسبب الأعطال لاحقاً.", noteEn: "Fault-finding and solving method, verifying the correct refrigerant charge, keeping the system clean (filters and coils), and installation errors that cause later faults." },
          { secAr: "3) نظام الـ VRF / VRV", secEn: "3) VRF / VRV Systems", code: "1.14", ar: "VRF/VRV الجزء 10: تنفيذ مشروع VRF متكامل (14)", en: "VRF & VRV Part 10: Complete VRF Project Execution (14)", imgFile: "hvac-14-vrf-p10-project-execution.jpg", noteAr: "دورة المشروع كاملة: التخطيط والتصميم والتركيب والاختبار والتسليم، مع الالتزام بتعليمات الشركة المصنعة ومواصفات المشروع.", noteEn: "The full project cycle: planning, design, installation, testing and handover, following manufacturer guidelines and project specifications." },
          { secAr: "3) نظام الـ VRF / VRV", secEn: "3) VRF / VRV Systems", code: "1.18", ar: "تصميم مواسير الفريون في أنظمة VRF / VRV (18)", en: "VRF / VRV Refrigerant Piping Design & Layout (18)", imgFile: "hvac-18-vrf-piping-design.jpg", noteAr: "أسس تمديد وتوزيع مواسير الفريون في أنظمة VRF / VRV، وصلات Refnet / Y-Branches، حدود الأطوال والارتفاعات، وإعادة الزيت. المرجع: جداول الشركة المصنعة وISO 5149.", noteEn: "VRF/VRV refrigerant piping layout, Refnet joints/Y-branches, length/elevation limits and oil return design. Reference: manufacturer tables and ISO 5149." },
          { secAr: "3) نظام الـ VRF / VRV", secEn: "3) VRF / VRV Systems", code: "1.16", ar: "دليل تركيب وتنفيذ VRF بالموقع - لوحة مرجعية (16)", en: "VRF Installation & Site Execution Guide - Quick Plate (16)", imgFile: "hvac-16-vrf-installation-guide.jpg", noteAr: "ملخص مصوّر لخطوات التركيب الست: الوحدة الخارجية ثم الداخلية ثم مواسير الفريون ثم العزل ثم الأسلاك الكهربائية ثم الاختبار والتشغيل، مع فحوصات ما قبل التركيب.", noteEn: "Illustrated summary of the six installation steps: outdoor unit, indoor units, refrigerant piping, insulation, electrical wiring, then testing and commissioning, with pre-installation checks." },
          { secAr: "4) فلاتر الهواء وتوازن الهواء", secEn: "4) Air Filters & Air Balancing", code: "1.20", ar: "تعريف فلتر الهواء ومبدأ العمل والوظائف الرئيسية", en: "What is an HVAC Air Filter, Working Principle & Functions", imgFile: "hvac-air-filter-overview.jpg", noteAr: "لوحة 1: تعريف فلتر الهواء ومبدأ العمل والوظائف الرئيسية<br>• <strong>الأنواع والفرق بينها:</strong> (1) فلتر شبكي ألمنيوم قابل للغسيل Washable/Mesh للأتربة الخشنة MERV 1–3؛ (2) فلتر لوحي مطوي Panel/Pleated للعموم MERV 8–13؛ (3) فلتر أكياس/جيوب Bag/Pocket لسعة غبار عالية وعمر أطول MERV 8–14؛ (4) فلتر V-Bank بمساحة سطح كبيرة وهبوط ضغط منخفض MERV 11–16؛ (5) فلتر HEPA (≥99.97% عند 0.3 ميكرون) وULPA (≥99.999% عند 0.12 ميكرون) للغرف النظيفة والمستشفيات؛ (6) الكربون النشط Activated Carbon للروائح والغازات؛ (7) المرسب الكهروستاتيكي ESP للغبار الدقيق والأدخنة.<br>• <strong>طرق الاختيار ومراحل AHU:</strong> الاختيار وفق MERV (ASHRAE 52.2) وISO 16890 (ePM1 / ePM2.5 / ePM10 / Coarse) وسرعة الوجه (V = Q/A)، وتركيبها على مراحل داخل AHU (Pre-filter ثم Fine/Bag ثم ملف التبريد ثم HEPA عند الحاجة) مع تطبيق LOTO وإحكام الجوانات لمنع تسرب الهواء.<br>• <strong>تصحيحات علمية على اللوحات:</strong> فلاتر HEPA وفق EN 1822 هي الفئتان H13 (≥ 99.95%) وH14 (≥ 99.995%) عند أصعب حجم جسيم MPPS، أما الفئات U15 وU16 وU17 فهي فلاتر ULPA؛ لذلك عبارة HEPA 13–17 في لوحة الأنواع غير دقيقة. كما أن معيار EN 779 ألغي عام 2018 وحل محله ISO 16890.<br>• <strong>ما هو ولماذا نعمله وأهميته:</strong> عملية منظمة للقياس والضبط والتحقق (Measure → Adjust → Verify) لتدفق هواء الإمداد والراجع والهواء النقي والعادم؛ لأن تساوي إجمالي CFM لا يعني توزيعه الصحيح لكل غرفة، وموازنته تضمن الراحة الحرارية (ASHRAE 55)، وتوزيعاً متجانساً، وجودة هواء جيدة، وخفض الضوضاء والطاقة (ضمن سماحية غالباً ±10%).", noteEn: "Plate 1: What is an HVAC Air Filter, Working Principle & Functions<br>• <strong>Types & Key Differences:</strong> (1) Washable/Mesh (coarse dust, MERV 1–3); (2) Panel/Pleated (commercial/residential, MERV 8–13); (3) Bag/Pocket (high dust holding capacity & life, MERV 8–14); (4) V-Bank (large media area, low pressure drop, MERV 11–16); (5) HEPA (≥99.97% @ 0.3 µm) & ULPA (≥99.999% @ 0.12 µm) for cleanrooms/hospitals; (6) Activated Carbon for odors/gases; (7) Electrostatic Precipitator (ESP) for fine smoke/particulates.<br>• <strong>Selection & AHU Staging:</strong> Select via MERV (ASHRAE 52.2), ISO 16890 (ePM1/ePM2.5/ePM10/Coarse) & face velocity (V = Q/A); stage across Pre-filter → Fine/Bag → Coil → HEPA (optional) under LOTO with tight gaskets to prevent bypass.<br>• <strong>Scientific corrections to the plates:</strong> Per EN 1822, HEPA filters are classes H13 (≥ 99.95%) and H14 (≥ 99.995%) at the most penetrating particle size (MPPS); classes U15, U16 and U17 are ULPA filters, so the plate's HEPA 13–17 wording is inaccurate. EN 779 was withdrawn in 2018 and replaced by ISO 16890.<br>• <strong>Definition & Importance:</strong> Systematic Measure → Adjust → Verify process across Supply, Return, Fresh/Outdoor & Exhaust air; matching total CFM does not guarantee individual room balance. Ensures thermal comfort (ASHRAE 55), uniform cooling/heating, IAQ, lower noise & energy efficiency (typically ±10% tolerance)." },
          { secAr: "4) فلاتر الهواء وتوازن الهواء", secEn: "4) Air Filters & Air Balancing", code: "1.21", ar: "أنواع فلاتر الهواء (Mesh, Pleated, Bag, V-Bank, HEPA, Carbon, ESP, ULPA)", en: "Types of HVAC Air Filters & Efficiency Ranges", imgFile: "hvac-air-filter-types.jpg", noteAr: "لوحة 2: أنواع فلاتر الهواء (Mesh, Pleated, Bag, V-Bank, HEPA, Carbon, ESP, ULPA)", noteEn: "Plate 2: Types of HVAC Air Filters & Efficiency Ranges" },
          { secAr: "4) فلاتر الهواء وتوازن الهواء", secEn: "4) Air Filters & Air Balancing", code: "1.22", ar: "تصنيف MERV وISO 16890 ومراحل فلاتر AHU والتركيب", en: "MERV, ISO 16890 Classification & AHU Filter Stages", imgFile: "hvac-air-filter-merv-iso-stages.jpg", noteAr: "لوحة 3: تصنيف MERV وISO 16890 ومراحل فلاتر AHU والتركيب", noteEn: "Plate 3: MERV, ISO 16890 Classification & AHU Filter Stages" },
          { secAr: "4) فلاتر الهواء وتوازن الهواء", secEn: "4) Air Filters & Air Balancing", code: "1.23", ar: "مقدمة موازنة الهواء وأهميتها وأنواعها", en: "Air Balancing Introduction, Purpose & Types", imgFile: "air-balancing-01-introduction.jpg", noteAr: "الجزء 01: مقدمة موازنة الهواء وأهميتها وأنواعها<br>• <strong>مبدأ العمل والتوازن الهندسي:</strong> حجز الغبار والأتربة وحبوب اللقاح والأدخنة عبر وسائط الترشيح لتحسين جودة الهواء (IAQ) وحماية الملفات والمراوح، مع موازنة كفاءة الترشيح مقابل هبوط الضغط (Pressure Drop) وطاقة المروحة.<br>• <strong>الأجهزة والأدوات المستخدمة:</strong> بالوميتر Balometer (Airflow Hood) لقياس مخارج الهواء، أنيموميتر Anemometer لسرعة الهواء (m/s أو FPM)، مانوميتر رقمي Digital Manometer للضغط الاستاتيكي والتفاضلي، أنبوب بيتوت Pitot Tube للمجاري الرئيسية (ASHRAE / SMACNA traverse)، تاكوميتر Tachometer لسرعة المروحة (RPM)، ثيرموميتر رقمي Digital Thermometer للحرارة، وأدوات الضبط والـ PPE.<br>• <strong>طريقة الموازنة والقوانين والأعطال:</strong> تطبيق القوانين Q = A × V، وتحويل الوحدات (1 CFM = 0.4719 L/s = 1.699 m³/h)، ونسبة الانحراف (% Deviation = [(Actual − Design) ÷ Design] × 100)، والموازنة التناسبية (Proportional Balancing) بدءاً من أقل نسبة تدفق (Index Terminal) عبر مخمدات VCD والمخارج (دون تعديل مخمدات الحريق/الدخان)، ثم إعادة التحقق الشامل ومعالجة أعطال انخفاض التدفق أو الضوضاء أو تفاوت التبريد.", noteEn: "Part 01: Air Balancing Introduction, Purpose & Types<br>• <strong>Working Principle & Trade-off:</strong> Captures dust, dirt, pollen & smoke to improve IAQ and protect coils/fans, balancing filtration efficiency against pressure drop and fan energy.<br>• <strong>Instruments & Tools:</strong> Balometer/Airflow Hood (diffusers/grilles), Anemometer (velocity m/s or FPM), Digital Manometer (static/differential pressure), Pitot Tube (duct traverse), Tachometer (fan RPM), Digital Thermometer (temperature), adjustment tools & PPE.<br>• <strong>Procedure, Formulas & Troubleshooting:</strong> Use Q = A × V, unit conversions (1 CFM = 0.4719 L/s = 1.699 m³/h), % Deviation = [(Actual − Design) ÷ Design] × 100, and Proportional Balancing from the index terminal via VCDs/diffusers (never adjust fire/smoke dampers), recheck total airflow, and troubleshoot low flow, noise, or uneven cooling." },
          { secAr: "4) فلاتر الهواء وتوازن الهواء", secEn: "4) Air Filters & Air Balancing", code: "1.24", ar: "أجهزة قياس موازنة الهواء والأدوات المساعدة", en: "Air Balancing Instruments & Tools", imgFile: "air-balancing-02-instruments-tools.jpg", noteAr: "الجزء 02: أجهزة قياس موازنة الهواء والأدوات المساعدة", noteEn: "Part 02: Air Balancing Instruments & Tools" },
          { secAr: "4) فلاتر الهواء وتوازن الهواء", secEn: "4) Air Filters & Air Balancing", code: "1.25", ar: "وحدات القياس والتحويلات والقوانين الهندسية", en: "Airflow Units, Conversions & Formulas", imgFile: "air-balancing-03-units-formulas.jpg", noteAr: "الجزء 03: وحدات القياس والتحويلات والقوانين الهندسية", noteEn: "Part 03: Airflow Units, Conversions & Formulas" },
          { secAr: "4) فلاتر الهواء وتوازن الهواء", secEn: "4) Air Filters & Air Balancing", code: "1.26", ar: "الفحوصات المسبقة قبل بدء موازنة الهواء", en: "Pre-Commissioning Checks Before Air Balancing", imgFile: "air-balancing-04-precommissioning.jpg", noteAr: "الجزء 04: الفحوصات المسبقة قبل بدء موازنة الهواء", noteEn: "Part 04: Pre-Commissioning Checks Before Air Balancing" },
          { secAr: "4) فلاتر الهواء وتوازن الهواء", secEn: "4) Air Filters & Air Balancing", code: "1.27", ar: "خطوات تنفيذ موازنة الهواء خطوة بخطوة", en: "Step-by-Step Air Balancing Procedure", imgFile: "air-balancing-05-step-by-step.jpg", noteAr: "الجزء 05: خطوات تنفيذ موازنة الهواء خطوة بخطوة", noteEn: "Part 05: Step-by-Step Air Balancing Procedure" },
          { secAr: "4) فلاتر الهواء وتوازن الهواء", secEn: "4) Air Filters & Air Balancing", code: "1.28", ar: "حسابات عملية وموازنة تناسبية على مثال موقعي", en: "Practical Site Calculation & Proportional Balancing", imgFile: "air-balancing-06-practical-calculation.jpg", noteAr: "الجزء 06: حسابات عملية وموازنة تناسبية على مثال موقعي", noteEn: "Part 06: Practical Site Calculation & Proportional Balancing" },
          { secAr: "4) فلاتر الهواء وتوازن الهواء", secEn: "4) Air Filters & Air Balancing", code: "1.29", ar: "موازنة مخمدات VCD والدمبرات ومخارج الهواء Diffusers", en: "VCD, Damper & Diffuser Air Balancing", imgFile: "air-balancing-07-vcd-damper-diffuser.jpg", noteAr: "الجزء 07: موازنة مخمدات VCD والدمبرات ومخارج الهواء Diffusers", noteEn: "Part 07: VCD, Damper & Diffuser Air Balancing" },
          { secAr: "4) فلاتر الهواء وتوازن الهواء", secEn: "4) Air Filters & Air Balancing", code: "1.30", ar: "تشخيص أعطال تدفق الهواء والضغط والضوضاء", en: "Air Balancing Troubleshooting", imgFile: "air-balancing-08-troubleshooting.jpg", noteAr: "الجزء 08: تشخيص أعطال تدفق الهواء والضغط والضوضاء", noteEn: "Part 08: Air Balancing Troubleshooting" },
          { secAr: "4) فلاتر الهواء وتوازن الهواء", secEn: "4) Air Filters & Air Balancing", code: "1.31", ar: "مجاري الهواء والملحقات وحسابات الدكت والموازنة", en: "Ductwork, Fittings, Dampers & Sizing", imgFile: "air-balancing-09-ductwork-accessories.jpg", noteAr: "الجزء 09: مجاري الهواء والملحقات وحسابات الدكت والموازنة", noteEn: "Part 09: Ductwork, Fittings, Dampers & Sizing" },
          { secAr: "4) فلاتر الهواء وتوازن الهواء", secEn: "4) Air Filters & Air Balancing", code: "1.32", ar: "الاختبارات والتقرير النهائي وقائمة الفحص والأكواد", en: "Testing, Final Report, Checklist & Standards", imgFile: "air-balancing-10-testing-checklist.jpg", noteAr: "الجزء 10: الاختبارات والتقرير النهائي وقائمة الفحص والأكواد", noteEn: "Part 10: Testing, Final Report, Checklist & Standards" },
          { secAr: "5) معالجة المياه المبردة للدوائر المفتوحة والمغلقة", secEn: "5) Chilled Water Treatment: Open & Closed Loops", code: "1.33", ar: "معالجة مياه الدوائر المغلقة: المياه المبردة والساخنة (قريباً)", en: "Closed-Loop HVAC Water Treatment: Chilled & Hot Water (Coming Soon)", noteAr: "المحتوى قيد الإعداد وسيضاف مع المخططات. المحاور المتوقعة: أسباب التآكل والترسبات في دوائر المياه المبردة والساخنة المغلقة، والتنظيف والشطف الكيميائي قبل التشغيل، ومثبطات التآكل والجليكول، وفحوصات جودة المياه (pH والتوصيلية والحديد والنحاس)، وخطة المتابعة الدورية.", noteEn: "Content is being prepared and will be added with its diagrams. Expected topics: causes of corrosion and scaling in closed chilled and hot water loops, pre-commissioning cleaning and flushing, corrosion inhibitors and glycol, water quality tests (pH, conductivity, iron, copper) and a periodic monitoring plan." },
          { secAr: "5) معالجة المياه المبردة للدوائر المفتوحة والمغلقة", secEn: "5) Chilled Water Treatment: Open & Closed Loops", code: "1.34", ar: "معالجة مياه الدوائر المفتوحة: أبراج التبريد (قريباً)", en: "Open-Loop HVAC Water Treatment: Cooling Towers (Coming Soon)", noteAr: "المحتوى قيد الإعداد وسيضاف مع المخططات. المحاور المتوقعة: دورات التركيز Cycles of Concentration والتصريف Blowdown، ومنع الترسبات والتآكل والنمو البيولوجي، والمبيدات الحيوية والتحكم في الليجيونيلا، والفلترة الجانبية، وبرنامج الاختبار والمتابعة.", noteEn: "Content is being prepared and will be added with its diagrams. Expected topics: cycles of concentration and blowdown, scale, corrosion and biological growth control, biocides and Legionella control, side-stream filtration and a testing and monitoring programme." }
        ]
      },
      {
        id: 2, group: "hard",
        titleAr: "2. الكهرباء والإضاءة", titleEn: "2. Electrical & Lighting",
        levelAr: "متوسط إلى متقدم", levelEn: "Intermediate to Advanced",
        durationAr: "حوالي 8 س (97 لوحة ومخطط)", durationEn: "~8h (97 Diagrams & Plates)",
        learnAr: [
          "فهم الشبكة الكهربائية والمفاهيم الأساسية وقوانين القدرة والتيار المتردد والمستمر (AC / DC)",
          "حساب الأحمال التجارية (المتصل، أقصى طلب، معامل التنوع) واختيار المحولات والمولدات واللوحات",
          "قراءة المخططات الأحادية (SLD) وجداول الكابلات وتوزيع القدرة وتوازن الأوجه",
          "تطبيق الأكواد والمعايير الهندسية (IEC 60364, IEC 60947, IEC 61439, IEEE, NFPA) وأنظمة الحماية والتأريض",
          "تشغيل المحركات والتحكم بها (DOL وسوفت ستارتر وVFD) واختيار القاطع والكونتاكتور والأوفر لود وريليهات الحماية",
          "الحماية والتأريض والربط، والمحولات والجهد المتوسط والمحطات الفرعية، واختبارات Tan Delta والتفريغ الجزئي",
          "أنظمة UPS والإضاءة الطارئة CBS، والتركيبات والأدوات والاختصارات والأكواد السعودية"
        ],
        learnEn: [
          "Understand power systems, electrical fundamentals, power formulas & AC/DC systems",
          "Perform commercial load calculations (connected, demand, diversity) & size transformers, DGs & panels",
          "Read Single Line Diagrams (SLD), cable schedules, distribution layouts & phase balancing",
          "Apply IEC 60364, IEC 60947, IEC 61439, IEEE & NFPA standards, protection, earthing & controls",
          "Motor starting and control (DOL, soft starter, VFD) and sizing breakers, contactors, overloads and protection relays",
          "Protection, earthing and bonding, transformers, medium voltage and substations, Tan Delta and partial discharge testing",
          "UPS and CBS emergency lighting, installations, tools, abbreviations and Saudi codes"
        ],
        lessons: [
          {
            code: "2.01",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "نظرة عامة على الأنظمة الكهربائية (01)",
            en: "Electrical Systems Overview (01)",
            imgFile: "01-electrical-overview.jpg",
            noteAr: "مدخل شامل لفهم مكونات الشبكة الكهربائية ومسار الطاقة من التوليد والنقل والتوزيع حتى لوحات التغذية بالمباني.",
            noteEn: "Comprehensive overview of electrical power network components and energy path from generation to building distribution."
          },
          {
            code: "2.02",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "مفاهيم وأساسيات الكهرباء (02)",
            en: "Electrical Concepts & Basics (02)",
            imgFile: "02-electrical-concepts-basics.jpg",
            noteAr: "الكميات الكهربائية الأساسية (الجهد، التيار، المقاومة، القدرة، الطاقة) وقانون أوم والعلاقات الهندسية التطبيقية. تصحيح: صيغة Load = Power / Voltage في اللوحة تمثل التيار (I = P ÷ V). وصيغة هبوط الجهد Vd = I × R صالحة لدائرة تيار مستمر؛ في ثلاثي الأطوار: ΔV = √3·I·L·(R cosφ + X sinφ).",
            noteEn: "Core electrical quantities (Voltage, Current, Resistance, Power, Energy), Ohm's Law & practical formulas. Correction: 'Load = Power / Voltage' on the plate is the current (I = P ÷ V). Vd = I × R holds for DC; for three-phase use ΔV = √3·I·L·(R cosφ + X sinφ)."
          },
          {
            code: "2.03",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "الدرس 01: أساسيات الأنظمة الكهربائية (03)",
            en: "Lesson 01: Fundamentals of Electrical Systems (03)",
            imgFile: "03-lesson-01-electrical-fundamentals.jpg",
            noteAr: "بنية أنظمة القوى الكهربائية في المنشآت والمرافق ومستويات الجهد المتوسط والمنخفض. تنبيه إقليمي: أمثلة اللوحة على نظام 415 V / 50 Hz؛ المعتمد في السعودية 380/220 V وتردد 60 Hz، وفي مصر 380/220 V و50 Hz.",
            noteEn: "Structure of facility electrical power systems across medium and low voltage distribution levels. Regional note: the plate uses a 415 V / 50 Hz system; Saudi Arabia uses 380/220 V at 60 Hz and Egypt 380/220 V at 50 Hz."
          },
          {
            code: "2.04",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "الدرس 02: أنظمة التيار المتردد والمستمر AC & DC (04)",
            en: "Lesson 02: AC and DC Systems (04)",
            imgFile: "04-lesson-02-ac-and-dc-systems.jpg",
            noteAr: "الفرق بين التيار المتردد (أحادي وثلاثي الأوجه Y/Δ) والتيار المستمر واستخداماتهما في أنظمة UPS والتحكم. تصحيح: اللوحة تذكر تردد الهند 50 Hz وجهد 400/415 V، بينما السعودية 380/220 V و60 Hz. وتوصيل المحرك يتبع لوحة بياناته: محرك 400/690 V يُوصَّل دلتا على 400 V، ومحرك 230/400 V يُوصَّل نجمة على 400 V ودلتا على 230 V (وليس نجمة على 230 V).",
            noteEn: "Comparison of single-phase/three-phase AC (Wye/Delta) and DC systems in UPS and control circuits. Correction: the plate quotes India's 50 Hz and 400/415 V, while Saudi Arabia is 380/220 V at 60 Hz. Motor connection follows the nameplate: a 400/690 V motor runs in delta on 400 V; a 230/400 V motor runs in star on 400 V and delta on 230 V (not star on 230 V)."
          },
          {
            code: "2.05",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "الدرس 03: الأحمال الكهربائية ومعامل القدرة (05)",
            en: "Lesson 03: Electrical Loads & Power Factor (05)",
            imgFile: "05-lesson-03-loads-and-power-factor.jpg",
            noteAr: "أنواع الأحمال (المقاومية، الحثية، السعوية)، مثلث القدرة (kW, kVAR, kVA)، وطرق تحسين معامل القدرة بالمكثفات. تصحيح: معامل الاحتياج Demand Factor = الحمل الأقصى ÷ الحمل المتصل (0.6–0.9)، أما معامل التنوع Diversity Factor = مجموع الأحمال القصوى المنفردة ÷ الحمل الأقصى المتزامن (≥ 1)، فالمعادلة DF = CL/DL بالقيمة 0.6–0.9 في اللوحة متناقضة. والحمل المقاوم معامل قدرته 1 (زاوية 0°)، ومحولات التردد VFD أحمال غير خطية (توافقيات) وليست أحمالاً سعوية.",
            noteEn: "Resistive, inductive & capacitive loads, power triangle (kW, kVAR, kVA) & capacitor bank PF correction. Correction: Demand Factor = maximum demand ÷ connected load (0.6–0.9); Diversity Factor = sum of individual maximum demands ÷ coincident maximum demand (≥ 1). The plate's DF = CL/DL with 0.6–0.9 is inconsistent. A resistive load has PF = 1 (angle 0°), and VFDs are non-linear (harmonic) loads, not capacitive loads."
          },
          {
            code: "2.06",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "الدرس 04: المحولات والمحطات الفرعية (06)",
            en: "Lesson 04: Transformers & Substations (06)",
            imgFile: "06-lesson-04-transformers-and-substations.jpg",
            noteAr: "مبدأ عمل محولات التوزيع (Dyn11)، المحولات الجافة والزيتية، ومكونات المحطة الفرعية وأنظمة الحماية.",
            noteEn: "Distribution transformer principles (Dyn11), dry-type vs. oil-immersed transformers & substation protection."
          },
          {
            code: "2.07",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "الدرس 05: اللوحات الرئيسية والفرعية MDB, SMDB & DB (07)",
            en: "Lesson 05: MDB, SMDB & Distribution Boards (07)",
            imgFile: "07-lesson-05-mdb-smdb-dist-boards.jpg",
            noteAr: "التدرج الهرمي للوحات التوزيع الكهربائية، القواطع الرئيسية والفرعية، والانتقائية (Selectivity).",
            noteEn: "Distribution board hierarchy (MDB, SMDB, DB), main/branch breakers & protection selectivity."
          },
          {
            code: "2.08",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "الدرس 06: الكابلات وحساب مقاطعها (08)",
            en: "Lesson 06: Cables & Cable Sizing (08)",
            imgFile: "08-lesson-06-cables-and-cable-sizing.jpg",
            noteAr: "خطوات اختيار مقطع الكابل (mm²) بناءً على التيار المقنن، معاملات التصحيح، هبوط الجهد، وتيار القصر.",
            noteEn: "Step-by-step cable cross-section (mm²) sizing based on ampacity, derating factors, voltage drop & short-circuit."
          },
          {
            code: "2.09",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "حساب الأحمال التجارية - الجزء 01: الأساسيات (09)",
            en: "Commercial Load Calc - Part 01: Fundamentals (09)",
            imgFile: "09-load-calc-p01-fundamentals.jpg",
            noteAr: "منهجية تقدير وحساب الأحمال الكهربائية للمباني التجارية والإدارية وفق الأكواد الهندسية.",
            noteEn: "Methodology for estimating and calculating commercial building electrical loads per engineering codes."
          },
          {
            code: "2.10",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "حساب الأحمال التجارية - الجزء 02: الحمل المتصل (10)",
            en: "Commercial Load Calc - Part 02: Connected Load (10)",
            imgFile: "10-load-calc-p02-connected-load.jpg",
            noteAr: "حصر الأحمال المتصلة (Connected Load) للإضاءة، المقابس، التكييف، والمحركات وتصنيفها.",
            noteEn: "Compiling total Connected Load across lighting, receptacles, HVAC & motor feeders."
          },
          {
            code: "2.11",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "حساب الأحمال التجارية - الجزء 03: أقصى طلب ومعامل التنوع (11)",
            en: "Commercial Load Calc - Part 03: Demand & Diversity (11)",
            imgFile: "11-load-calc-p03-demand-diversity.jpg",
            noteAr: "تطبيق معاملات الطلب (Demand Factor) ومعاملات التنوع (Diversity Factor) للوصول للحمل الفعلي.",
            noteEn: "Applying Demand Factors and Diversity Factors to determine realistic Maximum Demand."
          },
          {
            code: "2.12",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "حساب الأحمال التجارية - الجزء 04: اختيار سعة المحول والمولد واللوحات (12)",
            en: "Commercial Load Calc - Part 04: Transformer, DG & Panel Sizing (12)",
            imgFile: "12-load-calc-p04-transformer-dg.jpg",
            noteAr: "تحديد السعات القياسية للمحول الكهربائي، المولد الاحتياطي (Standby DG)، واللوحات الرئيسية مع معامل التوسع. تصحيح: تيار الحمل = 400,000 ÷ (√3 × 415 × 0.9) = 618 A (وليس 603 A). وسعة المولد kVA = kW ÷ 0.8 (معامل قدرة المولد) مع هامش لبدء تشغيل المحركات، وليست مجرد ضرب kW في 1.25.",
            noteEn: "Selecting standard capacities for power transformers, standby generators (DG) & main switchboards. Correction: load current = 400,000 ÷ (√3 × 415 × 0.9) = 618 A (not 603 A). Generator kVA = kW ÷ 0.8 (generator power factor) plus a motor-starting margin, not simply kW × 1.25."
          },
          {
            code: "2.13",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "حساب الأحمال التجارية - الجزء 05: دراسة حالة مشروع مبنى كامل (13)",
            en: "Commercial Load Calc - Part 05: Complete Building Project (13)",
            imgFile: "13-load-calc-p05-building-project.jpg",
            noteAr: "تطبيق عملي متكامل لحسابات الأحمال وتوزيعها من لوحات الطوابق حتى المحول والمولد لمبنى تجاري. تصحيح: لحمل 233.7 kW (≈ 361 A) ومحول 400 kVA (تيار الحمل الكامل ≈ 557 A عند 415 V) تُختار لوحة MDB بقدر 630 A وليس 3200 A. ولحمل 259.7 kVA يكفي محول 315 kVA، أما 400 kVA ففيها هامش توسع كبير.",
            noteEn: "End-to-end practical case study of load schedules from floor DBs up to transformer and generator. Correction: for a 233.7 kW demand (≈ 361 A) and a 400 kVA transformer (full-load current ≈ 557 A at 415 V) the MDB should be about 630 A, not 3200 A. A 259.7 kVA demand fits a 315 kVA transformer; 400 kVA carries a large expansion margin."
          },
          {
            code: "2.14",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "توزيع القدرة وتحديد سعات اللوحات (14)",
            en: "Power Distribution & Panel Sizing (14)",
            imgFile: "14-power-distribution-panel-sizing.jpg",
            noteAr: "موازنة الأحمال بين الفازات الثلاثة (Phase Balancing) واختيار القواطع والبارات المغذية للوحات. تصحيح: قاطع MDB يُحسب من تيار المحول الكامل: محول 500 kVA عند 415 V ≈ 696 A، فيُختار 800 A على الأقل. اللوحة خلطت بين kVA وA واختارت 630 A وهي أقل من تيار المحول.",
            noteEn: "Three-phase load balancing and sizing feeder breakers and busbars for distribution panels. Correction: size the MDB from the transformer full-load current: a 500 kVA transformer at 415 V ≈ 696 A, so choose at least 800 A. The plate mixed kVA with A and picked 630 A, below the transformer current."
          },
          {
            code: "2.15",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "قراءة المخططات الكهربائية - الجزء 01 (15)",
            en: "Reading Electrical Drawings - Part 01 (15)",
            imgFile: "15-reading-electrical-drawings-part-01.jpg",
            noteAr: "فهم الرموز الكهربائية القياسية، مفتاح اللوحة (Legend)، ومخططات الإنارة والقوى.",
            noteEn: "Understanding standard electrical symbols, drawing legends, and lighting/power layout plans."
          },
          {
            code: "2.16",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "قراءة المخططات الكهربائية - الجزء 02 (16)",
            en: "Reading Electrical Drawings - Part 02 (16)",
            imgFile: "16-reading-electrical-drawings-part-02.jpg",
            noteAr: "قراءة المخطط الأحادي (Single Line Diagram - SLD)، جداول الأحمال (Load Schedules)، وتنسيق مسارات الكابلات.",
            noteEn: "Reading Single Line Diagrams (SLD), Panel Load Schedules & cable tray routing coordination."
          },
          {
            code: "2.17",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "المعايير والأكواد - الجزء 01: مقدمة IEC, IS, IEEE, NFPA (17)",
            en: "Standards - Part 01: Intro to IEC, IS, IEEE & NFPA (17)",
            imgFile: "17-standards-p01-intro-iec-ieee-nfpa.jpg",
            noteAr: "نظرة شاملة على الهيئات والمواصفات القياسية العالمية للكهرباء والسلامة ونطاق تطبيق كل كود. ملاحظة: IS تعني المعايير الهندية (BIS)؛ المرجع المحلي في منطقتنا هو SBC / SASO في السعودية وECP في مصر.",
            noteEn: "Comprehensive overview of international electrical standards bodies (IEC, IEEE, NFPA, IS) and scopes. Note: IS means Indian Standards (BIS); the local references here are SBC / SASO in Saudi Arabia and ECP in Egypt."
          },
          {
            code: "2.18",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "المعايير والأكواد - الجزء 02: التركيبات الكهربائية IEC 60364 (18)",
            en: "Standards - Part 02: IEC 60364 LV Installations (18)",
            imgFile: "18-standards-p02-iec-60364.jpg",
            noteAr: "متطلبات الحماية من الصدمات الكهربائية، أنظمة التأريض (TN-S, TN-C-S, TT)، وحماية الكابلات وفق IEC 60364. تصحيح: تيار 50 kW عند 415 V و PF = 0.9 يساوي 77.3 A (وليس 74.7 A). كما أن متطلبات الحماية للسلامة في الجزء 4 من IEC 60364، أما الجزء 2 فخاص بالتعريفات.",
            noteEn: "Protection against electric shock, earthing systems (TN-S, TN-C-S, TT) & cable protection per IEC 60364. Correction: the current for 50 kW at 415 V, PF 0.9 is 77.3 A (not 74.7 A). Protection for safety is in Part 4 of IEC 60364; Part 2 deals with definitions."
          },
          {
            code: "2.19",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "المعايير والأكواد - الجزء 03: القواطع والتحكم IEC 60947 (19)",
            en: "Standards - Part 03: IEC 60947 Switchgear & Controlgear (19)",
            imgFile: "19-standards-p03-iec-60947.jpg",
            noteAr: "مواصفات القواطع الهوائية والمقولبة (ACB, MCCB) والكونتاكتورات وقدرات القطع (Icu, Ics) وفق IEC 60947. ملاحظة: التيار 48.3 A يقابل قاطعاً قياسياً 50 A (الحجم القياسي التالي) وليس 63 A، مع التحقق من مقطع الكابل. قواطع MCB تغطيها IEC 60898-1 بينما MCCB وACB تحت IEC 60947-2.",
            noteEn: "Specifications of ACBs, MCCBs, contactors & breaking capacities (Icu, Ics) under IEC 60947. Note: 48.3 A corresponds to a standard 50 A breaker (next standard size), not 63 A, after checking the cable size. MCBs fall under IEC 60898-1, while MCCB and ACB fall under IEC 60947-2."
          },
          {
            code: "2.20",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "خريطة سلسلة المعايير الكهربائية الشاملة (20)",
            en: "Complete Electrical Standards Reference Series (20)",
            imgFile: "20-electrical-standards-30-parts.jpg",
            noteAr: "خريطة مرجعية من 30 جزءاً في 3 وحدات: الوحدة 1 معايير IEC (الأجزاء 1–15: IEC 60364 وIEC 60947 وIEC 61439 وIEC 60909 وIEC 60529 وغيرها)، الوحدة 2 الأكواد السعودية والمصرية SBC / ECP (16–25: SBC 401 وSBC 801 وSBC 601 ومتطلبات SEC وSASO)، الوحدة 3 الأكواد الدولية (26–30: NFPA 70 وNFPA 70E وIEEE 80 وIEEE 1584 وIEEE 519 وBS 7671). ملاحظة: القواطع الصغيرة MCB للاستخدام السكني والتجاري تغطيها IEC 60898-1، أما IEC 60947 فتغطي القواطع الصناعية MCCB وACB والكونتاكتورات والعوازل.",
            noteEn: "A 30-part reference map in 3 modules: Module 1 IEC standards (parts 1–15: IEC 60364, IEC 60947, IEC 61439, IEC 60909, IEC 60529 and more), Module 2 Saudi and Egyptian codes SBC / ECP (16–25: SBC 401, SBC 801, SBC 601, SEC requirements and SASO), Module 3 international codes (26–30: NFPA 70, NFPA 70E, IEEE 80, IEEE 1584, IEEE 519 and BS 7671). Note: miniature circuit breakers (MCB) for residential and commercial use fall under IEC 60898-1, while IEC 60947 covers industrial MCCB, ACB, contactors and isolators."
          },
          {
            code: "2.21",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "مواصفة اللوحات IEC 61439 - الجزء 04: التيار المقنن والبارات (21)",
            en: "IEC 61439 - Part 04: Rated Current & Busbar Sizing (21)",
            imgFile: "21-iec-61439-p04-current-busbar.jpg",
            noteAr: "تصميم وتجميع لوحات التوزيع ذات الجهد المنخفض، حساب مقاطع البارات النحاسية، ومعامل التنوع (RDF). تصحيح: تيار 400 kW عند 415 V و PF 0.9 = 618 A (القيمة 642 A تقابل 400 V). وبعد معامل 1.25 ≈ 773 A فيبقى اختيار بار 800 A صحيحاً.",
            noteEn: "Low-voltage switchgear assemblies, copper busbar sizing & Rated Diversity Factor (RDF) per IEC 61439. Correction: the current for 400 kW at 415 V, PF 0.9 is 618 A (642 A corresponds to 400 V). With the 1.25 factor ≈ 773 A, so an 800 A busbar is still right."
          },
          {
            code: "2.22",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "مواصفة اللوحات IEC 61439 - الجزء 06: التحقق من ارتفاع الحرارة (22)",
            en: "IEC 61439 - Part 06: Temperature Rise Verification (22)",
            imgFile: "22-iec-61439-p06-temperature-rise.jpg",
            noteAr: "حدود ارتفاع درجات الحرارة المسموحة داخل اللوحات الكهربائية وطرق التهوية وتبديد الحرارة. تصحيح مهم: الرقم 36.5 في المثال هو فقد القدرة في البار (واط لكل متر) وليس ارتفاعاً بالحرارة بالدرجات. ارتفاع الحرارة يتوقف على سطح التبديد والتهوية ويُتحقق منه باختبار IEC 61439-1 أو بالحساب وفق IEC 60890 أو بالمقارنة بتصميم مرجعي. وحدود الارتفاع: 70 K للأطراف و30 K للأسطح المعدنية القابلة للمس.",
            noteEn: "Permissible temperature-rise limits inside electrical enclosures and thermal dissipation verification. Important correction: the 36.5 figure in the example is busbar power loss (W per metre), not a temperature rise in degrees. Temperature rise depends on heat-dissipating surface and ventilation, and is verified by IEC 61439-1 testing, calculation per IEC 60890, or comparison with a reference design. Limits: 70 K at terminals, 30 K on touchable metal surfaces."
          },
          {
            code: "2.23",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "أعمال MEP الكهربائية - الجزء 01: الأساسيات التطبيقية (23)",
            en: "MEP Electrical - Part 01: Basic Fundamentals (23)",
            imgFile: "23-mep-electrical-p01-fundamentals.jpg",
            noteAr: "تطبيقات الهندسة الكهربائية في مشاريع المباني وإدارة المرافق والتنسيق مع الأنظمة الميكانيكية. تنبيه إقليمي: الأمثلة بنظام 415 V / 50 Hz؛ المعتمد محلياً 380/220 V (السعودية 60 Hz، مصر 50 Hz).",
            noteEn: "Applied electrical engineering in building MEP projects and coordination with mechanical systems. Regional note: examples use 415 V / 50 Hz; local systems are 380/220 V (Saudi Arabia 60 Hz, Egypt 50 Hz)."
          },
          {
            code: "2.24",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "أعمال MEP الكهربائية - الجزء 02: أنظمة التوزيع الكهربائي (24)",
            en: "MEP Electrical - Part 02: Electrical Distribution Systems (24)",
            imgFile: "24-mep-electrical-p02-distribution.jpg",
            noteAr: "مسارات التغذية الرئيسية والاحتياطية (Normal & Emergency)، أنظمة ATS، وقضبان التوزيع (Busduct).",
            noteEn: "Normal & emergency power distribution paths, ATS transfer schemes & busduct risers."
          },
          {
            code: "2.25",
            secAr: "1) أساسيات الكهرباء والأحمال والمعايير والتصميم",
            secEn: "1) Fundamentals, Loads, Standards & Design",
            ar: "أعمال MEP الكهربائية - الجزء 03: الحماية والتأريض والإنارة والتحكم (25)",
            en: "MEP Electrical - Part 03: Protection, Earthing, Lighting & Control (25)",
            imgFile: "25-mep-electrical-p03-protection-earthing.jpg",
            noteAr: "منظومة التأريض والحماية من الصواعق، تصميم الإنارة الداخلية والخارجية، ودوائر التحكم والاختبارات.",
            noteEn: "Earthing & lightning protection, indoor/outdoor lighting design, control circuits & commissioning tests."
          },
          { code: "2.26", secAr: "2) المحركات الكهربائية وطرق التشغيل", secEn: "2) Electric Motors & Starting Methods", ar: "المحرك الحثي ثلاثي الأوجه: المقطع التفصيلي والأجزاء", en: "3-Phase Induction Motor: Exploded View & Parts", imgFile: "elec-26-motor-3ph-induction-exploded.jpg", noteAr: "رسم مفصّل لأجزاء المحرك الحثي ثلاثي الأوجه: الجزء الثابت (Stator) بملفاته وشرائحه، والجزء الدوار قفص السنجاب (Squirrel Cage Rotor)، والمحامل والمروحة وصندوق التوصيل، مع مبدأ توليد المجال الدوار.", noteEn: "Exploded view of a 3-phase induction motor: stator windings and laminations, squirrel-cage rotor, bearings, cooling fan and terminal box, with the rotating-field principle." },
          { code: "2.27", secAr: "2) المحركات الكهربائية وطرق التشغيل", secEn: "2) Electric Motors & Starting Methods", ar: "محرك المكثف الدائم أحادي الوجه PSC: تحديد الأطراف والتوصيل", en: "Single-Phase PSC Motor: Terminal Identification & Wiring", imgFile: "elec-27-motor-psc-single-phase.jpg", noteAr: "طريقة تحديد أطراف المحرك (Common وStart وRun) بقياس المقاومة بالملتيميتر، (أقل قراءة بين C وR وأعلاها بين R وS ≈ مجموع القراءتين الأخريين)، ثم توصيل المكثف بين ملفي التشغيل والمساعد، وعكس الدوران بنقل المكثف للملف الآخر مع تنبيهات مهمة عن قيمة المكثف وجهده.", noteEn: "How to identify PSC motor terminals (Common, Start, Run) by measuring winding resistance (lowest C-R, highest R-S, roughly the sum of the other two), connect the capacitor between the run and start windings, and reverse rotation by moving the capacitor to the other winding, with notes on capacitor value and voltage rating." },
          { code: "2.28", secAr: "2) المحركات الكهربائية وطرق التشغيل", secEn: "2) Electric Motors & Starting Methods", ar: "التشغيل المباشر DOL: المكونات والتوصيل", en: "Direct Online Starter (DOL): Components & Wiring", imgFile: "elec-28-starter-dol-diagram.jpg", noteAr: "دائرة القدرة للمشغّل المباشر: قاطع الدائرة ثم الكونتاكتور ثم الأوفر لود الحراري ثم المحرك، مع صور المكونات الفعلية ومواضع الأطراف L1 L2 L3 وT1 T2 T3.", noteEn: "Power circuit of a DOL starter: circuit breaker, contactor, thermal overload relay and motor, with real component photos and the L1-L2-L3 / T1-T2-T3 terminals." },
          { code: "2.29", secAr: "2) المحركات الكهربائية وطرق التشغيل", secEn: "2) Electric Motors & Starting Methods", ar: "التشغيل بالسوفت ستارتر Soft Starter: مخطط التوصيل", en: "Soft Starter Connection Diagram", imgFile: "elec-29-starter-soft-starter-diagram.jpg", noteAr: "مخطط توصيل السوفت ستارتر بين القاطع والمحرك، وأطراف القدرة L1 L2 L3 وأطراف التحكم والتغذية A1 A2 ومداخل التشغيل DI1 وDI2 وأزرار Start/Stop لتقليل تيار البدء.", noteEn: "Soft starter wiring between the breaker and the motor: power terminals, control supply (A1/A2), digital inputs (DI1/DI2) and start/stop pushbuttons to reduce inrush current." },
          { code: "2.30", secAr: "2) المحركات الكهربائية وطرق التشغيل", secEn: "2) Electric Motors & Starting Methods", ar: "الإنفرتر VFD ومقاومة الكبح الديناميكي DBR", en: "VFD with Dynamic Braking Resistor (DBR)", imgFile: "elec-30-vfd-braking-resistor-dbr.jpg", noteAr: "مخطط توصيل مقاومة الكبح (DBR) بأطراف DC+ وDC- للإنفرتر وحماية MCCB، تُستخدم عند الأحمال الكبيرة القصور الذاتي أو الإيقاف السريع لتبديد طاقة الكبح على هيئة حرارة.", noteEn: "Connection of a dynamic braking resistor to the VFD DC+/DC- terminals with MCCB protection, used for high-inertia loads or fast stops to dissipate regenerated energy as heat." },
          { code: "2.31", secAr: "2) المحركات الكهربائية وطرق التشغيل", secEn: "2) Electric Motors & Starting Methods", ar: "عكس اتجاه المحرك ثلاثي الأوجه: ثلاث طرق", en: "Reversing a 3-Phase Motor: Three Methods", imgFile: "elec-31-motor-reversing-3-methods.jpg", noteAr: "عكس الدوران بتبديل أي وجهين من الثلاثة: بالمشغّل المباشر DOL، وبالستار/دلتا، وبالإنفرتر VFD، مع تحذير فصل التغذية والانتظار لتفريغ مكثفات الإنفرتر قبل أي تعديل.", noteEn: "Reverse rotation by swapping any two of the three phases: with a DOL starter, star-delta starter and VFD, with the warning to isolate and wait for the VFD capacitors to discharge." },
          { code: "2.32", secAr: "2) المحركات الكهربائية وطرق التشغيل", secEn: "2) Electric Motors & Starting Methods", ar: "عكس الاتجاه عبر الإنفرتر VFD: ملاحظات تطبيقية", en: "Reversing via VFD: Practical Notes", imgFile: "elec-32-motor-reversing-vfd-notes.jpg", noteAr: "الطريقة الثالثة: مع الإنفرتر لا يُبدَّل طرفا التغذية الداخلة لأن الإنفرتر يحوّل الجهد إلى DC داخلياً فلا يتأثر باتجاه الفازات. المطلوب فصل التيار الرئيسي والانتظار نحو 5 دقائق لتفريغ مكثفات الدائرة الوسيطة، ثم تبديل طرفين من كابل الموتور عند أطراف خرج الإنفرتر أو عند علبة توصيل الموتور؛ وهناك طريقة برمجية بتغيير الاتجاه Forward/Reverse من إعدادات الإنفرتر.", noteEn: "Third method: on a VFD do not swap the supply input wires, because the drive converts to DC internally. Isolate the main supply and wait about 5 minutes for the DC-link capacitors to discharge, then swap two motor cable wires at the VFD output terminals or at the motor terminal box; alternatively change Forward/Reverse in the drive software." },
          { code: "2.33", secAr: "2) المحركات الكهربائية وطرق التشغيل", secEn: "2) Electric Motors & Starting Methods", ar: "التحكم في محرك بسرعتين واتجاه واحد: دائرة القدرة والتحكم", en: "Two-Speed Single-Direction Motor: Power & Control Circuit", imgFile: "elec-33-motor-2speed-control-wiring.jpg", noteAr: "دائرة القدرة ودائرة التحكم لمحرك ثلاثي الأوجه بسرعتين واتجاه دوران واحد: قاطع MCB ثلاثي الأقطاب وثلاثة كونتاكتورات وأزرار High وLow وOFF، وأطراف المحرك U1 V1 W1 وU2 V2 W2.", noteEn: "Power and control circuits for a two-speed, single-direction 3-phase motor: 3-pole MCB, three contactors, High / Low / OFF pushbuttons and motor terminals U1-V1-W1 and U2-V2-W2." },
          { code: "2.34", secAr: "2) المحركات الكهربائية وطرق التشغيل", secEn: "2) Electric Motors & Starting Methods", ar: "لوحة تحكم بمحركات: توصيل الكونتاكتورات والتايمر", en: "Motor Control Panel: Contactor & Timer Wiring", imgFile: "elec-34-panel-motor-control-wiring.jpg", noteAr: "لوحة تحكم نموذجية بقواطع MCB وكونتاكتورات وأوفر لود وتايمر وأطراف توصيل مرتبة بألوان الفازات، مثال جيد لتنظيم الأسلاك وترقيم الأطراف.", noteEn: "Typical control panel with MCBs, contactors, overload relays, a timer and a terminal block, wired with phase colour coding: a good example of tidy wiring and terminal marking." },
          { code: "2.35", secAr: "2) المحركات الكهربائية وطرق التشغيل", secEn: "2) Electric Motors & Starting Methods", ar: "لوحة كهربائية ميدانية: ملاحظات الفحص", en: "Field Electrical Panel: Inspection Observations", imgFile: "elec-35-panel-field-inspection-photo.jpg", noteAr: "صورة لوحة قائمة في الموقع بها قاطع رئيسي وفيوزات وكونتاكتورات وبارات وتمديدات كابلات؛ تُستخدم لتدريب العين على فحص التنظيم والتسمية وتثبيت الأسلاك وتنظيم الكابلات.", noteEn: "Photo of an in-service panel with a main breaker, fuses, contactors, busbars and cable runs, used to train the eye on labelling, wire support and cable management during inspection." },
          { code: "2.36", secAr: "3) الكونتاكتورات والريليهات واختيار حماية المحرك", secEn: "3) Contactors, Relays & Motor Protection Sizing", ar: "أجزاء الكونتاكتور القدرة", en: "Power Contactor Parts", imgFile: "elec-36-contactor-parts.jpg", noteAr: "الغطاء والقلب المغناطيسي والملف الكهرومغناطيسي (A1/A2) والنابض والملامسات الرئيسية والمساعدة وقاعدة الكونتاكتور، لفهم الأعطال الشائعة مثل تآكل الملامسات وطنين الملف.", noteEn: "Cover, magnetic core, electromagnetic coil (A1/A2), return spring, main and auxiliary contacts and base, to understand common faults such as worn contacts and coil hum." },
          { code: "2.37", secAr: "3) الكونتاكتورات والريليهات واختيار حماية المحرك", secEn: "3) Contactors, Relays & Motor Protection Sizing", ar: "كيف تختار الكونتاكتور المناسب للمحرك", en: "How to Select a Contactor Rating for a Motor", imgFile: "elec-37-contactor-rating-selection.jpg", noteAr: "مثال 50 حصاناً بجهد 415 فولت: حساب تيار الحمل الكامل، ثم تيار الكونتاكتور بمعامل 1.25، واختيار الفئة الأعلى القياسية AC-3 مع التحقق من جهد الملف.", noteEn: "Worked example for a 50 HP, 415 V motor: full-load current, contactor current with a 1.25 factor, then the next standard AC-3 rating and coil voltage check." },
          { code: "2.38", secAr: "3) الكونتاكتورات والريليهات واختيار حماية المحرك", secEn: "3) Contactors, Relays & Motor Protection Sizing", ar: "أجزاء الأوفر لود الحراري Thermal Overload Relay", en: "Thermal Overload Relay Parts", imgFile: "elec-38-overload-relay-parts.jpg", noteAr: "أطراف الدخول والخروج، ومقبض ضبط الأمبير، وزر الريسيت وزر الإيقاف، وملامسات 95-96 المغلقة و97-98 المفتوحة، وبيانات الشركة المصنعة.", noteEn: "Input and output terminals, ampere setting dial, reset and stop buttons, 95-96 normally closed and 97-98 normally open contacts, and manufacturer data." },
          { code: "2.39", secAr: "3) الكونتاكتورات والريليهات واختيار حماية المحرك", secEn: "3) Contactors, Relays & Motor Protection Sizing", ar: "حساب ضبط الأوفر لود", en: "Overload Relay Setting Calculation", imgFile: "elec-39-overload-relay-calculation.jpg", noteAr: "محرك 7.5 حصان وتيار 11 أمبير: نطاق الضبط يُحسب بهامش 20% فيكون من 8.8 إلى 13.2 أمبير، ويُضبط الريلاي قرب التيار الاسمي للمحرك.", noteEn: "7.5 HP motor drawing 11 A: a 20% margin gives a 8.8 to 13.2 A range, and the relay is set close to the motor nameplate current." },
          { code: "2.40", secAr: "3) الكونتاكتورات والريليهات واختيار حماية المحرك", secEn: "3) Contactors, Relays & Motor Protection Sizing", ar: "اختيار MCB والكونتاكتور والأوفر لود للمحرك (1)", en: "Sizing MCB, Contactor & Overload for a Motor (1)", imgFile: "elec-40-motor-breaker-contactor-sizing-a.jpg", noteAr: "حساب تيار 11 أمبير وجهد 415 فولت ومعامل قدرة 0.8 بهوامش أمان 25% للقاطع و58% للكونتاكتور و20% للأوفر لود. تصحيح: سطر القاطع استخدم 6.38 بدلاً من 2.75؛ الصحيح 11 + 2.75 = 13.75 أمبير ثم أقرب قاطع قياسي أعلى (16 أمبير).", noteEn: "11 A, 415 V, PF 0.8 motor with safety margins of 25% (breaker), 58% (contactor) and 20% (overload). Correction: the MCB line used 6.38 instead of 2.75; the correct value is 11 + 2.75 = 13.75 A, then the next standard breaker (16 A)." },
          { code: "2.41", secAr: "3) الكونتاكتورات والريليهات واختيار حماية المحرك", secEn: "3) Contactors, Relays & Motor Protection Sizing", ar: "اختيار MCB والكونتاكتور والأوفر لود للمحرك (2)", en: "Sizing MCB, Contactor & Overload for a Motor (2)", imgFile: "elec-41-motor-breaker-contactor-sizing-b.jpg", noteAr: "نسخة مصححة من نفس المثال: القاطع 13.75 أمبير والكونتاكتور 17.38 أمبير ونطاق الأوفر لود يبدأ من 8.8 أمبير؛ ويُختار دائماً أقرب مقاس قياسي أعلى للقاطع والكونتاكتور.", noteEn: "Corrected version of the same example: breaker 13.75 A, contactor 17.38 A and overload range starting at 8.8 A; always round up to the next standard breaker and contactor size." },
          { code: "2.42", secAr: "3) الكونتاكتورات والريليهات واختيار حماية المحرك", secEn: "3) Contactors, Relays & Motor Protection Sizing", ar: "أنواع الريليهات", en: "Types of Relays", imgFile: "elec-42-relay-types-overview.jpg", noteAr: "نظرة على الريلاي الزمني والحراري والرقمي والحالة الصلبة وريلاي مراقبة العزل والتردد والمستوى وريلاي المسافة والتفاضلي والغازي والاستاتيكي وريلاي حمل المحرك والهجين.", noteEn: "Overview of timer, thermal, numeric, solid-state, insulation-monitoring, frequency, liquid-level, distance, differential, gas-actuated, static, motor-load and hybrid relays." },
          { code: "2.43", secAr: "3) الكونتاكتورات والريليهات واختيار حماية المحرك", secEn: "3) Contactors, Relays & Motor Protection Sizing", ar: "أنواع التيمرات الكهربائية", en: "Types of Electrical Timers", imgFile: "elec-43-timer-relay-types.jpg", noteAr: "تيمر التأخير على التشغيل والفصل والدورة المتكررة والنجمة/دلتا والرقمي والتناظري واليومي والأسبوعي والفلكي ومتعدد الوظائف، وأين يُستخدم كل نوع في دوائر التحكم.", noteEn: "On-delay, off-delay, cyclic, star-delta, digital, analogue, daily, weekly, astronomical and multifunction timers and where each is used in control circuits." },
          { code: "2.44", secAr: "3) الكونتاكتورات والريليهات واختيار حماية المحرك", secEn: "3) Contactors, Relays & Motor Protection Sizing", ar: "ريلاي مراقبة الفازات الثلاث", en: "Three-Phase Monitoring Relay", imgFile: "elec-44-phase-monitoring-relay.jpg", noteAr: "يكتشف فقد فاز وعكس تتابع الفازات وارتفاع أو انخفاض الجهد، ويحمي المحرك من الاحتراق؛ مع شرح الأطراف L1 L2 L3 وملامسات 11-12-14 ومقابض ضبط الجهد والزمن.", noteEn: "Detects phase loss, phase sequence reversal and over/under voltage to protect the motor, with terminals L1-L2-L3, 11-12-14 contacts and voltage/time setting knobs." },
          { code: "2.45", secAr: "3) الكونتاكتورات والريليهات واختيار حماية المحرك", secEn: "3) Contactors, Relays & Motor Protection Sizing", ar: "أنواع الحمايات في محركات الجهد المنخفض", en: "Protection Types in Low-Voltage Motors", imgFile: "elec-45-lv-motor-protections.jpg", noteAr: "الحمايات الخارجية (الجهد، التتابع، فقد فاز، التسرب الأرضي، الحمل الزائد، القصر) والحمايات الداخلية (حرارة الملفات والمحامل وحساسات PTC وPT100) وأمثلة أجهزتها.", noteEn: "External protections (voltage, phase sequence, phase failure, earth leakage, overload, short circuit) and internal protections (winding and bearing temperature, PTC and PT100 sensors) with example devices." },
          { code: "2.46", secAr: "3) الكونتاكتورات والريليهات واختيار حماية المحرك", secEn: "3) Contactors, Relays & Motor Protection Sizing", ar: "حساب قدرة المضخة بالحصان HP", en: "Pump Horsepower (HP) Calculation", imgFile: "elec-46-pump-horsepower-calculation.jpg", noteAr: "المعادلة HP = Q × H × ρ × g ÷ (746 × η) مع مثال محسوب بالتدفق والرفع والكثافة والكفاءة، وشرح الفرق بين القدرة الهيدروليكية وقدرة العمود.", noteEn: "HP = Q x H x rho x g / (746 x eta) with a worked example using flow, head, density and efficiency, and the difference between hydraulic and shaft power." },
          { code: "2.47", secAr: "3) الكونتاكتورات والريليهات واختيار حماية المحرك", secEn: "3) Contactors, Relays & Motor Protection Sizing", ar: "خطوات تصميم واختيار كابل مضخة مياه ثلاثية الأوجه", en: "Cable Sizing Steps for a 3-Phase Water Pump", imgFile: "elec-47-pump-cable-sizing-steps.jpg", noteAr: "بيانات اللوحة الاسمية وحساب التيار والمقاطع وعوامل التصحيح وهبوط الجهد واختيار القاطع والكابل وفق IEC 60364، مع قائمة المراجعة النهائية.", noteEn: "Nameplate data, current, derating factors, voltage drop, breaker and cable selection per IEC 60364, with a final design checklist." },
          { code: "2.48", secAr: "4) أجهزة الحماية والقواطع والصواعق", secEn: "4) Protection Devices, Breakers & Surge Protection", ar: "11 جهازاً للحماية الكهربائية: الأنواع والوظائف والتطبيقات", en: "11 Electrical Protection Devices: Types, Functions & Applications", imgFile: "elec-48-protection-devices-11.jpg", noteAr: "لوحة مرجعية تغطي لماذا الحماية مهمة، والقواطع MCB وMCCB وACB، والفيوزات، وقواطع التسرب RCD/RCCB، وحماية الصواعق، وحماية الحمل الزائد، ومعايير الاختيار.", noteEn: "Reference plate on why protection matters, MCB, MCCB, ACB, fuses, RCD/RCCB, surge protection, overload relays and selection criteria." },
          { code: "2.49", secAr: "4) أجهزة الحماية والقواطع والصواعق", secEn: "4) Protection Devices, Breakers & Surge Protection", ar: "القواطع الكهربائية: الأنواع والأقطاب والتطبيقات", en: "Circuit Breakers: Types, Poles & Applications", imgFile: "elec-49-circuit-breakers-types.jpg", noteAr: "المقارنة بين MCB وMCCB وACB وقاطع حماية المحرك من حيث النطاق والاستخدام، وأنواع الأقطاب 1P و2P و3P و4P، ومنحنيات التفعيل B وC وD.", noteEn: "Comparison of MCB, MCCB, ACB and motor-protection breakers by range and use, pole configurations (1P to 4P) and tripping curves B, C and D." },
          { code: "2.50", secAr: "4) أجهزة الحماية والقواطع والصواعق", secEn: "4) Protection Devices, Breakers & Surge Protection", ar: "آلية الفصل المغناطيسي في القاطع", en: "Breaker Magnetic Trip Mechanism", imgFile: "elec-50-breaker-magnetic-trip.jpg", noteAr: "ثلاث مراحل: تشغيل طبيعي، ثم تيار قصر عالٍ يولد مجالاً قوياً في الملف، ثم تحرك المرساة وفتح الملامسات فوراً؛ والفصل اللحظي يحمي من القصر بينما يحمي العنصر الحراري من الحمل الزائد.", noteEn: "Three stages: normal operation, high short-circuit current producing a strong coil field, then the armature trips the latch and opens the contacts instantly; the magnetic element covers short circuits while the thermal element covers overloads." },
          { code: "2.51", secAr: "4) أجهزة الحماية والقواطع والصواعق", secEn: "4) Protection Devices, Breakers & Surge Protection", ar: "أنواع الفيوزات الأكثر استخداماً", en: "Types of Fuses Most Commonly Used", imgFile: "elec-51-fuses-types.jpg", noteAr: "الفيوز الزجاجي والسيراميك وSMD والسيارات والحراري والتأخير الزمني والمتجدد PTC وفيوزات القدرة العالية، مع الأحجام النموذجية واستخدام كل نوع.", noteEn: "Glass, ceramic, SMD, automotive, thermal, time-delay, resettable PTC and high-power fuses with typical sizes and uses." },
          { code: "2.52", secAr: "4) أجهزة الحماية والقواطع والصواعق", secEn: "4) Protection Devices, Breakers & Surge Protection", ar: "لماذا قاطع RCD مكتوب عليه 30mA وليس 30A؟", en: "Why an RCD Is Rated 30 mA, Not 30 A", imgFile: "elec-52-rcd-30ma-explained.jpg", noteAr: "يحمي الأشخاص من الصعق الكهربائي بكشف فرق التيار بين الفاز والنيوترال؛ الرقم 30mA هو حساسية التسرب وليس تيار الحمل، ويختلف عن MCB الذي يحمي الكابل من الحمل الزائد والقصر.", noteEn: "An RCD protects people by sensing the difference between phase and neutral current; 30 mA is the leakage sensitivity, not the load current, and differs from an MCB that protects cables from overload and short circuit." },
          { code: "2.53", secAr: "4) أجهزة الحماية والقواطع والصواعق", secEn: "4) Protection Devices, Breakers & Surge Protection", ar: "جهاز الحماية من زيادة الجهد المفاجئ SPD", en: "Surge Protective Device (SPD)", imgFile: "elec-53-spd-surge-protection.jpg", noteAr: "مبدأ عمل SPD وأنواعه (Type 1 وType 2 وType 3) وأماكن تركيبه في اللوحات وجدول اختيار الأنواع حسب المنطقة وطول الأسلاك.", noteEn: "How SPDs work, their types (Type 1, 2 and 3), where to install them in panels, and a table for choosing by zone and lead length." },
          { code: "2.54", secAr: "4) أجهزة الحماية والقواطع والصواعق", secEn: "4) Protection Devices, Breakers & Surge Protection", ar: "الحماية التفاضلية ANSI 87", en: "Differential Protection (ANSI 87)", imgFile: "elec-54-differential-protection-87.jpg", noteAr: "مقارنة تيار الدخول والخروج عند طرفي العنصر المحمي: لا فصل في الحالة الطبيعية أو العطل الخارجي، وفصل عند عطل داخلي؛ وتطبيقاتها في المحولات والقضبان والمولدات والمحركات.", noteEn: "Compares incoming and outgoing currents on both sides of the protected element: no trip for normal or external fault conditions, trip for an internal fault; used on transformers, busbars, generators and motors." },
          { code: "2.55", secAr: "4) أجهزة الحماية والقواطع والصواعق", secEn: "4) Protection Devices, Breakers & Surge Protection", ar: "حماية الجهد المتوسط 50/51 مقابل 50N/51N", en: "MV Protection 50/51 vs 50N/51N", imgFile: "elec-55-mv-protection-50-51.jpg", noteAr: "الفرق بين حماية التيار الزائد للأوجه (50 لحظي و51 زمني عكسي) وحماية الأعطال الأرضية (50N/51N)، ومنحنيات الزمن العكسي ونقاط الضبط وتنسيقها مع باقي الحمايات.", noteEn: "Difference between phase overcurrent (50 instantaneous, 51 inverse-time) and earth-fault protection (50N/51N), with inverse-time curves, settings and coordination." },
          { code: "2.56", secAr: "4) أجهزة الحماية والقواطع والصواعق", secEn: "4) Protection Devices, Breakers & Surge Protection", ar: "لماذا يجب ألا تُترك ثانوية CT مفتوحة؟", en: "Why a CT Secondary Must Never Be Open", imgFile: "elec-56-ct-secondary-open-danger.jpg", noteAr: "في التشغيل الطبيعي يمر تيار الثانوية في العبء فيلغي معظم الفيض؛ وعند فتح الدائرة يرتفع الفيض ويتولد جهد عالٍ خطير على الثانوية، لذلك تُقصر أطراف CT قبل أي فصل أو اختبار.", noteEn: "In normal operation the secondary current flows through the burden and cancels most of the flux; with an open circuit the flux rises and dangerous high voltage appears, so CT terminals are shorted before any disconnection or test." },
          { code: "2.57", secAr: "4) أجهزة الحماية والقواطع والصواعق", secEn: "4) Protection Devices, Breakers & Surge Protection", ar: "اختبار الحقن الابتدائي Primary Injection", en: "Primary Current Injection Test Notes", imgFile: "elec-57-primary-injection-test-notes.jpg", noteAr: "حقن تيار ابتدائي عبر الأطراف P1-P2 للتحقق من نسبة التحويل وقطبية CT ومسار الإشارة حتى الريلاي، مع فحص زاوية الطور وتوصيلات الثانوي.", noteEn: "Injecting primary current through P1-P2 to verify CT ratio, polarity and the signal path to the relay, with phase angle and secondary wiring checks." },
          { code: "2.58", secAr: "5) التأريض والربط", secEn: "5) Earthing & Bonding", ar: "أنظمة التأريض TN-S وTN-C-S وTT وIT", en: "Earthing Systems TN-S, TN-C-S, TT & IT", imgFile: "elec-58-earthing-systems-tns-tncs-tt-it.jpg", noteAr: "الحرفان الأول والثاني يحددان علاقة المصدر بالأرض وعلاقة جسم الجهاز بالأرض، وأمثلة كل نظام وملاحظة أن الاختيار يتبع كود الموقع ومتطلبات المشروع (IEC 60364).", noteEn: "The first and second letters define the source-to-earth and equipment-to-earth relationships, with examples of each system and a note that selection follows the site code and project requirements (IEC 60364)." },
          { code: "2.59", secAr: "5) التأريض والربط", secEn: "5) Earthing & Bonding", ar: "الفرق بين التأريض PE والربط المتساوي الجهد", en: "Earthing (PE) vs Equipotential Bonding", imgFile: "elec-59-earthing-vs-equipotential-bonding.jpg", noteAr: "مسار التأريض PE يصرف تيار العطل إلى الأرض، بينما الربط يجعل الأجزاء المعدنية المكشوفة على نفس الجهد لتقليل خطر الصعق؛ مع رسم لمحرك وصندوق توصيل.", noteEn: "The PE path carries fault current to earth, while bonding keeps exposed metal parts at the same potential to reduce shock risk, shown on a motor and terminal box." },
          { code: "2.60", secAr: "5) التأريض والربط", secEn: "5) Earthing & Bonding", ar: "كابل التأريض وكابل الربط: الفرق والتوصيل", en: "Earthing Cable vs Bonding Cable", imgFile: "elec-60-earth-cable-vs-bond-cable.jpg", noteAr: "كابل التأريض يوصل الأطراف داخل صندوق توصيل المحرك لتصريف الأعطال الداخلية، وكابل الربط يوصل جسم المحرك الخارجي بالنظام المعدني؛ جدول مقارنة الغرض والمكان والوظيفة.", noteEn: "The earthing cable connects inside the motor terminal box for internal faults while the bonding cable ties the outside of the motor to the metallic system, with a purpose/location/function comparison table." },
          { code: "2.61", secAr: "5) التأريض والربط", secEn: "5) Earthing & Bonding", ar: "توصيل موصلات الربط PBC للمعدات على التوازي", en: "Connecting PBC Bonding Conductors in Parallel", imgFile: "elec-61-bonding-pbc-parallel-connection.jpg", noteAr: "التوصيل على التوالي خطأ لأن فصل أحد الموصلات يقطع التأريض عن بقية المعدات؛ الصحيح توصيل كل موصل بقضيب الأرض على التوازي (شكل 4.28) باللون الأصفر/الأخضر.", noteEn: "Series (daisy-chain) bonding is wrong because losing one link removes earthing from the rest; the correct method connects each conductor to the earth bar in parallel (Fig. 4.28), in yellow/green." },
          { code: "2.62", secAr: "5) التأريض والربط", secEn: "5) Earthing & Bonding", ar: "كيفية تأريض محطة تحويل 132/33 ك.ف", en: "Earthing a 132/33 kV Substation", imgFile: "elec-62-substation-earthing-132-33kv.jpg", noteAr: "أسباب التأريض (حماية الأرواح والمعدات وتصريف تيارات العطل واستقرار الجهد)، ومكونات الشبكة: أقطاب نحاسية بقطر 16 مم وموصل رئيسي وشبكة أرضية وموصلات ربط وحفر اختبار، وتفاصيل تركيب القطب (قضيب بطول نحو 2.4 إلى 3 م) وخطوات التنفيذ وأهم المواصفات الدولية (IEC).", noteEn: "Why earth (protect life and equipment, discharge fault current, stabilise voltage), grid components (16 mm copper rods, main conductor, ground grid, bonding connectors, test pit), rod installation details (rod about 2.4 to 3 m long), execution steps and key international standards (IEC)." },
          { code: "2.63", secAr: "6) المحولات والجهد المتوسط والمحطات الفرعية", secEn: "6) Transformers, Medium Voltage & Substations", ar: "أنواع الخطوط ثلاثية الأوجه: نجمة Star ودلتا Delta", en: "Three-Phase Connections: Star vs Delta", imgFile: "elec-63-three-phase-star-delta-connections.jpg", noteAr: "مقارنة الجهد والتيار في التوصيلتين: في النجمة جهد الخط = √3 × جهد الفاز وتيار الخط = تيار الفاز، وفي الدلتا العكس، ومتى تُستخدم كل واحدة.", noteEn: "Voltage and current in each connection: in star line voltage = sqrt(3) x phase voltage with equal currents, in delta the reverse, and where each is used." },
          { code: "2.64", secAr: "6) المحولات والجهد المتوسط والمحطات الفرعية", secEn: "6) Transformers, Medium Voltage & Substations", ar: "معادلات المحولات الأساسية", en: "Transformer Formulas", imgFile: "elec-64-transformer-formulas.jpg", noteAr: "نسبة اللفات والجهد لكل لفة ونسبة التيار وقدرة kVA والتيار الكامل والكفاءة وتنظيم الجهد وفقد النحاس وفقد الحديد والفقد الكلي مع رسم مبسط للمحول.", noteEn: "Turns ratio, volts per turn, current ratio, kVA rating, full-load current, efficiency, voltage regulation, copper loss, iron loss and total loss with a simple transformer sketch." },
          { code: "2.65", secAr: "6) المحولات والجهد المتوسط والمحطات الفرعية", secEn: "6) Transformers, Medium Voltage & Substations", ar: "دليل قراءة بيانات لوحة المحول الكهربائي", en: "Reading a Transformer Nameplate", imgFile: "elec-65-transformer-nameplate-reading.jpg", noteAr: "شرح عناصر اللوحة الاسمية: القدرة والجهود الابتدائية والثانوية ومجموعة التوصيل (مثل Dyn11) ونسبة المعاوقة والتبريد والوزن ونوع الزيت وسنة الصنع، ولماذا تُقرأ قبل التشغيل.", noteEn: "Explains nameplate items: rating, primary/secondary voltages, vector group (e.g. Dyn11), impedance, cooling, weight, oil type and year, and why to read it before energising." },
          { code: "2.66", secAr: "6) المحولات والجهد المتوسط والمحطات الفرعية", secEn: "6) Transformers, Medium Voltage & Substations", ar: "محول القدرة: التركيب والاختبار وضبط الجودة", en: "Power Transformer: Installation, Testing & QA/QC", imgFile: "elec-66-power-transformer-overview.jpg", noteAr: "لوحة شاملة تغطي المكونات الرئيسية والتركيب والاختبار والتشغيل وقائمة فحص الجودة والمعايير المطبقة والأعطال الشائعة وأفضل الممارسات.", noteEn: "Overview of main components, installation, testing and commissioning, QA/QC checklist, applicable standards, common faults and best practices." },
          { code: "2.67", secAr: "6) المحولات والجهد المتوسط والمحطات الفرعية", secEn: "6) Transformers, Medium Voltage & Substations", ar: "المحولات المساعدة في محطات 33 ك.ف", en: "Auxiliary Transformers in 33 kV Substations", imgFile: "elec-67-auxiliary-transformers-substation.jpg", noteAr: "تغذي أحمال المحطة الداخلية عبر لوحة ACDB بجهد 0.4/0.23 ك.ف: مراوح ومضخات التبريد والإضاءة والتحكم والحماية وشواحن البطاريات وSCADA. مصادرها: السبار 33 ك.ف، أو الجانب المنخفض للمحول الرئيسي، أو مولد ديزل احتياطي، ويُستخدم محولان TR-1 وTR-2 مع ATS لضمان الاستمرارية.", noteEn: "Feed station service loads through the 0.4/0.23 kV ACDB: cooling fans and oil pumps, lighting, control and protection, battery chargers and SCADA. Sources: the 33 kV busbar, the LV side of the main transformer or a standby diesel generator, with two transformers (TR-1, TR-2) and an ATS for continuity." },
          { code: "2.68", secAr: "6) المحولات والجهد المتوسط والمحطات الفرعية", secEn: "6) Transformers, Medium Voltage & Substations", ar: "مثال تطبيقي: تيار الحمل وتيار القصر واختيار الكابل لمحول 1500 kVA", en: "Worked Example: Load & Short-Circuit Current for a 1500 kVA Transformer", imgFile: "elec-68-transformer-feeder-calculation-example.jpg", noteAr: "خطوات حساب تيار الحمل وتيار القصر عند اللوحة الرئيسية والمعاوقة الكلية، واختيار الكابل (مثل 4×240 مم²) وقاطع الحماية بقدرة قطع مناسبة.", noteEn: "Steps to calculate load current, short-circuit current at the main panel, total impedance, then select the cable (e.g. 4x240 mm2) and a breaker with a suitable breaking capacity." },
          { code: "2.69", secAr: "6) المحولات والجهد المتوسط والمحطات الفرعية", secEn: "6) Transformers, Medium Voltage & Substations", ar: "المحول المعلق على عمود: المكونات والتوصيل", en: "Pole-Mounted Transformer: Components & Connection", imgFile: "elec-69-pole-mounted-transformer.jpg", noteAr: "رسم تفصيلي لمحول على عمود يوضح العوازل وفيوزات القطع والكابلات والتأريض وجدول المواد وتوصيلة المحول، مع الارتفاعات والمسافات الآمنة.", noteEn: "Detailed drawing of a pole-mounted transformer showing insulators, drop-out fuses, cables, earthing, bill of materials and connection, with heights and safe clearances." },
          { code: "2.70", secAr: "6) المحولات والجهد المتوسط والمحطات الفرعية", secEn: "6) Transformers, Medium Voltage & Substations", ar: "أقسام لوحة الجهد المتوسط", en: "MV Switchgear Compartments", imgFile: "elec-70-mv-switchgear-compartments.jpg", noteAr: "تقسيم الخلية إلى مقصورة التحكم LV ومقصورة القضبان Busbar ومقصورة القاطع CB ومقصورة الكابلات، لتحقيق العزل والأمان وسهولة الصيانة.", noteEn: "A cubicle is divided into LV compartment, busbar compartment, CB compartment and cable compartment for isolation, safety and easy maintenance." },
          { code: "2.71", secAr: "6) المحولات والجهد المتوسط والمحطات الفرعية", secEn: "6) Transformers, Medium Voltage & Substations", ar: "قاطع التفريغ VCB", en: "Vacuum Circuit Breaker (VCB)", imgFile: "elec-71-vcb-vacuum-circuit-breaker.jpg", noteAr: "قاطع جهد متوسط يطفئ القوس داخل غرفة تفريغ؛ يتميز بعمر طويل وصيانة قليلة، ويُركب على عربة سحب داخل خلية الجهد المتوسط.", noteEn: "A medium-voltage breaker that extinguishes the arc inside a vacuum interrupter, with long life and low maintenance, mounted on a withdrawable truck in the MV cubicle." },
          { code: "2.72", secAr: "6) المحولات والجهد المتوسط والمحطات الفرعية", secEn: "6) Transformers, Medium Voltage & Substations", ar: "أساس خرساني لوحدة RMU في شبكة التوزيع الأرضية", en: "RMU Concrete Foundation in Underground Distribution", imgFile: "elec-72-rmu-concrete-foundation.jpg", noteAr: "تفاصيل أساس وحدة RMU لجهد 13.8 ك.ف (3 و4 اتجاهات): الأبعاد وفتحات الكابلات والخرسانة والتأريض ونقاط الفحص في الموقع.", noteEn: "Foundation details for a 13.8 kV RMU (3-way and 4-way): dimensions, cable openings, concrete, earthing and site checkpoints." },
          { code: "2.73", secAr: "6) المحولات والجهد المتوسط والمحطات الفرعية", secEn: "6) Transformers, Medium Voltage & Substations", ar: "نقطة الربط بين السويتش جير وشبكة التوزيع 33 ك.ف", en: "33 kV Tie Point Between Switchgear and Distribution Network", imgFile: "elec-73-mv-33kv-tie-point-link.jpg", noteAr: "نقطة الربط بين سويتش جير المحطة وشبكة التوزيع 33 ك.ف: مفتاح عزل وقاطع (VCB) ومحولات تيار وجهد وريليهات حماية وقضبان وكابلات، مع المخطط الأحادي SLD والمتطلبات (IEC 62271 وIEC 61850) واشتراطات الحماية (50/51 و50N/51N و27/59) والقياس وربط SCADA.", noteEn: "Tie point between the substation switchgear and the 33 kV distribution network: isolator, VCB, CTs, PTs, protection relays, busbars and cables, with the single-line diagram, requirements (IEC 62271, IEC 61850), protection (50/51, 50N/51N, 27/59), metering and SCADA connection." },
          { code: "2.74", secAr: "7) اختبارات المحولات والتشخيص (Tan Delta والتفريغ الجزئي)", secEn: "7) Transformer Testing & Diagnostics (Tan Delta & Partial Discharge)", ar: "توصيل جهاز Tan Delta بالمحول", en: "Tan Delta Kit Connection to a Transformer", imgFile: "elec-74-tan-delta-test-kit-connection.jpg", noteAr: "توصيل مخرج الجهد العالي بعازل HV وقياس تيار العودة من طرف LV وخزان المحول مع الأرضي لتحديد الاختبار الصحيح.", noteEn: "Connecting the high-voltage output to the HV bushing, measuring return current from the LV side and tank with the ground lead selected for the correct test mode." },
          { code: "2.75", secAr: "7) اختبارات المحولات والتشخيص (Tan Delta والتفريغ الجزئي)", secEn: "7) Transformer Testing & Diagnostics (Tan Delta & Partial Discharge)", ar: "اختبار Tan Delta: وضعا UST وGST", en: "Tan Delta Test: UST and GST Modes", imgFile: "elec-75-tan-delta-ust-gst-modes.jpg", noteAr: "تعريف وضعي الاختبار: UST (عينة غير مؤرضة) وGST (عينة مؤرضة) مع إمكانية استخدام Guard، وكيف يغيّر كل وضع ما يُقاس.", noteEn: "Defines the two modes: UST (ungrounded specimen test) and GST (grounded specimen test, optionally with guard) and how each changes what is measured." },
          { code: "2.76", secAr: "7) اختبارات المحولات والتشخيص (Tan Delta والتفريغ الجزئي)", secEn: "7) Transformer Testing & Diagnostics (Tan Delta & Partial Discharge)", ar: "أوضاع اختبار Tan Delta", en: "Modes of Tan Delta", imgFile: "elec-76-tan-delta-test-modes-list.jpg", noteAr: "قائمة الأوضاع UST وGST-H Guard وGST-H Ground وGST-L Guard وGST-L Ground وفروق توصيل كل وضع.", noteEn: "List of modes UST, GST-H Guard, GST-H Ground, GST-L Guard, GST-L Ground and the connection differences between them." },
          { code: "2.77", secAr: "7) اختبارات المحولات والتشخيص (Tan Delta والتفريغ الجزئي)", secEn: "7) Transformer Testing & Diagnostics (Tan Delta & Partial Discharge)", ar: "توصيل Tan Delta عملياً", en: "Tan Delta Connection in Practice", imgFile: "elec-77-tan-delta-connection-photo.jpg", noteAr: "صورة لإعداد الاختبار: جهاز الاختبار ولاب توب القياس وكابلات الجهد العالي والأرضي والمحول قيد الاختبار.", noteEn: "Photo of the test setup: the test set, the measurement laptop, HV and ground leads and the transformer under test." },
          { code: "2.78", secAr: "7) اختبارات المحولات والتشخيص (Tan Delta والتفريغ الجزئي)", secEn: "7) Transformer Testing & Diagnostics (Tan Delta & Partial Discharge)", ar: "أساسيات Tan Delta", en: "Tan Delta Test: Fundamentals", imgFile: "elec-78-tan-delta-fundamentals.jpg", noteAr: "العلاقة بين التيار المقاوم والسعوي: tan δ = IR ÷ IC، وهو مؤشر لحالة العزل ومعامل القدرة PF، ويُقاس لأي عينة عزل.", noteEn: "Relationship between resistive and capacitive currents: tan delta = IR / IC, an indicator of insulation condition related to power factor, applicable to any insulation specimen." },
          { code: "2.79", secAr: "7) اختبارات المحولات والتشخيص (Tan Delta والتفريغ الجزئي)", secEn: "7) Transformer Testing & Diagnostics (Tan Delta & Partial Discharge)", ar: "جدول أوضاع اختبار Tan Delta", en: "Tan Delta Test Modes Table", imgFile: "elec-79-tan-delta-test-modes-table.jpg", noteAr: "جدول يوضح لكل اختبار أي طرف يُغذى وأي طرف يُؤرض أو يُستخدم له Guard أو UST، وما الذي يُقاس: CH+CHL وCH وCHL.", noteEn: "Table showing, for each test, which terminal is energised, grounded, guarded or on UST and what is measured: CH+CHL, CH and CHL." },
          { code: "2.80", secAr: "7) اختبارات المحولات والتشخيص (Tan Delta والتفريغ الجزئي)", secEn: "7) Transformer Testing & Diagnostics (Tan Delta & Partial Discharge)", ar: "قياس CH في اختبار Tan Delta", en: "Measuring CH", imgFile: "elec-80-tan-delta-measure-ch.jpg", noteAr: "توصيل GST-Guard لقياس سعة العازل بين ملف الجهد العالي والأرض (CH).", noteEn: "GST-Guard connection to measure capacitance between the HV winding and ground (CH)." },
          { code: "2.81", secAr: "7) اختبارات المحولات والتشخيص (Tan Delta والتفريغ الجزئي)", secEn: "7) Transformer Testing & Diagnostics (Tan Delta & Partial Discharge)", ar: "قياس CH وCHL في اختبار Tan Delta", en: "Measuring CH & CHL", imgFile: "elec-81-tan-delta-measure-ch-chl.jpg", noteAr: "توصيل GST-Ground لقياس CH مضافاً إليه CHL (السعة بين الملفين)، ثم طرح CH للوصول لقيمة CHL.", noteEn: "GST-Ground connection measures CH plus CHL (inter-winding capacitance); subtracting CH gives CHL." },
          { code: "2.82", secAr: "7) اختبارات المحولات والتشخيص (Tan Delta والتفريغ الجزئي)", secEn: "7) Transformer Testing & Diagnostics (Tan Delta & Partial Discharge)", ar: "قياس CHL بوضع UST", en: "Measuring CHL in UST Mode", imgFile: "elec-82-tan-delta-measure-chl-ust.jpg", noteAr: "توصيل UST لقياس السعة بين ملف الجهد العالي والمنخفض مباشرة بعد عزل الأرضي.", noteEn: "UST connection measures the inter-winding capacitance between HV and LV directly, excluding the ground path." },
          { code: "2.83", secAr: "7) اختبارات المحولات والتشخيص (Tan Delta والتفريغ الجزئي)", secEn: "7) Transformer Testing & Diagnostics (Tan Delta & Partial Discharge)", ar: "حساس Megger ACP 30-1 للتفريغ الجزئي", en: "Megger ACP 30-1 Partial Discharge Sensor", imgFile: "elec-83-megger-acp-sensor.jpg", noteAr: "حساس اقتران صوتي يُستخدم مع أجهزة Megger لالتقاط إشارات التفريغ الجزئي الصادرة عن عزل المعدات؛ بيانات الحساس مكتوبة على الجسم.", noteEn: "An acoustic coupling sensor used with Megger instruments to pick up partial discharge signals from equipment insulation; sensor data is printed on the body." },
          { code: "2.84", secAr: "7) اختبارات المحولات والتشخيص (Tan Delta والتفريغ الجزئي)", secEn: "7) Transformer Testing & Diagnostics (Tan Delta & Partial Discharge)", ar: "جهاز Megger PD Scan", en: "Megger PD Scan Device", imgFile: "elec-84-megger-pd-scan-device.jpg", noteAr: "جهاز محمول لفحص التفريغ الجزئي بوضع الاستشعار الصوتي ACP وTEV وTEV Seq، لكشف مناطق العزل الضعيفة في لوحات الجهد المتوسط والمعدات.", noteEn: "A portable partial-discharge scanner with ACP, TEV and TEV Seq modes to locate weak insulation in MV switchgear and equipment." },
          { code: "2.85", secAr: "8) أنظمة UPS والإضاءة الطارئة", secEn: "8) UPS Systems & Emergency Lighting", ar: "ما هو UPS وأنواعه: ملاحظات مختصرة", en: "What Is a UPS and Its Types: Quick Notes", imgFile: "elec-85-ups-fundamentals-notes.jpg", noteAr: "التعريف والمكونات (المقوّم والبطارية والإنفرتر والتحويل الساكن) ومقارنة Offline وLine-Interactive وDouble Conversion من حيث الاستخدام وزمن التحويل.", noteEn: "Definition and components (rectifier, battery, inverter, static bypass) and a comparison of Offline, Line-Interactive and Double-Conversion UPS by use and transfer time." },
          { code: "2.86", secAr: "8) أنظمة UPS والإضاءة الطارئة", secEn: "8) UPS Systems & Emergency Lighting", ar: "الإضاءة الطارئة: الـ CBS يعرف منين إن الدائرة فصلت؟", en: "Emergency Lighting: How the CBS Detects a Failed Circuit", imgFile: "elec-86-cbs-loop-failsafe.jpg", noteAr: "نظام البطاريات المركزي CBS: ريلاي في لوحة الإنارة LDB يعمل كحلقة مراقبة تعود إلى الـ CBS. للحلقة ثلاث حالات: طبيعي، وفصل دائرة الإنارة، وقطع كابل الإشارة، وتُصمم الحلقة بحيث تفتح عند أي عطل فتشتغل كشافات الطوارئ (Fail-Safe). تُراقَب الدوائر التي تغذي كشافات الطوارئ، وتجوز مراقبة أكثر من دائرة على نفس الحلقة، ولا تكفي مراقبة مدخل اللوحة وحده.", noteEn: "Central battery system (CBS): a relay in the lighting board (LDB) forms a monitoring loop back to the CBS. The loop has three states: normal, lighting circuit tripped and signal cable cut, and is designed to open on any fault so the emergency luminaires turn on (fail-safe). Circuits feeding emergency luminaires are monitored, several can share one loop, and monitoring only the board incomer is not enough." },
          { code: "2.87", secAr: "8) أنظمة UPS والإضاءة الطارئة", secEn: "8) UPS Systems & Emergency Lighting", ar: "انقطاع الكهرباء على الرايزر: ماذا يحدث للبطارية؟", en: "Mains Failure on a Riser: What the Battery Does", imgFile: "elec-87-cbs-mains-riser-failure.jpg", noteAr: "ثلاث حالات: انقطاع الكهرباء عن لوحة الـ CBS فتتحمل البطارية الحمل كله؛ وجود رايزر واحد يمر على عدة Sub-Stations على التوالي فيفقد ما بعد القطع التغذية لأن الـ Sub-Station نفسه بلا بطارية؛ ورايزر مستقل لكل Sub-Station فيقتصر العطل على واحد لكن بتكلفة كابلات أعلى.", noteEn: "Three cases: mains lost at the CBS panel so the battery carries the whole load; one riser feeding sub-stations in series so everything after a cut is lost because sub-stations have no battery; and an independent riser per sub-station so a fault affects only one, at higher cable cost." },
          { code: "2.88", secAr: "8) أنظمة UPS والإضاءة الطارئة", secEn: "8) UPS Systems & Emergency Lighting", ar: "الحالات التي لا تدخل فيها البطارية", en: "Cases Where the Battery Does Not Engage", imgFile: "elec-88-cbs-no-battery-cases.jpg", noteAr: "كهرباء الـ CBS موجودة والكشافات تعمل على الشبكة AC دون دخول البطارية: فصل دائرة إنارة واحدة فتشتغل كشافات تلك المنطقة فقط، أو فصل لوحة إنارة دور كامل فتشتغل كشافات الدور، أو وصول إشارة حريق فتشتغل كل كشافات الطوارئ بنسبة 100% مع إلغاء أي Dimming.", noteEn: "Mains is still present at the CBS and the luminaires stay on AC: one lighting circuit tripped (only that zone turns on), a floor lighting board tripped (that floor turns on), or a fire alarm signal (all emergency luminaires at 100% and any dimming cancelled)." },
          { code: "2.89", secAr: "8) أنظمة UPS والإضاءة الطارئة", secEn: "8) UPS Systems & Emergency Lighting", ar: "سيناريوهات التشغيل: متى تعمل البطارية فعلياً؟", en: "Operating Scenarios: When Does the Battery Run?", imgFile: "elec-89-cbs-operating-scenarios.jpg", noteAr: "فصل دائرة الإنارة ويعمل كشافات المنطقة على AC، وإنذار الحريق ويعمل الكل 100% على AC، وفقد الشبكة عند الـ CBS فيعمل الكل على البطارية (DC أو إنفرتر AC)، وعودة الكهرباء برجوع تلقائي وإعادة شحن البطارية. الأولوية: 1) إنذار الحريق 2) استشعار الشبكة 3) التحكم في الإضاءة.", noteEn: "Lighting circuit tripped (zone luminaires on AC), fire alarm (all on at 100% on AC), mains lost at the CBS (all on battery, DC or inverter AC) and power restored (automatic return and battery recharge). Priority: 1) fire alarm 2) mains sensing 3) lighting control." },
          { code: "2.90", secAr: "9) التركيبات والأدوات والمراجع السريعة", secEn: "9) Installations, Tools & Quick References", ar: "مكونات التمديدات الكهربائية: دليل مرجعي مصور", en: "Electrical Installation Components: Illustrated Reference", imgFile: "elec-90-electrical-components-reference.jpg", noteAr: "رسم تجميعي للمفاتيح والمقابس واللوحات والقواطع والكابلات والمواسير والعلب والوصلات الصناعية وغيرها، مع جدول أرقام الاستخدام.", noteEn: "Composite sketch of switches, sockets, boards, breakers, cables, conduits, boxes and industrial connectors with a quick-use table." },
          { code: "2.91", secAr: "9) التركيبات والأدوات والمراجع السريعة", secEn: "9) Installations, Tools & Quick References", ar: "لوحة توزيع فرعية رئيسية SMDB: المكونات والتوصيل", en: "SMDB Board: Components & Connection", imgFile: "elec-91-smdb-board-layout.jpg", noteAr: "تعريف القاطع الرئيسي MCCB وقضيب الأرض وقضيب التعادل، ولوحات التوزيع النهائية DB وصندوق التحكم الصناعي وتوصيل الأرضي.", noteEn: "Identifies the main MCCB, earth bar, neutral bar, final DBs, industrial control box and earth connection." },
          { code: "2.92", secAr: "9) التركيبات والأدوات والمراجع السريعة", secEn: "9) Installations, Tools & Quick References", ar: "توصيل عداد أحادي الوجه ولوحة التوزيع", en: "Single-Phase Meter & Distribution Board Wiring", imgFile: "elec-92-single-phase-meter-board-wiring.jpg", noteAr: "الخدمة الداخلة أحادية الوجه 230 فولت إلى عداد الطاقة (5–30 أمبير) ثم القاطع الرئيسي MCB 32 أمبير، ثم RCCB بحساسية 30 ملي أمبير وقدرة 40 أمبير، وقواطع الدوائر الفرعية 16 أمبير، وقضبان النيوترال المشترك والأرضي حتى الأحمال.", noteEn: "230 V single-phase service entry to the kWh meter (5-30 A), the 32 A main MCB, a 40 A / 30 mA RCCB, 16 A branch MCBs, and common neutral and earth bars through to the loads." },
          { code: "2.93", secAr: "9) التركيبات والأدوات والمراجع السريعة", secEn: "9) Installations, Tools & Quick References", ar: "ثلاث مصطلحات مش زي بعض: Hardwired وPlug-in وIsolator", en: "Hardwired vs Plug-in vs Isolator", imgFile: "elec-93-hardwired-plug-in-isolator.jpg", noteAr: "Hardwired: توصيل مباشر بالكابلات داخل الترمينال (لوحات MDB/SMDB والمواتير ووحدات التكييف الكبيرة). Plug-in: توصيل بقابس وسوكت (أجهزة الكمبيوتر وبعض UPS الصغيرة). Isolator: مفتاح فصل وعزل لحماية فرق الصيانة وليس طريقة توصيل. وقد يكون الجهاز Hardwired وعليه Isolator في الوقت نفسه.", noteEn: "Hardwired: direct cable termination (MDB/SMDB boards, motors, large HVAC units). Plug-in: plug and socket (computers, small UPS). Isolator: a disconnecting and isolating switch for maintenance safety, not a connection method; a device can be hardwired and also have an isolator." },
          { code: "2.94", secAr: "9) التركيبات والأدوات والمراجع السريعة", secEn: "9) Installations, Tools & Quick References", ar: "كيف تقيس جهد التيار المستمر DC بالملتيميتر", en: "How to Measure DC Voltage with a Multimeter", imgFile: "elec-94-measure-dc-voltage-multimeter.jpg", noteAr: "خطوات القياس وضبط المقياس على V DC ووضع المجسات الأحمر والأسود، وقراءة النتائج ومعنى القيم السالبة، مع إرشادات الأمان.", noteEn: "Measurement steps: select DC volts, place red and black probes, interpret results including negative values, with safety tips." },
          { code: "2.95", secAr: "9) التركيبات والأدوات والمراجع السريعة", secEn: "9) Installations, Tools & Quick References", ar: "عدة الكهربائي وأدوات الاختبار", en: "Electrician Tools & Testing Equipment", imgFile: "elec-95-electrician-tools-checklist.jpg", noteAr: "الملتيميتر وكلامب ميتر وميجر وكاشف الجهد والمفكات المعزولة والزرادية وقاطع الكابلات وكاوية اللحام ومقياس مقاومة الأرضي وغيرها.", noteEn: "Digital multimeter, clamp meter, insulation tester, voltage detector, insulated screwdrivers, pliers, cable cutter, soldering iron, earth tester and more." },
          { code: "2.96", secAr: "9) التركيبات والأدوات والمراجع السريعة", secEn: "9) Installations, Tools & Quick References", ar: "أهم الاختصارات والمصطلحات الكهربائية", en: "Key Electrical Abbreviations & Terms", imgFile: "elec-96-electrical-abbreviations-guide.jpg", noteAr: "جدول اختصارات الكهرباء العامة والحماية والفصل والقدرة والطاقة والمحولات والمحطات (AC وDC وMCB وACB وRCD وkVA وCT وPT وUPS...).", noteEn: "Table of abbreviations for general electrical, protection and switching, power and energy, and transformers and substations (AC, DC, MCB, ACB, RCD, kVA, CT, PT, UPS, ...)." },
          { code: "2.97", secAr: "9) التركيبات والأدوات والمراجع السريعة", secEn: "9) Installations, Tools & Quick References", ar: "الأكواد الكهربائية في المملكة العربية السعودية", en: "Electrical Codes in Saudi Arabia", imgFile: "elec-97-ksa-electrical-codes.jpg", noteAr: "SBC 401 للكود الكهربائي (التمديدات واللوحات والتأريض والحماية)، وSBC 801 لحماية الحريق (الإنذار وإنارة الطوارئ ولوحات الخروج)، وSBC 601/602 لترشيد الطاقة، وSEC DPS لتخطيط التوزيع، وSEC SDMS لمواصفات المواد، وSASO/IEC لمعايير المنتجات.", noteEn: "SBC 401 electrical code (wiring, panels, earthing and protection), SBC 801 fire protection (alarm, emergency lighting and exit signs), SBC 601/602 energy conservation, SEC DPS distribution planning, SEC SDMS materials specifications, and SASO/IEC product standards." }
        ]
      },
      {
        id: 3, group: "hard",
        titleAr: "3. المياه والسباكة", titleEn: "3. Water & Plumbing",
        levelAr: "مبتدئ إلى متوسط", levelEn: "Beginner to Intermediate",
        durationAr: "حوالي 4 س 25 د (78 درساً)", durationEn: "~4h 25m (78 lessons)",
        learnAr: [
          "أساسيات السباكة والمصطلحات والرموز وقراءة المخططات",
          "مواد المواسير والوصلات والمحابس والمضخات وترميز الألوان",
          "حسابات الاحتياج المائي وسعات الخزانات والمضخات وأقطار المواسير",
          "تصميم شبكات التغذية والماء الساخن والصرف والتهوية وتصريف الأمطار",
          "تصميم محطات STP وWTP وتجميع مياه الأمطار",
          "رسومات السباكة التنفيذية: Shop وIsometric وRiser وغرف الخزانات والتنسيق بين الخدمات",
          "تصميم وتنفيذ حمامات السباحة: الهيدروليكا والترشيح والمضخات والمواسير والمعالجة الكيميائية والتسخين والتشغيل",
          "محطات التناضح العكسي RO: المبدأ والأغشية والتصميم والتشغيل والصيانة والتنظيف"
        ],
        learnEn: [
          "Plumbing fundamentals, terminology, symbols and reading drawings",
          "Pipe materials, fittings, valves, pumps and colour coding",
          "Water demand, tank and pump sizing, and pipe diameters",
          "Designing supply, hot water, drainage, venting and stormwater systems",
          "STP and WTP design and rainwater harvesting",
          "Execution drawings: shop, isometric, riser, tank-room and coordination drawings",
          "Swimming pool MEP: hydraulics, filtration, pumps, piping, chemical dosing, heating and commissioning",
          "Reverse Osmosis (RO) plants: principle, membranes, design, operation, maintenance and cleaning"
        ],
        coverImg: "sigma-hard-services.webp",
        lessons: [
          { code: "3.1", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "سلسلة ملاحظات السباكة 1: مقدمة ومفاهيم أساسية", en: "Plumbing Notes 1: Introduction & Basic Concepts", imgFile: "plumb-notes-01.jpg", noteAr: "تعريف السباكة ووظائفها: توريد المياه الباردة والساخنة وتصريف المخلفات وتهوية الصرف وتصريف الأمطار، مع مخطط تدفق النظام ومكوناته الرئيسية.", noteEn: "Defines plumbing and its functions: cold/hot water supply, wastewater removal, drainage venting and rainwater, with the typical system flow and main components." },
          { code: "3.2", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "سلسلة ملاحظات السباكة 2: المصطلحات الأساسية", en: "Plumbing Notes 2: Basic Terminology", imgFile: "plumb-notes-02.jpg", noteAr: "الأنابيب والوصلات والمحابس والأدوات الصحية، ومصطلحات Riser وStack وBranch وHeader وTrap وVent وCleanout وSleeve وInvert Level مع الاختصارات الشائعة.", noteEn: "Pipes, fittings, valves and fixtures, plus Riser, Stack, Branch, Header, Trap, Vent, Cleanout, Sleeve and Invert Level terminology with common abbreviations." },
          { code: "3.3", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "سلسلة ملاحظات السباكة 3: المخططات والرموز", en: "Plumbing Notes 3: Drawings & Symbols", imgFile: "plumb-notes-03.jpg", noteAr: "أنواع المخططات (Layout وIsometric وRiser وSchematic وDetail) ورموز السباكة وترميز الألوان وخطوات قراءة المخطط ونقاط الموقع العملية.", noteEn: "Drawing types (layout, isometric, riser, schematic, detail), plumbing symbols, colour coding and a step-by-step method for reading drawings." },
          { code: "3.5", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "سلسلة ملاحظات السباكة 5: مواد المواسير", en: "Plumbing Notes 5: Pipe Materials", imgFile: "plumb-notes-05.jpg", noteAr: "مقارنة CPVC وUPVC وPPR وHDPE وGI والنحاس والحديد الزهر والصلب من حيث الحرارة والضغط والمزايا والعيوب وطرق الوصل، مع قائمة فحص جودة المواد.", noteEn: "Compares CPVC, UPVC, PPR, HDPE, GI, copper, cast iron and steel by temperature, pressure, pros/cons and joining methods, with a material QA/QC checklist." },
          { code: "3.6", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "سلسلة ملاحظات السباكة 6: وصلات المواسير", en: "Plumbing Notes 6: Pipe Fittings", imgFile: "plumb-notes-06.jpg", noteAr: "الكوع والتي والمخفض (متحد المركز ومنحرف) والوصلة والاتحاد والفلنجة والغطاء والنيبل والبوشنج والمحول، مع أنواعها وموادها واستخداماتها ونقاط الموقع.", noteEn: "Elbow, tee, reducer (concentric/eccentric), coupling, union, flange, end cap, nipple, bush and adapter with types, materials, uses and site points." },
          { code: "3.7", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "سلسلة ملاحظات السباكة 7: المحابس والمضخات والملحقات", en: "Plumbing Notes 7: Valves, Pumps & Accessories", imgFile: "plumb-notes-07.jpg", noteAr: "أنواع المحابس (Gate وBall وGlobe وButterfly وNRV)، أجزاء المضخة الطاردة المركزية، عوامل اختيار المضخة، منحنى الأداء ونقطة التشغيل، والمعلقات والدعامات.", noteEn: "Gate, ball, globe, butterfly and check valves, centrifugal pump parts, pump selection factors, performance curve and operating point, plus pipe supports." },
          { code: "3.8", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "سلسلة ملاحظات السباكة 8: تمييز المواسير بالألوان", en: "Plumbing Notes 8: Pipe Identification (Colour Coding)", imgFile: "plumb-notes-08.jpg", noteAr: "ترميز ألوان الخدمات (CW وHW وHWR وWP وSVP وRWP والحريق والغاز)، وعلامات اتجاه التدفق على المواسير، ورموز الاختصارات، مع التنبيه أن الألوان تختلف بين المشاريع فيُتبع الـ Legend المعتمد.", noteEn: "Colour coding of services (CW, HW, HWR, WP, SVP, RWP, fire, gas), flow-direction labels and abbreviations; colours vary by project, so follow the approved legend." },
          { code: "3.15", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "تصميم وحسابات السباكة 1: أساسيات السباكة", en: "Plumbing Design 1: Plumbing Fundamentals", imgFile: "plumb-design-01.jpg", noteAr: "نظام الأنابيب والتركيبات والمعدات للتغذية والصرف والتهوية، وأنواع الأنظمة (تغذية، صرف SWV، أمطار، ماء ساخن، حريق) وأهداف التصميم.", noteEn: "Pipes, fixtures and equipment for supply, drainage and venting; system types (supply, SWV drainage, rainwater, hot water, fire) and design objectives." },
          { code: "3.24", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "تصميم وحسابات السباكة 10: مشروع سباكة متكامل", en: "Plumbing Design 10: Complete Plumbing Design Project", imgFile: "plumb-design-10.jpg", noteAr: "مشروع مبنى تجاري (G+10 ومساحة نحو 2000 م²): أنظمة التغذية والحريق والصرف وSTP وWTP ومخطط النظام ومخرجات المشروع وجدول الكميات.", noteEn: "A commercial project (G+10, about 2000 m2): supply, fire, drainage, STP and WTP systems, system layout, deliverables and BOQ." },
          { code: "3.46", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "ورقة غش تصميم السباكة (Cheat Sheet)", en: "Plumbing Design Cheat Sheet", imgFile: "plumb-46-design-cheat-sheet.jpg", noteAr: "اثنا عشر محوراً: المياه الباردة (مواد PPR ونحاس وUPVC وHDPE، حساب الاحتياج، الخزانات، وحدات التركيبات WSFU، الأقطار والسرعة)، أنظمة التغذية (مباشر، خزان علوي، مضخات رفع)، الماء الساخن، حمامات السباحة، الصرف والتهوية (DFU)، الشبكات الخارجية. قيم اللوحة: ضغط أدنى للحنفية نحو 0.5 بار، ومحابس الفلاش 1.0 إلى 1.7 بار، وأقصى ضغط ساكن 6.5 بار (80 رطلاً)، وتخزين الماء الساخن 50 إلى 55°م. المراجع: IPC وSBC وASHRAE. لا تختر الأقطار بالخبرة وحدها.", noteEn: "Twelve topics: cold water (PPR, copper, UPVC, HDPE, demand, tanks, WSFU, sizing and velocity), supply systems (direct, roof tank, booster), hot water, pools, drainage and venting (DFU), external networks. Sheet values: minimum tap pressure about 0.5 bar, flush valves 1.0-1.7 bar, maximum static 6.5 bar (80 psi), hot water storage 50-55 C. References: IPC, SBC, ASHRAE. Never size pipes by experience alone." },
          { code: "3.47", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "مصفاة Y: المبدأ والتركيب والتنظيف", en: "Y-Strainer: Principle, Installation & Cleaning", imgFile: "plumb-47-y-strainer.jpg", noteAr: "تحمي المضخات والمحابس والعدادات من الرمال والقشور. المكونات: مدخل ومخرج فلانشي، غطاء مثبت بمسامير، شبكة سلك أو ثقوب، غرفة تجميع الرواسب، وسدادة تفريغ. تُركَّب قبل المضخة أو العداد مع محبس عزل قبلها وبعدها. التنظيف: اعزل الخط ثم افتح سدادة التفريغ أو أخرج الشبكة، وراقب فرق الضغط عبرها فارتفاعه يعني انسداداً. مثال اللوحة PN16 وDN100.", noteEn: "It protects pumps, valves and meters from sand and scale. Parts: flanged inlet and outlet, bolted cover, wire or perforated screen, debris chamber and blowdown plug. Fit it ahead of the pump or meter with isolation valves each side. Cleaning: isolate the line, open the blowdown plug or pull the screen; a rising pressure drop across it means clogging. Graphic example: PN16, DN100." },
          { code: "3.48", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "خزان التمدد مقابل خزان الضغط", en: "Expansion Tank vs Pressure Vessel", imgFile: "plumb-48-expansion-vs-pressure-vessel.jpg", noteAr: "يتشابهان في الشكل ويختلفان في الوظيفة. خزان التمدد للدوائر المغلقة (دورة الماء الساخن والمبرد) ويمتص التمدد الحراري. خزان الضغط لمضخات الرفع والري وشبكات التغذية ويثبّت الضغط ويقلل تشغيل وإيقاف المضخة. اختيار الصحيح منهما يعني نظاماً أكثر أماناً وكفاءة.", noteEn: "They look alike but work differently. An expansion tank serves closed loops (hot water circulation, chilled water) and absorbs thermal expansion. A pressure vessel serves booster pumps, irrigation and supply networks, stabilising pressure and reducing pump cycling. Choosing the right one gives a safer, more efficient system." },
          { code: "3.34", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "رسومات السباكة (المستوى 7): الرموز والملحقات", en: "Plumbing Drawings (Level 7): Symbols & Legend", imgFile: "plumb-l7-symbols.jpg", noteAr: "رموز المواسير (CWS وHWS والصرف والتهوية والحريق) والمحابس (Gate وBall وNRV وPRV) والأدوات الصحية والخزانات والمعدات، مع مثال مخطط دورة مياه صغيرة.", noteEn: "Pipe symbols (CWS, HWS, drainage, vent, fire), valve symbols (gate, ball, NRV, PRV), fixtures, tanks and equipment, with a small toilet plan example." },
          { code: "3.35", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "رسومات السباكة (المستوى 7): مخطط الترتيب العام (GA)", en: "Plumbing Drawings (Level 7): General Arrangement (GA)", imgFile: "plumb-l7-ga-drawing.jpg", noteAr: "يوضح GA المواقع العامة للخزانات والمضخات والرايزرات والمواسير الرئيسية على الطوابق، ويُستخدم للاعتماد وحصر الكميات، ويتضمن لوحة العنوان وملاحظات عامة.", noteEn: "The GA drawing shows tanks, pumps, risers and main pipes across floors; used for approvals and BOQ, with title block and general notes." },
          { code: "3.36", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "رسومات السباكة (المستوى 7): مخطط شبكة التغذية بالمياه", en: "Plumbing Drawings (Level 7): Water-Supply Layout", imgFile: "plumb-l7-supply-layout.jpg", noteAr: "مسار مواسير CWS وHWS من الخزان أو المضخات إلى الأدوات الصحية، مخطط الرايزر والمنظور الأيزومتري، ودليل أقطار المواسير للأدوات.", noteEn: "Routing of CWS and HWS from tank or pumps to fixtures, riser diagram, isometric view and a typical pipe-size guide." },
          { code: "3.37", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "رسومات السباكة (المستوى 7): الرسم الأيزومتري", en: "Plumbing Drawings (Level 7): Isometric Drawings", imgFile: "plumb-l7-isometric.jpg", noteAr: "تمثيل ثلاثي الأبعاد لمسار المواسير والتركيبات والمناسيب، وخصائصه ورموزه، وأمثلة لتغذية الأدوات الصحية.", noteEn: "A 3D representation of pipe routes, fittings and levels, its features and symbols, with fixture supply examples." },
          { code: "3.38", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "رسومات السباكة (المستوى 7): مخططات الرايزر", en: "Plumbing Drawings (Level 7): Riser Diagrams", imgFile: "plumb-l7-riser.jpg", noteAr: "مخطط رأسي للمواسير عبر الطوابق: رايزر المياه الباردة والساخنة والصرف والتهوية والحريق، مع الأقطار والمحابس وجدول لوحة العنوان.", noteEn: "Vertical schematic of pipes across floors: cold/hot water, drainage, vent and fire risers, with sizes, valves and a title block." },
          { code: "3.39", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "رسومات السباكة (المستوى 7): رسومات غرفة الخزانات والمضخات", en: "Plumbing Drawings (Level 7): Tank-Room Drawings", imgFile: "plumb-l7-tank-room.jpg", noteAr: "ترتيب الخزانات ومجموعة المضخات والمواسير والمحابس داخل الغرفة، والمناسيب والفواصل، ومنظور أيزومتري لغرفة المضخات.", noteEn: "Layout of tanks, pump sets, pipes and valves inside the room, with levels, clearances and an isometric view." },
          { code: "3.40", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "رسومات السباكة (المستوى 7): الرسومات التفصيلية", en: "Plumbing Drawings (Level 7): Detail Drawings", imgFile: "plumb-l7-detail.jpg", noteAr: "تفاصيل تركيب مرحاض وحوض غسيل ومصرف أرضي ومصيدة وغرفة تفتيش وعبور المواسير للجدران والأسقف ودعاماتها.", noteEn: "Installation details for WC, wash basin, floor drain, trap, inspection chamber, pipe sleeves through walls/slabs and supports." },
          { code: "3.41", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "رسومات السباكة (المستوى 7): رسومات الورشة (Shop Drawings)", en: "Plumbing Drawings (Level 7): Shop Drawings", imgFile: "plumb-l7-shop-dwg.jpg", noteAr: "رسومات يعدها المقاول للتنفيذ بالتفصيل: المواسير والأقطار والمناسيب والفواصل، تُعتمد من الاستشاري قبل التركيب.", noteEn: "Contractor-prepared execution drawings with pipes, sizes, levels and clearances, approved by the consultant before installation." },
          { code: "3.42", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "رسومات السباكة (المستوى 7): رسومات التنسيق بين الخدمات", en: "Plumbing Drawings (Level 7): Coordination Drawings", imgFile: "plumb-l7-coordination.jpg", noteAr: "تنسيق مسارات السباكة مع التكييف والكهرباء والحريق والإنشائي لتجنب التعارضات قبل التنفيذ، مع مثال مخطط سقف منسق ورموز الخدمات.", noteEn: "Coordinating plumbing with HVAC, electrical, fire and structure to avoid clashes before execution, with a coordinated ceiling layout and service legend." },
          { code: "3.43", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "A–Z السباكة: النقاط الرئيسية", en: "A-Z Plumbing System: Key Points", imgFile: "plumb-az-key-points.jpg", noteAr: "ملخص من A إلى Z لعناصر السباكة: الفجوة الهوائية، مضخة الرفع، المياه الباردة، الصرف، وصلات التمدد، الحريق، مصيدة الشحوم، الماء الساخن، غرف التفتيش، مضخة الجوكي، وحتى هدف التسرب الصفري.", noteEn: "A-to-Z summary of plumbing topics: air gap, booster pump, cold water, drainage, expansion joints, fire fighting, grease trap, hot water, inspection chambers, jockey pump, up to the zero-leakage goal." },
          { code: "3.44", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "A–Z السباكة: النقاط الرئيسية – الجزء الثاني (تفصيل)", en: "A-Z Plumbing System: Key Points - Part 2 (Details)", imgFile: "plumb-az-part02.jpg", noteAr: "تفصيل لكل حرف: فجوة هوائية لا تقل عن 25 مم، سرعة تنظيف ذاتي 0.6 م/ث كحد أدنى، ضغط الماء 1.5–3.5 كجم/سم²، وماء ساخن بين 50 و60°م. للتحكم في الليجيونيلا يُخزَّن الماء الساخن عادة عند 60°م فأكثر (راجع ASHRAE 188 والكود المحلي).", noteEn: "Per-letter details: minimum 25 mm air gap, 0.6 m/s minimum self-cleansing velocity, water pressure 1.5-3.5 kg/cm2, hot water 50-60 C. For Legionella control, hot water is usually stored at 60 C or above (see ASHRAE 188 and local code)." },
          { code: "3.45", secAr: "1) السباكة: الأساسيات والتصميم والرسومات", secEn: "1) Plumbing: Fundamentals, Design & Drawings", ar: "قواعد عملية في السباكة: فتحات الصيانة وتغذية دورة المياه", en: "Plumbing Rules of Thumb: Access Panels & Toilet Inlet", imgFile: "plumb-rule-of-thumb.jpg", noteAr: "مقاس فتحة الصيانة 600 × 600 مم لسخانات المياه و300 × 300 مم للمحابس فقط، وقطر ماسورة تغذية دورة المياه الخاصة 32 مم.", noteEn: "Access panel size 600 x 600 mm for heaters and 300 x 300 mm for valves only; private toilet water inlet pipe 32 mm." },
          { code: "3.4", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "سلسلة ملاحظات السباكة 4: نظام التغذية بالمياه", en: "Plumbing Notes 4: Water Supply System", imgFile: "plumb-notes-04.jpg", noteAr: "مصادر المياه والعداد والخزان الأرضي ومضخة النقل والخزان العلوي والرايزر والمحابس وسخان المياه، مع معادلة التدفق Q = A × V ومثال قطر 50 مم وسرعة 1 م/ث.", noteEn: "Water source, meter, underground tank, transfer pump, overhead tank, riser, valves and heaters, with the flow equation Q = A x V and a 50 mm / 1 m/s example." },
          { code: "3.10", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "حساب الاحتياج المائي 1: المعلومات الأساسية وخطوات الحساب", en: "Water Demand 1: Basics & Step-by-Step Calculation", imgFile: "plumb-demand-01.jpg", noteAr: "مبنى تجاري G+5 بـ 300 شخص: معدل الاستهلاك × العدد ثم معامل الذروة ثم سعة الخزان والمضخة. تنبيه حسابي: معادلة V = Qp × T / 1000 بالساعات في هذه اللوحة تعطي سعة كبيرة جداً (نحو 648 م³ لاستهلاك 40.5 م³/يوم)، والمرجع العملي تخزين من ثلث إلى يوم كامل من الاستهلاك اليومي (راجع الجزء 3 والجزء 4). تنبيه: الأرقام والمراجع في هذه اللوحة هندية (NBC / IS 1172)، وفي السعودية يُرجع إلى SBC 701 ومتطلبات شركة المياه الوطنية.", noteEn: "A G+5 commercial building with 300 occupants: demand rate x population, then peak factor, tank and pump sizing. Calculation caution: V = Qp x T / 1000 with T in hours gives an oversized tank (about 648 m3 for 40.5 m3/day); practical storage is one third to one full day of daily demand (see Parts 3 and 4). Note: figures and references on this plate follow Indian codes (NBC / IS 1172); in Saudi Arabia refer to SBC 701 and National Water Company requirements." },
          { code: "3.11", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "حساب الاحتياج المائي 2: أنواع الاستهلاك والمعادلات", en: "Water Demand 2: Demand Types & Key Formulas", imgFile: "plumb-demand-02.jpg", noteAr: "أنواع الطلب (منزلي وشطف وري وحريق)، معاملات الاستهلاك، ومعادلات Q = N × q وQp = Q × Pf وسعة المضخة P = Q × H / (η × 1000) مع مثال محلول وجدول ملخص. تنبيه: الأرقام والمراجع في هذه اللوحة هندية (NBC / IS 1172)، وفي السعودية يُرجع إلى SBC 701 ومتطلبات شركة المياه الوطنية.", noteEn: "Demand types (domestic, flushing, irrigation, fire), demand factors, and the formulas Q = N x q, Qp = Q x Pf and P = Q x H / (eta x 1000), with a worked example and summary table. Note: figures and references on this plate follow Indian codes (NBC / IS 1172); in Saudi Arabia refer to SBC 701 and National Water Company requirements." },
          { code: "3.12", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "حساب الاحتياج المائي 3: طريقة وحدات التركيبات (FU)", en: "Water Demand 3: Fixture Unit Method", imgFile: "plumb-demand-03.jpg", noteAr: "جدول وحدات التركيبات وتحويل مجموع الوحدات إلى تدفق التصميم (360 وحدة × 0.40 = 144 لتر/د = 2.4 لتر/ث)، وسعة الخزان الأرضي والعلوي، وقدرة المضخة لرفع إجمالي 40 م (نحو 0.137 كيلوواط). تنبيه: الأرقام والمراجع في هذه اللوحة هندية (NBC / IS 1172)، وفي السعودية يُرجع إلى SBC 701 ومتطلبات شركة المياه الوطنية.", noteEn: "Fixture-unit table and conversion of total FU to design flow (360 FU x 0.40 = 144 L/min = 2.4 L/s), underground/overhead tank sizing, and pump power for a 40 m total head (about 0.137 kW). Note: figures and references on this plate follow Indian codes (NBC / IS 1172); in Saudi Arabia refer to SBC 701 and National Water Company requirements." },
          { code: "3.13", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "حساب الاحتياج المائي 4: الماء الساخن والتخزين والضغط", en: "Water Demand 4: Hot Water, Storage, Pump, Pipe & Pressure", imgFile: "plumb-demand-04.jpg", noteAr: "طلب الماء الساخن 30–50% من الإجمالي، معادلة التخزين V = Q × T، اختيار المضخة، قطر الماسورة D = √(4Q / πV) بسرعة 1.0–2.0 م/ث، وحساب الضغط P = ρ g H / 1000. تنبيه: الأرقام والمراجع في هذه اللوحة هندية (NBC / IS 1172)، وفي السعودية يُرجع إلى SBC 701 ومتطلبات شركة المياه الوطنية.", noteEn: "Hot water demand at 30-50% of total, storage V = Q x T, pump selection, pipe diameter D = sqrt(4Q / pi V) at 1.0-2.0 m/s, and pressure P = rho g H / 1000. Note: figures and references on this plate follow Indian codes (NBC / IS 1172); in Saudi Arabia refer to SBC 701 and National Water Company requirements." },
          { code: "3.14", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "حساب الاحتياج المائي 5: مكونات النظام والخزانات ومياه الحريق", en: "Water Demand 5: System Components, Tanks & Fire Demand", imgFile: "plumb-demand-05.jpg", noteAr: "أنواع الخزانات UGT وOHT، الرفع الكلي TDH وقدرة المضخة، اختيار قطر الماسورة، وطلب الحريق (30 لتر/ث) وقدرة مضخة الحريق مع فصل خطوط الشرب والحريق. تنبيه: الأرقام والمراجع في هذه اللوحة هندية (NBC / IS 1172)، وفي السعودية يُرجع إلى SBC 701 ومتطلبات شركة المياه الوطنية.", noteEn: "UGT and OHT tank types, total dynamic head and pump power, pipe diameter selection, and fire demand (30 L/s) with fire pump power, keeping domestic and fire lines separate. Note: figures and references on this plate follow Indian codes (NBC / IS 1172); in Saudi Arabia refer to SBC 701 and National Water Company requirements." },
          { code: "3.16", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "تصميم وحسابات السباكة 2: الاستهلاك والتخزين", en: "Plumbing Design 2: Water Demand & Storage", imgFile: "plumb-design-02.jpg", noteAr: "حساب الاستهلاك اليومي ومعامل الذروة وسعات الخزانات الأرضية والعلوية مع أمثلة حسابية وأهمية الضغط والتخزين الكافي.", noteEn: "Daily demand, peak factor and underground/overhead tank capacities with worked examples." },
          { code: "3.17", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "تصميم وحسابات السباكة 3: الأقطار والتدفق والسرعة وفقد الاحتكاك", en: "Plumbing Design 3: Pipe Sizing, Flow, Velocity & Friction Loss", imgFile: "plumb-design-03.jpg", noteAr: "معادلة التدفق Q = A × V ومساحة المقطع، والبارامترات الأساسية (التدفق والسرعة والقطر وفقد الاحتكاك) واختيار القطر المناسب.", noteEn: "Flow equation Q = A x V and pipe area, key parameters (flow, velocity, diameter, friction loss) and diameter selection." },
          { code: "3.18", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "تصميم وحسابات السباكة 4: تصميم شبكة المياه المنزلية", en: "Plumbing Design 4: Domestic Water Supply Design", imgFile: "plumb-design-04.jpg", noteAr: "أنظمة التغذية المباشرة وغير المباشرة (خزان أرضي وعلوي ومضخات)، رايزرات المياه الباردة والساخنة، ونقاط التصميم للمباني العالية.", noteEn: "Direct and indirect supply systems (underground/overhead tanks and pumps), cold and hot water risers, and design points for high-rise buildings." },
          { code: "3.19", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "تصميم وحسابات السباكة 5: المضخات والضغط", en: "Plumbing Design 5: Pumps & Pressure", imgFile: "plumb-design-05.jpg", noteAr: "أنواع المضخات (رفع ضغط ونقل وحريق)، مبدأ عمل المضخة الطاردة، وحساب الرفع والقدرة والضغط.", noteEn: "Pump types (booster, transfer, fire), centrifugal pump working principle, and head, power and pressure calculations." },
          { code: "3.22", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "تصميم وحسابات السباكة 8: أنظمة الماء الساخن وحساباتها", en: "Plumbing Design 8: Hot Water Systems & Calculations", imgFile: "plumb-design-08.jpg", noteAr: "السخانات الفورية والتخزينية، طرق التوليد (كهربائي وغاز وطاقة شمسية ومضخات حرارية)، الدوران وحساب أحمال الماء الساخن.", noteEn: "Instantaneous and storage heaters, generation methods (electric, gas, solar, heat pump), recirculation and hot water load calculation." },
          { code: "3.49", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "نظام تغذية المياه لمبنى 10 أدوار", en: "Water Supply System of a 10-Storey Building", imgFile: "plumb-49-10-story-water-supply.jpg", noteAr: "المسار: مياه بلدية، خزان أرضي، طقم مضخات (ومعالجة عند الحاجة)، خزان علوي بعوامة وفتحة تهوية وماسورة فائض، ثم رايزرات تغذي الأدوار. خطوط ملونة: خام وبارد وساخن وسيفون وفائض. ضغوط إرشادية (كجم/سم²): السطح 1.0-1.5، الأدوار الوسطى 2.0-3.0، السفلى 3.0-4.0، الأرضي 3.5-4.5. المكونات: خزان علوي، عوامة، مضخات، صمام عدم رجوع، محبس بوابة، شبكة، صمام هواء، فائض.", noteEn: "Path: municipal supply, underground tank, pump set (and treatment if required), roof tank with float valve, air vent and overflow, then risers feeding the floors. Colour-coded lines: raw, cold, hot, flushing, overflow. Guideline pressures (kg/cm2): roof 1.0-1.5, mid floors 2.0-3.0, lower 3.0-4.0, ground 3.5-4.5. Components: roof tank, float valve, pumps, check valve, gate valve, piping, air vent, overflow." },
          { code: "3.50", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "مخطط شبكة تغذية المياه ومشاكل التخطيط", en: "Water Supply Layout & Common Layout Problems", imgFile: "plumb-50-water-supply-layout.jpg", noteAr: "تخدم الشبكة الشرب والاستحمام والمراحيض والتكييف والإطفاء والمطابخ. مكوناتها: خزان أرضي، مضخة نقل، خزان علوي، مواسير (CPVC وPPR وGI وHDPE)، وأجهزة. أقطار إرشادية: المدخل الرئيسي 50-100 مم، من الخزان الأرضي للمضخة 32-65، للخزان العلوي 32-65، الرايزر 25-50، فرع الدور 20-32، وصلة الجهاز 15-20 مم. من المشاكل: ضغط منخفض وتسرب وتوزيع غير متساوٍ وحمل زائد على المضخة وضوضاء. في المباني العالية تُستخدم مضخات رفع وصمامات خفض الضغط.", noteEn: "The network serves drinking, bathing, toilets, HVAC, fire fighting and kitchens: underground tank, transfer pump, roof tank, piping (CPVC, PPR, GI, HDPE) and fixtures. Guide sizes: incoming main 50-100 mm, UG tank to pump 32-65, pump to roof tank 32-65, riser 25-50, floor branch 20-32, fixture connection 15-20 mm. Typical problems: low pressure, leaks, uneven distribution, excessive pump load, noise. High-rises use booster pumps and pressure reducing valves." },
          { code: "3.51", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "منظومة مضخات رفع الضغط (Booster Pump System)", en: "Booster Pump System", imgFile: "plumb-51-booster-pump-system.jpg", noteAr: "مضخات رأسية متعددة المراحل، وخزان ضغط (مثانة) مشحون مسبقاً بالهواء عادة 2-4 بار، ولوحة MCC. دائرة القدرة: مصدر، قاطع MCCB/عازل، كونتاكتور، ريلاي حراري، موتور. دائرة التحكم: مفتاح ضغط أو مرسل، ريلاي توقيت وتعشيق، ريلاي مستوى. ترتيب الخط: عازل، مصفاة Y، صمام عدم رجوع، مضخات، عداد ضغط، خزان ضغط، عازل. مثال اللوحة 5.5 كيلوواط و400 فولت. تذكر اللوحة 50 و60 هرتز في موضعين، فاعتمد تردد شبكتك (60 هرتز في السعودية).", noteEn: "Vertical multistage pumps, a pre-charged bladder tank (typically 2-4 bar) and an MCC panel. Power circuit: supply, MCCB/isolator, contactor, thermal overload, motor. Control circuit: pressure switch or transmitter, timer and latching relays, level relay. Line order: isolation valve, Y-strainer, check valve, pumps, gauge, pressure vessel, isolation valve. Graphic example: 5.5 kW, 400 V. The graphic shows both 50 and 60 Hz, so use your network frequency (60 Hz in KSA)." },
          { code: "3.52", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "شبكة مواسير مبنى 10 أدوار وأقطارها", en: "Pipe Network & Sizes of a 10-Storey Building", imgFile: "plumb-52-10-storey-pipe-sizes.jpg", noteAr: "الرايزر الرئيسي 4 بوصات (100 مم) عند الأرضي، و3 بوصات (75 مم) في الأدوار الوسطى، و2 بوصة (50 مم) في العليا. الفروع الأفقية 1.25 أو 1 بوصة، وخط الشقة 0.75 أو 0.5 بوصة. ضغط التشغيل 4-6 بار، واختبار الضغط 1.5 ضعف ضغط التشغيل، وضغط متبقٍ لا يقل عن 150 كيلوباسكال عند أعلى مخرج. المكونات: عداد، مصفاة، مضخات، عداد ضغط، صمام عدم رجوع، صمام تحكم بالدور، فائض وتصريف. الأبعاد اسمية وتتبع الكود المحلي.", noteEn: "Main riser 4 in (100 mm) at ground level, 3 in (75 mm) at mid levels and 2 in (50 mm) on upper levels. Horizontal branches 1.25 or 1 in; apartment line 0.75 or 0.5 in. Working pressure 4-6 bar, test pressure 1.5 times working pressure, minimum residual pressure 150 kPa at the highest outlet. Components: meter, strainer, pumps, gauge, check valve, floor control valve, overflow and drain. Dimensions are nominal and follow local code." },
          { code: "3.53", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "تصميم تغذية مبنى شاهق: مثال محسوب", en: "High-Rise Water Supply: Worked Design Example", imgFile: "plumb-53-high-rise-design-example.jpg", noteAr: "مبنى سكني G+20 بارتفاع 64 م و400 نسمة. الاحتياج 135 لتر/فرد/يوم = 54 م³/يوم، معامل الذروة 1.8، فتدفق التصميم 10.93 م³/ساعة. الخزان العلوي نحو ثلث الاستهلاك اليومي = 18 م³ (يُعتمد 20 م³). رأس المضخة TDH = 64 + 12 + 10 = 86 م، بمضختين (واحدة تعمل وأخرى احتياط). قطر الرايزر 50.7 مم فيُعتمد 65 مم. ضغط أعلى دور 6.28 - 1.2 = 5.08 بار وهو كافٍ، وتحتاج الأدوار السفلى PRV. تذكر اللوحة 4.07 كيلوواط، والحساب المباشر بكفاءة 65% يعطي نحو 3.94، وفي الحالتين يُختار 5.5.", noteEn: "Residential G+20 building, 64 m high, 400 occupants. Demand 135 L/person/day = 54 m3/day, peak factor 1.8, design flow 10.93 m3/h. Roof tank about one third of daily use = 18 m3 (20 m3 adopted). Pump head TDH = 64 + 12 + 10 = 86 m with two pumps (one duty, one standby). Riser diameter 50.7 mm, so 65 mm adopted. Top-floor pressure 6.28 - 1.2 = 5.08 bar is adequate; lower floors need a PRV. The sheet gives 4.07 kW; a direct calculation at 65% efficiency gives about 3.94, and 5.5 is selected either way." },
          { code: "3.54", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "تركيب عملي لمضخة رفع صغيرة مع متحكم ضغط", en: "Field Installation of a Small Booster Pump", imgFile: "plumb-54-booster-pump-field-install.jpg", noteAr: "صورة ميدانية: مواسير PPR، محبس عزل قبل المضخة وآخر بعدها، وصلات يونيون نحاسية تسهّل الفك، مضخة أفقية متعددة المراحل، ومتحكم ضغط أوتوماتيكي يشغّل المضخة ويوقفها ويحميها من الجريان الجاف مع مؤشرات التشغيل والعطل وزر إعادة التشغيل، وغطاء تهوية. تأكد من تثبيت المواسير ومن التأريض ومن عدم تسرب الوصلات.", noteEn: "Field photo: PPR piping, an isolation valve before and after the pump, brass unions for easy removal, a horizontal multistage pump and an automatic pressure controller that starts and stops the pump and protects it from dry running, with power, pump-on and failure lights and a restart button, plus a vent cap. Check pipe supports, earthing and leak-free joints." },
          { code: "3.55", secAr: "2) تغذية المياه: المياه النظيفة (الاحتياج والمضخات والمواسير)", secEn: "2) Water Supply: Clean Water (Demand, Pumps & Pipes)", ar: "حدود وصيغ تصميم المواسير والخزانات", en: "Pipe & Tank Design Limits and Formulas", imgFile: "plumb-55-pipe-sizing-tank-formulas.jpg", noteAr: "السرعات الموصى بها: مياه باردة 1.0-2.0 م/ث (حد أقصى 3.0)، ساخنة 0.6-1.5، رش مبلل 1.0-3.0 (حد أقصى 5.0). ضغط متبقٍ أدنى: حوض وحنفية ومطبخ 100 كيلوباسكال، ودش 150. معامل هازن-ويليامز C: نحاس 130-140، ستانلس 140، PPR وCPVC وHDPE وuPVC 150، حديد مطيل 130. الصيغ: Q = A × V، V = Q ÷ A، P = ρgh، فقد الاحتكاك بهازن-ويليامز أو دارسي، وTDH = hs + hf + he + hr. الخزانات: السعة = الاحتياج اليومي × مدة التخزين (1-3 أيام)، حاجز حر 150 مم على الأقل، وفتحة تهوية 25-75 مم. القيم من مراجع IPC وUPC وBS EN 806 وتُراجع على الكود المعتمد.", noteEn: "Recommended velocities: cold water 1.0-2.0 m/s (max 3.0), hot 0.6-1.5, wet sprinkler 1.0-3.0 (max 5.0). Minimum residual pressure: basin, tap and kitchen 100 kPa, shower 150. Hazen-Williams C: copper 130-140, stainless 140, PPR, CPVC, HDPE and uPVC 150, ductile iron 130. Formulas: Q = A x V, V = Q / A, P = rho g h, friction loss by Hazen-Williams or Darcy, TDH = hs + hf + he + hr. Tanks: capacity = daily demand x storage days (1-3), freeboard at least 150 mm, vent 25-75 mm. Values follow IPC, UPC and BS EN 806; verify against the adopted code." },
          { code: "3.9", secAr: "3) الصرف الصحي وتصريف مياه الأمطار", secEn: "3) Sewage & Storm Water Drainage", ar: "سلسلة ملاحظات السباكة 9: الصرف الصحي", en: "Plumbing Notes 9: Sanitary & Drainage System", imgFile: "plumb-notes-09.jpg", noteAr: "المياه السوداء والرمادية، الأدوات الصحية، مواد مواسير الصرف، مصيدة الشحوم، خزان التحليل، تصريف الأمطار، منع الرجوع، ونقاط الميل والتهوية.", noteEn: "Black and grey water, fixtures, drainage pipe materials, grease trap, septic tank, rainwater drainage, backflow prevention, slope and venting points." },
          { code: "3.20", secAr: "3) الصرف الصحي وتصريف مياه الأمطار", secEn: "3) Sewage & Storm Water Drainage", ar: "تصميم وحسابات السباكة 6: تصميم الصرف وحساباته", en: "Plumbing Design 6: Drainage Design & Calculations", imgFile: "plumb-design-06.jpg", noteAr: "أنواع أنظمة الصرف (صحي ومطر)، مواد مواسير الصرف (uPVC وPVC وHDPE والحديد الزهر)، الميول ووحدات التركيبات.", noteEn: "Drainage system types (sanitary and storm), drainage pipe materials (uPVC, PVC, HDPE, cast iron), slopes and fixture units." },
          { code: "3.21", secAr: "3) الصرف الصحي وتصريف مياه الأمطار", secEn: "3) Sewage & Storm Water Drainage", ar: "تصميم وحسابات السباكة 7: أنظمة الصرف والتهوية (SWV)", en: "Plumbing Design 7: Soil, Waste & Vent Systems", imgFile: "plumb-design-07.jpg", noteAr: "نظام العمود الواحد ونظام الماسورتين، مواسير الصرف والتهوية، وحماية ختم المصيدة (Trap Seal) من السحب.", noteEn: "Single-stack and two-pipe systems, soil/waste/vent pipes, and protecting trap seals from siphonage." },
          { code: "3.25", secAr: "3) الصرف الصحي وتصريف مياه الأمطار", secEn: "3) Sewage & Storm Water Drainage", ar: "تصميم الصرف الصحي 1: أساسيات نظام الصرف", en: "Drainage Design 1: Drainage System Fundamentals", imgFile: "plumb-drain-01.jpg", noteAr: "وظيفة نظام الصرف في تجميع مياه الصرف والأمطار والتخلص منها بأمان، والأدوات الصحية والمصائد وساقط الأرضية (Floor Drain).", noteEn: "Role of the drainage system in collecting and disposing of wastewater and rainwater safely; fixtures, traps and floor drains." },
          { code: "3.26", secAr: "3) الصرف الصحي وتصريف مياه الأمطار", secEn: "3) Sewage & Storm Water Drainage", ar: "تصميم الصرف الصحي 2: أنظمة مواسير الصرف (Soil & Waste)", en: "Drainage Design 2: Soil & Waste Pipe Systems", imgFile: "plumb-drain-02.jpg", noteAr: "مواسير الصرف الصحي ومياه الغسيل من الأدوات (Lavatory وWC وShower) وأعمدة الـ Soil Stack وأسس التصميم الصحي.", noteEn: "Soil and waste pipes serving fixtures (lavatory, WC, shower), soil stacks and hygienic design principles." },
          { code: "3.27", secAr: "3) الصرف الصحي وتصريف مياه الأمطار", secEn: "3) Sewage & Storm Water Drainage", ar: "تصميم الصرف الصحي 3: حساب ميل المواسير", en: "Drainage Design 3: Pipe Slope Calculation", imgFile: "plumb-drain-03.jpg", noteAr: "أهمية ميل المواسير لتدفق ذاتي وتجنب الانسداد، ومثال ميل 1 في 50 بين غرف التفتيش، وربط الميل بالقطر والسرعة.", noteEn: "Why slope matters for self-cleansing flow and avoiding blockage; a 1-in-50 slope example between manholes, linking slope to diameter and velocity." },
          { code: "3.28", secAr: "3) الصرف الصحي وتصريف مياه الأمطار", secEn: "3) Sewage & Storm Water Drainage", ar: "تصميم الصرف الصحي 4: حساب وحدات التركيبات (FU)", en: "Drainage Design 4: Fixture Unit Calculation", imgFile: "plumb-drain-04.jpg", noteAr: "وحدة التركيبات للتعبير عن حمل الصرف: WC = 4 وحدات، Urinal = 2، Lavatory = 1، Shower = 2، وتستخدم لتحديد أقطار المواسير والأعمدة.", noteEn: "Fixture units express drainage load: WC = 4 FU, urinal = 2, lavatory = 1, shower = 2; used to size drains and stacks." },
          { code: "3.29", secAr: "3) الصرف الصحي وتصريف مياه الأمطار", secEn: "3) Sewage & Storm Water Drainage", ar: "تصميم الصرف الصحي 5: تحديد قطر عمود الصرف (Stack)", en: "Drainage Design 5: Stack Pipe Sizing", imgFile: "plumb-drain-05.jpg", noteAr: "عمود الصرف الرأسي الذي يستقبل من طوابق متعددة وتحديد قطره حسب مجموع وحدات التركيبات والتهوية المرتبطة به.", noteEn: "The vertical stack receiving flow from several floors and its sizing from total fixture units and associated venting." },
          { code: "3.30", secAr: "3) الصرف الصحي وتصريف مياه الأمطار", secEn: "3) Sewage & Storm Water Drainage", ar: "تصميم الصرف الصحي 6: تصميم مواسير التهوية (Vent)", en: "Drainage Design 6: Vent Pipe Design", imgFile: "plumb-drain-06.jpg", noteAr: "ماسورة التهوية للسماح بدخول الهواء ومنع سحب ختم الماء في المصائد، وحد أدنى للقطر 50 مم، وتمديدها فوق السطح.", noteEn: "Vent pipes admit air and prevent trap siphonage; minimum diameter 50 mm, extended above the roof." },
          { code: "3.31", secAr: "3) الصرف الصحي وتصريف مياه الأمطار", secEn: "3) Sewage & Storm Water Drainage", ar: "تصميم الصرف الصحي 7: غرف التفتيش والمانهول", en: "Drainage Design 7: Manhole & Inspection Chamber", imgFile: "plumb-drain-07.jpg", noteAr: "غرف التفتيش والمانهول للفحص والتنظيف والصيانة، ومواقعها عند تغيّر الاتجاه والميل والتقاطعات وعمقها وغطاؤها.", noteEn: "Manholes and inspection chambers for inspection, cleaning and maintenance, located at changes of direction, slope and junctions, with depth and cover details." },
          { code: "3.32", secAr: "3) الصرف الصحي وتصريف مياه الأمطار", secEn: "3) Sewage & Storm Water Drainage", ar: "تصميم الصرف الصحي 8: تصميم تصريف مياه الأمطار", en: "Drainage Design 8: Stormwater Drainage Design", imgFile: "plumb-drain-08.jpg", noteAr: "تجميع مياه الأمطار من الأسطح والطرق والمساحات المفتوحة، وملحقاتها (Catch Basin وGrating) ومخطط تصريف نموذجي.", noteEn: "Collecting rainwater from roofs, roads and open areas, with catch basins, gratings and a typical stormwater layout." },
          { code: "3.56", secAr: "3) الصرف الصحي وتصريف مياه الأمطار", secEn: "3) Sewage & Storm Water Drainage", ar: "مقارنة شبكة المياه وشبكة الصرف الصحي", en: "Water Network vs Sanitary Sewer Network", imgFile: "plumb-56-water-vs-sewage-networks.jpg", noteAr: "شبكة المياه توصل مياه صالحة للشرب تحت ضغط من المصدر إلى المستهلك بخطوط نقل وتوزيع ومحابس غلق وهواء وغسيل وعدادات وخزانات ومحطات ضخ، بمواسير PVC وHDPE وDI وصلب وأعماق نحو 1-2 م. شبكة الصرف تتخلص من المياه الملوثة بالجاذبية من المستهلك إلى المحطة بخطوط رئيسية وفرعية ومطابق تفتيش وغرف محابس ومحطات رفع ومعالجة، بمواسير PVC وGRP وخرسانة وفخار وأعماق 2-6 م أو أكثر. تذكر اللوحة الكود المصري، وفي السعودية يُرجع إلى SBC وأنظمة شركة المياه الوطنية.", noteEn: "The water network delivers potable water under pressure from source to consumer through transmission and distribution lines, shut-off, air and wash-out valves, meters, tanks and pump stations, in PVC, HDPE, DI or steel at about 1-2 m depth. The sewer network removes polluted water by gravity from consumer to plant through main and branch sewers, manholes, valve chambers, lift and treatment stations, in PVC, GRP, concrete or clay at 2-6 m or deeper. The graphic cites the Egyptian code; in KSA refer to SBC and National Water Company requirements." },
          { code: "3.57", secAr: "4) الري", secEn: "4) Irrigation", ar: "مصدر المياه والإمداد في شبكات الري", en: "Water Source & Supply for Irrigation", imgFile: "plumb-57-irrigation-water-source.jpg", noteAr: "المصادر: مياه بلدية وآبار جوفية وبحيرات وخزانات ومياه صرف معالجة TSE. مراحل النظام: مأخذ، ضخ (طرد مركزي، رأسي متعدد المراحل، غاطسة، رفع بمحرك متغير السرعة)، ترشيح وحماية (شاشة ورمل وقرصي وغسيل عكسي وصمامات هواء وتخفيف ضغط)، خط رئيسي، ثم شبكة الري. جودة المياه تؤثر في العمر: الملوحة والرمال والعسر والطحالب تسبب انسداداً وتلفاً. عوامل تصميم الضخ: التدفق المطلوب، TDH، فقد المواسير، فروق المناسيب، احتياج المناطق. المراقبة: حساسات ضغط وعدادات تدفق.", noteEn: "Sources: municipal water, boreholes, lakes and tanks, and treated sewage effluent (TSE). System stages: intake, pumping (centrifugal, vertical multistage, submersible, VFD booster), filtration and protection (screen, sand, disc, backwash, air release and pressure relief valves), mainline, then the irrigation network. Water quality drives lifespan: salinity, sand, hardness and algae cause clogging and damage. Pump design factors: required flow, TDH, pipe losses, elevation changes, zone demand. Monitoring: pressure sensors and flow meters." },
          { code: "3.58", secAr: "4) الري", secEn: "4) Irrigation", ar: "قوانين تصميم شبكات الري بالتنقيط", en: "Drip Irrigation Design Formulas", imgFile: "plumb-58-irrigation-formulas-ar.jpg", noteAr: "القانون الأول: طول خط التنقيط (م) = مساحة الحوض (م²) ÷ المسافة بين خطوط التنقيط (م). القانون الثاني: تصرف الحوض (م³/ساعة) = تصرف النقاط (لتر/ساعة) × طول خط التنقيط (م) ÷ (المسافة بين النقاط (م) × 1000). تُستخدم في تحديد أقطار المواسير واختيار المضخة وتقدير الاحتياج المائي والتصميم الهيدروليكي. التصرف بوحدة لتر/ساعة والمسافات بالمتر، وهي خاصة بالري بالتنقيط.", noteEn: "Formula 1: drip line length (m) = basin area (m2) / spacing between drip lines (m). Formula 2: basin discharge (m3/h) = emitter discharge (L/h) x drip line length (m) / (emitter spacing (m) x 1000). Used to size pipes, select the pump, estimate water demand and design the hydraulics. Discharge is in L/h and distances in metres; they apply to drip irrigation only." },
          { code: "3.59", secAr: "4) الري", secEn: "4) Irrigation", ar: "تصميم ري بالتنقيط لحوض زراعي: مثال محسوب", en: "Drip Irrigation for a Planted Basin: Worked Example", imgFile: "plumb-59-drip-irrigation-design.jpg", noteAr: "حوض 5 × 10 م = 50 م² والمسافة بين الخراطيم 0.5 م، فطول الخراطيم = 50 ÷ 0.5 = 100 م. بمسافة نقاط 0.3 م وتصرف نقطة 4 لتر/ساعة: (4 × 100) ÷ (0.3 × 1000) = 400 ÷ 300 = 1.33 م³/ساعة، وهذا تصرف الري المطلوب للحوض. ملاحظات: كلما زادت المسافة بين الخراطيم قل الطول الكلي، وراعِ نوع النبات والتربة والطقس عند تحديد مدة الري، والأفضل نقاطات بتصرف 2-4 لتر/ساعة مع مراعاة ضغط التشغيل.", noteEn: "Basin 5 x 10 m = 50 m2 with 0.5 m between lines: line length = 50 / 0.5 = 100 m. With 0.3 m emitter spacing and 4 L/h per emitter: (4 x 100) / (0.3 x 1000) = 400 / 300 = 1.33 m3/h, the irrigation flow needed for the basin. Notes: wider line spacing means less total length; consider plant type, soil and weather when setting run time; emitters of 2-4 L/h are preferred, mindful of operating pressure." },
          { code: "3.61", v2: "9.1", secAr: "5) حمامات السباحة (MEP)", secEn: "5) Swimming Pools (MEP)", ar: "حمام السباحة (MEP) 1: أساسيات حمام السباحة ومتطلبات المشروع", en: "Swimming Pool MEP 1: Pool Fundamentals & Project Requirements", imgFile: "pool-01.jpg", noteAr: "تعريف حمام السباحة والغرفة الفنية للمعدات ومتطلبات المشروع الأساسية لتصميم أنظمة الـ MEP.", noteEn: "Defines the pool, the equipment room and the basic project requirements for MEP design." },
          { code: "3.62", v2: "9.2", secAr: "5) حمامات السباحة (MEP)", secEn: "5) Swimming Pools (MEP)", ar: "حمام السباحة (MEP) 2: التصميم الهيدروليكي والحسابات الهندسية", en: "Swimming Pool MEP 2: Hydraulic Design & Engineering Calculations", imgFile: "pool-02.jpg", noteAr: "دورة المياه عبر Skimmer ومدخل الإرجاع وحسابات التدفق والدوران والمضخات.", noteEn: "Water circulation through skimmers and return inlets, with flow, turnover and pump calculations." },
          { code: "3.63", v2: "9.3", secAr: "5) حمامات السباحة (MEP)", secEn: "5) Swimming Pools (MEP)", ar: "حمام السباحة (MEP) 3: نظام الترشيح واختيار المعدات", en: "Swimming Pool MEP 3: Filtration System: Design & Equipment Selection", imgFile: "pool-03.jpg", noteAr: "الترشيح قلب نظام الحمام: أنواع المرشحات ومعدلات الترشيح واختيار المعدات وخطوط الإرجاع والغسيل العكسي.", noteEn: "Filtration is the heart of the pool system: filter types, filtration rates, equipment selection, return lines and backwash." },
          { code: "3.64", v2: "9.4", secAr: "5) حمامات السباحة (MEP)", secEn: "5) Swimming Pools (MEP)", ar: "حمام السباحة (MEP) 4: اختيار المضخات والمعدات", en: "Swimming Pool MEP 4: Pump & Equipment Selection", imgFile: "pool-04.jpg", noteAr: "مضخة الحمام تدوّر الماء بين الحمام والمرشح: التدفق والرفع والمصفاة وخط السحب والتصريف.", noteEn: "The pool pump circulates water through the filter: flow, head, strainer, suction and discharge lines." },
          { code: "3.65", v2: "9.5", secAr: "5) حمامات السباحة (MEP)", secEn: "5) Swimming Pools (MEP)", ar: "حمام السباحة (MEP) 5: المواسير ونظام السباكة لحمام السباحة", en: "Swimming Pool MEP 5: Piping & Plumbing System", imgFile: "pool-05.jpg", noteAr: "المواسير أساس نظام الحمام: مخطط تمديدات نموذجي من Main Drain وSkimmer إلى Return Inlet، والأقطار والمحابس.", noteEn: "Piping is the backbone of the system: a typical layout from main drain and skimmer to return inlet, with sizes and valves." },
          { code: "3.66", v2: "9.6", secAr: "5) حمامات السباحة (MEP)", secEn: "5) Swimming Pools (MEP)", ar: "حمام السباحة (MEP) 6: معالجة المياه والمعايرة الكيميائية", en: "Swimming Pool MEP 6: Water Treatment & Chemical Dosing", imgFile: "pool-06.jpg", noteAr: "تحافظ المعالجة على نظافة المياه وصحتها: مخطط المعالجة، الكلور ومنظم pH، وأجهزة المعايرة والتحكم.", noteEn: "Treatment keeps water clean and safe: treatment diagram, chlorine and pH control, dosing and control equipment." },
          { code: "3.67", v2: "9.7", secAr: "5) حمامات السباحة (MEP)", secEn: "5) Swimming Pools (MEP)", ar: "حمام السباحة (MEP) 7: الأنظمة الكهربائية والتيار المنخفض", en: "Swimming Pool MEP 7: Electrical & ELV Systems", imgFile: "pool-07.jpg", noteAr: "لوحات التحكم والمضخات والإضاءة وأجهزة السلامة والربط مع BMS والأتمتة، ومخطط النظام الكهربائي.", noteEn: "Control panels, pumps, lighting and safety devices with BMS/automation integration, and the electrical layout." },
          { code: "3.68", v2: "9.8", secAr: "5) حمامات السباحة (MEP)", secEn: "5) Swimming Pools (MEP)", ar: "حمام السباحة (MEP) 8: التسخين والتكييف والتهوية", en: "Swimming Pool MEP 8: Pool Heating, HVAC & Ventilation", imgFile: "pool-08.jpg", noteAr: "تسخين المياه (مضخة حرارية أو مبادل أو مرجل) وتكييف القاعة (AHU/FCU) ونزع الرطوبة؛ درجة حرارة الماء 26–30°م ورطوبة القاعة 50–65%.", noteEn: "Water heating (heat pump, exchanger or boiler), hall HVAC (AHU/FCU) and dehumidification; water temperature 26-30 C and hall RH 50-65%." },
          { code: "3.69", v2: "9.9", secAr: "5) حمامات السباحة (MEP)", secEn: "5) Swimming Pools (MEP)", ar: "حمام السباحة (MEP) 9: التركيب والاختبار والتشغيل", en: "Swimming Pool MEP 9: Installation, Testing & Commissioning", imgFile: "pool-09.jpg", noteAr: "خطوات التركيب والاختبار والتشغيل لضمان نظام آمن وفعال، مع مخطط MEP نموذجي لإضاءة الحمام والـ Skimmer ومدخل الإرجاع.", noteEn: "Installation, testing and commissioning steps for a safe, efficient system, with a typical MEP layout showing pool lights, skimmer and return inlet." },
          { code: "3.70", v2: "9.10", secAr: "5) حمامات السباحة (MEP)", secEn: "5) Swimming Pools (MEP)", ar: "حمام السباحة (MEP) 10: تنفيذ مشروع MEP متكامل من التصميم إلى التسليم", en: "Swimming Pool MEP 10: Complete Pool MEP Project: Design to Handover", imgFile: "pool-10.jpg", noteAr: "سير المشروع: التصميم وجدول الكميات ثم التوريد والتركيب والاختبار والتشغيل والتسليم.", noteEn: "Project flow: design and BOQ, procurement, installation, testing and commissioning, handover." },
          { code: "3.23", secAr: "6) معالجة المياه: STP وWTP والتناضح العكسي RO", secEn: "6) Water Treatment: STP, WTP & Reverse Osmosis (RO)", ar: "تصميم وحسابات السباكة 9: محطات STP وWTP وتجميع مياه الأمطار", en: "Plumbing Design 9: STP, WTP & Rainwater Harvesting", imgFile: "plumb-design-09.jpg", noteAr: "معالجة مياه الصرف STP ومراحل المعالجة الأولية والثانوية، بارامترات التصميم (HRT وMLSS وBOD وCOD)، وتجميع مياه الأمطار وإعادة الاستخدام.", noteEn: "Sewage treatment (primary/secondary stages), design parameters (HRT, MLSS, BOD, COD), and rainwater harvesting and reuse." },
          { code: "3.33", secAr: "6) معالجة المياه: STP وWTP والتناضح العكسي RO", secEn: "6) Water Treatment: STP, WTP & Reverse Osmosis (RO)", ar: "تصميم الصرف الصحي 9: تصميم محطة معالجة الصرف STP", en: "Drainage Design 9: Sewage Treatment Plant (STP) Design", imgFile: "plumb-drain-09.jpg", noteAr: "مخطط تدفق عملية المعالجة: Screen Chamber ثم Grit Chamber ثم خزان التعادل ثم خزان التهوية ثم المروق الثانوي ثم المياه المعالجة، ومراحل المعالجة وبارامتراتها.", noteEn: "STP process flow: screen chamber, grit chamber, equalization tank, aeration tank, secondary clarifier and treated water, with stages and parameters." },
          { code: "3.60", secAr: "6) معالجة المياه: STP وWTP والتناضح العكسي RO", secEn: "6) Water Treatment: STP, WTP & Reverse Osmosis (RO)", ar: "تحليل مخاطر المياه في الصناعات الغذائية", en: "Water Hazard Analysis in Food Industries", imgFile: "plumb-60-water-risk-food-industry.jpg", noteAr: "حدد مصدر المياه (شبكة حكومية أو بئر أو مصدر خارجي) وحلل المخاطر: كيميائية وفيزيائية وبيولوجية. ثم تحكم في استخدام المياه داخل العمليات (الخلط، الغسيل والتقطيع، التسخين والتجفيف) مع مراقبة درجة الحرارة. متطلبات ISO 22000 وFSSC 22000: التحقق من المواصفات، تحاليل دورية، توثيق المصدر، ونظافة نظام التوزيع. النتيجة منتج آمن وصحة للمستهلك.", noteEn: "Identify the water source (public network, well or external supply) and analyse chemical, physical and biological hazards. Then control water use in processes (mixing, washing and cutting, heating and drying) while monitoring temperature. ISO 22000 and FSSC 22000 requirements: verify specifications, periodic testing, document the source and keep the distribution system clean. Result: a safe product and consumer health." },
          { code: "3.71", v2: "8.1", secAr: "6) معالجة المياه: STP وWTP والتناضح العكسي RO", secEn: "6) Water Treatment: STP, WTP & Reverse Osmosis (RO)", ar: "محطة RO 1: مقدمة التناضح العكسي", en: "RO Plant 1: Introduction to Reverse Osmosis", imgFile: "ro-plant-01.jpg", noteAr: "محطة معالجة تستخدم غشاء شبه منفذ وضغطاً عالياً لإزالة الأملاح والشوائب، ومجرى المياه المنتجة (Permeate) والمرفوضة (Reject)، ومكونات المحطة وحسابات الاسترجاع ونسبة طرد الأملاح.", noteEn: "A treatment plant using a semi-permeable membrane and high pressure to remove salts and impurities; permeate and reject streams, main components, recovery and salt-rejection calculations." },
          { code: "3.72", v2: "8.2", secAr: "6) معالجة المياه: STP وWTP والتناضح العكسي RO", secEn: "6) Water Treatment: STP, WTP & Reverse Osmosis (RO)", ar: "محطة RO 2: مبدأ العمل والضغط الأسموزي", en: "RO Plant 2: Working Principle & Osmotic Pressure", imgFile: "ro-plant-02.jpg", noteAr: "الفرق بين الأسموزية الطبيعية والتناضح العكسي، وتأثير الضغط الأسموزي، وكيف يُطبَّق ضغط أعلى منه لدفع الماء عبر الغشاء وترك الأملاح.", noteEn: "Difference between natural osmosis and reverse osmosis, osmotic pressure, and applying higher pressure to push water through the membrane and leave salts behind." },
          { code: "3.73", v2: "8.3", secAr: "6) معالجة المياه: STP وWTP والتناضح العكسي RO", secEn: "6) Water Treatment: STP, WTP & Reverse Osmosis (RO)", ar: "محطة RO 3: مكونات نظام RO", en: "RO Plant 3: RO System Components", imgFile: "ro-plant-03.jpg", noteAr: "المرشح المسبق ومرشح الكربون ومانع الترسبات والمضخة عالية الضغط وأغشية RO والكربون اللاحق والمعقم UV وخزان المياه النقية.", noteEn: "Pre-filter, carbon filter, anti-scalant dosing, high-pressure pump, RO membranes, post carbon, UV steriliser and pure water tank." },
          { code: "3.74", v2: "8.4", secAr: "6) معالجة المياه: STP وWTP والتناضح العكسي RO", secEn: "6) Water Treatment: STP, WTP & Reverse Osmosis (RO)", ar: "محطة RO 4: أنواع أنظمة RO", en: "RO Plant 4: Types of RO Systems", imgFile: "ro-plant-04.jpg", noteAr: "أنظمة منزلية وتجارية وصناعية ومياه مالحة ومياه بحر، مع السعات والتطبيقات وجدول مقارنة ومعايير الاختيار.", noteEn: "Domestic, commercial, industrial, brackish-water and seawater RO systems with capacities, applications, comparison table and selection criteria." },
          { code: "3.75", v2: "8.5", secAr: "6) معالجة المياه: STP وWTP والتناضح العكسي RO", secEn: "6) Water Treatment: STP, WTP & Reverse Osmosis (RO)", ar: "محطة RO 5: أغشية RO", en: "RO Plant 5: RO Membranes", imgFile: "ro-plant-05.jpg", noteAr: "تركيب الغشاء الحلزوني (TFC) ومكوناته، أنواع الأغشية ومواصفاتها ومعايير اختيارها، وتلوث الأغشية وطرق التنظيف.", noteEn: "Spiral-wound TFC membrane structure, membrane types and specifications, selection criteria, fouling and cleaning methods." },
          { code: "3.76", v2: "8.6", secAr: "6) معالجة المياه: STP وWTP والتناضح العكسي RO", secEn: "6) Water Treatment: STP, WTP & Reverse Osmosis (RO)", ar: "محطة RO 6: مخطط تدفق العملية (PFD)", en: "RO Plant 6: Process Flow Diagram (PFD)", imgFile: "ro-plant-06.jpg", noteAr: "مخطط PFD لمحطة RO من المياه الخام حتى المياه النقية، مع رموز P&ID والأجهزة والصمامات وخطوات التشغيل.", noteEn: "PFD of an RO plant from raw water to pure water, with P&ID symbols, instruments, valves and operation steps." },
          { code: "3.77", v2: "8.7", secAr: "6) معالجة المياه: STP وWTP والتناضح العكسي RO", secEn: "6) Water Treatment: STP, WTP & Reverse Osmosis (RO)", ar: "محطة RO 7: معايير التصميم والحسابات الهندسية", en: "RO Plant 7: Design Parameters & Engineering Calculations", imgFile: "ro-plant-07.jpg", noteAr: "بارامترات التصميم: ملوحة المياه TDS، الاسترجاع 40–85%، ضغط التشغيل 10–70 بار، التدفق Flux من 10 إلى 40 لتر/م²/ساعة، ومعادلات الاسترجاع ومساحة الغشاء وقدرة المضخة.", noteEn: "Design parameters: feed TDS, recovery 40-85%, operating pressure 10-70 bar, flux 10-40 LMH, and formulas for recovery, membrane area and pump power." },
          { code: "3.78", v2: "8.8", secAr: "6) معالجة المياه: STP وWTP والتناضح العكسي RO", secEn: "6) Water Treatment: STP, WTP & Reverse Osmosis (RO)", ar: "محطة RO 8: المشكلات الشائعة والتشغيل والصيانة", en: "RO Plant 8: Common Problems, Troubleshooting & Maintenance", imgFile: "ro-plant-08.jpg", noteAr: "انخفاض التدفق وارتفاع TDS وهبوط الضغط والترسبات والتلوث، مع جدول الأسباب والحلول وإجراء التنظيف الكيميائي CIP والصيانة الوقائية.", noteEn: "Low flow, high TDS, pressure drop, scaling and fouling, with a cause/solution table, CIP cleaning procedure and preventive maintenance." },
        ]
      },
      {
        id: 4, group: "hard",
        titleAr: "4. السلامة من الحرائق", titleEn: "4. Fire Safety & Life Safety",
        levelAr: "متوسط", levelEn: "Intermediate",
        durationAr: "حوالي 5 س 30 د (73 درساً ولوحة)", durationEn: "~5h 30m (73 lessons & plates)",
        learnAr: [
          "مكونات أنظمة الإنذار المبكر والكواشف واللوحات المعنونة",
          "شبكات الرش الآلي (Sprinklers) ومضخات الحريق (Jockey/Main/Diesel)",
          "الطفايات اليدوية، خراطيم الحريق، مسارات الهروب، وأبواب الطوارئ",
          "الفحوصات الدورية واختبارات الجاهزية وسجلات السلامة المعتمدة",
          "أنظمة FAS وPA: الأجهزة واللوحة FACP وحلقات Class A/B وهبوط الجهد",
          "حساب سماعات PA والمضخم والبطاريات والتكامل مع السبب والنتيجة والاختبار والتسليم"
        ],
        learnEn: [
          "Fire alarm panels, detectors, call points & addressable loops",
          "Sprinkler networks & fire pump sets (Jockey, Electric, Diesel)",
          "Fire extinguishers, hose reels, exit routes & fire-rated doors",
          "Periodic inspections, readiness tests & compliance logs",
          "FAS & PA systems: devices, FACP, Class A/B loops and voltage drop",
          "PA speaker, amplifier & battery calculations, cause & effect integration, testing and handover"
        ],
        coverImg: "sigma-hard-services.webp",
        lessons: [
          { code: "4.1", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "لوحات إنذار الحريق والكواشف ونقاط النداء", en: "Fire Alarm Panels, Detectors & MCPs", imgFile: "fire-16-fas-system-overview.jpg", noteAr: "نقاط نداء يدوية (كسر الزجاج) وكواشف دخان وحرارة تتصل بلوحة الإنذار FACP بسلكين لكل دائرة، وتتصل اللوحة بشاشة LCD بعيدة وبوحدة مرحل ذكية، وبخطي هاتف ومودم إلى محطة الاستقبال أو حاسب محلي. في الصيانة: فحص الدوائر وتنظيف الكواشف ومعالجة الإنذارات الكاذبة من جذرها.", noteEn: "Manual call points (break glass), smoke and heat detectors connect to the FACP on two wires per circuit; the panel feeds a remote LCD annunciator and a smart relay module and reaches a receiving station or local PC through telephone lines and a modem. In maintenance: test circuits, clean detectors and root-cause false alarms." },
          { code: "4.4", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "مدخل إلى نظامي إنذار الحريق FAS والنداء العام PA (ملخص حسابي)", en: "FAS & PA Basics & Quick Design Summary", imgFile: "fire-01-fas-pa-basics.jpg", noteAr: "نظام الإنذار FAS (كواشف + نقاط نداء MCP + لوحة FACP + صفارات وفلاشات) ونظام النداء PA (ميكروفون + مضخم + سماعات) من أنظمة التيار المنخفض ELV. مثال اللوحة: مبنى تجاري 10,000 م² بتغطية 100 م² لكل سماعة = 100 سماعة، وهبوط الجهد في حلقة 500 م بكابل 1.5 مم² ≈ 1.2 فولت وهو ضمن الحد المقبول (≤ 10% من الجهد المقنن). المراجع: NFPA 72 وBS 5839 وكود البناء السعودي SBC 801 ومتطلبات الدفاع المدني.", noteEn: "FAS (detectors, MCPs, FACP, sounders and strobes) and PA (microphone, amplifier, speakers) are low-current ELV systems. Worked example: a 10,000 m2 commercial building at 100 m2 per speaker needs 100 speakers; a 500 m loop in 1.5 mm2 cable drops about 1.2 V, within the 10% limit. References: NFPA 72, BS 5839, Saudi Building Code SBC 801 and Civil Defense requirements." },
          { code: "4.5", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "أنواع أنظمة إنذار الحريق (تقليدي / معنون / ذكي) وأنواع أنظمة PA", en: "Types of Fire Alarm (Conventional / Addressable / Intelligent) & PA Systems", imgFile: "fire-02-fas-pa-types.jpg", noteAr: "النظام التقليدي يعمل بالمناطق Zone-wise ولا يحدد الكاشف المتأثر بدقة، أما المعنون Addressable فيعطي عنواناً لكل جهاز فيسهل تحديد العطل والتوسعة وهو الأنسب للمباني الكبيرة. أنواع PA: عام، طوارئ، إخلاء صوتي VES، وموسيقى خلفية. يجب ربط مخرجات اللوحة بالمضخات وفصل التكييف وفتح الأبواب عبر مصفوفة السبب والنتيجة. المراجع: NFPA 72 وBS 5839 وEN 54.", noteEn: "Conventional systems wire by zone and cannot pinpoint the device; addressable systems give each device an address, simplifying fault finding and expansion in large buildings. PA types: general, emergency, voice evacuation (VES) and background music. Panel outputs drive pumps, HVAC shutdown and door release through the cause-and-effect matrix. References: NFPA 72, BS 5839, EN 54." },
          { code: "4.6", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "أجهزة ومكونات نظام إنذار الحريق (كواشف، MCP، صفارات، وحدات المراقبة)", en: "Fire Alarm Devices & Components", imgFile: "fire-03-fas-devices.jpg", noteAr: "كاشف الدخان (تأيين أو ضوئي) وكاشف الحرارة (ثابت 57/70°م أو معدل ارتفاع) ونقطة النداء اليدوي MCP ولوحة FACP وصافرة Hooter وفلاش Strobe ووحدات المراقبة والتحكم وعازل قصر الدائرة Isolator الذي يفصل المقطع المعيب فقط. قيم نموذجية: خرج الصافرة ≥ 90 dB(A) عند 1 م، وشدة الفلاش ≥ 15 cd، وجهد MCP 24 فولت DC. يراعى التوزيع وفق المخططات المعتمدة وNFPA 72 وBS 5839 وEN 54.", noteEn: "Smoke detectors (ionization or photoelectric), heat detectors (fixed 57/70 C or rate-of-rise), manual call points, FACP, hooters, strobes, monitor/control modules and short-circuit isolators that cut off only the faulty section. Typical values: sounder output 90 dB(A) or more at 1 m, strobe 15 cd or more, MCP 24 V DC. Place devices per approved layouts, NFPA 72, BS 5839 and EN 54." },
          { code: "4.7", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "لوحة التحكم FACP: الوظائف والمكونات والبطارية", en: "Fire Alarm Control Panel (FACP): Functions, Components & Backup", imgFile: "fire-04-facp-panel.jpg", noteAr: "لوحة FACP هي عقل النظام: تستقبل إشارات الكواشف وتعالجها وتشغل الصفارات والمرحلات وتسجل الأحداث. أنواعها: تقليدية ومعنونة وهجينة. مكوناتها: معالج، وحدات إدخال وإخراج، مصدر طاقة SMPS وبطاريات (احتياطي 24 ساعة كحد أدنى)، وشاشة ولوحة مفاتيح. مثال: مبنى 5000 م² وكل منطقة 1000 م² = 5 مناطق. تحقق من جهد وتردد المصدر المحلي (60 هرتز في السعودية) عند اختيار اللوحة، والمرجع NFPA 72 وBS 5839.", noteEn: "The FACP is the brain of the system: it receives detector signals, processes them, drives sounders and relays and logs events. Types: conventional, addressable, hybrid. Components: processor, input/output modules, SMPS and batteries (24 h standby minimum), display and keypad. Example: 5000 m2 building with 1000 m2 zones needs 5 zones. Verify the local supply voltage and frequency (60 Hz in Saudi Arabia) when selecting the panel. Reference: NFPA 72, BS 5839." },
          { code: "4.8", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "مخطط نظام لوحة الإنذار: المداخل والمخارج وربط الإطفاء بالغاز", en: "FACP System Diagram: Inputs, Outputs & Gas Suppression Interface", imgFile: "fire-05-facp-system-diagram.jpg", noteAr: "المداخل: مناطق الكشف ومفاتيح التحكم (Silence وReset وFault وغيرها) ووحدات تحكم عن بعد. المخارج: مرحلات (Fire وStage 1 وStage 2 وFault) وخرج طاقة 24 فولت DC ودوائر صافرات. واجهة الإطفاء بالغاز: مفتاح ضغط منخفض وكاشف تدفق وملف تشغيل الأسطوانة ومفتاح مروحة الشفط. المخطط توضيحي فقط، والمرجع الفعلي لأطراف التوصيل هو دليل الشركة المصنعة، مع NFPA 72 وNFPA 2001 للغازات النظيفة.", noteEn: "Inputs: detection zones, control switches (Silence, Reset, Fault, etc.) and remote units. Outputs: relays (Fire, Stage 1, Stage 2, Fault), 24 V DC power output and sounder circuits. Gas suppression interface: low-pressure switch, flow switch, solenoid actuation and extract fan switch. The diagram is illustrative only; always follow the manufacturer terminal manual, plus NFPA 72 and NFPA 2001 for clean agents." },
          { code: "4.9", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "تمديد حلقات إنذار الحريق Class A / Class B وحساب هبوط الجهد", en: "FAS Loop Wiring (Class A / Class B) & Voltage Drop", imgFile: "fire-06-fas-loop-wiring.jpg", noteAr: "حلقة Class B (Style B) ذات مسار واحد: القطع يفقد ما بعد نقطة القطع، وتصلح للمشاريع الصغيرة. حلقة Class A (Ring) ذات مسارين: تستمر بالعمل عند القطع وتناسب المباني الكبيرة. الكابل المقاوم للحريق FRLS بمقطع 1.0–1.5 مم² (2.5 مم² للمشاريع الكبيرة) ومقاومة نهاية الخط EOL حسب المصنّع. هبوط الجهد VD = I × R × L / 1000 ويجب ألا يتجاوز 10%. تنبيه: قيمة R تتغير بالمقطع (نحو 12.1 أوم/كم لنحاس 1.5 مم²) فاستخدم قيمة الكابل الفعلية.", noteEn: "Class B (Style B) is a single path: an open circuit loses devices beyond the break, suited to small projects. Class A (Ring) has two paths and keeps working after a break, suited to large buildings. Use fire-rated FRLS cable, 1.0-1.5 mm2 (2.5 mm2 for large projects), with the EOL element per manufacturer. Voltage drop VD = I x R x L / 1000, kept under 10%. Note: resistance depends on cross-section (about 12.1 ohm/km for 1.5 mm2 copper), so use the actual cable data." },
          { code: "4.10", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "نظام النداء العام PA: المكونات والمعمارية وتخطيط المناطق", en: "PA System Components, Architecture & Zoning", imgFile: "fire-07-pa-components.jpg", noteAr: "مكونات PA: ميكروفون، مضخم، متحكم صوتي للمناطق، سماعات، متحكم صوت، لوحة نداء Paging وكابلات. معايير التصميم: مستوى الضغط الصوتي SPL من 65 إلى 75 ديسيبل كحد أدنى، تغطية 100–150 م² للسماعة، قدرة 6–15 وات، خط 100 فولت، وارتفاع تركيب 2.5–3.5 م. عدد السماعات N = A / C (مثال: 600 / 100 = 6 ويفضل 7 لتغطية أفضل). في الحالات الطارئة يطبق BS 5839-8 وEN 54-16 وNFPA 72 (الاتصالات الطارئة).", noteEn: "PA components: microphone, amplifier, audio zone controller, speakers, volume controller, paging console and cables. Design criteria: SPL 65-75 dB minimum, 100-150 m2 per speaker, 6-15 W, 100 V line, mounting height 2.5-3.5 m. Speaker count N = A / C (example: 600 / 100 = 6, use 7 for better coverage). For emergency use apply BS 5839-8, EN 54-16 and NFPA 72 (emergency communications)." },
          { code: "4.11", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "حساب سماعات PA وتقسيم المناطق Zoning واختيار المضخم والكابل", en: "PA Speaker Calculation, Zoning & Amplifier Sizing", imgFile: "fire-08-pa-speaker-zoning.jpg", noteAr: "عدد السماعات N = (A × E) / C حيث E معامل الحواف 1.1–1.3. مثال: 300 م² × 1.2 / 25 = 14.4 فنقرب إلى 15 سماعة. القدرة الكلية 15 × 10 وات = 150 وات، ثم المضخم = 150 × 1.2 = 180 وات فنختار 250 وات. يوصى بأن تضم كل منطقة 10–20 سماعة. في اختيار الكابل: التيار I = P / V = 150 / 100 = 1.5 أمبير، ثم يحدد المقطع بحسب هبوط الجهد المسموح وتصنيف الكابل. تنبيه: المعادلة المبسطة المكتوبة على اللوحة لا تعطي الناتج المذكور (1.5 مم²) رياضياً، فلا تعتمد عليها دون تحقق.", noteEn: "Speaker count N = (A x E) / C with edge factor E of 1.1-1.3. Example: 300 m2 x 1.2 / 25 = 14.4, rounded up to 15 speakers. Total load 15 x 10 W = 150 W; amplifier = 150 x 1.2 = 180 W, select 250 W. Keep 10-20 speakers per zone. For cable sizing: I = P / V = 150 / 100 = 1.5 A, then choose the cross-section from the allowed voltage drop and cable rating. Note: the shortcut formula printed on the plate does not mathematically give the stated 1.5 mm2, so verify before relying on it." },
          { code: "4.12", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "تكامل FAS مع PA ومصفوفة السبب والنتيجة (Cause & Effect)", en: "FAS-PA Integration & Cause & Effect Matrix", imgFile: "fire-09-fas-pa-integration.jpg", noteAr: "عند إنذار كاشف أو MCP تفعّل اللوحة الصفارات وتبث رسالة الإخلاء المسجلة عبر PA، وتفصل التكييف وتفتح أبواب المخارج وتستدعي المصاعد، وعند All Clear تعيد التشغيل الطبيعي. طرق الربط: مباشر FACP إلى متحكم PA، أو عبر BMS، أو عبر مرحل. مثال: مبنى 10,000 م² بسماعة لكل 25 م² = 400 سماعة × 6 وات = 2,400 وات (≈ 2.4 كيلوواط) قبل هامش الأمان. يختبر النظام دورياً (كل 6 أشهر وفق الجدول). المراجع: NFPA 72 وBS 5839-8 وEN 54-16.", noteEn: "On a detector or MCP alarm the panel activates sounders, plays the pre-recorded evacuation message over PA, shuts down HVAC, unlocks egress doors and recalls lifts; All Clear restores normal operation. Integration methods: direct FACP to PA controller, through BMS, or by relay. Example: 10,000 m2 at one speaker per 25 m2 = 400 speakers x 6 W = 2,400 W (about 2.4 kW) before safety margin. Test periodically (every 6 months per the table). References: NFPA 72, BS 5839-8, EN 54-16." },
          { code: "4.13", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "اختبار وتشغيل FAS وPA: الفحص المسبق واختبار الحلقات وقياس SPL", en: "FAS & PA Testing & Commissioning", imgFile: "fire-10-testing-commissioning.jpg", noteAr: "التسلسل: فحص مسبق بصري، اختبار وظيفي للأجهزة والنظام، اختبار الحلقات، اختبار الصوت، ثم التسليم النهائي. مقاومة الحلقة النموذجية 20–40 أوم (R = ρ × L / A). مستوى الصوت المطلوب 65–75 ديسيبل في كل المناطق. ملاحظة علمية: SPL = 20 × log10(p / p0) حيث p الضغط الصوتي وp0 = 20 ميكرو باسكال، أما بدلالة القدرة أو الشدة فتستخدم 10 × log10 مع مرجع 10^-12 واط/م². مثال: 1000 م² / 100 = 10 سماعات × 15 وات = 150 وات. المراجع: NFPA 72 (الفحص والاختبار والصيانة) وBS 5839-1.", noteEn: "Sequence: visual pre-commissioning, functional test of devices and system, loop testing, audio test, final handover. Typical loop resistance 20-40 ohm (R = rho x L / A). Required SPL 65-75 dB in all zones. Technical note: SPL = 20 x log10(p / p0) with p0 = 20 micropascals; in terms of power or intensity use 10 x log10 with a 10^-12 W/m2 reference. Example: 1000 m2 / 100 = 10 speakers x 15 W = 150 W. References: NFPA 72 (inspection, testing and maintenance), BS 5839-1." },
          { code: "4.14", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "التركيب بالموقع ومراقبة الجودة QA/QC وإصلاح الأعطال والتسليم", en: "Site Installation, QA/QC, Troubleshooting & Handover", imgFile: "fire-11-site-installation-qaqc.jpg", noteAr: "إرشادات التركيب: ارتفاعات صحيحة، كابلات مقاومة للحريق، مسارات واضحة، البعد عن الجهد العالي، وطاقة احتياطية. جدول الأعطال: لا إنذار (افحص التوصيل والجهاز واللوحة)، إنذار كاذب (الغبار والحساسية)، لا صوت (المضخم والكابلات)، صوت منخفض (الكسب والسماعة)، عطل حلقة (قصر أو فتح). الصيانة: اختبار وظيفي كل 3 أشهر وتنظيف الكواشف والسماعات وفحص البطاريات. مثال: 500 م² / 100 = 5 سماعات × 20 وات = 100 وات فنختار مضخماً 120 وات. وثائق التسليم: As-built وشهادات الاختبار وتقرير التشغيل ودليل المستخدم وجدول الصيانة.", noteEn: "Installation guidelines: correct heights, fire-rated cables, clear routes, separation from high voltage and backup power. Troubleshooting: no alarm (check wiring, device, panel), false alarm (dust, sensitivity), no sound (amplifier, cabling), low volume (gain, speaker), loop fault (short or open circuit). Maintenance: functional test every 3 months, clean detectors and speakers, check batteries. Example: 500 m2 / 100 = 5 speakers x 20 W = 100 W, select a 120 W amplifier. Handover: as-built drawings, test certificates, commissioning report, user manual and maintenance schedule." },
          { code: "4.15", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "حساب بطاريات أنظمة إنذار الحريق (NFPA 72)", en: "Fire Alarm Battery Calculation (NFPA 72)", imgFile: "fire-12-battery-calculation.jpg", noteAr: "المتطلب: استعداد 24 ساعة ثم إنذار 5 دقائق، أو 15 دقيقة للإخلاء الصوتي، وقد تكفي 4 ساعات استعداد عند وجود مولد احتياطي معتمد (NFPA 110). المعادلات: Standby Ah = Isb × 24، وAlarm Ah = Ialm × 0.083 (5 دقائق) أو × 0.25 (15 دقيقة)، والسعة المطلوبة = (Standby + Alarm) × 1.25 لتعويض التقادم. مثال توضيحي: Isb = 0.5 أمبير فتكون 12 Ah، وIalm = 1.5 أمبير فتكون 0.125 Ah، والمجموع × 1.25 ≈ 15.2 Ah فنختار بطارية قياسية 18 Ah (تُوصَّل 12 فولت في التوالي مع أخرى لنظام 24 فولت).", noteEn: "Requirement: 24 h standby plus 5 min alarm, or 15 min alarm for voice evacuation; 4 h standby may be accepted with a certified backup generator (NFPA 110). Formulas: Standby Ah = Isb x 24; Alarm Ah = Ialm x 0.083 (5 min) or x 0.25 (15 min); required Ah = (Standby + Alarm) x 1.25 for aging. Illustrative example: Isb = 0.5 A gives 12 Ah; Ialm = 1.5 A gives 0.125 Ah; total x 1.25 = about 15.2 Ah, so choose the next standard size, 18 Ah (two 12 V batteries in series for a 24 V system)." },
          { code: "4.17", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "الفرق بين NFPA 72 وNFPA 13 وNFPA 25 وملف تدريب NFPA 72", en: "NFPA 72 vs 13 vs 25 & NFPA 72 Training Deck", imgFile: "fire-19-nfpa-72-13-25.jpg", pdfFile: "nfpa72-fire-alarm-signaling-2022.pdf", noteAr: "NFPA 72 للإنذار والإشارات (الكشف والتنبيه)، وNFPA 13 لتصميم وتركيب الرشاشات الآلية، وNFPA 25 لفحص واختبار وصيانة الأنظمة المائية. ملف NFPA 72 المرفق (34 شريحة) يشرح الإشارات الثلاث (إنذار، إشراف، عطل) والدوائر والأجهزة والتنبيه والتوثيق والفحص والاستجابة للأعطال. هو ملخص تعليمي ولا يغني عن نص الكود الكامل وتعليمات الجهة المختصة.", noteEn: "NFPA 72 covers alarm and signaling (detection and notification), NFPA 13 sprinkler design and installation, NFPA 25 inspection, testing and maintenance of water-based systems. The attached 34-slide NFPA 72 deck explains the three signals (alarm, supervisory, trouble), circuits, devices, notification, records, inspection and impairment response. It is an educational summary, not a replacement for the full code or the authority having jurisdiction." },
          { code: "4.26", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "مخطط دوائر نظام الإنذار: البدء والتنبيه والإشراف والتحكم", en: "Alarm System Circuits: Initiation, Notification, Supervision & Control", imgFile: "fire-44-fas-circuits-diagram.jpg", noteAr: "وحدة التحكم تستقبل من دائرة البدء (كواشف حرارة ودخان، حساس تدفق المياه، نقطة نداء يدوية)، وتشغّل دائرة التنبيه NAC (سماعة، سماعة مع ضوء، ضوء وميضي)، وتراقب دائرة الإشراف (وضع الصمامات، أنظمة الإطفاء، الحرارة)، وتنفذ وظائف التحكم الطارئ عبر مرحلات (المصعد، التحكم بالدخان، باب الحريق). وتغذيها طاقة أساسية وبطاريات احتياطية، وتبلّغ محطة المراقبة. ثلاث حالات على اللوحة: إنذار وعطل وإشراف.", noteEn: "The control unit receives from the initiation circuit (heat and smoke detectors, water flow, manual call point), drives the NAC notification circuit (speaker, speaker-strobe, strobe), monitors the supervision circuit (valve position, suppression systems, temperature) and runs emergency control functions through relays (elevator, smoke control, fire door). It runs on primary power with backup batteries and reports to the supervising station. Panel states: alarm, trouble, supervisory." },
          { code: "4.27", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "نظام الإنذار التقليدي (Conventional)", en: "Conventional Fire Alarm System", imgFile: "fire-24-conventional-panels.jpg", noteAr: "كل دائرة (منطقة) تحمل عدة كواشف ونقاط نداء، وتحدد اللوحة المنطقة فقط لا الجهاز. مثال من كتالوج: 1-4 مناطق أو حتى 32، حتى 20 جهازاً لكل منطقة، مقاومة نهاية الخط 4.7 كيلو أوم لمراقبة الدائرة، تغذية 110-240 فولت وبطارية 12 فولت، وخرج مرحل وصفارات. يناسب المباني الصغيرة والمتوسطة. تُراجع القيم من بيانات الجهاز.", noteEn: "Each circuit (zone) carries several detectors and call points, and the panel identifies the zone, not the device. Catalogue example: 1-4 zones or up to 32, up to 20 devices per zone, 4.7 kilo-ohm end-of-line resistor to supervise the circuit, 110-240 V supply with 12 V batteries, relay and sounder outputs. Suits small and medium buildings. Check values against the device datasheet." },
          { code: "4.28", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "نظام الإنذار المعنون (Addressable)", en: "Addressable Fire Alarm System", imgFile: "fire-28-addressable-fas.jpg", noteAr: "كل جهاز له عنوان مستقل على حلقة فتحدد اللوحة الجهاز المنفعل بدقة. تشمل الحلقة كواشف ونقاط نداء ووحدات دخل وخرج ووحدات منطقة وصفارات معنونة وعوازل Isolator تحصر العطل في المقطع المعيب، وتتصل بحاسب عبر RS-485 وبمكررات. يمكن ربط مروحة الشفط والباب الكهربائي ومضخات الحريق وإذاعة النداء.", noteEn: "Each device has its own address on a loop, so the panel pinpoints the device that activated. The loop carries detectors, call points, I/O modules, zone modules, addressable sounders and isolators that confine a fault to the faulty section, with a PC over RS-485 and repeater panels. It can drive an exhaust fan, electric rolling door, fire pumps and PA broadcast." },
          { code: "4.29", secAr: "1) نظام إنذار الحريق والنداء العام", secEn: "1) Fire Alarm & Public Address Systems", ar: "مثال مرئي لمنطق السبب والنتيجة", en: "Visual Cause & Effect Logic", imgFile: "fire-18-cause-effect-logic.jpg", noteAr: "عند إشارة حريق (مثل كاشف دخان) تنفذ اللوحة منطق السبب والنتيجة: تشغيل الصفارات والفلاشات، إيقاف التكييف، تشغيل شفط الدخان، استدعاء المصاعد، إبلاغ BMS، وتفعيل النداء العام. الخطوات: اتباع NFPA 72، التنسيق مع كل التخصصات، الاختبار والتحقق، وضمان سلامة الأرواح. وثّق المصفوفة واختبرها كاملة عند التسليم.", noteEn: "On a fire signal (e.g. a smoke detector) the panel runs cause and effect logic: activate sounders and strobes, shut down HVAC, start smoke extraction, recall elevators, notify BMS and activate the PA system. Follow NFPA 72, coordinate all disciplines, test and verify, and ensure life safety. Document the matrix and test it fully at handover." },
          { code: "4.16", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "خريطة منظومات مكافحة الحريق وأكوادها", en: "Fire Fighting Systems Map & Governing Codes", imgFile: "fire-17-systems-map-codes.jpg", noteAr: "تتبّع المياه ثم الإشارات: خزان (NFPA 22) ثم غرفة المضخات (NFPA 20) ثم الشبكة الرئيسية والهيدرانت (NFPA 24) ثم الرايزر والخراطيم (NFPA 14) ثم رشاشات (NFPA 13). ويضاف الإنذار (NFPA 72) والطفايات (NFPA 10) والغازات النظيفة (NFPA 2001) والفحص والصيانة (NFPA 25). في السعودية الكود النظامي هو SBC 801 وNFPA هو الطريقة. اعتمد نسخة الكود المذكورة في العقد لا الأحدث.", noteEn: "Follow the water, then the signals: tank (NFPA 22), pump room (NFPA 20), mains and hydrants (NFPA 24), risers and hose (NFPA 14), sprinklers (NFPA 13). Add alarm (NFPA 72), extinguishers (NFPA 10), clean agents (NFPA 2001) and inspection/testing (NFPA 25). In KSA the legal code is SBC 801 and NFPA is the method. Use the edition named in the contract, not the newest one." },
          { code: "4.2", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "مضخات الحريق وشبكات الرش الآلي", en: "Fire Pumps & Sprinkler Systems", imgFile: "fire-30-wet-riser-landing-valve.jpg", noteAr: "نظام الرايزر المبلل بمحابس الإنزال (Wet Riser Landing Valve): 1) منظومة المضخات 2) خزان المياه 3) لوحة تحكم المضخات 4) الهيدرانت/محبس الإنزال في كل دور داخل صندوق خرطوم. الصيانة: اختبار تشغيل المضخات أسبوعياً وشهرياً وفحص ضغط الشبكة ومحابس الأدوار وصناديق الخراطيم.", noteEn: "Wet riser landing valve system: 1) pump system 2) water storage tank 3) pump control panel 4) fire hydrant/landing valve on each floor in a hose cabinet. Maintenance: weekly and monthly pump run tests and checks of network pressure, floor valves and hose cabinets." },
          { code: "4.18", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "نظام الرش المسبق التشغيل Pre-action", en: "Pre-Action Sprinkler System", imgFile: "fire-20-preaction-sprinkler.jpg", noteAr: "ماسورة جافة (هواء أو نيتروجين) والرشاشات مغلقة، والفتح يتطلب شرطين: إشارة كاشف من لوحة الإنذار ثم انصهار رشاش بالحرارة. التسلسل: 1) إشارة الكشف 2) فتح صمام Pre-action 3) امتلاء الشبكة بالماء 4) تنشيط الرشاش الحراري 5) التفريغ. يقلل التفريغ العرضي للمياه، ويناسب مراكز البيانات وغرف الخوادم والمتاحف والأرشيف. تُراقب ضغوط الهواء والماء عند الفحص الدوري.", noteEn: "The pipe is dry (air or nitrogen) with closed sprinklers; discharge needs two events: a detector signal from the alarm panel and a heat-activated sprinkler. Sequence: 1) detection signal 2) pre-action valve opens 3) pipe fills 4) heated sprinkler activates 5) water discharges. It reduces accidental water release and suits data centres, server rooms, museums and archives. Check air and water pressure during periodic inspections." },
          { code: "4.19", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "المباني العالية: صمامات التحكم بالمناطق ZCV وخفض الضغط PRV", en: "High-Rise: Zone Control Valves (ZCV) & PRVs", imgFile: "fire-21-highrise-zcv-prv.jpg", noteAr: "تُصمم مضخة الحريق لتلبية احتياج أعلى دور، فيرتفع الضغط الساكن في الأدوار السفلى. يوضع صمام تحكم بالمنطقة ZCV في كل دور للعزل والمراقبة، ويضاف صمام خفض الضغط PRV مع الـZCV في الأدوار السفلى ذات الضغط العالي فقط. يتضمن التركيب عداد ضغط بعد الصمام.", noteEn: "The fire pump is sized for the top floor, so static pressure is high on lower floors. A zone control valve (ZCV) on every floor gives isolation and monitoring, and a pressure reducing valve (PRV) is added with the ZCV only on high-pressure lower floors. A pressure gauge follows the valve." },
          { code: "4.20", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "قواعد استخدام PRV وZCV في المباني العالية", en: "PRV & ZCV Design Rules for High-Rise", imgFile: "fire-27-highrise-prv-rules.jpg", noteAr: "ضغط المضخة = الضغط الساكن + الضغط المتبقي عند أعلى دور. تحدد الأكواد حداً أقصى لضغط المخرج عند محابس الخراطيم (نحو 7 بار)، وتُركّب الرشاشات حسب قيم الاعتماد (Listing). لذلك لا تُستخدم PRV إلا حيث يتجاوز الضغط الحد المسموح: الأدوار السفلى ومحابس الخراطيم وأحياناً مناطق الرشاشات. القاعدة: ZCV في كل دور وPRV حيث الضغط عالٍ فقط. تحقق من الحدود في الكود المعتمد.", noteEn: "Pump pressure = static head + residual pressure at the top floor. Codes cap outlet pressure at hose valves (about 7 bar) and sprinklers follow their listing, so PRVs are used only where pressure exceeds the limit: lower floors, hose valves and sometimes sprinkler zones. Rule: ZCV on every floor, PRV only where pressure is too high. Verify limits in the adopted code." },
          { code: "4.34", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "أنواع الرشاشات: Pendent وUpright وSidewall وConcealed وRecessed", en: "Sprinkler Types: Pendent, Upright, Sidewall, Concealed & Recessed", imgFile: "fire-37-sprinkler-types.jpg", noteAr: "Pendent معلق للأسفل من الأنبوب في السقف. Upright فوق الأنبوب. Sidewall على الجدار ويرش بنمط نصف دائري للممرات والغرف الصغيرة. Concealed Pendent مخفي بغطاء يُركَّب لمظهر السقف. Recessed مغمور جزئياً في السقف بحلقة تجميل. يُختار النوع حسب السقف والمظهر وعوائق التوزيع، ويُمنع طلاؤه أو تغطيته.", noteEn: "Pendent hangs down from a pipe below the ceiling. Upright sits above the pipe. Sidewall mounts on a wall with a half-circle pattern for corridors and small rooms. Concealed pendent hides behind a cover plate where appearance matters. Recessed sits partly inside the ceiling with an escutcheon. Choose by ceiling, appearance and obstructions; never paint or cover heads." },
          { code: "4.35", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "جميع أنواع الرشاشات وطريقة عملها ودرجات الحرارة", en: "All Sprinkler Types, Operation & Temperature Ratings", imgFile: "fire-38-sprinklers-how-they-work.jpg", noteAr: "سبعة أنواع: Pendent وUpright وSidewall وConcealed وConventional وQuick Response وESFR للتخزين المرتفع. العمل: حالة عادية، كشف حرارة، انكسار الزجاجة أو انصهار الوصلة، تدفق المياه، توزيع الرش للسيطرة على الحريق. الأجزاء: الإطار والزجاجة/الوصلة والعاكس والسدادة والسن. ألوان الزجاجة: 57°م برتقالي، 68 أحمر، 79 أصفر، 93 أخضر، 141 أزرق، 182 بنفسجي، 204 أسود. اختر الدرجة حسب أعلى حرارة متوقعة للسقف.", noteEn: "Seven types: pendent, upright, sidewall, concealed, conventional, quick response and ESFR for high-piled storage. Operation: normal, heat detection, bulb breaks or link melts, water flows, distribution controls the fire. Parts: frame, bulb/link, deflector, plug/seal, thread. Bulb colours: 57 C orange, 68 red, 79 yellow, 93 green, 141 blue, 182 purple, 204 black. Choose the rating from the maximum expected ceiling temperature." },
          { code: "4.36", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "تعريف نظام الرشاشات ومكوناته", en: "Sprinkler System Definition & Components", imgFile: "fire-39-sprinkler-system-intro.jpg", noteAr: "شبكة أنابيب مصممة هيدروليكياً بمنافذ منتظمة تصرّف المياه تلقائياً عند تنشيطها بالحرارة. المكونات: شبكة الأنابيب، رؤوس الرشاشات، صمام التحكم، إمدادات المياه، وإنذار تدفق المياه. التسلسل: كشف الحرارة، تنشيط الرشاش، تصريف المياه. ملاحظة: الرمز RA9514 في اللوحة يخص كوداً أجنبياً، وفي السعودية يُرجع إلى SBC 801 وNFPA 13.", noteEn: "A hydraulically designed pipe network with regularly spaced outlets that discharge water automatically when activated by heat. Components: piping, sprinkler heads, control valve, water supply and water-flow alarm. Sequence: heat detected, sprinkler activates, water discharges. Note: the RA9514 label in the graphic belongs to a foreign code; in KSA refer to SBC 801 and NFPA 13." },
          { code: "4.37", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "حساب الحمل الحراري Fire Load", en: "Fire Load Calculation", imgFile: "fire-40-fire-load-calculation.jpg", noteAr: "الحمل الحراري (MJ) = مجموع (الوزن × حرارة الاحتراق). الكثافة (MJ/م²) = الحمل ÷ مساحة الأرض. قيم المثال: خشب 18 وورق 16.5 وبلاستيك 35 MJ/كجم. غرفة 120 م²: 500 كجم خشب = 9,000 + 200 كجم ورق = 3,300 + 100 كجم بلاستيك = 3,500 = 15,800 MJ، فالكثافة 131.7 MJ/م². الحدود في اللوحة (أقل من 400 خفيف، 400-800 عادي، أكثر من 800 عالٍ) تعليمية، وتصنيف NFPA 13 يعتمد على نوع الإشغال.", noteEn: "Fire load (MJ) = sum of (weight x heat of combustion). Density (MJ/m2) = load / floor area. Example values: wood 18, paper 16.5, plastic 35 MJ/kg. Room of 120 m2: 500 kg wood = 9,000 + 200 kg paper = 3,300 + 100 kg plastic = 3,500 = 15,800 MJ, so density is 131.7 MJ/m2. The thresholds in the graphic (below 400 light, 400-800 ordinary, above 800 high) are educational; NFPA 13 classifies by occupancy." },
          { code: "4.38", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "حماية غرف مضخات الحريق بالرشاشات", en: "Sprinkler Protection of Fire Pump Rooms", imgFile: "fire-41-pump-room-sprinklers.jpg", noteAr: "كما في اللوحة: غرفة مضخة بمحرك ديزل وخزان وقود تُحمى برشاشات آلية بتصنيف Extra Hazard Group 2 لوجود الوقود واحتراق داخلي. وغرفة مضخة بمحرك كهربائي تُحمى بتصنيف Ordinary Hazard Group 1 إذا كان المبنى نفسه مطلوباً أن يكون مرشوشاً. تحقق من أرقام البنود في النسخة المعتمدة من الكود.", noteEn: "As shown: a pump room with a diesel driver and fuel tank is sprinklered as Extra Hazard Group 2 because of fuel and internal combustion. A room with an electric driver is sprinklered as Ordinary Hazard Group 1 if the building itself is required to be sprinklered. Verify clause numbers in the adopted code edition." },
          { code: "4.39", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "تجميعة صمام التحكم بالدور Floor Control Valve", en: "Floor Control Valve Assembly", imgFile: "fire-42-floor-control-valve.jpg", noteAr: "وفق NFPA 13: من الرايزر إلى شبكة الرش تمر المياه بصمام التحكم بالدور (OS&Y) المزود بمفتاح إشراف Supervisory/Tamper، ثم صمام عدم رجوع Check Valve، ثم حساس التدفق Flow Switch، مع عداد ضغط وصمام اختبار وتصريف بزجاج رؤية Test & Drain، وماسورة تصريف Drain Riser. يُغلق الصمام فقط بتصريح وتُسجَّل حالته.", noteEn: "Per NFPA 13: from the riser to the sprinkler network water passes the floor control valve (OS&Y) with a supervisory/tamper switch, a check valve and a flow switch, with a pressure gauge, a test and drain valve with sight glass and a drain riser. Close the valve only under permit and record its status." },
          { code: "4.40", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "حساس تدفق المياه Waterflow Switch", en: "Waterflow Switch", imgFile: "fire-43-waterflow-switch.jpg", noteAr: "يراقب تدفق المياه في أنابيب الرش؛ عند فتح رشاش يرسل إشارة إلى FACP فتُشغَّل الإنذارات المسموعة والمرئية ويظهر موقع الحريق وتُرسل إشارة لمحطة المراقبة أو BMS. يُضبط تأخير زمني بين 30 و90 ثانية لتفادي الإنذار الكاذب عند تغيرات الضغط (تشغيل المضخة، الاختبار، فتح الصمامات). الاختبار بفتح Test & Drain والتحقق من وصول الإشارة. Waterflow = إنذار، وTamper = إشراف على وضع الصمام.", noteEn: "It monitors water flow in sprinkler piping; when a sprinkler opens it signals the FACP, which activates audible and visual alarms, shows the fire location and notifies the monitoring station or BMS. A time delay of 30-90 seconds avoids false alarms from pressure changes (pump start, testing, valve operation). Test by opening the test and drain valve and confirming the signal arrives. Waterflow = alarm; tamper = supervisory valve position." },
          { code: "4.41", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "مقدمة نظام الخراطيم Standpipe: الأنواع ومكونات صندوق الحريق", en: "Standpipe / Hose System: Types & Fire Hose Cabinet Components", imgFile: "fire-46-standpipe-hose-system-01.jpg", noteAr: "أنواع المواسير الرأسية (Sprinkler / Standpipe / Combined) وفكرة كل نظام، ومكونات صندوق الحريق FHC: الصندوق والخرطوم ومحبس الزاوية والفوهة والطفاية.", noteEn: "Riser types (sprinkler, standpipe, combined) and the main parts of a fire hose cabinet: cabinet, hose, angle valve, nozzle and extinguisher." },
          { code: "4.42", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "صندوق الحريق Cabinet: الأبعاد وأحجام الصناديق ومواد الصنع", en: "Fire Hose Cabinet: Dimensions, Sizes & Materials", imgFile: "fire-47-standpipe-hose-system-02.jpg", noteAr: "أبعاد الصندوق (العرض والارتفاع والعمق) والمسافة اللازمة حول المحبس، وأمثلة لأحجام الصناديق، ومواد الصنع المتاحة.", noteEn: "Cabinet width, height and depth, the clearance needed around the valve, typical cabinet sizes and available materials." },
          { code: "4.43", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "تركيب صندوق الحريق: الارتفاع وأنواع التركيب", en: "Fire Hose Cabinet Installation: Height & Mounting Types", imgFile: "fire-48-standpipe-hose-system-03.jpg", noteAr: "ارتفاع تركيب الصندوق عن الأرض، وثلاثة أنواع للتركيب: ظاهر على الحائط Wall mounted، ونصف مدفون Semi-exposed، ومدفون Recessed.", noteEn: "Mounting height from the floor and the three mounting types: wall mounted (exposed), semi-exposed and recessed." },
          { code: "4.44", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "خرطوم الحريق: الأقطار والأطوال ونهاية الخرطوم ووصلات الرايزر", en: "Fire Hose: Diameters, Lengths, Nozzles & Riser Connections", imgFile: "fire-49-standpipe-hose-system-04.jpg", noteAr: "أقطار الخراطيم وأطوالها، وأنواع نهاية الخرطوم Nozzle (Jet / Spray / Jet & Spray)، ووصلات الرايزر بمحبس الزاوية والوصلة السريعة Quick Coupling.", noteEn: "Hose diameters and lengths, nozzle types (jet, spray, jet and spray) and riser connections using angle valves and quick couplings." },
          { code: "4.45", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "ترتيب الخرطوم داخل الصندوق وتصنيف الصناديق Class 1", en: "Hose Arrangement Inside the Cabinet & Class 1", imgFile: "fire-50-standpipe-hose-system-05.jpg", noteAr: "نوعا ترتيب الخرطوم: لفة Hose reel ورف Hose rack، وبداية تصنيف أنظمة الخراطيم إلى Class 1 وClass 2 وClass 3 بدءاً بـ Class 1.", noteEn: "Two hose arrangements (reel and rack) and the start of the Class 1, 2 and 3 classification, beginning with Class 1." },
          { code: "4.46", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "تصنيفات أنظمة الخراطيم Class 2 وClass 3 والمتطلبات", en: "Standpipe Classes 2 & 3 and Hose System Requirements", imgFile: "fire-51-standpipe-hose-system-06.jpg", noteAr: "تفاصيل Class 2 وClass 3، وجدول متطلبات أنظمة الخراطيم: مقاس الخرطوم، والحد الأدنى للضغط المتبقي، والحد الأدنى لمعدل التدفق.", noteEn: "Details of Class 2 and Class 3 and a requirements table covering hose size, minimum residual pressure and minimum flow rate." },
          { code: "4.47", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "توزيع صناديق الحريق داخل المبنى ومسافة الارتحال", en: "Fire Hose Cabinet Distribution & Travel Distance", imgFile: "fire-52-standpipe-hose-system-07.jpg", noteAr: "مسافة الارتحال Travel distance لكل فئة، وأماكن تركيب الصناديق داخل المبنى (المباني المرشوشة وغير المرشوشة)، ومناطق التغطية.", noteEn: "Travel distance for each class, cabinet locations inside the building (sprinklered and non-sprinklered) and coverage areas." },
          { code: "4.48", secAr: "2) نظام مكافحة الحريق بالمياه (المضخات والرشاشات والشبكات)", secEn: "2) Water-Based Firefighting (Pumps, Sprinklers & Networks)", ar: "اشتراطات تصميم نظام Standpipe: التدفق وPRV وربط ZCV", en: "Standpipe Design Requirements: Flow, PRV & ZCV", imgFile: "fire-53-standpipe-hose-system-08.jpg", noteAr: "عدد الصواعد ومعدلات التدفق، ومحبس تخفيض الضغط PRV، وربط صندوق الحريق بمحبس التحكم بالمنطقة ZCV، مع أشهر الشركات المصنعة والجدول الملخص.", noteEn: "Number of standpipes, flow rates, pressure reducing valve (PRV), connecting the cabinet to the zone control valve (ZCV), well-known manufacturers and a summary table." },
          { code: "4.21", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "أنظمة الإطفاء بالغاز: Inergen وCO2 وFM-200", en: "Gas Suppression: Inergen, CO2 & FM-200", imgFile: "fire-45-gas-extinguishing-overview.jpg", noteAr: "الإطفاء بالغاز للأماكن الحساسة (خوادم، لوحات كهرباء، أرشيف). Inergen غاز خامل (نيتروجين وأرجون وCO2) يخفض الأكسجين دون حد الاحتراق مع بقائه قابلاً للتنفس عند التصميم، ويُفرَّغ في نحو دقيقة. FM-200 عامل كيميائي نظيف يوقف التفاعل بالامتصاص الحراري ويُفرَّغ خلال 10 ثوانٍ تقريباً (NFPA 2001). CO2 يخنق الحريق وهو خطر على الحياة، فيُستخدم في أماكن غير مأهولة أو بقفل وإنذار قبل التفريغ (NFPA 12). يلزم كشف مزدوج (Cross-zone) وإنذار تحذيري ومفتاح إيقاف وتفريغ يدوي وتهوية بعد التفريغ واختبار إحكام الغرفة وتعبئة دورية للأسطوانات.", noteEn: "Gas suppression protects sensitive spaces (servers, switchgear, archives). Inergen is an inert gas (nitrogen, argon, CO2) that lowers oxygen below combustion level yet stays breathable at design, discharging in about a minute. FM-200 is a clean chemical agent that stops the reaction by absorbing heat, discharging in about 10 seconds (NFPA 2001). CO2 smothers fire and is life-threatening, so it is used in unoccupied spaces or with lockout and pre-discharge alarms (NFPA 12). Required: cross-zone detection, pre-discharge alarm, abort and manual release, post-discharge ventilation, room integrity test and periodic cylinder checks." },
          { code: "4.22", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "لوحة التحكم بالإطفاء بالغاز المعنونة", en: "Addressable Gas Extinguishing Control Panel", imgFile: "fire-29-gas-extinguishing-panel.jpg", noteAr: "تربط اللوحة حلقة معنونة بكواشف دخان وحرارة ونقاط نداء يدوية ووحدات دخل وخرج وعازل Isolator، وتتحكم بأسطوانات الغاز ولافتة تحذير التفريغ (Gas Release) ومروحة الشفط وباب الإغلاق الكهربائي ومضخات الحريق. مثال من الكتالوج: أربع مناطق إطفاء، كل منطقة 100 نقطة عنوان، وسجل 8000 حدث. الأرقام لموديل معين وتُراجع من بيانات المصنّع.", noteEn: "The panel links an addressable loop of smoke and heat detectors, manual call points, I/O modules and isolators and controls gas cylinders, the Gas Release warning sign, exhaust fan, electric rolling door and fire pumps. Catalogue example: four extinguishing zones, 100 address points per zone and an 8,000-event log. Figures belong to one model; check the manufacturer data." },
          { code: "4.49", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "نظام إطفاء FM200: مقدمة وخواص الغاز والتصنيف", en: "FM200 Fire Fighting System: Introduction, Properties & Classification", imgFile: "fire-54-fm200-system-01.jpg", noteAr: "ما هو غاز FM200 (HFC-227ea)، وخواصه (عديم اللون والرائحة وغير موصل للكهرباء وغير مسبب للتآكل)، وتصنيف الغازات النظيفة إلى Halocarbon وInert، وكود NFPA 2001.", noteEn: "What FM200 (HFC-227ea) is, its properties (colourless, odourless, non-conductive, non-corrosive), the clean agent classes (halocarbon and inert) and NFPA 2001." },
          { code: "4.50", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "مميزات FM200 وعيوبه وشروط التخزين والاستخدامات", en: "FM200 Advantages, Drawbacks, Storage & Uses", imgFile: "fire-55-fm200-system-02.jpg", noteAr: "مميزات النظام وعيوبه، وشروط التخزين داخل الأسطوانة (الضغط بالنيتروجين)، والاستخدامات الشائعة، ومقارنة سريعة مع CO2.", noteEn: "System advantages and drawbacks, cylinder storage conditions (nitrogen pressurised), typical uses and a quick comparison with CO2." },
          { code: "4.51", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "مكونات نظام الإطفاء بغاز FM200", en: "FM200 System Components", imgFile: "fire-56-fm200-system-03.jpg", noteAr: "لوحة التحكم، أسطوانة الغاز، تحديد كمية الغاز، ضغط التخزين، الأسطوانات الاحتياطية، ومخطط مبسط للنظام من الكاشف حتى الفوهة.", noteEn: "Control panel, agent container, quantity determination, storage pressure, reserve cylinders and a simplified system diagram from detector to nozzle." },
          { code: "4.52", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "أسطوانة FM200 ومكوناتها", en: "FM200 Cylinder & Its Components", imgFile: "fire-57-fm200-system-04.jpg", noteAr: "اللوحة المعدنية للأسطوانة، وصمام الأسطوانة، والأقواس، وصمام الأمان Burst Disc، ومؤشر مستوى السائل ومقياس الضغط ومفتاح الضغط.", noteEn: "Cylinder nameplate, valve, brackets, burst disc, liquid level indicator, pressure gauge and pressure switch." },
          { code: "4.53", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "المكونات الرئيسية للنظام: المحبس الكهربائي والفوهات والكواشف", en: "Main System Components: Actuator, Nozzles & Detectors", imgFile: "fire-58-fm200-system-05.jpg", noteAr: "المحبس الكهربائي Solenoid، والخرطوم المرن، وشبكة المواسير، وفوهات التفريغ، وكواشف الدخان والحرارة واللهب، ومفتاح الإيقاف Abort.", noteEn: "Electric actuator (solenoid), flexible discharge hose, distribution piping, discharge nozzles, smoke, heat and flame detectors and the abort switch." },
          { code: "4.54", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "طريقة عمل نظام FM200 وموقع الأسطوانة", en: "How an FM200 System Works & Cylinder Location", imgFile: "fire-59-fm200-system-06.jpg", noteAr: "مفتاح الإطلاق اليدوي، وموقع الأسطوانات، وتسلسل التشغيل من الكاشف إلى لوحة التحكم ثم الإنذار والتفريغ، والأسطوانة التجريبية Pilot.", noteEn: "Manual pull station, cylinder location, the operating sequence from detector to panel, alarm and discharge, and the pilot cylinder." },
          { code: "4.55", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "تصميم النظام وحساب كمية FM200 بمعامل الغمر", en: "System Design & FM200 Quantity Using the Flooding Factor", imgFile: "fire-60-fm200-system-07.jpg", noteAr: "معادلة الكمية W = V × Cf × Calt، وجدول معامل الغمر لكل فئة حريق، ومعامل تصحيح الارتفاع، وهامش أمان التصميم.", noteEn: "Quantity equation W = V x Cf x Calt, the flooding factor table per fire class, the altitude correction factor and the design safety margin." },
          { code: "4.56", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "حساب كمية FM200 بالمعادلة ومدة التفريغ", en: "FM200 Quantity by Formula & Discharge Time", imgFile: "fire-61-fm200-system-08.jpg", noteAr: "معادلة W = (V/S) × (C/(100−C))، وحجم الخطر الصافي والحجم النوعي للبخار وتركيز التصميم، ومعدل التدفق ومدة التفريغ وزمن البقاء.", noteEn: "The formula W = (V/S) x (C/(100-C)), net hazard volume, specific vapour volume, design concentration, flow rate, discharge time and hold time." },
          { code: "4.57", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "مثال تطبيقي: حساب كمية FM200 لغرفة تحكم", en: "Worked Example: FM200 Quantity for a Control Room", imgFile: "fire-62-fm200-system-09.jpg", noteAr: "غرفة تحكم 10 × 5 × 3 م بحرارة 30°C: حساب الحجم ثم الكمية بالمعادلة وبجدول معامل الغمر، فالنتيجة نحو 79.26 كجم، مع ملاحظات الشبكة والفوهات.", noteEn: "A 10 x 5 x 3 m control room at 30 C: volume, then quantity by formula and by the flooding-factor table, giving about 79.26 kg, with piping and nozzle notes." },
          { code: "4.58", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "مقارنة FM200 وCO2 في أنظمة الإطفاء", en: "FM200 vs CO2 Fire Fighting Systems", imgFile: "fire-63-fm200-system-10.jpg", noteAr: "مقارنة شاملة: التركيز المطلوب، وضغط التخزين، وزمن التفريغ، وكمية الغاز، وعدد الأسطوانات، والتهوية، والتطبيقات والمعايير، ومميزات كل نظام.", noteEn: "Overall comparison: required concentration, storage pressure, discharge time, agent quantity, number of cylinders, venting, applications, standards and each system's strengths." },
          { code: "4.59", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "أنظمة الإطفاء بالغازات: مقدمة ومثلث الحريق", en: "Automatic Gas Fire Fighting: Introduction & Fire Triangle", imgFile: "fire-64-co2-system-01.jpg", noteAr: "شروط حدوث الحريق (مادة قابلة للاشتعال وأكسجين وحرارة)، وكسر ضلع الحرارة وضلع الأكسجين، وشروط استخدام غازات الإطفاء في الأماكن المغلقة.", noteEn: "Conditions for fire (fuel, oxygen, heat), breaking the heat and oxygen sides of the triangle and the conditions for using gas agents in enclosed spaces." },
          { code: "4.60", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "أشهر غازات الإطفاء وخواص ثاني أكسيد الكربون", en: "Common Extinguishing Gases & CO2 Properties", imgFile: "fire-65-co2-system-02.jpg", noteAr: "أشهر الغازات (CO2 وFM200 وNOVEC وAerosol)، وشرط الحيز المغلق، وكودات NFPA 12 وBS 5306، وخواص CO2، وتأثيره على الإنسان.", noteEn: "Common agents (CO2, FM200, NOVEC, aerosol), the closed-enclosure condition, NFPA 12 and BS 5306, CO2 properties and its effect on people." },
          { code: "4.61", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "نظام CO2 للضغط المنخفض والعالي واستخداماته", en: "Low- and High-Pressure CO2 Systems & Uses", imgFile: "fire-66-co2-system-03.jpg", noteAr: "الفرق بين التخزين المبرد منخفض الضغط والأسطوانات عالية الضغط، واستخدام CO2 لحرائق الفئات A وB وC، والأماكن المناسبة، وتأثير التركيز على الإنسان.", noteEn: "Difference between low-pressure refrigerated storage and high-pressure cylinders, CO2 for class A, B and C fires, suitable locations and the effect of concentration on people." },
          { code: "4.62", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "مكونات نظام الإطفاء بغاز CO2", en: "CO2 System Components", imgFile: "fire-67-co2-system-04.jpg", noteAr: "الأسطوانات وشبكة الأنابيب والفوهات وخطوط التفريغ ولوحة التحكم والتشغيل والكواشف وأجهزة الإنذار والمحابس وقفل الباب.", noteEn: "Cylinders, piping network, nozzles, discharge lines, control panel, detectors, alarm devices, valves and door lock." },
          { code: "4.63", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "أسطوانات CO2 وملحقاتها", en: "CO2 Cylinders & Accessories", imgFile: "fire-68-co2-system-05.jpg", noteAr: "أسطوانات الغاز وتجميعها في مجموعات رئيسية واحتياطية، ومحبس الأسطوانة وخرطوم التفريغ وصمام الأمان PSV واللوحة المعدنية.", noteEn: "Gas cylinders arranged in master/slave and main/reserve banks, cylinder valve, discharge hose, safety valve (PSV) and nameplate." },
          { code: "4.64", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "شبكة مواسير CO2", en: "CO2 Piping Network", imgFile: "fire-69-co2-system-06.jpg", noteAr: "مواصفات المواسير المستخدمة، والوصلات المرنة، وتعليق الشبكة، ومسار الغاز من الأسطوانات إلى المانيفولد ثم الفوهات، وجدول تقدير مقاسات المواسير.", noteEn: "Pipe specifications, flexible connections, pipe supports, the gas path from cylinders to manifold and nozzles, and a pipe size estimating table." },
          { code: "4.65", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "فوهات الرش Nozzles ولوحة الكشف والتحكم", en: "Nozzles & Detection/Control Panel", imgFile: "fire-70-co2-system-07.jpg", noteAr: "أنواع الفوهات (Baffle وSealed وRadial)، ومواصفاتها وتحديد أقطارها، ولوحة الكشف والتحكم والمصدر الكهربائي وإشارات الأعطال.", noteEn: "Nozzle types (baffle, sealed, radial), specifications and sizing, the detection and control panel, power supply and trouble signals." },
          { code: "4.66", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "أجهزة الإنذار والكواشف ومراقبة وزن الأسطوانة", en: "Alarm Devices, Detectors & Cylinder Weight Monitoring", imgFile: "fire-71-co2-system-08.jpg", noteAr: "الصفارة والفلاشر، وكواشف الحرارة والدخان واللهب، وجهاز مراقبة الوزن وخلية الحمل Load Cell لاكتشاف أي فقد في الغاز.", noteEn: "Siren and flasher, heat, smoke and flame detectors, the weight monitor and load cell to detect any gas loss." },
          { code: "4.67", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "مفتاح الضغط وجهاز التأخير وصمام الاختيار وقفل الباب", en: "Pressure Switch, Delay Device, Selector Valve & Door Lock", imgFile: "fire-72-co2-system-09.jpg", noteAr: "مفتاح الضغط، وجهاز التأخير (حتى 20 ثانية قبل التفريغ)، وصمام الاختيار للحماية المتعددة، وقفل الباب الكهرومغناطيسي.", noteEn: "Pressure switch, delay device (up to 20 seconds before discharge), selector valve for multi-zone protection and the electromagnetic door lock." },
          { code: "4.68", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "فكرة عمل نظام CO2 والتشغيل اليدوي", en: "CO2 System Operation & Manual Release", imgFile: "fire-73-co2-system-10.jpg", noteAr: "تسلسل العمل من الكاشف إلى التفريغ، وزمن الإطفاء، والتشغيل اليدوي الكهربائي والميكانيكي، ولوحات التحذير عند الأبواب.", noteEn: "Operating sequence from detection to discharge, discharge time, electrical and mechanical manual release and warning signs at doors." },
          { code: "4.69", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "تصميم نظام CO2: الغمر الكلي والتطبيق الموضعي", en: "CO2 System Design: Total Flooding vs Local Application", imgFile: "fire-74-co2-system-11.jpg", noteAr: "نوعا الأنظمة: الغمر الكلي والتطبيق الموضعي، ومعادلة الكمية بمعامل الغمر، وحريق السطح Surface fire وزمن البقاء.", noteEn: "The two system types (total flooding and local application), the quantity equation using the flooding factor, surface fires and hold time." },
          { code: "4.70", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "حريق العمق Deep Seated وعوامل التصميم", en: "Deep-Seated Fires & Design Factors", imgFile: "fire-75-co2-system-12.jpg", noteAr: "حرائق العمق (مثل الأوراق والكابلات) وزمن بقاء أطول، وعامل التحويل للتركيز المطلوب، والعوامل المؤثرة على التصميم.", noteEn: "Deep-seated fires (paper, cables), longer hold time, the conversion factor for the required concentration and other design factors." },
          { code: "4.71", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "التسرب من الفتحات غير القابلة للإغلاق ومن التهوية", en: "Loss Through Unclosable Openings & Ventilation", imgFile: "fire-76-co2-system-13.jpg", noteAr: "معادلات حساب الغاز الإضافي للتعويض عن التسرب من الفتحات الدائمة ومن فتحات التهوية، مع منحنيات معدل التسرب.", noteEn: "Equations for the extra gas needed to compensate for leakage through permanent openings and ventilation openings, with leakage-rate curves." },
          { code: "4.72", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "التهوية ومسموحات الحرارة العالية والمنخفضة وشركات مصنعة", en: "Ventilation, High/Low Temperature Allowance & Manufacturers", imgFile: "fire-77-co2-system-14.jpg", noteAr: "حساب معامل تعويض التهوية، وزيادة الكمية عند ارتفاع درجة حرارة الحيز أو انخفاضها عن الحدود المعتادة، وأشهر الشركات المصنعة للأنظمة.", noteEn: "Ventilation compensation factor, extra quantity for high or low enclosure temperature and well-known system manufacturers." },
          { code: "4.73", secAr: "3) الإطفاء بالغاز (Inergen وCO2 وFM-200)", secEn: "3) Gas Suppression (Inergen, CO2 & FM-200)", ar: "نقاط تصميمية مهمة وإرشادات السلامة والصيانة الدورية", en: "Key Design Points, Safety Instructions & Periodic Maintenance", imgFile: "fire-78-co2-system-15.jpg", noteAr: "اختيار نوع النظام وتحديد الحجم وكمية الغاز، وأماكن الاستخدام وخصائص الغاز، وإرشادات السلامة أثناء الاستخدام، وجدول الاختبارات والصيانة الدورية.", noteEn: "Choosing the system type, sizing the volume and gas quantity, applications, gas properties, safety instructions and a periodic test and maintenance schedule." },
          { code: "4.3", secAr: "4) الطفايات اليدوية والمتنقلة", secEn: "4) Portable & Wheeled Extinguishers", ar: "الطفايات، مخارج الطوارئ، وسجلات الفحص", en: "Extinguishers, Egress & Inspection Logs", imgFile: "fire-34-nfpa10-placement.jpg", noteAr: "وفق NFPA 10 كما في اللوحة: ألا تزيد مسافة الوصول إلى الطفاية عن 23 م (75 قدم) في الخطر الخفيف و15 م (50 قدم) في الخطر العالي؛ وارتفاع أعلى الطفاية حتى 1.5 م وأسفلها لا يقل عن 10 سم عن الأرض. تُركّب قرب المخارج وفي أماكن واضحة وسهلة الوصول مع لافتة إرشادية، وتُفحص دورياً وتُستبدل المستخدمة أو التالفة فوراً. راجع SBC 801 وتعليمات الدفاع المدني.", noteEn: "Per NFPA 10 as shown: travel distance to an extinguisher not over 23 m (75 ft) in light hazard and 15 m (50 ft) in high hazard; top of unit up to 1.5 m and bottom at least 10 cm above the floor. Mount near exits in visible, accessible spots with a sign, inspect periodically and replace used or damaged units at once. Check SBC 801 and civil defence instructions." },
          { code: "4.23", secAr: "4) الطفايات اليدوية والمتنقلة", secEn: "4) Portable & Wheeled Extinguishers", ar: "أنواع الطفايات وفئات الحريق", en: "Extinguisher Types & Fire Classes", imgFile: "fire-32-extinguisher-types-uses.jpg", noteAr: "ماء للفئة A (خشب وورق وأقمشة) ولا يُستخدم على الكهرباء أو السوائل المشتعلة؛ رغوة للمواد الصلبة والسوائل (A وB) وتكوّن طبقة عازلة تمنع إعادة الاشتعال؛ بودرة جافة للفئات A وB وC وآمنة على المعدات الكهربائية لكنها تحجب الرؤية وتؤثر في التنفس بالأماكن المغلقة؛ CO2 للمعدات الكهربائية وغرف الخوادم ولا يترك بقايا؛ كيماويات رطبة للفئة K في المطابخ التجارية. الاستخدام الخاطئ قد يزيد الحريق، وتتفاوت تسمية الفئات بين المعايير فراجع ملصق الطفاية.", noteEn: "Water for Class A (wood, paper, cloth), never on electrical or flammable-liquid fires; foam for solids and liquids (A and B) forming an insulating layer against re-ignition; dry powder for A, B and C and safe on electrical equipment but it reduces visibility and affects breathing in closed spaces; CO2 for electrical equipment and server rooms leaving no residue; wet chemical for Class K in commercial kitchens. Using the wrong unit can worsen the fire, and class labels differ between standards, so read the extinguisher label." },
          { code: "4.24", secAr: "4) الطفايات اليدوية والمتنقلة", secEn: "4) Portable & Wheeled Extinguishers", ar: "طريقة استخدام الطفاية PASS وقائمة فحص الطفايات", en: "Using an Extinguisher (PASS) & Inspection Checklist", imgFile: "fire-23-pass-technique.jpg", pdfFile: "fire-extinguisher-checklist.pdf", noteAr: "PASS: اسحب مسمار الأمان، وجّه نحو قاعدة النار، اضغط المقبض، حرّك يميناً ويساراً، وابقَ بظهرك نحو المخرج. أبلغ الإخلاء والإطفاء إذا لزم. القائمة المرفقة ثنائية اللغة تفحص: التثبيت والوضوح وسهولة الوصول وتطابق النوع مع الفئة وشحن الطفاية وعداد الضغط والصدأ وتلف الجسم والخرطوم وبطاقة الفحص، مع جرد CO2 وDCP لكل طابق.", noteEn: "PASS: pull the pin, aim at the base of the fire, squeeze the handle, sweep side to side, keeping your back to an exit. Evacuate and call emergency services if needed. The attached bilingual checklist covers mounting, visibility, access, type versus fire class, charge, pressure gauge, rust, shell and hose damage and the inspection tag, with a CO2 and DCP inventory per level." },
          { code: "4.25", secAr: "4) الطفايات اليدوية والمتنقلة", secEn: "4) Portable & Wheeled Extinguishers", ar: "الطفايات المتنقلة على عجلات", en: "Wheeled (Cart) Extinguishers", imgFile: "fire-26-wheeled-extinguishers.jpg", noteAr: "طفايات كبيرة السعة بخرطوم وعجلات للمخازن والمصانع والمناطق الخطرة والمهابط، يتحرك بها شخص واحد لمسافات أطول وتغطي حرائق أكبر من الطفاية اليدوية. تُفحص مثل الطفايات المحمولة: الضغط والمسمار والخرطوم والعجلات وسهولة الحركة وعدم وجود عوائق. الاختيار والتوزيع وفق NFPA 10 والدفاع المدني.", noteEn: "Large-capacity extinguishers with hose and wheels for warehouses, plants, hazardous areas and heliports; one person can move them farther and tackle bigger fires than a portable unit. Inspect like portable units: pressure, pin, hose, wheels, mobility and clear access. Selection and placement follow NFPA 10 and civil defence." },
          { code: "4.30", secAr: "4) الطفايات اليدوية والمتنقلة", secEn: "4) Portable & Wheeled Extinguishers", ar: "بطاقة فئات الطفايات: ماء ورغوة وCO2 وبودرة وكيميائية", en: "Extinguisher Class Card: Water, Foam, CO2, Powder & Wet Chemical", imgFile: "fire-31-extinguisher-classes-ar.jpg", noteAr: "بطاقة سريعة: الماء للفئة A، والرغوة للسوائل (B)، وثاني أكسيد الكربون للحريق الكهربائي (C)، والبودرة متعددة الأغراض (A وB وC)، والكيميائية للزيوت والدهون (K). تنبيه: استخدام الطفاية الخطأ قد يزيد الحريق. تُعتمد التسمية حسب معيار الموقع.", noteEn: "Quick card: water for Class A, foam for liquids (B), CO2 for electrical fires (C), multi-purpose powder (A, B, C) and wet chemical for oils and fats (K). Warning: the wrong extinguisher may worsen the fire. Class labelling follows the site standard." },
          { code: "4.31", secAr: "4) الطفايات اليدوية والمتنقلة", secEn: "4) Portable & Wheeled Extinguishers", ar: "معنى الأرقام المكتوبة على الطفاية (55A-233B)", en: "Reading Extinguisher Ratings (55A-233B)", imgFile: "fire-33-extinguisher-rating-55a.jpg", noteAr: "الرقم قبل A يعبر عن قدرة الطفاية على حرائق الفئة A بمكافئ الماء، وكل درجة A تعادل 1.25 جالون أمريكي (55A = 68.75 جالوناً). الرقم قبل B يعبر عن مساحة تقريبية بالقدم المربع من حريق السوائل (233B ≈ 233 قدم²) ويُستخدم لتحديد العدد المطلوب. مثال: مخزن 3 × 6 م (≈ 200 قدم²) وطفايات 100B تغطي 100 قدم² لكل واحدة يحتاج طفايتين. لا تعتمد على الوزن فقط، واقرأ تصنيف الإطفاء أولاً.", noteEn: "The number before A is the rating in water equivalent, each A point being 1.25 US gallons (55A = 68.75 gallons). The number before B is an approximate floor area in square feet of liquid fire (233B is about 233 ft2) and sets the unit count. Example: a 3 x 6 m store (about 200 ft2) with 100B units covering 100 ft2 each needs two. Never rely on weight alone; read the fire rating first." },
          { code: "4.32", secAr: "4) الطفايات اليدوية والمتنقلة", secEn: "4) Portable & Wheeled Extinguishers", ar: "ارتفاع تركيب الطفاية وفق NFPA", en: "Extinguisher Mounting Height per NFPA", imgFile: "fire-35-extinguisher-height.jpg", noteAr: "للطفاية 40 رطلاً (18.14 كجم) أو أقل: أعلى نقطة منها حتى 5 أقدام (1.53 م). للأثقل من 40 رطلاً: حتى 3.5 قدم (1.07 م). في الحالتين لا يقل أسفلها عن 4 بوصات (10.2 سم) عن الأرض، والقياس إلى أعلى الطفاية لا إلى الحامل. تحقق من الكود المعتمد.", noteEn: "For units of 40 lb (18.14 kg) or less the top may be up to 5 ft (1.53 m). For units over 40 lb up to 3.5 ft (1.07 m). In both cases the bottom is at least 4 in (10.2 cm) above the floor, measured to the top of the extinguisher, not the bracket. Verify with the adopted code." },
          { code: "4.33", secAr: "4) الطفايات اليدوية والمتنقلة", secEn: "4) Portable & Wheeled Extinguishers", ar: "دليل قراءة مؤشر ضغط الطفاية", en: "Extinguisher Pressure Gauge Guide", imgFile: "fire-36-pressure-gauge-guide.jpg", noteAr: "المنطقة الحمراء اليسرى: الضغط منخفض وتحتاج إعادة تعبئة. المنطقة الخضراء: جاهزة للاستخدام. المنطقة الحمراء اليمنى: ضغط زائد غالباً بسبب الحرارة، فتُنقل إلى مكان بارد ومظلل، فإذا عاد المؤشر إلى الأخضر فالسبب الحرارة، وإن بقي مرتفعاً تُستبدل الطفاية. سجّل القراءة في بطاقة الفحص.", noteEn: "Left red zone: low pressure, needs refilling. Green zone: ready for use. Right red zone: overcharged, often from heat; move the unit to a cool shaded place, and if the needle returns to green heat was the cause, otherwise replace it. Record the reading on the inspection tag." }
        ]
      },
      {
        id: 5, group: "hard",
        titleAr: "5. المصاعد والسلالم", titleEn: "5. Elevators & Escalators",
        levelAr: "متوسط", levelEn: "Intermediate",
        durationAr: "حوالي 55 د", durationEn: "~55m",
        learnAr: [
          "آليات عمل المصاعد الكهربائية والهيدروليكية والسلالم المتحركة",
          "أنظمة الأمان الميكانيكية والكهربائية وإجراءات الإنقاذ الآمن",
          "فحص الكوابل والمحركات والفرامل وأبواب الطوابق",
          "إدارة عقود الصيانة ومتابعة شهادات الفحص الدوري"
        ],
        learnEn: [
          "Traction/hydraulic elevators & escalator operating principles",
          "Safety interlocks, governors & safe entrapment rescue procedures",
          "Inspecting cables/belts, motors, brakes & landing doors",
          "Managing maintenance contracts & periodic inspection certificates"
        ],
        lessons: [
          { code: "5.1", ar: "مكونات المصاعد والسلالم المتحركة وأنظمة الأمان", en: "Elevator/Escalator Components & Safety Gear", noteAr: "فحص منظم السرعة، الفرامل، حساسات الأبواب، وزر الطوارئ.", noteEn: "Speed governors, brakes, door sensors, and emergency alarm checks." },
          { code: "5.2", ar: "الصيانة الوقائية وإجراءات الطوارئ والاعتماد", en: "Preventive Maintenance, Rescue & Certification", noteAr: "خطوات إخراج المحتجزين بأمان وتوثيق الزيارات الدورية.", noteEn: "Safe passenger rescue steps and periodic maintenance documentation." }
        ]
      },
      {
        id: 6, group: "hard",
        titleAr: "6. الأعمال المدنية والإنشائية", titleEn: "6. Civil & Structural",
        levelAr: "متوسط إلى متقدم", levelEn: "Intermediate to Advanced",
        durationAr: "حوالي 1 س 15 د", durationEn: "~1h 15m",
        learnAr: [
          "الفحص الدوري للعناصر الإنشائية والواجهات والأسطح والعزل المائي",
          "معالجة التشققات والرطوبة وأعمال التشطيبات والأرضيات",
          "فهم منظومة إدارة المباني (BMS) والحساسات ونقاط التحكم",
          "مراقبة استهلاك الطاقة وتحسين كفاءة التشغيل عبر الأتمتة"
        ],
        learnEn: [
          "Inspecting structural elements, facades, roofs & waterproofing",
          "Addressing cracks, dampness, finishes & flooring wear",
          "Understanding Building Management Systems (BMS), sensors & control points",
          "Tracking energy consumption and optimizing operation via automation"
        ],
        lessons: [
          { code: "6.1", ar: "الفحص الإنشائي والعزل المائي والحراري", en: "Structural Inspection & Waterproofing", noteAr: "رصد تسربات الأسطح، تمدد الفواصل، وحالة الواجهات الخارجية.", noteEn: "Monitoring roof leaks, expansion joints, and external facade integrity." },
          { code: "6.2", ar: "منظومة BMS ونقاط التحكم وترشيد الطاقة", en: "BMS Control Points & Energy Optimization", noteAr: "قراءة الإنذارات، معايرة الحساسات، وجدولة التشغيل حسب الإشغال.", noteEn: "Alarm handling, sensor calibration, and occupancy-based scheduling." }
        ]
      },
      {
        id: 7, group: "hard",
        titleAr: "7. أنظمة إدارة المباني المتقدمة (BMS)", titleEn: "7. Building Management Systems (BMS)",
        levelAr: "متوسط إلى متقدم", levelEn: "Intermediate to Advanced",
        durationAr: "حوالي 2 س 30 د", durationEn: "~2h 30m",
        learnAr: [
          "فهم البنية الهرمية لنظام BMS (المجال Field، التحكم DDC، والإدارة Server) ومكونات المنظومة",
          "اختيار وتصميم وحدات التحكم الرقمي المباشر (DDC) ولوحات التحكم وحساب نقاط الإدخال/الإخراج (I/O)",
          "التعامل مع الحساسات والمشغلات (Sensors & Actuators) ومعادلات الإشارات التناظرية 0-10V / 4-20mA",
          "إتقان بروتوكولات الاتصال BACnet وModbus ودمج أنظمة التكييف والكهرباء والإنذار والحريق والـ ELV",
          "بناء الشاشات الرسومية والإنذارات والتسجيلات التاريخية (Trends) وتنفيذ الاختبار والتشغيل والتسليم (T&C)"
        ],
        learnEn: [
          "Master 3-tier BMS architecture (Field, DDC Automation, Management Server) and core components",
          "Size DDC controllers and control panels and calculate I/O point allocations",
          "Work with sensors, actuators, and 0–10V / 4–20mA analog signal scaling formulas",
          "Apply BACnet and Modbus protocols and integrate HVAC, electrical, fire alarm & ELV systems",
          "Configure graphics, alarms, trend logging, and execute Testing, Commissioning & Handover (T&C)"
        ],
        lessons: [
          {
            code: "7.1",
            ar: "نظرة عامة على BMS ومعمارية النظام (01)",
            en: "BMS Overview & System Architecture (01)",
            imgFile: "bms-01-overview-and-architecture.jpg",
            noteAr: "التعرف على مفهوم نظام إدارة المباني، مستوياته الثلاثة (Field, Automation, Management)، وأنواعه، وأهميته في كفاءة الطاقة والراحة.",
            noteEn: "Overview of BMS fundamentals, 3-tier hierarchy, system types, and role in energy efficiency, comfort, and safety."
          },
          {
            code: "7.2",
            ar: "مسار تدفق النظام ومعدات BMS الرئيسية (02)",
            en: "BMS System Flow & Major Equipment (02)",
            imgFile: "bms-02-system-flow-and-components.jpg",
            noteAr: "تتبع مسار الإشارات والبيانات بين الحساسات والمشغلات ووحدات DDC ومحطات المشغل والمعدات الرئيسية مثل الخادم وبوابات الربط.",
            noteEn: "Signal flow across field devices, DDC controllers, operator workstations, servers, gateways, and energy meters."
          },
          {
            code: "7.3",
            ar: "وحدات التحكم الرقمي المباشر DDC ومنطق التحكم (03)",
            en: "DDC Controllers & HVAC Control Logic (03)",
            imgFile: "bms-03-ddc-controllers-and-control-logic.jpg",
            noteAr: "مكونات وحدات DDC (المعالج، وحدات I/O، الاتصال، الذاكرة، التغذية) ومخططات منطق التحكم للتكييف والإنارة والمحطات.",
            noteEn: "DDC hardware components, standalone/modular types, and control logic flowcharts for HVAC, lighting, and plants."
          },
          {
            code: "7.4",
            ar: "الحساسات والمشغلات وإشارات التحكم (04)",
            en: "BMS Sensors, Actuators & Signal Scaling (04)",
            imgFile: "bms-04-sensors-and-actuators.jpg",
            noteAr: "أنواع حساسات الحرارة والرطوبة وثاني أكسيد الكربون والضغط التفاضلي والمشغلات وحساب النسبة المئوية والدرجات من إشارة 4-20mA.",
            noteEn: "Temperature, humidity, CO2, and differential pressure sensors, actuators, I/O types, and 4–20mA signal scaling."
          },
          {
            code: "7.5",
            ar: "بروتوكول الاتصال BACnet وشبكاته (05)",
            en: "BACnet Communication Protocol & Topologies (05)",
            imgFile: "bms-05-bacnet-communication-protocol.jpg",
            noteAr: "خصائص بروتوكول BACnet القياسي المفتوح، الفروق بين BACnet/IP وBACnet MS/TP وBACnet/SC، وحساب أحمال الشبكة. تصحيح: الرقم 65,535 هو حد أرقام الشبكات (Network Number) وليس عدد الأجهزة. معرّف الجهاز Device Instance يصل إلى 4,194,302، وعلى خط MS/TP الواحد حتى 128 عنواناً (32 حمل وحدة دون مكرر).",
            noteEn: "Open ASHRAE BACnet standard, BACnet/IP vs. MS/TP and BACnet/SC comparison, network topologies, and bandwidth sizing. Correction: 65,535 is the network-number limit, not a device limit. The Device Instance goes up to 4,194,302, and one MS/TP segment supports up to 128 addresses (32 unit loads without a repeater)."
          },
          {
            code: "7.6",
            ar: "بروتوكول الاتصال Modbus وأكواد الوظائف (06)",
            en: "Modbus Communication Protocol & Function Codes (06)",
            imgFile: "bms-06-modbus-communication-protocol.jpg",
            noteAr: "العمل بنظام Master-Slave في Modbus RTU وModbus TCP، قراءة السجلات (Holding/Input Registers)، ومقارنته مع BACnet.",
            noteEn: "Master-slave operation in Modbus RTU and TCP, function codes (01–16), register scaling examples, and Modbus vs. BACnet."
          },
          {
            code: "7.7",
            ar: "ربط أنظمة التكييف HVAC مع نظام BMS (07)",
            en: "HVAC Equipment Integration with BMS (07)",
            imgFile: "bms-07-hvac-equipment-integration.jpg",
            noteAr: "ربط وحدات مناولة الهواء AHU والمراوح FCU والمبردات وأبراج التبريد والغلايات وصناديق VAV وحساب قدرة المروحة. تصحيح: قدرة المروحة = Q × ΔP ÷ η. لـ 10,000 CFM (4.72 m³/s) وهبوط ضغط 50 mmWC (490 Pa) وكفاءة 0.7 تكون القدرة ≈ 3.3 kW وليس 15 kW.",
            noteEn: "Integrating AHUs, FCUs, chillers, cooling towers, boilers, and VAV/CAV boxes with control logic and fan power calculation. Correction: fan power = Q × ΔP ÷ η. For 10,000 CFM (4.72 m³/s), 50 mmWC (490 Pa) and η = 0.7 the power is about 3.3 kW, not 15 kW."
          },
          {
            code: "7.8",
            ar: "ربط الأنظمة الكهربائية والإنذار والحريق وELV (08)",
            en: "Electrical, Fire Alarm & ELV Integration (08)",
            imgFile: "bms-08-electrical-fire-alarm-elv.jpg",
            noteAr: "مراقبة القدرة والطاقة الكهربائية، تكامل إشارات لوحة إنذار الحريق وإيقاف AHU، وربط كاميرات المراقبة والتحكم بالدخول والنداء العام. تصحيح: P = √3 × 400 × 50 × 0.9 = 31.2 kW (وليس 62.35 kW)، والطاقة اليومية ≈ 748 kWh. وظائف سلامة الأرواح (إيقاف AHU وفتح الأبواب) تُنفَّذ بربط سلكي مباشر من لوحة الإنذار وفق NFPA 72 وNFPA 90A وSBC 801، ويكتفي BMS بالمراقبة.",
            noteEn: "Electrical power/energy metering, fire alarm interlocks and AHU shutdown, and ELV integration (CCTV, access control, PA). Correction: P = √3 × 400 × 50 × 0.9 = 31.2 kW (not 62.35 kW), so daily energy ≈ 748 kWh. Life-safety actions (AHU shutdown, door release) are hardwired from the fire alarm panel per NFPA 72, NFPA 90A and SBC 801; the BMS only monitors."
          },
          {
            code: "7.9",
            ar: "الشاشات الرسومية والإنذارات وتسجيل البيانات (09)",
            en: "BMS Graphics, Alarms & Trend Logging (09)",
            imgFile: "bms-09-bms-graphics-alarms-and-monitoring.jpg",
            noteAr: "تصميم الشاشات الرسومية للمخططات والمعدات، تصنيف أولويات الإنذارات، وضبط فترات تسجيل البيانات التاريخية Trend Logging.",
            noteEn: "Overview and equipment graphics, alarm priority tiers, monitoring parameters, and historical trend logging intervals."
          },
          {
            code: "7.10",
            ar: "الاختبار والتشغيل الأولي والتسليم T&C (10)",
            en: "BMS Testing, Commissioning & Handover (10)",
            imgFile: "bms-10-testing-commissioning-and-handover.jpg",
            noteAr: "مراحل الفحص المسبق والاختبار الوظيفي واختبار الشبكات والإنذارات، وضبط نقاط التشغيل، ومخرجات التسليم والتدريب.",
            noteEn: "Pre-commissioning, functional and network/alarm tests, setpoint verification, as-built/O&M deliverables, and operator training."
          },
          {
            code: "7.11",
            ar: "أنظمة المباني الذكية وهيكلة التصميم (11)",
            en: "Smart Building Systems & Architecture Design (11)",
            imgFile: "bms-11-smart-building-systems-overview.jpg",
            noteAr: "دمج BMS مع إنترنت الأشياء والتحليلات، وحساب إجمالي نقاط الإدخال والإخراج I/O لطابق يضم AHU والإنارة والحريق.",
            noteEn: "Smart building architecture combining BMS, IoT, and analytics, plus a worked floor I/O calculation example."
          },
          {
            code: "7.12",
            ar: "معايير تصميم المباني الذكية ومؤشرات التشغيل (12)",
            en: "Smart Building Design Criteria & Setpoints (12)",
            imgFile: "bms-12-smart-building-design-kpis.jpg",
            noteAr: "معايير الدقة ونطاقات التحكم للحرارة والرطوبة وCO2 وحساب مجال التحكم مع التباطؤ Hysteresis ودقة الحساس.",
            noteEn: "Control accuracy, typical temperature/humidity/CO2 setpoints, and hysteresis control band calculation."
          },
          {
            code: "7.13",
            ar: "وحدات DDC ولوحات التحكم وتوزيع I/O (13)",
            en: "DDC Controllers, Control Panels & I/O Sizing (13)",
            imgFile: "bms-13-ddc-controllers-and-control-panels.jpg",
            noteAr: "توزيع نقاط الإدخال والإخراج على الأنظمة المختلفة، اختيار سعة وحدة DDC، وحساب أبعاد لوحة التحكم مع هامش التوسع المستقبلي. ملاحظة: اختيار DDC بـ 24 نقطة لحمل 24 نقطة لا يترك احتياطياً؛ يُنصح بترك 20–30% نقاط احتياطية (نموذج 30–32 نقطة).",
            noteEn: "System I/O allocation, selecting DDC point capacity, and sizing control panels with expansion margin. Note: a 24-point DDC for a 24-point load leaves no spare; keep 20–30% spare points (a 30–32 point controller)."
          }
        ]
      },
      // Soft Services (8 - 14)
      {
        id: 8, group: "soft",
        titleAr: "8. خدمات النظافة والتعقيم", titleEn: "8. Cleaning & Sterilization",
        levelAr: "مبتدئ إلى متوسط", levelEn: "Beginner to Intermediate",
        durationAr: "حوالي 1 س 15 د", durationEn: "~1h 15m",
        learnAr: [
          "توزيع العمالة وحساب معدلات الإنتاجية حسب المساحة ونوع الاستخدام",
          "بروتوكولات التعقيم ومكافحة العدوى للمناطق العامة والصحية",
          "الاستخدام الآمن للمواد الكيميائية وبطاقات بيانات السلامة (SDS)",
          "مؤشرات الأداء (KPIs) وجودة النظافة وفحوصات التفتيش اليومية"
        ],
        learnEn: [
          "Allocate staffing & productivity rates by area and space type",
          "Apply disinfection & infection control protocols for public/clinical areas",
          "Handle cleaning chemicals safely using Safety Data Sheets (SDS)",
          "Track cleaning KPIs, quality audits & daily inspection rounds"
        ],
        lessons: [
          { code: "8.1", ar: "تخطيط ورديات النظافة ومعدلات الأداء", en: "Cleaning Shifts & Productivity Rates", noteAr: "تحديد عدد العاملين حسب المساحة، عدد دورات المياه، والزيارات اليومية.", noteEn: "Sizing staff based on floor area, restrooms, and daily footfall." },
          { code: "8.2", ar: "التعقيم والسلامة الكيميائية ومراقبة الجودة", en: "Disinfection, Chemical Safety & QA Audits", noteAr: "منع خلط المواد الكيميائية وتطبيق قوائم التقييم اليومية.", noteEn: "Preventing chemical mixing hazards and executing quality scorecards." },
          { code: "8.3", ar: "حساب العمالة بقياس العمل", en: "Staffing Calculation by Work Measurement", noteAr: "إجمالي دقائق العمل = مجموع (الكمية × الزمن المقاس للوحدة)، والعدد = الدقائق ÷ دقائق الإنتاجية للفرد (360 دقيقة). مثال تدريبي: مكاتب 8,000 م² × 0.15 = 1,200 د، 20 دورة مياه × 20 = 400 د، ممرات 4,000 م² × 0.10 = 400 د، قاعتان × 60 = 120 د؛ المجموع 2,120 د ÷ 360 = 5.9 ≈ 6 عمال لكل وردية. الأرقام تقديرية وتُقاس ميدانياً حسب العقد والموقع.", noteEn: "Total work minutes = sum of (quantity x measured time per unit); staff = minutes / productive minutes per person (360). Training example: offices 8,000 m2 x 0.15 = 1,200 min, 20 restrooms x 20 = 400, corridors 4,000 m2 x 0.10 = 400, 2 meeting rooms x 60 = 120; total 2,120 / 360 = 5.9, about 6 staff per shift. Figures are illustrative and must be measured on site per contract." },
          { code: "8.4", ar: "تسليم الورديات ومنع التلوث المتبادل", en: "Shift Handoff & Cross-Contamination Control", noteAr: "قائمة تسليم موحدة وموقعة بين الوردية الصباحية والمسائية بوقت ثابت تمنع تراكم المهام. استخدم أدوات مخصصة أو نظام ألوان لكل منطقة، والتزم بزمن التلامس والتخفيف حسب الملصق وSDS، ولا تخلط الكلور مع الأمونيا أبداً. المؤشر: نسبة التسليم في الوقت.", noteEn: "A unified, signed handoff checklist with a fixed handoff time stops tasks piling up between shifts. Use dedicated tools or colour coding per area, follow contact time and dilution on the label and SDS, and never mix chlorine with ammonia. KPI: on-time handoff rate." },
          { code: "8.5", ar: "قيادة فريق النظافة وخفض دوران العمالة", en: "Leading the Cleaning Team & Reducing Turnover", noteAr: "التوقع غير المكتوب غير موجود: أعطِ كل عامل بطاقة مهمة (المهمة، المعيار، الوقت، الموارد). النمط التوجيهي للعامل الجديد وفي الطوارئ، والمشارك عند تحسين الجداول. من أسباب الدوران غياب الوضوح والتقدير وتدريب المشرفين. أهداف تدريبية تُحدد محلياً: دوران ≤ 10%، غياب ≤ 5%، التزام بالإجراءات ≥ 95%.", noteEn: "An unwritten expectation does not exist: give each worker a task card (task, standard, time, resources). Use a directive style for new staff and emergencies, participative when improving schedules. Turnover often stems from unclear expectations, no recognition and untrained supervisors. Training targets, set locally: turnover 10% or less, absence 5% or less, SOP compliance 95% or more." }
        ]
      },
      {
        id: 9, group: "soft",
        titleAr: "9. الأمن والحراسة", titleEn: "9. Security & Guarding",
        levelAr: "متوسط", levelEn: "Intermediate",
        durationAr: "حوالي 1 س 10 د", durationEn: "~1h 10m",
        learnAr: [
          "تنظيم نقاط الدخول والخروج والدوريات الميدانية وتغطية الورديات",
          "متابعة كاميرات المراقبة (CCTV) وأنظمة التحكم بالدخول (Access Control)",
          "إجراءات الطوارئ والإخلاء وتنسيق البلاغات الأمنية",
          "كتابة تقارير الحوادث بدقة وموضوعية وحفظ الأدلة"
        ],
        learnEn: [
          "Manage access gates, patrols & shift coverage",
          "Monitor CCTV & Access Control systems effectively",
          "Execute emergency/evacuation procedures & incident escalation",
          "Write accurate, objective incident reports"
        ],
        lessons: [
          { code: "9.1", ar: "إدارة المواقع والدوريات وأنظمة المراقبة", en: "Site Guarding, Patrols & CCTV/Access", noteAr: "تحديد النقاط الحرجة وجدولة المرور على المرافق الحساسة.", noteEn: "Identifying critical points and patrolling sensitive areas." },
          { code: "9.2", ar: "الاستجابة للطوارئ وتوثيق الحوادث", en: "Emergency Response & Incident Reporting", noteAr: "خطوات التعامل الفوري مع المخالفات أو الطوارئ ورفع التقارير.", noteEn: "Immediate response steps for breaches/emergencies and reporting." },
          { code: "9.3", ar: "نقطة التسليم أمن ← استقبال: التحقق من الهوية", en: "Security-to-Reception Handoff: Identity Verification", noteAr: "نقطة تسليم تسلسلية: الأمن يتحقق من الهوية وفق السياسة المعتمدة ثم يُشعر الاستقبال ليسجل الزائر. معيار القبول: تحقق مكتمل وزائر مصرّح وإشعار فوري للاستقبال. RACI: الأمن R/A للتحقق، والاستقبال R/A للتسجيل، وA واحد فقط لكل مهمة. عند الفشل يُبلَّغ مشرفا الأمن والاستقبال، والمرجع عند التعارض مدير المرافق.", noteEn: "A sequential handoff: security verifies identity per approved policy, then notifies reception to register the visitor. Acceptance: verification complete, visitor authorised, reception notified at once. RACI: security R/A for verification, reception R/A for registration, one A per task. On failure both supervisors are notified; the facility manager resolves conflicts." },
          { code: "9.4", ar: "السلامة أولاً: قواعد القرار والاستجابة للطوارئ", en: "Safety First: Decision Rules & Emergency Response", noteAr: "ترتيب قواعد القرار: السلامة ثم الامتثال ثم المستخدم ثم التعاقد ثم الكفاءة. مثال: لا يُغلق ممر الإخلاء كاملاً للتنظيف العميق، بل يُقسَّم مع مسار بديل وإبلاغ الأمن قبل 24 ساعة. دورة الاستجابة: إبلاغ، تقييم، احتواء، استجابة، تعافٍ، توثيق. الأمن خدمة شديدة الحرجية وزمن تعافيه المستهدف فوري مع حراس احتياطيين.", noteEn: "Decision rule order: safety, compliance, user, contract, efficiency. Example: an evacuation corridor is never fully closed for deep cleaning; split it, provide an alternative route and notify security 24 hours ahead. Response cycle: report, assess, contain, respond, recover, document. Security is a highly critical service with an immediate recovery target and reserve guards." }
        ]
      },
      {
        id: 10, group: "soft",
        titleAr: "10. تنسيق الحدائق", titleEn: "10. Landscaping",
        levelAr: "مبتدئ إلى متوسط", levelEn: "Beginner to Intermediate",
        durationAr: "حوالي 1 س", durationEn: "~1h",
        learnAr: [
          "جدولة الري وحساب الاحتياج المائي للنباتات والأشجار والمسطحات",
          "تقليم الأشجار والشجيرات والعناية بالتربة والتسميد الآمن",
          "صيانة شبكات الري بالتنقيط والرشاشات والمؤقتات",
          "حماية المسطحات الخضراء ومواجهة الإجهاد الحراري"
        ],
        learnEn: [
          "Schedule irrigation & estimate water needs for plants and turf",
          "Prune trees/shrubs, manage soil & apply safe fertilization",
          "Maintain drip/sprinkler irrigation lines & controllers",
          "Protect green spaces & mitigate heat stress"
        ],
        lessons: [
          { code: "10.1", ar: "الري المبرمج وصيانة شبكات الري", en: "Scheduled Irrigation & Line Maintenance", noteAr: "ضبط أوقات الري لتقليل التبخر وفحص الرشاشات والمحابس.", noteEn: "Timing irrigation to cut evaporation and checking emitters/valves." },
          { code: "10.2", ar: "العناية بالنباتات والتربة والوقاية الموسمية", en: "Plant Care, Soil Health & Seasonal Protection", noteAr: "تقليم النمو الزائد وتهيئة النباتات لفصول الصيف والشتاء.", noteEn: "Pruning overgrowth and preparing flora for summer/winter." },
          { code: "10.3", ar: "نقاط التلامس مع النظافة والآفات والفعاليات", en: "Touchpoints with Cleaning, Pest Control & Events", noteAr: "حدّد لكل تلامس معيار قبول ووقتاً ومسؤولاً: تسليم مخلفات التقليم للنظافة، تنسيق رش المبيدات مع مكافحة الآفات وتأمين المنطقة من الأمن، وتزيين الفعاليات بالتنسيق مع الضيافة. أي تفاعل غير مصمم يتحول إلى شكوى.", noteEn: "Define an acceptance standard, time and owner for each touchpoint: pruning waste handed to cleaning, pesticide spraying coordinated with pest control and area security, and event decoration coordinated with hospitality. Any undesigned interaction turns into a complaint." },
          { code: "10.4", ar: "مؤشرات الحدائق وصيانة شبكة الري", en: "Landscaping KPIs & Irrigation Repairs", noteAr: "المؤشرات: استهلاك المياه، نسبة بقاء النباتات، جاهزية الري، ونتيجة تفتيش المناظر الطبيعية. عند إصلاح الري يُعزل مصدر المياه وفق الإجراء ثم يُعاد الفحص ويُسجَّل الاستهلاك. يُنفَّذ التقليم والتسميد والري بواسطة مختصين وفق خطة زراعية تناسب المناخ والموقع.", noteEn: "KPIs: water consumption, plant survival rate, irrigation readiness and landscape inspection score. When repairing irrigation, isolate the water source per procedure, re-inspect and log consumption. Pruning, fertilising and irrigation are done by competent staff under a planting plan suited to climate and site." }
        ]
      },
      {
        id: 11, group: "soft",
        titleAr: "11. مكافحة الآفات", titleEn: "11. Pest Control",
        levelAr: "مبتدئ إلى متوسط", levelEn: "Beginner to Intermediate",
        durationAr: "حوالي 55 د", durationEn: "~55m",
        learnAr: [
          "مبادئ المكافحة المتكاملة للآفات (IPM) والوقاية قبل العلاج",
          "فحص نقاط دخول القوارض والحشرات ومعالجة بؤر التكاثر",
          "اشتراطات السلامة عند استخدام المبيدات في المنشآت",
          "توثيق الزيارات وسجلات الرصد والامتثال الصحي"
        ],
        learnEn: [
          "Integrated Pest Management (IPM) & prevention-first approach",
          "Inspect entry points, harborage & breeding sources",
          "Safety requirements for pesticide application in facilities",
          "Logging visits, monitoring traps & health compliance"
        ],
        lessons: [
          { code: "11.1", ar: "المسح الوقائي والمكافحة المتكاملة IPM", en: "Preventive Surveys & IPM Basics", noteAr: "ربط المكافحة بالنظافة وإغلاق الفتحات ومصادر الرطوبة.", noteEn: "Linking pest control to sanitation, sealing gaps & moisture control." },
          { code: "11.2", ar: "السلامة التطبيقية وتوثيق السجلات", en: "Application Safety & Compliance Logs", noteAr: "تنبيه شاغلي الموقع قبل وبعد المعالجة وحفظ شهادات المواد.", noteEn: "Notifying occupants before/after treatment and keeping product records." },
          { code: "11.3", ar: "دورة معالجة بلاغ الآفات", en: "Pest Report Handling Cycle", noteAr: "استلام البلاغ وتحديد الموقع، ثم التفتيش وتحديد الآفة ومستوى النشاط، ثم الوقاية أولاً (النفايات وسد الفتحات)، ثم معالجة تعتمدها جهة مختصة وفق الملصق وSDS وفترة إعادة الدخول، وأخيراً التحقق وإغلاق البلاغ. لا يُرش قبل التفتيش ولا يُتجاهل بلاغ صغير. الخدمة منخفضة الحرجية بزمن تعافٍ نحو 72 ساعة مع مقاول بديل.", noteEn: "Receive the report and locate it, inspect and identify the pest and activity level, apply prevention first (waste, sealing gaps), then treatment approved by a competent party per label, SDS and re-entry interval, and finally verify and close. Never spray before inspection or ignore a minor report. Low-criticality service with about a 72-hour recovery target and a backup contractor." },
          { code: "11.4", ar: "التنسيق مع النظافة والضيافة والأمن", en: "Coordination with Cleaning, Hospitality & Security", noteAr: "نظافة دورات المياه تُبلّغ بؤر الآفات للمكافحة، والضيافة تتقاطع معها في سلامة الغذاء، والأمن يؤمّن مناطق الرش، والاستقبال يحوّل الشكاوى. المؤشرات: معدل نشاط الآفات، تكرار البلاغات، الالتزام بالزيارات، وزمن إغلاق الإجراء.", noteEn: "Restroom cleaning reports harbourage points to pest control, hospitality shares food-safety concerns, security secures spray zones and reception routes complaints. KPIs: pest activity rate, report recurrence, visit compliance and action closure time." }
        ]
      },
      {
        id: 12, group: "soft",
        titleAr: "12. الضيافة والتموين", titleEn: "12. Hospitality & Catering",
        levelAr: "مبتدئ إلى متوسط", levelEn: "Beginner to Intermediate",
        durationAr: "حوالي 1 س", durationEn: "~1h",
        learnAr: [
          "معايير سلامة الغذاء ودرجات حفظ وتخزين المواد الغذائية",
          "تجهيز قاعات الاجتماعات والضيافة وتقديم المشروبات باحترافية",
          "إدارة مخزون الضيافة وتقليل الهدر الغذائي",
          "معايير السلوك واللباقة ومراقبة جودة الخدمة"
        ],
        learnEn: [
          "Food safety standards, storage temperatures & handling",
          "Meeting room setup, hospitality service & beverage standards",
          "Managing hospitality inventory & reducing food waste",
          "Service etiquette, grooming & quality assurance"
        ],
        lessons: [
          { code: "12.1", ar: "سلامة الغذاء والتخزين وتجهيز الضيافة", en: "Food Safety, Storage & Hospitality Setup", noteAr: "فصل المواد الخام عن الجاهزة ومراقبة درجات التبريد والتجميد.", noteEn: "Separating raw/ready items and monitoring chiller/freezer temps." },
          { code: "12.2", ar: "إدارة المخزون وجودة تقديم الخدمة", en: "Inventory Control & Service Quality", noteAr: "تطبيق مبدأ FIFO وتقييم رضا المستفيدين والضيوف.", noteEn: "Applying FIFO stock rotation and tracking guest satisfaction." },
          { code: "12.3", ar: "مصفوفة تنسيق الفعاليات (T-24h إلى T+2h)", en: "Event Coordination Matrix (T-24h to T+2h)", noteAr: "فعالية بحضور 50 زائراً: T-24h تأكيد العدد وتخصيص المواقف، T-4h تنظيف القاعة، T-2h تجهيز الضيافة وفق العدد، T-1h تأمين المداخل، T-0 الاستقبال والتقديم، T+30min التنظيف بعد الحدث، T+2h تقرير الفعالية. التسليم تسلسلي: النظافة ثم الضيافة، ومنسق حدث واحد.", noteEn: "Event with 50 guests: T-24h confirm headcount and allocate parking, T-4h clean the hall, T-2h set up hospitality for the headcount, T-1h secure entrances, T-0 reception and service, T+30min post-event cleaning, T+2h event report. The handoff is sequential, cleaning then hospitality, with one event coordinator." },
          { code: "12.4", ar: "HACCP وإجراءات الاستلام والتقديم", en: "HACCP, Receiving & Service Procedures", noteAr: "افحص عند الاستلام درجة الحرارة والتغليف وتاريخ الصلاحية، وافصل المناطق والأدوات لمنع التلوث المتبادل، وأكّد متطلبات الحساسية الغذائية، وراقب الوقت والحرارة أثناء التقديم، ثم نظّف وتخلّص من المتبقيات ووثّق. عند اشتباه تلوث: أوقف التقديم وعزل الغذاء وأبلغ ووثّق. الحدود الحرجة تُحدد وفق متطلبات الجهة المختصة.", noteEn: "At receiving check temperature, packaging and expiry date; separate areas and tools to prevent cross-contamination; confirm allergy requirements; monitor time and temperature during service; then clean, dispose of leftovers and record. If contamination is suspected: stop service, isolate the food, report and document. Critical limits follow the competent authority's requirements." }
        ]
      },
      {
        id: 13, group: "soft",
        titleAr: "13. الاستقبال والكونسيرج", titleEn: "13. Reception & Concierge",
        levelAr: "مبتدئ إلى متوسط", levelEn: "Beginner to Intermediate",
        durationAr: "حوالي 55 د", durationEn: "~55m",
        learnAr: [
          "تنظيم استقبال الزوار وإصدار التصاريح وتوجيه الضيوف",
          "إدارة البريد والطرود واستلام البلاغات وتسجيلها في النظام",
          "مهارات التواصل الفعال وحل الشكاوى في الخط الأمامي",
          "تعزيز تجربة المستفيد والانطباع الأول عن المنشأة"
        ],
        learnEn: [
          "Manage visitor check-in, passes & wayfinding",
          "Handle mail/parcels & log service requests accurately",
          "Front-desk communication & complaint resolution",
          "Enhance occupant experience & first impressions"
        ],
        lessons: [
          { code: "13.1", ar: "إدارة الزوار والتصاريح والبريد والطرود", en: "Visitor Passes, Mail & Parcel Handling", noteAr: "توثيق دخول وخروج الزوار والطرود مع الحفاظ على الخصوصية.", noteEn: "Logging visitor and parcel movements securely." },
          { code: "13.2", ar: "استقبال البلاغات وتجربة المستفيد", en: "Request Intake & Occupant Experience", noteAr: "تصنيف البلاغات حسب الأولوية ومتابعة إغلاقها ضمن SLA.", noteEn: "Prioritizing tickets and following up closure within SLA." },
          { code: "13.3", ar: "وصول زائر لاجتماع: RACI ومعايير الخدمة", en: "Visitor Arrival for a Meeting: RACI & Service Standards", noteAr: "الأمن يتحقق من الهوية (R/A)، والاستقبال يسجل الزائر ويُبلغ المستضيف ويرشده للقاعة (R/A)، والمواقف تخصص موقفاً (R/A)، والنظافة تجهز القاعة (R/A)، ومدير المرافق A لمتابعة الرضا. أهداف تدريبية: تسجيل ≤ 2 دقيقة وتوجيه ≤ 5 دقائق. يُعالج ضياع الزوار بإرشاد واضح بعد التفتيش ونقطة استقبال موحدة.", noteEn: "Security verifies identity (R/A); reception registers the visitor, notifies the host and guides them to the room (R/A); parking assigns a bay (R/A); cleaning prepares the room (R/A); the facility manager is A for satisfaction follow-up. Training targets: registration within 2 min, guidance within 5 min. Lost visitors are fixed with clear guidance after screening and one unified reception point." },
          { code: "13.4", ar: "الشكاوى والبلاغ الموحد والتحول الرقمي", en: "Complaints, Unified Reporting & Digital Roadmap", noteAr: "سجّل كل شكوى وتابعها حتى الإغلاق عبر قناة موحدة (تذكرة بدل واتساب). ابدأ بتوحيد SOP ثم الرقمنة: المرحلة 1 (0-3 أشهر) تفتيش إلكتروني ونظام تذاكر وتدريب، المرحلة 2 (3-6) جدولة ولوحة مؤشرات، المرحلة 3 (6-12) تحليلات وإنترنت الأشياء. مؤشرات: نسبة الطلبات الرقمية وزمن معالجة الشكوى.", noteEn: "Log every complaint and follow it to closure through one channel (a ticket, not WhatsApp). Standardise SOPs first, then digitise: phase 1 (0-3 months) e-inspection, ticketing and training; phase 2 (3-6) scheduling and dashboard; phase 3 (6-12) analytics and IoT. KPIs: digital request share and complaint resolution time." }
        ]
      },
      {
        id: 14, group: "soft",
        titleAr: "14. مواقف السيارات", titleEn: "14. Parking Management",
        levelAr: "مبتدئ إلى متوسط", levelEn: "Beginner to Intermediate",
        durationAr: "حوالي 1 س", durationEn: "~1h",
        learnAr: [
          "تنظيم حركة الدخول والخروج وتقسيم المسارات والمواقف المخصصة",
          "تشغيل وصيانة الحواجز الذكية وأنظمة التذاكر واللوحات الإرشادية",
          "متطلبات الإضاءة والتهوية ومكافحة الحريق في المواقف المغلقة",
          "تحسين انسيابية الذروة ومنع التكدس والوقوف العشوائي"
        ],
        learnEn: [
          "Manage entry/exit traffic flow, lanes & reserved bays",
          "Operate/maintain barriers, ticketing & guidance signage",
          "Lighting, ventilation & fire safety in enclosed parking",
          "Peak-hour flow optimization & congestion prevention"
        ],
        lessons: [
          { code: "14.1", ar: "تنظيم الحركة والمواقف وأنظمة الدخول", en: "Traffic Flow, Bay Layout & Access Systems", noteAr: "تخطيط الأسهم واللوحات الإرشادية ومواقف ذوي الإعاقة.", noteEn: "Directional signage, lane markings & accessible parking bays." },
          { code: "14.2", ar: "سلامة المواقف وصيانة المعدات", en: "Parking Safety & Equipment Upkeep", noteAr: "التأكد من عمل مراوح التهوية، الإنارة، والحواجز الآلية.", noteEn: "Verifying exhaust ventilation, lighting & barrier operation." },
          { code: "14.3", ar: "تنسيق الذروة والفعاليات مع الأمن", en: "Peak-Hour & Event Coordination with Security", noteAr: "يُعالج ازدحام مواقف الزوار صباحاً بتنسيق المواقف مع الأمن: تخصيص المواقف قبل الحدث بـ 24 ساعة (مثال 20 موقفاً لفعالية 50 زائراً)، وتنظيم الدخول وقت الذروة (7-9 صباحاً)، وأولوية الزائر في المواعيد المحددة. هدف تدريبي: انتظار ≤ 3 دقائق. معدل الإشغال = السيارات ÷ السعة × 100، مثال 150 ÷ 200 = 75%.", noteEn: "Morning visitor-parking congestion is solved by parking-security coordination: allocate bays 24 hours before an event (example 20 bays for 50 guests), manage entry in the 7-9 am peak, and give visitors priority for scheduled appointments. Training target: wait of 3 min or less. Occupancy = cars / capacity x 100, e.g. 150 / 200 = 75%." },
          { code: "14.4", ar: "استمرارية التشغيل عند تعطل البوابات", en: "Continuity When Gates or Ticketing Fail", noteAr: "خطة الاستمرارية: إدارة يدوية وفق خطة معتمدة وبوابات بديلة، بزمن تعافٍ مستهدف نحو 4 ساعات. افحص البوابات والإضاءة واللوحات قبل التشغيل، وأبلغ عن الحوادث وأمّن الموقع. اختبر الخطة بتمرين مكتبي ربع سنوي وتمرين كامل سنوي. المؤشرات: الإشغال، زمن الدخول والخروج، توافر النظام، الشكاوى.", noteEn: "Continuity plan: manual operation under an approved plan with alternative gates, recovery target about 4 hours. Check gates, lighting and signs before operation, report incidents and secure the site. Test the plan with a quarterly tabletop and an annual full exercise. KPIs: occupancy, entry/exit time, system availability, complaints." }
        ]
      }
      ,{
        id: 15, group: "integrated",
        titleAr: "15. الوحدات التكاملية لجميع الخدمات", titleEn: "15. Integrated Units for All Services",
        levelAr: "متوسط إلى متقدم", levelEn: "Intermediate to Advanced",
        durationAr: "حوالي 1 س 30 د", durationEn: "~1h 30m",
        learnAr: [
          "تصميم نموذج تشغيل متكامل ومصفوفة RACI ونقاط تسليم بمعايير قبول",
          "إدارة نقاط التلامس الحرجة وحل التعارضات بقواعد قرار مكتوبة",
          "بناء خطط التغيير والاستمرارية والطوارئ وتحديد RTO لكل خدمة",
          "قيادة الفرق وتنفيذ خارطة طريق رقمية وقياس الأداء بمؤشرات"
        ],
        learnEn: [
          "Design an integrated operating model, RACI and handoffs with acceptance criteria",
          "Manage critical touchpoints and resolve conflicts with written decision rules",
          "Build change, continuity and emergency plans and set an RTO per service",
          "Lead teams, run a digital roadmap and measure performance with KPIs"
        ],
        lessons: [
          { code: "15.1", ar: "نموذج التشغيل المتكامل وRACI", en: "Integrated Operating Model & RACI", imgFile: "soft-services-images/17-operating-model.jpg", noteAr: "نموذج التشغيل يجيب عن كيف تعمل الخدمة ككل، والخطة عن ماذا سنفعل في فترة، والإجراء SOP عن كيف تُنفذ مهمة؛ ابدأ بالنموذج ثم الخطة ثم الإجراء. خطوات التنفيذ: 1) حدّد الخدمات ونطاق كل منها والمستثنى. 2) صنّف المستخدمين (شاغلون، زوار، إدارة، جهات رقابية) واحتياجاتهم. 3) حدّد الموارد البشرية والمادية والرقمية. 4) وثّق دورة العملية: طلب، تصنيف، إسناد، تنفيذ، تسليم، تفتيش، تصحيح، إبلاغ. 5) ابنِ الحوكمة: مصفوفة RACI بمحاسب A واحد فقط لكل مهمة، ومؤشرات أداء، ومراجعة أسبوعية وشهرية. لكل نقطة تسليم دوّن: الخدمة المُسلِّمة والمُستلِمة، معيار القبول، وقت التسليم، آلية الإبلاغ عند الفشل، والمسؤول عند التعارض. مثال: النظافة تسلّم القاعة للضيافة قبل الاجتماع بساعة بمعيار أرضية جافة ولا روائح ومستهلكات مكتملة.", noteEn: "The operating model answers how the service works as a whole, the plan what we will do in a period, and the SOP how a task is done; start with the model, then the plan, then the SOP. Steps: 1) define services, scope and exclusions; 2) classify users (occupants, visitors, management, regulators) and needs; 3) define human, physical and digital resources; 4) document the process cycle: request, classify, assign, execute, handoff, inspect, correct, report; 5) build governance: a RACI with exactly one A per task, KPIs and weekly/monthly reviews. For every handoff record: delivering and receiving service, acceptance criteria, handoff time, failure escalation and conflict owner. Example: cleaning hands the meeting room to hospitality one hour before the meeting, with a dry floor, no odours and full consumables." },
          { code: "15.2", ar: "إدارة التفاعلات ونقاط التلامس", en: "Service Interactions & Critical Touchpoints", imgFile: "soft-services-images/17-touchpoints-map.jpg", noteAr: "التفاعل بين خدمتين إما مُصمَّم أو مُهمَل، والمهمل يتحول إلى شكوى. الأنواع: تسلسلي (نظافة ثم ضيافة)، متوازٍ (أمن + مواقف)، تعاوني (استقبال + ضيافة لوفد)، تنافسي (عمالة أو معدات مشتركة). نقطة التلامس الحرجة هي ما يكون فشله مرئياً للمستخدم أو خطراً أو مكلفاً أو متكرراً. التنفيذ: ارسم مصفوفة بين الخدمات، علّم الخلايا المهمة، ووثّق 8 نقاط حرجة على الأقل بمعيار قبول ووقت وآلية تصعيد. حل التعارضات بقواعد مكتوبة بالترتيب: السلامة، الامتثال، المستخدم، التعاقد، الكفاءة؛ وما بقي يُرفع لمدير المرافق. للفعاليات استخدم مصفوفة زمنية (T-24h تأكيد العدد والمواقف، T-4h تنظيف القاعة، T-2h الضيافة، T-1h تأمين المداخل، T+2h التقرير) ومنسق حدث واحد. المؤشرات: التسليم في الوقت ≥ 95% وزمن حل التعارض ≤ ساعتين (أهداف تدريبية).", noteEn: "An interaction between two services is either designed or neglected, and the neglected one becomes a complaint. Types: sequential (cleaning then hospitality), parallel (security + parking), collaborative (reception + hospitality for a delegation), competitive (shared labour or equipment). A critical touchpoint is one whose failure is visible to users, dangerous, costly or recurring. Implementation: draw the service-by-service matrix, mark key cells, and document at least 8 critical points with acceptance criteria, time and escalation. Resolve conflicts with written rules in order: safety, compliance, user, contract, efficiency; anything left goes to the facility manager. For events use a timeline matrix (T-24h headcount and parking, T-4h room cleaning, T-2h hospitality, T-1h entrances, T+2h report) with one coordinator. KPIs: on-time handoff 95% or more, conflict resolution 2 hours or less (training targets)." },
          { code: "15.3", ar: "إدارة التغيير واستمرارية الأعمال والطوارئ", en: "Change, Business Continuity & Emergency Management", imgFile: "soft-services-images/17-bia-continuity.jpg", noteAr: "التغيير مخطط، والاستمرارية لحالات الانقطاع، والطوارئ للاستجابة الفورية؛ والاستمرارية تُبنى قبل الأزمة. التغيير: بسيط (جدول وردية)، معياري (تغيير مقاول)، حرج (تغيير نظام CAFM)، ودورته: تحديد، تقييم أثر، اعتماد مع خطة تراجع، تنفيذ مع تدريب وفترة تجريبية، ثم مراجعة. مثال CAFM: انتقال 6 أسابيع بتشغيل مزدوج 4 أسابيع وإبلاغ المستخدمين قبل شهر. تحليل الأثر BIA يحدد RTO لكل خدمة (تدريبياً): الأمن فوري، دورات المياه 4 ساعات، المواقف 4 ساعات، الاستقبال ساعتان، الضيافة 8 ساعات، الآفات 72 ساعة. لكل خدمة حرجة خطة: سيناريوهات، إجراء بديل (نماذج ورقية عند تعطل CAFM، إدارة يدوية للبوابات)، موارد احتياطية، مسؤول، آلية تنشيط. اختبرها بتمرين مكتبي ربع سنوي وكامل سنوي. دورة الطوارئ: إبلاغ، تقييم، احتواء، استجابة، تعافٍ، توثيق. للمنشآت الحرجة طبّق ISO 22301.", noteEn: "Change is planned, continuity covers disruption, and emergency management is the immediate response; continuity is built before the crisis. Change types: minor (shift roster), standard (contractor change), critical (CAFM replacement); the cycle is identify, assess impact, approve with a rollback plan, implement with training and a pilot, then review. CAFM example: 6-week transition with 4 weeks of dual running and users notified a month ahead. The BIA sets an RTO per service (illustrative): security immediate, restrooms 4 h, parking 4 h, reception 2 h, hospitality 8 h, pest control 72 h. Each critical service gets a plan: scenarios, workaround (paper forms if CAFM fails, manual gate control), reserve resources, owner and activation trigger. Test with a quarterly tabletop and an annual full exercise. Emergency cycle: report, assess, contain, respond, recover, document. Critical facilities should apply ISO 22301." },
          { code: "15.4", ar: "التحول الرقمي في الخدمات الناعمة", en: "Digital Transformation in Soft Services", imgFile: "soft-services-images/17-digital-roadmap.jpg", noteAr: "الرقمنة تحويل الورقي إلى رقمي، والأتمتة تنفيذ تلقائي، والتحول الرقمي إعادة تصميم العمل حول البيانات؛ ولا تبدأ بالأتمتة قبل توحيد SOP. قيّم النضج على 4 مستويات (ورقي، رقمي أساسي، متكامل، ذكي) عبر 5 أبعاد: الإجراءات، الأدوات، البيانات، المهارات، الدعم. خارطة الطريق: المرحلة 1 (0-3 أشهر) توحيد SOP وتفتيش إلكتروني ونظام تذاكر وتدريب؛ المرحلة 2 (3-6) جدولة رقمية ولوحة مؤشرات وسجل أصول؛ المرحلة 3 (6-12) تحليلات وحساسات IoT وصيانة تنبؤية. وظائف CAFM: الطلبات، الجدولة، التفتيش بالصور، الأصول، المخزون، العقود، الشكاوى. خفّف مقاومة الفرق بالإشراك المبكر والتدريب المتدرج وقدوة المدير، وخفّف المخاطر بتشغيل مزدوج ونسخ احتياطي وعقد دعم محلي. المؤشرات: الطلبات الرقمية ≥ 95%، استخدام النظام ≥ 90%، انخفاض زمن الاستجابة 30% (أهداف تدريبية).", noteEn: "Digitisation turns paper into digital, automation executes tasks automatically, and digital transformation redesigns work around data; do not automate before standardising SOPs. Assess maturity on 4 levels (paper, basic digital, integrated, intelligent) across 5 dimensions: procedures, tools, data, skills, support. Roadmap: phase 1 (0-3 months) SOP standardisation, e-inspection, ticketing, training; phase 2 (3-6) digital scheduling, dashboard, asset register; phase 3 (6-12) analytics, IoT sensors, predictive maintenance. CAFM functions: requests, scheduling, photo inspections, assets, inventory, contracts, complaints. Reduce resistance with early involvement, staged training and manager role-modelling; reduce risk with dual running, backups and local support. KPIs: digital requests 95% or more, system usage 90% or more, response time down 30% (training targets)." },
          { code: "15.5", ar: "القيادة وإدارة الفرق", en: "Leadership & Team Management", imgFile: "soft-services-images/17-leadership-cycle.jpg", noteAr: "الإدارة تنفذ بشكل صحيح والقيادة تفعل الصحيح، والمشرف الناجح يحتاج الاثنين. اختر النمط حسب الموقف: توجيهي للطوارئ والعمالة الجديدة، مشارك لتحسين الجداول، مفوّض للمشرف الخبير، تحويلي للتغيير الرقمي، خدمي لفريق محبط. دورة الأداء: تخطيط ببطاقة مهمة (المهمة، المعيار، الوقت، الموارد، السلوك)، متابعة بجولة ميدانية واجتماع قصير قبل الوردية، تقييم موثق (مثال أوزان: الجودة 40%، الإجراءات 20%، السلامة 15%، التعاون 15%، المبادرة 10%)، ثم خطة تطوير فردية. إدارة النزاع في 5 خطوات: استماع، تحديد السبب الجذري، حلول، اتفاق مكتوب، متابعة. ابنِ الثقافة بالتقدير العلني والأمان النفسي والتدريب. قِس: الدوران ≤ 10%، الغياب ≤ 5%، الالتزام بالإجراءات ≥ 95%، رضا الفريق ≥ 4/5. الأوزان والأهداف تدريبية وتُحدد محلياً.", noteEn: "Management does things right and leadership does the right things; a good supervisor needs both. Pick the style by situation: directive for emergencies and new staff, participative for improving rosters, delegative for an expert supervisor, transformational for digital change, servant for a discouraged team. Performance cycle: plan with a task card (task, standard, time, resources, behaviour), monitor with field rounds and a short pre-shift briefing, evaluate with documented criteria (example weights: quality 40%, procedures 20%, safety 15%, teamwork 15%, initiative 10%), then an individual development plan. Conflict handling in 5 steps: listen, find the root cause, options, written agreement, follow-up. Build culture through public recognition, psychological safety and training. Measure: turnover 10% or less, absence 5% or less, SOP compliance 95% or more, team satisfaction 4/5 or more. Weights and targets are illustrative and set locally." }
        ]
      }
    ];

    // ===== Saved-progress migration (previous numbering -> current numbering) =====
    // Current numbering: Hard 1-7 (HVAC, Electrical, Water & Plumbing [incl. RO and Pools], Fire, Elevators, Civil, BMS), Soft 8-14, Integrated 15.
    // "v2" numbering was the previous one: Hard 1-9 (RO = 8, Pool = 9), Soft 10-16, Integrated 17.
    // محتوى إضافي للخدمات الناعمة (الموديولات 8–14)
    Object.entries({"8": [["إجراء التشغيل القياسي (SOP)", "Cleaning SOP", "<ol><li>صنّف المناطق حسب الخطورة</li><li>جهّز اللوحات التحذيرية ومعدات الوقاية</li><li>اختر المادة حسب السطح وبطاقة SDS</li><li>نظّف من الأقل تلوثاً إلى الأكثر، ثم طهّر مع احترام زمن التلامس</li><li>افحص ووثّق وأغلق الملاحظات</li></ol>", "Plan, check safety, execute to the approved procedure, verify and record."], ["مؤشرات الأداء وطريقة حسابها", "Cleaning KPIs", "<ol><li>نسبة اجتياز التفتيش = النقاط المحققة ÷ النقاط المنطبقة × 100</li><li>تكلفة المتر² = تكلفة الخدمة ÷ المساحة المخدومة</li><li>الإنتاجية = المساحة المنظفة ÷ ساعات العمل</li></ol><p>المستهدفات يحددها العقد وتقييم المخاطر.</p>", "Key measure: Inspection pass rate. Targets follow the contract and risk assessment."], ["دراسة حالة وسؤال تطبيقي", "Cleaning Case Study", "<p>مبنى إداري ترد منه شكاوى متكررة عن دورات المياه. التفتيش: 45 بنداً، منها 5 لا تنطبق، و34 مطابقة.</p><details><summary>ما نتيجة التفتيش؟ وما أول إجراء؟</summary><p>34 ÷ (45 − 5) = 85%. حلّل البنود الستة غير المطابقة وسببها الجذري (تكرار الزيارة، المستلزمات، التدريب) وحدّد مسؤولاً وموعداً.</p></details>", "Worked example (Inspection pass rate): 34 passed of 40 applicable items = 85%."]], "9": [["إجراء التشغيل القياسي (SOP)", "Guarding SOP", "<ol><li>استلم الوردية وراجع التعليمات والسجلات</li><li>افحص أجهزة الاتصال ونقاط الحراسة</li><li>تحقق من الهوية والتصريح وفق السياسة</li><li>نفّذ الدوريات بمسارات وأوقات متغيرة وسجّلها</li><li>عند الحادث: أمّن الأشخاص، أبلغ وصعّد، احفظ الأدلة، اكتب التقرير</li></ol>", "Plan, check safety, execute to the approved procedure, verify and record."], ["مؤشرات الأداء وطريقة حسابها", "Guarding KPIs", "<ol><li>الالتزام بالدوريات = المنفذة ÷ المخططة × 100</li><li>تغطية النقاط = ساعات التغطية الفعلية ÷ المطلوبة × 100</li><li>زمن الاستجابة = وقت الوصول − وقت البلاغ</li></ol><p>المستهدفات يحددها العقد وتقييم المخاطر.</p>", "Key measure: Patrol compliance. Targets follow the contract and risk assessment."], ["دراسة حالة وسؤال تطبيقي", "Guarding Case Study", "<p>خُطط لـ48 دورية خلال يوم ونُفذت 44، والدوريات الفائتة كلها وقت تبديل الوردية.</p><details><summary>ما نسبة الالتزام؟ وكيف تعالج الفجوة؟</summary><p>44 ÷ 48 = 91.7%. عدّل جدول التسليم ليتداخل الحراس، وعيّن مسؤول الدورية أثناء التبديل.</p></details>", "Worked example (Patrol compliance): 44 of 48 patrols = 91.7%."]], "10": [["إجراء التشغيل القياسي (SOP)", "Landscaping SOP", "<ol><li>افحص الموقع والنباتات وشبكة الري</li><li>حدّد المعالجة وفق خطة زراعية</li><li>اعزل مصدر المياه قبل الإصلاح</li><li>نفّذ الري والتقليم والتسميد بمختصين ومعدات وقاية</li><li>أعد الفحص وسجّل الاستهلاك</li></ol>", "Plan, check safety, execute to the approved procedure, verify and record."], ["مؤشرات الأداء وطريقة حسابها", "Landscaping KPIs", "<ol><li>نسبة بقاء النباتات = الحية ÷ المزروعة × 100</li><li>كثافة الاستهلاك = م³ المياه ÷ المساحة المروية</li><li>جاهزية الري = المناطق العاملة ÷ إجمالي المناطق × 100</li></ol><p>المستهدفات يحددها العقد وتقييم المخاطر.</p>", "Key measure: Plant survival rate. Targets follow the contract and risk assessment."], ["دراسة حالة وسؤال تطبيقي", "Landscaping Case Study", "<p>زُرعت 200 شتلة وبقي منها 188، مع ارتفاع فاتورة المياه.</p><details><summary>ما نسبة البقاء؟ وما الذي تفحصه؟</summary><p>188 ÷ 200 = 94%. افحص التسربات وتوقيت المؤقتات (الري ليلاً أو فجراً) والرشاشات التالفة، وقارن قراءة العداد بخط الأساس.</p></details>", "Worked example (Plant survival rate): 188 of 200 plants = 94%."]], "11": [["إجراء التشغيل القياسي (SOP)", "Pest control SOP", "<ol><li>استلم البلاغ وحدّد الموقع والأعراض</li><li>فتّش وحدّد الآفة ومستوى النشاط</li><li>طبّق الوقاية أولاً: النفايات والرطوبة وسد الفتحات</li><li>المعالجة الكيميائية بخطة من جهة مرخصة، مع الالتزام بالملصق وSDS وفترة إعادة الدخول</li><li>تحقق من الفاعلية ثم أغلق البلاغ</li></ol>", "Plan, check safety, execute to the approved procedure, verify and record."], ["مؤشرات الأداء وطريقة حسابها", "Pest control KPIs", "<ol><li>تكرار البلاغات = المتكررة ÷ إجمالي البلاغات × 100</li><li>الالتزام بالزيارات = المنفذة ÷ المجدولة × 100</li><li>زمن الإغلاق = من استلام البلاغ حتى التحقق</li></ol><p>المستهدفات يحددها العقد وتقييم المخاطر.</p>", "Key measure: Repeat-report rate. Targets follow the contract and risk assessment."], ["دراسة حالة وسؤال تطبيقي", "Pest control Case Study", "<p>12 بلاغاً خلال شهر، منها 4 متكررة من منطقة المطبخ.</p><details><summary>ما معدل التكرار؟ وهل الحل زيادة الرش؟</summary><p>4 ÷ 12 = 33%. لا؛ ابحث عن مصدر الغذاء والماء والمأوى، وأصلح التسربات وسد الفتحات قبل أي معالجة.</p></details>", "Worked example (Repeat-report rate): 4 repeats of 12 reports = 33%."]], "12": [["إجراء التشغيل القياسي (SOP)", "Catering SOP", "<ol><li>اعتمد الطلب والعدد ومتطلبات الحساسية</li><li>افحص الاستلام: الحرارة والتغليف والصلاحية</li><li>خزّن المبرد عند 5°م أو أقل واحفظ الساخن عند 60°م أو أعلى، وراجع اشتراطات الهيئة العامة للغذاء والدواء</li><li>افصل الخام عن الجاهز وعرّف مسببات الحساسية</li><li>سجّل الحرارة وتخلص من المتبقيات ووثّق</li></ol>", "Plan, check safety, execute to the approved procedure, verify and record."], ["مؤشرات الأداء وطريقة حسابها", "Catering KPIs", "<ol><li>الهدر = وزن المهدر ÷ وزن المجهز × 100</li><li>الالتزام الحراري = القراءات المطابقة ÷ إجمالي القراءات × 100</li><li>تكلفة الوجبة = التكلفة الكلية ÷ عدد الوجبات</li></ol><p>المستهدفات يحددها العقد وتقييم المخاطر.</p>", "Key measure: Food waste rate. Targets follow the contract and risk assessment."], ["دراسة حالة وسؤال تطبيقي", "Catering Case Study", "<p>فعالية جُهز لها 150 كجم من الطعام وأُهدر 18 كجم.</p><details><summary>ما نسبة الهدر؟ وكيف تخفضها؟</summary><p>18 ÷ 150 = 12%. أكّد الحضور قبل الفعالية، وقدّم على دفعات، وقارن الاستهلاك الفعلي بالمخطط.</p></details>", "Worked example (Food waste rate): 18 kg of 150 kg = 12%."]], "13": [["إجراء التشغيل القياسي (SOP)", "Reception SOP", "<ol><li>استلم الوردية وراجع الحجوزات والتنبيهات</li><li>رحّب بالزائر وتحقق وفق السياسة</li><li>أبلغ المستضيف واعتمد الزيارة</li><li>أصدر البطاقة وقدّم الإرشاد وتعليمات السلامة</li><li>سجّل المغادرة واسترد البطاقة واحمِ البيانات</li></ol>", "Plan, check safety, execute to the approved procedure, verify and record."], ["مؤشرات الأداء وطريقة حسابها", "Reception KPIs", "<ol><li>متوسط الانتظار = مجموع دقائق الانتظار ÷ عدد الزوار</li><li>دقة التسجيل = السجلات الصحيحة ÷ الإجمالي × 100</li><li>زمن معالجة الشكوى = الإغلاق − الاستلام</li></ol><p>المستهدفات يحددها العقد وتقييم المخاطر.</p>", "Key measure: Average waiting time. Targets follow the contract and risk assessment."], ["دراسة حالة وسؤال تطبيقي", "Reception Case Study", "<p>انتظر 60 زائراً ما مجموعه 180 دقيقة، ويتكدسون بين 8 و9 صباحاً.</p><details><summary>ما متوسط الانتظار؟ وما الحل؟</summary><p>180 ÷ 60 = 3 دقائق. استخدم التسجيل المسبق وموظفاً إضافياً وقت الذروة، وراقب أطول انتظار لا المتوسط وحده.</p></details>", "Worked example (Average waiting time): 180 minutes / 60 visitors = 3 min."]], "14": [["إجراء التشغيل القياسي (SOP)", "Parking SOP", "<ol><li>افحص البوابات والإضاءة واللوحات قبل التشغيل</li><li>فعّل خطة التوجيه حسب الإشغال</li><li>تحقق من التصاريح واحمِ المواقف المخصصة</li><li>عند التعطل: شغّل الخطة اليدوية المعتمدة</li><li>أمّن موقع الحادث وأبلغ، ثم طابق بيانات الإشغال</li></ol>", "Plan, check safety, execute to the approved procedure, verify and record."], ["مؤشرات الأداء وطريقة حسابها", "Parking KPIs", "<ol><li>الإشغال = المشغولة ÷ المتاحة × 100</li><li>توافر النظام = ساعات العمل ÷ الساعات المطلوبة × 100</li><li>معدل الدوران = عدد المركبات ÷ عدد المواقف</li></ol><p>المستهدفات يحددها العقد وتقييم المخاطر.</p>", "Key measure: Occupancy rate. Targets follow the contract and risk assessment."], ["دراسة حالة وسؤال تطبيقي", "Parking Case Study", "<p>سعة 300 موقف، المشغول وقت الذروة 270، مع وقوف عشوائي عند المدخل.</p><details><summary>ما الإشغال؟ وما الإجراء؟</summary><p>270 ÷ 300 = 90%. وجّه إلى مناطق بديلة مبكراً، وأضف لوحات إشغال، وأبقِ مسارات الطوارئ ومواقف ذوي الإعاقة خالية.</p></details>", "Worked example (Occupancy rate): 270 of 300 bays = 90%."]]}).forEach(([id, list]) => {
      const mod = MODULES.find(m => m.id === Number(id));
      list.forEach(([ar, en, noteAr, noteEn]) => mod.lessons.push({ code: id + "." + (mod.lessons.length + 1), ar, en, noteAr, noteEn }));
    });
    // شرح مصور وملفات فحص للموديولات 8–14
    Object.entries({"8": ["شرح مصور وقائمة فحص وإجراءات", "Illustrated Guide & Checklist", "<p>التنظيف يزيل الأوساخ، والتطهير يقلل الميكروبات على سطح نظيف. تُحدد الطريقة والتكرار حسب خطورة المنطقة وكثافة استخدامها.</p><svg viewBox=\"0 0 320 292\" style=\"width:100%;max-width:420px;display:block;margin:10px auto\" role=\"img\" aria-label=\"مخطط الإجراءات\" direction=\"rtl\"><rect x=\"10\" y=\"0\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"19\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">1. تصنيف المناطق</text><text x=\"160\" y=\"36\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: خطة النظافة</text><path d=\"M160 45v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"60\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"79\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">2. تجهيز السلامة</text><text x=\"160\" y=\"96\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل معدات الوقاية</text><path d=\"M160 105v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"120\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"139\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">3. اختيار المادة</text><text x=\"160\" y=\"156\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: SDS</text><path d=\"M160 165v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"180\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"199\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">4. التنظيف ثم التطهير</text><text x=\"160\" y=\"216\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل الزيارة</text><path d=\"M160 225v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"240\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"259\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">5. التفتيش والإغلاق</text><text x=\"160\" y=\"276\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: تقرير التفتيش</text></svg><table style=\"width:100%;border-collapse:collapse\"><tr><th>بند الفحص</th><th>معيار القبول</th></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> لوحة أرضية مبللة</label></td><td style=\"padding:4px;border:1px solid #8886\">موضوعة قبل البدء</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> عبوات الكيماويات</label></td><td style=\"padding:4px;border:1px solid #8886\">عليها ملصق واضح</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> أقمشة التنظيف</label></td><td style=\"padding:4px;border:1px solid #8886\">مرمزة بالألوان</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> دورات المياه</label></td><td style=\"padding:4px;border:1px solid #8886\">نظيفة ومزودة بالمستلزمات</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> أسطح اللمس</label></td><td style=\"padding:4px;border:1px solid #8886\">مطهرة حسب الجدول</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> الحاويات</label></td><td style=\"padding:4px;border:1px solid #8886\">غير ممتلئة</td></tr></table><p><a class=\"topic-file-link\" download=\"checklist-module-8.xlsx\" href=\"data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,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\">📥 تحميل قائمة الفحص والإجراءات (Excel)</a></p>", "Illustrated procedure, checklist and Excel download (Arabic)."], "9": ["شرح مصور وقائمة فحص وإجراءات", "Illustrated Guide & Checklist", "<p>الأمن منظومة ردع وكشف وتأخير واستجابة. يبدأ بتقييم المخاطر، ومنه تُحدد نقاط الحراسة ومسارات الدوريات.</p><svg viewBox=\"0 0 320 292\" style=\"width:100%;max-width:420px;display:block;margin:10px auto\" role=\"img\" aria-label=\"مخطط الإجراءات\" direction=\"rtl\"><rect x=\"10\" y=\"0\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"19\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">1. استلام الوردية</text><text x=\"160\" y=\"36\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل التسليم</text><path d=\"M160 45v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"60\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"79\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">2. فحص الأجهزة</text><text x=\"160\" y=\"96\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل العهدة</text><path d=\"M160 105v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"120\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"139\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">3. التحقق من الهوية</text><text x=\"160\" y=\"156\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل الزوار</text><path d=\"M160 165v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"180\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"199\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">4. تنفيذ الدوريات</text><text x=\"160\" y=\"216\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل الدوريات</text><path d=\"M160 225v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"240\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"259\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">5. الحوادث والتصعيد</text><text x=\"160\" y=\"276\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: تقرير الحادث</text></svg><table style=\"width:100%;border-collapse:collapse\"><tr><th>بند الفحص</th><th>معيار القبول</th></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> تعليمات الموقع</label></td><td style=\"padding:4px;border:1px solid #8886\">محدثة ومتاحة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> أجهزة الاتصال</label></td><td style=\"padding:4px;border:1px solid #8886\">تعمل ومشحونة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> المفاتيح</label></td><td style=\"padding:4px;border:1px solid #8886\">مسجلة ومطابقة للعهدة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> الكاميرات</label></td><td style=\"padding:4px;border:1px solid #8886\">تعمل والتوقيت صحيح</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> مخارج الطوارئ</label></td><td style=\"padding:4px;border:1px solid #8886\">خالية من العوائق</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> بطاقات الزوار</label></td><td style=\"padding:4px;border:1px solid #8886\">مستردة ومطابقة</td></tr></table><p><a class=\"topic-file-link\" download=\"checklist-module-9.xlsx\" href=\"data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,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\">📥 تحميل قائمة الفحص والإجراءات (Excel)</a></p>", "Illustrated procedure, checklist and Excel download (Arabic)."], "10": ["شرح مصور وقائمة فحص وإجراءات", "Illustrated Guide & Checklist", "<p>تعتمد العناية على ملاءمة النبات للمناخ وجودة التربة وكفاءة الري. في المناخ الحار يُفضل الري فجراً أو ليلاً.</p><svg viewBox=\"0 0 320 292\" style=\"width:100%;max-width:420px;display:block;margin:10px auto\" role=\"img\" aria-label=\"مخطط الإجراءات\" direction=\"rtl\"><rect x=\"10\" y=\"0\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"19\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">1. فحص الموقع</text><text x=\"160\" y=\"36\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: تقرير الفحص</text><path d=\"M160 45v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"60\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"79\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">2. خطة المعالجة</text><text x=\"160\" y=\"96\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: الخطة الزراعية</text><path d=\"M160 105v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"120\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"139\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">3. عزل مصدر المياه</text><text x=\"160\" y=\"156\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: أمر العمل</text><path d=\"M160 165v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"180\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"199\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">4. الري والتقليم</text><text x=\"160\" y=\"216\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل الأعمال</text><path d=\"M160 225v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"240\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"259\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">5. إعادة الفحص</text><text x=\"160\" y=\"276\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: قراءة العداد</text></svg><table style=\"width:100%;border-collapse:collapse\"><tr><th>بند الفحص</th><th>معيار القبول</th></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> الرشاشات والتنقيط</label></td><td style=\"padding:4px;border:1px solid #8886\">لا تسرب ولا انسداد</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> مؤقت الري</label></td><td style=\"padding:4px;border:1px solid #8886\">مضبوط حسب الموسم</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> النباتات</label></td><td style=\"padding:4px;border:1px solid #8886\">خالية من الذبول والإصابة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> الممرات</label></td><td style=\"padding:4px;border:1px solid #8886\">خالية من المياه والمخلفات</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> الأشجار</label></td><td style=\"padding:4px;border:1px solid #8886\">لا أغصان متدلية خطرة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> المعدات</label></td><td style=\"padding:4px;border:1px solid #8886\">الواقيات سليمة</td></tr></table><p><a class=\"topic-file-link\" download=\"checklist-module-10.xlsx\" href=\"data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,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\">📥 تحميل قائمة الفحص والإجراءات (Excel)</a></p>", "Illustrated procedure, checklist and Excel download (Arabic)."], "11": ["شرح مصور وقائمة فحص وإجراءات", "Illustrated Guide & Checklist", "<p>المكافحة المتكاملة IPM تقدم الوقاية على المبيد: امنع الغذاء والماء والمأوى ونقاط الدخول، ثم عالج عند الحاجة وتحقق.</p><svg viewBox=\"0 0 320 292\" style=\"width:100%;max-width:420px;display:block;margin:10px auto\" role=\"img\" aria-label=\"مخطط الإجراءات\" direction=\"rtl\"><rect x=\"10\" y=\"0\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"19\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">1. استلام البلاغ</text><text x=\"160\" y=\"36\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل البلاغات</text><path d=\"M160 45v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"60\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"79\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">2. التفتيش</text><text x=\"160\" y=\"96\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: خريطة النقاط</text><path d=\"M160 105v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"120\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"139\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">3. الوقاية أولاً</text><text x=\"160\" y=\"156\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: إجراء تصحيحي</text><path d=\"M160 165v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"180\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"199\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">4. معالجة مرخصة</text><text x=\"160\" y=\"216\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: SDS وترخيص</text><path d=\"M160 225v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"240\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"259\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">5. التحقق والإغلاق</text><text x=\"160\" y=\"276\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: تقرير المتابعة</text></svg><table style=\"width:100%;border-collapse:collapse\"><tr><th>بند الفحص</th><th>معيار القبول</th></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> فتحات الدخول</label></td><td style=\"padding:4px;border:1px solid #8886\">مسدودة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> المصائد</label></td><td style=\"padding:4px;border:1px solid #8886\">مرقمة ومطابقة للخريطة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> النفايات</label></td><td style=\"padding:4px;border:1px solid #8886\">مغلقة وترحل بانتظام</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> التسربات والرطوبة</label></td><td style=\"padding:4px;border:1px solid #8886\">لا توجد</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> المبيدات</label></td><td style=\"padding:4px;border:1px solid #8886\">مخزنة ومقفلة بملصقاتها</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> إشعار الشاغلين</label></td><td style=\"padding:4px;border:1px solid #8886\">مرسل قبل المعالجة</td></tr></table><p><a class=\"topic-file-link\" download=\"checklist-module-11.xlsx\" href=\"data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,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\">📥 تحميل قائمة الفحص والإجراءات (Excel)</a></p>", "Illustrated procedure, checklist and Excel download (Arabic)."], "12": ["شرح مصور وقائمة فحص وإجراءات", "Illustrated Guide & Checklist", "<p>سلامة الغذاء تقوم على ضبط الحرارة والوقت والنظافة الشخصية ومنع التلوث المتبادل، وفق مبادئ HACCP.</p><svg viewBox=\"0 0 320 292\" style=\"width:100%;max-width:420px;display:block;margin:10px auto\" role=\"img\" aria-label=\"مخطط الإجراءات\" direction=\"rtl\"><rect x=\"10\" y=\"0\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"19\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">1. اعتماد الطلب</text><text x=\"160\" y=\"36\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: نموذج الطلب</text><path d=\"M160 45v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"60\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"79\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">2. فحص الاستلام</text><text x=\"160\" y=\"96\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل الاستلام</text><path d=\"M160 105v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"120\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"139\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">3. التخزين</text><text x=\"160\" y=\"156\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل الحرارة</text><path d=\"M160 165v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"180\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"199\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">4. التحضير والتقديم</text><text x=\"160\" y=\"216\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل الخدمة</text><path d=\"M160 225v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"240\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"259\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">5. التنظيف والتوثيق</text><text x=\"160\" y=\"276\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل الهدر</text></svg><table style=\"width:100%;border-collapse:collapse\"><tr><th>بند الفحص</th><th>معيار القبول</th></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> المبرد</label></td><td style=\"padding:4px;border:1px solid #8886\">5°م أو أقل</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> الساخن</label></td><td style=\"padding:4px;border:1px solid #8886\">60°م أو أعلى</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> الصلاحية</label></td><td style=\"padding:4px;border:1px solid #8886\">سارية وبنظام FIFO</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> الخام والجاهز</label></td><td style=\"padding:4px;border:1px solid #8886\">مفصولان</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> العاملون</label></td><td style=\"padding:4px;border:1px solid #8886\">قفازات وغطاء رأس وشهادة صحية</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> مسببات الحساسية</label></td><td style=\"padding:4px;border:1px solid #8886\">معرفة بوضوح</td></tr></table><p><a class=\"topic-file-link\" download=\"checklist-module-12.xlsx\" href=\"data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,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\">📥 تحميل قائمة الفحص والإجراءات (Excel)</a></p>", "Illustrated procedure, checklist and Excel download (Arabic)."], "13": ["شرح مصور وقائمة فحص وإجراءات", "Illustrated Guide & Checklist", "<p>الاستقبال أول نقطة تلامس: ترحيب وتحقق وتوجيه، مع حماية بيانات الزوار ومتابعة الشكوى حتى إغلاقها.</p><svg viewBox=\"0 0 320 292\" style=\"width:100%;max-width:420px;display:block;margin:10px auto\" role=\"img\" aria-label=\"مخطط الإجراءات\" direction=\"rtl\"><rect x=\"10\" y=\"0\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"19\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">1. استلام الوردية</text><text x=\"160\" y=\"36\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل التسليم</text><path d=\"M160 45v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"60\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"79\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">2. استقبال وتحقق</text><text x=\"160\" y=\"96\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل الزوار</text><path d=\"M160 105v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"120\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"139\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">3. إبلاغ المستضيف</text><text x=\"160\" y=\"156\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: اعتماد الزيارة</text><path d=\"M160 165v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"180\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"199\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">4. البطاقة والإرشاد</text><text x=\"160\" y=\"216\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل البطاقات</text><path d=\"M160 225v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"240\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"259\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">5. المغادرة</text><text x=\"160\" y=\"276\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: وقت الخروج</text></svg><table style=\"width:100%;border-collapse:collapse\"><tr><th>بند الفحص</th><th>معيار القبول</th></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> مكتب الاستقبال</label></td><td style=\"padding:4px;border:1px solid #8886\">مرتب وخال من البيانات المكشوفة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> المظهر</label></td><td style=\"padding:4px;border:1px solid #8886\">زي وبطاقة تعريف</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> الحجوزات</label></td><td style=\"padding:4px;border:1px solid #8886\">مراجعة لليوم</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> الأنظمة والهاتف</label></td><td style=\"padding:4px;border:1px solid #8886\">تعمل</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> الطرود</label></td><td style=\"padding:4px;border:1px solid #8886\">مسجلة بالمستلم والوقت</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> مسار ذوي الإعاقة</label></td><td style=\"padding:4px;border:1px solid #8886\">متاح</td></tr></table><p><a class=\"topic-file-link\" download=\"checklist-module-13.xlsx\" href=\"data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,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\">📥 تحميل قائمة الفحص والإجراءات (Excel)</a></p>", "Illustrated procedure, checklist and Excel download (Arabic)."], "14": ["شرح مصور وقائمة فحص وإجراءات", "Illustrated Guide & Checklist", "<p>إدارة المواقف توازن بين السعة والانسيابية والسلامة: تخصيص واضح، وفصل المشاة عن المركبات، وخطة بديلة عند التعطل.</p><svg viewBox=\"0 0 320 292\" style=\"width:100%;max-width:420px;display:block;margin:10px auto\" role=\"img\" aria-label=\"مخطط الإجراءات\" direction=\"rtl\"><rect x=\"10\" y=\"0\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"19\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">1. فحص قبل التشغيل</text><text x=\"160\" y=\"36\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: قائمة الفتح</text><path d=\"M160 45v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"60\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"79\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">2. توجيه الإشغال</text><text x=\"160\" y=\"96\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل الإشغال</text><path d=\"M160 105v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"120\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"139\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">3. التحقق من التصاريح</text><text x=\"160\" y=\"156\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل الدخول</text><path d=\"M160 165v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"180\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"199\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">4. التشغيل اليدوي</text><text x=\"160\" y=\"216\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: سجل الأعطال</text><path d=\"M160 225v12m-5-5 5 5 5-5\" stroke=\"#0f766e\" stroke-width=\"2\" fill=\"none\"/><rect x=\"10\" y=\"240\" width=\"300\" height=\"44\" rx=\"8\" fill=\"#0f766e\"/><text x=\"160\" y=\"259\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"14\" font-weight=\"700\">5. الحوادث والمطابقة</text><text x=\"160\" y=\"276\" text-anchor=\"middle\" fill=\"#ccfbf1\" font-size=\"11\">السجل: التقرير اليومي</text></svg><table style=\"width:100%;border-collapse:collapse\"><tr><th>بند الفحص</th><th>معيار القبول</th></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> البوابات</label></td><td style=\"padding:4px;border:1px solid #8886\">تعمل مع فتح يدوي متاح</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> الإنارة</label></td><td style=\"padding:4px;border:1px solid #8886\">لا وحدات معطلة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> اللوحات والأسهم</label></td><td style=\"padding:4px;border:1px solid #8886\">واضحة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> التهوية</label></td><td style=\"padding:4px;border:1px solid #8886\">تعمل في المواقف المغلقة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> مواقف ذوي الإعاقة</label></td><td style=\"padding:4px;border:1px solid #8886\">خالية للمستحقين</td></tr><tr><td style=\"padding:4px;border:1px solid #8886\"><label><input type=\"checkbox\"> طفايات الحريق</label></td><td style=\"padding:4px;border:1px solid #8886\">في مكانها وصالحة</td></tr></table><p><a class=\"topic-file-link\" download=\"checklist-module-14.xlsx\" href=\"data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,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\">📥 تحميل قائمة الفحص والإجراءات (Excel)</a></p>", "Illustrated procedure, checklist and Excel download (Arabic)."]}).forEach(([id, [ar, en, noteAr, noteEn]]) => {
      const mod = MODULES.find(m => m.id === Number(id));
      mod.lessons.push({ code: id + "." + (mod.lessons.length + 1), ar, en, noteAr, noteEn });
    });
    // التطبيق الميداني للموديولات 8–14
    Object.entries({"8": "<h4>برنامج يوم العمل (نموذج)</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الوقت</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المهمة</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">06:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">استلام وتوزيع المهام حسب المناطق</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">07:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">إنهاء المداخل والمكاتب قبل الدوام</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">10:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">جولات دورات المياه والمناطق المزدحمة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">14:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تفتيش المشرف وإعادة التعبئة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">17:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">التنظيف العميق المجدول والتسليم</td></tr></table><h4>التكرارات</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الدورية</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الأعمال</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">يومي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المداخل ودورات المياه وسلال المهملات</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">أسبوعي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">غسيل الأرضيات والزجاج الداخلي</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">شهري</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">التنظيف العميق للسجاد وخزائن المواد</td></tr></table><h4>مشكلات الموقع وحلولها</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المشكلة</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">السبب المحتمل</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الإجراء</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">روائح في دورات المياه</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">انسداد أو جفاف مصيدة الصرف</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">أبلغ الصيانة واملأ المصيدة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">بقع وخدوش بالأرضيات</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مادة أو قرص غير مناسب</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">راجع تعليمات مصنع السطح</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">نقص المستلزمات</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">لا يوجد حد إعادة طلب</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">حدد حداً أدنى لكل مخزن</td></tr></table><h4>تحقق المشرف</h4><p>طابق 5 مناطق عشوائية مع سجل الزيارة، وتأكد من التخفيف الصحيح للمواد.</p>", "9": "<h4>برنامج يوم العمل (نموذج)</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الوقت</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المهمة</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">06:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تسليم الوردية والعهدة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">07:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تعزيز المدخل وقت الذروة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">11:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">دورية على المخارج والمناطق الحرجة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">18:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">إغلاق المكاتب وفحص الأبواب</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">22:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">دوريات ليلية بأوقات متغيرة</td></tr></table><h4>التكرارات</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الدورية</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الأعمال</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">يومي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">جولة محيطية وفحص المخارج</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">أسبوعي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">اختبار تسجيل الكاميرات وأجهزة الإنذار بالتنسيق</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">شهري</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مراجعة صلاحيات الدخول والمفاتيح</td></tr></table><h4>مشكلات الموقع وحلولها</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المشكلة</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">السبب المحتمل</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الإجراء</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">دخول خلف موظف مصرح</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">ضعف الوعي عند البوابة</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مرور ببطاقة لكل شخص ومتابعة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">كاميرا لا تسجل</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">لا يوجد فحص للتسجيل</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">استرجع مقطعاً عشوائياً يومياً</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">نقص حارس</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">غياب بلا بديل</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">قائمة احتياط وزمن تغطية بالعقد</td></tr></table><h4>تحقق المشرف</h4><p>نفّذ زيارة غير معلنة واسأل الحارس عن إجراء الطوارئ لنقطته.</p>", "10": "<h4>برنامج يوم العمل (نموذج)</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الوقت</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المهمة</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">05:30</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">فحص الري والمسطحات</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">07:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">إزالة المخلفات قبل وصول المستخدمين</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">08:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">التقليم والقص حسب الخطة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">11:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">إيقاف الأعمال المجهدة وقت الحر</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">16:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">متابعة المياه وتسجيل العداد</td></tr></table><h4>التكرارات</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الدورية</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الأعمال</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">يومي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">فحص الذبول والتسربات والنظافة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">أسبوعي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">قص المسطحات وتنظيف المنقطات</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">شهري</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">التسميد وفحص التربة ومراجعة برنامج المؤقت</td></tr></table><h4>مشكلات الموقع وحلولها</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المشكلة</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">السبب المحتمل</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الإجراء</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">اصفرار النباتات</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">زيادة أو نقص ري أو عناصر</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">افحص رطوبة التربة قبل تغيير البرنامج</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">برك مياه</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">رشاش مكسور أو ضغط مرتفع</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">أصلح واضبط الضغط</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">ارتفاع الاستهلاك</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تسرب خفي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">قراءة العداد والمحابس مغلقة</td></tr></table><h4>تحقق المشرف</h4><p>قارن قراءة المياه بالأسبوع السابق، وتأكد من التزام ساعات حظر العمل تحت الشمس المعتمدة.</p>", "11": "<h4>برنامج يوم العمل (نموذج)</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الوقت</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المهمة</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">07:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مراجعة بلاغات اليوم السابق</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">08:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تفتيش المطابخ والمخازن والنفايات</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">10:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">فحص المصائد وتسجيل النشاط</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">13:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">إغلاق الفتحات مع الصيانة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">بعد الدوام</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المعالجة المعتمدة عند الحاجة</td></tr></table><h4>التكرارات</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الدورية</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الأعمال</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">يومي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مراقبة المطابخ وغرف النفايات</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">أسبوعي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">قراءة المصائد وتحديث الخريطة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">شهري</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تحليل الاتجاه واجتماع المقاول</td></tr></table><h4>مشكلات الموقع وحلولها</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المشكلة</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">السبب المحتمل</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الإجراء</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">عودة الصراصير</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">معالجة دون إزالة المأوى</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">سد الشقوق وتنظيف خلف المعدات</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">قوارض في المخزن</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">أبواب غير محكمة وتخزين أرضي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">أحكم الأبواب وارفع البضائع</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مصائد مفقودة</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">لا ترقيم</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">رقّمها وثبّت مواقعها</td></tr></table><h4>تحقق المشرف</h4><p>طابق ترقيم المصائد مع الخريطة، واطلب رخصة الفني وSDS لكل مادة.</p>", "12": "<h4>برنامج يوم العمل (نموذج)</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الوقت</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المهمة</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">06:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">فحص النظافة وحرارة الثلاجات</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">07:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">استلام التوريدات</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">09:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">ضيافة الاجتماعات حسب الحجوزات</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">12:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">خدمة الغداء ومراقبة الحرارة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">15:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">التنظيف وحصر الهدر والمخزون</td></tr></table><h4>التكرارات</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الدورية</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الأعمال</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">يومي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">سجل الحرارة والصلاحية</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">أسبوعي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">جرد المخزون والتنظيف العميق</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">شهري</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مراجعة المورد والشكاوى والشهادات الصحية</td></tr></table><h4>مشكلات الموقع وحلولها</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المشكلة</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">السبب المحتمل</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الإجراء</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">طعام بارد عند التقديم</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">طول الانتظار</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">دفعات صغيرة وحافظات حرارية</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">انتهاء صلاحية بالمخزن</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">عدم تطبيق FIFO</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">ملصق تاريخ ومراجعة أسبوعية</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">نقص ضيافة قاعة</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">حجز متأخر</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مهلة طلب محددة وقائمة تأكيد</td></tr></table><h4>تحقق المشرف</h4><p>راجع سجل الحرارة بقياس فعلي، ولا تعتمد على الخانات المعبأة فقط.</p>", "13": "<h4>برنامج يوم العمل (نموذج)</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الوقت</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المهمة</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">07:30</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مراجعة الحجوزات وكبار الزوار</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">08:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تغطية الذروة وتسجيل الزوار</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">11:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">متابعة الطرود والبلاغات</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">14:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">متابعة الشكاوى المفتوحة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">17:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مطابقة البطاقات وتسليم الوردية</td></tr></table><h4>التكرارات</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الدورية</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الأعمال</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">يومي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مطابقة سجل الزوار والبطاقات</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">أسبوعي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تحليل الانتظار والشكاوى</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">شهري</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تحديث دليل الاتصال وتدريب المواقف الصعبة</td></tr></table><h4>مشكلات الموقع وحلولها</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المشكلة</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">السبب المحتمل</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الإجراء</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مستضيف لا يرد</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">لا يوجد بديل</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">اسم بديل لكل حجز</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">بطاقات غير مستردة</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">لا ربط بالمغادرة</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">استرداد عند البوابة وإلغاء الصلاحية</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">شكوى متكررة</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">إغلاق دون سبب جذري</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">صنف الشكاوى وعالج الأعلى تكراراً</td></tr></table><h4>تحقق المشرف</h4><p>نفّذ زيارة متسوق سري وراجع ثلاث شكاوى مغلقة مع أصحابها.</p>", "14": "<h4>برنامج يوم العمل (نموذج)</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الوقت</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المهمة</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">06:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">فحص البوابات والإنارة واللوحات</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">07:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">إدارة ذروة الدخول</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">10:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">جولة المواقف المخصصة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">16:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">إدارة ذروة الخروج</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">19:00</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تقرير الإشغال والأعطال</td></tr></table><h4>التكرارات</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الدورية</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الأعمال</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">يومي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">جولة سلامة وفحص البوابات</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">أسبوعي</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تجربة الفتح اليدوي ومراجعة التصاريح</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">شهري</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تحليل الإشغال وصيانة المعدات والدهانات</td></tr></table><h4>مشكلات الموقع وحلولها</h4><table style=\"width:100%;border-collapse:collapse;margin-bottom:10px\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المشكلة</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">السبب المحتمل</th><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الإجراء</th></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تكدس عند المدخل</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">بطء التحقق</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تسجيل مسبق ومسار للزوار</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">إشغال المواقف المخصصة</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">ضعف المتابعة</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">جولات ومخالفة وفق سياسة المنشأة</td></tr><tr><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تعطل البوابة</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">لا صيانة وقائية</td><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">خطة يدوية وعقد صيانة بزمن استجابة</td></tr></table><h4>تحقق المشرف</h4><p>راقب الذروة ميدانياً وقس طول الطابور وزمن العبور.</p>"}).forEach(([id, noteAr]) => {
      const mod = MODULES.find(m => m.id === Number(id));
      mod.lessons.push({ code: id + "." + (mod.lessons.length + 1), ar: "التطبيق الميداني: يوم العمل وحل المشكلات", en: "Field Practice: Daily Routine & Troubleshooting", noteAr, noteEn: "Sample daily routine, task frequencies, common site problems and supervisor checks (Arabic)." });
    });
    // التشغيل حسب نوع الموقع للموديولات 8–14
    Object.entries({"8": "<h4>مستشفى (24 ساعة)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تنظيف الأقسام والعيادات وتطهير أسطح اللمس</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">خدمة الزيارة والعيادات المسائية والنفايات الطبية</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">C ليلية 22–06</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الطوارئ والتنظيف النهائي للغرف والعمق</td></tr></table><h4>فندق (24 ساعة)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">غرف المغادرين والمقيمين</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">غرف الوصول المتأخر والمناطق العامة</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">C ليلية 22–06</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الردهة والمطابخ والتنظيف العميق</td></tr></table><h4>مبنى إداري (6ص–10م)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المكاتب والمداخل ودورات المياه</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">إعادة التعبئة ثم التنظيف العميق بعد الدوام</td></tr></table><h4>التناوب والتسليم</h4><p>دوّر الورديات للأمام (صباحية ثم مسائية ثم ليلية) مع راحة كافية قبل تغيير الوردية. خصص 15 دقيقة تداخل مدفوعة للتسليم: البلاغات المفتوحة، العهدة، والمناطق الحرجة، بتوقيع الطرفين.</p><h4>حساب العمالة لنقطة واحدة دائمة</h4><p>العدد = ساعات التغطية الأسبوعية ÷ ساعات عمل الفرد × معامل البدلاء. بافتراض 48 ساعة أسبوعياً ومعامل 1.15:</p><ul><li>مستشفى أو فندق: 168 ÷ 48 × 1.15 = 4.03 فرد.</li><li>إداري 7 أيام: 112 ÷ 48 × 1.15 = 2.68 فرد.</li><li>إداري 5 أيام: 80 ÷ 48 × 1.15 = 1.92 فرد.</li></ul><p>يُجبر العدد على مستوى إجمالي النقاط، مع مراعاة ساعات رمضان وتغطية الراحات.</p>", "9": "<h4>مستشفى (24 ساعة)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المداخل والعيادات وإدارة الزوار</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">ضبط مواعيد الزيارة ودعم الطوارئ</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">C ليلية 22–06</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تقييد المداخل ودوريات الأقسام الحساسة</td></tr></table><h4>فندق (24 ساعة)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">حركة المغادرة والأمتعة</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الفعاليات والوصول</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">C ليلية 22–06</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">دوريات الأدوار والمخارج دون إزعاج النزلاء</td></tr></table><h4>مبنى إداري (6ص–10م)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">التحقق من الدخول والزوار</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">دوريات الإغلاق وتسليم المبنى لنظام الإنذار</td></tr></table><h4>التناوب والتسليم</h4><p>دوّر الورديات للأمام (صباحية ثم مسائية ثم ليلية) مع راحة كافية قبل تغيير الوردية. خصص 15 دقيقة تداخل مدفوعة للتسليم: البلاغات المفتوحة، العهدة، والمناطق الحرجة، بتوقيع الطرفين.</p><h4>حساب العمالة لنقطة واحدة دائمة</h4><p>العدد = ساعات التغطية الأسبوعية ÷ ساعات عمل الفرد × معامل البدلاء. بافتراض 48 ساعة أسبوعياً ومعامل 1.15:</p><ul><li>مستشفى أو فندق: 168 ÷ 48 × 1.15 = 4.03 فرد.</li><li>إداري 7 أيام: 112 ÷ 48 × 1.15 = 2.68 فرد.</li><li>إداري 5 أيام: 80 ÷ 48 × 1.15 = 1.92 فرد.</li></ul><p>يُجبر العدد على مستوى إجمالي النقاط، مع مراعاة ساعات رمضان وتغطية الراحات.</p>", "10": "<h4>مستشفى (24 ساعة)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المداخل ومسارات المرضى دون غبار أو ضجيج</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">ري ومتابعة دون رش قرب مداخل الهواء</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">C ليلية 22–06</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مناوب للتسربات والري الآلي</td></tr></table><h4>فندق (24 ساعة)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">العناية بالواجهة قبل خروج النزلاء</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تجهيز حدائق الفعاليات</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">C ليلية 22–06</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الري الآلي وبلاغات الطوارئ</td></tr></table><h4>مبنى إداري (6ص–10م)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">التقليم والنظافة قبل ذروة الوصول</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الري المسائي والأعمال المزعجة</td></tr></table><h4>التناوب والتسليم</h4><p>دوّر الورديات للأمام (صباحية ثم مسائية ثم ليلية) مع راحة كافية قبل تغيير الوردية. خصص 15 دقيقة تداخل مدفوعة للتسليم: البلاغات المفتوحة، العهدة، والمناطق الحرجة، بتوقيع الطرفين.</p>", "11": "<h4>مستشفى (24 ساعة)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مراقبة المطبخ والمخازن والأقسام</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">متابعة البلاغات دون رش بمناطق المرضى</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">C ليلية 22–06</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">بلاغات عاجلة ومعالجات معتمدة بالتنسيق مع مكافحة العدوى</td></tr></table><h4>فندق (24 ساعة)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">فحص الغرف الشاغرة المبلغ عنها</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المطاعم قبل الخدمة وبعدها</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">C ليلية 22–06</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المطابخ والنفايات بعد الإغلاق</td></tr></table><h4>مبنى إداري (6ص–10م)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">البلاغات والمصائد</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المعالجة المعتمدة بعد خروج الموظفين</td></tr></table><h4>التناوب والتسليم</h4><p>دوّر الورديات للأمام (صباحية ثم مسائية ثم ليلية) مع راحة كافية قبل تغيير الوردية. خصص 15 دقيقة تداخل مدفوعة للتسليم: البلاغات المفتوحة، العهدة، والمناطق الحرجة، بتوقيع الطرفين.</p>", "12": "<h4>مستشفى (24 ساعة)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">وجبات المرضى حسب الحمية والهوية</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الغداء والعشاء وخدمة الزوار</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">C ليلية 22–06</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">وجبات المناوبين وتنظيف المطبخ</td></tr></table><h4>فندق (24 ساعة)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الإفطار وخدمة الغرف</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">العشاء والحفلات</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">C ليلية 22–06</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">خدمة الغرف الليلية والتجهيز للإفطار</td></tr></table><h4>مبنى إداري (6ص–10م)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">ضيافة الاجتماعات والغداء</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">ضيافة المساء وحصر المخزون والإغلاق</td></tr></table><h4>التناوب والتسليم</h4><p>دوّر الورديات للأمام (صباحية ثم مسائية ثم ليلية) مع راحة كافية قبل تغيير الوردية. خصص 15 دقيقة تداخل مدفوعة للتسليم: البلاغات المفتوحة، العهدة، والمناطق الحرجة، بتوقيع الطرفين.</p>", "13": "<h4>مستشفى (24 ساعة)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">التسجيل والمواعيد والإرشاد</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">استقبال الزيارة والاستعلامات</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">C ليلية 22–06</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الطوارئ والاتصالات وقواعد الزيارة</td></tr></table><h4>فندق (24 ساعة)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المغادرة والحسابات</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الوصول وطلبات الكونسيرج</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">C ليلية 22–06</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الوصول المتأخر ومكالمات الإيقاظ</td></tr></table><h4>مبنى إداري (6ص–10م)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الزوار والبريد والاجتماعات</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مغادرة الزوار وحجوزات الغد والتسليم</td></tr></table><h4>التناوب والتسليم</h4><p>دوّر الورديات للأمام (صباحية ثم مسائية ثم ليلية) مع راحة كافية قبل تغيير الوردية. خصص 15 دقيقة تداخل مدفوعة للتسليم: البلاغات المفتوحة، العهدة، والمناطق الحرجة، بتوقيع الطرفين.</p><h4>حساب العمالة لنقطة واحدة دائمة</h4><p>العدد = ساعات التغطية الأسبوعية ÷ ساعات عمل الفرد × معامل البدلاء. بافتراض 48 ساعة أسبوعياً ومعامل 1.15:</p><ul><li>مستشفى أو فندق: 168 ÷ 48 × 1.15 = 4.03 فرد.</li><li>إداري 7 أيام: 112 ÷ 48 × 1.15 = 2.68 فرد.</li><li>إداري 5 أيام: 80 ÷ 48 × 1.15 = 1.92 فرد.</li></ul><p>يُجبر العدد على مستوى إجمالي النقاط، مع مراعاة ساعات رمضان وتغطية الراحات.</p>", "14": "<h4>مستشفى (24 ساعة)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">أولوية الطوارئ والإسعاف ومواقف المرضى</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">تنظيم ذروة الزيارة</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">C ليلية 22–06</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">إبقاء مسار الإسعاف خالياً ومراقبة المواقف</td></tr></table><h4>فندق (24 ساعة)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">المغادرة وخدمة صف السيارات</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">الوصول والفعاليات</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">C ليلية 22–06</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">مراقبة المركبات والمداخل</td></tr></table><h4>مبنى إداري (6ص–10م)</h4><table style=\"width:100%;border-collapse:collapse\"><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">A صباحية 06–14</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">ذروة الدخول ومواقف الزوار</td></tr><tr><th style=\"padding:4px;border:1px solid #8886;vertical-align:top\">B مسائية 14–22</th><td style=\"padding:4px;border:1px solid #8886;vertical-align:top\">ذروة الخروج وتقرير الإغلاق</td></tr></table><h4>التناوب والتسليم</h4><p>دوّر الورديات للأمام (صباحية ثم مسائية ثم ليلية) مع راحة كافية قبل تغيير الوردية. خصص 15 دقيقة تداخل مدفوعة للتسليم: البلاغات المفتوحة، العهدة، والمناطق الحرجة، بتوقيع الطرفين.</p><h4>حساب العمالة لنقطة واحدة دائمة</h4><p>العدد = ساعات التغطية الأسبوعية ÷ ساعات عمل الفرد × معامل البدلاء. بافتراض 48 ساعة أسبوعياً ومعامل 1.15:</p><ul><li>مستشفى أو فندق: 168 ÷ 48 × 1.15 = 4.03 فرد.</li><li>إداري 7 أيام: 112 ÷ 48 × 1.15 = 2.68 فرد.</li><li>إداري 5 أيام: 80 ÷ 48 × 1.15 = 1.92 فرد.</li></ul><p>يُجبر العدد على مستوى إجمالي النقاط، مع مراعاة ساعات رمضان وتغطية الراحات.</p>"}).forEach(([id, noteAr]) => {
      const mod = MODULES.find(m => m.id === Number(id));
      mod.lessons.push({ code: id + "." + (mod.lessons.length + 1), ar: "ورديات التشغيل: مستشفى وفندق ومبنى إداري", en: "Shift Operations: Hospital, Hotel & Office", noteAr, noteEn: "Hospital and hotel: 24h rotating shifts. Office: 06:00-22:00 (Arabic)." });
    });
    // اختبارات مواقف العمل للموديولات 8–14
    Object.entries({"8": "<div style=\"margin-bottom:12px\"><strong>1. مستشفى: ما ترتيب التنظيف الصحيح؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">من الأكثر تلوثاً إلى الأنظف</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">حسب قرب المناطق من المخزن</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. يمنع نقل التلوث إلى المناطق النظيفة.'\">من الأنظف إلى الأكثر تلوثاً</button><output aria-live=\"polite\"></output></div><div style=\"margin-bottom:12px\"><strong>2. سطح متسخ ويحتاج تطهيراً، ماذا تفعل؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. الأوساخ تقلل فاعلية المطهر، والخلط خطر.'\">تنظف ثم تطهر</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">تطهر مباشرة بتركيز أعلى</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">تخلط المنظف مع المطهر</button><output aria-live=\"polite\"></output></div><div style=\"margin-bottom:12px\"><strong>3. انسكبت مادة غير معروفة، ما أول إجراء؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">مسحها فوراً بقطعة قماش</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. السلامة أولاً حتى تُعرف المادة.'\">عزل المنطقة والإبلاغ</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">رش مطهر فوقها</button><output aria-live=\"polite\"></output></div>", "9": "<div style=\"margin-bottom:12px\"><strong>1. زائر يعرف الموظف لكن بلا تصريح، ماذا تفعل؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. السياسة تُطبق على الجميع.'\">تطبق إجراء التحقق وإصدار التصريح</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">تسمح له لأنه معروف</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">تحتجز هويته وتدخله</button><output aria-live=\"polite\"></output></div><div style=\"margin-bottom:12px\"><strong>2. إنذار حريق أثناء الدورية، ما الأولوية؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">حماية الممتلكات أولاً</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. حياة الأشخاص قبل الممتلكات.'\">سلامة الأشخاص وتنفيذ خطة الطوارئ</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">انتظار المشرف</button><output aria-live=\"polite\"></output></div><div style=\"margin-bottom:12px\"><strong>3. متى يُكتب تقرير الحادث؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">نهاية الأسبوع</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">عند طلب العميل فقط</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. التأخير يضعف الدقة.'\">فور السيطرة عليه وبوقائع مشاهدة</button><output aria-live=\"polite\"></output></div>", "10": "<div style=\"margin-bottom:12px\"><strong>1. أفضل وقت للري في الصيف؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">الظهيرة</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. يقل الفقد بالتبخر.'\">الفجر أو الليل</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">أي وقت ثابت</button><output aria-live=\"polite\"></output></div><div style=\"margin-bottom:12px\"><strong>2. نبات أصفر، ما أول خطوة؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">زيادة الري</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">إضافة سماد مضاعف</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. الاصفرار له أسباب متعددة.'\">فحص رطوبة التربة</button><output aria-live=\"polite\"></output></div><div style=\"margin-bottom:12px\"><strong>3. قبل إصلاح خط الري؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. يمنع الهدر والإصابة.'\">عزل مصدر المياه</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">تشغيل المؤقت</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">الحفر مباشرة</button><output aria-live=\"polite\"></output></div>", "11": "<div style=\"margin-bottom:12px\"><strong>1. أول إجراء في IPM بعد التفتيش؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">الرش الشامل</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">زيادة تركيز المبيد</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. الوقاية قبل المعالجة.'\">إزالة أسباب الجذب وسد المنافذ</button><output aria-live=\"polite\"></output></div><div style=\"margin-bottom:12px\"><strong>2. آفة في غرفة مريض، ماذا تفعل؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. المعالجة قرب المرضى تحتاج تنسيقاً.'\">إبلاغ مكافحة العدوى والمكافحة المرخصة</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">رش مبيد منزلي</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">تأجيل البلاغ</button><output aria-live=\"polite\"></output></div><div style=\"margin-bottom:12px\"><strong>3. متى يُغلق البلاغ؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">فور الرش</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. الإغلاق يثبت بالفاعلية.'\">بعد التحقق من زوال النشاط</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">عند انتهاء الوردية</button><output aria-live=\"polite\"></output></div>", "12": "<div style=\"margin-bottom:12px\"><strong>1. وصلت توريدة مبردة حرارتها 12°م؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. تجاوزت حد 5°م.'\">ترفض وتوثق</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">تقبل وتبرد</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">تطبخ فوراً</button><output aria-live=\"polite\"></output></div><div style=\"margin-bottom:12px\"><strong>2. أين يوضع اللحم النيئ في الثلاجة؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">أعلى الأطعمة الجاهزة</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. يمنع تساقط السوائل.'\">أسفل الأطعمة الجاهزة</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">بجانبها مكشوفاً</button><output aria-live=\"polite\"></output></div><div style=\"margin-bottom:12px\"><strong>3. نزيل لديه حساسية، ما الصحيح؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">إزالة المكون من الطبق بعد تحضيره</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">تقديم كمية قليلة</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. الآثار القليلة قد تسبب رد فعل.'\">تأكيد المكونات وتحضير منفصل</button><output aria-live=\"polite\"></output></div>", "13": "<div style=\"margin-bottom:12px\"><strong>1. متصل يسأل عن رقم غرفة نزيل؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">تعطيه الرقم</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. حماية الخصوصية.'\">لا تفصح وتعرض تحويل الاتصال</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">تعطيه رقم الدور</button><output aria-live=\"polite\"></output></div><div style=\"margin-bottom:12px\"><strong>2. زائر غاضب من الانتظار؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">برر التأخير وجادله</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">تجاهله حتى يهدأ</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. الاستماع ثم الالتزام بموعد.'\">استمع واعتذر وحدد موعداً واقعياً</button><output aria-live=\"polite\"></output></div><div style=\"margin-bottom:12px\"><strong>3. مغادرة الزائر تتطلب؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. ضبط من داخل المبنى مهم في الطوارئ.'\">استرداد البطاقة وتسجيل الوقت</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">تسجيل الدخول فقط</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">إبقاء البطاقة للزيارة القادمة</button><output aria-live=\"polite\"></output></div>", "14": "<div style=\"margin-bottom:12px\"><strong>1. سيارة تقف في مسار الإسعاف؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">الانتظار حتى نهاية الوردية</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">تسجيل ملاحظة فقط</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. المسار حرج للأرواح.'\">إخلاء المسار فوراً وفق الإجراء</button><output aria-live=\"polite\"></output></div><div style=\"margin-bottom:12px\"><strong>2. تعطلت البوابة وقت الذروة؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. تستمر الخدمة مع بقاء الرقابة.'\">تشغيل الخطة اليدوية والإبلاغ</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">إغلاق الموقف</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">فتحها دون أي تسجيل</button><output aria-live=\"polite\"></output></div><div style=\"margin-bottom:12px\"><strong>3. 270 مشغولاً من 300، الإشغال؟</strong><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">80%</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='✅ صحيح. 270 ÷ 300 × 100.'\">90%</button><button type=\"button\" class=\"watch-btn\" style=\"display:block;width:100%;margin:4px 0;text-align:right;white-space:normal\" onclick=\"this.parentNode.querySelector('output').textContent='❌ غير صحيح، حاول مرة أخرى. '\">97%</button><output aria-live=\"polite\"></output></div>"}).forEach(([id, noteAr]) => {
      const mod = MODULES.find(m => m.id === Number(id));
      mod.lessons.push({ code: id + "." + (mod.lessons.length + 1), ar: "اختبار تفاعلي: مواقف من الموقع", en: "Interactive Quiz: Site Scenarios", noteAr, noteEn: "Three scenario questions with instant feedback (Arabic)." });
    });
    // نموذج SLA قابل للتعديل للموديولات 8–14
    (function () {
      const EX = { // طوارئ | عادي | قطع غيار
        8: ["انسكاب خطر أو تلوث حيوي", "نقص مستلزمات دورة مياه", "عطل ماكينة تنظيف"],
        9: ["اعتداء أو اقتحام", "طلب فتح مكتب أو تصريح", "عطل كاميرا أو قارئ بطاقات"],
        10: ["سقوط شجرة أو كسر خط رئيسي", "مخلفات أو أغصان متدلية", "تلف مضخة أو محبس ري"],
        11: ["قارض أو آفة بمنطقة مرضى أو طعام", "بلاغ حشرات بمكتب أو غرفة", "استبدال جهاز صعق أو مصيدة"],
        12: ["اشتباه تسمم أو حساسية غذائية", "طلب ضيافة أو نقص صنف", "عطل ثلاجة أو سخان (انقل الأغذية فوراً)"],
        13: ["حالة طبية أو أمنية بالاستقبال", "شكوى زائر أو طرد متأخر", "عطل طابعة البطاقات أو السنترال"],
        14: ["حادث أو انسداد مسار الإسعاف", "وقوف مخالف", "عطل بوابة أو جهاز تذاكر"]
      };
      const ROWS = ["طوارئ", "عادي", "يحتاج قطع غيار"], SITES = ["مستشفى", "فندق", "إداري"], DEF = ["30 دقيقة", "2 ساعة", "48 ساعة"];
      const KEY = "sigma_soft_sla_v1";
      let store = {};
      try { store = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
      const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };
      const val = (m, r, c) => store[m + "-" + r + "-" + c] ?? (c === 0 ? EX[m][r] : DEF[r]);
      window.slaSet = (m, r, c, v) => { store[m + "-" + r + "-" + c] = v; persist(); };
      window.slaReset = (m, btn) => {
        Object.keys(store).forEach(k => { if (k.startsWith(m + "-")) delete store[k]; });
        persist();
        btn.closest(".sla-box").querySelectorAll("input").forEach(i => { i.value = val(m, +i.dataset.r, +i.dataset.c); });
      };
      window.slaExport = (m) => {
        const q = x => { const s = String(x); return '"' + (/^[=+\-@]/.test(s) ? "'" : "") + s.replace(/"/g, '""') + '"'; };
        const lines = [["الأولوية", "مثال", ...SITES], ...ROWS.map((n, r) => [n, val(m, r, 0), val(m, r, 1), val(m, r, 2), val(m, r, 3)])];
        const a = document.createElement("a");
        a.href = URL.createObjectURL(new Blob(["\ufeff" + lines.map(l => l.map(q).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" }));
        a.download = "sla-module-" + m + ".csv";
        a.click();
      };
      const field = (m, r, c, label) => `<label style="display:block;margin:4px 0">${label}<input class="mep-reading-input" style="display:block;width:100%" data-r="${r}" data-c="${c}" value="${escAttr(val(m, r, c))}" oninput="slaSet(${m},${r},${c},this.value)" /></label>`;
      Object.keys(EX).map(Number).forEach(id => {
        const mod = MODULES.find(x => x.id === id);
        const lesson = { code: id + "." + (mod.lessons.length + 1), ar: "مستويات الخدمة SLA: نموذج قابل للتعديل", en: "Service Levels (SLA): Editable Template", noteEn: "Editable targets: emergency 30 min, normal 2 h, spare parts 48 h (Arabic)." };
        Object.defineProperty(lesson, "noteAr", { get: () => `<div class="sla-box"><p>الطوارئ والعادي: زمن الاستجابة من استلام البلاغ. قطع الغيار: زمن الإغلاق. عدّل حسب العقد.</p>` +
          ROWS.map((n, r) => `<fieldset style="margin-bottom:8px"><legend>${n}</legend>${field(id, r, 0, "مثال البلاغ")}${SITES.map((s, i) => field(id, r, i + 1, s)).join("")}</fieldset>`).join("") +
          `<p>الالتزام = البلاغات المنجزة ضمن الزمن ÷ إجمالي البلاغات المستحقة × 100</p><p>التصعيد المقترح: المشرف عند تجاوز 50% من الزمن، ومدير الموقع عند تجاوزه. في المبنى الإداري حدد مناوباً لطوارئ 10م–6ص.</p><button type="button" class="watch-btn" onclick="slaExport(${id})">📥 تصدير إلى Excel (CSV)</button> <button type="button" class="watch-btn" onclick="slaReset(${id},this)">استعادة القيم الأصلية</button></div>` });
        mod.lessons.push(lesson);
      });
    })();
    MODULES.unshift({"id": 0, "group": "fm", "titleAr": "0. أساسيات إدارة المرافق", "titleEn": "0. Facility Management Fundamentals", "levelAr": "تأسيسي", "levelEn": "Foundation", "durationAr": "10 دروس", "durationEn": "10 lessons", "learnAr": ["مفهوم إدارة المرافق وعلاقتها بالخدمات الصلبة والناعمة", "دورة حياة الأصول ونظام CMMS وأوامر العمل", "استراتيجيات الصيانة والمراقبة التنبؤية", "إدارة الطاقة والسلامة والعمليات المتزامنة"], "learnEn": ["What FM is and how hard and soft services fit in", "Asset life cycle, CMMS and work orders", "Maintenance strategies and condition monitoring", "Energy, safety and SIMOPS"], "lessons": [{"code": "0.1", "ar": "مدخل إلى إدارة المرافق", "en": "Introduction to Facility Management", "noteAr": "إدارة المرافق نظام يدمج الأشخاص والمكان والعمليات والتقنية لضمان راحة وسلامة وكفاءة المبنى (ISO 41001). وتندرج تحته الخدمات الصلبة (الأنظمة الهندسية) والخدمات الناعمة (خدمات المستخدمين).", "noteEn": "FM integrates people, place, process and technology (ISO 41001). Hard services (engineering systems) and soft services (occupant services) are both parts of it.", "imgFile": "fm-plates/fm01.jpg"}, {"code": "0.2", "ar": "دورة حياة الأصول", "en": "Asset Life Cycle", "noteAr": "التخطيط ثم الاقتناء ثم التشغيل ثم الصيانة ثم التجديد ثم الاستبعاد. أي خطأ في مرحلة يرفع تكلفة ما بعدها.", "noteEn": "Plan, acquire, operate, maintain, renew, dispose. A mistake in one stage raises later costs.", "imgFile": "fm-plates/fm02.jpg"}, {"code": "0.3", "ar": "نظام إدارة الصيانة CMMS وأوامر العمل", "en": "CMMS & Work Orders", "noteAr": "دورة أمر العمل: المحفز، التخطيط، التصريح، التنفيذ والإغلاق. الأولويات: طارئ خلال ساعة، عاجل خلال 4 ساعات، عادي خلال 24 ساعة. المؤشرات: MTBF وMTTR.", "noteEn": "Trigger, plan, permit, execute and close. Priorities: P1 1h, P2 4h, P3 24h. KPIs: MTBF, MTTR.", "imgFile": "fm-plates/fm03.jpg"}, {"code": "0.4", "ar": "استراتيجيات الصيانة", "en": "Maintenance Strategies", "noteAr": "من التصحيحية إلى الوقائية (PM) ثم المبنية على الحالة (CBM) ثم RCM/TPM.", "noteEn": "From reactive to preventive, condition-based, then RCM/TPM.", "imgFile": "fm-plates/fm04.jpg"}, {"code": "0.5", "ar": "المراقبة التنبؤية للأنظمة", "en": "Condition Monitoring", "noteAr": "التصوير الحراري، تحليل الاهتزازات، الموجات فوق الصوتية، وتحليل الزيوت.", "noteEn": "Thermography, vibration, ultrasound and oil analysis.", "imgFile": "fm-plates/fm05.jpg"}, {"code": "0.6", "ar": "إدارة المبنى والطاقة BMS", "en": "BMS & Energy", "noteAr": "ربط التكييف والكهرباء والحريق بواجهة تحكم واحدة لمتابعة الاستهلاك وتقليله.", "noteEn": "One control interface to monitor and reduce consumption.", "imgFile": "fm-plates/fm10.jpg"}, {"code": "0.7", "ar": "العائد على استثمار كفاءة الطاقة", "en": "Energy Efficiency ROI", "noteAr": "قارن فترات استرداد الإضاءة LED ومحركات VFD وتحسين BMS وعزل الغلاف (ISO 50001).", "noteEn": "Compare paybacks of LED, VFD, BMS tuning and envelope works (ISO 50001).", "imgFile": "fm-plates/fm11.jpg"}, {"code": "0.8", "ar": "السلامة وتداخل العمليات SIMOPS", "en": "Safety & SIMOPS", "noteAr": "الصيانة داخل مبنى مأهول أخطر من موقع البناء المغلق: روتين العمل، وجود الجمهور، تقاطع المسارات، الكيماويات، ومقاولو الباطن.", "noteEn": "Occupied buildings are riskier than closed sites: routine, the public, crossing paths, chemicals, subcontractors.", "imgFile": "fm-plates/fm12.jpg"}, {"code": "0.9", "ar": "ضبط العمليات المتزامنة", "en": "Managing SIMOPS", "noteAr": "عزل مادي صلب، جدولة خارج ذروة الإشغال، وعزل أنظمة التهوية عن منطقة العمل، مع تصريح عمل PTW مطبق ميدانياً.", "noteEn": "Hard barriers, off-peak scheduling, HVAC isolation and a field-enforced permit to work.", "imgFile": "fm-plates/fm18.jpg"}, {"code": "0.10", "ar": "المعايير وقائمة التحقق", "en": "Standards & Checklist", "noteAr": "ISO 55001 وSFG20 للأصول، NFPA 13 وEN 54 للحريق، ASHRAE 90.1 وIEC 60364 للطاقة والكهرباء.", "noteEn": "ISO 55001 and SFG20; NFPA 13 and EN 54; ASHRAE 90.1 and IEC 60364.", "imgFile": "fm-plates/fm20.jpg"}]});
    (function(){const m=MODULES.find(x=>x.id===5);m.lessons.push(...[{"code": "5.3", "ar": "ما هو المصعد وأنواعه", "en": "Lift basics and types", "noteAr": "راجع المخطط المرفق لتفاصيل: ما هو المصعد وأنواعه.", "noteEn": "See the plate for details: Lift basics and types.", "imgFile": "elevator-plates/elev20.jpg"}, {"code": "5.4", "ar": "فحوصات أولية قبل الاتصال بالفني", "en": "Checks before calling a technician", "noteAr": "تأكد من إغلاق الباب والحمولة والكهرباء. عند احتجاز ركاب أو صوت غريب لا تفتح الباب واتصل بالفني فوراً.", "noteEn": "Check door, load and power. With trapped passengers or unusual noise, never force the door; call a technician.", "imgFile": "elevator-plates/elev21.jpg"}, {"code": "5.5", "ar": "توقعات المستخدم من المصعد", "en": "User expectations", "noteAr": "راجع المخطط المرفق لتفاصيل: توقعات المستخدم من المصعد.", "noteEn": "See the plate for details: User expectations.", "imgFile": "elevator-plates/elev02.jpg"}, {"code": "5.6", "ar": "نطاق العمل في مشاريع النقل الرأسي", "en": "Scope of work", "noteAr": "راجع المخطط المرفق لتفاصيل: نطاق العمل في مشاريع النقل الرأسي.", "noteEn": "See the plate for details: Scope of work.", "imgFile": "elevator-plates/elev03.jpg"}, {"code": "5.7", "ar": "تداخل الأعمال المدنية والكهروميكانيكية", "en": "Trade interfaces", "noteAr": "راجع المخطط المرفق لتفاصيل: تداخل الأعمال المدنية والكهروميكانيكية.", "noteEn": "See the plate for details: Trade interfaces.", "imgFile": "elevator-plates/elev04.jpg"}, {"code": "5.8", "ar": "سعة المناولة حسب نوع المبنى", "en": "Handling capacity", "noteAr": "راجع المخطط المرفق لتفاصيل: سعة المناولة حسب نوع المبنى.", "noteEn": "See the plate for details: Handling capacity.", "imgFile": "elevator-plates/elev05.jpg"}, {"code": "5.9", "ar": "السرعة القصوى وزمن الرحلة", "en": "Speed and travel time", "noteAr": "راجع المخطط المرفق لتفاصيل: السرعة القصوى وزمن الرحلة.", "noteEn": "See the plate for details: Speed and travel time.", "imgFile": "elevator-plates/elev06.jpg"}, {"code": "5.10", "ar": "مصاعد MRL مقابل الهيدروليكية", "en": "MRL vs hydraulic", "noteAr": "راجع المخطط المرفق لتفاصيل: مصاعد MRL مقابل الهيدروليكية.", "noteEn": "See the plate for details: MRL vs hydraulic.", "imgFile": "elevator-plates/elev07.jpg"}, {"code": "5.11", "ar": "مكونات مصعد الجر", "en": "Traction lift anatomy", "noteAr": "راجع المخطط المرفق لتفاصيل: مكونات مصعد الجر.", "noteEn": "See the plate for details: Traction lift anatomy.", "imgFile": "elevator-plates/elev08.jpg"}, {"code": "5.12", "ar": "ثقل الموازنة", "en": "Counterweight", "noteAr": "ثقل الموازنة يقلل الحمل على المحرك. تنبيه: المعتاد هندسياً أن يساوي وزنه وزن الكابينة مضافاً إليه 40–50% من الحمولة المقننة، فراجع المواصفة ولا تعتمد عبارة المخطط حرفياً.", "noteEn": "The counterweight usually equals car mass plus 40–50% of rated load. Verify against the specification rather than the plate wording.", "imgFile": "elevator-plates/elev09.jpg"}, {"code": "5.13", "ar": "دلائل الحركة والتعليق", "en": "Guide rails and suspension", "noteAr": "راجع المخطط المرفق لتفاصيل: دلائل الحركة والتعليق.", "noteEn": "See the plate for details: Guide rails and suspension.", "imgFile": "elevator-plates/elev10.jpg"}, {"code": "5.14", "ar": "أدوات التركيب", "en": "Installation tools", "noteAr": "راجع المخطط المرفق لتفاصيل: أدوات التركيب.", "noteEn": "See the plate for details: Installation tools.", "imgFile": "elevator-plates/elev11.jpg"}, {"code": "5.15", "ar": "السلامة المهنية", "en": "Occupational safety", "noteAr": "راجع المخطط المرفق لتفاصيل: السلامة المهنية.", "noteEn": "See the plate for details: Occupational safety.", "imgFile": "elevator-plates/elev12.jpg"}, {"code": "5.16", "ar": "المكونات الإلكترونية لدوائر التحكم", "en": "Control circuit components", "noteAr": "راجع المخطط المرفق لتفاصيل: المكونات الإلكترونية لدوائر التحكم.", "noteEn": "See the plate for details: Control circuit components.", "imgFile": "elevator-plates/elev13.jpg"}, {"code": "5.17", "ar": "التزامات المالك والمورد", "en": "Owner and supplier duties", "noteAr": "راجع المخطط المرفق لتفاصيل: التزامات المالك والمورد.", "noteEn": "See the plate for details: Owner and supplier duties.", "imgFile": "elevator-plates/elev14.jpg"}, {"code": "5.18", "ar": "المتطلبات الفنية SASO", "en": "SASO requirements", "noteAr": "راجع المخطط المرفق لتفاصيل: المتطلبات الفنية SASO.", "noteEn": "See the plate for details: SASO requirements.", "imgFile": "elevator-plates/elev15.jpg"}, {"code": "5.19", "ar": "المصدات وأنظمة منع الحركة غير المقصودة", "en": "Buffers and movement protection", "noteAr": "راجع المخطط المرفق لتفاصيل: المصدات وأنظمة منع الحركة غير المقصودة.", "noteEn": "See the plate for details: Buffers and movement protection.", "imgFile": "elevator-plates/elev16.jpg"}, {"code": "5.20", "ar": "الوقاية من الحوادث أثناء الصيانة", "en": "Maintenance accident prevention", "noteAr": "راجع المخطط المرفق لتفاصيل: الوقاية من الحوادث أثناء الصيانة.", "noteEn": "See the plate for details: Maintenance accident prevention.", "imgFile": "elevator-plates/elev17.jpg"}, {"code": "5.21", "ar": "المنظومة المتكاملة للنقل الرأسي", "en": "Integrated vertical transport", "noteAr": "راجع المخطط المرفق لتفاصيل: المنظومة المتكاملة للنقل الرأسي.", "noteEn": "See the plate for details: Integrated vertical transport.", "imgFile": "elevator-plates/elev18.jpg"}, {"code": "5.22", "ar": "السلالم والمشايات الكهربائية", "en": "Escalators and moving walks", "noteAr": "المكونات: الدرجات، سلسلة الدرجات، المحرك والفرامل، الدرابزين المتحرك، الأمشاط. الفحص: أزرار الإيقاف الطارئ، حساسات الأمشاط والدرابزين، انكسار السلسلة، الخلوصات والنظافة (EN 115).", "noteEn": "Steps, step chain, drive and brake, handrail, combs. Check emergency stops, comb and handrail switches, chain breakage, clearances (EN 115)."}]);
      m.learnAr.push("أنواع المصاعد ومكوناتها وحساب سعة المناولة","متطلبات SASO والسلامة وصيانة السلالم الكهربائية");
      m.learnEn.push("Lift types, components and handling capacity","SASO requirements, safety and escalator maintenance");
      m.durationAr=m.lessons.length+" درساً";m.durationEn=m.lessons.length+" lessons";})();
    const LEGACY_MODULE_OF = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 14, 8: 15, 9: 16, 10: 7, 11: 8, 12: 9, 13: 10, 14: 11, 15: 12, 16: 13 };
    function legacyLessonCode(code) {
      const parts = String(code).split(".");
      const oldMod = LEGACY_MODULE_OF[Number(parts[0])];
      if (!oldMod || parts[1] === undefined) return code;
      return oldMod + "." + (Number(parts[0]) === 3 ? String(Number(parts[1]) + 4) : parts[1]);
    }
    const V2_OF_NEW = {}, V2_TO_NEW_CODE = {}, LEGACY_TO_NEW_CODE = {};
    MODULES.forEach(m => m.lessons.forEach(l => {
      const p = l.code.split(".");
      const v2 = l.v2 || ((Number(p[0]) >= 8 ? Number(p[0]) + 2 : Number(p[0])) + "." + p[1]);
      V2_OF_NEW[l.code] = v2;
      V2_TO_NEW_CODE[v2] = l.code;
      LEGACY_TO_NEW_CODE[legacyLessonCode(v2)] = l.code;
    }));
    // One-time migration of saved progress from previous lesson codes to the current ones
    (function migrateProgress() {
      const F2 = "sigma_fm_numbering_v2", F3 = "sigma_fm_numbering_v3";
      try {
        if (!localStorage.getItem(F2)) {
          const migrated = {};
          Object.keys(completedLessons).forEach(k => { if (completedLessons[k] && LEGACY_TO_NEW_CODE[k]) migrated[LEGACY_TO_NEW_CODE[k]] = true; });
          completedLessons = migrated;
          saveProgress();
          localStorage.setItem(F2, "1");
          localStorage.setItem(F3, "1");
          return;
        }
        if (!localStorage.getItem(F3)) {
          const migrated = {};
          Object.keys(completedLessons).forEach(k => { if (completedLessons[k]) migrated[V2_TO_NEW_CODE[k] || k] = true; });
          completedLessons = migrated;
          saveProgress();
          localStorage.setItem(F3, "1");
        }
      } catch (e) {}
    })();

    function fmtFormula(f) {
      const eqs = [];
      String(f).split(" · ").forEach(p => { if (!eqs.length || /[=≤≥≈]/.test(p)) eqs.push(p); else eqs[eqs.length - 1] += " · " + p; });
      return eqs.map(e => `<div class="formula-line">${e}</div>`).join("");
    }

    const CALCULATORS = [
      {
        id: "pf",
        nameAr: "1. حاسبة تحسين معامل القدرة (مكثفات kVAR)",
        nameEn: "1. Power Factor Capacitor Sizing (kVAR)",
        inputs: [
          { key: "p", labelAr: "القدرة الفعالة P (kW)", labelEn: "Active Power P (kW)", val: 50, step: "any" },
          { key: "pf1", labelAr: "معامل القدرة الحالي (PF1)", labelEn: "Current PF (PF1)", val: 0.75, step: "0.01" },
          { key: "pf2", labelAr: "معامل القدرة المطلوب (PF2)", labelEn: "Target PF (PF2)", val: 0.95, step: "0.01" }
        ],
        calcAr: (v) => {
          const pf1 = Math.min(0.99, Math.max(0.1, v.pf1 || 0.75));
          const pf2 = Math.min(0.999, Math.max(pf1 + 0.01, v.pf2 || 0.95));
          const kvar = (v.p || 0) * (Math.tan(Math.acos(pf1)) - Math.tan(Math.acos(pf2)));
          return `سعة المكثفات المطلوبة: ${kvar.toFixed(2)} kVAR`;
        },
        calcEn: (v) => {
          const pf1 = Math.min(0.99, Math.max(0.1, v.pf1 || 0.75));
          const pf2 = Math.min(0.999, Math.max(pf1 + 0.01, v.pf2 || 0.95));
          const kvar = (v.p || 0) * (Math.tan(Math.acos(pf1)) - Math.tan(Math.acos(pf2)));
          return `Required Capacitor Bank: ${kvar.toFixed(2)} kVAR`;
        },
        formula: "Qc (kVAR) = P (kW) × [ tan(arccos(PF1)) − tan(arccos(PF2)) ]",
        exampleAr: "مثال: حمل 50 kW بمعامل قدرة 0.75 نريد رفعه إلى 0.95 → Qc = 50 × (0.8819 − 0.3287) ≈ 27.66 kVAR (أقرب خطوة قياسية ~27.7–30 kVAR).",
        exampleEn: "Example: 50 kW load at PF 0.75 raised to 0.95 → Qc = 50 × (0.8819 − 0.3287) ≈ 27.66 kVAR.",
        faqs: [
          { qAr: "لماذا نحسّن معامل القدرة؟", aAr: "لتقليل التيار المسحوب، وخفض فواقد الكابلات والمحولات، وتجنب غرامات انخفاض معامل القدرة.", aEn: "Why improve PF? To reduce line current, lower losses, and avoid utility PF penalties." },
          { qAr: "هل نرفع معامل القدرة إلى 1.0 مباشرة؟", aAr: "يُفضل غالباً الوصول إلى 0.95–0.98 لتجنب ظاهرة الرنين وزيادة الجهد.", aEn: "Targeting 0.95–0.98 is generally preferred to avoid over-compensation and resonance." }
        ]
      },
      {
        id: "cooling",
        nameAr: "2. حاسبة حمل التكييف بالطن (TR)",
        nameEn: "2. Cooling Load Estimator (TR)",
        inputs: [
          { key: "area", labelAr: "المساحة (م²)", labelEn: "Area (m²)", val: 100, step: "any" },
          { key: "btuPerM2", labelAr: "معدل الحمل (BTU/hr/m²) — الرياض غالباً 600–800", labelEn: "Load Density (BTU/hr/m²) — Riyadh typically 600–800", val: 650, step: "10" }
        ],
        calcAr: (v) => {
          const btu = (v.area || 0) * (v.btuPerM2 || 650);
          const tr = btu / 12000;
          return `حمل التكييف التقديري: ${tr.toFixed(2)} TR (${btu.toLocaleString()} BTU/hr)`;
        },
        calcEn: (v) => {
          const btu = (v.area || 0) * (v.btuPerM2 || 650);
          const tr = btu / 12000;
          return `Estimated Cooling Load: ${tr.toFixed(2)} TR (${btu.toLocaleString()} BTU/hr)`;
        },
        formula: "TR = (Area [m²] × BTU/hr/m²) ÷ 12,000",
        exampleAr: "مثال: مساحة 100 م² بمعدل 650 BTU/hr/m² → 65,000 ÷ 12,000 = 5.42 طن تبريد (TR).",
        exampleEn: "Example: 100 m² at 650 BTU/hr/m² → 65,000 ÷ 12,000 = 5.42 TR.",
        faqs: [
          { qAr: "كم يعادل 1 طن تبريد؟", aAr: "يعادل 12,000 وحدة حرارية بريطانية في الساعة (BTU/hr) أو حوالي 3.517 كيلوواط حراري.", aEn: "1 Ton of Refrigeration equals 12,000 BTU/hr (~3.517 kW thermal)." },
          { qAr: "ما الفرق بين التقدير السريع والحساب التفصيلي؟", aAr: "التقدير السريع للمسح المبدئي، بينما الحساب التفصيلي يأخذ الزجاج والاتجاه والإشغال والإضاءة.", aEn: "Quick estimates suit preliminary sizing; detailed load calculations factor glazing, orientation & occupancy." }
        ]
      },
      {
        id: "solar",
        nameAr: "3. حاسبة منظومة الطاقة الشمسية (kWp)",
        nameEn: "3. Solar PV Array Sizing (kWp)",
        inputs: [
          { key: "kwh", labelAr: "الاستهلاك اليومي (kWh/day)", labelEn: "Daily Energy (kWh/day)", val: 40, step: "any" },
          { key: "psh", labelAr: "ساعات الذروة الشمسية (PSH)", labelEn: "Peak Sun Hours (PSH)", val: 5.5, step: "0.1" },
          { key: "loss", labelAr: "معامل الفواقد والأمان", labelEn: "System Loss/Safety Factor", val: 1.25, step: "0.05" }
        ],
        calcAr: (v) => {
          const kw = ((v.kwh || 0) / Math.max(1, v.psh || 5.5)) * (v.loss || 1.25);
          return `القدرة الشمسية المطلوبة: ${kw.toFixed(2)} kWp`;
        },
        calcEn: (v) => {
          const kw = ((v.kwh || 0) / Math.max(1, v.psh || 5.5)) * (v.loss || 1.25);
          return `Required PV Capacity: ${kw.toFixed(2)} kWp`;
        },
        formula: "PV Size (kWp) = (Daily Load [kWh] ÷ PSH) × Loss Factor",
        exampleAr: "مثال: استهلاك 40 kWh/day وPSH = 5.5 ساعة ومعامل 1.25 → (40 ÷ 5.5) × 1.25 ≈ 9.09 kWp.",
        exampleEn: "Example: 40 kWh/day, PSH = 5.5h, factor = 1.25 → (40 ÷ 5.5) × 1.25 ≈ 9.09 kWp.",
        faqs: [
          { qAr: "لماذا نضرب في معامل فواقد (مثل 1.25)؟", aAr: "لتعويض حرارة الألواح والغبار وفواقد الكابلات والإنفرتر.", aEn: "To account for temperature derating, soiling, and DC/AC cable/inverter losses." },
          { qAr: "كيف نحدد عدد الألواح؟", aAr: "بقسمة قدرة المنظومة الكلية بالواط على قدرة اللوح الواحد (مثلاً 550W أو 585W).", aEn: "Divide total PV watts by single module wattage (e.g., 550W or 585W)." }
        ]
      }
    ];

    const EXTRA_CALC_NAMES_AR = [
      "4. حاسبة مقطع الكابل الكهربائي (mm²)", "5. حاسبة هبوط الجهد الكهربائي (V / %)", "6. حاسبة سعة المولد الاحتياطي (kVA)",
      "7. حاسبة سعة UPS والبطاريات (Ah)", "8. حاسبة معدل تدفق الهواء (CFM)", "9. حاسبة حجم خزان المياه (m³)",
      "10. حاسبة قدرة مضخة المياه (kW / HP)", "11. حاسبة قطر ماسورة المياه (mm)", "12. حاسبة عدد كواشف الحريق",
      "13. حاسبة سعة مضخة الحريق (GPM)", "14. حاسبة مستوى الإضاءة (Lux)", "15. حاسبة تكلفة الطاقة السنوية",
      "16. حاسبة فترة استرداد الاستثمار (ROI)", "17. حاسبة مؤشر كفاءة الطاقة (EUI)", "18. حاسبة عدد الألواح الشمسية",
      "19. حاسبة سعة البطاريات الشمسية (kWh)", "20. حاسبة فقدان الظلال الشمسية (%)", "21. حاسبة عدد عمال النظافة",
      "22. حاسبة عدد أفراد الأمن", "23. حاسبة كمية مياه الري اليومية", "24. حاسبة عدد مواقف السيارات",
      "25. حاسبة زمن استجابة البلاغات (SLA)", "26. حاسبة تكلفة الصيانة لكل متر", "27. حاسبة مؤشر توفر المعدات (Availability %)"
    ];

    const EXTRA_CALC_NAMES_EN = [
      "4. Cable Cross-Section (mm²)", "5. Voltage Drop Calculator (V / %)", "6. Standby Generator Sizing (kVA)",
      "7. UPS & Battery Sizing (Ah)", "8. Airflow Rate Calculator (CFM)", "9. Water Tank Volume (m³)",
      "10. Water Pump Power (kW / HP)", "11. Pipe Diameter Sizing (mm)", "12. Smoke Detector Count",
      "13. Fire Pump Capacity (GPM)", "14. Illuminance Calculator (Lux)", "15. Annual Energy Cost",
      "16. Payback Period / ROI", "17. Energy Use Intensity (EUI)", "18. Solar Panel Count",
      "19. Solar Battery Bank (kWh)", "20. Solar Shading Loss (%)", "21. Janitorial Staffing Count",
      "22. Security Guard Staffing", "23. Daily Irrigation Water", "24. Parking Bay Capacity",
      "25. SLA Response Target", "26. Maintenance Cost per m²", "27. Equipment Availability (%)"
    ];

    // ===== Real engineering formulas for calculators 4-27 =====
    const num = (x, d) => (Number.isFinite(x) ? x : d);
    const pos = (x, d) => (Number.isFinite(x) && x > 0 ? x : d);
    const fmt = (x, d = 2) => (Number.isFinite(x) ? x.toLocaleString("en-US", { maximumFractionDigits: d }) : "—");
    const nextStd = (val, list) => list.find(s => s >= val) || list[list.length - 1];
    const STD_CABLE = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300, 400, 500, 630];
    const STD_DN = [15, 20, 25, 32, 40, 50, 65, 80, 100, 125, 150, 200, 250, 300, 350, 400, 500];
    const STD_FIRE_GPM = [25, 50, 100, 150, 200, 250, 300, 400, 450, 500, 750, 1000, 1250, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000];
    const STD_GEN = [20, 30, 40, 50, 60, 80, 100, 125, 150, 200, 250, 300, 350, 400, 500, 630, 750, 800, 1000, 1250, 1500, 1600, 2000, 2500];
    const STD_UPS = [1, 2, 3, 6, 10, 15, 20, 30, 40, 60, 80, 100, 120, 160, 200, 250, 300, 400, 500];
    const STD_MOTOR = [0.75, 1.1, 1.5, 2.2, 3, 4, 5.5, 7.5, 11, 15, 18.5, 22, 30, 37, 45, 55, 75, 90, 110, 132, 160, 200];
    const rhoOf = (k) => (k < 110 ? 0.0368 : (k < 130 ? 0.0206 : 0.0225));

    const CALC_SPECS = [
      { // 4 cable
        inputs: [["p","القدرة P (kW)","Power P (kW)",100],["v","الجهد بين الأطوار V","Line voltage V",400],["pf","معامل القدرة","Power factor",0.9,"0.01"],["ph","عدد الأطوار (1 أو 3)","Phases (1 or 3)",3,"1"],["len","طول الكابل (m)","Cable length (m)",100],["vdp","هبوط الجهد المسموح (%)","Allowed voltage drop (%)",3],["isc","تيار القصر (kA)","Short-circuit current (kA)",10],["t","زمن الفصل (s)","Clearing time (s)",0.2,"0.05"],["k","ثابت العزل k (143 XLPE/Cu · 115 PVC/Cu · 94 XLPE/Al)","Constant k (143 XLPE/Cu · 115 PVC/Cu · 94 XLPE/Al)",143],["c","معامل التصحيح الكلي C","Total correction factor C",0.75,"0.01"],["izt","التيار الجدولي للمقطع المرشح (A) من جدول المصنّع","Tabulated current of candidate size (A) from datasheet",298],["inn","قاطع الحماية In (A)","Protective device In (A)",200]],
        fn: (v) => {
          const ph = v.ph == 1 ? 1 : 3, V = pos(v.v, 400), pf = pos(v.pf, 0.9), P = pos(v.p, 1);
          const Ib = P * 1000 / ((ph === 3 ? Math.sqrt(3) : 1) * V * pf);
          const C = pos(v.c, 0.75), It = Ib / C, rho = rhoOf(pos(v.k, 143));
          const Svd = (ph === 3 ? Math.sqrt(3) : 2) * rho * pos(v.len, 1) * Ib * pf / (pos(v.vdp, 3) / 100 * V);
          const Ssc = num(v.isc, 0) * 1000 * Math.sqrt(pos(v.t, 0.2)) / pos(v.k, 143);
          const Smin = nextStd(Math.max(Svd, Ssc), STD_CABLE);
          const Iz = num(v.izt, 0) * C, In = num(v.inn, 0);
          const ok = Ib <= In && In <= Iz;
          return [
            ["تيار الحمل Ib", "Design current Ib", fmt(Ib, 1) + " A"],
            ["أقل تيار جدولي مطلوب It = Ib ÷ C", "Minimum tabulated current It = Ib ÷ C", fmt(It, 1) + " A"],
            ["أقل مقطع لهبوط الجهد", "Minimum size for voltage drop", fmt(Svd, 1) + " mm²"],
            ["أقل مقطع لتحمل تيار القصر", "Minimum size for short-circuit withstand", fmt(Ssc, 1) + " mm²"],
            ["أقل مقطع قياسي (هبوط الجهد + القصر)", "Minimum standard size (drop + short-circuit)", Smin + " mm²"],
            ["فحص المقطع المرشح: Iz = " + fmt(Iz, 1) + " A", "Candidate check: Iz = " + fmt(Iz, 1) + " A", ok ? ["✓ Ib ≤ In ≤ Iz", "✓ Ib ≤ In ≤ Iz"] : ["✗ غير محقق: Ib ≤ In ≤ Iz", "✗ Not satisfied: Ib ≤ In ≤ Iz"]],
            ["المقطع النهائي = الأكبر بين شرط السعة (It) وهذا الحد الأدنى", "Final size = the larger of the ampacity requirement (It) and this minimum", ""]
          ];
        },
        formula: "Ib = P ÷ (√3 · V · PF) · It = Ib ÷ C · S(Vd) = √3 · ρ · L · Ib · cosφ ÷ (ΔV%·V) · S(Isc) = Isc · √t ÷ k · Ib ≤ In ≤ Iz",
        faqs: [["لماذا نُدخل التيار الجدولي؟","لأن سعة الكابل تُؤخذ من جدول المصنّع أو IEC 60364-5-52 حسب طريقة التمديد والعزل؛ الحاسبة تفحص المقطع الذي ترشحه ولا تخمّن قيم الجدول.","Why enter the tabulated current?","Cable ampacity comes from the manufacturer table or IEC 60364-5-52 for the installation method and insulation; the tool checks the size you propose rather than guessing table values."],["ما قيمة هبوط الجهد المسموح؟","الشائع 3% للإنارة و5% للقوى وفق IEC 60364 (راجع كود المشروع وSBC 401).","What voltage drop is allowed?","Commonly 3% for lighting and 5% for other loads per IEC 60364 (check the project code and SBC 401)."]]
      },
      { // 5 voltage drop
        inputs: [["i","التيار I (A)","Current I (A)",160.4],["len","طول الكابل L (m)","Cable length L (m)",100],["s","المقطع S (mm²)","Cross-section S (mm²)",95],["v","جهد النظام (V)","System voltage (V)",400],["pf","معامل القدرة cosφ","Power factor cosφ",0.9,"0.01"],["ph","عدد الأطوار (1 أو 3)","Phases (1 or 3)",3,"1"],["mat","الموصل (1 = نحاس، 2 = ألمنيوم)","Conductor (1 = Cu, 2 = Al)",1,"1"],["x","المفاعلة X (Ω/km)","Reactance X (Ω/km)",0.08,"0.01"]],
        fn: (v) => {
          const ph = v.ph == 1 ? 1 : 3, rho = v.mat == 2 ? 0.0368 : 0.0225;
          const R = rho / pos(v.s, 1) * 1000, X = num(v.x, 0.08);
          const pf = Math.min(1, pos(v.pf, 0.9)), sin = Math.sqrt(1 - pf * pf);
          const dv = (ph === 3 ? Math.sqrt(3) : 2) * num(v.i, 0) * num(v.len, 0) / 1000 * (R * pf + X * sin);
          const pct = dv / pos(v.v, 400) * 100;
          return [
            ["مقاومة الكابل R", "Cable resistance R", fmt(R, 4) + " Ω/km"],
            ["هبوط الجهد ΔV", "Voltage drop ΔV", fmt(dv, 2) + " V"],
            ["النسبة المئوية", "Percentage", fmt(pct, 2) + " %"],
            ["الحكم", "Verdict", pct <= 3 ? ["✓ أقل من 3% (مناسب للإنارة والقوى)", "✓ Within 3% (fine for lighting and power)"] : (pct <= 5 ? ["⚠ بين 3% و5% (مقبول للقوى فقط)", "⚠ Between 3% and 5% (power circuits only)"] : ["✗ أكبر من 5% — كبّر المقطع", "✗ Above 5% — increase the size"])]
          ];
        },
        formula: "ΔV = k · I · L · (R·cosφ + X·sinφ) · k = √3 (3-phase) or 2 (1-phase) · R = ρ ÷ S",
        faqs: [["ما أثر بدء المحرك؟","المحرك يسحب 5–7 أضعاف تيار التشغيل عند البدء، فيُفحص هبوط الجهد عند البدء أيضاً (يُسمح عادة بأكبر).","Effect of motor starting?","A motor draws 5–7× its running current at start, so check the drop at starting too (a larger drop is usually tolerated)."],["لماذا الألمنيوم مختلف؟","مقاومته النوعية أعلى (≈ 0.0368 مقابل 0.0225 Ω·mm²/m للنحاس عند 90°C).","Why is aluminium different?","Higher resistivity (≈ 0.0368 vs 0.0225 Ω·mm²/m for copper at 90°C)."]]
      },
      { // 6 generator
        inputs: [["p","إجمالي الحمل التشغيلي (kW)","Total running load (kW)",400],["pfl","معامل قدرة الحمل","Load power factor",0.85,"0.01"],["pfg","معامل قدرة المولد","Generator rated PF",0.8,"0.01"],["mg","هامش التصميم","Design margin",1.1,"0.01"],["mot","أكبر محرك (kW)","Largest motor (kW)",55],["mult","مضاعف تيار البدء (DOL = 6 · نجمة/دلتا = 2 · Soft = 3 · VFD = 1.5)","Starting multiple (DOL 6 · Y-Δ 2 · soft 3 · VFD 1.5)",6,"0.5"]],
        fn: (v) => {
          const p = pos(v.p, 1), pfl = pos(v.pfl, 0.85), pfg = pos(v.pfg, 0.8), mg = pos(v.mg, 1.1);
          const run = Math.max(p / pfl, p / pfg) * mg;
          const mot = num(v.mot, 0), startKva = mot / 0.8 * pos(v.mult, 6);
          const other = Math.max(0, p - mot) / pfl;
          const startReq = other + startKva / 3;
          const need = Math.max(run, startReq);
          return [
            ["السعة للتشغيل المستمر", "Continuous-duty size", fmt(run, 0) + " kVA"],
            ["kVA بدء أكبر محرك", "Starting kVA of largest motor", fmt(startKva, 0) + " kVA"],
            ["السعة المطلوبة لتحمل البدء (تقدير)", "Size needed to ride through starting (estimate)", fmt(startReq, 0) + " kVA"],
            ["السعة المطلوبة", "Required size", fmt(need, 0) + " kVA"],
            ["أقرب قيمة قياسية", "Next standard rating", nextStd(need, STD_GEN) + " kVA"]
          ];
        },
        formula: "kVA(run) = max(kW ÷ PF(load), kW ÷ PF(gen)) × margin · kVA(start) = kW(motor) ÷ 0.8 × multiple · Required ≈ kVA(other loads) + kVA(start) ÷ 3",
        faqs: [["هل هذا التقدير نهائي؟","هو تقدير أولي؛ الاعتماد النهائي ببرنامج تحجيم المورّد (يراعي هبوط الجهد والتردد وتتابع التشغيل وارتفاع الموقع والحرارة).","Is this final?","It is a first estimate; final sizing uses the supplier sizing software (voltage/frequency dip, step loading, altitude and temperature)."],["لماذا المضاعف 3؟","قاعدة تقريبية لقدرة المولد المؤقتة على تحمّل تيار البدء مع هبوط جهد مقبول.","Why divide by 3?","A rough rule for the generator's transient ability to carry starting current with an acceptable voltage dip."]]
      },
      { // 7 UPS
        inputs: [["p","حمل UPS (kW)","UPS load (kW)",10],["pf","معامل قدرة الحمل","Load PF",0.9,"0.01"],["gr","هامش النمو المستقبلي (%)","Future growth (%)",20],["min","زمن الاحتياط (دقيقة)","Autonomy (min)",15],["vdc","جهد بنك البطاريات DC (V)","Battery bank voltage (V)",240],["eff","كفاءة الإنفرتر","Inverter efficiency",0.93,"0.01"],["dod","عمق التفريغ DoD","Depth of discharge",0.8,"0.05"],["age","معامل التقادم","Ageing factor",1.25,"0.05"],["rate","معامل معدل التفريغ السريع","Fast-discharge rate factor",1.3,"0.05"]],
        fn: (v) => {
          const kva = pos(v.p, 1) / pos(v.pf, 0.9) * (1 + num(v.gr, 0) / 100);
          const wh = pos(v.p, 1) * 1000 * (pos(v.min, 15) / 60) / pos(v.eff, 0.93);
          const whd = wh / pos(v.dod, 0.8) * pos(v.age, 1.25) * pos(v.rate, 1.3);
          const ah = whd / pos(v.vdc, 240);
          return [
            ["سعة UPS المطلوبة", "Required UPS size", fmt(kva, 1) + " kVA"],
            ["أقرب سعة قياسية", "Next standard UPS", nextStd(kva, STD_UPS) + " kVA"],
            ["طاقة البطاريات الاسمية", "Nominal battery energy", fmt(whd / 1000, 2) + " kWh"],
            ["سعة البطاريات", "Battery capacity", fmt(ah, 1) + " Ah @ " + fmt(pos(v.vdc, 240), 0) + " V"]
          ];
        },
        formula: "kVA = kW ÷ PF × (1 + growth) · Ah = [kW×1000 × (min÷60) ÷ η] ÷ DoD × ageing × rate factor ÷ Vdc",
        faqs: [["لماذا معامل معدل التفريغ؟","البطاريات تعطي سعة أقل عند التفريغ السريع (تأثير Peukert)، فيُراجع جدول الشركة عند زمن الاحتياط المطلوب.","Why a rate factor?","Batteries deliver less capacity at fast discharge (Peukert effect); confirm with the manufacturer table at your autonomy time."],["ما الفرق بين kVA وkW؟","UPS يُقدَّر بالـ kVA؛ kW = kVA × معامل القدرة. تحقق من القيمتين على لوحة الجهاز.","kVA vs kW?","A UPS is rated in kVA; kW = kVA × PF. Check both on the nameplate."]]
      },
      { // 8 airflow
        inputs: [["w","عرض المجرى (mm)","Duct width (mm)",600],["h","ارتفاع المجرى (mm)","Duct height (mm)",400],["vel","السرعة (m/s)","Velocity (m/s)",5,"0.1"]],
        fn: (v) => {
          const A = pos(v.w, 1) / 1000 * pos(v.h, 1) / 1000, q = A * num(v.vel, 0);
          return [
            ["مساحة المقطع", "Cross-section area", fmt(A, 3) + " m²"],
            ["التدفق", "Flow", fmt(q, 3) + " m³/s  =  " + fmt(q * 1000, 0) + " L/s"],
            ["بالقدم المكعب/دقيقة", "In CFM", fmt(q * 2118.88, 0) + " CFM"],
            ["بالمتر المكعب/ساعة", "In m³/h", fmt(q * 3600, 0) + " m³/h"]
          ];
        },
        formula: "Q = A × V · 1 m³/s = 2118.88 CFM · 1 CFM = 0.4719 L/s = 1.699 m³/h",
        faqs: [["ما السرعة المعتادة في المجاري؟","غالباً 4–6 m/s للمجاري الرئيسية في المباني التجارية و2–4 m/s للفرعية حسب الضوضاء (راجع ASHRAE وSMACNA).","Typical duct velocity?","Often 4–6 m/s for main ducts in commercial buildings and 2–4 m/s for branches depending on noise (see ASHRAE and SMACNA)."],["كيف أحسب CFM من الحمل الحراري؟","CFM = Q(BTU/hr) ÷ (1.08 × ΔT°F) للحمل المحسوس.","CFM from a thermal load?","CFM = Q(BTU/hr) ÷ (1.08 × ΔT°F) for sensible load."]]
      },
      { // 9 tank
        inputs: [["n","عدد الأشخاص","Occupants",500],["q","الاستهلاك (L/person/day)","Consumption (L/person/day)",150],["d","أيام التخزين","Storage days",1],["f","احتياطي الحريق (m³)","Fire reserve (m³)",0],["k","معامل احتياطي","Reserve factor",1.1,"0.05"]],
        fn: (v) => {
          const day = pos(v.n, 1) * pos(v.q, 150) / 1000, vol = day * pos(v.d, 1) * pos(v.k, 1.1) + num(v.f, 0);
          return [
            ["الاستهلاك اليومي", "Daily demand", fmt(day, 2) + " m³/day"],
            ["حجم الخزان الكلي", "Total tank volume", fmt(vol, 2) + " m³"],
            ["تقسيم مقترح (أرضي 2/3 · علوي 1/3)", "Suggested split (ground 2/3 · roof 1/3)", fmt(vol * 2 / 3, 1) + " / " + fmt(vol / 3, 1) + " m³"]
          ];
        },
        formula: "V = N × q ÷ 1000 × days × reserve factor + fire reserve",
        faqs: [["ما معدل الاستهلاك المناسب؟","يختلف حسب نوع المبنى (سكني أو مكاتب أو فندق)؛ ارجع إلى كود السباكة SBC 701 ومتطلبات المشروع.","Which consumption rate?","It depends on building type (residential, office, hotel); see the plumbing code SBC 701 and project requirements."],["هل يُضاف مخزون الحريق؟","نعم وفق NFPA 13 / NFPA 22 وكود الحريق SBC 801 ومتطلبات الدفاع المدني.","Is a fire reserve added?","Yes, per NFPA 13 / NFPA 22, the fire code SBC 801 and civil defence requirements."]]
      },
      { // 10 pump
        inputs: [["q","التدفق Q (m³/h)","Flow Q (m³/h)",50],["h","الرفع الكلي H (m)","Total head H (m)",40],["ep","كفاءة المضخة","Pump efficiency",0.65,"0.01"],["em","كفاءة المحرك","Motor efficiency",0.92,"0.01"],["m","هامش أمان للمحرك","Motor safety margin",1.15,"0.05"],["rho","كثافة السائل (kg/m³)","Fluid density (kg/m³)",1000]],
        fn: (v) => {
          const hyd = pos(v.rho, 1000) * 9.81 * (num(v.q, 0) / 3600) * num(v.h, 0) / 1000;
          const shaft = hyd / pos(v.ep, 0.65), inp = shaft / pos(v.em, 0.92), mot = shaft * pos(v.m, 1.15);
          return [
            ["القدرة الهيدروليكية", "Hydraulic power", fmt(hyd, 2) + " kW"],
            ["قدرة عمود المضخة", "Pump shaft power", fmt(shaft, 2) + " kW"],
            ["قدرة الدخل الكهربائي", "Electrical input", fmt(inp, 2) + " kW"],
            ["المحرك المقترح", "Suggested motor", nextStd(mot, STD_MOTOR) + " kW  (" + fmt(nextStd(mot, STD_MOTOR) / 0.7457, 1) + " HP)"]
          ];
        },
        formula: "P(hyd) = ρ · g · Q · H ÷ 1000 · P(shaft) = P(hyd) ÷ η(pump) · Motor ≥ P(shaft) × margin",
        faqs: [["ما الرفع الكلي H؟","مجموع الرفع الاستاتيكي + فواقد الاحتكاك في المواسير والتجهيزات + ضغط التشغيل المطلوب بالمتر.","What is total head?","Static lift + pipe and fitting friction losses + required residual pressure, in metres."],["لماذا أضيف هامشاً؟","لتغطية تغير نقطة التشغيل وتقادم المضخة؛ يُراجع منحنى المضخة (NPSH ونقطة التشغيل).","Why a margin?","To cover duty-point drift and pump wear; check the pump curve (NPSH and duty point)."]]
      },
      { // 11 pipe
        inputs: [["q","التدفق Q (m³/h)","Flow Q (m³/h)",30],["vel","السرعة المختارة (m/s)","Chosen velocity (m/s)",1.5,"0.1"]],
        fn: (v) => {
          const Q = pos(v.q, 1) / 3600, d = Math.sqrt(4 * Q / (Math.PI * pos(v.vel, 1.5))) * 1000;
          const dn = nextStd(d, STD_DN), act = Q / (Math.PI / 4 * Math.pow(dn / 1000, 2));
          return [
            ["القطر النظري", "Theoretical diameter", fmt(d, 1) + " mm"],
            ["أقرب قطر قياسي", "Next standard size", "DN" + dn],
            ["السرعة الفعلية عند هذا القطر", "Actual velocity at this size", fmt(act, 2) + " m/s"]
          ];
        },
        formula: "d = √(4Q ÷ (π · v)) · v(actual) = Q ÷ (π/4 · DN²)",
        faqs: [["ما السرعة المناسبة؟","غالباً 1–2 m/s للمياه في المواسير لتجنب الضوضاء والتآكل، وتقل في خطوط الشفط (≈ 1 m/s).","Suitable velocity?","Often 1–2 m/s for water to avoid noise and erosion, lower on suction lines (≈ 1 m/s)."],["هل القطر الاسمي = الداخلي؟","تقريباً؛ يختلف القطر الداخلي حسب نوع الماسورة وسماكتها، فيُراجع الجدول.","Is nominal equal to internal diameter?","Only roughly; internal diameter varies with pipe type and wall thickness, so check the table."]]
      },
      { // 12 detectors
        inputs: [["area","مساحة المنطقة (m²)","Area (m²)",1200],["cov","تغطية الكاشف الواحد (m²)","Coverage per detector (m²)",60]],
        fn: (v) => {
          const n = Math.ceil(pos(v.area, 1) / pos(v.cov, 60));
          return [
            ["عدد الكواشف (حد أدنى)", "Minimum detector count", n + ""],
            ["أقصى مسافة بين الكواشف ≈", "Approx. maximum spacing", fmt(Math.sqrt(pos(v.cov, 60)), 1) + " m"],
            ["مع احتياطي 10%", "With 10% allowance", Math.ceil(n * 1.1) + ""]
          ];
        },
        formula: "N = ⌈Area ÷ Coverage per detector⌉",
        faqs: [["ما تغطية كاشف الدخان؟","تحددها المواصفة وارتفاع السقف: NFPA 72 (مسافة 9.1 m) وEN 54-14 (نحو 60–80 m²). ارجع إلى SBC 801 وبيانات الجهاز.","Smoke detector coverage?","Set by the code and ceiling height: NFPA 72 (9.1 m spacing) and EN 54-14 (about 60–80 m²). See SBC 801 and the device datasheet."],["هل يكفي هذا العدد؟","لا؛ التصميم الفعلي يراعي الحواجز والكمرات والتهوية والغرف الصغيرة وعدم تجاوز مسافة الجدار.","Is the count final?","No; real design accounts for partitions, beams, airflow, small rooms and wall-distance limits."]]
      },
      { // 13 fire pump
        inputs: [["den","كثافة التصريف (L/min/m²)","Design density (L/min/m²)",6.1,"0.1"],["a","مساحة التصميم (m²)","Design area (m²)",139],["h","بدل خراطيم الحريق (L/min)","Hose allowance (L/min)",379]],
        fn: (v) => {
          const q = num(v.den, 0) * num(v.a, 0) + num(v.h, 0), gpm = q / 3.785;
          return [
            ["تدفق الرشاشات", "Sprinkler flow", fmt(num(v.den, 0) * num(v.a, 0), 0) + " L/min"],
            ["التدفق الكلي", "Total flow", fmt(q, 0) + " L/min  =  " + fmt(gpm, 0) + " GPM"],
            ["أقرب مضخة حريق قياسية (NFPA 20)", "Next standard fire pump (NFPA 20)", nextStd(gpm, STD_FIRE_GPM) + " GPM"]
          ];
        },
        formula: "Q = density × design area + hose allowance · 1 GPM = 3.785 L/min",
        faqs: [["من أين الكثافة والمساحة؟","من تصنيف الخطورة في NFPA 13 (مثال: Ordinary Hazard Group 1 ≈ 0.15 gpm/ft² = 6.1 L/min/m² على مساحة 1500 ft² = 139 m² وبدل خراطيم 100 gpm).","Where do density and area come from?","From the NFPA 13 hazard classification (e.g. Ordinary Hazard Group 1 ≈ 0.15 gpm/ft² = 6.1 L/min/m² over 1500 ft² = 139 m² with a 100 gpm hose allowance)."],["هل يكفي الرقم لاختيار المضخة؟","لا؛ يجب أيضاً حساب الضغط المطلوب وفواقد المواسير وفق NFPA 20 وSBC 801.","Is flow enough to select a pump?","No; required pressure and pipe losses must also be calculated per NFPA 20 and SBC 801."]]
      },
      { // 14 lux
        inputs: [["n","عدد وحدات الإنارة","Number of luminaires",20],["lm","فيض الوحدة (lumen)","Lumens per luminaire",4000],["uf","معامل الاستفادة UF","Utilisation factor UF",0.6,"0.01"],["mf","معامل الصيانة MF","Maintenance factor MF",0.8,"0.01"],["area","مساحة الغرفة (m²)","Room area (m²)",100],["target","الإضاءة المطلوبة (lux)","Target illuminance (lux)",500]],
        fn: (v) => {
          const eff = pos(v.lm, 1) * pos(v.uf, 0.6) * pos(v.mf, 0.8);
          const E = num(v.n, 0) * eff / pos(v.area, 1), need = Math.ceil(num(v.target, 0) * pos(v.area, 1) / eff);
          return [
            ["متوسط الإضاءة الحالي", "Current average illuminance", fmt(E, 0) + " lux"],
            ["العدد المطلوب للمستوى الهدف", "Luminaires needed for target", need + ""],
            ["الحكم", "Verdict", E >= num(v.target, 0) ? ["✓ يحقق المستوى المطلوب", "✓ Meets the target"] : ["✗ أقل من المطلوب", "✗ Below the target"]]
          ];
        },
        formula: "E = N × Φ × UF × MF ÷ A · N(required) = E(target) × A ÷ (Φ × UF × MF)",
        faqs: [["ما مستويات الإضاءة المعتادة؟","مكاتب ≈ 500 lux، ممرات ≈ 100–150 lux، مواقف ≈ 75 lux (EN 12464-1 وSBC 401 ومتطلبات المشروع).","Typical lux levels?","Offices ≈ 500 lux, corridors ≈ 100–150 lux, car parks ≈ 75 lux (EN 12464-1, SBC 401 and project requirements)."],["ما معامل الصيانة؟","يعكس اتساخ الوحدات وتقادم المصابيح؛ شائع 0.7–0.85 لمصابيح LED حسب البيئة.","Maintenance factor?","Reflects dirt and lamp ageing; commonly 0.7–0.85 for LED depending on environment."]]
      },
      { // 15 energy cost
        inputs: [["kw","القدرة المركبة (kW)","Connected power (kW)",50],["lf","معامل الحمل","Load factor",0.7,"0.05"],["h","ساعات التشغيل يومياً","Hours per day",10,"0.5"],["d","أيام التشغيل سنوياً","Days per year",365],["t","التعرفة (لكل kWh)","Tariff (per kWh)",0.2,"0.01"]],
        fn: (v) => {
          const kwh = num(v.kw, 0) * num(v.lf, 1) * num(v.h, 0) * num(v.d, 0);
          return [
            ["الطاقة السنوية", "Annual energy", fmt(kwh, 0) + " kWh"],
            ["التكلفة السنوية", "Annual cost", fmt(kwh * num(v.t, 0), 0)],
            ["التكلفة الشهرية", "Monthly cost", fmt(kwh * num(v.t, 0) / 12, 0)]
          ];
        },
        formula: "kWh/yr = kW × load factor × h/day × days/yr · Cost = kWh × tariff",
        faqs: [["ما العملة؟","العملة هي عملة التعرفة المُدخلة (ريال أو جنيه أو غيرهما)؛ ارجع لتعرفة شركة الكهرباء السارية.","Which currency?","The currency of the tariff you enter; check the utility's current tariff."],["ماذا عن رسوم الطلب؟","إن وُجدت رسوم حمل أقصى kVA تُضاف بشكل منفصل.","What about demand charges?","If maximum-demand kVA charges apply they are added separately."]]
      },
      { // 16 ROI
        inputs: [["inv","الاستثمار الأولي","Initial investment",100000],["sav","التوفير السنوي","Annual saving",30000],["om","تكلفة التشغيل والصيانة السنوية","Annual O&M cost",5000],["n","العمر الافتراضي (سنة)","Life (years)",10],["r","معدل الخصم (%)","Discount rate (%)",8,"0.5"]],
        fn: (v) => {
          const net = num(v.sav, 0) - num(v.om, 0), inv = pos(v.inv, 1), n = Math.max(1, Math.round(num(v.n, 10))), r = num(v.r, 0) / 100;
          const ann = r > 0 ? (1 - Math.pow(1 + r, -n)) / r : n, npv = net * ann - inv;
          return [
            ["صافي التوفير السنوي", "Net annual saving", fmt(net, 0)],
            ["فترة الاسترداد البسيطة", "Simple payback", net > 0 ? [fmt(inv / net, 2) + " سنة", fmt(inv / net, 2) + " years"] : ["لا يسترد", "No payback"]],
            ["العائد السنوي على الاستثمار", "Annual return on investment", fmt(net / inv * 100, 1) + " %"],
            ["صافي القيمة الحالية NPV", "Net present value (NPV)", fmt(npv, 0)]
          ];
        },
        formula: "Payback = I ÷ (Saving − O&M) · ROI = Net ÷ I · NPV = Net × [(1 − (1+r)^−n) ÷ r] − I",
        faqs: [["أيهما أدق: الاسترداد أم NPV؟","NPV أدق لأنه يراعي القيمة الزمنية للنقود؛ الاسترداد البسيط مؤشر سريع فقط.","Payback or NPV?","NPV is more rigorous because it accounts for the time value of money; simple payback is a quick indicator."],["هل أضيف ارتفاع الأسعار؟","يمكن تقريبه برفع التوفير السنوي أو خفض معدل الخصم.","Should I add inflation?","Approximate it by raising the annual saving or lowering the discount rate."]]
      },
      { // 17 EUI
        inputs: [["kwh","الطاقة السنوية (kWh)","Annual energy (kWh)",1200000],["a","المساحة المكيفة/الكلية (m²)","Floor area (m²)",8000],["bm","قيمة مرجعية للمقارنة (kWh/m²/yr)","Benchmark (kWh/m²/yr)",180]],
        fn: (v) => {
          const eui = num(v.kwh, 0) / pos(v.a, 1), bm = pos(v.bm, 1), dev = (eui - bm) / bm * 100;
          return [
            ["مؤشر كثافة الطاقة EUI", "Energy Use Intensity (EUI)", fmt(eui, 1) + " kWh/m²/yr"],
            ["الفرق عن المرجع", "Deviation from benchmark", (dev >= 0 ? "+" : "") + fmt(dev, 1) + " %"],
            ["الحكم", "Verdict", dev <= 0 ? ["✓ أفضل من المرجع", "✓ Better than the benchmark"] : ["⚠ أعلى من المرجع — راجع الأحمال", "⚠ Above the benchmark — review the loads"]]
          ];
        },
        formula: "EUI = Annual energy (kWh) ÷ Floor area (m²)",
        faqs: [["ما القيمة المرجعية؟","تُؤخذ من مبانٍ مماثلة أو من سنة الأساس للمبنى أو من SBC 601 ومعايير المشروع؛ لا توجد قيمة عالمية واحدة.","Which benchmark?","Use similar buildings, the building's baseline year, or SBC 601 and project criteria; there is no single global value."],["هل أستبعد المواقف؟","يُحدد ذلك بحسب تعريف المساحة المعتمد في المقارنة؛ يجب توحيده.","Exclude car parks?","It depends on the area definition used for comparison; keep it consistent."]]
      },
      { // 18 PV count
        inputs: [["e","الاستهلاك اليومي (kWh/day)","Daily energy (kWh/day)",40],["psh","ساعات الذروة الشمسية PSH","Peak sun hours PSH",5.5,"0.1"],["pr","نسبة الأداء PR","Performance ratio PR",0.75,"0.01"],["wp","قدرة اللوح (Wp)","Panel rating (Wp)",550],["pa","مساحة اللوح (m²)","Panel area (m²)",2.58,"0.01"]],
        fn: (v) => {
          const kwp = num(v.e, 0) / (pos(v.psh, 5.5) * pos(v.pr, 0.75)), n = Math.ceil(kwp * 1000 / pos(v.wp, 550));
          return [
            ["القدرة المطلوبة", "Required array size", fmt(kwp, 2) + " kWp"],
            ["عدد الألواح", "Number of panels", n + ""],
            ["القدرة الفعلية للمصفوفة", "Installed array size", fmt(n * pos(v.wp, 550) / 1000, 2) + " kWp"],
            ["المساحة التقريبية", "Approximate area", fmt(n * pos(v.pa, 2.58), 1) + " m²"]
          ];
        },
        formula: "kWp = E ÷ (PSH × PR) · N = ⌈kWp × 1000 ÷ Wp⌉",
        faqs: [["لماذا PR = 0.75؟","يجمع فواقد الحرارة والأسلاك والإنفرتر والاتساخ؛ المنظومات الجيدة بين 0.75 و0.85.","Why PR = 0.75?","It lumps temperature, wiring, inverter and soiling losses; good systems reach 0.75–0.85."],["أي PSH أستخدم؟","صمّم على أسوأ شهر (الشتاء) للمنظومات المستقلة، وعلى المتوسط السنوي للمرتبطة بالشبكة.","Which PSH?","Design on the worst month (winter) for off-grid and the annual average for grid-tied systems."]]
      },
      { // 19 solar battery
        inputs: [["e","الطاقة اليومية المطلوب تخزينها (kWh)","Daily energy to store (kWh)",20],["days","أيام الاستقلالية","Days of autonomy",1,"0.5"],["dod","عمق التفريغ DoD","Depth of discharge",0.9,"0.05"],["eff","كفاءة الدورة","Round-trip efficiency",0.92,"0.01"],["v","جهد بنك البطاريات (V)","Battery bank voltage (V)",48]],
        fn: (v) => {
          const kwh = num(v.e, 0) * pos(v.days, 1) / (pos(v.dod, 0.9) * pos(v.eff, 0.92));
          return [
            ["السعة الاسمية المطلوبة", "Required nominal capacity", fmt(kwh, 2) + " kWh"],
            ["السعة بالأمبير-ساعة", "Capacity in amp-hours", fmt(kwh * 1000 / pos(v.v, 48), 0) + " Ah @ " + fmt(pos(v.v, 48), 0) + " V"]
          ];
        },
        formula: "kWh = Daily energy × days ÷ (DoD × η) · Ah = kWh × 1000 ÷ V",
        faqs: [["ما DoD المناسب؟","≈ 0.8–0.9 لبطاريات LiFePO4 و≈ 0.5 لبطاريات الرصاص الحمضية لإطالة العمر.","Suitable DoD?","About 0.8–0.9 for LiFePO4 and about 0.5 for lead-acid to extend life."],["هل أضيف أيام غيم؟","نعم عبر زيادة أيام الاستقلالية حسب أهمية الحمل وكلفة المولد الاحتياطي.","Add cloudy days?","Yes, by increasing autonomy days according to load criticality and the cost of backup generation."]]
      },
      { // 20 shading
        inputs: [["n","عدد الألواح الكلي","Total panels",20],["nf","ألواح مظللة بالكامل","Fully shaded panels",1],["nt","ألواح مظللة بثلث واحد (Bypass يعمل)","Panels with one third shaded (bypass active)",3],["d","نسبة الإنتاج المتبقي للمظلل بالكامل (ضوء منتشر)","Residual output of fully shaded panel (diffuse)",0.15,"0.05"]],
        fn: (v) => {
          const n = pos(v.n, 1), loss = (num(v.nf, 0) * (1 - num(v.d, 0.15)) + num(v.nt, 0) / 3) / n * 100;
          return [
            ["فاقد التظليل التقديري", "Estimated shading loss", fmt(loss, 1) + " %"],
            ["الإنتاج المتبقي", "Remaining output", fmt(100 - loss, 1) + " %"]
          ];
        },
        formula: "Loss % = [ N(full) × (1 − d) + N(third) ÷ 3 ] ÷ N × 100",
        faqs: [["هل الحاسبة دقيقة للتوالي؟","هي تقدير على مستوى اللوح مع ديودات التجاوز؛ في السلسلة الواحدة قد يكون الفاقد الفعلي أكبر لأن تيار السلسلة يتحدد بأضعف لوح.","Accurate for series strings?","It is a module-level estimate with bypass diodes; in one series string the real loss can be higher because string current follows the weakest module."],["كيف أقللها؟","أعد توزيع السلاسل بحسب الظل أو استخدم محسّنات الطاقة (optimizers) أو Micro-inverters.","How to reduce it?","Re-arrange strings by shade, or use power optimisers or micro-inverters."]]
      },
      { // 21 janitorial
        inputs: [["a","المساحة (m²)","Area (m²)",5000],["pr","إنتاجية عامل النظافة (m²/hour)","Cleaner productivity (m²/hour)",200],["vis","مرات التنظيف أسبوعياً","Cleanings per week",6,"1"],["sh","ساعات العمل الفعلية للوردية","Effective hours per shift",7,"0.5"],["dw","أيام عمل العامل أسبوعياً","Working days per worker per week",6,"1"],["abs","نسبة الغياب والإجازات (%)","Absence and leave (%)",15]],
        fn: (v) => {
          const wk = pos(v.a, 1) / pos(v.pr, 200) * pos(v.vis, 1), cap = pos(v.sh, 7) * pos(v.dw, 6);
          const staff = wk / cap * (1 + num(v.abs, 0) / 100);
          return [
            ["ساعات التنظيف الأسبوعية", "Weekly cleaning hours", fmt(wk, 0) + " h"],
            ["عدد العمال المطلوب", "Required cleaners", Math.ceil(staff) + "  (" + fmt(staff, 2) + ")"]
          ];
        },
        formula: "Weekly hours = Area ÷ productivity × visits · Staff = hours ÷ (shift h × days) × (1 + absence)",
        faqs: [["ما الإنتاجية المناسبة؟","تختلف حسب نوع المساحة والتجهيزات (مكاتب، ممرات، دورات مياه)؛ استخدم معدلاتك التشغيلية الفعلية أو معدلات ISSA.","Suitable productivity?","It varies by space type and equipment; use your own measured rates or ISSA rates."],["هل أضيف مشرفاً؟","نعم، يضاف المشرفون وعمال الدورات المتخصصة وفق الهيكل التشغيلي.","Add a supervisor?","Yes, supervisors and specialist crews are added per the operating structure."]]
      },
      { // 22 guards
        inputs: [["posts","عدد نقاط الحراسة","Number of posts",3,"1"],["ch","ساعات التغطية يومياً","Coverage hours per day",24],["sh","ساعات الوردية","Shift hours",12],["dw","أيام عمل الفرد أسبوعياً","Days worked per week",6,"1"],["abs","نسبة الغياب والإجازات (%)","Absence and leave (%)",10]],
        fn: (v) => {
          const base = pos(v.posts, 1) * pos(v.ch, 24) / pos(v.sh, 12);
          const staff = base * 7 / pos(v.dw, 6) * (1 + num(v.abs, 0) / 100);
          return [
            ["مواقع الوردية اليومية", "Daily shift positions", fmt(base, 1)],
            ["عدد الأفراد المطلوب", "Required guards", Math.ceil(staff) + "  (" + fmt(staff, 2) + ")"]
          ];
        },
        formula: "Positions = posts × coverage h ÷ shift h · Guards = positions × (7 ÷ days worked) × (1 + absence)",
        faqs: [["لماذا الضرب في 7÷أيام العمل؟","لأن المنشأة تعمل 7 أيام والفرد يعمل أقل؛ ويسمى معامل الراحة (Relief Factor).","Why 7 ÷ days worked?","The site runs 7 days while each guard works fewer; this is the relief factor."],["هل يراعي نظام العمل المحلي؟","عدّل ساعات الوردية وأيام العمل بحسب نظام العمل والعقد.","Does it follow local labour rules?","Adjust shift hours and days to the labour law and contract."]]
      },
      { // 23 irrigation
        inputs: [["a","المساحة المروية (m²)","Irrigated area (m²)",2000],["eto","التبخر-نتح المرجعي ETo (mm/day)","Reference ET ETo (mm/day)",8,"0.5"],["kc","معامل المحصول Kc","Crop coefficient Kc",0.8,"0.05"],["e","كفاءة الري","Irrigation efficiency",0.75,"0.05"]],
        fn: (v) => {
          const m3 = pos(v.a, 1) * num(v.eto, 0) * num(v.kc, 0.8) / 1000 / pos(v.e, 0.75);
          return [
            ["الاحتياج اليومي", "Daily requirement", fmt(m3, 2) + " m³/day"],
            ["بالمليمتر على المساحة", "Depth over the area", fmt(num(v.eto, 0) * num(v.kc, 0.8) / pos(v.e, 0.75), 1) + " mm/day"],
            ["الاحتياج الشهري", "Monthly requirement", fmt(m3 * 30, 0) + " m³"]
          ];
        },
        formula: "V = Area × ETo × Kc ÷ 1000 ÷ Irrigation efficiency",
        faqs: [["أين أجد ETo؟","من محطات الأرصاد أو طريقة FAO-56 (Penman-Monteith)؛ في الصيف الحار قد يصل إلى 8–10 mm/day.","Where to find ETo?","From weather stations or FAO-56 (Penman-Monteith); in hot summers it can reach 8–10 mm/day."],["ما كفاءة الري؟","≈ 0.9 بالتنقيط، و≈ 0.75 بالرش، و≈ 0.6 للري السطحي.","Irrigation efficiency?","About 0.9 for drip, 0.75 for sprinklers and 0.6 for surface irrigation."]]
      },
      { // 24 parking
        inputs: [["gfa","المساحة الإنشائية (m²)","Gross floor area (m²)",10000],["ratio","عدد المواقف لكل 100 m²","Bays per 100 m²",2.5,"0.1"],["acc","نسبة مواقف ذوي الإعاقة (%)","Accessible share (%)",2,"0.5"],["ab","مساحة الموقف مع الممرات (m²)","Area per bay incl. aisles (m²)",25]],
        fn: (v) => {
          const bays = Math.ceil(pos(v.gfa, 1) / 100 * pos(v.ratio, 2.5)), acc = Math.max(1, Math.ceil(bays * num(v.acc, 2) / 100));
          return [
            ["إجمالي المواقف", "Total bays", bays + ""],
            ["مواقف ذوي الإعاقة", "Accessible bays", acc + ""],
            ["المساحة المطلوبة", "Required area", fmt(bays * pos(v.ab, 25), 0) + " m²"]
          ];
        },
        formula: "Bays = GFA ÷ 100 × ratio · Accessible = max(1, ⌈Bays × %⌉) · Area = Bays × area per bay",
        faqs: [["من أين النسبة؟","من اشتراطات البلدية ونوع الاستخدام (مكاتب، تجاري، سكني)؛ 2.5 لكل 100 m² تعادل موقفاً لكل 40 m².","Where does the ratio come from?","From municipal requirements and use type (office, retail, residential); 2.5 per 100 m² equals one bay per 40 m²."],["ونسبة ذوي الإعاقة؟","راجع كود الوصول SBC 201 واشتراطات الجهة؛ القيمة هنا مثال قابل للتعديل.","Accessible share?","Check the accessibility code SBC 201 and the authority; the value here is an editable example."]]
      },
      { // 25 SLA
        inputs: [["tot","عدد البلاغات","Total tickets",200],["ok","بلاغات ضمن زمن الاستجابة","Tickets within SLA",184],["avg","متوسط زمن الاستجابة (دقيقة)","Average response time (min)",35],["tgt","متوسط الهدف (دقيقة)","Target average (min)",30],["goal","نسبة الالتزام المستهدفة (%)","Target compliance (%)",95]],
        fn: (v) => {
          const c = num(v.ok, 0) / pos(v.tot, 1) * 100, gap = c - num(v.goal, 95);
          const avgDev = (num(v.avg, 0) - pos(v.tgt, 1)) / pos(v.tgt, 1) * 100;
          return [
            ["نسبة الالتزام بـ SLA", "SLA compliance", fmt(c, 1) + " %"],
            ["الفرق عن المستهدف", "Gap to target", [(gap >= 0 ? "+" : "") + fmt(gap, 1) + " نقطة", (gap >= 0 ? "+" : "") + fmt(gap, 1) + " pp"]],
            ["المتوسط مقابل الهدف", "Average vs target", (avgDev >= 0 ? "+" : "") + fmt(avgDev, 1) + " %"],
            ["الحكم", "Verdict", gap >= 0 && avgDev <= 0 ? ["✓ ضمن الهدف", "✓ On target"] : ["⚠ يحتاج تحسيناً", "⚠ Needs improvement"]]
          ];
        },
        formula: "Compliance % = Tickets within SLA ÷ Total tickets × 100",
        faqs: [["ما نسبة الالتزام المعتادة؟","شائع 90–98% حسب العقد ودرجة أولوية البلاغ؛ تُقاس كل أولوية على حدة.","Typical compliance?","Commonly 90–98% depending on the contract and ticket priority; measure each priority separately."],["الاستجابة أم الإصلاح؟","الاستجابة (Response) تختلف عن زمن الإصلاح (Resolution)؛ يُحسب كل منهما بمؤشره.","Response or resolution?","Response differs from resolution; track each with its own KPI."]]
      },
      { // 26 cost per m2
        inputs: [["cost","تكلفة الصيانة السنوية","Annual maintenance cost",500000],["a","المساحة (m²)","Area (m²)",10000],["rav","قيمة إحلال الأصول (RAV)","Replacement asset value (RAV)",20000000]],
        fn: (v) => {
          return [
            ["التكلفة لكل متر مربع سنوياً", "Cost per m² per year", fmt(num(v.cost, 0) / pos(v.a, 1), 2)],
            ["نسبة التكلفة إلى قيمة الأصول", "Cost as % of asset value", fmt(num(v.cost, 0) / pos(v.rav, 1) * 100, 2) + " %"]
          ];
        },
        formula: "Cost/m² = Annual maintenance cost ÷ Area · % of RAV = Cost ÷ RAV × 100",
        faqs: [["ما النسبة المعتادة من RAV؟","يُتداول 2–4% سنوياً كقاعدة تقريبية للصيانة، وتتغير بحسب عمر المبنى ونوع الأنظمة.","Typical % of RAV?","About 2–4% per year is commonly cited as a rule of thumb; it varies with building age and systems."],["هل تشمل الاستبدال؟","فصل الصيانة الوقائية والتصحيحية عن رأس المال (Capex) لمقارنة عادلة.","Does it include replacement?","Separate preventive and corrective maintenance from capital replacement for a fair comparison."]]
      },
      { // 27 availability
        inputs: [["t","فترة التشغيل المخطط (h)","Planned operating hours (h)",8760],["dt","إجمالي ساعات التوقف (h)","Total downtime (h)",120],["f","عدد الأعطال","Number of failures",6,"1"]],
        fn: (v) => {
          const T = pos(v.t, 8760), dt = Math.min(num(v.dt, 0), T), f = pos(v.f, 1);
          const mtbf = (T - dt) / f, mttr = dt / f;
          return [
            ["نسبة الإتاحة", "Availability", fmt((T - dt) / T * 100, 2) + " %"],
            ["متوسط الزمن بين الأعطال MTBF", "Mean time between failures (MTBF)", fmt(mtbf, 0) + " h"],
            ["متوسط زمن الإصلاح MTTR", "Mean time to repair (MTTR)", fmt(mttr, 1) + " h"]
          ];
        },
        formula: "A = (T − Downtime) ÷ T = MTBF ÷ (MTBF + MTTR) · MTBF = Uptime ÷ failures · MTTR = Downtime ÷ failures",
        faqs: [["كم تعني 99.9%؟","نحو 8.8 ساعة توقف في السنة (8760 ساعة).","What does 99.9% mean?","About 8.8 hours of downtime per year (8760 hours)."],["هل أحتسب الصيانة المخططة؟","يُفضَّل فصلها عن التوقف الطارئ حسب تعريف العقد (إتاحة تشغيلية مقابل إتاحة كلية).","Count planned maintenance?","Separate it from unplanned downtime per the contract definition (operational vs total availability)."]]
      }
    ];

    const CV = (r, i) => (Array.isArray(r[2]) ? r[2][i] : r[2]);
    const fmtLinesNote = (rows, i) => rows.map(r => (r[2] === "" ? "▸ " + r[i] : r[i] + ": " + CV(r, i))).join("\n");

    EXTRA_CALC_NAMES_AR.forEach((titleAr, idx) => {
      const titleEn = EXTRA_CALC_NAMES_EN[idx];
      const spec = CALC_SPECS[idx];
      const defaults = {};
      spec.inputs.forEach(i => { defaults[i[0]] = i[3]; });
      const ex = spec.fn(defaults);
      CALCULATORS.push({
        id: `calc_${idx + 4}`,
        nameAr: titleAr,
        nameEn: titleEn,
        inputs: spec.inputs.map(i => ({ key: i[0], labelAr: i[1], labelEn: i[2], val: i[3], step: i[4] || "any" })),
        calcAr: (v) => fmtLinesNote(spec.fn(v), 0),
        calcEn: (v) => fmtLinesNote(spec.fn(v), 1),
        formula: spec.formula,
        exampleAr: "مثال بالقيم الافتراضية: " + ex.filter(r => r[2] !== "").map(r => r[0] + " = " + CV(r, 0)).join(" ، "),
        exampleEn: "Example with the default values: " + ex.filter(r => r[2] !== "").map(r => r[1] + " = " + CV(r, 1)).join(", "),
        faqs: spec.faqs.map(f => ({ qAr: f[0], aAr: f[1], qEn: f[2], aEn: f[3] }))
      });
    });

    let currentLang = "ar";
    let activeCalcId = "pf";
    let expandedModules = { 1: true, 2: true };
    let openNotes = {};
    let activeResourceTab = "topics";
    let selectedMepSystem = "EL-TR";
    let selectedMepPeriod = "1M";
    let openTopicGalleries = { filters: false, balancing: false };
    const GALLERY_LABELS = {
      filters: { ar: "مخططات فلاتر الهواء (3 لوحات)", en: "Air Filter Diagrams (3 plates)" },
      balancing: { ar: "مخططات موازنة الهواء (10 لوحات)", en: "Air Balancing Diagrams (10 plates)" }
    };
    const galleryLabel = (key, open) => {
      const isAr = currentLang === "ar", l = GALLERY_LABELS[key];
      return (open ? "▾ " : "▸ ") + (isAr ? (open ? "إخفاء " : "عرض ") + l.ar : (open ? "Hide " : "Show ") + l.en);
    };
    window.toggleTopicGallery = function(key) {
      openTopicGalleries[key] = !openTopicGalleries[key];
      const body = document.getElementById("gal_" + key), btn = document.getElementById("galToggle_" + key);
      if (body) body.hidden = !openTopicGalleries[key];
      if (btn) {
        btn.textContent = galleryLabel(key, openTopicGalleries[key]);
        btn.setAttribute("aria-expanded", String(openTopicGalleries[key]));
      }
    };

    const MEP_PM_SYSTEMS = [
      {
        code: "EL-TR",
        deptAr: "1. قسم الكهرباء (Electrical)", deptEn: "1. Electrical Department",
        nameAr: "1. المحولات الكهربائية (Transformers)", nameEn: "1. Transformers (EL-TR)",
        metaLabelsAr: ["المبنى / المحطة", "رمز المحول (Tag)", "القدرة (kVA) / النوع", "الرقم التسلسلي"],
        metaLabelsEn: ["Building / Station", "Transformer Tag", "Rating (kVA) / Type", "Serial Number"],
        periods: {
          "1M": {
            formCode: "1-EL-TR", num: 1, titleAr: "نموذج صيانة وقائية: المحولات الكهربائية (شهري - 1M)", titleEn: "Transformers Preventive Maintenance (Monthly - 1M)",
            safetyAr: "تنبيه السلامة: الالتزام بمعدات الوقاية الشخصية (PPE) وعدم فتح أي حواجز عازلة أثناء التشغيل.",
            safetyEn: "Safety Alert: Wear full PPE and do not open any insulating barriers while energized.",
            readingsAr: ["حرارة الملفات (WTI °C)", "حرارة الزيت (OTI °C)", "مستوى الزيت (%)", "لون السيليكا جيل (أزرق/برتقالي/وردي)"],
            readingsEn: ["Winding Temp (WTI °C)", "Oil Temp (OTI °C)", "Oil Level (%)", "Silica Gel Color (Blue/Orange/Pink)"],
            itemsAr: [
              "قراءة وتسجيل درجات حرارة الملفات والزيت (WTI / OTI) ومقارنتها بنسبة التحميل",
              "فحص مستوى الزيت في خزان التمدد (Conservator) والتأكد من عدم وجود تسريبات حول الجوانات",
              "فحص مجفف الهواء (Breather) ولون مادة السيليكا جيل (استبدالها عند تحولها للوردي)",
              "الاستماع للأصوات غير الطبيعية (طنين زائد أو فرقعة داخلية)",
              "فحص نظافة غرفة المحولات، الإضاءة، التهوية، وخلوها من الرطوبة أو القوارض"
            ],
            itemsEn: [
              "Read and log winding & oil temperatures (WTI / OTI) vs. load percentage",
              "Inspect conservator oil level and verify zero gasket leaks",
              "Check air breather and silica gel color (replace if turned pink)",
              "Listen for abnormal humming or internal crackling noises",
              "Inspect transformer room cleanliness, lighting, ventilation & moisture/pest absence"
            ]
          },
          "3M": {
            formCode: "EL-TR-3M", num: 2, titleAr: "نموذج صيانة وقائية: المحولات الكهربائية (ربع سنوي - 3M)", titleEn: "Transformers Preventive Maintenance (Quarterly - 3M)",
            safetyAr: "تنبيه السلامة: تطبيق إجراءات العزل الآمن (LOTO) في حال تنظيف العوازل أو فتح دوائر التحكم بالمراوح.",
            safetyEn: "Safety Alert: Apply LOTO procedures when cleaning bushings or opening fan control circuits.",
            readingsAr: ["حرارة الملفات / الزيت (WTI/OTI °C)", "حالة المراوح والحماية (سليمة / تحتاج صيانة)"],
            readingsEn: ["Winding / Oil Temp (WTI/OTI °C)", "Fans & Protection Status (Healthy / Needs Service)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) وتسجيل القراءات الأساسية",
              "فحص عمل مراوح التبريد (Cooling Fans) ونظام التحكم الخاص بها يدوياً وأوتوماتيكياً",
              "تنظيف العوازل (Bushings) من الغبار والأتربة أثناء التوقف المبرمج",
              "فحص قراءات وسلامة أجهزة الحماية والإنذار (Buchholz Relay، مؤشرات الضغط والحرارة)",
              "فحص إحكام أبواب الخزانة وسلامة أقفال الأمان (Interlocks)"
            ],
            itemsEn: [
              "Complete all Monthly (1M) inspection items and log baseline readings",
              "Test cooling fans and manual/automatic fan control operation",
              "Clean bushings from dust and dirt during scheduled outage",
              "Inspect protection & alarm devices (Buchholz Relay, pressure & temp gauges)",
              "Check enclosure door sealing and safety interlocks"
            ]
          },
          "6M": {
            formCode: "6-EL-TR", num: 3, titleAr: "نموذج صيانة وقائية: المحولات الكهربائية (نصف سنوي - 6M)", titleEn: "Transformers Preventive Maintenance (Semi-Annual - 6M)",
            safetyAr: "تنبيه السلامة: المسح الحراري يتم أثناء التشغيل بالحمولة الطبيعية مع الحفاظ على مسافة الأمان الكهربائي.",
            safetyEn: "Safety Alert: IR thermography scan is performed under normal load while maintaining electrical clearance.",
            readingsAr: ["نسبة التحميل أثناء الفحص (%)", "أعلى درجة حرارة مرصودة (°C)", "حالة التأريض (سليم / يحتاج ربط)"],
            readingsEn: ["Load % During Scan", "Max Observed Temperature (°C)", "Grounding Status (Sound / Needs Tightening)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) والربع سنوي (3M)",
              "إجراء مسح حراري (IR Thermography Scan) لنقاط التوصيل والكابلات والجسم الخارجي",
              "فحص تأريض جسم المحول ونقطة التعادل (Neutral Grounding) والتأكد من سلامة الموصلات",
              "فحص حالة دهان الجسم الخارجي ومعالجة أي نقاط صدأ أو تآكل"
            ],
            itemsEn: [
              "Complete all Monthly (1M) and Quarterly (3M) inspection items",
              "Conduct IR Thermography scan on termination points, cables & tank body",
              "Inspect transformer tank & neutral grounding conductors and connections",
              "Inspect exterior paint condition and treat any rust or corrosion spots"
            ]
          },
          "12M": {
            formCode: "12-EL-TR", num: 4, titleAr: "نموذج صيانة وقائية: المحولات الكهربائية (سنوي - 12M)", titleEn: "Transformers Preventive Maintenance (Annual Shutdown - 12M)",
            safetyAr: "تحذير حرج (Shutdown & LOTO): يتطلب هذا الفحص فصل التيار الكامل من الجهد المتوسط والمنخفض وتفريغ الشحنات وتأريض الملفات قبل العمل.",
            safetyEn: "Critical Warning (Shutdown & LOTO): Requires full HV/LV isolation, discharge, and winding earthing before work.",
            readingsAr: ["نتائج Megger (HV-E / LV-E / HV-LV)", "نتيجة BDV الزيت (kV)", "تصريح العمل (PTW)"],
            readingsEn: ["Megger Results (HV-E / LV-E / HV-LV)", "Oil BDV Result (kV)", "Permit to Work (PTW)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري والربع سنوي والنصف سنوي",
              "أخذ عينة من زيت المحول لتحليل الغازات الذائبة (DGA) واختبار جهد الانهيار (BDV) والحموضة",
              "اختبار مقاومة العزل (Megger) بين الملفات والأرضي (HV-E, LV-E, HV-LV)",
              "اختبار نسبة التحويل (TTR) ومقاومة الملفات (Winding Resistance)",
              "إعادة ربط وتثبيت جميع التوصيلات والبراغي بمفتاح العزم (Torque Wrench) وتنظيف الملفات"
            ],
            itemsEn: [
              "Complete all Monthly, Quarterly and Semi-Annual inspection items",
              "Collect transformer oil sample for DGA, breakdown voltage (BDV) & acidity tests",
              "Perform Megger insulation resistance test (HV-E, LV-E, HV-LV)",
              "Perform Turns Ratio (TTR) and Winding Resistance tests",
              "Re-torque all terminations with calibrated torque wrench and clean windings"
            ]
          }
        }
      },
      {
        code: "EL-DB",
        deptAr: "1. قسم الكهرباء (Electrical)", deptEn: "1. Electrical Department",
        nameAr: "2. لوحات التوزيع والقواطع (RMU, MDB, SMDB, ATS)", nameEn: "2. Distribution Boards & Switchgear (EL-DB)",
        metaLabelsAr: ["المبنى / الغرفة", "رمز اللوحة (Panel Tag)", "نوع اللوحة (RMU/MDB/SMDB)", "السعة الأمبيرية (A)"],
        metaLabelsEn: ["Building / Room", "Panel Tag", "Panel Type (RMU/MDB/SMDB)", "Ampere Rating (A)"],
        periods: {
          "1M": {
            formCode: "1-EL-DB", num: 5, titleAr: "نموذج صيانة وقائية: لوحات التوزيع والقواطع (شهري - 1M)", titleEn: "RMU, Switchgear, MDB & SMDB (Monthly - 1M)",
            safetyAr: "تنبيه السلامة: الفحص ظاهري من خارج اللوحة عبر العدادات الرقمية؛ يُمنع فتح الأغطية الداخلية دون عزل.",
            safetyEn: "Safety Alert: Visual external inspection via digital meters; do not open internal covers without isolation.",
            readingsAr: ["الجهد (V): L1-L2 / L2-L3 / L3-L1", "التيار (A): L1 / L2 / L3", "معامل القدرة (PF)", "حرارة الغرفة / ضغط SF6"],
            readingsEn: ["Voltage (V): L1-L2 / L2-L3 / L3-L1", "Current (A): L1 / L2 / L3", "Power Factor (PF)", "Room Temp / SF6 Pressure"],
            itemsAr: [
              "تسجيل قراءات الفولتية، التيار لكل فاز (L1, L2, L3)، معامل القدرة (PF)، والتردد",
              "فحص لمبات البيان (Indication Lamps) وأجهزة القياس والتأكد من عملها",
              "فحص نظافة غرفة الكهرباء، درجة حرارتها، وخلوها من الرطوبة أو القوارض",
              "فحص ضغط غاز SF6 في وحدات الربط الحلقي (RMU) والتأكد من بقاء المؤشر في المنطقة الخضراء"
            ],
            itemsEn: [
              "Log voltage, per-phase current (L1, L2, L3), power factor (PF) & frequency",
              "Verify indication lamps and digital metering instruments",
              "Check electrical room cleanliness, ambient temp & moisture/pest absence",
              "Check SF6 gas pressure gauge on RMUs (confirm needle in green zone)"
            ]
          },
          "3M": {
            formCode: "EL-DB-3M", num: 6, titleAr: "نموذج صيانة وقائية: لوحات التوزيع والقواطع (ربع سنوي - 3M)", titleEn: "RMU, Switchgear, MDB & SMDB (Quarterly - 3M)",
            safetyAr: "تنبيه السلامة: ارتداء بدلة الحماية من القوس الكهربائي Arc Flash PPE أثناء التصوير الحراري للوحات المفتوحة.",
            safetyEn: "Safety Alert: Wear Arc Flash PPE during IR thermography of open energized panels.",
            readingsAr: ["أعلى حرارة في المسح الحراري (°C)", "حالة المراوح والسخانات (تعمل / معطلة)"],
            readingsEn: ["Max IR Scan Temperature (°C)", "Fans & Heaters Status (Working / Faulty)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) وتسجيل قراءات الأحمال",
              "إجراء فحص حراري بالأشعة تحت الحمراء (IR Thermography) للقواطع والبارات والكابلات تحت الحمل",
              "فحص عمل سخانات منع التكثيف (Anti-condensation Heaters) والثرموستات داخل اللوحات",
              "تنظيف فلاتر التهوية والمراوح الخاصة باللوحات الكهربائية"
            ],
            itemsEn: [
              "Complete all Monthly (1M) inspection items and log load readings",
              "Perform IR Thermography scan on breakers, busbars & cables under load",
              "Check anti-condensation heaters and thermostats inside panels",
              "Clean ventilation filters and cooling fans of electrical panels"
            ]
          },
          "6M": {
            formCode: "6-EL-DB", num: 7, titleAr: "نموذج صيانة وقائية: لوحات التوزيع والقواطع (نصف سنوي - 6M)", titleEn: "Capacitor Banks & ATS Testing (Semi-Annual - 6M)",
            safetyAr: "تنبيه تشغيلي: التنسيق المسبق مع الإدارة قبل محاكاة انقطاع التيار لاختبار مفتاح التحويل الأوتوماتيكي (ATS).",
            safetyEn: "Operational Alert: Coordinate with facility management before simulating power outage for ATS testing.",
            readingsAr: ["معامل القدرة بعد التحسين (PF)", "زمن تحويل ATS (ثانية)"],
            readingsEn: ["Power Factor After Correction (PF)", "ATS Transfer Time (sec)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) والربع سنوي (3M)",
              "فحص مكثفات تحسين معامل القدرة (Capacitor Banks): قياس تيار كل مرحلة والتأكد من عدم انتفاخها",
              "فحص سلامة الكونتاكتورات والفيوزات الخاصة بمراحل المكثفات",
              "اختبار عمل مفاتيح التحويل الأوتوماتيكي (ATS) ومحاكاة انقطاع التيار للتأكد من زمن الاستجابة والتحويل"
            ],
            itemsEn: [
              "Complete all Monthly (1M) and Quarterly (3M) inspection items",
              "Inspect Capacitor Banks: measure per-step current and check for swelling",
              "Verify contactors and HRC fuses for capacitor bank stages",
              "Test Automatic Transfer Switches (ATS) via simulated outage and verify transfer timing"
            ]
          },
          "12M": {
            formCode: "12-EL-DB", num: 8, titleAr: "نموذج صيانة وقائية: لوحات التوزيع والقواطع (سنوي - 12M)", titleEn: "Switchgear & Busbars Annual Maintenance (12M)",
            safetyAr: "تحذير حرج (Shutdown & LOTO): فصل التيار بالكامل وتأريض البارات قبل التنظيف الداخلي أو شد التوصيلات.",
            safetyEn: "Critical Warning (Shutdown & LOTO): Fully isolate power and earth busbars before internal cleaning or torquing.",
            readingsAr: ["مقاومة التأريض (Ω < 1-2)", "نتيجة حقن القواطع (مطابق / يحتاج معايرة)"],
            readingsEn: ["Earth Pit Resistance (Ω < 1-2)", "Breaker Injection Result (Pass / Needs Calibration)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري والربع سنوي والنصف سنوي",
              "تنظيف اللوحات والبارات (Busbars) والعوازل من الداخل بالمكنسة الصناعية والمنظفات العازلة",
              "اختبار القواطع الرئيسية (ACB/MCCB/CB) بالحقن الأساسي والثانوي لمرحلات الحماية",
              "فحص الميكانيزم الميكانيكي للقواطع وتشحيم الأجزاء المتحركة بالشحم المعتمد",
              "شد جميع توصيلات البارات والكابلات بمفتاح العزم ووضع علامات الفحص (Torque Seal)",
              "قياس مقاومة شبكة التأريض الأرضية (Earth Pit Resistance) والتأكد من أنها أقل من 1-2 أوم"
            ],
            itemsEn: [
              "Complete all Monthly, Quarterly and Semi-Annual inspection items",
              "Clean internal panels, busbars & insulators with industrial vacuum and dielectric cleaner",
              "Test main breakers (ACB/MCCB) via primary/secondary injection",
              "Inspect breaker mechanical operating mechanisms and lubricate moving parts",
              "Torque all busbar and cable terminations and apply torque seal marks",
              "Measure earth pit resistance and verify < 1-2 Ohms"
            ]
          }
        }
      },
      {
        code: "EL-MV",
        deptAr: "1. قسم الكهرباء (Electrical)", deptEn: "1. Electrical Department",
        nameAr: "3. مفاتيح الجهد المتوسط (MV Switchgear 11-33kV)", nameEn: "3. MV Switchgear 11-33kV (EL-MV)",
        metaLabelsAr: ["المحطة / غرفة الجهد المتوسط", "رمز السويتش جير (MV Tag)", "الجهد التشغيلي (11/13.8/33 kV)", "عدد الخلايا (Panels)"],
        metaLabelsEn: ["Substation / MV Room", "MV Switchgear Tag", "Operating Voltage (kV)", "Number of Panels"],
        periods: {
          "1M": {
            formCode: "1-EL-MV", num: 9, titleAr: "نموذج صيانة وقائية: السويتش جير الجهد المتوسط (شهري - 1M)", titleEn: "MV Switchgear 11-33kV (Monthly - 1M)",
            safetyAr: "تحذير الجهد المتوسط: الفحص ظاهري من خارج الخلايا فقط؛ يُمنع الاقتراب أو فتح أبواب الخلايا أو الاقتراب من البارات الحية تحت أي ظرف.",
            safetyEn: "MV Warning: External visual inspection only; never open cell doors or approach live busbars.",
            readingsAr: ["حرارة / رطوبة الغرفة (°C / %)", "جهد DC الفصل والتحكم (110/48/24V DC)"],
            readingsEn: ["Room Temp / Humidity (°C / %)", "DC Tripping & Control Voltage (V DC)"],
            itemsAr: [
              "تسجيل قراءات عدادات الجهد المتوسط (kV)، التيار لكل فاز (A)، القدرة (MW/MVAR)، ومعامل القدرة",
              "فحص ضغط غاز SF6 في جميع الخلايا والتأكد من وجود المؤشر في المنطقة الخضراء",
              "فحص حالة مرحلات الحماية الرقمية (Protection Relays) والتأكد من خلوها من رسائل الأعطال (Trip/Fault)",
              "فحص شواحن وبطاريات تيار الفصل والتحكم (110V/48V/24V DC Tripping & Control Supply)",
              "الاستماع لعدم وجود صوت تفريغ جزئي أو أزيز (Corona / Partial Discharge) وفحص تكييف ونظافة الغرفة"
            ],
            itemsEn: [
              "Record MV meters: voltage (kV), phase currents (A), power (MW/MVAR) & PF",
              "Check SF6 gas pressure in all panels (confirm needle in green zone)",
              "Inspect digital protection relays and verify no active Trip/Fault flags",
              "Check DC tripping & control battery chargers and supply voltage",
              "Listen for corona/partial discharge noise and verify room HVAC & cleanliness"
            ]
          },
          "3M": {
            formCode: "EL-MV-3M", num: 10, titleAr: "نموذج صيانة وقائية: السويتش جير الجهد المتوسط (ربع سنوي - 3M)", titleEn: "IR Thermography & Ultrasound PD Scan (Quarterly - 3M)",
            safetyAr: "تنبيه السلامة: يتم الفحص الحراري وفحص الموجات فوق الصوتية عبر نوافذ الفحص (IR Windows) دون فتح الخلايا الحية.",
            safetyEn: "Safety Alert: Perform IR & Ultrasound PD scanning through IR inspection windows without opening live cells.",
            readingsAr: ["أعلى درجة حرارة مرصودة (°C)", "نتيجة فحص التفريغ الجزئي (dB - طبيعي/مرتفع)"],
            readingsEn: ["Max IR Temperature (°C)", "Partial Discharge Result (dB - Normal/High)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) وتسجيل قراءات التشغيل",
              "إجراء مسح حراري بالأشعة تحت الحمراء (IR) لنهايات كابلات الجهد المتوسط والبارات عبر نوافذ الفحص",
              "إجراء فحص التفريغ الجزئي بالموجات فوق الصوتية (Ultrasonic / TEV Partial Discharge) لجميع الخلايا",
              "فحص سخانات منع التكثيف (Space Heaters) والثرموستات داخل حجرات الكابلات والتحكم"
            ],
            itemsEn: [
              "Complete all Monthly (1M) inspection items and log operating readings",
              "Perform IR thermography on MV cable terminations & busbars via IR windows",
              "Perform Ultrasonic / TEV Partial Discharge scan across all MV panels",
              "Inspect space heaters and thermostats inside cable and control compartments"
            ]
          },
          "6M": {
            formCode: "6-EL-MV", num: 11, titleAr: "نموذج صيانة وقائية: السويتش جير الجهد المتوسط (نصف سنوي - 6M)", titleEn: "DC Battery Bank & Interlocks Check (Semi-Annual - 6M)",
            safetyAr: "تنبيه السلامة: التأكد من جاهزية نظام التيار المستمر (110V DC) كونه المصدر الأساسي لفصل القواطع وقت الأعطال.",
            safetyEn: "Safety Alert: Ensure 110V DC system readiness as primary tripping power during faults.",
            readingsAr: ["جهد بنك البطاريات الكلي (V DC)", "مؤشرات VPIS لجميع الفازات"],
            readingsEn: ["Total DC Battery Bank Voltage (V DC)", "VPIS Indicators Across All Phases"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) والربع سنوي (3M)",
              "قياس فولتية والمقاومة الداخلية لكل بطارية في بنك بطاريات الفصل والتحكم (110V DC Battery Bank)",
              "فحص لمبات بيان وجود الجهد (VPIS - Voltage Presence Indicating System) على جميع الخلايا",
              "فحص سلامة الأقفال الميكانيكية والمفاتيح التبادلية (Mechanical Key Interlocks) ظاهرياً وتنظيف المحطة"
            ],
            itemsEn: [
              "Complete all Monthly (1M) and Quarterly (3M) inspection items",
              "Measure individual cell voltage & internal resistance of 110V DC battery bank",
              "Verify Voltage Presence Indicating System (VPIS) lamps on all panels",
              "Visually inspect mechanical key interlocks and clean substation"
            ]
          },
          "12M": {
            formCode: "12-EL-MV", num: 12, titleAr: "نموذج صيانة وقائية واختبارات السويتش جير الجهد المتوسط (سنوي - 12M)", titleEn: "VCB/SF6 Breaker Tests, CRM, IR & Relay Injection (12M)",
            safetyAr: "تحذير حرج (MV Shutdown, LOTO & Earthing): لا يُسمح بفتح أي خلية إلا بعد إصدار تصريح فصل الجهد المتوسط، التحقق من انعدام الجهد، وإغلاق سكينة التأريض (Earth Switch).",
            safetyEn: "Critical Warning (MV Shutdown, LOTO & Earthing): Never open a panel without MV PTW, dead-line verification, and closed Earth Switch.",
            readingsAr: ["مقاومة العزل IR (L1/L2/L3 GΩ)", "مقاومة التلامس CRM (L1/L2/L3 μΩ)", "زمن الفصل/التوصيل (Open/Close ms)", "اختبار حقن المرحلات"],
            readingsEn: ["IR Megger (L1/L2/L3 GΩ)", "CRM Micro-ohm (L1/L2/L3 μΩ)", "Breaker Timing (Open/Close ms)", "Relay Injection Trip"],
            itemsAr: [
              "سحب القاطع للخارج (Rack-Out)، تنظيف حجرة القاطع والعوازل، وتشحيم نقاط التلامس المتحركة (Spouts)",
              "اختبار مقاومة العزل (IR Megger) للقاطع (مفتوح ومغلق) والبارات الرئيسية (Phase-Phase & Phase-Earth)",
              "اختبار مقاومة التلامس (Contact Resistance - Micro-ohmmeter 100A DC) لكل فاز من أقطاب القاطع",
              "اختبار زمن الفتح والإغلاق (Breaker Timing & Travel Test): قياس زمن الفصل (Opening) والتوصيل (Closing) والتزامن",
              "اختبار سلامة التفريغ لقواطع التفريغ VCB (Vacuum Bottle Integrity / Hi-Pot Test)",
              "اختبار مرحلات الحماية (Secondary Injection Test): حقن التيار والجهد للمرحلات (50/51, 50/51N) والتحقق من فصل القاطع فعلياً",
              "اختبار التشابك الميكانيكي والكهربائي (Mechanical/Electrical Interlocks) وشد توصيلات كابلات الجهد المتوسط"
            ],
            itemsEn: [
              "Rack-out breaker, clean cubicle & insulators, and lubricate moving spouts",
              "Perform IR Megger test on breaker (open/closed) & main busbars (Ph-Ph & Ph-E)",
              "Perform 100A DC Contact Resistance (CRM) micro-ohmmeter test per phase",
              "Perform Breaker Timing & Travel test (opening, closing & pole discrepancy)",
              "Perform Vacuum Bottle Integrity / Hi-Pot test for VCB breakers",
              "Perform Secondary Injection test on protection relays (50/51, 50/51N) with actual trip",
              "Verify mechanical/electrical interlocks and torque MV cable terminations"
            ]
          }
        }
      },
      {
        code: "EL-GN",
        deptAr: "1. قسم الكهرباء (Electrical)", deptEn: "1. Electrical Department",
        nameAr: "4. المولدات الاحتياطية وأنظمة UPS", nameEn: "4. Standby Generators & UPS Systems (EL-GN)",
        metaLabelsAr: ["المبنى / الغرفة", "رمز المولد / UPS", "قدرة المولد / UPS (kVA)", "عداد ساعات التشغيل"],
        metaLabelsEn: ["Building / Room", "Generator / UPS Tag", "Rating (kVA)", "Running Hours Meter"],
        periods: {
          "1M": {
            formCode: "1-EL-GN", num: 13, titleAr: "نموذج صيانة وقائية: المولدات وأنظمة UPS (شهري - 1M)", titleEn: "Generators & UPS Systems (Monthly - 1M)",
            safetyAr: "تنبيه السلامة: التأكد من كفاءة تهوية غرفة المولد وخلو مسار العادم من العوائق قبل التشغيل التجريبي.",
            safetyEn: "Safety Alert: Ensure generator room ventilation and unobstructed exhaust path before test run.",
            readingsAr: ["ضغط زيت / حرارة المولد (Bar / °C)", "مستوى الوقود / جهد البطارية (% / V)", "نسبة تحميل UPS (L1/L2/L3 %)", "وضع التشغيل بعد الفحص (Auto/Normal)"],
            readingsEn: ["Oil Pressure / Coolant Temp (Bar / °C)", "Fuel Level / Battery V (% / V)", "UPS Load % (L1/L2/L3)", "Post-Check Mode (Auto/Normal)"],
            itemsAr: [
              "المولد: تشغيل بدون حمل (No-Load) لمدة 15-30 دقيقة ومراقبة استقرار المحرك",
              "المولد: تسجيل ضغط الزيت، حرارة سائل التبريد، فولتية الشاحن، ومستوى الوقود في الخزان",
              "UPS: فحص شاشة الإنذارات والتأكد من خلوها من أي أعطال نشطة",
              "UPS: قراءة فولتية الدخل والخرج، التردد، ونسبة التحميل على كل فاز"
            ],
            itemsEn: [
              "Generator: Run at No-Load for 15-30 minutes and monitor engine stability",
              "Generator: Log oil pressure, coolant temp, charger voltage & fuel tank level",
              "UPS: Inspect alarm display and verify zero active faults",
              "UPS: Record input/output voltages, frequency & per-phase load percentage"
            ]
          },
          "3M": {
            formCode: "EL-GN-3M", num: 14, titleAr: "نموذج صيانة وقائية: المولدات وأنظمة UPS (ربع سنوي - 3M)", titleEn: "Generators & UPS Systems (Quarterly - 3M)",
            safetyAr: "تنبيه السلامة: ارتداء نظارات وقفازات واقية من الأحماض عند فحص بطاريات المولد و UPS.",
            safetyEn: "Safety Alert: Wear acid-resistant goggles and gloves when inspecting generator and UPS batteries.",
            readingsAr: ["أقل فولتية خلية UPS (V)", "حرارة غرفة البطاريات (20-25 °C)"],
            readingsEn: ["Lowest UPS Cell Voltage (V)", "Battery Room Temperature (20-25 °C)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M)",
              "المولد: فحص كثافة ومستوى سائل البطاريات وتنظيف الأقطاب ودهنها بالشحم العازل",
              "المولد: فحص شد وحالة سيور المروحة والدينامو، وتفريغ الماء والرواسب من فلاتر الوقود",
              "UPS: قياس المقاومة الداخلية وفولتية كل بطارية على حدة (Cell Voltage & Impedance)",
              "UPS: فحص درجة حرارة غرفة البطاريات والتأكد من بقائها بين 20-25 درجة مئوية"
            ],
            itemsEn: [
              "Complete all Monthly (1M) inspection items",
              "Generator: Check battery electrolyte level/SG, clean terminals & apply dielectric grease",
              "Generator: Inspect fan/alternator belts tension and drain water/sediment from fuel filters",
              "UPS: Measure individual cell voltage and internal impedance",
              "UPS: Verify battery room ambient temperature stays within 20-25°C"
            ]
          },
          "6M": {
            formCode: "6-EL-GN", num: 15, titleAr: "نموذج صيانة وقائية: المولدات وأنظمة UPS (نصف سنوي - 6M)", titleEn: "Generators & UPS Systems (Semi-Annual - 6M)",
            safetyAr: "تنبيه السلامة: وضع مفتاح المولد على وضع الإيقاف (OFF) وفصل أصابع البطارية قبل تغيير الزيت والفلاتر.",
            safetyEn: "Safety Alert: Set generator selector to OFF and disconnect battery terminals before oil/filter change.",
            readingsAr: ["كمية الزيت المستبدل (لتر)", "فلاتر مستبدلة (زيت / وقود / هواء)"],
            readingsEn: ["Replaced Oil Quantity (Liters)", "Replaced Filters (Oil / Fuel / Air)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) والربع سنوي (3M)",
              "المولد: تغيير زيت المحرك وفلاتر الزيت والوقود والهواء (أو حسب ساعات التشغيل أيهما أقرب)",
              "المولد: فحص سخان كتلة المحرك (Block Heater) ومستوى وتركيز سائل التبريد (Coolant)",
              "UPS: تنظيف اللوحات الإلكترونية والمراوح الداخلية، وفحص التوصيلات الحرارية"
            ],
            itemsEn: [
              "Complete all Monthly (1M) and Quarterly (3M) inspection items",
              "Generator: Replace engine oil, oil filters, fuel filters & air filters (or per running hours)",
              "Generator: Check engine block heater and coolant level/concentration",
              "UPS: Clean internal electronic boards & cooling fans and inspect thermal connections"
            ]
          },
          "12M": {
            formCode: "12-EL-GN", num: 16, titleAr: "نموذج صيانة وقائية: المولدات وأنظمة UPS (سنوي - 12M)", titleEn: "Load Bank & Battery Discharge Test (Annual - 12M)",
            safetyAr: "تنبيه تشغيلي: تأمين كابلات بنك الأحمال ووضع حواجز أمان حول منطقة التفريغ الحراري أثناء الاختبار.",
            safetyEn: "Operational Alert: Secure load bank cables and place safety barriers around heat exhaust zone.",
            readingsAr: ["أقصى حرارة / ضغط زيت بالاختبار (°C / Bar)", "زمن صمود UPS الفعلي (دقيقة)"],
            readingsEn: ["Max Temp / Oil Pressure During Test (°C / Bar)", "Actual UPS Autonomy Time (min)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري والربع سنوي والنصف سنوي",
              "المولد: إجراء اختبار التحميل الكامل ببنك أحمال (Load Bank Test) لمدة 2-4 ساعات (25%, 50%, 75%, 100%)",
              "المولد: فحص أنظمة الإيقاف الوقائي (High Temp / Low Oil Pressure / Overspeed Shutdown)",
              "UPS: إجراء اختبار تفريغ البطاريات (Battery Discharge Test) للتحقق من زمن الصمود الفعلي تحت الحمل"
            ],
            itemsEn: [
              "Complete all Monthly, Quarterly and Semi-Annual inspection items",
              "Generator: Perform 2-4 hour Load Bank test (25%, 50%, 75%, 100% steps)",
              "Generator: Test protective safety shutdowns (High Temp, Low Oil Pressure, Overspeed)",
              "UPS: Perform Battery Discharge test to verify actual runtime under load"
            ]
          }
        }
      },
      {
        code: "HV-CH",
        deptAr: "2. قسم التكييف والتهوية (HVAC)", deptEn: "2. HVAC Department",
        nameAr: "5. المبردات المركزية (Chillers - Air/Water Cooled)", nameEn: "5. Central Chillers (HV-CH)",
        metaLabelsAr: ["المبنى / الموقع", "رمز المبرد (Chiller Tag)", "القدرة التبريدية (TR) / النوع", "نوع الفريون"],
        metaLabelsEn: ["Building / Location", "Chiller Tag", "Capacity (TR) / Type", "Refrigerant Type"],
        periods: {
          "1M": {
            formCode: "1-HV-CH", num: 17, titleAr: "نموذج صيانة وقائية: المبردات المركزية (شهري - 1M)", titleEn: "Chillers Preventive Maintenance (Monthly - 1M)",
            safetyAr: "تنبيه السلامة: ارتداء واقي السمع والنظارات الواقية داخل غرفة المبردات، وعدم العبث بصمامات الأمان.",
            safetyEn: "Safety Alert: Wear hearing and eye protection inside chiller plant; never tamper with relief valves.",
            readingsAr: ["حرارة CHW دخول / خروج (°C)", "أمبير الضاغط (1 / 2 A)", "ضغط السحب / الطرد (PSI)", "نسبة التحميل (%)"],
            readingsEn: ["CHW Supply / Return Temp (°C)", "Compressor Amps (1 / 2 A)", "Suction / Discharge Pressure (PSI)", "Load Percentage (%)"],
            itemsAr: [
              "تسجيل درجات حرارة دخول وخروج المياه المثلجة (Chilled Water Supply/Return)",
              "تسجيل ضغوط السحب والطرد (Suction/Discharge Pressure) وأمبير الضواغط",
              "فحص زجاجة البيان (Sight Glass) للتأكد من عدم وجود فقاعات أو رطوبة في دائرة الفريون",
              "فحص مفاتيح تدفق المياه (Flow Switches) والتأكد من عملها الصحيح لحماية المبخر من التجمد",
              "فحص مستوى زيت الضواغط في زجاجة البيان وخلو الدائرة من آثار تسريب الزيت"
            ],
            itemsEn: [
              "Log Chilled Water Supply & Return temperatures",
              "Log suction & discharge pressures and compressor running currents",
              "Inspect sight glass for bubbles or moisture indication in refrigerant circuit",
              "Verify water flow switches operation to protect evaporator from freezing",
              "Check compressor oil level in sight glass and verify zero oil leaks"
            ]
          },
          "3M": {
            formCode: "HV-CH-3M", num: 18, titleAr: "نموذج صيانة وقائية: المبردات المركزية (ربع سنوي - 3M)", titleEn: "Chillers Preventive Maintenance (Quarterly - 3M)",
            safetyAr: "تنبيه السلامة: فصل التيار عن المبرد (LOTO) أثناء غسيل المكثف بالماء لتجنب الصعق الكهربائي أو تلف لوحات التحكم.",
            safetyEn: "Safety Alert: Isolate chiller power (LOTO) during condenser water washing to prevent shock or panel damage.",
            readingsAr: ["فرق الضغط عبر المبخر (PSI/Bar)", "نظافة المكثف والمصافي"],
            readingsEn: ["Evaporator Differential Pressure (PSI/Bar)", "Condenser & Strainers Cleanliness"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) وتسجيل قراءات التشغيل",
              "تنظيف زعانف المكثف (Condenser Coils) في المبردات المبردة بالهواء بالماء بضغط مناسب",
              "فحص وتنظيف مصافي المياه (Strainers) على خطوط دخول المياه للمبخر",
              "فحص عمل صمامات التمدد الإلكترونية (EXV) وحساسات الضغط والحرارة"
            ],
            itemsEn: [
              "Complete all Monthly (1M) inspection items and log operating readings",
              "Wash air-cooled condenser coils with appropriate water pressure",
              "Inspect and clean water strainers on evaporator inlet lines",
              "Check Electronic Expansion Valves (EXV) and pressure/temperature sensors"
            ]
          },
          "6M": {
            formCode: "6-HV-CH", num: 19, titleAr: "نموذج صيانة وقائية: المبردات المركزية (نصف سنوي - 6M)", titleEn: "Chillers Preventive Maintenance (Semi-Annual - 6M)",
            safetyAr: "تنبيه السلامة: عزل مصدر الكهرباء (LOTO) قبل فتح لوحة التحكم أو قياس مقاومة عزل ملفات الضاغط.",
            safetyEn: "Safety Alert: Isolate electrical power (LOTO) before opening control panel or testing compressor winding insulation.",
            readingsAr: ["نتيجة فحص حموضة الزيت (سليم / حمضي)", "مقاومة عزل الضاغط (MΩ)"],
            readingsEn: ["Oil Acid Test Result (Normal / Acidic)", "Compressor Insulation Resistance (MΩ)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) والربع سنوي (3M)",
              "سحب عينة من زيت الضاغط لفحص الحموضة (Acid Test) والرطوبة",
              "فحص وإحكام ربط التوصيلات الكهربائية للضواغط والمراوح والكونتاكتورات",
              "قياس مقاومة العزل لملفات الضواغط والمراوح باستخدام جهاز Megger"
            ],
            itemsEn: [
              "Complete all Monthly (1M) and Quarterly (3M) inspection items",
              "Sample compressor oil for Acid Test and moisture check",
              "Inspect and tighten electrical terminations for compressors, fans & contactors",
              "Measure insulation resistance of compressor and fan windings using Megger"
            ]
          },
          "12M": {
            formCode: "12-HV-CH", num: 20, titleAr: "نموذج صيانة وقائية: المبردات المركزية (سنوي - 12M)", titleEn: "Chillers Annual Overhaul & Calibration (12M)",
            safetyAr: "تنبيه السلامة: التأكد من التهوية الجيدة عند فحص التسريبات أو تنظيف الأنابيب الميكانيكي، وتطبيق LOTO.",
            safetyEn: "Safety Alert: Ensure proper ventilation during leak testing or mechanical tube brushing, and apply LOTO.",
            readingsAr: ["فحص التسريبات الإلكتروني", "معايرة الحساسات و BMS"],
            readingsEn: ["Electronic Leak Check", "Sensors & BMS Calibration"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري والربع سنوي والنصف سنوي",
              "فحص تسريبات الفريون بدقة باستخدام كاشف التسرب الإلكتروني، وفحص سلامة صمامات الأمان (Relief Valves)",
              "في المبردات المبردة بالماء (Water Cooled): تنظيف أنابيب المكثف ميكانيكياً لإزالة الترسبات (Tube Brushing)",
              "معايرة جميع حساسات الحرارة والضغط وأجهزة التحكم، والتحقق من ربطها بنظام إدارة المباني (BMS)"
            ],
            itemsEn: [
              "Complete all Monthly, Quarterly and Semi-Annual inspection items",
              "Perform electronic refrigerant leak detection and inspect safety relief valves",
              "For Water-Cooled Chillers: mechanically brush condenser tubes to remove scale",
              "Calibrate all temperature/pressure sensors & controllers and verify BMS integration"
            ]
          }
        }
      },
      {
        code: "HV-AH",
        deptAr: "2. قسم التكييف والتهوية (HVAC)", deptEn: "2. HVAC Department",
        nameAr: "6. وحدات مناولة الهواء والملف والمروحة (AHU & FCU)", nameEn: "6. Air Handling & Fan Coil Units (HV-AH)",
        metaLabelsAr: ["المبنى / الطابق", "رمز الوحدة (AHU/FCU Tag)", "المنطقة المخدومة", "معدل تدفق الهواء (CFM)"],
        metaLabelsEn: ["Building / Floor", "AHU/FCU Tag", "Served Zone", "Airflow Rate (CFM)"],
        periods: {
          "1M": {
            formCode: "1-HV-AH", num: 21, titleAr: "نموذج صيانة وقائية: وحدات مناولة الهواء AHU & FCU (شهري - 1M)", titleEn: "Air Handling & Fan Coil Units (Monthly - 1M)",
            safetyAr: "تنبيه السلامة: إيقاف تشغيل الوحدة وعزل المفتاح المحلي (Isolator) قبل فتح أبواب المروحة أو فحص السيور.",
            safetyEn: "Safety Alert: Stop unit and isolate local isolator switch before opening fan doors or checking belts.",
            readingsAr: ["فرق ضغط الفلتر (Pa)", "حرارة هواء الإمداد / الراجع (°C)"],
            readingsEn: ["Filter Differential Pressure (Pa)", "Supply / Return Air Temp (°C)"],
            itemsAr: [
              "فحص وتنظيف أو استبدال فلاتر الهواء الابتدائية (Pre-filters) وقياس فرق الضغط عبر الفلتر",
              "فحص حوض تصريف مياه التكثيف (Drain Pan) وخط الصرف والتأكد من عدم انسداده ووضع أقراص منع الطحالب",
              "فحص حالة وشد السيور (V-Belts) ومحاذاة البكرات (Pulley Alignment) في وحدات AHU",
              "ملاحظة أي اهتزازات أو أصوات غير طبيعية من المروحة أو المحرك"
            ],
            itemsEn: [
              "Inspect, clean or replace air pre-filters and measure filter differential pressure",
              "Check condensate drain pan & drain line for blockage and place anti-algae tablets",
              "Inspect V-belt tension/condition and pulley alignment on AHU units",
              "Check for abnormal vibration or noise from fan or motor"
            ]
          },
          "3M": {
            formCode: "HV-AH-3M", num: 22, titleAr: "نموذج صيانة وقائية: وحدات مناولة الهواء AHU & FCU (ربع سنوي - 3M)", titleEn: "Air Handling & Fan Coil Units (Quarterly - 3M)",
            safetyAr: "تنبيه السلامة: عزل الوحدة كهربائياً قبل تنظيف ريش المروحة أو استبدال الفلاتر الثانوية.",
            safetyEn: "Safety Alert: Isolate unit electrically before cleaning blower wheel blades or replacing bag filters.",
            readingsAr: ["حالة الفلاتر الثانوية (نظيفة / مستبدلة)", "حالة الصمامات والمشغلات (تستجيب بدقة)"],
            readingsEn: ["Secondary Filters Status (Clean / Replaced)", "Valves & Actuators Status (Responsive)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M)",
              "تنظيف الفلاتر الثانوية (Bag Filters) أو استبدالها حسب قراءة فرق الضغط",
              "فحص عمل الصمامات الثلاثية أو الثنائية (Motorized Control Valves) والمشغلات (Actuators) واستجابتها",
              "فحص ريش المروحة (Blower Wheel) ونظافتها لضمان عدم حدوث اهتزازات"
            ],
            itemsEn: [
              "Complete all Monthly (1M) inspection items",
              "Clean or replace secondary bag filters per differential pressure reading",
              "Test 2-way/3-way motorized control valves and actuators response",
              "Inspect and clean blower wheel blades to prevent imbalance vibration"
            ]
          },
          "6M": {
            formCode: "6-HV-AH", num: 23, titleAr: "نموذج صيانة وقائية: وحدات مناولة الهواء AHU & FCU (نصف سنوي - 6M)", titleEn: "Coil Cleaning & Bearing Lubrication (Semi-Annual - 6M)",
            safetyAr: "تنبيه السلامة: استخدام مواد تنظيف ملفات غير حمضية ومعتمدة، وتأمين العزل الكهربائي أثناء الغسيل.",
            safetyEn: "Safety Alert: Use approved non-acidic coil cleaners and maintain electrical isolation during washing.",
            readingsAr: ["حالة ملفات التبريد بعد الغسيل", "حالة كراسي التحميل (تم التشحيم)"],
            readingsEn: ["Cooling Coils Status Post-Wash", "Bearings Status (Lubricated)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) والربع سنوي (3M)",
              "غسيل ملفات التبريد (Cooling Coils) بمواد تنظيف مخصصة غير حمضية لتحسين التبادل الحراري",
              "تمشيط زعانف الملفات (Fin Combing) في حال وجود انبعاجات تعيق مرور الهواء",
              "تشحيم كراسي التحميل (Bearings) للمراوح والمحركات وفق الكمية المحددة من المصنع"
            ],
            itemsEn: [
              "Complete all Monthly (1M) and Quarterly (3M) inspection items",
              "Wash cooling coils with approved non-acidic chemical cleaner for optimal heat transfer",
              "Comb bent coil fins where airflow is restricted",
              "Lubricate fan and motor bearings per manufacturer grease specification"
            ]
          },
          "12M": {
            formCode: "12-HV-AH", num: 24, titleAr: "نموذج صيانة وقائية: وحدات مناولة الهواء AHU & FCU (سنوي - 12M)", titleEn: "Air Handling & Fan Coil Units (Annual - 12M)",
            safetyAr: "تنبيه السلامة: عزل الوحدة كهربائياً (LOTO) قبل فحص لوحة التحكم الداخلية أو معايرة مخمدات الهواء.",
            safetyEn: "Safety Alert: Isolate unit electrically (LOTO) before inspecting internal control panel or calibrating dampers.",
            readingsAr: ["تيار المحرك المقاس (L1 / L2 / L3 A)", "حالة العزل والجوانات (سليمة / مستبدلة)"],
            readingsEn: ["Measured Motor Current (L1/L2/L3 A)", "Insulation & Gaskets Status (Sound / Replaced)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري والربع سنوي والنصف سنوي",
              "فحص شامل للعزل الحراري الداخلي للوحدة، وإحكام إغلاق الأبواب والمفصلات (Gaskets) لمنع تسرب الهواء",
              "فحص مخمدات الهواء (Dampers) والتأكد من حركتها الكاملة (0-100%) ومعايرتها",
              "فحص وشد التوصيلات الكهربائية داخل لوحة التحكم الخاصة بالوحدة وقياس تيار المحرك"
            ],
            itemsEn: [
              "Complete all Monthly, Quarterly and Semi-Annual inspection items",
              "Inspect internal thermal insulation and door gaskets to prevent air leakage",
              "Inspect air dampers for full 0-100% stroke travel and calibrate actuators",
              "Inspect and tighten electrical connections inside unit control panel and log motor amps"
            ]
          }
        }
      },
      {
        code: "HV-PM",
        deptAr: "2. قسم التكييف والتهوية (HVAC)", deptEn: "2. HVAC Department",
        nameAr: "7. مضخات المياه المثلجة وأبراج التبريد (Pumps & CT)", nameEn: "7. Chilled Water Pumps & Cooling Towers (HV-PM)",
        metaLabelsAr: ["المبنى / الموقع", "رمز المضخة / البرج", "معدل التدفق (GPM)", "ضغط التصميم (Bar)"],
        metaLabelsEn: ["Building / Location", "Pump / Cooling Tower Tag", "Flow Rate (GPM)", "Design Pressure (Bar)"],
        periods: {
          "1M": {
            formCode: "1-HV-PM", num: 25, titleAr: "نموذج صيانة وقائية: المضخات وأبراج التبريد (شهري - 1M)", titleEn: "Chilled Water Pumps & Cooling Towers (Monthly - 1M)",
            safetyAr: "تنبيه السلامة: الحذر من الأسطح الرطبة والمنزلقة حول المضخات وأبراج التبريد، وارتداء حذاء السلامة المقاوم للانزلاق.",
            safetyEn: "Safety Alert: Beware of wet/slippery surfaces around pumps & cooling towers; wear slip-resistant safety shoes.",
            readingsAr: ["ضغط السحب / الطرد (Bar)", "مستوى مياه برج التبريد (طبيعي / منخفض)"],
            readingsEn: ["Suction / Discharge Pressure (Bar)", "Cooling Tower Basin Level (Normal / Low)"],
            itemsAr: [
              "فحص الاهتزازات والضوضاء غير الطبيعية في المضخات أثناء التشغيل",
              "التأكد من عدم وجود تسريب في مانع التسرب الميكانيكي (Mechanical Seal) والوصلات",
              "تسجيل قراءات ضغط السحب والطرد للمضخات ومطابقتها للقيم التصميمية",
              "فحص مستوى المياه وحوض برج التبريد وعمل صمام العوامة للتعويض (Make-up Water)"
            ],
            itemsEn: [
              "Check pumps for abnormal vibration or noise during operation",
              "Verify zero leakage at mechanical seals and pipe flanges/joints",
              "Log pump suction and discharge pressures vs. design values",
              "Check cooling tower basin water level and make-up float valve operation"
            ]
          },
          "3M": {
            formCode: "HV-PM-3M", num: 26, titleAr: "نموذج صيانة وقائية: المضخات وأبراج التبريد (ربع سنوي - 3M)", titleEn: "Pumps & Cooling Towers (Quarterly - 3M)",
            safetyAr: "تنبيه السلامة: ارتداء القفازات والكمامة الواقية عند التعامل مع كيماويات معالجة المياه أو تنظيف فوهات الأبراج.",
            safetyEn: "Safety Alert: Wear protective gloves and mask when handling water treatment chemicals or cleaning tower nozzles.",
            readingsAr: ["قراءة pH / الموصلية (pH / TDS ppm)", "نظافة المصافي والفوهات"],
            readingsEn: ["pH / Conductivity Reading (pH / TDS ppm)", "Strainers & Nozzles Cleanliness"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M)",
              "عزل وتنظيف مصافي المياه (Y-Strainers) قبل المضخات",
              "فحص كفاءة نظام المعالجة الكيميائية للمياه (قياس الأس الهيدروجيني pH والموصلية الكهربائية TDS)",
              "تنظيف فوهات الرش (Nozzles) في أبراج التبريد والتأكد من توزيع المياه بانتظام"
            ],
            itemsEn: [
              "Complete all Monthly (1M) inspection items",
              "Isolate and clean Y-strainers upstream of pumps",
              "Verify chemical water treatment performance (pH and TDS conductivity)",
              "Clean spray nozzles in cooling towers and ensure uniform water distribution"
            ]
          },
          "6M": {
            formCode: "6-HV-PM", num: 27, titleAr: "نموذج صيانة وقائية: المضخات وأبراج التبريد (نصف سنوي - 6M)", titleEn: "Shaft Alignment & Lubrication (Semi-Annual - 6M)",
            safetyAr: "تنبيه السلامة: تطبيق LOTO وإزالة واقي الكوبلنغ (Coupling Guard) لفحص استقامة المحور ثم إعادته فوراً.",
            safetyEn: "Safety Alert: Apply LOTO, remove coupling guard for alignment check, and reinstall immediately.",
            readingsAr: ["نتيجة استقامة المحور (ضمن الحدود)", "حالة الكوبلنغ والتشحيم"],
            readingsEn: ["Shaft Alignment Result (Within Tolerance)", "Coupling & Lubrication Status"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) والربع سنوي (3M)",
              "فحص استقامة المحور (Shaft Alignment) بين المضخة والمحرك باستخدام أجهزة الليزر أو الساعة القياسية",
              "فحص مطاط الكوبلنغ (Coupling Element) والتأكد من عدم تآكله أو تشققه",
              "تشحيم كراسي التحميل للمضخات ومراوح أبراج التبريد بالشحم الموصى به"
            ],
            itemsEn: [
              "Complete all Monthly (1M) and Quarterly (3M) inspection items",
              "Check pump-to-motor shaft alignment using laser or dial indicator",
              "Inspect flexible coupling element for wear or cracking",
              "Lubricate pump and cooling tower fan bearings with recommended grease"
            ]
          },
          "12M": {
            formCode: "12-HV-PM", num: 28, titleAr: "نموذج صيانة وقائية: المضخات وأبراج التبريد (سنوي - 12M)", titleEn: "Cooling Tower Disinfection & Valves Overhaul (12M)",
            safetyAr: "تنبيه السلامة: ارتداء بدلة الحماية الكاملة والكمامات عند تطهير برج التبريد للوقاية من بكتيريا الليجيونيلا.",
            safetyEn: "Safety Alert: Wear full protective suit and respirator during cooling tower disinfection against Legionella.",
            readingsAr: ["حالة التعقيم والتطهير (وفق المواصفة)", "حالة الحشوات والصمامات"],
            readingsEn: ["Disinfection Status (Compliant)", "Fill Media & Valves Status"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري والربع سنوي والنصف سنوي",
              "تفريغ وتنظيف حوض برج التبريد بالكامل وتطهيره من البكتيريا (خاصة بكتيريا الليجيونيلا)",
              "فحص حشوات التبريد (Fill Media) وموانع الرذاذ (Drift Eliminators) واستبدال التالف منها",
              "فحص صمامات عدم الرجوع (Check Valves) وصمامات العزل والموازنة (Balancing Valves)"
            ],
            itemsEn: [
              "Complete all Monthly, Quarterly and Semi-Annual inspection items",
              "Drain, clean and disinfect cooling tower basin against bacteria (Legionella)",
              "Inspect fill media and drift eliminators and replace damaged sections",
              "Inspect check valves, isolation valves & balancing valves"
            ]
          }
        }
      },
      {
        code: "HV-DX",
        deptAr: "2. قسم التكييف والتهوية (HVAC)", deptEn: "2. HVAC Department",
        nameAr: "8. وحدات التكييف المدمجة والمنفصلة ومراوح الشفط (DX/VRF/Fans)", nameEn: "8. Package Units, VRF/Split & Exhaust Fans (HV-DX)",
        metaLabelsAr: ["المبنى / السطح", "رمز الوحدة / المروحة", "نوع النظام (Package/VRF/Split/Fan)", "القدرة (TR / CFM)"],
        metaLabelsEn: ["Building / Roof", "Unit / Fan Tag", "System Type (Package/VRF/Split/Fan)", "Capacity (TR / CFM)"],
        periods: {
          "1M": {
            formCode: "1-HV-DX", num: 29, titleAr: "نموذج صيانة وقائية: التكييف المدمج والمنفصل ومراوح الشفط (شهري - 1M)", titleEn: "Package Units, VRF/Split & Exhaust Fans (Monthly - 1M)",
            safetyAr: "تنبيه السلامة: فصل القاطع الكهربائي المحلي للوحدة أو المروحة قبل إزالة الأغطية أو تنظيف الفلاتر.",
            safetyEn: "Safety Alert: Switch off local electrical isolator before removing covers or cleaning filters.",
            readingsAr: ["حرارة الهواء المجهز (°C)", "حالة مراوح الشفط (تعمل بكفاءة)"],
            readingsEn: ["Supply Air Temperature (°C)", "Exhaust Fans Status (Operating Efficiently)"],
            itemsAr: [
              "تنظيف فلاتر الهواء للوحدات الداخلية والمجمعة والتأكد من سلامة إطاراتها",
              "فحص تصريف مياه التكثيف (Drain Line) ومضخات الرفع الصغيرة (Condensate Pumps)",
              "فحص مراوح الشفط والتهوية والتدخين (Exhaust & Smoke Fans): السيور، الاهتزاز، واتجاه الدوران",
              "قراءة درجات حرارة هواء التبريد والتأكد من عدم وجود رموز أعطال على الثرموستات أو لوحة VRF"
            ],
            itemsEn: [
              "Clean air filters on indoor and packaged units and check frame integrity",
              "Inspect condensate drain lines and small condensate lift pumps",
              "Inspect exhaust, ventilation & smoke fans: belts, vibration & rotation direction",
              "Log supply air temperatures and check thermostat / VRF controller for fault codes"
            ]
          },
          "3M": {
            formCode: "HV-DX-3M", num: 30, titleAr: "نموذج صيانة وقائية: التكييف المدمج والمنفصل ومراوح الشفط (ربع سنوي - 3M)", titleEn: "Package Units, VRF/Split & Exhaust Fans (Quarterly - 3M)",
            safetyAr: "تنبيه السلامة: عزل الوحدة كهربائياً أثناء غسيل ملفات المكثف الخارجية بالماء.",
            safetyEn: "Safety Alert: Electrically isolate unit while washing outdoor condenser coils with water.",
            readingsAr: ["ضغط الفريون سحب / طرد (PSI)", "أمبير الضاغط المقاس (A)"],
            readingsEn: ["Refrigerant Suction / Discharge (PSI)", "Measured Compressor Amps (A)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M)",
              "غسيل ملفات المكثف الخارجية (Outdoor Condenser Coils) بالماء لإزالة الأتربة والأملاح",
              "قياس ضغوط الفريون (السحب والطرد) وأمبير الضواغط ومراوح التكثيف",
              "تنظيف ريش مراوح الشفط وفحص مخمدات عدم الرجوع (Backdraft Dampers)"
            ],
            itemsEn: [
              "Complete all Monthly (1M) inspection items",
              "Wash outdoor condenser coils with water to remove dust and salt deposits",
              "Measure refrigerant suction/discharge pressures and compressor/fan amps",
              "Clean exhaust fan blades and inspect backdraft dampers"
            ]
          },
          "6M": {
            formCode: "6-HV-DX", num: 31, titleAr: "نموذج صيانة وقائية: التكييف المدمج والمنفصل ومراوح الشفط (نصف سنوي - 6M)", titleEn: "Package Units, VRF/Split & Exhaust Fans (Semi-Annual - 6M)",
            safetyAr: "تنبيه السلامة: تطبيق LOTO قبل فحص التوصيلات الكهربائية أو تشحيم محامل المراوح.",
            safetyEn: "Safety Alert: Apply LOTO before inspecting electrical terminations or lubricating fan bearings.",
            readingsAr: ["حالة ملفات المبخر (نظيفة ومعقمة)", "سلامة الكونتاكتورات والمكثفات"],
            readingsEn: ["Evaporator Coils Status (Clean & Sanitized)", "Contactors & Capacitors Status"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) والربع سنوي (3M)",
              "غسيل ملفات المبخر الداخلية (Evaporator Coils) بمواد تنظيف آمنة وتعقيم حوض التصريف",
              "فحص الكونتاكتورات، المكثفات (Capacitors)، وشد التوصيلات الكهربائية داخل الوحدة",
              "تشحيم كراسي التحميل لمراوح الشفط والوحدات المجمعة وفحص قواعد منع الاهتزاز"
            ],
            itemsEn: [
              "Complete all Monthly (1M) and Quarterly (3M) inspection items",
              "Clean indoor evaporator coils with safe coil cleaner and sanitize drain pan",
              "Inspect contactors, capacitors and tighten electrical terminals inside unit",
              "Lubricate exhaust/packaged fan bearings and check anti-vibration mounts"
            ]
          },
          "12M": {
            formCode: "12-HV-DX", num: 32, titleAr: "نموذج صيانة وقائية: التكييف المدمج والمنفصل ومراوح الشفط (سنوي - 12M)", titleEn: "Smoke Fans Fire Mode & VRF/DX Annual Overhaul (12M)",
            safetyAr: "تنبيه تشغيلي: التنسيق مع قسم إنذار الحريق لاختبار تشغيل مراوح سحب الدخان وتضغيط السلالم في وضع الطوارئ.",
            safetyEn: "Operational Alert: Coordinate with Fire Alarm team to test smoke extraction & stair pressurization fans in fire mode.",
            readingsAr: ["اختبار مراوح الدخان مع الحريق (ناجح 100%)", "ضغط تضغيط السلالم (Pa)", "حالة العزل الخارجي"],
            readingsEn: ["Smoke Fans Fire Mode Test (100% Pass)", "Stair Pressurization (Pa)", "External Insulation Status"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري والربع سنوي والنصف سنوي",
              "فحص العزل الحراري لأنابيب الفريون الخارجية ومجاري الهواء (Ducts) ومعالجة أي تلف",
              "اختبار تشغيل مراوح سحب الدخان وتضغيط السلالم (Smoke & Pressurization Fans) مع إشارة الحريق",
              "فحص سخانات التدفئة الكهربائية (Electric Heaters) وقواطع الحماية الحرارية (Overload)"
            ],
            itemsEn: [
              "Complete all Monthly, Quarterly and Semi-Annual inspection items",
              "Inspect external refrigerant pipe & ductwork insulation and repair damage",
              "Test smoke extract & stair pressurization fans activation via fire alarm signal",
              "Inspect electric duct heaters and thermal overload relays"
            ]
          }
        }
      },
      {
        code: "LC-FA",
        deptAr: "3. قسم التيار الخفيف والإنذار (Low Current & FA)", deptEn: "3. Low Current & Fire Alarm Dept.",
        nameAr: "9. نظام إنذار الحريق والإخلاء الصوتي (Fire Alarm & PA)", nameEn: "9. Fire Alarm & Voice Evacuation System (LC-FA)",
        metaLabelsAr: ["المبنى / الموقع", "رمز اللوحة (FACP Tag)", "الشركة المصنعة / الطراز", "عدد الحلقات (Loops)"],
        metaLabelsEn: ["Building / Location", "FACP Tag", "Manufacturer / Model", "Number of Loops"],
        periods: {
          "1M": {
            formCode: "1-LC-FA", num: 33, titleAr: "نموذج صيانة وقائية: نظام إنذار الحريق (شهري - 1M)", titleEn: "Fire Alarm System - NFPA 72 (Monthly - 1M)",
            safetyAr: "تنبيه تشغيلي: إشعار غرفة التحكم والأمن قبل إجراء اختبار المصابيح والصوتيات للوحة الحريق.",
            safetyEn: "Operational Alert: Notify control room and security before running FACP lamp & buzzer test.",
            readingsAr: ["فولتية الشاحن / البطاريات (V)", "عدد الأعطال / العزل باللوحة (0 أعطال / 0 عزل)"],
            readingsEn: ["Charger / Battery Voltage (V)", "Active Faults / Isolations (0 Faults / 0 Isolations)"],
            itemsAr: [
              "فحص لوحة التحكم الرئيسية (FACP) واللوحات الفرعية للتأكد من خلوها من الأعطال أو إشارات العزل",
              "فحص شاحن البطاريات وقياس فولتية البطاريات الاحتياطية تحت الحمل ونظافة الأقطاب",
              "إجراء اختبار المصابيح والصوتيات للوحة (Lamp & Buzzer Test)",
              "فحص بصري عشوائي لكواشف الدخان والحرارة وكواسر الزجاج للتأكد من عدم وجود عوائق أو أغطية"
            ],
            itemsEn: [
              "Inspect main FACP and repeater panels for zero faults or disabled zones",
              "Check battery charger, measure backup battery voltage under load & clean terminals",
              "Perform panel Lamp & Buzzer self-test",
              "Visual spot-check of smoke/heat detectors and MCPs for obstructions or covers"
            ]
          },
          "3M": {
            formCode: "LC-FA-3M", num: 34, titleAr: "نموذج صيانة وقائية: نظام إنذار الحريق (ربع سنوي - 3M)", titleEn: "Fire Alarm 25% Device Testing (Quarterly - 3M)",
            safetyAr: "تنبيه تشغيلي: عزل مخارج الربط (Outputs) مع أنظمة الإطفاء والمصاعد والتكييف مؤقتاً قبل اختبار الكواشف، ثم إعادتها.",
            safetyEn: "Operational Alert: Temporarily isolate interface outputs (suppression, lifts, HVAC) before detector testing, then restore.",
            readingsAr: ["نسبة التغطية التراكمية (25%/50%/75%/100%)", "إعادة تفعيل مخارج الربط (Normal)"],
            readingsEn: ["Cumulative Coverage (25%/50%/75%/100%)", "Interface Outputs Restored (Normal)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M)",
              "اختبار 25% من كواشف الدخان ببخاخ الدخان المعتمد وكواشف الحرارة وكواسر الزجاج ومطابقة عنوانها",
              "فحص عمل الأجراس والسارينات والفلاشات (Sounders & Strobes) ووضوح الصوت",
              "فحص وحدات المراقبة والتحكم (Monitor & Control Modules) المرتبطة بصمامات الرش الآلي"
            ],
            itemsEn: [
              "Complete all Monthly (1M) inspection items",
              "Test 25% of smoke detectors (approved aerosol), heat detectors & MCPs and verify addressing",
              "Verify bells, sounders & strobes audibility and visual operation",
              "Test Monitor & Control modules interfaced with sprinkler valves"
            ]
          },
          "6M": {
            formCode: "6-LC-FA", num: 35, titleAr: "نموذج صيانة وقائية: نظام إنذار الحريق (نصف سنوي - 6M)", titleEn: "Detectors Cleaning & Voice Evac (Semi-Annual - 6M)",
            safetyAr: "تنبيه تشغيلي: استخدام السقالات أو السلالم الآمنة المعتمدة عند تنظيف الكواشف في الأسقف المرتفعة.",
            safetyEn: "Operational Alert: Use certified scaffolding or ladders when cleaning high-ceiling detectors.",
            readingsAr: ["حالة كواشف الشعاع (مستقيمة ونظيفة)", "وضوح الصوت (dB)"],
            readingsEn: ["Beam Detectors Status (Aligned & Clean)", "Voice Clarity Level (dB)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) والربع سنوي (3M)",
              "تنظيف جميع كواشف الدخان من الأتربة والغبار باستخدام الهواء الجاف المخصص لتقليل الإنذارات الكاذبة",
              "اختبار كواشف الشعاع الضوئي (Beam Detectors) في الصالات والمستودعات والتأكد من استقامة الشعاع",
              "فحص نظام الإخلاء الصوتي (Voice Evacuation / PA) ووضوح الرسائل المسجلة والميكروفون اليدوي"
            ],
            itemsEn: [
              "Complete all Monthly (1M) and Quarterly (3M) inspection items",
              "Clean all smoke detectors with dry canned air to minimize false alarms",
              "Test optical beam detectors in halls/warehouses and verify beam alignment",
              "Test Voice Evacuation / PA system recorded messages and handheld paging mic"
            ]
          },
          "12M": {
            formCode: "12-LC-FA", num: 36, titleAr: "نموذج صيانة وقائية: نظام إنذار الحريق (سنوي - 12M)", titleEn: "Cause & Effect Integration & Battery Discharge (12M)",
            safetyAr: "تنبيه تشغيلي: إجراء اختبار التكامل الشامل خارج أوقات الذروة وبحضور مسؤولي الكهرباء والتكييف والأمن.",
            safetyEn: "Operational Alert: Conduct full Cause & Effect integration test off-peak with Electrical, HVAC & Security leads.",
            readingsAr: ["نتيجة سيناريو Cause & Effect (ناجح 100%)", "فولتية البطاريات بعد التفريغ (V)"],
            readingsEn: ["Cause & Effect Matrix Result (100% Pass)", "Post-Discharge Battery Voltage (V)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري والربع سنوي والنصف سنوي",
              "اختبار تكامل الأنظمة (Cause & Effect): إغلاق مخمدات الحريق، إيقاف AHU، استدعاء المصاعد، وفتح الأبواب",
              "اختبار تفريغ البطاريات (24 ساعة استعداد + 5-15 دقيقة إنذار) وفق متطلبات NFPA 72",
              "مراجعة ونسخ برمجة اللوحة احتياطياً (Configuration Backup) ومطابقة المخططات التنفيذية"
            ],
            itemsEn: [
              "Complete all Monthly, Quarterly and Semi-Annual inspection items",
              "Test full Cause & Effect matrix: fire dampers close, AHUs stop, lifts recall, doors release",
              "Perform 24h standby + 5-15 min alarm battery discharge test per NFPA 72",
              "Backup panel configuration file and verify against As-Built drawings"
            ]
          }
        }
      },
      {
        code: "LC-BM",
        deptAr: "3. قسم التيار الخفيف والإنذار (Low Current & FA)", deptEn: "3. Low Current & Fire Alarm Dept.",
        nameAr: "10. نظام إدارة المباني الذكية (BMS & DDC)", nameEn: "10. Building Management System (LC-BM)",
        metaLabelsAr: ["غرفة التحكم / الخادم", "اسم برنامج BMS / الإصدار", "إجمالي وحدات DDC", "عدد الوحدات المتصلة (Online)"],
        metaLabelsEn: ["Control Room / Server", "BMS Software / Version", "Total DDC Controllers", "Online Controllers Count"],
        periods: {
          "1M": {
            formCode: "1-LC-BM", num: 37, titleAr: "نموذج صيانة وقائية: نظام إدارة المباني BMS (شهري - 1M)", titleEn: "Building Management System (Monthly - 1M)",
            safetyAr: "تنبيه تشغيلي: عدم تغيير أي نقاط ضبط (Setpoints) أو إلغاء عزل أي نقطة دون تنسيق مع مهندس التشغيل.",
            safetyEn: "Operational Alert: Do not alter setpoints or release overrides without coordinating with operations engineer.",
            readingsAr: ["عدد النقاط المعزولة (Overridden)", "تزامن الوقت والتاريخ (متطابق)"],
            readingsEn: ["Overridden Points Count", "Time & Date Synchronization (Synced)"],
            itemsAr: [
              "مراجعة سجل الإنذارات (Alarm History) وتحليل الأعطال المتكررة أو النقاط المعزولة يدوياً (Overridden)",
              "فحص حالة الاتصال (Communication Status) بين الخادم الرئيسي ووحدات التحكم الميدانية (DDC)",
              "التحقق من دقة التوقيت والتاريخ عبر جميع وحدات التحكم لضمان دقة الجداول الزمنية (Time Schedules)"
            ],
            itemsEn: [
              "Review Alarm History and analyze recurring faults or manually overridden points",
              "Check communication status between main BMS server and field DDC controllers",
              "Verify date/time synchronization across all controllers for accurate time schedules"
            ]
          },
          "3M": {
            formCode: "LC-BM-3M", num: 38, titleAr: "نموذج صيانة وقائية: نظام إدارة المباني BMS (ربع سنوي - 3M)", titleEn: "DDC Panels & I/O Inspection (Quarterly - 3M)",
            safetyAr: "تنبيه السلامة: التأكد من عدم ملامسة أطراف الجهد العالي (220V) داخل لوحات DDC أثناء تنظيف الفلاتر.",
            safetyEn: "Safety Alert: Avoid contact with 220V power terminals inside DDC panels while cleaning filters.",
            readingsAr: ["فولتية مزودات الطاقة (24.0V ± 5%)", "حالة المرحلات ونقاط I/O"],
            readingsEn: ["Power Supply Voltage (24.0V ± 5%)", "Relays & I/O Points Status"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M)",
              "فحص لوحات التحكم (DDC Panels): تنظيف الفلاتر والمراوح وإغلاق أبواب اللوحات بإحكام",
              "قياس خرج مزودات الطاقة (24V AC/DC Power Supplies) والتأكد من استقرارها",
              "فحص حالة المرحلات (Relays) ونقاط الإدخال والإخراج (DI/DO, AI/AO) واستجابتها لأوامر التحكم"
            ],
            itemsEn: [
              "Complete all Monthly (1M) inspection items",
              "Inspect DDC panels: clean enclosure filters/fans and secure panel doors",
              "Measure 24V AC/DC power supply outputs and verify voltage stability",
              "Check relays and DI/DO, AI/AO points response to control commands"
            ]
          },
          "6M": {
            formCode: "6-LC-BM", num: 39, titleAr: "نموذج صيانة وقائية: نظام إدارة المباني BMS (نصف سنوي - 6M)", titleEn: "Sensor Calibration & Full Backup (Semi-Annual - 6M)",
            safetyAr: "تنبيه تشغيلي: استخدام أجهزة قياس مرجعية معايرة (Calibrated Reference Meters) عند فحص دقة الحساسات.",
            safetyEn: "Operational Alert: Use calibrated reference instruments when verifying field sensor accuracy.",
            readingsAr: ["نتيجة معايرة الحساسات (ضمن هامش الدقة)", "حالة النسخة الاحتياطية (تم الحفظ بنجاح)"],
            readingsEn: ["Sensor Calibration Result (Within Tolerance)", "Full Backup Status (Saved Successfully)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) والربع سنوي (3M)",
              "معايرة الحساسات الحرجة (درجة الحرارة، الرطوبة، الضغط التفاضلي للماء والهواء) ومقارنتها بالمرجع",
              "معايرة حساسات أول وثاني أكسيد الكربون (CO / CO2) في مواقف السيارات وصالات التجمع",
              "أخذ نسخة احتياطية كاملة (Full System Backup) لقاعدة البيانات، الرسومات، وبرامج وحدات DDC"
            ],
            itemsEn: [
              "Complete all Monthly (1M) and Quarterly (3M) inspection items",
              "Calibrate critical sensors (temp, RH, water/air differential pressure) against reference",
              "Calibrate CO / CO2 sensors in parking garages and assembly halls",
              "Take full system backup of BMS database, graphics & DDC controller programs"
            ]
          },
          "12M": {
            formCode: "12-LC-BM", num: 40, titleAr: "نموذج صيانة وقائية: نظام إدارة المباني BMS (سنوي - 12M)", titleEn: "Failover Scenarios & Server Maintenance (12M)",
            safetyAr: "تنبيه تشغيلي: التنسيق مع قسم الصيانة الميكانيكية والكهربائية قبل اختبار التبديل التلقائي للمضخات الاحتياطية.",
            safetyEn: "Operational Alert: Coordinate with MEP teams before testing automatic duty/standby pump changeover.",
            readingsAr: ["اختبار التبديل التلقائي (ناجح بالكامل)", "أداء الخادم والأرشفة (ممتاز)"],
            readingsEn: ["Auto Failover Test (100% Pass)", "Server & Trend Logs Performance"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري والربع سنوي والنصف سنوي",
              "إعادة ربط وتثبيت جميع توصيلات الأسلاك داخل لوحات DDC وربط التأريض الخاص بشبكة الاتصال",
              "اختبار سيناريوهات الطوارئ التلقائية (التبديل التلقائي للمضخات الاحتياطية وتسلسل إعادة التشغيل بعد انقطاع التيار)",
              "تحديث برامج الخادم ومضادات الفيروسات وفحص سعة التخزين الصلبة للأرشفة (Trend Logs)"
            ],
            itemsEn: [
              "Complete all Monthly, Quarterly and Semi-Annual inspection items",
              "Tighten all wiring terminals inside DDC panels and verify communication shield earthing",
              "Test automatic failover scenarios (duty/standby pump changeover & power-loss restart sequence)",
              "Update server software/antivirus and inspect HDD capacity for trend logs"
            ]
          }
        }
      },
      {
        code: "LC-SC",
        deptAr: "3. قسم التيار الخفيف والإنذار (Low Current & FA)", deptEn: "3. Low Current & Fire Alarm Dept.",
        nameAr: "11. كاميرات المراقبة والتحكم بالدخول (CCTV & Access Control)", nameEn: "11. CCTV & Access Control Systems (LC-SC)",
        metaLabelsAr: ["غرفة المراقبة / MDF", "أجهزة التخزين (NVR)", "إجمالي الكاميرات / الأبواب", "مدة الاحتفاظ بالتسجيل (يوم)"],
        metaLabelsEn: ["Control Room / MDF", "NVR Storage Units", "Total Cameras / Doors", "Recording Retention (Days)"],
        periods: {
          "1M": {
            formCode: "1-LC-SC", num: 41, titleAr: "نموذج صيانة وقائية: الكاميرات والتحكم بالدخول (شهري - 1M)", titleEn: "CCTV & Access Control Systems (Monthly - 1M)",
            safetyAr: "تنبيه تشغيلي: الالتزام بسياسات خصوصية البيانات الأمنية وعدم تصدير أي تسجيلات إلا بتصريح رسمي.",
            safetyEn: "Operational Alert: Adhere to security data privacy policies; never export footage without formal authorization.",
            readingsAr: ["عدد الكاميرات المتوقفة", "حالة الأقراص الصلبة (RAID / HDD Healthy)"],
            readingsEn: ["Offline Cameras Count", "HDD / RAID Health Status"],
            itemsAr: [
              "CCTV: فحص جودة الصورة وزاوية الرؤية لجميع الكاميرات، وعمل الرؤية الليلية (IR)، وتزامن الوقت",
              "CCTV: التحقق من حالة التسجيل في أجهزة NVR وسلامة الأقراص الصلبة (RAID / HDD Health)",
              "Access Control: فحص قارئات البطاقات (Card Readers)، الأقفال المغناطيسية، وأزرار الخروج"
            ],
            itemsEn: [
              "CCTV: Inspect image quality, field of view, IR night vision & timestamp sync across cameras",
              "CCTV: Verify NVR recording status and RAID / HDD drive health",
              "Access Control: Test card readers, magnetic locks (Maglocks) & exit push buttons"
            ]
          },
          "3M": {
            formCode: "LC-SC-3M", num: 42, titleAr: "نموذج صيانة وقائية: الكاميرات والتحكم بالدخول (ربع سنوي - 3M)", titleEn: "Outdoor Cameras & PoE Switches (Quarterly - 3M)",
            safetyAr: "تنبيه السلامة: تأمين السلم أو الرافعة المقصية عند الوصول للكاميرات الخارجية المرتفعة.",
            safetyEn: "Safety Alert: Secure ladder or scissor lift when accessing elevated outdoor cameras.",
            readingsAr: ["نظافة العدسات والعزل (IP)", "حالة محولات PoE"],
            readingsEn: ["Lens & IP Gasket Cleanliness", "PoE Switches Status"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M)",
              "تنظيف عدسات الكاميرات الخارجية وأغطيتها الواقية، وفحص إحكام العزل المائي (IP Gaskets)",
              "فحص حركة الكاميرات المتحركة (PTZ) في جميع الاتجاهات واختبار التقريب البصري والوضعيات المبرمجة",
              "فحص محولات الشبكة (PoE Switches) في غرف الاتصالات ومراقبة استهلاك الطاقة لكل منفذ"
            ],
            itemsEn: [
              "Complete all Monthly (1M) inspection items",
              "Clean outdoor camera lenses/housings and inspect IP weatherproof gaskets",
              "Test PTZ pan/tilt/zoom range and preset tour positions",
              "Inspect PoE network switches in IDF/MDF rooms and verify per-port power budget"
            ]
          },
          "6M": {
            formCode: "LC-SC-6M", num: 43, titleAr: "نموذج صيانة وقائية: الكاميرات والتحكم بالدخول (نصف سنوي - 6M)", titleEn: "Backup Power & User Permissions (Semi-Annual - 6M)",
            safetyAr: "تنبيه تشغيلي: مراجعة قائمة الصلاحيات مع إدارة الموارد البشرية والأمن لإلغاء البطاقات غير النشطة.",
            safetyEn: "Operational Alert: Audit access permissions with HR & Security to revoke inactive/terminated badges.",
            readingsAr: ["فولتية بطاريات اللوحات (V)", "تحديث الصلاحيات والنسخ الاحتياطي"],
            readingsEn: ["Panel Backup Battery Voltage (V)", "Permissions Audit & Backup Status"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) والربع سنوي (3M)",
              "فحص البطاريات الاحتياطية الخاصة بلوحات التحكم بالدخول (Access Control Panels) ومزودات UPS",
              "مراجعة وتحديث صلاحيات المستخدمين وإلغاء البطاقات المفقودة أو الخاصة بالمنتهية خدماتهم",
              "أخذ نسخة احتياطية كاملة لقاعدة بيانات التحكم بالدخول وإعدادات الكاميرات"
            ],
            itemsEn: [
              "Complete all Monthly (1M) and Quarterly (3M) inspection items",
              "Test backup batteries inside Access Control panels and dedicated UPS units",
              "Review and update user access levels; revoke lost or terminated personnel cards",
              "Perform full backup of Access Control database and NVR/camera configurations"
            ]
          },
          "12M": {
            formCode: "12-LC-SC", num: 44, titleAr: "نموذج صيانة وقائية: الكاميرات والتحكم بالدخول (سنوي - 12M)", titleEn: "Cabling, Surge Protection & Fire Release (12M)",
            safetyAr: "تنبيه تشغيلي: وضع حراس أمن على أبواب الطوارئ أثناء محاكاة إشارة إنذار الحريق لفتح الأقفال المغناطيسية.",
            safetyEn: "Operational Alert: Station security guards at emergency doors during fire alarm door-release simulation.",
            readingsAr: ["فتح الأبواب مع الحريق (100% من الأبواب)", "تثبيت الحوامل الخارجية (محكم وسليم)"],
            readingsEn: ["Fire Alarm Door Release (100% Doors)", "Outdoor Brackets & Poles Torque"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري والربع سنوي والنصف سنوي",
              "فحص كابلات الشبكة والألياف الضوئية (Cat6 & Fiber) وصناديق التوصيل وسلامة الحماية من الصواعق (Surge)",
              "اختبار الربط بين نظام التحكم بالدخول ونظام إنذار الحريق للتأكد من فتح جميع أبواب الطوارئ تلقائياً",
              "ضبط وإحكام تثبيت قواعد وحوامل الكاميرات الخارجية (Poles & Brackets) ضد الرياح"
            ],
            itemsEn: [
              "Complete all Monthly, Quarterly and Semi-Annual inspection items",
              "Inspect Cat6/Fiber cabling, junction boxes & surge protection devices",
              "Test Access Control to Fire Alarm interface for 100% automatic emergency door release",
              "Re-tighten and align outdoor camera poles and mounting brackets"
            ]
          }
        }
      },
      {
        code: "PL-FP",
        deptAr: "4. قسم السباكة ومكافحة الحريق (Plumbing & FF)", deptEn: "4. Plumbing & Fire Fighting Dept.",
        nameAr: "12. مضخات وشبكات مكافحة الحريق والإطفاء بالغاز (NFPA 25)", nameEn: "12. Fire Pumps, Sprinklers & Clean Agent (PL-FP)",
        metaLabelsAr: ["غرفة المضخات / الموقع", "تدفق وضغط المضخات (GPM/PSI)", "مستوى خزان الحريق (%)", "مستوى وقود الديزل (≥ 75%)"],
        metaLabelsEn: ["Pump Room / Location", "Pump Flow & Pressure (GPM/PSI)", "Fire Tank Level (%)", "Diesel Fuel Level (≥ 75%)"],
        periods: {
          "1M": {
            formCode: "1-PL-FP", num: 45, titleAr: "نموذج صيانة وقائية: مضخات وشبكات مكافحة الحريق (شهري - 1M)", titleEn: "Fire Pumps & Valves - NFPA 25 (Monthly - 1M)",
            safetyAr: "تنبيه تشغيلي: إشعار غرفة التحكم الرئيسية قبل التشغيل التجريبي لمضخات الحريق، والتأكد من بقاء اللوحات على وضع Auto.",
            safetyEn: "Operational Alert: Notify main control room prior to fire pump test run and ensure controllers remain in AUTO.",
            readingsAr: ["ضغط الجوكي (تشغيل / إيقاف PSI)", "ضغط الديزل / الكهربائية (PSI)"],
            readingsEn: ["Jockey Pump Start / Stop (PSI)", "Diesel / Electric Pump Pressure (PSI)"],
            itemsAr: [
              "مضخة الجوكي: فحص ضغط التشغيل والإيقاف والتأكد من عدم تكرار تشغيلها بشكل متقارب",
              "مضخة الديزل: تشغيل بدون تدفق (Churn Test) لمدة 30 دقيقة، وتسجيل ضغط الزيت، الحرارة، والسرعة",
              "المضخة الكهربائية: تشغيل لمدة 10 دقائق على الأقل، وفحص تيار التشغيل وحرارة كراسي التحميل",
              "محابس الشبكة: فحص جميع محابس التحكم (OS&Y & Butterfly) والتأكد من أنها مفتوحة ومؤمنة"
            ],
            itemsEn: [
              "Jockey Pump: Verify cut-in/cut-out pressures and check for short-cycling",
              "Diesel Fire Pump: Run 30-minute no-flow churn test; log oil pressure, temp & RPM",
              "Electric Fire Pump: Run minimum 10-minute churn test; log running amps & bearing temp",
              "System Valves: Inspect all OS&Y and butterfly control valves (confirm open & supervised)"
            ]
          },
          "3M": {
            formCode: "PL-FP-3M", num: 46, titleAr: "نموذج صيانة وقائية: مضخات وشبكات مكافحة الحريق (ربع سنوي - 3M)", titleEn: "Flow Switches, Hydrants & FHC (Quarterly - 3M)",
            safetyAr: "تنبيه تشغيلي: التنسيق مع غرفة التحكم الرئيسية قبل فتح محبس الاختبار والصرف لتجنب الإنذار الكاذب.",
            safetyEn: "Operational Alert: Coordinate with main control room before opening inspector's test drain valve.",
            readingsAr: ["زمن استجابة Flow Switch (≤ 90 ثانية)", "وصول الإشارة للوحة الحريق (مطابق للعنوان)"],
            readingsEn: ["Flow Switch Response Time (≤ 90s)", "FACP Signal Receipt (Address Verified)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M)",
              "اختبار مفاتيح تدفق المياه (Water Flow Switches) ومحابس الاختبار والتأكد من وصول الإشارة (≤ 90 ثانية)",
              "تنظيف مصافي المياه (Strainers) على خطوط التغذية والالتفاف وصمامات تخفيض الضغط (PRVs)",
              "فحص فوهات الحريق الخارجية (Hydrants) وصناديق خراطيم الحريق (FHC) وسلامة الخراطيم والفوهات"
            ],
            itemsEn: [
              "Complete all Monthly (1M) inspection items",
              "Test water flow switches via inspector's test valve and verify alarm within 90 seconds",
              "Clean strainers on supply, bypass & Pressure Reducing Valve (PRV) lines",
              "Inspect external fire hydrants and Fire Hose Cabinets (FHC) hoses & nozzles"
            ]
          },
          "6M": {
            formCode: "6-PL-FP", num: 47, titleAr: "نموذج صيانة وقائية: مضخات وشبكات مكافحة الحريق (نصف سنوي - 6M)", titleEn: "Diesel Service & Clean Agent FM-200 (Semi-Annual - 6M)",
            safetyAr: "تحذير سلامة: تطبيق إجراء التصريح بإيقاف النظام (Impairment Tag) أثناء صيانة مضخة الديزل وإعادتها لوضع Auto فور الانتهاء.",
            safetyEn: "Safety Warning: Apply Fire System Impairment Tag during diesel pump service and restore to AUTO immediately.",
            readingsAr: ["ضغط أسطوانات FM-200 / Novec (Bar - أخضر)", "إعادة مضخة الديزل لوضع Auto"],
            readingsEn: ["FM-200 / Novec Cylinder Pressure (Bar - Green)", "Diesel Controller Restored to AUTO"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) والربع سنوي (3M)",
              "مضخة الديزل: تغيير زيت المحرك وفلاتر الزيت والوقود والهواء، وفحص الخراطيم والسيور وسخان الكتلة",
              "فحص وتجربة صمامات منع الارتداد (Check Valves / Backflow Preventers) وإحكام إغلاقها",
              "فحص أنظمة الإطفاء بالغاز النظيف (FM-200 / Novec 1230): فحص وزن وضغط الأسطوانات ومؤشرات الضغط"
            ],
            itemsEn: [
              "Complete all Monthly (1M) and Quarterly (3M) inspection items",
              "Diesel Pump: Change engine oil, oil/fuel/air filters, and check hoses, belts & block heater",
              "Inspect and test check valves and backflow preventers for tight shutoff",
              "Inspect Clean Agent systems (FM-200 / Novec 1230): verify cylinder weight & pressure gauges"
            ]
          },
          "12M": {
            formCode: "12-PL-FP", num: 48, titleAr: "نموذج صيانة وقائية: مضخات وشبكات مكافحة الحريق (سنوي - 12M)", titleEn: "NFPA 25 Annual Flow Test & Full Valve Exercise (12M)",
            safetyAr: "تنبيه تشغيلي: تأمين مسار تصريف المياه (Flow Meter / Pitot) أثناء اختبار التدفق السنوي لمضخات الحريق.",
            safetyEn: "Operational Alert: Secure water discharge drainage path (Flow Meter / Pitot) during annual fire pump flow test.",
            readingsAr: ["نتائج منحنى التدفق (0% / 100% / 150% PSI)", "نتيجة استقامة المحور"],
            readingsEn: ["Flow Curve Results (0% / 100% / 150% PSI)", "Shaft Alignment Result"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري والربع سنوي والنصف سنوي",
              "إجراء اختبار التدفق السنوي الكامل عند 0% (Churn)، 100% (Rated)، و 150% (Peak) ومقارنة المنحنى",
              "فتح وإغلاق كامل لجميع محابس التحكم الرئيسية (Full Travel Exercise) وتشحيم جذع المحبس",
              "فحص استقامة المحور (Shaft Alignment) لمضخات الحريق وتنظيف خزانات مياه الحريق"
            ],
            itemsEn: [
              "Complete all Monthly, Quarterly and Semi-Annual inspection items",
              "Perform full annual flow test at 0% (Churn), 100% (Rated) & 150% (Peak) vs. pump curve",
              "Perform full-travel exercise on all main control valves and lubricate stems",
              "Verify fire pump shaft alignment and inspect/clean fire water storage tanks"
            ]
          }
        }
      },
      {
        code: "PL-WS",
        deptAr: "4. قسم السباكة ومكافحة الحريق (Plumbing & FF)", deptEn: "4. Plumbing & Fire Fighting Dept.",
        nameAr: "13. مضخات المياه المنزلية والخزانات والصرف الصحي", nameEn: "13. Domestic Water Pumps, Tanks & Drainage (PL-WS)",
        metaLabelsAr: ["المبنى / غرفة المضخات", "رمز المجموعة (Booster/Transfer)", "ضغط التشغيل (Bar)", "حرارة السخانات المركزية (≥ 60°C)"],
        metaLabelsEn: ["Building / Pump Room", "Booster/Transfer Set Tag", "Operating Pressure (Bar)", "Calorifier Temp (≥ 60°C)"],
        periods: {
          "1M": {
            formCode: "1-PL-WS", num: 49, titleAr: "نموذج صيانة وقائية: مضخات المياه المنزلية والخزانات والصرف (شهري - 1M)", titleEn: "Booster/Transfer Pumps, Calorifiers & Sump Pumps (1M)",
            safetyAr: "تنبيه السلامة: ارتداء القفازات والكمامة الواقية عند فحص غرف مضخات الصرف والغاطس (Sump Pits).",
            safetyEn: "Safety Alert: Wear protective gloves and mask when inspecting sewage/sump pump pits.",
            readingsAr: ["ضغط خزان التمدد (Bar)", "التبديل التلقائي للمضخات (يعمل بدقة)"],
            readingsEn: ["Pressure Vessel Pre-Charge (Bar)", "Duty/Standby Auto Changeover"],
            itemsAr: [
              "فحص التبديل التلقائي لمضخات التغذية والرفع (Duty / Standby / Assist) وضغط خزانات التمدد (Pressure Vessels)",
              "فحص سخانات المياه المركزية (Calorifiers): تسجيل الحرارة (≥ 60°C لمنع الليجيونيلا) والضغط ومضخات التدوير",
              "فحص عمل مضخات الغاطس والصرف الصحي (Submersible & Sump Pumps) وعوامات المستوى (Float Switches)",
              "فحص مستوى المياه في الخزانات الأرضية والعلوية وخلو الشبكة الظاهرة من أي تسريبات"
            ],
            itemsEn: [
              "Verify Duty/Standby/Assist auto changeover on booster/transfer pumps & pressure vessel charge",
              "Inspect central calorifiers: log temp (≥ 60°C for Legionella control), pressure & recirculation pumps",
              "Test submersible & sump pumps and high/low level float switches",
              "Check ground & roof water tank levels and inspect exposed piping for leaks"
            ]
          },
          "3M": {
            formCode: "PL-WS-3M", num: 50, titleAr: "نموذج صيانة وقائية: مضخات المياه المنزلية والخزانات والصرف (ربع سنوي - 3M)", titleEn: "Strainers, Float Valves & Grease Traps Cleaning (3M)",
            safetyAr: "تنبيه السلامة: تأمين تهوية غرف التفتيش ومصائد الدهون قبل فتح الأغطية وتنظيفها.",
            safetyEn: "Safety Alert: Ensure proper ventilation of manholes and grease traps before opening covers.",
            readingsAr: ["حالة المصافي والفلاتر (نظيفة / مستبدلة)", "نظافة مصائد الدهون والصرف"],
            readingsEn: ["Strainers & Sand Filters Status", "Grease Traps & Storm Drains Cleanliness"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M)",
              "تنظيف مصافي المياه (Y-Strainers) وفلاتر الرواسب والرمال الرئيسية على خطوط التغذية",
              "فحص عوامات الخزانات الميكانيكية والكهربائية (Mechanical & Level Float Valves) وإحكام إغلاق أغطية الخزانات",
              "تنظيف مصائد الدهون (Grease Traps) وغرف التفتيش ومصارف مياه الأمطار (Storm Drains)"
            ],
            itemsEn: [
              "Complete all Monthly (1M) inspection items",
              "Clean Y-strainers and main sediment/sand filters on domestic water supply lines",
              "Inspect mechanical & electrical tank float valves and verify tight tank manhole covers",
              "Clean grease traps, inspection manholes & storm water drains"
            ]
          },
          "6M": {
            formCode: "6-PL-WS", num: 51, titleAr: "نموذج صيانة وقائية: مضخات المياه المنزلية والخزانات والصرف (نصف سنوي - 6M)", titleEn: "Water Tanks Disinfection & Water Quality Lab Test (6M)",
            safetyAr: "تنبيه السلامة: الالتزام بتصريح دخول الأماكن المغلقة (Confined Space Entry PTW) عند النزول لتنظيف وتعقيم خزانات المياه.",
            safetyEn: "Safety Alert: Follow Confined Space Entry PTW procedures when entering water tanks for cleaning/chlorination.",
            readingsAr: ["نسبة الكلور المتبقي (ppm)", "نتيجة التحليل المخبري للمياه (مطابقة للمواصفات)"],
            readingsEn: ["Residual Chlorine Level (ppm)", "Lab Water Quality Result (Compliant)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) والربع سنوي (3M)",
              "تفريغ وغسيل وتعقيم خزانات مياه الشرب بالكلور المعتمد وشطفها بالكامل",
              "أخذ عينات مياه لتحليلها مخبرياً (بيولوجي وكيميائي) للتأكد من صلاحيتها للشرب وخلوها من البكتيريا",
              "اختبار صمامات الأمان للحرارة والضغط (T&P Relief Valves) على السخانات وصمامات تخفيض الضغط (PRVs)"
            ],
            itemsEn: [
              "Complete all Monthly (1M) and Quarterly (3M) inspection items",
              "Drain, scrub, chlorinate/disinfect potable water tanks and flush thoroughly",
              "Collect water samples for biological & chemical lab analysis",
              "Test T&P safety relief valves on water heaters and Pressure Reducing Valves (PRVs)"
            ]
          },
          "12M": {
            formCode: "12-PL-WS", num: 52, titleAr: "نموذج صيانة وقائية: مضخات المياه المنزلية والخزانات والصرف (سنوي - 12M)", titleEn: "Pumps Overhaul, Tank Waterproofing & Vents (12M)",
            safetyAr: "تنبيه السلامة: تطبيق LOTO عند تفكيك المضخات أو فحص لوحات التحكم الخاصة بمضخات التغذية والغاطس.",
            safetyEn: "Safety Alert: Apply LOTO when dismantling pumps or servicing booster/sump control panels.",
            readingsAr: ["مقاومة عزل المضخات (MΩ)", "حالة العزل المائي للخزانات والتهوية"],
            readingsEn: ["Pump Motor Insulation Resistance (MΩ)", "Tank Waterproofing & Vents Status"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري والربع سنوي والنصف سنوي",
              "صيانة مانعات التسرب الميكانيكية (Mechanical Seals) وكراسي التحميل لمضخات التغذية والغاطس",
              "فحص العزل المائي الداخلي للخزانات الخرسانية وسلامة سلالم الصعود وفتحات التهوية (Air Vents)",
              "فحص أعمدة تهوية الصرف الصحي (Vent Stacks) على الأسطح وصمامات منع الارتداد (Backwater Valves)"
            ],
            itemsEn: [
              "Complete all Monthly, Quarterly and Semi-Annual inspection items",
              "Overhaul mechanical seals and bearings on domestic booster and sump pumps",
              "Inspect internal concrete tank waterproofing, access ladders & screened air vents",
              "Inspect roof drainage vent stacks and backwater check valves"
            ]
          }
        }
      },
      {
        code: "VT-EL",
        deptAr: "5. قسم المصاعد والأنظمة المساندة (VT & Auxiliaries)", deptEn: "5. Vertical Transportation & Auxiliaries",
        nameAr: "14. المصاعد والسلالم الكهربائية (Elevators & Escalators)", nameEn: "14. Elevators & Escalators (VT-EL)",
        metaLabelsAr: ["المبنى / الموقع", "رمز المصعد / السلم (Tag)", "الحمولة (kg) / عدد الوقفات", "عداد الرحلات (Trips)"],
        metaLabelsEn: ["Building / Location", "Elevator / Escalator Tag", "Capacity (kg) / Stops", "Trip Counter"],
        periods: {
          "1M": {
            formCode: "1-VT-EL", num: 53, titleAr: "نموذج صيانة وقائية: المصاعد والسلالم الكهربائية (شهري - 1M)", titleEn: "Elevators & Escalators Preventive Maintenance (1M)",
            safetyAr: "تحذير سلامة حرج: وضع لوحات إرشادية (خارج الخدمة / تحت الصيانة) على جميع الطوابق وتأمين مفتاح إيقاف البئر قبل العمل.",
            safetyEn: "Critical Safety Warning: Place 'Out of Service / Under Maintenance' signs at all landings and engage pit stop switch.",
            readingsAr: ["دقة مستوى الوقوف (± 5 mm)", "جهاز الاتصال وإضاءة الطوارئ (يعمل بوضوح)"],
            readingsEn: ["Floor Leveling Accuracy (± 5 mm)", "Intercom & Emergency Lighting Status"],
            itemsAr: [
              "فحص دقة وقوف الكابينة مع مستوى عتبة الطابق (Leveling Accuracy ± 5mm) وسلاسة الحركة",
              "فحص حساسات الستارة الضوئية للأبواب (Door Light Curtain)، أقفال الأبواب، ومجاري الحركة (Sills)",
              "فحص جرس الطوارئ، نظام الاتصال الداخلي (Intercom)، وإضاءة الطوارئ داخل الكابينة",
              "السلالم الكهربائية: فحص أمشاط الدخول والخروج (Comb Plates)، الدرابزين المتحرك، وأزرار الإيقاف"
            ],
            itemsEn: [
              "Check cabin floor leveling accuracy (± 5mm) and smooth ride quality",
              "Test door light curtain sensors, landing door interlocks & clean door sills",
              "Test emergency alarm bell, two-way intercom & cabin emergency lighting",
              "Escalators: inspect comb plates, handrail synchronization & emergency stop buttons"
            ]
          },
          "3M": {
            formCode: "VT-EL-3M", num: 54, titleAr: "نموذج صيانة وقائية: المصاعد والسلالم الكهربائية (ربع سنوي - 3M)", titleEn: "Machine Room, Brakes & Guide Rails (Quarterly - 3M)",
            safetyAr: "تنبيه السلامة: ارتداء حزام الأمان عند العمل فوق سطح الكابينة (Car Top) واستخدام سرعة الصيانة البطيئة فقط.",
            safetyEn: "Safety Alert: Wear safety harness when working on car top and operate on slow inspection speed only.",
            readingsAr: ["حرارة غرفة الماكينات (°C)", "حالة الفرامل ومستوى الزيت"],
            readingsEn: ["Machine Room Temperature (°C)", "Brake Pads & Gearbox Oil Status"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M)",
              "فحص فرامل الماكينة (Brake Pads & Plunger)، مستوى زيت صندوق التروس، وخلوص الفرامل",
              "تنظيف وتشحيم سكك التوجيه (Guide Rails) وفحص كراسي الانزلاق / البكرات (Guide Shoes/Rollers)",
              "تنظيف بئر المصعد (Pit)، فحص مخمدات الصدمات (Buffers)، ومفتاح إيقاف البئر"
            ],
            itemsEn: [
              "Complete all Monthly (1M) inspection items",
              "Inspect traction machine brake pads/plunger, gearbox oil level & brake clearance",
              "Clean and lubricate guide rails and inspect guide shoes / rollers",
              "Clean elevator pit, inspect hydraulic/spring buffers & pit stop switch"
            ]
          },
          "6M": {
            formCode: "6-VT-EL", num: 55, titleAr: "نموذج صيانة وقائية: المصاعد والسلالم الكهربائية (نصف سنوي - 6M)", titleEn: "Ropes, Governor & ARD Rescue Device (Semi-Annual - 6M)",
            safetyAr: "تنبيه السلامة: التأكد من خلو الكابينة من الركاب تماماً قبل محاكاة انقطاع الكهرباء لاختبار جهاز الإنقاذ الآلي (ARD).",
            safetyEn: "Safety Alert: Ensure cabin is completely empty before simulating power failure to test ARD rescue device.",
            readingsAr: ["جهد بطاريات جهاز ARD (V)", "حالة حبال الجر ومنظم السرعة"],
            readingsEn: ["ARD Battery Voltage (V)", "Hoist Ropes & Overspeed Governor Status"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) والربع سنوي (3M)",
              "فحص حبال الجر الفولاذية (Hoist Ropes) وتساوي الشد بينها وخلوها من التآكل أو الأسلاك المقطوعة",
              "فحص منظم السرعة (Overspeed Governor) ومفاتيح الأمان الكهربائية والميكانيكية الخاصة به",
              "اختبار جهاز الإنقاذ التلقائي (ARD - Automatic Rescue Device) عند انقطاع التيار ووصول الكابينة لأقرب طابق"
            ],
            itemsEn: [
              "Complete all Monthly (1M) and Quarterly (3M) inspection items",
              "Inspect steel hoist ropes for equal tension, wear, diameter & broken wires",
              "Inspect overspeed governor and its electrical/mechanical safety switches",
              "Test Automatic Rescue Device (ARD) via power-loss simulation to nearest landing"
            ]
          },
          "12M": {
            formCode: "12-VT-EL", num: 56, titleAr: "نموذج صيانة وقائية: المصاعد والسلالم الكهربائية (سنوي - 12M)", titleEn: "Safety Gear Load Test, Fire Recall & Certification (12M)",
            safetyAr: "تنبيه تشغيلي: إجراء اختبارات الحمولة والباراشوت وفق كود EN 81 / ASME A17.1 وبحضور جهة الفحص المعتمدة.",
            safetyEn: "Operational Alert: Perform load & parachute tests per EN 81 / ASME A17.1 witnessed by accredited third-party inspector.",
            readingsAr: ["استدعاء الحريق Phase I/II (ناجح 100%)", "رقم شهادة الفحص المعتمدة"],
            readingsEn: ["Fireman's Recall Phase I/II (100% Pass)", "Third-Party Certificate Number"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري والربع سنوي والنصف سنوي",
              "اختبار فرامل الأمان السفلية (Safety Gear / Parachute) وحساس زيادة الحمولة (Overload Sensor)",
              "اختبار استدعاء المصاعد في حالة الحريق (Fireman's Recall Phase I & II)",
              "فحص شامل للوحة التحكم، العاكس (VFD)، كابلات الحركة (Traveling Cables)، وتجديد شهادة السلامة"
            ],
            itemsEn: [
              "Complete all Monthly, Quarterly and Semi-Annual inspection items",
              "Test bottom safety gear (parachute) and cabin overload sensor",
              "Test Fireman's Recall Phase I & Phase II emergency operation",
              "Inspect main controller, VFD drive, traveling cables & renew third-party safety certificate"
            ]
          }
        }
      },
      {
        code: "AX-MC",
        deptAr: "5. قسم المصاعد والأنظمة المساندة (VT & Auxiliaries)", deptEn: "5. Vertical Transportation & Auxiliaries",
        nameAr: "15. ضواغط الهواء والغلايات والبوابات الآلية (Compressors & Gates)", nameEn: "15. Air Compressors, Boilers & Motorized Gates (AX-MC)",
        metaLabelsAr: ["المبنى / الموقع", "رمز الأصل (Compressor/Boiler/Gate)", "ضغط التشغيل (Bar)", "ساعات التشغيل"],
        metaLabelsEn: ["Building / Location", "Asset Tag (Compressor/Boiler/Gate)", "Operating Pressure (Bar)", "Running Hours"],
        periods: {
          "1M": {
            formCode: "1-AX-MC", num: 57, titleAr: "نموذج صيانة وقائية: ضواغط الهواء والغلايات والبوابات الآلية (شهري - 1M)", titleEn: "Air Compressors, Boilers & Motorized Gates (Monthly - 1M)",
            safetyAr: "تنبيه السلامة: ارتداء واقي السمع والنظارات عند تصريف الهواء المضغوط أو فحص غرفة الغلايات.",
            safetyEn: "Safety Alert: Wear hearing and eye protection when draining compressed air receivers or inspecting boiler rooms.",
            readingsAr: ["ضغط خزان الهواء (Bar)", "حرارة / ضغط الغلاية (°C / Bar)"],
            readingsEn: ["Air Receiver Pressure (Bar)", "Boiler Temp / Pressure (°C / Bar)"],
            itemsAr: [
              "ضواغط الهواء (Air Compressors): تفريغ المياه المتكثفة من الخزان (Receiver Tank) وفحص مستوى الزيت",
              "مجفف الهواء (Air Dryer): فحص نقطة الندى (Dew Point) وعمل مصيدة التصريف التلقائي",
              "الغلايات (Boilers): تسجيل ضغط وحرارة التشغيل، وفحص خلو خط الوقود / الغاز من أي تسريبات",
              "البوابات الآلية ومصدات المركبات (Motorized Gates & Barriers): فحص حساسات الأمان الضوئية والحركة"
            ],
            itemsEn: [
              "Air Compressors: Drain condensate water from receiver tank and check oil level",
              "Air Dryer: Check dew point indicator and automatic condensate drain trap",
              "Boilers: Log operating pressure & temperature and check fuel/gas lines for leaks",
              "Motorized Gates & Barriers: Test safety photocells, loop detectors & smooth travel"
            ]
          },
          "3M": {
            formCode: "AX-MC-3M", num: 58, titleAr: "نموذج صيانة وقائية: ضواغط الهواء والغلايات والبوابات الآلية (ربع سنوي - 3M)", titleEn: "Filters, Burners & Gate Drive Mechanism (Quarterly - 3M)",
            safetyAr: "تنبيه السلامة: تنفيس ضغط الهواء بالكامل قبل فك فلاتر السحب أو فلاتر الخطوط.",
            safetyEn: "Safety Alert: Depressurize air receiver and lines completely before removing intake or line filters.",
            readingsAr: ["حالة فلاتر الهواء والزيت", "كفاءة الحارق والبوابات (تعمل بانتظام)"],
            readingsEn: ["Air & Oil Filters Status", "Burner & Gate Drive Status"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M)",
              "ضواغط الهواء: تنظيف أو استبدال فلاتر سحب الهواء ومبرد الزيت، وفحص شد السيور",
              "الغلايات: تنظيف فوهة الحارق (Burner Nozzle)، أقطاب الإشعال، وحساس اللهب (Photocell)",
              "البوابات الآلية: تشحيم الجنازير والتروس، وفحص مفاتيح نهاية الشوط (Limit Switches) وذراع الفتح اليدوي"
            ],
            itemsEn: [
              "Complete all Monthly (1M) inspection items",
              "Air Compressors: Clean/replace intake air filters & oil cooler and check belt tension",
              "Boilers: Clean burner nozzle, ignition electrodes & flame photocell sensor",
              "Motorized Gates: Lubricate drive chains/gears and test limit switches & manual release"
            ]
          },
          "6M": {
            formCode: "6-AX-MC", num: 59, titleAr: "نموذج صيانة وقائية: ضواغط الهواء والغلايات والبوابات الآلية (نصف سنوي - 6M)", titleEn: "Oil/Separator Change & Flue Gas Analysis (Semi-Annual - 6M)",
            safetyAr: "تنبيه السلامة: الانتظار حتى تبرد الغلاية أو الضاغط قبل تصريف الزيت الساخن أو تنظيف المداخن.",
            safetyEn: "Safety Alert: Allow boiler or compressor to cool down before draining hot oil or cleaning flues.",
            readingsAr: ["كفاءة الاحتراق (%)", "نتيجة تحليل غازات الغلاية (ضمن الحدود البيئية)"],
            readingsEn: ["Combustion Efficiency (%)", "Flue Gas Analysis Result (Compliant)"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري (1M) والربع سنوي (3M)",
              "ضواغط الهواء: تغيير زيت الضاغط، فلتر الزيت، وفاصل الزيت/الهواء (Air/Oil Separator)",
              "الغلايات: فحص تحليل غازات العادم (Flue Gas Analysis)، تنظيف المدخنة، وفحص صمامات الغاز اللولبية",
              "البوابات الآلية: فحص تيار المحرك، مستوى زيت صندوق التروس الهيدروليكي، وبطاريات الطوارئ"
            ],
            itemsEn: [
              "Complete all Monthly (1M) and Quarterly (3M) inspection items",
              "Air Compressors: Replace compressor oil, oil filter & air/oil separator element",
              "Boilers: Perform Flue Gas Analysis, clean chimney flue & test gas solenoid valves",
              "Motorized Gates: Measure motor current, check hydraulic gearbox oil & backup batteries"
            ]
          },
          "12M": {
            formCode: "12-AX-MC", num: 60, titleAr: "نموذج صيانة وقائية: ضواغط الهواء والغلايات والبوابات الآلية (سنوي - 12M)", titleEn: "Pressure Vessels Safety Valves & Annual Overhaul (12M)",
            safetyAr: "تنبيه تشغيلي: اختبار صمامات الأمان (Safety Relief Valves) ومعايرة مفاتيح الضغط وفق متطلبات أوعية الضغط.",
            safetyEn: "Operational Alert: Test and calibrate Safety Relief Valves & pressure switches per pressure vessel codes.",
            readingsAr: ["ضغط فتح صمام الأمان (Bar)", "شهادة فحص أوعية الضغط (سارية)"],
            readingsEn: ["Safety Relief Valve Set Pressure (Bar)", "Pressure Vessel Inspection Certificate"],
            itemsAr: [
              "تنفيذ كافة بنود الفحص الشهري والربع سنوي والنصف سنوي",
              "اختبار ومعايرة صمامات تنفيس الضغط / الأمان (Safety Relief Valves) على خزان الهواء والغلاية",
              "الغلايات: فتح وتنظيف غرفة الاحتراق وأنابيب التبادل الحراري من السناج والترسبات الكلسية",
              "فحص شامل للوحات التحكم الكهربائية، شد التوصيلات، واختبار ربط البوابات الآلية بنظام الحريق"
            ],
            itemsEn: [
              "Complete all Monthly, Quarterly and Semi-Annual inspection items",
              "Test and calibrate Safety Relief Valves on air receiver tank and boiler",
              "Boilers: Open and clean combustion chamber & heat exchanger tubes from soot/scale",
              "Inspect control panels, torque terminals & test gate fire-alarm release interlock"
            ]
          }
        }
      },
      {
        code: "FE-EX",
        deptAr: "4. قسم السباكة ومكافحة الحريق (Plumbing & FF)", deptEn: "4. Plumbing & Fire Fighting Dept.",
        nameAr: "16. طفايات الحريق اليدوية (Fire Extinguishers)", nameEn: "16. Portable Fire Extinguishers (FE-EX)",
        metaLabelsAr: ["المشروع", "الموقع", "التكرار"],
        metaLabelsEn: ["Project", "Location", "Frequency"],
        pdfFile: "fire-extinguisher-checklist.pdf",
        periods: {
          "SITE": {
            formCode: "FE-EX-CHK", num: 61, titleAr: "نموذج فحص: طفايات الحريق (قائمة فحص الموقع)", titleEn: "Fire Extinguisher Checklist (Site Inspection Form)",
            safetyAr: "", safetyEn: "",
            colLabels: { ar: ["نعم", "لا", "يحتاج تحسين"], en: ["Yes", "No", "Needs improvement"] },
            inventory: true,
            readingsAr: [], readingsEn: [],
            itemsAr: ["طفايات الحريق مثبتة على الحائط أو موضوعة بشكل صحيح داخل الصناديق", "أماكن طفايات الحريق معلّمة ومقروءة بوضوح", "طفايات الحريق موزعة حسب المعيار ومتطلبات الموقع", "طفايات الحريق معبأة بالكامل وجاهزة للتشغيل", "مقياس الضغط في حالة جيدة", "يسهل الوصول إلى الطفايات ولا توجد عوائق أمامها", "نوع الطفاية مناسب لفئة الحريق", "لا توجد علامات تآكل أو أجزاء صدئة", "جسم الطفاية سليم وبدون تلف أو تشوه", "خراطيم الطفاية مثبتة وخالية من العيوب", "بطاقة الفحص مثبتة وظاهرة وعليها تاريخ الفحص (يوم/شهر/سنة)"],
            itemsEn: ["Fire extinguishers are wall mounted or positioned properly in boxes", "Fire extinguisher positions are marked and readable", "Fire extinguishers are positioned as per standard and site requirements", "Fire extinguishers are fully charged and operable", "Pressure gauge is in good condition", "Fire extinguishers are readily accessible and unobstructed", "Extinguisher type matches the class of fire", "No signs of wear or rusted parts", "Shells are not damaged and show no deformity", "Hose assemblies are secured and free from defects", "A tag or label is securely attached and displayed for inspection (dd/mm/yy)"]
          }
        }
      }
    ];

    function renderOverviewCards(groupName, containerId) {
      const container = document.getElementById(containerId);
      const isAr = currentLang === "ar";
      const items = MODULES.filter(m => m.group === groupName);
      container.innerHTML = items.map(m => {
        const doneCount = m.lessons.filter(l => completedLessons[l.code]).length;
        return `
          <div class="overview-card" role="button" tabindex="0" onclick="jumpToModule(${m.id})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();jumpToModule(${m.id})}">
            <div class="overview-card-top">
              <span>${isAr ? m.titleAr : m.titleEn}</span>
            </div>
            <div class="overview-meta">${isAr ? m.durationAr : m.durationEn} • ${doneCount}/${m.lessons.length}</div>
            <button type="button" class="mini-link-btn" onclick="event.stopPropagation();jumpToModule(${m.id})">
              ${isAr ? "عرض الدورة ←" : "Open Module →"}
            </button>
          </div>
        `;
      }).join("");
    }

    function renderCourses() {
      const isAr = currentLang === "ar";
      const hardBox = document.getElementById("coursesHardContainer");
      const softBox = document.getElementById("coursesSoftContainer");
      const intBox = document.getElementById("coursesIntegratedContainer");

      const buildModuleHTML = (m) => {
        const total = m.lessons.length;
        const done = m.lessons.filter(l => completedLessons[l.code]).length;
        const pct = total ? Math.round((done / total) * 100) : 0;
        const isOpen = !!expandedModules[m.id];

        const learnItems = (isAr ? m.learnAr : m.learnEn).map(txt => `<li>${txt}</li>`).join("");
        let lastSec = null;
        const lessonsRows = m.lessons.map(l => {
          const secHtml = (l.secAr && l.secAr !== lastSec) ? (lastSec = l.secAr, `<div class="lesson-section">${isAr ? l.secAr : l.secEn}</div>`) : "";
          const checked = !!completedLessons[l.code];
          const noteOpen = !!openNotes[l.code];
          const lessonTitle = isAr ? l.ar : l.en;
          const diagramHtml = l.imgFile ? `
            <div class="lesson-diagram-wrap">
              <img
                class="lesson-diagram-img"
                ${([0, 5].includes(Number(m.id)) && !window.sigmaFmElevatorUnlocked ? `data-auth-src="${encodeURI("./" + l.imgFile)}"` : `src="${encodeURI("./" + l.imgFile)}"`)}
                data-file="${l.imgFile}"
                data-module="${m.id}"
                data-stage="0"
                alt="${escAttr(lessonTitle)}"
                loading="lazy"
                onerror="handleDiagramImgError(this)"
                onclick="openDiagramLightbox(this.src, this.alt)"
              />
              <div class="lesson-diagram-caption">
                <span>🖼️ ${isAr ? "مخطط تعليمي:" : "Engineering Plate:"} ${lessonTitle}</span>
                <button type="button" class="zoom-pill-btn" onclick="openDiagramLightbox(this.closest('.lesson-diagram-wrap').querySelector('img').src, '${lessonTitle.replace(/'/g, "\\'")}')">
                  🔍 ${isAr ? "تكبير المخطط" : "Zoom Diagram"}
                </button>
              </div>
            </div>
          ` : "";

          return secHtml + `
            <div id="lesson-${l.code}">
              <div class="lesson-row">
                <div class="lesson-left">
                  <input type="checkbox" class="lesson-chk" ${checked ? "checked" : ""} onchange="toggleLesson('${l.code}')" />
                  <span class="lesson-code">${l.code}</span>
                  <span class="lesson-name ${checked ? "done" : ""}">${lessonTitle}</span>
                </div>
                <button type="button" class="watch-btn" onclick="toggleNote('${l.code}')">
                  ${isAr ? (noteOpen ? "إخفاء" : "الشرح") : (noteOpen ? "Hide" : "Open")}
                </button>
              </div>
              <div class="lesson-note-box ${noteOpen ? "open" : ""}">
                <div>${isAr ? l.noteAr : l.noteEn}</div>
                ${diagramHtml}
                ${l.pdfFile ? `<a class="topic-file-link" href="${encodeURI("./" + l.pdfFile)}" download target="_blank" rel="noopener noreferrer">📄 ${l.pdfFile}</a>` : ""}
                ${window.getLessonVideosHTML ? window.getLessonVideosHTML(l.code, isAr) : ""}
              </div>
            </div>
          `;
        }).join("");

        const firstImage = m.lessons.find(l => l.imgFile);
        // FM fundamentals and elevators: keep the public module card visible, but do not expose lesson plates before login.
        const moduleCover = ([0, 5].includes(Number(m.id)))
          ? "./sigma-hard-services.webp"
          : m.coverImg ? `./${m.coverImg}` : firstImage ? `./${firstImage.imgFile}` : (m.group === "hard" ? "./sigma-hard-services.webp" : "./sigma-soft-services.webp");
        const fallbackCover = m.group !== "hard" ? "./sigma-soft-services.webp" : "./sigma-hard-services.webp";
        return `
          <article class="module-card" id="module-${m.id}">
            <div class="module-cover">
              <img src="${encodeURI(moduleCover)}" alt="${escAttr(isAr ? m.titleAr : m.titleEn)}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackCover}'" />
              <span class="module-cover-label">${isAr ? `المسار التدريبي ${m.id} • ${total} درساً` : `LEARNING PATH ${m.id} • ${total} LESSONS`}</span>
            </div>
            <div class="module-content">
            <div class="module-header-top">
              <h3 style="margin:0;font-size:1.05rem;font-weight:900;">${isAr ? m.titleAr : m.titleEn}</h3>
              <span class="module-id-badge">${isAr ? `موديول ${m.id}` : `Module ${m.id}`}</span>
            </div>

            <div class="module-tags">
              <span class="meta-pill">🎯 ${isAr ? m.levelAr : m.levelEn}</span>
              <span class="meta-pill">⏱️ ${isAr ? m.durationAr : m.durationEn}</span>
              <span class="meta-pill">📚 ${total} ${isAr ? "دروس" : "Lessons"}</span>
            </div>

            <div class="progress-wrap">
              <div class="progress-stats">
                <span>${isAr ? `الإنجاز: ${done} من ${total}` : `Completed: ${done} of ${total}`}</span>
                <span>${pct}%</span>
              </div>
              <div class="progress-bar-bg">
                <div class="progress-bar-fill" style="width:${pct}%"></div>
              </div>
            </div>

            <div class="module-actions">
              <button type="button" class="act-btn" onclick="openOutline(${m.id})">📋 ${isAr ? "المحتوى" : "Outline"}</button>
              <button type="button" class="act-btn primary" onclick="toggleModuleLessons(${m.id})">${isAr ? (isOpen ? "إخفاء الدورة" : "▶ بدء الدورة") : (isOpen ? "Hide" : "▶ Start")}</button>
              <button type="button" class="act-btn" onclick="this.parentNode.nextElementSibling.hidden^=1">📊 ${isAr ? "الإنجاز" : "Progress"}</button>
            </div>
            <div class="module-actions" hidden>
              <button type="button" class="act-btn" onclick="markModuleDone(${m.id}, true)">${isAr ? "إكمال 100% ✓" : "Complete 100% ✓"}</button>
              <button type="button" class="act-btn" onclick="if(confirm('${isAr ? "إعادة نسبة الإنجاز إلى صفر؟" : "Reset progress to 0?"}'))markModuleDone(${m.id}, false)">${isAr ? "إعادة الإنجاز ↺" : "Reset ↺"}</button>
            </div>

            <div class="learn-box">
              <div class="learn-box-title">${isAr ? "ماذا ستتعلم:" : "What You Will Learn:"}</div>
              <ul class="learn-list">${learnItems}</ul>
            </div>

            <div class="lessons-panel ${isOpen ? "open" : ""}">
              ${window.getModuleVideosHTML ? window.getModuleVideosHTML(m, isAr) : ""}
              ${lessonsRows}
              <div class="quiz" data-m="${m.id}">${window.quizHTML ? quizHTML(m.id) : ""}</div>
            </div>
            </div>
          </article>
        `;
      };

      hardBox.innerHTML = MODULES.filter(m => m.group === "hard").map(buildModuleHTML).join("");
      softBox.innerHTML = MODULES.filter(m => m.group === "soft").map(buildModuleHTML).join("");
      document.getElementById("coursesFmContainer").innerHTML = MODULES.filter(m => m.group === "fm").map(buildModuleHTML).join("");
      intBox.innerHTML = MODULES.filter(m => m.group === "integrated").map(buildModuleHTML).join("");
    }

    window.jumpToModule = function(id) {
      expandedModules[id] = true;
      renderCourses();
      const el = document.getElementById(`module-${id}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    window.goToLesson = function(code) {
      const mod = MODULES.find(m => m.lessons.some(l => l.code === code));
      if (!mod) return;
      expandedModules[mod.id] = true;
      openNotes[code] = true;
      renderCourses();
      const el = document.getElementById(`lesson-${code}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.add("lesson-flash");
        setTimeout(() => el.classList.remove("lesson-flash"), 1900);
      }
    };

    window.toggleModuleLessons = function(id) {
      expandedModules[id] = !expandedModules[id];
      renderCourses();
    };

    window.toggleLesson = function(code) {
      completedLessons[code] = !completedLessons[code];
      saveProgress();
      renderCourses();
      renderOverviewCards("hard", "hardOverviewGrid");
      renderOverviewCards("soft", "softOverviewGrid");
    };

    window.toggleNote = function(code) {
      openNotes[code] = !openNotes[code];
      renderCourses();
    };

    window.markModuleDone = function(id, state) {
      const mod = MODULES.find(m => m.id === id);
      if (!mod) return;
      if (!state && !window.confirm(currentLang === "ar" ? "مسح تقدمك في هذه الدورة؟" : "Reset your progress in this module?")) return;
      mod.lessons.forEach(l => {
        if (state) completedLessons[l.code] = true;
        else delete completedLessons[l.code];
      });
      saveProgress();
      renderCourses();
      renderOverviewCards("hard", "hardOverviewGrid");
      renderOverviewCards("soft", "softOverviewGrid");
    };

    // ===== Calculators: card grid + detail view with illustration =====
    let calcView = "grid";
    const CALC_CATS = [
      { k: "elec", ar: "⚡ الكهرباء والطاقة", en: "⚡ Electrical & Power", hue: 45 },
      { k: "hvac", ar: "❄️ التكييف والميكانيكا", en: "❄️ HVAC & Mechanical", hue: 200 },
      { k: "water", ar: "🔥 المياه والحريق والسلامة", en: "🔥 Water, Fire & Safety", hue: 5 },
      { k: "solar", ar: "☀️ الطاقة الشمسية", en: "☀️ Solar Energy", hue: 38 },
      { k: "fm", ar: "🏢 إدارة المرافق والتشغيل", en: "🏢 Facilities & Operations", hue: 160 }
    ];
    const CALC_META = {
      pf: ["cos φ", "elec", "حسّن معامل القدرة واحسب سعة بنك المكثفات kVAR", "Improve power factor and size the capacitor bank (kVAR)", "pf"],
      cooling: ["❄️", "hvac", "قدّر حمل التبريد بالطن (TR) من المساحة ومعدل الحمل", "Estimate cooling load in TR from area and load density"],
      solar: ["☀️", "solar", "احسب قدرة الألواح الشمسية المطلوبة للاستهلاك اليومي", "Size the solar array for a given daily energy", "pv"],
      calc_4: ["🔌", "elec", "اختر مقطع الكابل بالسعة وهبوط الجهد وتيار القصر", "Select cable size by ampacity, voltage drop and short-circuit", "cable"],
      calc_5: ["ΔV", "elec", "احسب هبوط الجهد ونسبته في الكابل", "Voltage drop and its percentage in a cable", "vdrop"],
      calc_6: ["⚙️", "elec", "قدّر سعة مولد الديزل (kVA) مع تحمل بدء المحركات", "Estimate generator size (kVA) including motor starting"],
      calc_7: ["🔋", "elec", "حجّم UPS وبطارياته (kVA وAh) حسب زمن الاحتياط", "Size a UPS and its batteries for a backup time"],
      calc_8: ["💨", "hvac", "التدفق CFM وL/s من أبعاد المجرى والسرعة", "Airflow in CFM and L/s from duct size and velocity", "duct"],
      calc_9: ["🛢️", "water", "حجم خزان المياه من عدد الأشخاص والاستهلاك", "Water tank volume from occupancy and demand"],
      calc_10: ["🚰", "hvac", "قدرة المضخة والمحرك من التدفق والرفع", "Pump and motor power from flow and head", "pump"],
      calc_11: ["⌀", "hvac", "قطر الماسورة من التدفق والسرعة", "Pipe diameter from flow and velocity", "pipe"],
      calc_12: ["🚨", "water", "عدد كواشف الدخان حسب المساحة والتغطية", "Number of smoke detectors by area and coverage"],
      calc_13: ["🔥", "water", "تدفق مضخة الحريق من كثافة الرشاشات والمساحة", "Fire pump flow from sprinkler density and area"],
      calc_14: ["💡", "elec", "متوسط الإضاءة (lux) وعدد وحدات الإنارة", "Average illuminance (lux) and luminaire count", "lux"],
      calc_15: ["💰", "fm", "الطاقة والتكلفة السنوية للأحمال", "Annual energy and cost of a load"],
      calc_16: ["📈", "fm", "فترة الاسترداد والعائد وNPV لأي استثمار", "Payback, return and NPV of an investment"],
      calc_17: ["🏢", "fm", "مؤشر كثافة الطاقة EUI للمبنى", "Building energy use intensity (EUI)"],
      calc_18: ["🔆", "solar", "عدد الألواح الشمسية والمساحة المطلوبة", "Number of PV panels and required area", "pv"],
      calc_19: ["🔋", "solar", "سعة بطاريات الطاقة الشمسية kWh وAh", "Solar battery bank capacity in kWh and Ah"],
      calc_20: ["⛅", "solar", "فاقد التظليل التقديري على المصفوفة", "Estimated shading loss on an array"],
      calc_21: ["🧹", "fm", "عدد عمال النظافة المطلوب", "Number of cleaners required"],
      calc_22: ["🛡️", "fm", "عدد أفراد الأمن مع معامل الراحة", "Number of security guards with relief factor"],
      calc_23: ["🌱", "water", "احتياج الري اليومي بطريقة ETo × Kc", "Daily irrigation demand by ETo × Kc"],
      calc_24: ["🅿️", "fm", "عدد المواقف والمساحة المطلوبة", "Parking bays and required area"],
      calc_25: ["⏱️", "fm", "نسبة الالتزام بزمن الاستجابة SLA", "SLA response compliance"],
      calc_26: ["🧾", "fm", "تكلفة الصيانة لكل متر ونسبتها من قيمة الأصول", "Maintenance cost per m² and as % of asset value"],
      calc_27: ["📊", "fm", "الإتاحة وMTBF وMTTR للأنظمة", "Availability, MTBF and MTTR of systems"]
    };
    const DG_OPEN = '<svg class="dg" viewBox="0 0 320 150" role="img" aria-hidden="true">';
    const CALC_SVG = {
      pf: DG_OPEN + '<polygon class="dg-fill dg-line" points="50,118 250,118 250,34"/><path class="dg-line" d="M 92 118 A 42 42 0 0 0 85 101"/><text class="dg-t" x="150" y="138" text-anchor="middle">P (kW)</text><text class="dg-t" x="262" y="82">Q (kVAR)</text><text class="dg-t" x="118" y="64" transform="rotate(-24 118 64)">S (kVA)</text><text class="dg-t" x="101" y="112">φ</text><text class="dg-t2" x="160" y="20" text-anchor="middle">cos φ = P ÷ S</text></svg>',
      vdrop: DG_OPEN + '<circle class="dg-line" cx="40" cy="78" r="22"/><text class="dg-t" x="40" y="83" text-anchor="middle">~</text><text class="dg-t" x="40" y="120" text-anchor="middle">Vs</text><line class="dg-line" x1="62" y1="78" x2="110" y2="78"/><rect class="dg-fill dg-line" x="110" y="64" width="100" height="28" rx="5"/><text class="dg-t" x="160" y="83" text-anchor="middle">R + jX</text><line class="dg-line" x1="210" y1="78" x2="250" y2="78"/><rect class="dg-line" x="250" y="56" width="52" height="44" rx="7"/><text class="dg-t" x="276" y="83" text-anchor="middle">Load</text><text class="dg-t" x="160" y="112" text-anchor="middle">I →   L</text><text class="dg-t2" x="160" y="30" text-anchor="middle">ΔV = √3·I·L·(R cosφ + X sinφ)</text></svg>',
      cable: DG_OPEN + '<circle class="dg-fill dg-line" cx="85" cy="75" r="58"/><circle class="dg-fill dg-line" cx="85" cy="75" r="40"/><circle class="dg-cu" cx="85" cy="75" r="20"/><text class="dg-t" x="85" y="79" text-anchor="middle">S</text><line class="dg-line" x1="140" y1="40" x2="185" y2="30"/><text class="dg-t" x="190" y="34">Sheath</text><line class="dg-line" x1="120" y1="75" x2="185" y2="75"/><text class="dg-t" x="190" y="79">Insulation XLPE / PVC</text><line class="dg-line" x1="104" y1="90" x2="185" y2="120"/><text class="dg-t" x="190" y="124">Conductor Cu / Al (mm²)</text></svg>',
      duct: DG_OPEN + '<rect class="dg-fill dg-line" x="70" y="42" width="190" height="66"/><line class="dg-line" x1="14" y1="75" x2="64" y2="75"/><polygon class="dg-solid" points="64,69 76,75 64,81"/><line class="dg-line" x1="266" y1="75" x2="306" y2="75"/><polygon class="dg-solid" points="306,69 316,75 306,81"/><text class="dg-t" x="165" y="80" text-anchor="middle">A = W × H</text><text class="dg-t" x="165" y="128" text-anchor="middle">V (m/s)</text><text class="dg-t2" x="165" y="26" text-anchor="middle">Q = A × V</text></svg>',
      pump: DG_OPEN + '<rect class="dg-fill dg-line" x="14" y="104" width="86" height="14"/><circle class="dg-fill dg-line" cx="132" cy="111" r="30"/><text class="dg-t" x="132" y="115" text-anchor="middle">P</text><rect class="dg-fill dg-line" x="148" y="24" width="14" height="60"/><line class="dg-line" x1="214" y1="24" x2="214" y2="111"/><polygon class="dg-solid" points="208,32 214,22 220,32"/><polygon class="dg-solid" points="208,103 214,113 220,103"/><text class="dg-t" x="226" y="70">H (m)</text><text class="dg-t" x="22" y="98">Q (m³/h)</text><text class="dg-t2" x="190" y="140" text-anchor="middle">P = ρ·g·Q·H ÷ η</text></svg>',
      pipe: DG_OPEN + '<circle class="dg-fill dg-line" cx="100" cy="75" r="52"/><line class="dg-line" x1="48" y1="75" x2="152" y2="75"/><polygon class="dg-solid" points="58,69 46,75 58,81"/><polygon class="dg-solid" points="142,69 154,75 142,81"/><text class="dg-t" x="100" y="66" text-anchor="middle">d</text><text class="dg-t" x="100" y="100" text-anchor="middle">v</text><text class="dg-t2" x="240" y="62" text-anchor="middle">d = √(4Q ÷ πv)</text><text class="dg-t" x="240" y="90" text-anchor="middle">Q = A × v</text></svg>',
      lux: DG_OPEN + '<rect class="dg-fill dg-line" x="130" y="14" width="60" height="12" rx="3"/><polygon class="dg-fill" points="140,26 180,26 280,126 40,126"/><line class="dg-line" x1="30" y1="126" x2="290" y2="126"/><text class="dg-t" x="160" y="48" text-anchor="middle">Φ (lm)</text><text class="dg-t" x="160" y="118" text-anchor="middle">E (lux)</text><text class="dg-t2" x="160" y="144" text-anchor="middle">E = N·Φ·UF·MF ÷ A</text></svg>',
      pv: DG_OPEN + '<circle class="dg-sun" cx="46" cy="38" r="16"/><g class="dg-line"><line x1="46" y1="10" x2="46" y2="16"/><line x1="18" y1="38" x2="24" y2="38"/><line x1="26" y1="18" x2="30" y2="22"/><line x1="66" y1="18" x2="62" y2="22"/></g><polygon class="dg-fill dg-line" points="100,100 150,62 230,62 180,100"/><line class="dg-line" x1="140" y1="100" x2="190" y2="62"/><line class="dg-line" x1="120" y1="81" x2="205" y2="81"/><rect class="dg-fill dg-line" x="250" y="64" width="50" height="34" rx="5"/><rect class="dg-line" x="254" y="58" width="8" height="6"/><line class="dg-line" x1="232" y1="81" x2="250" y2="81"/><text class="dg-t" x="275" y="86" text-anchor="middle">kWh</text><text class="dg-t2" x="160" y="132" text-anchor="middle">kWp = E ÷ (PSH × PR)</text></svg>'
    };

    function calcCardHtml(c) {
      const isAr = currentLang === "ar", m = CALC_META[c.id] || ["🧮", "fm", "", ""];
      const cat = CALC_CATS.find(x => x.k === m[1]) || CALC_CATS[0];
      const name = (isAr ? c.nameAr : c.nameEn).replace(/^\d+\.\s*/, "");
      return `
        <button type="button" class="pro-card" onclick="selectCalc('${c.id}')" style="--hue:${cat.hue}">
          <span class="card-media"><span class="card-symbol">${m[0]}</span></span>
          <span class="card-body">
            <span class="card-title">${name}</span>
            <span class="card-desc">${isAr ? m[2] : m[3]}</span>
            <span class="card-meta">🧮 ${isAr ? "افتح الحاسبة" : "Open calculator"}</span>
          </span>
        </button>`;
    }

    function renderCalculatorDetail() {
      const isAr = currentLang === "ar";
      const gridEl = document.getElementById("calcGrid"), detailEl = document.getElementById("calcDetailCard");
      const calc = CALCULATORS.find(c => c.id === activeCalcId) || CALCULATORS[0];

      if (calcView === "grid") {
        detailEl.style.display = "none";
        gridEl.style.display = "block";
        gridEl.innerHTML = CALC_CATS.map(cat => {
          const items = CALCULATORS.filter(c => (CALC_META[c.id] || [])[1] === cat.k);
          return `<div class="cat-title">${isAr ? cat.ar : cat.en} <small>(${items.length})</small></div>
                  <div class="cards-grid">${items.map(calcCardHtml).join("")}</div>`;
        }).join("");
        return;
      }

      gridEl.style.display = "none";
      detailEl.style.display = "block";
      const meta = CALC_META[calc.id] || ["🧮", "fm", "", ""];
      const art = meta[4] && CALC_SVG[meta[4]] ? CALC_SVG[meta[4]] : `<span class="calc-hero-symbol">${meta[0]}</span>`;
      const title = (isAr ? calc.nameAr : calc.nameEn).replace(/^\d+\.\s*/, "");
      const inputsHtml = calc.inputs.map(inp => `
        <label class="calc-field">
          <span>${isAr ? inp.labelAr : inp.labelEn}</span>
          <input type="number" step="${inp.step}" id="inp_${inp.key}" value="${inp.val}" />
        </label>`).join("");
      const initialVals = {};
      calc.inputs.forEach(i => { initialVals[i.key] = i.val; });
      const initialRes = isAr ? calc.calcAr(initialVals) : calc.calcEn(initialVals);
      const faqsHtml = calc.faqs.map(f => `
        <div class="faq-item">
          <div class="faq-q">❓ ${isAr ? f.qAr : f.qEn}</div>
          <div class="faq-a">${isAr ? f.aAr : f.aEn}</div>
        </div>`).join("");

      detailEl.innerHTML = `
        <button type="button" class="back-btn" onclick="backToCalcGrid()">${isAr ? "→ كل الحاسبات" : "← All calculators"}</button>
        <div class="calc-hero">
          <div class="calc-hero-art">${art}</div>
          <div class="calc-hero-body">
            <h3 class="calc-hero-title">${title}</h3>
            <p class="calc-hero-desc">${isAr ? meta[2] : meta[3]}</p>
            <div class="formula-code">${fmtFormula(calc.formula)}</div>
          </div>
        </div>
        <div class="calc-inputs-grid">${inputsHtml}</div>
        <button type="button" class="calc-run-btn" onclick="runCurrentCalc()">${isAr ? "احسب النتيجة الآن" : "Calculate Now"}</button>
        <div class="calc-result-box" id="calcResultOut">${initialRes}</div>
        <div class="calc-sub-grid">
          <div class="calc-info-box">
            <h5>📐 ${isAr ? "المعادلة ومثال تطبيقي" : "Formula & Worked Example"}</h5>
            <div class="formula-code">${fmtFormula(calc.formula)}</div>
            <p style="margin:8px 0 0;color:var(--muted);">${isAr ? calc.exampleAr : calc.exampleEn}</p>
          </div>
          <div class="calc-info-box">
            <h5>💬 ${isAr ? "الأسئلة الشائعة حول الحاسبة" : "Frequently Asked Questions"}</h5>
            ${faqsHtml}
          </div>
        </div>
        ${typeof getCalcVideosHTML === "function" ? getCalcVideosHTML(calc.id, isAr) : ""}`;
    }

    window.selectCalc = function(id) {
      activeCalcId = id;
      calcView = "detail";
      renderCalculatorDetail();
      const sec = document.getElementById("calculators-section");
      if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    window.backToCalcGrid = function() {
      calcView = "grid";
      renderCalculatorDetail();
      const sec = document.getElementById("calculators-section");
      if (sec && sec.scrollIntoView) sec.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    window.runCurrentCalc = function() {
      const isAr = currentLang === "ar";
      const calc = CALCULATORS.find(c => c.id === activeCalcId) || CALCULATORS[0];
      const vals = {};
      calc.inputs.forEach(inp => {
        const el = document.getElementById(`inp_${inp.key}`);
        vals[inp.key] = el ? parseFloat(el.value) : inp.val;
      });
      document.getElementById("calcResultOut").textContent = isAr ? calc.calcAr(vals) : calc.calcEn(vals);
    };

    function renderWorkshop() {
const isAr = currentLang === "ar";
if (!document.getElementById("workshopCard")) return;
document.getElementById("workshopCard").innerHTML = `
        <h3>${isAr ? "☀️ الورشة الهندسية (1): منظومات الطاقة الشمسية المتكاملة للمرافق" : "☀️ Engineering Workshop (1): Integrated Solar PV Systems for Facilities"}</h3>
        <ul class="workshop-points">
          <li>${isAr ? "تحليل الأحمال الكهربائية للمنشأة وتحديد نسبة التغطية الشمسية (On-Grid / Hybrid)." : "Facility electrical load profiling and solar penetration sizing (On-Grid / Hybrid)."}</li>
          <li>${isAr ? "حساب عدد الألواح والإنفرترات وتوزيع المصفوفات وتفادي الظلال." : "Calculating PV module count, inverter sizing, string layout & shading mitigation."}</li>
          <li>${isAr ? "متطلبات الحماية DC/AC والتأريض والصيانة الوقائية الدورية للمحطة الشمسية." : "DC/AC surge protection, earthing & periodic preventive maintenance checklists."}</li>
        </ul>
        <div class="pdf-download-row">
          <div>
            <strong>${isAr ? "ملف الورشة الهندسية (PDF):" : "Engineering Workshop Guide (PDF):"}</strong>
            <div style="font-size:0.8rem;color:var(--muted);">${isAr ? "يتضمن خطوات التصميم والحسابات وقائمة فحص الصيانة." : "Includes sizing steps, formulas & PV maintenance checklist."}</div>
          </div>
          <button type="button" class="pdf-btn" onclick="downloadWorkshopPDF()">
            📥 ${isAr ? "تحميل ملف PDF" : "Download PDF"}
          </button>
        </div>
      `;
    }

    window.switchResourceTab = function(tabName) {
activeResourceTab = "topics";
if (tabName === "workshop" && typeof window.openTopic === "function") window.openTopic(31);
};

// ===== Important topics: card grid + one-topic view =====
    let selectedTopic = 0;
    let pmSheetHidden = false;
    let pmData = {};
    try { pmData = JSON.parse(localStorage.getItem("sigma_pm_forms_v1") || "{}") || {}; } catch (e) { pmData = {}; }
    const savePmData = () => { try { localStorage.setItem("sigma_pm_forms_v1", JSON.stringify(pmData)); } catch (e) {} };
    const pmKey = () => selectedMepSystem + "|" + selectedMepPeriod;

    let topicOrder = [];
function topicsGridHtml(isAr) {
      const cards = [
        { n: 1, img: "./topic-cover-cables.jpg", sym: "🔌", hue: 45,
          ta: "1. كابلات الكهرباء", te: "1. Electrical Cables",
          da: "اختيار الكابل بالمقطع لا بالأمبير: القراءة والعزل والحساب والتركيب والاختبار.",
          de: "Sizing cables by cross-section: reading, insulation, calculation, installation and testing.",
          ma: "📄 دليل PDF • 20 صفحة", me: "📄 PDF guide • 20 pages" },
        { n: 2, img: "./topic-cover-journey.jpg", sym: "⚡", hue: 210,
          ta: "2. رحلة الكهرباء من المحطة للمستهلك", te: "2. Electricity Journey: Plant to Consumer",
          da: "سبع مراحل: التوليد، الرفع، النقل، المحطات الفرعية، التوزيع، المستهلك، الحماية.",
          de: "Seven stages: generation, step-up, transmission, substations, distribution, consumer, protection.",
          ma: "📄 دليل PDF • 9 صفحات", me: "📄 PDF guide • 9 pages" },
        { n: 3, img: "", sym: "🛠️", hue: 160,
          ta: "3. نماذج الصيانة الوقائية للأنظمة الكهروميكانيكية", te: "3. MEP Preventive Maintenance Checklists",
          da: "16 نظاماً و61 نموذج فحص (شهري، ربع سنوي، نصف سنوي، سنوي، مع نموذج طفايات الحريق) قابلة للطباعة.",
          de: "16 systems and 61 checklists (monthly to annual, plus the fire extinguisher form), printable.",
          ma: "🖨️ نماذج تفاعلية • 61 صفحة PDF", me: "🖨️ Interactive forms • 61-page PDF" },
        { n: 5, img: "./topic-cover-fire-extinguisher.jpg", sym: "🧯", hue: 8,
          ta: "4. قائمة فحص طفايات الحريق", te: "4. Fire Extinguisher Checklist",
          da: "نموذج فحص ميداني ثنائي اللغة من 11 بنداً مع جدول جرد حسب الطابق لطفايات CO2 وDCP.",
          de: "Bilingual 11-item site inspection form with an inventory-by-level table for CO2 and DCP extinguishers.",
          ma: "📄 نموذج PDF • 3 صفحات (AR/EN)", me: "📄 PDF form • 3 pages (AR/EN)" },
        { n: 6, img: "./topic-cover-nfpa72.jpg", sym: "🔔", hue: 215,
          ta: "5. كود NFPA 72: الإنذار والإشارة (إصدار 2022)", te: "5. NFPA 72 Fire Alarm & Signaling Code (2022)",
          da: "عرض توعوي مهني: بنية الكود والإشارات وأجهزة البدء والإشعار والفحص والاختبار والصيانة والأمن السيبراني.",
          de: "Professional awareness deck: code structure, signals, initiating and notification devices, ITM and cybersecurity.",
          ma: "📄 عرض PDF • 34 شريحة", me: "📄 PDF deck • 34 slides" },
        { n: 7, img: "./topic-cover-q100.jpg", sym: "🧠", hue: 262,
          ta: "6. 100 Q For Electrical interview", te: "6. 100 Q For Electrical interview",
          da: "100 سؤال مقابلة للمهندس الكهربائي في 12 صفحة، مقسمة إلى 10 محاور: أساسيات الكهرباء، المحركات، القواطع والحماية…",
          de: "A 12-page set of 100 electrical interview questions across 10 topics: basics, motors, breakers and protection,…",
          ma: "📄 PDF • 12 صفحة", me: "📄 PDF • 12 pages" },
        { n: 9, img: "./topic-cover-hose.jpg", sym: "🧵", hue: 200,
          ta: "8. خراطيم وصناديق الحريق", te: "8. Fire Hoses & Hose Cabinets",
          da: "نظام الخراطيم Standpipe: أنواع المواسير الرأسية، وصندوق الحريق ومكوناته وأبعاده وتركيبه، والخرطوم ونهايته، وتص…",
          de: "The standpipe and hose system: riser types, hose cabinet components, sizes and mounting, hose and nozzle, Clas…",
          ma: "📄 PDF • 8 صفحات", me: "📄 PDF • 8 pages" },
        { n: 10, img: "./topic-cover-air.jpg", sym: "🌬️", hue: 190,
          ta: "9. مخارج الهواء", te: "9. Air Terminal Outlets",
          da: "مخارج الهواء في التكييف: الناشر المربع والدائري والجريلات، وأشهر الشركات، وعوامل اختيار المخرج، وتحديد المقاس …",
          de: "HVAC air terminal outlets: square and round diffusers and grilles, manufacturers, selection factors, sizing by…",
          ma: "📄 PDF • 10 صفحات", me: "📄 PDF • 10 pages" },
        { n: 11, img: "./topic-cover-spr.jpg", sym: "💦", hue: 20,
          ta: "10. رشاشات الحريق", te: "10. Fire Sprinklers",
          da: "رشاشات الحريق: الوظيفة والمكونات ونظرية العمل، والحساسية الحرارية ودرجة الحرارة ومعامل K، واتجاه التركيب والحا…",
          de: "Fire sprinklers: function, components, theory of operation, thermal sensitivity, temperature rating, K-factor,…",
          ma: "📄 PDF • 8 صفحات", me: "📄 PDF • 8 pages" },
        { n: 12, img: "./topic-cover-zone.jpg", sym: "🔧", hue: 0,
          ta: "11. محابس الزونة", te: "11. Zone Control Valves (ZCV)",
          da: "مجموعة محابس الزونة ZCV: المكونات ومكان التركيب، ومحبس البوابة OS&Y والفراشة، وجهاز الإشراف Tamper Switch، وصم…",
          de: "Zone control valve assembly: components and location, OS&Y gate and butterfly valves, tamper switch, check val…",
          ma: "📄 PDF • 8 صفحات", me: "📄 PDF • 8 pages" },
        { n: 13, img: "./topic-cover-ext.jpg", sym: "🧯", hue: 5,
          ta: "12. طفايات الحريق", te: "12. Fire Extinguishers",
          da: "دليل طفايات الحريق: تصنيف الحرائق وأنواع الطفايات ومكوناتها وفكرة عملها، والتوزيع والتعليق وفق NFPA 10، والفحص…",
          de: "Fire extinguisher guide: fire classification, extinguisher types, components and operation, placement and moun…",
          ma: "📄 PDF • 11 صفحة", me: "📄 PDF • 11 pages" },
        { n: 14, img: "./topic-cover-fm200.jpg", sym: "🧪", hue: 12,
          ta: "13. إطفاء ب اف ام ٢٠٠", te: "13. FM200 Fire Suppression",
          da: "نظام الإطفاء بغاز FM200: خواص الغاز، والمكونات، والأسطوانة، وطريقة العمل، وتصميم النظام وحساب الكمية بمعامل ال…",
          de: "FM200 clean agent system: agent properties, components, cylinder, operation, design and quantity calculation b…",
          ma: "📄 PDF • 10 صفحات", me: "📄 PDF • 10 pages" },
        { n: 15, img: "./topic-cover-co2.jpg", sym: "💨", hue: 8,
          ta: "14. إطفاء بالغاز", te: "14. Gas Fire Suppression (CO2)",
          da: "أنظمة الإطفاء التلقائي بالغازات وبخاصة CO2: المقدمة والخواص، والضغط المنخفض والعالي، والمكونات والأسطوانات وال…",
          de: "Automatic gas suppression with a focus on CO2: introduction and properties, low and high pressure, components,…",
          ma: "📄 PDF • 15 صفحة", me: "📄 PDF • 15 pages" },
        { n: 16, img: "./topic-cover-chw.jpg", sym: "❄️", hue: 205,
          ta: "15. المياة المثلجة", te: "15. Chilled Water Systems",
          da: "نظام المياه المثلجة للتكييف المركزي: المقارنة مع DX، والمكونات والشيلر، وتصميم شبكة المواسير وتحديد الأقطار، و…",
          de: "Central chilled water system: comparison with DX, components and chillers, piping design and sizing, pressure …",
          ma: "📄 PDF • 19 صفحة", me: "📄 PDF • 19 pages" },
        { n: 17, img: "", sym: "👷", hue: 215,
          ta: "16. مهام مهندس التشغيل والصيانة", te: "16. O&M Engineer Duties",
          da: "مهام مهندس التوزيع: مكونات الشبكة، استلام المشاريع، اختبارات FAT/SAT، التشغيل الآمن LOTO، والصيانة الوقائية والتصحيحية…",
          de: "Distribution engineer duties: network components, handover, FAT/SAT tests, safe operation LOTO, and preventive/corrective…",
          ma: "📄 PDF • 53 صفحة", me: "📄 PDF • 53 pages" },
        { n: 18, img: "", sym: "🔌", hue: 195,
          ta: "17. شبكة الجهد المتوسط", te: "17. Medium Voltage Network",
          da: "دليل شبكة الجهد المتوسط: خلايا MV Switchgear، وحدات RMU، الكابلات، أنظمة SCADA والحماية، وطرق التغذية والتصميم…",
          de: "Medium voltage network guide: MV switchgear, RMUs, cables, SCADA, protection systems, feeding schemes and design…",
          ma: "📄 PDF • 35 صفحة", me: "📄 PDF • 35 pages" },
        { n: 19, img: "", sym: "📘", hue: 145,
          ta: "18. دليل مهندس التوزيع المتدرب (PDP)", te: "18. PDP Distribution Engineer's Reference",
          da: "مرجع الشركة السعودية للكهرباء (أكثر من 100 سؤال وجواب): العمليات والصيانة، الحماية، التخطيط والإنشاءات، والسلامة…",
          de: "SEC reference (100+ Q&A): operations & maintenance, protection, planning & construction, customer service and safety…",
          ma: "📄 PDF • 201 صفحة", me: "📄 PDF • 201 pages" },
        { n: 20, img: "", sym: "🗺️", hue: 175,
          ta: "19. دليل مبسط لشبكات التوزيع الكهربائية", te: "19. Simplified Electrical Distribution Guide",
          da: "دليل مبسط من الشركة السعودية للكهرباء مع ملحق إجراءات الكشفية على جاهزية موقع عداد المشترك ومعايير السلامة…",
          de: "Simplified SEC distribution networks guide with the meter site readiness inspection annex and safety requirements…",
          ma: "📄 PDF • 41 صفحة", me: "📄 PDF • 41 pages" },
        { n: 21, img: "", sym: "🚰", hue: 205,
          ta: "20. المضخات الطاردة المركزية", te: "20. Centrifugal Pumps",
          da: "مرجع عملي (28 موضوعاً): منحنيات الأداء، BEP، NPSH والتكهف، قوانين التشابه، المطرقة المائية، والميكانيكال سيل…",
          de: "Practical guide (28 topics): performance curves, BEP, NPSH & cavitation, affinity laws, water hammer, and mechanical seals…",
          ma: "📄 PDF • 55 صفحة", me: "📄 PDF • 55 pages" },
        { n: 22, img: "", sym: "🧪", hue: 345,
          ta: "21. أعمال قسم اختبارات التشغيل والصيانة", te: "21. O&M Testing Department Works",
          da: "إجراءات الاختبار وفحص الأعطال: كابلات القدرة و33kV، المفاتيح، المحولات الكهربائية، وملحق سيارة الاختبارات (TDR/ARM/SURGE)…",
          de: "Testing & fault-finding procedures: power & 33kV cables, switchgear, transformers, and test van annex (TDR/ARM/SURGE)…",
          ma: "📄 PDF • 44 صفحة", me: "📄 PDF • 44 pages" },
{ n: 23, img: "", sym: "🔁", hue: 30, ta: "0. مفاتيح التحويل الأوتوماتيكي ATS", te: "0. Automatic Transfer Switches", da: "الأنواع والاختيار والتحجيم وتسلسل العمل والاختبار.", de: "Automatic Transfer Switches (Arabic PDF).", ma: "📄 PDF • 9 صفحة", me: "📄 PDF • 9 pages" },
{ n: 24, img: "", sym: "📏", hue: 45, ta: "0. اختيار مقطع الكابل", te: "0. Cable Sizing", da: "التيار وهبوط الجهد وتيار القصر ومعاملات التصحيح.", de: "Cable Sizing (Arabic PDF).", ma: "📄 PDF • 8 صفحة", me: "📄 PDF • 8 pages" },
{ n: 25, img: "", sym: "⏚", hue: 120, ta: "0. أنظمة التأريض الكهربائي", te: "0. Electrical Earthing Systems", da: "الأنواع والحساب والقياس في الموقع.", de: "Electrical Earthing Systems (Arabic PDF).", ma: "📄 PDF • 9 صفحة", me: "📄 PDF • 9 pages" },
{ n: 26, img: "", sym: "⚡", hue: 210, ta: "0. الموزع الرئيسي للجهد المتوسط RMU", te: "0. MV Ring Main Unit", da: "المكونات وقراءة الدوائر ومبادئ التشغيل الآمن.", de: "MV Ring Main Unit (Arabic PDF).", ma: "📄 PDF • 6 صفحة", me: "📄 PDF • 6 pages" },
{ n: 27, img: "", sym: "🚒", hue: 8, ta: "0. طلمبات الحريق", te: "0. Fire Pumps", da: "المكونات والاختبار والتشغيل وفق NFPA 20 و25.", de: "Fire Pumps (Arabic PDF).", ma: "📄 PDF • 6 صفحة", me: "📄 PDF • 6 pages" },
{ n: 28, img: "", sym: "🔋", hue: 190, ta: "0. حساب بطاريات أنظمة إنذار الحريق", te: "0. Fire Alarm Battery Calculation", da: "حساب السعة خطوة بخطوة وفق NFPA 72.", de: "Fire Alarm Battery Calculation (Arabic PDF).", ma: "📄 PDF • 7 صفحة", me: "📄 PDF • 7 pages" },
{ n: 29, img: "", sym: "🔌", hue: 262, ta: "0. أنظمة UPS: الأنواع والتصميم والبطاريات", te: "0. UPS Systems: Types, Design & Batteries", da: "ملفان: الأنواع والحساب، وتصميم UPS بمثال محلول.", de: "UPS Systems: Types, Design & Batteries (Arabic PDF).", ma: "📄 PDF • 19 صفحة", me: "📄 PDF • 19 pages" },
{ n: 30, img: "", sym: "🧮", hue: 45, ta: "0. حساب القاطع والكابل وهبوط الجهد وتيار القصر", te: "0. Breaker, Cable, Voltage Drop & Short-Circuit", da: "مثال تصميمي محلول لشبكة جهد منخفض.", de: "Breaker, Cable, Voltage Drop & Short-Circuit (Arabic PDF).", ma: "📄 PDF • 7 صفحة", me: "📄 PDF • 7 pages" },
{ n: 31, img: "", sym: "☀️", hue: 40, ta: "0. منظومات الطاقة الشمسية (الورشة الهندسية)", te: "0. Solar PV Systems (Engineering Workshop)", da: "تحليل الأحمال وحساب الألواح والإنفرترات والحماية والصيانة.", de: "Load profiling, PV sizing, protection and maintenance.", ma: "📄 ورشة + PDF", me: "📄 Workshop + PDF" }
];
      topicOrder = cards.map(c => c.n);
cards.forEach((c, i) => { c.ta = c.ta.replace(/^\d+\./, (i + 1) + "."); c.te = c.te.replace(/^\d+\./, (i + 1) + "."); });
return `<div class="cards-grid">` + cards.map(c => `
        <button type="button" class="pro-card" onclick="openTopic(${c.n})" style="--hue:${c.hue}">
          <span class="card-media">
            <span class="card-symbol">${c.sym}</span>
            ${c.img ? `<img src="${c.img}" alt="" loading="lazy" onerror="this.remove()" />` : ""}
          </span>
          <span class="card-body">
            <span class="card-title">${isAr ? c.ta : c.te}</span>
            <span class="card-desc">${isAr ? c.da : c.de}</span>
            <span class="card-meta">${isAr ? c.ma : c.me}</span>
          </span>
        </button>`).join("") + `</div>`;
    }

    window.openTopic = function(n) {
if (n === 8) n = 13;
selectedTopic = n;
      renderImportantTopics();
      const el = document.getElementById("resPanelTopics");
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    // ===== Preventive maintenance forms: persistence, show/hide, print =====
    function pmCollect() {
      const sheet = document.getElementById("mepChecklistPrintable");
      if (!sheet) return;
      const d = { t: {}, r: {} };
      sheet.querySelectorAll('input[type="text"]').forEach((el, i) => { if (el.value) d.t[i] = el.value; });
      sheet.querySelectorAll('input[type="radio"]:checked').forEach(el => { d.r[el.name] = el.getAttribute("data-v"); });
      if (Object.keys(d.t).length || Object.keys(d.r).length) pmData[pmKey()] = d; else delete pmData[pmKey()];
      savePmData();
      pmUpdateProgress();
    }
    function pmRestore() {
      const sheet = document.getElementById("mepChecklistPrintable"), d = pmData[pmKey()];
      if (!sheet || !d) return;
      sheet.querySelectorAll('input[type="text"]').forEach((el, i) => { if (d.t[i] !== undefined) el.value = d.t[i]; });
      sheet.querySelectorAll('input[type="radio"]').forEach(el => { if (d.r[el.name] === el.getAttribute("data-v")) el.checked = true; });
    }
    function pmUpdateProgress() {
      const sheet = document.getElementById("mepChecklistPrintable"), out = document.getElementById("pmProgress");
      if (!sheet || !out) return;
      const total = new Set(), done = new Set();
      sheet.querySelectorAll('input[type="radio"]').forEach(el => total.add(el.name));
      sheet.querySelectorAll('input[type="radio"]:checked').forEach(el => done.add(el.name));
      const isAr = currentLang === "ar";
      out.textContent = (isAr ? "✅ تم فحص " : "✅ Checked ") + done.size + (isAr ? " من " : " of ") + total.size + (isAr ? " بند" : " items");
    }
    window.togglePmSheet = function() {
      pmSheetHidden = !pmSheetHidden;
      const sheet = document.getElementById("mepChecklistPrintable"), btn = document.getElementById("pmToggleBtn");
      if (sheet) sheet.hidden = pmSheetHidden;
      if (btn) btn.textContent = pmToggleLabel();
    };
    const pmToggleLabel = () => {
      const isAr = currentLang === "ar";
      return pmSheetHidden ? (isAr ? "👁️ إظهار النموذج" : "👁️ Show form") : (isAr ? "🙈 إخفاء النموذج" : "🙈 Hide form");
    };
    window.printMepChecklist = function() {
      if (pmSheetHidden) {
        pmSheetHidden = false;
        const sheet = document.getElementById("mepChecklistPrintable"), btn = document.getElementById("pmToggleBtn");
        if (sheet) sheet.hidden = false;
        if (btn) btn.textContent = pmToggleLabel();
      }
      window.print();
    };
    window.clearPmInputs = function() {
      const isAr = currentLang === "ar";
      if (!window.confirm(isAr ? "مسح كل البيانات المُدخلة في هذا النموذج؟" : "Clear all data entered in this form?")) return;
      delete pmData[pmKey()];
      savePmData();
      renderImportantTopics();
    };

    function renderImportantTopics() {
      const isAr = currentLang === "ar";
      const listEl = document.getElementById("importantTopicsList");
      const sysObj = MEP_PM_SYSTEMS.find(s => s.code === selectedMepSystem) || MEP_PM_SYSTEMS[0];
      if (!sysObj.periods[selectedMepPeriod]) selectedMepPeriod = Object.keys(sysObj.periods)[0];
      const periodObj = sysObj.periods[selectedMepPeriod];

      const systemsOptionsHtml = MEP_PM_SYSTEMS.map(s =>
        `<option value="${s.code}" ${s.code === sysObj.code ? "selected" : ""}>${isAr ? `${s.nameAr} — ${s.code}` : `${s.nameEn}`}</option>`
      ).join("");

      const periodsList = [
        { key: "1M", ar: "شهري (1M)", en: "Monthly (1M)" },
        { key: "3M", ar: "ربع سنوي (3M)", en: "Quarterly (3M)" },
        { key: "6M", ar: "نصف سنوي (6M)", en: "Semi-Annual (6M)" },
        { key: "12M", ar: "سنوي (12M)", en: "Annual (12M)" },
        { key: "SITE", ar: "فحص الموقع (حسب خطة التكرار)", en: "Site inspection (per frequency plan)" }
      ].filter(p => sysObj.periods[p.key]);

      const periodBtnsHtml = periodsList.map(p =>
        `<button type="button" class="mep-period-btn ${p.key === selectedMepPeriod ? "active" : ""}" onclick="selectMepPeriod('${p.key}')">${isAr ? p.ar : p.en}</button>`
      ).join("");

      const metaLabels = isAr ? sysObj.metaLabelsAr : sysObj.metaLabelsEn;
      const metaFieldsHtml = metaLabels.map(lbl => `
        <div class="mep-meta-box">
          <span>${lbl}:</span>
          <input type="text" placeholder="..." />
        </div>
      `).join("");

      const colL = periodObj.colLabels ? (isAr ? periodObj.colLabels.ar : periodObj.colLabels.en) : (isAr ? ["مطابق", "ملاحظة", "N/A"] : ["Pass", "Note", "N/A"]);
      const itemsArr = isAr ? periodObj.itemsAr : periodObj.itemsEn;
      const rowsHtml = itemsArr.map((txt, idx) => `
        <tr>
          <td class="center-cell"><strong>${idx + 1}</strong></td>
          <td>${txt}</td>
          <td class="center-cell"><input type="radio" name="chk_row_${idx}" data-v="pass" aria-label="${colL[0]}" /></td>
          <td class="center-cell"><input type="radio" name="chk_row_${idx}" data-v="note" aria-label="${colL[1]}" /></td>
          <td class="center-cell"><input type="radio" name="chk_row_${idx}" data-v="na" aria-label="${colL[2]}" /></td>
          <td><input type="text" class="mep-reading-input" placeholder="${isAr ? "القراءة / البيان" : "Reading / Remark"}" /></td>
        </tr>
      `).join("");

      const readingsArr = isAr ? periodObj.readingsAr : periodObj.readingsEn;
      const readingsHtml = readingsArr.map(r => `
        <div class="mep-meta-box">
          <span>${r}:</span>
          <input type="text" placeholder="..." />
        </div>
      `).join("");

      const invCols = isAr ? ["العدد", "سليم", "غير سليم"] : ["Qty", "OK", "Not OK"];
      const invCell = '<td><input type="text" class="mep-reading-input" placeholder="..." /></td>';
      const invRow = () => "<tr>" + invCell.repeat(7) + "</tr>";
      const invHtml = periodObj.inventory ? `
            <div style="font-size:0.85rem;font-weight:900;margin:12px 0 6px;">${isAr ? "الجرد حسب الطابق (Inventory by level)" : "Inventory by level"}</div>
            <div class="mep-table-wrap">
              <table class="mep-table">
                <thead>
                  <tr><th rowspan="2">${isAr ? "الطابق" : "Level"}</th><th colspan="3" class="center-cell">CO2</th><th colspan="3" class="center-cell">DCP</th></tr>
                  <tr>${invCols.concat(invCols).map(c => `<th class="center-cell">${c}</th>`).join("")}</tr>
                </thead>
                <tbody>${Array.from({ length: 6 }, invRow).join("")}</tbody>
              </table>
            </div>` : "";

      listEl.innerHTML = `
        ${selectedTopic === 0 ? topicsGridHtml(isAr) : `<button type="button" class="back-btn" onclick="openTopic(0)">${isAr ? "→ كل الموضوعات" : "← All topics"}</button>${typeof getTopicVideosHTML === "function" ? getTopicVideosHTML(selectedTopic, isAr) : ""}`}

        <div class="topic-block" data-topic="1" ${selectedTopic === 1 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "1. كابلات الكهرباء" : "1. Electrical Cables"}</h4>
          <p class="topic-resource-desc">${isAr
            ? "دليل عملي لاختيار الكابلات بالمقطع (mm²) وليس بالأمبير فقط، وقراءة البيانات (NYY / XLPE / H07RN-F / LSZH)، وحساب معاملات التصحيح وهبوط الجهد وتيار القصر وموصل الأرضي والتركيب والاختبار والصيانة."
            : "Practical guide to sizing cables by cross-section (mm²) rather than amps alone, reading cable labels, derating, voltage drop, short-circuit/PE checks, installation, testing & maintenance."
          }</p>
          <a class="topic-file-link" href="${encodeURI("الكابلات الكهربائية.pdf")}" download="الكابلات الكهربائية.pdf" target="_blank" rel="noopener noreferrer">📄 الكابلات الكهربائية.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="2" ${selectedTopic === 2 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "2. رحلة الكهرباء من محطة التوليد إلى المستهلك" : "2. Electricity Journey from Generation to Consumer"}</h4>
          <p class="topic-resource-desc">${isAr
            ? "شرح مبسط لمراحل انتقال الطاقة الكهربائية بدءاً من التوليد والرفع بالمحولات والنقل عبر الشبكات والمحطات الفرعية والتوزيع حتى وصولها للمستهلك مع عناصر الحماية."
            : "Clear overview of electrical power stages from generation and step-up transformation through transmission, substations, and distribution down to consumer protection."
          }</p>
          <a class="topic-file-link" href="${encodeURI("رحلة الكهرباء من المحطة الي المستهلك.pdf")}" download="رحلة الكهرباء من المحطة الي المستهلك.pdf" target="_blank" rel="noopener noreferrer">📄 رحلة الكهرباء من المحطة الي المستهلك.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="3" ${selectedTopic === 3 ? "" : "hidden"}>
        <article class="mep-pm-card" id="mep-pm-topic">
          <div class="mep-pm-header">
            <h3 style="margin:0;font-size:1.08rem;font-weight:900;color:var(--primary);">
              ${isAr ? "3. نماذج الصيانة الوقائية للأنظمة الكهروميكانيكية (MEP-PM-SOP-2026)" : "3. Preventive Maintenance Checklists for MEP Systems (MEP-PM-SOP-2026)"}
            </h3>
            <span class="mep-pm-badge">${isAr ? "16 نظاماً رئيسياً • 61 نموذج فحص" : "16 Main Systems • 61 Checklists"}</span>
          </div>

          <p class="topic-resource-desc">
            ${isAr
              ? "الدليل الشامل لنماذج الصيانة الوقائية وقوائم الفحص الميداني والاختبارات الدورية (شهري 1M، ربع سنوي 3M، نصف سنوي 6M، سنوي 12M) لكافة الأصول الهندسية في إدارة التشغيل والصيانة والمرافق (قسم الهندسة الإلكتروميكانيكية MEP)، ويشمل نموذج فحص طفايات الحريق."
              : "Comprehensive Preventive Maintenance (PM) Checklists and periodic field inspection forms (Monthly 1M, Quarterly 3M, Semi-Annual 6M, Annual 12M) covering all 16 electromechanical (MEP) systems with 61 standardized checklists (60 from the SOP manual plus the fire extinguisher site form)."}
          </p>

          <div class="learn-box">
            <div class="learn-box-title">${isAr ? "ماذا ستتعلم ومحتوى الدليل:" : "What You Will Learn & Guide Scope:"}</div>
            <ul class="learn-list">
              <li>${isAr ? "تطبيق قوائم الفحص الميداني والاختبارات الدورية لـ 16 نظاماً كهروميكانيكياً رئيسياً عبر 5 أقسام هندسية (الكهرباء، التكييف والتهوية، التيار الخفيف والإنذار، السباكة ومكافحة الحريق، المصاعد والأنظمة المساندة)." : "Execute standardized field inspection checklists across 16 main MEP systems in 5 engineering divisions (Electrical, HVAC, Low Current & FA, Plumbing & FF, VT & Auxiliaries)."}</li>
              <li>${isAr ? "الالتزام بتنبيهات السلامة الحرجة وإجراءات العزل الآمن (LOTO) وتصاريح العمل (PTW) والاختبارات التخصصية (IR Thermography, Megger, CRM, DGA, NFPA 25/72)." : "Enforce critical safety alerts, LOTO isolation, Permit to Work (PTW) and specialized testing (IR Thermography, Megger, CRM, DGA, NFPA 25/72)."}</li>
              <li>${isAr ? "توثيق القراءات الفنية الميدانية واعتماد النماذج بين منفذ الفحص، المراجعة الهندسية، وإدارة المرافق." : "Record technical field measurements and sign-off checklists across technician, engineering review, and FM approval."}</li>
            </ul>
          </div>

          <div class="mep-pm-download-bar">
            <div>
              <strong>${isAr ? "الدليل الشامل الكامل (PDF - 60 نموذج فحص):" : "Complete Master Manual (PDF - 60 Checklists):"}</strong>
              <div style="font-size:0.78rem;color:var(--muted);">دليل نماذج الصيانة الوقائية الشاملة للأنظمة الإلكتروميكانيكية.pdf</div>
            </div>
            <a class="pdf-btn" href="${encodeURI("دليل نماذج الصيانة الوقائية الشاملة للأنظمة الإلكتروميكانيكية.pdf")}" download="دليل نماذج الصيانة الوقائية الشاملة للأنظمة الإلكتروميكانيكية.pdf" target="_blank" rel="noopener noreferrer">
              📥 ${isAr ? "تحميل الملف كاملاً (النماذج للتحميل)" : "Download Full Manual (PDF)"}
            </a>
          </div>

          <!-- شريطين تفاعليين للاختيار والتصفية الفورية -->
          <div class="mep-pm-selectors">
            <div class="mep-pm-select-group">
              <label for="mepSystemSelect">1️⃣ ${isAr ? "اختر النظام الكهروميكانيكي (16 نظاماً رئيسياً):" : "Select MEP System (16 Main Systems):"}</label>
              <select id="mepSystemSelect" onchange="selectMepSystem(this.value)">
                ${systemsOptionsHtml}
              </select>
            </div>

            <div class="mep-pm-select-group">
              <label>2️⃣ ${isAr ? "اختر الفترة الزمنية الدورية:" : "Select Periodic Interval:"}</label>
              <div class="mep-period-pills" role="group" aria-label="Maintenance Period">
                ${periodBtnsHtml}
              </div>
            </div>
          </div>

          <div class="pm-toolbar no-print">
            <div class="pm-chips">
              <span class="pm-chip">${isAr ? sysObj.nameAr : sysObj.nameEn}</span>
              <span class="pm-chip">${(periodsList.find(p => p.key === selectedMepPeriod) || periodsList[0])[isAr ? "ar" : "en"]}</span>
              <span class="pm-chip">${periodObj.formCode}</span>
              <span class="pm-chip" id="pmProgress"></span>
            </div>
            <div class="pm-actions">
              <button type="button" class="pm-btn" id="pmToggleBtn" onclick="togglePmSheet()">${pmToggleLabel()}</button>
              <button type="button" class="pm-btn primary" onclick="printMepChecklist()">🖨️ ${isAr ? "طباعة النموذج المحدد" : "Print selected form"}</button>
              <button type="button" class="pm-btn danger" onclick="clearPmInputs()">🧹 ${isAr ? "مسح المُدخل" : "Clear entries"}</button>
            </div>
          </div>

          ${sysObj.pdfFile ? `<div class="no-print" style="margin:6px 0 10px;"><a class="topic-file-link" href="${encodeURI(sysObj.pdfFile)}" download="${sysObj.pdfFile}" target="_blank" rel="noopener noreferrer">📄 ${isAr ? "تحميل النموذج الأصلي PDF (عربي / English)" : "Download original PDF form (AR / EN)"}</a></div>` : ""}

          <div class="mep-checklist-sheet" id="mepChecklistPrintable" ${pmSheetHidden ? "hidden" : ""}>
            <div class="mep-sheet-top">
              <div>
                <div style="font-size:0.78rem;font-weight:800;color:var(--muted);">
                  ${isAr ? `إدارة التشغيل والصيانة والمرافق | ${sysObj.deptAr}` : `O&M & Facilities Management | ${sysObj.deptEn}`}
                </div>
                <h4 style="margin:4px 0;font-size:1rem;font-weight:900;">${isAr ? periodObj.titleAr : periodObj.titleEn}</h4>
                <div style="font-size:0.8rem;font-weight:800;color:var(--primary);">
                  ${isAr ? `رمز النموذج: ${periodObj.formCode} | نموذج ${periodObj.num} من 61 | كود الدليل: MEP-PM-SOP-2026` : `Form Code: ${periodObj.formCode} | Form ${periodObj.num} of 61 | SOP: MEP-PM-SOP-2026`}
                </div>
              </div>
            </div>

            ${(isAr ? periodObj.safetyAr : periodObj.safetyEn) ? `<div class="mep-safety-alert">
              ⚠️ ${isAr ? periodObj.safetyAr : periodObj.safetyEn}
            </div>` : ""}

            <div class="mep-meta-grid">
              <div class="mep-meta-box">
                <span>${isAr ? "أمر العمل (Work Order):" : "Work Order #:"}</span>
                <input type="text" placeholder="WO-2026-..." />
              </div>
              <div class="mep-meta-box">
                <span>${isAr ? "التاريخ (Date):" : "Date:"}</span>
                <input type="text" placeholder="2026 /   /  " />
              </div>
              ${metaFieldsHtml}
            </div>

            <div class="mep-table-wrap">
              <table class="mep-table">
                <thead>
                  <tr>
                    <th class="center-cell">#</th>
                    <th>${isAr ? "بند الفحص والإجراء الوقائي" : "Inspection Item & Preventive Action"}</th>
                    <th class="center-cell">${colL[0]}</th>
                    <th class="center-cell">${colL[1]}</th>
                    <th class="center-cell">${colL[2]}</th>
                    <th>${isAr ? "القراءة / البيان" : "Reading / Remark"}</th>
                  </tr>
                </thead>
                <tbody>
                  ${rowsHtml}
                </tbody>
              </table>
            </div>

            ${invHtml}

            ${readingsArr.length ? `<div class="mep-readings-strip">
              ${readingsHtml}
            </div>` : ""}

            <div class="mep-meta-box" style="margin-bottom:10px;">
              <span>${isAr ? "الملاحظات والأعطال وقطع الغيار:" : "Notes, Faults & Spare Parts:"}</span>
              <input type="text" placeholder="..." />
            </div>

            <div class="mep-sign-grid">
              <div class="mep-sign-box">
                <strong>${isAr ? "منفذ الفحص (الفني / المهندس):" : "Executed By (Tech / Eng):"}</strong>
                <div>${isAr ? "الاسم: ................." : "Name: ................."}</div>
                <div>${isAr ? "التوقيع: ................" : "Sign: .................."}</div>
              </div>
              <div class="mep-sign-box">
                <strong>${isAr ? "المراجعة الهندسية:" : "Engineering Review:"}</strong>
                <div>${isAr ? "الاسم: ................." : "Name: ................."}</div>
                <div>${isAr ? "التوقيع: ................" : "Sign: .................."}</div>
              </div>
              <div class="mep-sign-box">
                <strong>${isAr ? "اعتماد إدارة المرافق:" : "FM Approval:"}</strong>
                <div>${isAr ? "الاسم: ................." : "Name: ................."}</div>
                <div>${isAr ? "التوقيع: ................" : "Sign: .................."}</div>
              </div>
            </div>
          </div>
        </article>

        </div>

        <div class="topic-block" data-topic="5" ${selectedTopic === 5 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "4. قائمة فحص طفايات الحريق (Fire Extinguisher Checklist)" : "4. Fire Extinguisher Checklist"}</h4>
          <p class="topic-resource-desc">${isAr
            ? "نموذج فحص ميداني ثنائي اللغة (عربي / English) لطفايات الحريق يغطي 11 بنداً: التثبيت داخل الصناديق، ووضوح أماكن الطفايات، والتوزيع وفق المعيار ومتطلبات الموقع، والتعبئة الكاملة والجاهزية، ومقياس الضغط، وسهولة الوصول، ومطابقة نوع الطفاية لفئة الحريق، وعلامات الصدأ والتآكل، وسلامة الجسم، والخراطيم، وبطاقة الفحص بتاريخها. ويضم جدول جرد حسب الطابق لطفايات CO2 وDCP (العدد، سليم، غير سليم) وخانات اسم الفاحص والتوقيع والاعتماد."
            : "Bilingual (Arabic / English) site inspection form for fire extinguishers covering 11 checks: wall or box mounting, readable location marking, positioning per standard and site requirements, full charge and operability, pressure gauge, accessibility, extinguisher type vs fire class, wear and rust, shell damage, hose assemblies and the inspection tag with its date. Includes an inventory-by-level table for CO2 and DCP units (quantity, OK, not OK) plus inspector, signature and approval fields."
          }</p>
          <a class="topic-file-link" href="${encodeURI("fire-extinguisher-checklist.pdf")}" download="fire-extinguisher-checklist.pdf" target="_blank" rel="noopener noreferrer">📄 fire-extinguisher-checklist.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="6" ${selectedTopic === 6 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "5. كود NFPA 72: الإنذار والإشارة (إصدار 2022)" : "5. NFPA 72 National Fire Alarm and Signaling Code (2022)"}</h4>
          <p class="topic-resource-desc">${isAr
            ? "عرض تدريبي للتوعية المهنية من 34 شريحة موجّه للإدارة وفرق السلامة والفنيين والموظفين: الغرض والنطاق، وبنية فصول الكود، ومنظومة الإنذار، وأولويات الإشارات (إنذار، إشراف، عطل)، والتوثيق والأدوار والمسؤوليات، وأساسيات التصميم ومصادر الطاقة والدوائر والمسارات، وأجهزة البدء وأجهزة الإشعار المسموعة والمرئية، والواجهات والاتصالات الطارئة، ومحطات المراقبة، والفحص والاختبار والصيانة، والأمن السيبراني وأبرز تحديثات 2022، مع سيناريوهات ميدانية ونقاط ختامية. مادة تعليمية وليست بديلاً عن الكود الكامل؛ تُراجع القيم والاستثناءات مع الإصدار المعتمد والجهة المختصة (AHJ)."
            : "A 34-slide professional awareness deck for management, HSE teams, technicians and employees: purpose and scope, code architecture, the system ecosystem, signal priorities (alarm, supervisory, trouble), documentation and roles, design fundamentals, power supplies, circuits and pathways, initiating and notification devices, emergency interfaces and communications, supervising stations, inspection, testing and maintenance, cybersecurity and the 2022 highlights, with field scenarios and closing takeaways. An educational overview, not a replacement for the full code; check values and exceptions against the adopted edition and the authority having jurisdiction (AHJ)."
          }</p>
          <a class="topic-file-link" href="${encodeURI("nfpa72-fire-alarm-signaling-2022.pdf")}" download="nfpa72-fire-alarm-signaling-2022.pdf" target="_blank" rel="noopener noreferrer">📄 nfpa72-fire-alarm-signaling-2022.pdf</a>
        </div>

        </div>


        <div class="topic-block" data-topic="7" ${selectedTopic === 7 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "6. 100 Q For Electrical interview" : "6. 100 Q For Electrical interview"}</h4>
          <p class="topic-resource-desc">${isAr ? "100 سؤال مقابلة للمهندس الكهربائي في 12 صفحة، مقسمة إلى 10 محاور: أساسيات الكهرباء، المحركات، القواطع والحماية، المحولات، التأريض والسلامة، تشخيص الأعطال، VFD وPLC، الكابلات واللوحات، المولدات وUPS، والطاقة الشمسية." : "A 12-page set of 100 electrical interview questions across 10 topics: basics, motors, breakers and protection, transformers, earthing and safety, troubleshooting, VFD and PLC, cables and panels, generators and UPS, and solar."}</p>
          <a class="topic-file-link" href="${encodeURI("100 Q For Electrical interview.pdf")}" download="100 Q For Electrical interview.pdf" target="_blank" rel="noopener noreferrer">📄 100 Q For Electrical interview.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="9" ${selectedTopic === 9 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "8. خراطيم وصناديق الحريق" : "8. Fire Hoses & Hose Cabinets"}</h4>
          <p class="topic-resource-desc">${isAr ? "نظام الخراطيم Standpipe: أنواع المواسير الرأسية، وصندوق الحريق ومكوناته وأبعاده وتركيبه، والخرطوم ونهايته، وتصنيفات Class 1/2/3، وتوزيع الصناديق ومسافة الارتحال، واشتراطات التصميم." : "The standpipe and hose system: riser types, hose cabinet components, sizes and mounting, hose and nozzle, Class 1/2/3, cabinet distribution and travel distance, and design requirements."}</p>
          <a class="topic-file-link" href="${encodeURI("خراطيم وصناديق الحريق.pdf")}" download="خراطيم وصناديق الحريق.pdf" target="_blank" rel="noopener noreferrer">📄 خراطيم وصناديق الحريق.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="10" ${selectedTopic === 10 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "9. مخارج الهواء" : "9. Air Terminal Outlets"}</h4>
          <p class="topic-resource-desc">${isAr ? "مخارج الهواء في التكييف: الناشر المربع والدائري والجريلات، وأشهر الشركات، وعوامل اختيار المخرج، وتحديد المقاس بالمعادلة أو الكتالوج، وتوزيع المخارج بالسقف مع أمثلة." : "HVAC air terminal outlets: square and round diffusers and grilles, manufacturers, selection factors, sizing by equation or catalogue and ceiling layout with examples."}</p>
          <a class="topic-file-link" href="${encodeURI("مخارج الهواء.pdf")}" download="مخارج الهواء.pdf" target="_blank" rel="noopener noreferrer">📄 مخارج الهواء.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="11" ${selectedTopic === 11 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "10. رشاشات الحريق" : "10. Fire Sprinklers"}</h4>
          <p class="topic-resource-desc">${isAr ? "رشاشات الحريق: الوظيفة والمكونات ونظرية العمل، والحساسية الحرارية ودرجة الحرارة ومعامل K، واتجاه التركيب والحالات الخاصة، والمعلومات الواجب معرفتها عند الطلب والاستلام." : "Fire sprinklers: function, components, theory of operation, thermal sensitivity, temperature rating, K-factor, installation orientation, special cases and what to know when ordering or receiving."}</p>
          <a class="topic-file-link" href="${encodeURI("رشاشات الحريق.pdf")}" download="رشاشات الحريق.pdf" target="_blank" rel="noopener noreferrer">📄 رشاشات الحريق.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="12" ${selectedTopic === 12 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "11. محابس الزونة" : "11. Zone Control Valves (ZCV)"}</h4>
          <p class="topic-resource-desc">${isAr ? "مجموعة محابس الزونة ZCV: المكونات ومكان التركيب، ومحبس البوابة OS&Y والفراشة، وجهاز الإشراف Tamper Switch، وصمام عدم الرجوع، ومفتاح تدفق المياه، ومحبس الاختبار والتصفية، وتطبيقات الترتيب." : "Zone control valve assembly: components and location, OS&Y gate and butterfly valves, tamper switch, check valve, water flow switch, test and drain valve, pressure gauge, PRV and arrangement."}</p>
          <a class="topic-file-link" href="${encodeURI("محابس الزونة.pdf")}" download="محابس الزونة.pdf" target="_blank" rel="noopener noreferrer">📄 محابس الزونة.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="13" ${selectedTopic === 13 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "12. طفايات الحريق" : "12. Fire Extinguishers"}</h4>
          <p class="topic-resource-desc">${isAr ? "دليل طفايات الحريق: تصنيف الحرائق وأنواع الطفايات ومكوناتها وفكرة عملها، والتوزيع والتعليق وفق NFPA 10، والفحص والصيانة والاختبار الهيدروستاتيكي، وطريقة PASS." : "Fire extinguisher guide: fire classification, extinguisher types, components and operation, placement and mounting per NFPA 10, inspection, maintenance, hydrostatic test and the PASS method."}</p>
          <a class="topic-file-link" href="./${encodeURI("طفايات الحريق.pdf")}" target="_blank" rel="noopener noreferrer">📄 فتح طفايات الحريق.pdf</a>
<a class="topic-file-link" href="./${encodeURI("انواع طفايات الحريق.pdf")}" target="_blank" rel="noopener noreferrer">📄 انواع طفايات الحريق.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="14" ${selectedTopic === 14 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "13. إطفاء ب اف ام ٢٠٠" : "13. FM200 Fire Suppression"}</h4>
          <p class="topic-resource-desc">${isAr ? "نظام الإطفاء بغاز FM200: خواص الغاز، والمكونات، والأسطوانة، وطريقة العمل، وتصميم النظام وحساب الكمية بمعامل الغمر وبالمعادلة، ومثال تطبيقي، ومقارنة مع CO2." : "FM200 clean agent system: agent properties, components, cylinder, operation, design and quantity calculation by flooding factor and formula, a worked example and a comparison with CO2."}</p>
          <a class="topic-file-link" href="${encodeURI("إطفاء ب اف ام ٢٠٠.pdf")}" download="إطفاء ب اف ام ٢٠٠.pdf" target="_blank" rel="noopener noreferrer">📄 إطفاء ب اف ام ٢٠٠.pdf</a>
<a class="topic-file-link" href="./${encodeURI("أنظمة_الإطفاء_بالغاز_النظيف_FM-200.pdf")}" target="_blank" rel="noopener noreferrer">📄 أنظمة_الإطفاء_بالغاز_النظيف_FM-200.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="15" ${selectedTopic === 15 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "14. إطفاء بالغاز" : "14. Gas Fire Suppression (CO2)"}</h4>
          <p class="topic-resource-desc">${isAr ? "أنظمة الإطفاء التلقائي بالغازات وبخاصة CO2: المقدمة والخواص، والضغط المنخفض والعالي، والمكونات والأسطوانات والمواسير والفوهات، والتصميم وحساب الكمية والتسرب، وإرشادات السلامة والصيانة." : "Automatic gas suppression with a focus on CO2: introduction and properties, low and high pressure, components, cylinders, piping and nozzles, design, quantity and leakage calculation, safety and maintenance."}</p>
          <a class="topic-file-link" href="${encodeURI("إطفاء بالغاز.pdf")}" download="إطفاء بالغاز.pdf" target="_blank" rel="noopener noreferrer">📄 إطفاء بالغاز.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="16" ${selectedTopic === 16 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "15. المياة المثلجة" : "15. Chilled Water Systems"}</h4>
          <p class="topic-resource-desc">${isAr ? "نظام المياه المثلجة للتكييف المركزي: المقارنة مع DX، والمكونات والشيلر، وتصميم شبكة المواسير وتحديد الأقطار، وحساب الفقد في الضغط، وطرق التحكم في التدفق (Direct/Reverse Return وصمامات 2-way و3-way وPICV)." : "Central chilled water system: comparison with DX, components and chillers, piping design and sizing, pressure drop calculation and flow control methods (direct/reverse return, 2-way and 3-way valves, PICV)."}</p>
          <a class="topic-file-link" href="${encodeURI("المياة المثلجة.pdf")}" download="المياة المثلجة.pdf" target="_blank" rel="noopener noreferrer">📄 المياة المثلجة.pdf</a>
        </div>

        </div>


        <div class="topic-block" data-topic="17" ${selectedTopic === 17 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "16. مهام مهندس التشغيل والصيانة" : "16. O&M Engineer Duties"}</h4>
          <p class="topic-resource-desc">${isAr ? "دليل شامل لمهام مهندس التوزيع: المفاهيم الأساسية ومكونات الشبكة (الموزع، RMU، المحولات الجافة والزيتية)، خطوات دراسة واستلام المشاريع (Snag list)، اختبارات FAT/SAT، التشغيل وتوصيل العملاء وفق القواعد الذهبية للعمل الآمن LOTO، وأنواع الصيانة الوقائية والتنبؤية والتصحيحية والملاحق الفنية." : "Comprehensive guide to distribution engineer duties: network components (switchgear, RMU, dry/oil transformers), project handover and snag lists, FAT/SAT testing, safe switching and LOTO golden rules, preventive/predictive/corrective maintenance and technical appendices."}</p>
          <a class="topic-file-link" href="./${encodeURI("مهام مهندس التشغيل والصيانة.pdf")}" target="_blank" rel="noopener noreferrer">📄 مهام مهندس التشغيل والصيانة.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="18" ${selectedTopic === 18 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "17. شبكة الجهد المتوسط" : "17. Medium Voltage Network"}</h4>
          <p class="topic-resource-desc">${isAr ? "شرح متكامل لشبكة الجهد المتوسط: خلايا MV Switchgear، وحدات الربط الحلقي RMU وتشكيلاتها المختلفة، القواطع (Vacuum/SF6)، كابلات IEC 60502-2، قضبان التوزيع، أنظمة SCADA والحماية، طرق التغذية (Radial/Loop/Mesh)، ومراحل التصميم والتشغيل والصيانة والسلامة." : "Complete overview of Medium Voltage networks: MV switchgear, RMU configurations, Vacuum/SF6 breakers, IEC 60502-2 cables, busbars, SCADA and protection schemes, Radial/Loop/Mesh topologies, design stages, operation, maintenance and safety."}</p>
          <a class="topic-file-link" href="./${encodeURI("شبكة الجهد المتوسط Medium Voltage Network.pdf")}" target="_blank" rel="noopener noreferrer">📄 شبكة الجهد المتوسط Medium Voltage Network.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="19" ${selectedTopic === 19 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "18. دليل مهندس التوزيع المتدرب (PDP)" : "18. PDP Distribution Engineer's Reference"}</h4>
          <p class="topic-resource-desc">${isAr ? "مرجع الشركة السعودية للكهرباء (أكثر من 100 سؤال وإجابة): نبذة عن التوليد والنقل، مهام العمليات والصيانة والعدادات، حماية المنظومة الكهربائية (CT/VT والمرحلات والفيوزات)، التخطيط والإنشاءات، إجراءات إيصال الخدمة، دراسة حالة ودليل السلامة." : "Saudi Electricity Company reference (100+ Q&A): generation & transmission overview, operations, maintenance & metering, protection (CT/VT, relays, fuses, reclosers), planning & construction, service connection procedures, case study and safety guide."}</p>
          <a class="topic-file-link" href="./${encodeURI("دليل مهندس التوزيع المتدرب PDP.pdf")}" target="_blank" rel="noopener noreferrer">📄 دليل مهندس التوزيع المتدرب PDP.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="20" ${selectedTopic === 20 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "19. دليل مبسط لشبكات التوزيع الكهربائية" : "19. Simplified Electrical Distribution Guide"}</h4>
          <p class="topic-resource-desc">${isAr ? "دليل مبسط من الشركة السعودية للكهرباء: المصطلحات، السياسات العامة، مستويات الجهود، التخطيط الإشعاعي والحلقي، عناصر الشبكات الهوائية والأرضية، محطات التوزيع، العدادات، متطلبات السلامة (5-STAR)، وملحق إجراءات الكشفية على جاهزية موقع عداد المشترك." : "Simplified SEC guide covering terminology, policies, voltage levels, radial/loop planning, overhead and underground assets, distribution substations, metering, 5-STAR safety requirements, and the meter site readiness inspection annex."}</p>
          <a class="topic-file-link" href="./${encodeURI("دليل مبسط لشبكات التوزيع الكهربائية.pdf")}" target="_blank" rel="noopener noreferrer">📄 دليل مبسط لشبكات التوزيع الكهربائية.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="21" ${selectedTopic === 21 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "20. المضخات الطاردة المركزية" : "20. Centrifugal Pumps"}</h4>
          <p class="topic-resource-desc">${isAr ? "مرجع عملي في 28 محوراً (سؤال وجواب): تصنيف المضخات، أنواع Impellers، التحضير، التوصيل على التوالي والتوازي، منحنيات الأداء وBEP، قوانين التشابه، المطرقة المائية، NPSH والتكهف، طرق التحكم في التدفق، مضخات الإزاحة الموجبة، الميكانيكال سيل والحشو والمفاقيد." : "Practical 28-topic Q&A reference: pump classification, impeller types, priming, series/parallel operation, pump/system curves & BEP, affinity laws, water hammer, NPSH & cavitation, flow control methods, positive displacement pumps, mechanical seals/packing and losses."}</p>
          <a class="topic-file-link" href="./${encodeURI("المضخات الطاردة المركزية Centrifugal Pumps.pdf")}" target="_blank" rel="noopener noreferrer">📄 المضخات الطاردة المركزية Centrifugal Pumps.pdf</a>
        </div>

        </div>

        <div class="topic-block" data-topic="22" ${selectedTopic === 22 ? "" : "hidden"}>
        <div class="topic-resource-card">
          <h4 class="topic-resource-title">${isAr ? "21. أعمال قسم اختبارات التشغيل والصيانة" : "21. O&M Testing Department Works"}</h4>
          <p class="topic-resource-desc">${isAr ? "دليل إدارة عمليات شبكة التوزيع الرئيسية: كابلات القدرة وتحديد الأعطال (Pulse Echo/Bridge/Surge)، كابلات 33kV والدليلية، اختبارات القضبان والمفاتيح والعدادات، اختبارات المحولات (Vector Group, TTR, Tan Delta, NER)، وملحق سيارة الاختبارات (TDR, ARM, SURGE, VLF/DC Burn)." : "SEC testing manual: power cable fault location (Pulse Echo/Bridge/Surge), 33kV & pilot cables, busbar/switchgear/meter tests, transformer testing (Vector Group, TTR, Tan Delta, NER), and the test van annex (TDR, ARM, SURGE, VLF/DC Burn)."}</p>
          <a class="topic-file-link" href="./${encodeURI("أعمال قسم اختبارات التشغيل والصيانة.pdf")}" target="_blank" rel="noopener noreferrer">📄 أعمال قسم اختبارات التشغيل والصيانة.pdf</a>
        </div>

        </div>
      <div class="topic-block" data-topic="23" ${selectedTopic === 23 ? "" : "hidden"}><div class="topic-resource-card"><h4 class="topic-resource-title">0. ${isAr ? "مفاتيح التحويل الأوتوماتيكي ATS" : "Automatic Transfer Switches"}</h4><p class="topic-resource-desc">${isAr ? "الأنواع والاختيار والتحجيم وتسلسل العمل والاختبار." : "Automatic Transfer Switches"}</p><a class="topic-file-link" href="./${encodeURI("مفاتيح_التحويل_الأوتوماتيكي_ATS.pdf")}" target="_blank" rel="noopener noreferrer">📄 مفاتيح_التحويل_الأوتوماتيكي_ATS.pdf</a></div></div>
<div class="topic-block" data-topic="24" ${selectedTopic === 24 ? "" : "hidden"}><div class="topic-resource-card"><h4 class="topic-resource-title">0. ${isAr ? "اختيار مقطع الكابل" : "Cable Sizing"}</h4><p class="topic-resource-desc">${isAr ? "التيار وهبوط الجهد وتيار القصر ومعاملات التصحيح." : "Cable Sizing"}</p><a class="topic-file-link" href="./${encodeURI("اختيار_مقطع_الكابل.pdf")}" target="_blank" rel="noopener noreferrer">📄 اختيار_مقطع_الكابل.pdf</a></div></div>
<div class="topic-block" data-topic="25" ${selectedTopic === 25 ? "" : "hidden"}><div class="topic-resource-card"><h4 class="topic-resource-title">0. ${isAr ? "أنظمة التأريض الكهربائي" : "Electrical Earthing Systems"}</h4><p class="topic-resource-desc">${isAr ? "الأنواع والحساب والقياس في الموقع." : "Electrical Earthing Systems"}</p><a class="topic-file-link" href="./${encodeURI("أنظمة_التأريض_الكهربائي.pdf")}" target="_blank" rel="noopener noreferrer">📄 أنظمة_التأريض_الكهربائي.pdf</a></div></div>
<div class="topic-block" data-topic="26" ${selectedTopic === 26 ? "" : "hidden"}><div class="topic-resource-card"><h4 class="topic-resource-title">0. ${isAr ? "الموزع الرئيسي للجهد المتوسط RMU" : "MV Ring Main Unit"}</h4><p class="topic-resource-desc">${isAr ? "المكونات وقراءة الدوائر ومبادئ التشغيل الآمن." : "MV Ring Main Unit"}</p><a class="topic-file-link" href="./${encodeURI("الموزع_الرئيسي_للجهد_المتوسط_RMU.pdf")}" target="_blank" rel="noopener noreferrer">📄 الموزع_الرئيسي_للجهد_المتوسط_RMU.pdf</a></div></div>
<div class="topic-block" data-topic="27" ${selectedTopic === 27 ? "" : "hidden"}><div class="topic-resource-card"><h4 class="topic-resource-title">0. ${isAr ? "طلمبات الحريق" : "Fire Pumps"}</h4><p class="topic-resource-desc">${isAr ? "المكونات والاختبار والتشغيل وفق NFPA 20 و25." : "Fire Pumps"}</p><a class="topic-file-link" href="./${encodeURI("طلمبات_الحريق.pdf")}" target="_blank" rel="noopener noreferrer">📄 طلمبات_الحريق.pdf</a></div></div>
<div class="topic-block" data-topic="28" ${selectedTopic === 28 ? "" : "hidden"}><div class="topic-resource-card"><h4 class="topic-resource-title">0. ${isAr ? "حساب بطاريات أنظمة إنذار الحريق" : "Fire Alarm Battery Calculation"}</h4><p class="topic-resource-desc">${isAr ? "حساب السعة خطوة بخطوة وفق NFPA 72." : "Fire Alarm Battery Calculation"}</p><a class="topic-file-link" href="./${encodeURI("حساب_بطاريات_أنظمة_إنذار_الحريق.pdf")}" target="_blank" rel="noopener noreferrer">📄 حساب_بطاريات_أنظمة_إنذار_الحريق.pdf</a></div></div>
<div class="topic-block" data-topic="29" ${selectedTopic === 29 ? "" : "hidden"}><div class="topic-resource-card"><h4 class="topic-resource-title">0. ${isAr ? "أنظمة UPS: الأنواع والتصميم والبطاريات" : "UPS Systems: Types, Design & Batteries"}</h4><p class="topic-resource-desc">${isAr ? "ملفان: الأنواع والحساب، وتصميم UPS بمثال محلول." : "UPS Systems: Types, Design & Batteries"}</p><a class="topic-file-link" href="./${encodeURI("أنظمة_UPS_-_الأنواع_والحساب_والبطاريات.pdf")}" target="_blank" rel="noopener noreferrer">📄 أنظمة_UPS_-_الأنواع_والحساب_والبطاريات.pdf</a><a class="topic-file-link" href="./${encodeURI("تصميم_UPS_خطوة_بخطوة.pdf")}" target="_blank" rel="noopener noreferrer">📄 تصميم_UPS_خطوة_بخطوة.pdf</a></div></div>
<div class="topic-block" data-topic="30" ${selectedTopic === 30 ? "" : "hidden"}><div class="topic-resource-card"><h4 class="topic-resource-title">0. ${isAr ? "حساب القاطع والكابل وهبوط الجهد وتيار القصر" : "Breaker, Cable, Voltage Drop & Short-Circuit"}</h4><p class="topic-resource-desc">${isAr ? "مثال تصميمي محلول لشبكة جهد منخفض." : "Breaker, Cable, Voltage Drop & Short-Circuit"}</p><a class="topic-file-link" href="./${encodeURI("حساب_القاطع_ومقطع_الكابل_وهبوط_الجهد_وتيار_القصر.pdf")}" target="_blank" rel="noopener noreferrer">📄 حساب_القاطع_ومقطع_الكابل_وهبوط_الجهد_وتيار_القصر.pdf</a></div></div>
<div class="topic-block" data-topic="31" ${selectedTopic === 31 ? "" : "hidden"}><div class="workshop-card" id="workshopCard"></div></div>
`;
      if (!topicOrder.length) topicsGridHtml(isAr);
listEl.querySelectorAll(".topic-block").forEach(b => {
  const t = b.querySelector(".topic-resource-title"), i = topicOrder.indexOf(Number(b.dataset.topic));
  if (t && i >= 0) t.textContent = t.textContent.replace(/^\s*\d+\./, (i + 1) + ".");
});
renderWorkshop();
pmRestore();
pmUpdateProgress();
listEl.oninput = listEl.onchange = (e) => {
        if (e.target && e.target.closest && e.target.closest("#mepChecklistPrintable")) pmCollect();
      };
    }

    window.selectMepSystem = function(code) {
      selectedMepSystem = code;
      const so = MEP_PM_SYSTEMS.find(x => x.code === code);
      if (so && !so.periods[selectedMepPeriod]) selectedMepPeriod = Object.keys(so.periods)[0];
      renderImportantTopics();
    };

    window.selectMepPeriod = function(period) {
      selectedMepPeriod = period;
      renderImportantTopics();
    };

    window.downloadWorkshopPDF = function() {
      const pdfContent = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj
4 0 obj << /Length 178 >> stream
BT /F1 16 Tf 50 720 Td (Sigma FM Academy - Engineering Workshop 1) Tj 0 -28 Td /F1 12 Tf (Integrated Solar PV Systems for Facilities Management) Tj 0 -22 Td (Sizing, Protection & Preventive Maintenance) Tj ET
endstream endobj
5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000229 00000 n 
0000000459 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
527
%%EOF`;
      const blob = new Blob([pdfContent], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Sigma-FM-Solar-Workshop-1.pdf";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    function renderStaticLabels() {
      const isAr = currentLang === "ar";
      document.documentElement.lang = isAr ? "ar" : "en";
      document.documentElement.dir = isAr ? "rtl" : "ltr";

      document.getElementById("brandTitle").textContent = isAr ? "سيجما لإدارة المرافق" : "Sigma FM";
      document.getElementById("langToggle").textContent = isAr ? "EN" : "AR";
      document.getElementById("salawatText").textContent = isAr ? "صلِّ على النبي وذكّر غيرك" : "Send blessings upon the Prophet";
      document.getElementById("salawatShort").textContent = isAr ? "ﷺ" : "PBUH";
      document.getElementById("ytChannelName").textContent = isAr ? "قناة معجزة القرآن الكريم" : "Miracle of the Holy Quran";
      document.getElementById("ytSigmaName").textContent = isAr ? "سيجما" : "Sigma";
      document.getElementById("footerYt").textContent = isAr ? "▶ قناة سيجما لإدارة المرافق على يوتيوب" : "▶ Sigma FM Academy on YouTube";

      document.getElementById("heroKicker").textContent = isAr ? "سيجما • أكاديمية إدارة المرافق والهندسة" : "SIGMA • FACILITIES MANAGEMENT ACADEMY";
      document.getElementById("heroMainTitle").textContent = isAr ? "ارتقِ بمهاراتك الهندسية… وأدر مرافقك بثقة" : "Build Engineering Skills. Lead Facilities with Confidence.";
      document.getElementById("heroDesc").textContent = isAr
        ? "من المعرفة الهندسية إلى التميز التشغيلي — تعلّم، احسب، وطبّق من خلال مسارات تدريبية وأدوات عملية متخصصة."
        : "From engineering knowledge to operational excellence — learn, calculate and apply with focused training paths and practical tools.";
      document.getElementById("heroProof1").textContent = isAr ? "🎓 16 مساراً تدريبياً" : "🎓 16 Learning Paths";
      document.getElementById("heroProof2").textContent = isAr ? "🧮 27 حاسبة هندسية" : "🧮 27 Engineering Calculators";
      setVideoLabels(isAr);
      document.getElementById("heroProof3").textContent = isAr ? "🛠️ تطبيقات ومراجع عملية" : "🛠️ Practical Guides & References";
      const setNav = (id, icon, arLabel, enLabel, arSub, enSub) => {
        const el = document.getElementById(id);
        el.innerHTML = `<span class="nav-icon">${icon}</span><span class="nav-label">${isAr ? arLabel : enLabel}</span><span class="nav-sub">${isAr ? arSub : enSub}</span>`;
      };
      setNav("navBtnHard","⚙️","الخدمات الصلبة","Hard Services","أنظمة MEP والبنية التحتية","MEP & Infrastructure Systems");
      setNav("navBtnSoft","🏢","الخدمات الناعمة","Soft Services","تشغيل المباني وتجربة المستخدم","Building Operations & Experience");
      setNav("navBtnCourses","🎓","الدورات التدريبية","Training Courses","مسارات تعلم منظمة","Structured Learning Paths");
      setNav("navBtnCalcs","🧮","الحاسبات الهندسية","Engineering Calculators","معادلات ونتائج تطبيقية","Formulas & Practical Results");
      setNav("navBtnWorkshop","☀️","الورشة الهندسية","Engineering Workshop","تطبيقات ومشروعات عملية","Applied Projects & Practice");
      setNav("navBtnTopics","📌","الموضوعات المهمة","Key Topics","مراجع وأدلة فنية","Technical Guides & References");
      document.getElementById("hardBannerDesc").textContent = isAr ? "منظومات المبنى الحيوية: كهرباء، تكييف، مياه، حريق وصيانة." : "Critical building systems: power, HVAC, water, fire protection and maintenance.";
      document.getElementById("softBannerDesc").textContent = isAr ? "خدمات النظافة والأمن والضيافة وإدارة تجربة شاغلي المبنى." : "Cleaning, security, hospitality and occupant experience services.";
      document.getElementById("coursesBannerDesc").textContent = isAr ? "مسارات تعليمية منظمة من الأساسيات إلى التطبيق والاحتراف." : "Structured learning paths from fundamentals to practical expertise.";
      document.getElementById("calcBannerDesc").textContent = isAr ? "أدوات حسابية تساعدك على اتخاذ قرارات تصميم وتشغيل أدق." : "Practical tools for more accurate design and operational decisions.";
      document.getElementById("resourcesBannerDesc").textContent = isAr ? "ورش تطبيقية ومراجع هندسية تدعم التنفيذ والتشغيل." : "Applied workshops and technical references for project delivery and operations.";
      document.getElementById("topicsVisualTitle").textContent = isAr ? "المعرفة الفنية في متناول يدك" : "Technical Knowledge, Ready to Use";
      document.getElementById("topicsVisualDesc").textContent = isAr ? "مراجع مختارة وملفات عملية تساعدك على مراجعة المواصفات وفهم الرسومات وتحسين جودة التنفيذ." : "Curated references and practical files to review standards, read drawings and improve execution quality.";

      document.getElementById("hardTitle").textContent = isAr ? "⚙️ الخدمات الصلبة" : "⚙️ Hard Services";
      document.getElementById("hardBadge").textContent = "1 – 7";
      document.getElementById("hardTopicsHeading").textContent = isAr ? "أقسام الخدمات الصلبة (7 مواضيع):" : "Hard Services Topics (7 Topics):";

      document.getElementById("softTitle").textContent = isAr ? "🏢 الخدمات الناعمة" : "🏢 Soft Services";
      document.getElementById("softBadge").textContent = "8 – 14";
      document.getElementById("softTopicsHeading").textContent = isAr ? "أقسام الخدمات الناعمة (7 مواضيع):" : "Soft Services Topics (7 Topics):";

      document.getElementById("coursesMainTitle").textContent = isAr ? "🎓 الدورات التدريبية" : "🎓 Training Courses";
      document.getElementById("coursesBadge").textContent = isAr ? "15 دورة" : "15 Courses";
      document.getElementById("coursesGroup1Title").textContent = isAr ? "الخدمات الصلبة (الموديولات 1 إلى 7)" : "Hard Services (Modules 1 to 7)";
      document.getElementById("coursesGroup2Title").textContent = isAr ? "الخدمات الناعمة (الموديولات 8 إلى 14)" : "Soft Services (Modules 8 to 14)";
      document.getElementById("coursesGroup3Title").textContent = isAr ? "الوحدات التكاملية لجميع الخدمات (الموديول 15)" : "Integrated Units for All Services (Module 15)";

      document.getElementById("calcSectionTitle").textContent = isAr ? "🧮 الحاسبات الهندسية" : "🧮 Engineering Calculators";
      document.getElementById("calcCountBadge").textContent = isAr ? "27 حاسبة هندسية" : "27 Calculators";
      document.getElementById("calcCtaTitle").textContent = isAr ? "حاسبات هندسية شاملة بالمعادلات والأمثلة والأسئلة الشائعة" : "Complete Calculators with Formulas, Examples & FAQs";
      document.getElementById("calcCtaSub").textContent = isAr ? "اختر أي بطاقة حاسبة لحساب القيم وعرض المعادلة والرسم التوضيحي والمثال والأسئلة الشائعة." : "Select any calculator below to compute values and inspect formulas, examples & FAQs.";
      document.getElementById("calcBtnLabel").textContent = isAr ? "الحاسبات" : "Calculators";
      document.getElementById("calcBtnTotal").textContent = isAr ? "إجمالي: 27 حاسبة" : "Total: 27";
      document.getElementById("calcSelectLabel").textContent = isAr ? "اختر الحاسبة:" : "Select Calculator:";
      document.getElementById("allCalcsHeading").textContent = isAr ? "جميع الحاسبات الهندسية (27 حاسبة):" : "All Engineering Calculators (27):";

      document.getElementById("workshopTitle").textContent = isAr ? "📚 الموارد" : "📚 Resources";
      document.getElementById("workshopBadge").textContent = isAr ? "الموضوعات المهمة (29)" : "Important Topics (29)";
      document.getElementById("resTabWorkshop").textContent = isAr ? "☀️ الورشة الهندسية (1)" : "☀️ Engineering Workshop (1)";
      document.getElementById("resTabTopics").textContent = isAr ? "📌 الموضوعات المهمة (29)" : "📌 Important Topics (29)";

      document.getElementById("footerText").textContent = isAr
        ? "سيجما لإدارة المرافق — جميع الحقوق محفوظة © 2026 | إعداد م.شريف مصطفي مهندس كهرباء | PMP | SCE Member"
        : "Sigma Facilities Management — All Rights Reserved © 2026 | Prepared by Eng. Sherif Mostafa, Electrical Engineer | PMP | SCE Member";

      document.getElementById("bCoursesTxt").textContent = isAr ? "الدورات" : "Courses";
      document.getElementById("bHardTxt").textContent = isAr ? "الخدمات" : "Services";
      document.getElementById("bWorkshopTxt").textContent = isAr ? "الموارد" : "Resources";
      document.getElementById("bWorkshopSub").textContent = isAr ? "29 موضوعاً" : "29 Topics";
      document.getElementById("bCalcsTxt").textContent = isAr ? "الحاسبات" : "Calculators";
      document.getElementById("bCalcsSub").textContent = isAr ? "27 حاسبة" : "27 Calcs";
    }

    function setVideoLabels(isAr) {
      const nav = document.getElementById("navBtnVideos");
      if (nav) nav.innerHTML = `<span class="nav-icon">🎬</span><span class="nav-label">${isAr ? "مكتبة الفيديوهات" : "Video Library"}</span><span class="nav-sub">${isAr ? "43 فيديو مرتبطة بالدروس" : "43 Videos Linked to Lessons"}</span>`;
      const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      set("videosSectionTitle", isAr ? "🎬 مكتبة الفيديوهات التعليمية" : "🎬 Educational Video Library");
      set("videosBannerDesc", isAr ? "43 فيديو شرح مرتبطة مباشرة بدروس الدورات في الكهرباء والتكييف والحريق والسباكة والمصاعد والأنظمة الذكية." : "43 explainer videos linked directly to course lessons in electrical, HVAC, fire, plumbing, elevators and smart systems.");
      set("bVideosTxt", isAr ? "الفيديوهات" : "Videos");
      set("bVideosSub", isAr ? "43 فيديو" : "43 Videos");
    }

    function renderAll() {
      renderStaticLabels();
      renderOverviewCards("hard", "hardOverviewGrid");
      renderOverviewCards("soft", "softOverviewGrid");
      renderCourses();
      if (user && window.sigmaFmElevatorUnlocked) unlockProtectedModuleImages();
      if (window.renderVideos) window.renderVideos();
      renderCalculatorDetail();
      renderWorkshop();
      renderImportantTopics();
      switchResourceTab(activeResourceTab);
    }

    document.querySelectorAll(".theme-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-theme-val");
        document.documentElement.setAttribute("data-theme", val);
        document.querySelectorAll(".theme-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    document.getElementById("langToggle").addEventListener("click", () => {
      currentLang = currentLang === "ar" ? "en" : "ar";
      renderAll();
    });

    document.getElementById("calcSelect").addEventListener("change", (e) => {
      selectCalc(e.target.value);
    });

    document.getElementById("jumpCalcBtn").addEventListener("click", () => {
      document.getElementById("calculators-section").scrollIntoView({ behavior: "smooth" });
    });

    // ===== Page-contents navigation: reliable smooth jump + active highlight + back-to-top =====
    (function initPageNav() {
      document.addEventListener("click", (e) => {
        const a = e.target.closest && e.target.closest('a[href^="#"]');
        if (!a) return;
        const hash = a.getAttribute("href");
        const target = hash.length > 1 ? document.getElementById(hash.slice(1)) : null;
        if (!target) return;
        e.preventDefault();
        setTimeout(() => {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          try { history.replaceState(null, "", hash); } catch (err) { /* file:// or sandboxed */ }
        }, 60);
      });

      const items = Array.from(document.querySelectorAll(".bottom-item[href^='#']"));
      const sections = items.map(i => document.getElementById(i.getAttribute("href").slice(1))).filter(Boolean);
      const topBtn = document.getElementById("toTopBtn");
      let ticking = false;
      const update = () => {
        ticking = false;
        const probe = window.innerHeight * 0.35;
        let current = null;
        sections.forEach(s => { const r = s.getBoundingClientRect(); if (r.top <= probe && r.bottom > probe) current = s.id; });
        items.forEach(i => i.classList.toggle("active", i.getAttribute("href").slice(1) === current));
        if (topBtn) topBtn.classList.toggle("show", window.scrollY > 600);
      };
      window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
      update();
    })();

    renderAll();

    // إغلاق النوافذ المنبثقة بمفتاح Escape
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      document.getElementById("diagramLightbox").classList.remove("open");
      if (document.getElementById("videoPlayerModal").classList.contains("open") && window.closeVideoModal) window.closeVideoModal(e, true);
    });
  