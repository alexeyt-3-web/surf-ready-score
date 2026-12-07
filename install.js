/* Иконка на экран «Домой»: подсказка под устройство.
   Заполняет каждый элемент с атрибутом data-install.
   Android/Chrome: если браузер разрешает установку, показывает кнопку «Установить».
   iPhone: только инструкция, кнопки установки в Safari нет. */
(function () {
  var nodes = document.querySelectorAll("[data-install]");
  if (!nodes.length) return;
  var ua = navigator.userAgent || "";
  var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var android = /Android/.test(ua);
  var inApp = /Instagram|FBAN|FBAV|Telegram/i.test(ua) || typeof window.TelegramWebviewProxy !== "undefined";
  var deferred = null, installed = false;

  var IOS = "Открой сайт в Safari, нажми «Поделиться» (квадрат со стрелкой) и выбери «На экран „Домой“».";
  var ANDROID = "В Chrome открой меню ⋮ и выбери «Установить приложение» или «Добавить на главный экран».";

  function render() {
    var h;
    if (standalone) h = '<p class="inst-ok">Готово: ты уже в приложении с экрана «Домой».</p>';
    else if (installed) h = '<p class="inst-ok">Иконка установлена. Дальше открывай сайт с неё.</p>';
    else if (inApp) h = "<p>Сейчас сайт открыт внутри другого приложения. Сначала открой ссылку в " + (ios ? "Safari" : "Chrome") + ", потом поставь иконку.</p>";
    else if (deferred) h = '<button type="button" class="inst-btn">Установить на телефон</button>';
    else if (ios) h = "<p>" + IOS + "</p>";
    else if (android) h = "<p>" + ANDROID + "</p>";
    else h = "<p><b>iPhone:</b> " + IOS + "</p><p><b>Android:</b> " + ANDROID + "</p>";
    nodes.forEach(function (n) {
      n.innerHTML = h;
      var b = n.querySelector(".inst-btn");
      if (b) b.onclick = function () {
        deferred.prompt();
        deferred.userChoice.then(function () { deferred = null; render(); }, function () {});
      };
    });
  }
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; render(); });
  window.addEventListener("appinstalled", function () { deferred = null; installed = true; render(); });
  render();
})();
