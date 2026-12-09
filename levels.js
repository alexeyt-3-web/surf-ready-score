/* Уровни (ступени) упражнений человеческими словами вместо кодов R2…P2.
   Код остаётся внутри программы и в данных; меняется только видимый текст.
   Переименовать уровень: поправить LEVELS ниже, он один на весь сайт. */
(function () {
  var LEVELS = { R2: "Старт", R1: "Лёгкий", Base: "Базовый", P1: "Сильный", P2: "Пиковый" };
  var RE = /\b(R2|R1|Base|P1|P2)\b/g, HAS = /\b(R2|R1|Base|P1|P2)\b/;
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, CODE: 1 };
  function fix(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        for (var p = n.parentNode; p && p !== root.parentNode; p = p.parentNode) if (SKIP[p.nodeName]) return NodeFilter.FILTER_REJECT;
        return HAS.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    var list = [], n;
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) { t.nodeValue = t.nodeValue.replace(RE, function (m) { return LEVELS[m]; }); });
  }
  function run() {
    fix(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        m.addedNodes.forEach(function (a) { if (a.nodeType === 1) fix(a); else if (a.nodeType === 3 && a.parentNode) fix(a.parentNode); });
        if (m.type === "characterData" && m.target.parentNode) fix(m.target.parentNode);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
  window.ESS_LEVELS = LEVELS;
})();
