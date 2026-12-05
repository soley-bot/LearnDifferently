// Learn Differently: the only scripts on the site.
// 1. Remember the chosen language (localStorage "ld.lang").
// 2. Light/dark switch (localStorage "ld.theme"). Without a choice, the device setting wins.
// 3. Lite YouTube embed: load the player only after a tap.
// 4. Feedback dialog, only while the site is in preview.
(function () {
  var KEY = "ld.lang";
  var root = document.documentElement;
  var base = root.getAttribute("data-base") || "";

  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  // 1. Language preference. Only the language switch writes it.
  // On the Khmer home page, a visitor who chose English before goes to /en/.
  // There is no redirect based on the browser language.
  if (root.hasAttribute("data-home") && root.lang === "km" && read(KEY) === "en") {
    var ref = document.referrer;
    var fromSite = ref && ref.indexOf(location.origin) === 0;
    if (!fromSite) location.replace(base + "/en/");
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-lang]");
    if (a) store(KEY, a.getAttribute("data-lang"));
  });

  // 2. Light/dark switch. The <head> script already applied a saved choice.
  var btn = document.getElementById("theme");
  var mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  function isDark() {
    var t = root.getAttribute("data-theme");
    return t ? t === "dark" : !!(mq && mq.matches);
  }
  function paint() {
    var d = isDark();
    root.toggleAttribute("data-dark", d);
    if (btn) btn.setAttribute("aria-pressed", String(d));
    var bg = getComputedStyle(root).getPropertyValue("--bg").trim();
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) { m.setAttribute("content", bg); });
  }
  if (btn) {
    btn.hidden = false;
    btn.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      root.setAttribute("data-theme", next);
      store("ld.theme", next);
      paint();
    });
  }
  if (mq && mq.addEventListener) mq.addEventListener("change", paint);
  paint();

  // 3. Lite YouTube embed.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.video-play[data-yt]");
    if (!a) return;
    e.preventDefault();
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(a.getAttribute("data-yt")) + "?autoplay=1&rel=0";
    f.title = a.getAttribute("aria-label") || "YouTube";
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    f.allowFullscreen = true;
    f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    a.parentNode.replaceChild(f, a);
    f.focus();
  });

  // 4. Feedback dialog (preview only). Notes stay in this browser tab until it is closed.
  var open = document.getElementById("fb-open");
  var dlg = document.getElementById("fb");
  if (!open || !dlg || typeof dlg.showModal !== "function") return;
  open.hidden = false;
  var NOTES = "ld.notes";
  var text = dlg.querySelector("textarea");
  var status = dlg.querySelector("[role=status]");
  function getNotes() { try { return sessionStorage.getItem(NOTES) || ""; } catch (e) { return text.value; } }
  function setNotes(v) { try { sessionStorage.setItem(NOTES, v); } catch (e) {} }

  open.addEventListener("click", function () {
    var notes = getNotes();
    var here = "[" + location.pathname + "]";
    if (notes.indexOf(here) === -1) notes += (notes ? "\n\n" : "") + here + "\n";
    text.value = notes;
    status.textContent = "";
    dlg.showModal();
    text.focus();
    text.setSelectionRange(text.value.length, text.value.length);
  });
  text.addEventListener("input", function () { setNotes(text.value); });
  dlg.querySelector("[data-fb=close]").addEventListener("click", function () { dlg.close(); });
  dlg.querySelector("[data-fb=copy]").addEventListener("click", function () {
    var done = function () { status.textContent = dlg.getAttribute("data-copied"); };
    var fail = function () { text.select(); status.textContent = dlg.getAttribute("data-copy-failed"); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text.value).then(done, fail);
    else fail();
  });
  dlg.querySelector("[data-fb=download]").addEventListener("click", function () {
    var stamp = new Date().toISOString().slice(0, 10);
    var blob = new Blob(["Learn Differently feedback, " + stamp + "\n\n" + text.value], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "learn-differently-notes-" + stamp + ".txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  });
})();
