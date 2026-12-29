
  (function () {
    const d = document.getElementById("courseOutline"), body = document.getElementById("courseOutlineBody");
    d.addEventListener("toggle", () => {
      if (!d.open) return;
      const ar = currentLang === "ar", esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
      body.innerHTML = MODULES.map((m) => "<details><summary>" + esc(ar ? m.titleAr : m.titleEn) + "</summary><ol>" +
        m.lessons.map((l) => "<li>" + esc(ar ? l.ar : l.en) + "</li>").join("") + "</ol></details>").join("");
    });
  })();
  