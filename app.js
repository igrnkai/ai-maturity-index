/* The moat8 AI Maturity Index: application logic.
   No frameworks, no build step. Content lives in content.js and roadmap-content.js.
   Scoring lives in scoring.js. This file only renders and routes. */

(function () {
  var C = window.INDEX_CONTENT;
  var R = window.ROADMAP_CONTENT;
  var S = window.SCORING;

  /* ---- State ---- */
  var state = {
    capture: null,          /* { email, company, industry, size, role } */
    answers: {},            /* { questionId: optionIndex } */
    current: 0,             /* index into flatQuestions */
    result: null
  };

  /* Flat question list: 25 scored + 1 unscored final. */
  var flatQuestions = [];
  C.dimensions.forEach(function (d) {
    d.questions.forEach(function (q) {
      flatQuestions.push({ q: q, dimName: d.name, dimId: d.id });
    });
  });
  flatQuestions.push({ q: C.finalQuestion, dimName: C.finalQuestion.dimensionLabel, dimId: null });

  /* ---- Helpers ---- */
  function $(id) { return document.getElementById(id); }

  function show(screenId) {
    document.querySelectorAll(".screen").forEach(function (s) { s.classList.remove("active"); });
    $(screenId).classList.add("active");
    window.scrollTo(0, 0);
  }

  function esc(s) {
    var div = document.createElement("div");
    div.textContent = s;
    return div.innerHTML;
  }

  function dimById(id) {
    for (var i = 0; i < C.dimensions.length; i++) {
      if (C.dimensions[i].id === id) return C.dimensions[i];
    }
    return null;
  }

  function todayStr() {
    var d = new Date();
    var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    return months[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
  }

  /* ---- Intro ---- */
  $("btnStart").addEventListener("click", function () { show("screen-capture"); });

  /* ---- Capture ---- */
  function fillSelect(sel, items, placeholder) {
    var el = $(sel);
    el.innerHTML = "";
    var ph = document.createElement("option");
    ph.value = "";
    ph.textContent = placeholder;
    ph.disabled = true;
    ph.selected = true;
    el.appendChild(ph);
    items.forEach(function (it) {
      var o = document.createElement("option");
      o.value = it;
      o.textContent = it;
      el.appendChild(o);
    });
  }
  fillSelect("fIndustry", C.capture.industries, "Select industry");
  fillSelect("fSize", C.capture.sizes, "Employees");
  fillSelect("fRole", C.capture.roles, "Select role");

  $("captureForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var email = $("fEmail").value.trim();
    var company = $("fCompany").value.trim();
    var industry = $("fIndustry").value;
    var size = $("fSize").value;
    var role = $("fRole").value;
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk || !company || !industry || !size || !role) {
      $("formError").hidden = false;
      return;
    }
    $("formError").hidden = true;
    state.capture = { email: email, company: company, industry: industry, size: size, role: role };
    state.current = 0;
    $("progressTrack").hidden = false;
    renderQuestion();
    show("screen-quiz");
  });

  /* ---- Quiz ---- */
  function renderQuestion() {
    var item = flatQuestions[state.current];
    var total = flatQuestions.length;

    $("quizDimension").textContent = item.dimName.toUpperCase();
    $("quizCounter").textContent = "QUESTION " + (state.current + 1) + " / " + total;
    $("questionText").textContent = item.q.text;

    var box = $("optionsBox");
    box.innerHTML = "";
    var letters = ["A", "B", "C", "D"];
    item.q.options.forEach(function (opt, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option" + (state.answers[item.q.id] === idx ? " selected" : "");
      btn.innerHTML = '<span class="opt-letter">' + letters[idx] + "</span><span>" + esc(opt) + "</span>";
      btn.addEventListener("click", function () { selectOption(item.q.id, idx, btn); });
      box.appendChild(btn);
    });

    $("btnBack").style.visibility = state.current === 0 ? "hidden" : "visible";
    $("progressFill").style.width = Math.round((state.current / total) * 100) + "%";
  }

  var advancing = false;
  function selectOption(qid, idx, btn) {
    if (advancing) return;
    advancing = true;
    state.answers[qid] = idx;
    /* brief visual confirmation, then advance */
    Array.prototype.forEach.call(btn.parentNode.children, function (c) { c.classList.remove("selected"); });
    btn.classList.add("selected");
    setTimeout(function () {
      advancing = false;
      if (state.current < flatQuestions.length - 1) {
        state.current++;
        renderQuestion();
      } else {
        finish();
      }
    }, 220);
  }

  $("btnBack").addEventListener("click", function () {
    if (state.current > 0) {
      state.current--;
      renderQuestion();
    }
  });

  /* ---- Results ---- */
  function finish() {
    $("progressFill").style.width = "100%";
    state.result = S.computeResult(C, state.answers);
    saveSubmission();
    renderResults();
    renderReport();
    show("screen-results");
    $("progressTrack").hidden = true;
  }

  function saveSubmission() {
    /* v1: submissions stay in this browser (localStorage) for testing.
       Production wiring: replace sendLead() with a webhook or CRM call. */
    var record = {
      at: new Date().toISOString(),
      capture: state.capture,
      answers: state.answers,
      dimensionScores: state.result ? state.result.dimensionScores : null,
      overall: state.result ? state.result.overall : null,
      level: state.result ? state.result.level.name : null,
      leadScore: state.result ? state.result.leadScore : null,
      leadBand: state.result ? state.result.leadBand.name : null
    };
    try {
      var key = "moat8_ami_submissions";
      var list = JSON.parse(localStorage.getItem(key) || "[]");
      list.push(record);
      localStorage.setItem(key, JSON.stringify(list));
    } catch (e) { /* storage unavailable, ignore in v1 */ }
    sendLead(record);
  }

  function sendLead(record) {
    /* Stub. Before launch, point this at a webhook (Zapier, Make, or your CRM):
       fetch("https://YOUR-WEBHOOK-URL", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify(record)
       });
       The record already contains the hidden leadScore and leadBand. */
    var redacted = {};
    for (var k in record) { if (k !== "leadScore" && k !== "leadBand") redacted[k] = record[k]; }
    /* lead fields stay out of the console so a curious respondent with DevTools
       does not see their own lead qualification; they remain in localStorage */
    console.log("[moat8 AMI] submission", redacted);
  }

  function renderResults() {
    var r = state.result;

    $("scoreNumber").textContent = r.overall;
    $("levelAct").textContent = "ACT " + ["I", "II", "III"][r.act.id - 1] + " · " + r.act.name.toUpperCase() + " · LEVEL " + r.level.n + " OF 6";
    $("levelName").textContent = r.level.name;
    $("levelPortrait").textContent = r.level.portrait;

    $("radarBox").innerHTML = radarSvg(r.dimensionScores, 320);

    /* dimension rows */
    var list = $("dimList");
    list.innerHTML = "";
    C.dimensions.forEach(function (d) {
      var score = r.dimensionScores[d.id];
      var band = r.dimensionBands[d.id];
      var row = document.createElement("div");
      row.className = "dim-row";
      row.innerHTML =
        '<div class="dim-name">' + esc(d.name) + "</div>" +
        '<div class="dim-bar"><div class="dim-bar-fill" style="width:' + score + '%"></div></div>' +
        '<div class="dim-score">' + score + " / 100</div>" +
        '<div class="dim-band">' + esc(band.name) + "</div>";
      list.appendChild(row);
    });

    /* top 3 recommendations from weakest dimensions */
    var recs = $("recsList");
    recs.innerHTML = "";
    r.weakest.forEach(function (dimId) {
      var d = dimById(dimId);
      var band = r.dimensionBands[dimId];
      var block = R[dimId] && R[dimId].bands[band.id];
      if (!block) return;
      var li = document.createElement("li");
      li.innerHTML = '<span class="rec-dim">' + esc(d.name) + " · " + esc(band.name) + "</span>" + esc(block.short);
      recs.appendChild(li);
    });

    $("btnBook").href = C.meta.bookingUrl;
  }

  /* ---- Radar chart: plain SVG, no dependencies ---- */
  function radarSvg(scores, size) {
    var cx = size / 2, cy = size / 2 + 6;
    var radius = size / 2 - 46;
    var n = C.dimensions.length;
    var angle = function (i) { return (Math.PI * 2 * i) / n - Math.PI / 2; };
    var pt = function (i, r) { return [cx + r * Math.cos(angle(i)), cy + r * Math.sin(angle(i))]; };
    var poly = function (r) {
      var pts = [];
      for (var i = 0; i < n; i++) pts.push(pt(i, r).map(function (v) { return v.toFixed(1); }).join(","));
      return pts.join(" ");
    };

    /* viewBox extends 40px left and right so axis labels never clip */
    var s = '<svg viewBox="-40 0 ' + (size + 80) + " " + size + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dimension profile">';
    /* grid rings at 25/50/75/100 */
    [0.25, 0.5, 0.75, 1].forEach(function (f) {
      s += '<polygon points="' + poly(radius * f) + '" fill="none" stroke="#e4e1da" stroke-width="1"/>';
    });
    /* axes */
    for (var i = 0; i < n; i++) {
      var p = pt(i, radius);
      s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '" stroke="#e4e1da" stroke-width="1"/>';
    }
    /* data polygon */
    var dataPts = [];
    for (var j = 0; j < n; j++) {
      var score = scores[C.dimensions[j].id] || 0;
      dataPts.push(pt(j, radius * (score / 100)).map(function (v) { return v.toFixed(1); }).join(","));
    }
    s += '<polygon points="' + dataPts.join(" ") + '" fill="rgba(232,89,12,0.14)" stroke="#e8590c" stroke-width="2"/>';
    dataPts.forEach(function (p) {
      var xy = p.split(",");
      s += '<circle cx="' + xy[0] + '" cy="' + xy[1] + '" r="3" fill="#e8590c"/>';
    });
    /* labels */
    for (var k = 0; k < n; k++) {
      var lp = pt(k, radius + 24);
      var anchor = Math.abs(Math.cos(angle(k))) < 0.3 ? "middle" : (Math.cos(angle(k)) > 0 ? "start" : "end");
      s += '<text x="' + lp[0].toFixed(1) + '" y="' + lp[1].toFixed(1) +
        '" text-anchor="' + anchor + '" font-family="ui-monospace, Menlo, monospace" font-size="10" letter-spacing="1" fill="#57534a">' +
        esc(C.dimensions[k].short.toUpperCase()) + "</text>";
    }
    s += "</svg>";
    return s;
  }

  /* ---- Print report (the PDF) ---- */
  function renderReport() {
    var r = state.result;
    var cap = state.capture;
    var romanAct = ["I", "II", "III"][r.act.id - 1];
    var h = "";

    function topbar() {
      return '<div class="r-topbar"><div class="r-wordmark">moat8</div><div class="r-doc-title">AI Maturity Index · Personalized Roadmap</div></div>';
    }
    function footer() {
      return '<div class="r-footer">' + esc(C.meta.productName) + " " + C.meta.version + " · " + esc(C.meta.siteUrl) + " · Prepared for " + esc(cap.company) + "</div>";
    }

    /* Page 1: cover / summary */
    h += '<div class="r-page">' + topbar();
    h += '<div class="r-meta">' + esc(cap.company) + " · " + esc(cap.industry) + " · " + esc(cap.size) + " employees · " + esc(todayStr()) + "</div>";
    h += "<h1>Your AI maturity: " + r.overall + " of 100</h1>";
    h += '<div class="r-scoreline"><div class="r-score">' + r.overall + '</div><div><div class="r-act">ACT ' + romanAct + " · " + esc(r.act.name.toUpperCase()) + '</div><div class="r-level">Level ' + r.level.n + " of 6: " + esc(r.level.name) + "</div></div></div>";
    h += '<div class="r-cols"><div class="r-col-left">';
    h += "<p>" + esc(r.level.portrait) + "</p>";
    if (r.level.ceiling) h += '<p class="r-muted"><strong>The ceiling at this level:</strong> ' + esc(r.level.ceiling) + "</p>";
    if (r.level.trigger) h += '<p class="r-muted"><strong>The thought that moves companies past it:</strong> "' + esc(r.level.trigger) + '"</p>';
    h += '</div><div class="r-col-right">' + radarSvg(r.dimensionScores, 300) + "</div></div>";
    h += "<h2>Your profile across five dimensions</h2><table><tr><th>Dimension</th><th>Score</th><th>Band</th><th>What it measures</th></tr>";
    C.dimensions.forEach(function (d) {
      h += "<tr><td><strong>" + esc(d.name) + "</strong></td><td class=\"r-num\">" + r.dimensionScores[d.id] + '</td><td>' + esc(r.dimensionBands[d.id].name) + "</td><td>" + esc(d.blurb) + "</td></tr>";
    });
    h += "</table>";
    var strongDim = dimById(r.strongest);
    if (R[r.strongest]) {
      h += '<div class="r-strength"><strong>Your strongest dimension: ' + esc(strongDim.name) + " (" + r.dimensionScores[r.strongest] + " of 100).</strong> " + esc(R[r.strongest].strengthNote) + "</div>";
    }
    h += footer() + "</div>";

    /* Pages 2 to 4: one per weakest dimension */
    r.weakest.forEach(function (dimId, idx) {
      var d = dimById(dimId);
      var band = r.dimensionBands[dimId];
      var block = R[dimId] && R[dimId].bands[band.id];
      if (!block) return;
      h += '<div class="r-page">' + topbar();
      h += '<div class="r-meta">Priority ' + (idx + 1) + " of " + r.weakest.length + "</div>";
      h += "<h1>" + esc(d.name) + ": " + r.dimensionScores[dimId] + " of 100</h1>";
      h += '<p class="r-muted">Band: ' + esc(band.name) + "</p>";
      h += "<p>" + esc(block.portrait) + "</p>";
      h += '<div class="r-dim-block"><div class="r-horizon">First 30 days</div><ul>';
      block.d30.forEach(function (a) { h += "<li>" + esc(a) + "</li>"; });
      h += '</ul></div><div class="r-dim-block"><div class="r-horizon">Days 30 to 90</div><ul>';
      block.d90.forEach(function (a) { h += "<li>" + esc(a) + "</li>"; });
      h += '</ul></div><div class="r-dim-block"><div class="r-horizon">Days 90 to 180</div><ul>';
      block.d180.forEach(function (a) { h += "<li>" + esc(a) + "</li>"; });
      h += "</ul></div>";
      h += '<div class="r-moat8">' + esc(block.moat8) + "</div>";
      h += footer() + "</div>";
    });

    /* Final page: CTA */
    h += '<div class="r-page"><div class="r-cta-page">' + topbar();
    h += "<h1>The score names the gap. Closing it is a conversation.</h1>";
    h += "<p style=\"max-width:60ch\">This roadmap is yours to run: hand it to your team or to whoever you already work with. If you want a second set of eyes, the people who built this Index will walk through your profile with you: what your score means, which gap to close first, and what a proof of concept on your weakest dimension would look like. 30 minutes, no slides, no pitch.</p>";
    h += '<div class="r-cta-url">' + esc(C.meta.bookingUrl.replace("https://", "")) + "</div>";
    h += '<p class="r-muted" style="margin-top:26px">' + esc(C.resultsCopy.reportDisclaimer) + "</p>";
    h += footer() + "</div></div>";

    $("report").innerHTML = h;
  }

  $("btnPdf").addEventListener("click", function () {
    renderReport();
    window.print();
  });

  /* ---- Dev helper for testing and calibration. Not linked in the UI. ----
     In the browser console:
       __devFill("low" | "mid" | "high" | "mixed")   answers everything and shows results */
  window.__devFill = function (profile) {
    var pick = function (i) {
      if (profile === "low") return 0;
      if (profile === "mid") return i % 2 === 0 ? 1 : 2;
      if (profile === "high") return 3;
      /* mixed: strong strategy and people, weak data and agentic */
      return { strategy: 3, people: 2, data: 0, process: 2, agentic: 1 }[flatQuestions[i].dimId] !== undefined
        ? { strategy: 3, people: 2, data: 0, process: 2, agentic: 1 }[flatQuestions[i].dimId]
        : 2;
    };
    state.capture = state.capture || { email: "test@moat8.ai", company: "Testco", industry: "Professional Services", size: "200 to 500", role: "CEO or Founder" };
    flatQuestions.forEach(function (item, i) { state.answers[item.q.id] = pick(i); });
    state.current = flatQuestions.length - 1;
    finish();
  };

})();
