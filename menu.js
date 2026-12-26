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
    { t: "Мой кабинет", d: "результаты, ключ, отзыв", u: "cabinet/" },
    { t: "Сохранить ключ", d: "перенос данных на другое устройство", u: "cabinet/#save" },
    { t: "Данные и приватность", u: "privacy/" },
    { t: "Написать Алексу", d: "Telegram", ext: TG }
  ];
  try { if (localStorage.getItem("ess-alpha") === "2") ITEMS.splice(ITEMS.length - 2, 0, { t: "Зал · альфа", d: "журнал Gym Edition, только для автора", u: "gym-alpha/" }); } catch (e) {}
  var here = location.pathname.replace(/index\.html$/, "");

  var css = document.createElement("style");
  css.textContent =
    ".essacts{display:flex;align-items:center;gap:8px;margin-left:auto;flex:none}.essacts>a.me{margin-left:0!important}" +
    "body:has(.apptabs) .essacts>a{display:none!important}" + /* есть нижнее меню с «Я»: значок кабинета в шапке не нужен */
    ".essmenu{min-width:44px;min-height:44px;box-sizing:border-box;appearance:none;padding:0;cursor:pointer;border-radius:50%;border:1.5px solid #17302A;background:transparent;color:#17302A;display:grid;place-items:center;flex:none}" +
    ".essmenu:hover{background:#D2EDE0}.essmenu:focus-visible{outline:2px solid #17302A;outline-offset:3px}" +
    "#essnav{margin:0 0 0 auto;padding:0;border:0;width:min(360px,100vw);max-width:100vw;height:100dvh;max-height:100dvh;background:#FBF9F0;color:#17302A;box-shadow:-12px 0 40px rgba(23,48,42,.18);overflow:auto;font:500 16px/1.4 Onest,system-ui,sans-serif}" +
    "#essnav::backdrop{background:rgba(23,48,42,.4)}" +
    "#essnav .nh{position:sticky;top:0;background:#FBF9F0;display:flex;align-items:center;justify-content:space-between;padding:max(14px,env(safe-area-inset-top)) 20px 10px}" +
    "#essnav .nh img{height:18px;width:auto;display:block}" +
    "#essnav .nx{appearance:none;width:44px;height:44px;border-radius:50%;border:1.5px solid #17302A;background:transparent;color:#17302A;font:400 22px/1 system-ui;cursor:pointer}" +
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

/* Обновление страницы жестом «потянуть вниз» в приложении с экрана «Домой»:
   в таком режиме у iPhone нет своего обновления, делаем своё. В обычном браузере не включается. */
(function () {
  var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  if (!standalone || !("ontouchstart" in window)) return;
  var startY = null, dy = 0, TH = 80;
  var tip = document.createElement("div");
  tip.style.cssText = "position:fixed;left:50%;top:0;z-index:60;transform:translate(-50%,-60px);transition:transform .15s;padding:8px 14px;border-radius:999px;background:#17302A;color:#FBF9F0;font:700 13px/1 Manrope,system-ui,sans-serif;pointer-events:none;margin-top:env(safe-area-inset-top)";
  tip.textContent = "Потяни, чтобы обновить";
  document.body.appendChild(tip);
  function atTop() { return (window.scrollY || document.documentElement.scrollTop) <= 0; }
  function inField(t) { return t && t.closest && t.closest("input, textarea, select, dialog, [contenteditable]"); }
  window.addEventListener("touchstart", function (e) { startY = atTop() && !inField(e.target) && e.touches.length === 1 ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
  window.addEventListener("touchmove", function (e) {
    if (startY === null) return;
    dy = e.touches[0].clientY - startY;
    if (dy <= 0 || !atTop()) { tip.style.transform = "translate(-50%,-60px)"; return; }
    tip.textContent = dy > TH ? "Отпусти, чтобы обновить" : "Потяни, чтобы обновить";
    tip.style.transform = "translate(-50%," + (Math.min(dy / 2, 60) - 50) + "px)";
  }, { passive: true });
  window.addEventListener("touchend", function () {
    if (startY !== null && dy > TH && atTop()) { tip.textContent = "Обновляю…"; location.reload(); }
    else tip.style.transform = "translate(-50%,-60px)";
    startY = null; dy = 0;
  });
})();
