/* شاشة الحالة الصامتة: تُظهر نجاح/فشل التنفيذ فقط، دون سجل الأكواد. */
(function () {
  "use strict";
  var boot = document.getElementById("bootBtn");
  var bar = document.getElementById("statusbar");
  var done = false;
  var t0 = Date.now();

  function ok() {
    if (done) return;
    done = true;
    if (boot) {
      boot.className = "status success";
      boot.textContent = "تم التشغيل بنجاح ✓";
    }
    if (bar) {
      bar.className = "ok";
      bar.textContent = "GoldHEN يعمل الآن — أغلق المتصفح وابدأ اللعب.";
    }
  }

  function bad(msg) {
    if (done) return;
    done = true;
    if (boot) {
      boot.className = "status error";
      boot.textContent = msg;
    }
    if (bar) {
      bar.className = "";
      bar.textContent = "أعد فتح المتصفح وحاول مجددًا — نسبة النجاح ليست 100%.";
    }
  }

  window.__quietOk = ok;
  window.__quietFail = bad;

  setInterval(function () {
    if (done) return;
    var st = document.getElementById("state");
    var log = document.getElementById("console");
    var stText = st ? st.textContent : "";
    var logText = log ? log.textContent : "";

    if (document.body.className.indexOf("done") > -1 ||
        /تم الجلبريك|jailbreak success/i.test(stText)) { ok(); return; }

    if (document.body.className.indexOf("fail") > -1 ||
        /gave up after|exploit failed/i.test(logText)) {
      bad("لم تكتمل العملية");
      return;
    }

    if (Date.now() - t0 > 150000) bad("لم تكتمل العملية");
  }, 800);
})();
