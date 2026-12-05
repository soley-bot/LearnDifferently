/* Learn Differently — site behaviour.
   No framework, no build step. Guest progress is kept in this browser only (localStorage). */
(function () {
  "use strict";

  /* ------------------------------------------------------------------ *
   * Content
   * ------------------------------------------------------------------ */

  var EPISODES = {
    ep01: {
      id: "ep01",
      number: "01",
      title: "Years of English. Still hard to use?",
      url: "episode-01.html",
    },
  };

  var ACTIVITIES = [
    {
      id: "ep01-yesterday",
      episode: "ep01",
      skill: "speaking",
      skillLabel: "Speaking & writing",
      minutes: 10,
      title: "Read one part, use it once",
      summary: "Pick one small part of any English book and use it today: tell yourself what you did yesterday.",
      promptKm: "និយាយជាមួយខ្លួនឯងជាភាសាអង់គ្លេស ថាម្សិលមិញអ្នកបានធ្វើអ្វីខ្លះ។",
      prompt: "In English, tell yourself what you did yesterday. Write 3–5 sentences. Don’t worry about being perfect: first be understood, then make it correct.",
      scene: {
        label: "Scene 5 · The supermarket",
        text: "“I go to the supermarket yesterday.” Will people understand you? Yes. But is it correct? Not yet. It should be “I went to the supermarket yesterday.” First, use English so people understand you. Then keep improving until it is understood and correct.",
      },
      placeholder: "Yesterday I…",
      model:
        "Yesterday I woke up early and went to class. After class, I ate lunch with my friends. In the evening, I watched a short video in English and wrote down two new words. Then I went to bed at eleven.",
      checks: [
        "Someone could understand what I did yesterday.",
        "I used the past form of each verb (go → went, eat → ate, watch → watched).",
        "I said one of my sentences out loud.",
      ],
      speakTip: "Now say your answer out loud once. No speaking partner? You can practise with an AI chat. It won’t replace talking to real people, but it’s a good place to start.",
      pastTense: true,
    },
    {
      id: "ep01-word",
      episode: "ep01",
      skill: "vocabulary",
      skillLabel: "Vocabulary",
      minutes: 10,
      title: "A definition is not enough",
      summary: "Choose one new word from your reading and use it in three different sentences.",
      promptKm: "យកពាក្យនោះមកប្រើ។ ប្រើខុស ហើយរៀនពីកំហុសហ្នឹង។",
      prompt: "Choose one new English word you met this week. Write the word, then use it in three different sentences: one about your day, one about your studies, and one about something you care about.",
      scene: {
        label: "Scene 6 · Words in Khmer, not in English",
        text: "When we study vocabulary, we usually memorise the definition. But a definition is not enough. You need to know how a word is used, how it fits in a sentence, and how its meaning changes in a different context. The only way to learn that is to use the word.",
      },
      placeholder: "My word: …\n1. \n2. \n3. ",
      model:
        "My word: improve\n1. I want to improve my morning routine, so I go to bed earlier.\n2. Reading one short article every day has improved my English.\n3. Our football team improved a lot after we started training together.",
      checks: [
        "I used the same word in three different situations.",
        "I changed the word’s form at least once (improve → improved → improving).",
        "I can explain what the word means in my own words, in Khmer or English.",
      ],
      speakTip: "Try using your word once more today, in a message or a conversation, without looking at your notes.",
      pastTense: false,
    },
  ];

  function getActivity(id) {
    for (var i = 0; i < ACTIVITIES.length; i++) if (ACTIVITIES[i].id === id) return ACTIVITIES[i];
    return null;
  }

  /* ------------------------------------------------------------------ *
   * Storage (guest progress, this browser only)
   * ------------------------------------------------------------------ */

  var KEY = "ld.progress.v1";
  var memoryStore = {};

  function loadAll() {
    try {
      var raw = window.localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) || {} : {};
    } catch (e) {
      return memoryStore;
    }
  }
  function saveAll(data) {
    memoryStore = data;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {
      /* private mode or storage blocked: keep in memory for this visit */
    }
  }
  function getRecord(id) {
    return loadAll()[id] || null;
  }
  function putRecord(id, patch) {
    var all = loadAll();
    var rec = all[id] || { attempts: 0, status: "in_progress" };
    for (var k in patch) rec[k] = patch[k];
    rec.updatedAt = new Date().toISOString();
    all[id] = rec;
    saveAll(all);
    return rec;
  }
  function clearAll() {
    memoryStore = {};
    try {
      window.localStorage.removeItem(KEY);
    } catch (e) {}
  }

  /* ------------------------------------------------------------------ *
   * Helpers
   * ------------------------------------------------------------------ */

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function $all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function words(s) {
    var m = String(s).trim().match(/[A-Za-zក-៿'’]+/g);
    return m ? m.length : 0;
  }
  function timeAgo(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return "";
    var s = Math.round((Date.now() - d.getTime()) / 1000);
    if (s < 60) return "just now";
    var m = Math.round(s / 60);
    if (m < 60) return m + (m === 1 ? " minute ago" : " minutes ago");
    var h = Math.round(m / 60);
    if (h < 24) return h + (h === 1 ? " hour ago" : " hours ago");
    var days = Math.round(h / 24);
    if (days < 7) return days + (days === 1 ? " day ago" : " days ago");
    return d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  }

  /* Past-tense hints, in the spirit of the supermarket scene: go → went.
     A gentle nudge, not a grade. Only suggests a swap when the writer is
     clearly talking about the past and uses a base-form verb after a pronoun. */
  var PAST = {
    go: "went", eat: "ate", buy: "bought", see: "saw", have: "had", do: "did", make: "made",
    take: "took", get: "got", come: "came", drink: "drank", read: "read", write: "wrote",
    meet: "met", sleep: "slept", wake: "woke", speak: "spoke", say: "said", tell: "told",
    think: "thought", find: "found", give: "gave", leave: "left", feel: "felt", run: "ran",
    sit: "sat", swim: "swam", teach: "taught", learn: "learned", watch: "watched",
    study: "studied", play: "played", cook: "cooked", walk: "walked", talk: "talked",
    work: "worked", visit: "visited", call: "called", listen: "listened", practise: "practised",
    practice: "practiced", help: "helped", clean: "cleaned", finish: "finished", start: "started",
    want: "wanted", like: "liked", try: "tried", stay: "stayed", use: "used", ride: "rode",
    drive: "drove", send: "sent", spend: "spent", bring: "brought", begin: "began", is: "was",
    am: "was", are: "were", can: "could", will: "would",
  };
  var PAST_CUES = /\b(yesterday|last\s+(night|week|weekend|month|year)|ago|this\s+morning)\b/i;

  function pastTenseHints(text) {
    if (!PAST_CUES.test(text)) return [];
    var seen = {};
    var out = [];
    var re = /\b(I|we|you|they|he|she|and|my\s+\w+|our\s+\w+)\s+(?:also\s+|then\s+|just\s+)?([a-z]+)\b/gi;
    var m;
    while ((m = re.exec(text))) {
      var raw = m[2];
      var verb = raw.toLowerCase();
      var base = verb;
      if (!PAST[base] && /s$/.test(verb)) {
        // he goes / she watches / he studies
        if (PAST[verb.replace(/ies$/, "y")]) base = verb.replace(/ies$/, "y");
        else if (PAST[verb.replace(/es$/, "")]) base = verb.replace(/es$/, "");
        else if (PAST[verb.replace(/s$/, "")]) base = verb.replace(/s$/, "");
      }
      // "read" is the same in both forms; "I will …" / "I can …" are fine as they are.
      if (!PAST[base] || base === "read" || base === "will" || base === "can") continue;
      if (seen[verb]) continue;
      seen[verb] = true;
      out.push({ phrase: m[0], from: raw, to: PAST[base] });
    }
    return out.slice(0, 5);
  }

  /* ------------------------------------------------------------------ *
   * Global: nav toggle + current page
   * ------------------------------------------------------------------ */

  function initNav() {
    var toggle = $(".nav-toggle");
    var nav = $("#site-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    var here = location.pathname.split("/").pop() || "index.html";
    $all("#site-nav a").forEach(function (a) {
      var target = a.getAttribute("href").split("#")[0];
      if (target === here || (here === "" && target === "index.html")) a.setAttribute("aria-current", "page");
    });
    var yr = $("[data-year]");
    if (yr) yr.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------ *
   * Home: resume banner + discover list
   * ------------------------------------------------------------------ */

  function activityCard(a) {
    var rec = getRecord(a.id);
    var ep = EPISODES[a.episode];
    var status = "";
    var cta = "Start practice";
    if (rec && rec.status === "done") {
      status = '<span class="tag" style="background:#e3f1e8;color:#215a3a">Finished</span>';
      cta = "Try again";
    } else if (rec && rec.answer) {
      status = '<span class="tag tag-red">In progress</span>';
      cta = "Continue";
    }
    return (
      '<article class="card" data-skill="' + esc(a.skill) + '">' +
      '<div class="episode-card-meta" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">' +
      '<span class="tag">' + esc(a.skillLabel) + "</span>" +
      '<span class="tag tag-ink">EP' + esc(ep.number) + "</span>" +
      '<span class="tag" style="background:#fff;box-shadow:inset 0 0 0 1px var(--line);color:var(--ink-2)">~' + a.minutes + " min</span>" +
      status +
      "</div>" +
      "<h3>" + esc(a.title) + "</h3>" +
      '<p style="color:var(--ink-2)">' + esc(a.summary) + "</p>" +
      '<div class="btn-row">' +
      '<a class="btn btn-red" href="practice.html?a=' + encodeURIComponent(a.id) + '">' + cta + "</a>" +
      '<a class="btn btn-ghost" href="' + esc(ep.url) + '">Watch episode</a>' +
      "</div></article>"
    );
  }

  function initDiscover() {
    var list = $("[data-activity-list]");
    if (!list) return;
    function render(filter) {
      list.innerHTML = ACTIVITIES.filter(function (a) {
        return !filter || filter === "all" || a.skill === filter;
      })
        .map(activityCard)
        .join("");
    }
    render("all");
    $all("[data-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        $all("[data-filter]").forEach(function (x) {
          x.setAttribute("aria-pressed", "false");
        });
        b.setAttribute("aria-pressed", "true");
        render(b.getAttribute("data-filter"));
      });
    });
  }

  function initResume() {
    var slot = $("[data-resume]");
    if (!slot) return;
    var all = loadAll();
    var latest = null;
    Object.keys(all).forEach(function (id) {
      var r = all[id];
      if (r.status !== "done" && r.answer && (!latest || r.updatedAt > latest.rec.updatedAt)) latest = { id: id, rec: r };
    });
    if (!latest) return;
    var a = getActivity(latest.id);
    if (!a) return;
    slot.innerHTML =
      '<div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;margin-top:28px">' +
      '<div><span class="eyebrow" style="margin:0">Pick up where you left off</span><div style="font-weight:700">' +
      esc(a.title) + '</div><div class="note">Saved ' + esc(timeAgo(latest.rec.updatedAt)) + "</div></div>" +
      '<a class="btn btn-red" href="practice.html?a=' + encodeURIComponent(a.id) + '">Continue</a></div>';
  }

  /* ------------------------------------------------------------------ *
   * Episode page: video + tabs
   * ------------------------------------------------------------------ */

  function initEpisode() {
    var frame = $("[data-youtube-id]");
    if (frame) {
      var id = (frame.getAttribute("data-youtube-id") || "").trim();
      if (/^[A-Za-z0-9_-]{6,20}$/.test(id)) {
        frame.innerHTML =
          '<iframe src="https://www.youtube-nocookie.com/embed/' + id +
          '?cc_load_policy=1&rel=0" title="Learn Differently Episode 01" loading="lazy" ' +
          'allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      }
    }

    var tabs = $all('[role="tab"]');
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute("aria-selected", on ? "true" : "false");
          t.tabIndex = on ? 0 : -1;
          var panel = document.getElementById(t.getAttribute("aria-controls"));
          if (panel) panel.hidden = !on;
        });
      });
      tab.addEventListener("keydown", function (e) {
        var i = tabs.indexOf(tab);
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          var next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
          next.focus();
          next.click();
        }
      });
    });

    var epStatus = $("[data-episode-status]");
    if (epStatus) {
      var done = ACTIVITIES.filter(function (a) {
        var r = getRecord(a.id);
        return a.episode === "ep01" && r && r.status === "done";
      }).length;
      var total = ACTIVITIES.filter(function (a) {
        return a.episode === "ep01";
      }).length;
      if (done) epStatus.textContent = "You’ve finished " + done + " of " + total + " activities for this episode.";
    }
  }

  /* ------------------------------------------------------------------ *
   * Practice: Prompt → Compare → Finish
   * ------------------------------------------------------------------ */

  function initPractice() {
    var root = $("[data-practice]");
    if (!root) return;

    var params = new URLSearchParams(location.search);
    var a = getActivity(params.get("a")) || ACTIVITIES[0];
    var rec = getRecord(a.id);

    document.title = a.title + " · Practice · Learn Differently";

    var stepWrite = $("#step-write");
    var stepCompare = $("#step-compare");
    var stepDone = $("#step-done");
    var dots = $all(".progress-dots span");
    var stepLabel = $("[data-step-label]");
    var ta = $("#answer");
    var count = $("[data-count]");
    var saved = $("[data-saved]");
    var emptyMsg = $("[data-empty]");
    var sceneBox = $("[data-scene]");

    // Fill prompt
    $("[data-a-title]").textContent = a.title;
    $("[data-a-skill]").textContent = a.skillLabel;
    $("[data-a-ep]").textContent = "EP" + EPISODES[a.episode].number;
    $("[data-a-ep]").href = EPISODES[a.episode].url;
    $("[data-a-prompt]").textContent = a.prompt;
    $("[data-a-prompt-km]").textContent = a.promptKm;
    $("[data-scene-label]").textContent = a.scene.label;
    $("[data-scene-text]").textContent = a.scene.text;
    ta.placeholder = a.placeholder;
    if (rec && rec.answer) ta.value = rec.answer;

    function showStep(n) {
      stepWrite.hidden = n !== 1;
      stepCompare.hidden = n !== 2;
      stepDone.hidden = n !== 3;
      dots.forEach(function (d, i) {
        d.classList.toggle("on", i < n);
      });
      stepLabel.textContent = ["Write your answer", "Compare your answer", "Finished"][n - 1];
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function updateCount() {
      var n = words(ta.value);
      count.textContent = n + (n === 1 ? " word" : " words");
      if (n > 0) emptyMsg.hidden = true;
    }

    var saveTimer;
    ta.addEventListener("input", function () {
      updateCount();
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        var cur = getRecord(a.id);
        putRecord(a.id, { answer: ta.value, status: cur && cur.status === "done" ? "done" : "in_progress" });
        saved.textContent = "Saved on this device";
      }, 400);
    });
    updateCount();

    $("[data-toggle-scene]").addEventListener("click", function (e) {
      var open = sceneBox.hidden;
      sceneBox.hidden = !open;
      e.currentTarget.setAttribute("aria-expanded", open ? "true" : "false");
      e.currentTarget.textContent = open ? "Hide the scene" : "Reopen the scene";
    });

    $("[data-compare]").addEventListener("click", function () {
      if (!ta.value.trim()) {
        emptyMsg.hidden = false;
        ta.focus();
        return;
      }
      putRecord(a.id, { answer: ta.value, status: "in_progress" });
      renderCompare();
      showStep(2);
    });

    function renderCompare() {
      $("[data-your-answer]").textContent = ta.value.trim();
      $("[data-model-answer]").textContent = a.model;

      var hintsWrap = $("[data-hints-wrap]");
      var hintsList = $("[data-hints]");
      var hints = a.pastTense ? pastTenseHints(ta.value) : [];
      if (hints.length) {
        hintsList.innerHTML = hints
          .map(function (h) {
            return (
              '<li class="swap">You wrote “' + esc(h.phrase) + "”. Talking about the past? Try " +
              '<span class="from">' + esc(h.from) + '</span> → <span class="to">' + esc(h.to) + "</span></li>"
            );
          })
          .join("");
        hintsWrap.hidden = false;
      } else {
        hintsWrap.hidden = true;
      }

      $("[data-checks]").innerHTML = a.checks
        .map(function (c, i) {
          return '<li><label><input type="checkbox" id="chk' + i + '"><span>' + esc(c) + "</span></label></li>";
        })
        .join("");
      $("[data-speak-tip]").textContent = a.speakTip;
    }

    $("[data-edit]").addEventListener("click", function () {
      showStep(1);
      ta.focus();
    });

    $("[data-finish]").addEventListener("click", function () {
      var cur = getRecord(a.id) || {};
      putRecord(a.id, { answer: ta.value, status: "done", attempts: (cur.attempts || 0) + 1, finishedAt: new Date().toISOString() });
      // suggest the next activity
      var next = ACTIVITIES.filter(function (x) {
        var r = getRecord(x.id);
        return x.id !== a.id && !(r && r.status === "done");
      })[0];
      var nextSlot = $("[data-next]");
      if (next) {
        nextSlot.innerHTML =
          '<a class="btn btn-ghost" href="practice.html?a=' + encodeURIComponent(next.id) + '">Next: ' + esc(next.title) + "</a>";
      } else {
        nextSlot.innerHTML = "";
      }
      showStep(3);
    });

    $("[data-try-again]").addEventListener("click", function () {
      ta.value = "";
      updateCount();
      putRecord(a.id, { answer: "", status: "in_progress" });
      showStep(1);
      ta.focus();
    });

    showStep(1);
  }

  /* ------------------------------------------------------------------ *
   * My Progress
   * ------------------------------------------------------------------ */

  function initProgress() {
    var root = $("[data-progress]");
    if (!root) return;

    function render() {
      var all = loadAll();
      var ids = Object.keys(all).filter(function (id) {
        return getActivity(id) && (all[id].answer || all[id].status === "done");
      });
      ids.sort(function (x, y) {
        return (all[y].updatedAt || "").localeCompare(all[x].updatedAt || "");
      });

      var unfinished = ids.filter(function (id) {
        return all[id].status !== "done";
      });
      var finished = ids.filter(function (id) {
        return all[id].status === "done";
      });

      $("[data-stat-done]").textContent = finished.length;
      $("[data-stat-open]").textContent = unfinished.length;
      $("[data-stat-total]").textContent = ACTIVITIES.length;

      function item(id) {
        var a = getActivity(id);
        var r = all[id];
        var excerpt = (r.answer || "").trim();
        if (excerpt.length > 160) excerpt = excerpt.slice(0, 160) + "…";
        var done = r.status === "done";
        return (
          '<article class="card progress-item">' +
          "<div>" +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px"><span class="tag">' + esc(a.skillLabel) + "</span>" +
          (done ? '<span class="tag" style="background:#e3f1e8;color:#215a3a">Finished' + (r.attempts > 1 ? " ×" + r.attempts : "") + "</span>" : '<span class="tag tag-red">In progress</span>') +
          "</div>" +
          '<h3 style="margin:0">' + esc(a.title) + "</h3>" +
          '<div class="when">' + (done ? "Finished " : "Saved ") + esc(timeAgo(done && r.finishedAt ? r.finishedAt : r.updatedAt)) + "</div>" +
          (excerpt ? '<p class="excerpt">“' + esc(excerpt) + "”</p>" : "") +
          "</div>" +
          '<a class="btn ' + (done ? "btn-ghost" : "btn-red") + '" href="practice.html?a=' + encodeURIComponent(id) + '">' +
          (done ? "Try again" : "Continue") + "</a>" +
          "</article>"
        );
      }

      var openList = $("[data-open-list]");
      var doneList = $("[data-done-list]");
      $("[data-open-wrap]").hidden = !unfinished.length;
      $("[data-done-wrap]").hidden = !finished.length;
      openList.innerHTML = unfinished.map(item).join("");
      doneList.innerHTML = finished.map(item).join("");
      $("[data-empty-state]").hidden = !!ids.length;
      $("[data-clear]").hidden = !ids.length;
    }

    $("[data-clear]").addEventListener("click", function () {
      if (window.confirm("Remove all your saved answers from this device? This can’t be undone.")) {
        clearAll();
        render();
      }
    });

    render();
  }

  /* ------------------------------------------------------------------ */

  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initResume();
    initDiscover();
    initEpisode();
    initPractice();
    initProgress();
  });

  // exposed for quick testing in the console
  window.LD = { ACTIVITIES: ACTIVITIES, pastTenseHints: pastTenseHints };
})();
