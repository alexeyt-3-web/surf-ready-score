/* Меню сайта по кнопке ☰ рядом с иконкой профиля.
   Один список разделов на все страницы: новый раздел добавляется только здесь, в ITEMS.
   Ссылки считаются от папки этого файла, поэтому работают с любой страницы. */
(function () {
  var me = document.querySelectorAll("a.essme, a.me");
  if (!me.length) return;
  var base = new URL(".", (document.currentScript && document.currentScript.src) || location.href).href;
  var TG = "https://t.me/alexeyt3";
  var ITEMS = [
    { group: "Начать" },
    { t: "Главная", u: "home/" },
    { t: "Surf-Ready Score", d: "самопроверка готовности", u: "srs/" },
    { t: "Планировщик трипа", d: "план тренировок под дату вылета", u: "trips-planner/" },
    { group: "Программы" },
    { t: "Модуль 1 · Общая физическая база", u: "module-1/" },
    { t: "Модуль 2 · Гребля", u: "module-2/" },
    { t: "Модуль 3 · Тейк-оф", u: "module-3/" },
    { t: "Модуль 4 · Баланс и реактивность", u: "module-4/" },
    { t: "Библиотека упражнений", u: "library/" },
    { group: "Ты" },
    { t: "Первая волна", d: "бета-тест: шаги и условия", u: "beta/", beta: true },
    { t: "Мой кабинет", d: "результаты, ключ, отзыв", u: "cabinet/" },
    { t: "Сохранить ключ", d: "перенос данных на другое устройство", u: "cabinet/#save" },
    { t: "Данные и приватность", u: "privacy/" },
    { t: "Написать Алексу", d: "Telegram", ext: TG }
  ];
  var here = location.pathname.replace(/index\.html$/, "");

  var css = document.createElement("style");
  css.textContent =
    ".essacts{display:flex;align-items:center;gap:8px;margin-left:auto;flex:none}.essacts>a.me{margin-left:0!important}" +
    ".essmenu{appearance:none;padding:0;cursor:pointer;border-radius:50%;border:1.5px solid #17302A;background:transparent;color:#17302A;display:grid;place-items:center;flex:none}" +
    ".essmenu:hover{background:#D2EDE0}.essmenu:focus-visible{outline:2px solid #17302A;outline-offset:3px}" +
    "#essnav{margin:0 0 0 auto;padding:0;border:0;width:min(360px,100vw);max-width:100vw;height:100dvh;max-height:100dvh;background:#FBF9F0;color:#17302A;box-shadow:-12px 0 40px rgba(23,48,42,.18);overflow:auto;font:500 16px/1.4 Onest,system-ui,sans-serif}" +
    "#essnav::backdrop{background:rgba(23,48,42,.4)}" +
    "#essnav .nh{position:sticky;top:0;background:#FBF9F0;display:flex;align-items:center;justify-content:space-between;padding:max(14px,env(safe-area-inset-top)) 20px 10px}" +
    "#essnav .nh img{height:18px;width:auto;display:block}" +
    "#essnav .nx{appearance:none;width:40px;height:40px;border-radius:50%;border:1.5px solid #17302A;background:transparent;color:#17302A;font:400 22px/1 system-ui;cursor:pointer}" +
    "#essnav nav{padding:4px 12px max(28px,env(safe-area-inset-bottom))}" +
    "#essnav .ng{margin:18px 8px 6px;font:600 12px/1 Manrope,system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#566B63}" +
    "#essnav a{display:block;padding:11px 8px;border-radius:12px;color:#17302A;text-decoration:none;font:700 16px/1.3 Manrope,system-ui,sans-serif}" +
    "#essnav a small{display:block;margin-top:2px;font:500 13.5px/1.3 Onest,system-ui,sans-serif;color:#566B63}" +
    "#essnav a:hover{background:#EEF3EC}#essnav a[aria-current=page]{background:#D2EDE0}" +
    "#essnav a:focus-visible{outline:2px solid #17302A;outline-offset:-2px}";
  document.head.appendChild(css);

  var dlg = document.createElement("dialog");
  dlg.id = "essnav";
  dlg.setAttribute("aria-label", "Меню сайта");
  var h = '<div class="nh"><img src="' + base + 'logo/logo-line.svg" alt="eat sleep surf"><button type="button" class="nx" aria-label="Закрыть меню">×</button></div><nav>';
  ITEMS.forEach(function (it) {
    if (it.beta && !window.ESS_BETA) return;
    if (it.group) { h += '<div class="ng">' + it.group + "</div>"; return; }
    var href = it.ext || base + it.u;
    var cur = !it.ext && !/#/.test(it.u) && new URL(href).pathname === here;
    h += '<a href="' + href + '"' + (it.ext ? ' target="_blank" rel="noopener"' : "") + (cur ? ' aria-current="page"' : "") + ">" + it.t + (it.d ? "<small>" + it.d + "</small>" : "") + "</a>";
  });
  dlg.innerHTML = h + "</nav>";
  document.body.appendChild(dlg);
  function close() { dlg.close(); }
  dlg.querySelector(".nx").onclick = close;
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg) close();
    else if (e.target.closest && e.target.closest("nav a")) close();  /* ссылка на эту же страницу (#save) не перезагружает её */
  });

  var ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4.5 7.5h15M4.5 12h15M4.5 16.5h15"/></svg>';
  Array.prototype.forEach.call(me, function (a) {
    var box = document.createElement("span"); box.className = "essacts";
    a.parentNode.insertBefore(box, a);
    var b = document.createElement("button");
    b.type = "button"; b.className = "essmenu"; b.innerHTML = ICON;
    b.setAttribute("aria-label", "Меню"); b.setAttribute("aria-haspopup", "dialog"); b.title = "Меню";
    var size = Math.round(parseFloat(getComputedStyle(a).width)) || 40;
    b.style.width = b.style.height = size + "px";
    box.appendChild(b); box.appendChild(a);
    b.onclick = function () {
      if (typeof dlg.showModal === "function") dlg.showModal(); else location.href = base + "home/";
    };
  });
})();
