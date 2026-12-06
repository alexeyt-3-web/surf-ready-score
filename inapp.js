/* Предупреждение, если сайт открыт во встроенном браузере Telegram, Instagram или Facebook.
   У такого браузера своя память: SRS и план, сохранённые здесь, не появятся в Safari, Chrome и иконке.
   Не мешает работать: плашку можно закрыть, она не вернётся до конца визита. */
(function () {
  var ua = navigator.userAgent || "";
  var app = /Instagram/i.test(ua) ? "Instagram" : /FBAN|FBAV/i.test(ua) ? "Facebook" :
    (/Telegram/i.test(ua) || typeof window.TelegramWebviewProxy !== "undefined") ? "Telegram" : null;
  if (!app) return;
  try { if (sessionStorage.getItem("ess-inapp-hide")) return; } catch (e) {}
  var ios = /iPhone|iPad|iPod/.test(ua);
  var where = ios ? "Safari" : "Chrome";
  var how = app === "Telegram" ? "Нажми ⋯ вверху справа и выбери «Открыть в " + (ios ? "Safari" : "браузере") + "»." : "Нажми ⋯ и выбери «Открыть в браузере».";
  var box = document.createElement("div");
  box.setAttribute("role", "region");
  box.setAttribute("aria-label", "Открой сайт в браузере");
  box.style.cssText = "position:relative;z-index:50;background:#FFF1D6;border-bottom:1px solid #F0C877;color:#17302A;padding:14px 16px 16px;font:500 15px/1.45 Onest,system-ui,sans-serif";
  box.innerHTML =
    '<div style="max-width:720px;margin:0 auto">' +
    '<b style="font-family:Manrope,system-ui,sans-serif">Ты внутри ' + app + '</b><br>' +
    'У его браузера своя память: результат SRS и план отсюда не появятся в ' + where + ' и в иконке на экране. ' + how +
    '<div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:8px">' +
    '<button type="button" data-a="copy" style="min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid #17302A;background:#17302A;color:#FBF9F0;font:700 14px/1 Manrope,system-ui,sans-serif;cursor:pointer">Скопировать ссылку</button>' +
    '<button type="button" data-a="hide" style="min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid #17302A;background:transparent;color:#17302A;font:700 14px/1 Manrope,system-ui,sans-serif;cursor:pointer">Понятно, остаюсь</button>' +
    '<span data-a="tip" style="align-self:center;font:600 13px/1.3 Manrope,system-ui,sans-serif"></span></div></div>';
  function mount() { document.body.insertBefore(box, document.body.firstChild); }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
  box.addEventListener("click", function (e) {
    var a = e.target.getAttribute && e.target.getAttribute("data-a"), tip = box.querySelector('[data-a="tip"]');
    if (a === "hide") { try { sessionStorage.setItem("ess-inapp-hide", "1"); } catch (x) {} box.remove(); }
    if (a === "copy") {
      var url = location.href.split("#")[0];
      var ok = function () { tip.textContent = "Скопировано. Вставь в " + where + "."; };
      var bad = function () { tip.textContent = url; };
      try { navigator.clipboard.writeText(url).then(ok, bad); } catch (x) { bad(); }
    }
  });
})();
