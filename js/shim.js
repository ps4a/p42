/* WebKitty-Lite 14.02 — host shim
   توفّر الدوال التي تتوقعها سلسلة Slopkit Afterglow من صفحة الاستضافة. */
(function () {
  "use strict";

  var ELFLDR = "http://127.0.0.1:9021";

  window.isPayloadElf = function (path) {
    if (!path) return false;
    return /\.elf(\?|$)/i.test(String(path));
  };

  window.getPayloadName = function (url) {
    try {
      var clean = String(url).split("?")[0];
      var name = clean.substring(clean.lastIndexOf("/") + 1);
      return name || "payload.bin";
    } catch (e) {
      return "payload.bin";
    }
  };

  window.getQueryParam = function (name) {
    var m = new RegExp("[?&]" + name + "=([^&#]*)").exec(location.search);
    return m ? decodeURIComponent(m[1]) : null;
  };

  window.updateJbStats = function () { /* غير مستخدم في النسخة المحلية */ };

  /* إرسال حزمة ELF إلى elfldr عبر المنفذ 9021 (تُستخدم فقط لو كانت الحزمة .elf) */
  window.Loadpayloadlocal = function (path, name, id, needsPayloadLoader) {
    if (needsPayloadLoader) {
      window.log("[!] هذه الحزمة تحتاج سيرفر Payload Loader خارجي", "orange");
      return;
    }
    var req = new XMLHttpRequest();
    req.open("GET", path, true);
    req.responseType = "arraybuffer";
    req.onload = function () {
      if (req.status !== 200 && req.status !== 304) {
        window.log("[!] فشل تحميل الحزمة: " + req.status, "red");
        return;
      }
      var post = new XMLHttpRequest();
      post.open("POST", ELFLDR + "/" + encodeURIComponent(name || "payload.elf") + "?pipe=0", true);
      post.setRequestHeader("Content-Type", "text/plain");
      post.onload = function () { window.log("[+] تم إرسال الحزمة إلى elfldr", "green"); };
      post.onerror = function () { window.log("[!] تعذّر الاتصال بـ elfldr (9021)", "red"); };
      post.send(new Uint8Array(req.response));
    };
    req.onerror = function () { window.log("[!] فشل تحميل الحزمة", "red"); };
    req.send();
  };

  window.jailbreakSuccess = function () {
    try {
      var s = document.getElementById("state");
      if (s) {
        s.textContent = "تم الجلبريك بنجاح — GoldHEN يعمل الآن";
        s.className = "ok";
      }
      document.body.classList.add("done");
      if (window.__quietOk) window.__quietOk();
      var bar = document.getElementById("statusbar");
      if (bar) {
        bar.textContent = "نجح ✔  —  افتح المتصفح وأغلق الصفحة، ثم استخدم GoldHEN من قائمة الألعاب.";
        bar.className = "statusbar ok";
      }
    } catch (e) {}
  };

  window.log = function (msg, color) {
    var el = document.getElementById("console");
    if (!el) return;
    var line = document.createElement("div");
    line.textContent = String(msg);
    if (color) line.className = "c-" + color;
    el.appendChild(line);
    var box = document.getElementById("DebugConsole") || el;
    box.scrollTop = box.scrollHeight;
  };
})();
