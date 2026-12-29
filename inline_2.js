
  (() => {
    // ▼▼ اكتب بياناتك هنا ▼▼
    const SITE = {
      whatsapp: "",  // رقمك مع مفتاح الدولة بدون + أو أصفار، مثال: 9665XXXXXXXX
      email: "",     // بريدك
      adminUrl: ""   // رابط تعديل الصفحة في الاستضافة (مثل صفحة التعديل في GitHub)
    };
    const $ = (id) => document.getElementById(id);
    const t = (ar, en) => document.documentElement.lang === "en" ? en : ar;
    const notReady = () => alert(t("هذه الخدمة غير مفعّلة بعد", "This service is not set up yet"));
    const open = (url) => window.open(url, "_blank", "noopener");
    const send = (text) => {
      if (SITE.whatsapp) open("https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text));
      else if (SITE.email) location.href = "mailto:" + SITE.email + "?body=" + encodeURIComponent(text);
      else notReady();
    };
    const label = () => {
    };
    label();
    new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });
    $("contactBtn").onclick = () => send(t("السلام عليكم، أود التواصل مع إدارة الصفحة", "Hello, I would like to contact the page admin"));
    $("adminBtn").onclick = () => SITE.adminUrl ? open(SITE.adminUrl) : notReady();
  })();
  