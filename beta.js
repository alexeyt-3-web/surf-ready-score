/* «Первая волна»: метка участника бета-теста на этом устройстве.
   Ставится на странице /beta/ или автоматически, если на устройстве уже есть данные,
   созданные до 9 декабря 2026 (первая группа проходила SRS до появления страницы беты).
   Перед запуском продукта файл и страница /beta/ удаляются. */
(function () {
  var K = "ess-beta", CUT = new Date(2026, 11, 9).getTime();
  window.ESS_BETA = false;
  try {
    var ls = localStorage;
    if (!ls.getItem(K)) {
      var early = false;
      ["ess-srs-last", "ess-srs-zones"].forEach(function (k) {
        try { var o = JSON.parse(ls.getItem(k) || "null"); if (o && o.at && o.at < CUT) early = true; } catch (e) {}
      });
      try {
        var t = JSON.parse(ls.getItem("ess-trip-v2") || "null");
        if (t && ((t.zAt && t.zAt < CUT) || (t.workouts || []).some(function (w) { return w.date && new Date(w.date).getTime() < CUT; }))) early = true;
      } catch (e) {}
      if (early) ls.setItem(K, JSON.stringify({ at: Date.now(), via: "auto" }));
    }
    window.ESS_BETA = !!ls.getItem(K);
  } catch (e) {}
})();
