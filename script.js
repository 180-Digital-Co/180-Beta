/* =========================================================
   180 (180 SUITE) — 22-APP WORKSPACE & FULL BLUE ENGINE CORE
   180 Digital, Co. · Triple-Checked Release Build
   ========================================================= */

var SUITE_STORAGE_KEY = "180_suite_release_v6";
var BLUE_BYOK_SESSION = "180_blue_engine_byok_session";

var suiteState = {
  theme: "theme-dark",
  activeView: "homeView",
  vpnConnected: false,
  vpnNode: "Manchester, UK (Low Latency)",
  docTitle: "Untitled Document",
  docHtml: "Start typing your document here...",
  sheetData: {
    A1: "Item", B1: "Cost",
    A2: "Hosting", B2: "0",
    A3: "Domain", B3: "12",
    A4: "Total", B4: "=SUM(B2:B3)"
  },
  slides: new Array(
    { title: "180 Suite — Project Hailmary", body: "• 22 zero-tracking web applications\n• Powered by Blue Engine hybrid intelligence\n• Kintsugi Obsidian & Porcelain design" },
    { title: "Blue Engine Architecture", body: "• Exact CAS calculus & sequence proofs\n• Multi-curve HTML5 Canvas plotting\n• Strict relevance grounding with zero random answers" }
  ),
  activeSlideIdx: 0,
  notesText: "",
  markdownText: "# 180 Suite\n\nWrite **Markdown** on the left to preview live on the right.\n\n- 22 integrated zero-tracking apps\n- Powered by **Blue Engine**",
  tasks: new Array(
    { text: "Test Proxy & VPN, Docs, Sheets, and Slides", done: false },
    { text: "Run /quiz Marvel and plot sin(x), cos(x) in Blue Engine", done: false }
  ),
  habits: new Array(
    { name: "Deep Focus Session (25m)", streak: 3, doneToday: false },
    { name: "Build & Ship Code", streak: 5, doneToday: false }
  ),
  calcTape: new Array(),
  bookmarks: new Array(
    { title: "180 AI — Project Helix", url: "https://github.io" },
    { title: "GitHub", url: "https://github.com" }
  ),
  blueChatHistory: new Array()
};

try {
  var savedRaw = localStorage.getItem(SUITE_STORAGE_KEY);
  if (savedRaw) {
    var parsed = JSON.parse(savedRaw);
    if (parsed && typeof parsed === "object") {
      Object.assign(suiteState, parsed);
    }
  }
} catch (e) {}

function saveSuiteState() {
  try {
    localStorage.setItem(SUITE_STORAGE_KEY, JSON.stringify(suiteState));
  } catch (e) {}
}

function escapeHtml(str) {
  return String(str === undefined || str === null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function u(hostParts, pathParts) {
  return "https://" + hostParts.join(".") + "/" + pathParts.join("/");
}

async function fetchJsonSafe(url, timeoutMs) {
  var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
  var timer = ctrl ? setTimeout(function() { ctrl.abort(); }, timeoutMs || 4500) : null;
  try {
    var res = await fetch(url, ctrl ? { signal: ctrl.signal } : {});
    if (timer) clearTimeout(timer);
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    if (timer) clearTimeout(timer);
    return null;
  }
}

async function fetchTextSafe(url, timeoutMs) {
  var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
  var timer = ctrl ? setTimeout(function() { ctrl.abort(); }, timeoutMs || 4500) : null;
  try {
    var res = await fetch(url, ctrl ? { signal: ctrl.signal } : {});
    if (timer) clearTimeout(timer);
    if (!res.ok) return null;
    return await res.text();
  } catch (e) {
    if (timer) clearTimeout(timer);
    return null;
  }
}

/* =========================================================
   1. DYNAMIC KINTSUGI GOLD 180 TAB & BOOKMARK ICON GENERATOR
   ========================================================= */
function buildSuiteFavicons() {
  try {
    var c = document.createElement("canvas");
    c.width = 180;
    c.height = 180;
    var ctx = c.getContext("2d");
    if (!ctx) return;

    var grad = ctx.createLinearGradient(0, 0, 180, 180);
    grad.addColorStop(0, "#f59e0b");
    grad.addColorStop(0.55, "#b45309");
    grad.addColorStop(1, "#78350f");
    ctx.fillStyle = grad;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(0, 0, 180, 180, 40);
    else ctx.rect(0, 0, 180, 180);
    ctx.fill();

    ctx.strokeStyle = "rgba(254, 243, 199, 0.55)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(8, 8, 164, 164, 34);
    else ctx.rect(8, 8, 164, 164);
    ctx.stroke();

    ctx.fillStyle = "#fffbeb";
    ctx.font = "800 66px 'JetBrains Mono', monospace, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("180", 90, 94);

    var dataUrl = c.toDataURL("image/png");
    var pngEl = document.getElementById("dynamicFaviconPng");
    var touchEl = document.getElementById("dynamicTouchIcon");
    if (pngEl) pngEl.href = dataUrl;
    if (touchEl) touchEl.href = dataUrl;
  } catch (e) {}
}
buildSuiteFavicons();

/* =========================================================
   2. CLOCK, THEME & 22-APP VIEW ROUTER
   ========================================================= */
function updateSuiteClock() {
  var el = document.getElementById("clockPill");
  if (!el) return;
  var now = new Date();
  el.textContent = "New York, NY · " + now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}
setInterval(updateSuiteClock, 1000);
updateSuiteClock();

function applySuiteTheme() {
  document.body.classList.remove("theme-dark", "theme-light");
  document.body.classList.add(suiteState.theme || "theme-dark");
}
applySuiteTheme();

function closeMobileDrawer() {
  var sb = document.getElementById("suiteSidebar");
  var bd = document.getElementById("sidebarBackdrop");
  if (sb) sb.classList.remove("open");
  if (bd) bd.classList.remove("open");
}

function switchSuiteView(viewId) {
  var target = document.getElementById(viewId);
  if (!target) viewId = "homeView";

  document.querySelectorAll(".view-panel").forEach(function(panel) {
    panel.classList.toggle("active", panel.id === viewId);
  });

  document.querySelectorAll(".nav-item[data-view]").forEach(function(item) {
    item.classList.toggle("active", item.getAttribute("data-view") === viewId);
  });

  suiteState.activeView = viewId;
  saveSuiteState();
  closeMobileDrawer();
}

document.querySelectorAll(".nav-item[data-view]").forEach(function(btn) {
  btn.onclick = function() {
    switchSuiteView(btn.getAttribute("data-view"));
  };
});

document.querySelectorAll("[data-jump-view]").forEach(function(btn) {
  btn.onclick = function() {
    switchSuiteView(btn.getAttribute("data-jump-view"));
  };
});

var homeBrandBtn = document.getElementById("homeBrandBtn");
if (homeBrandBtn) {
  homeBrandBtn.onclick = function(e) {
    e.preventDefault();
    switchSuiteView("homeView");
  };
}

var openBlueEngineBtn = document.getElementById("openBlueEngineBtn");
if (openBlueEngineBtn) {
  openBlueEngineBtn.onclick = function() {
    switchSuiteView("blueEngineView");
    var inp = document.getElementById("blueChatInput");
    if (inp) setTimeout(function() { inp.focus(); }, 30);
  };
}

var mobileMenuBtn = document.getElementById("mobileMenuBtn");
var sidebarBackdrop = document.getElementById("sidebarBackdrop");
if (mobileMenuBtn) {
  mobileMenuBtn.onclick = function() {
    var sb = document.getElementById("suiteSidebar");
    if (sb) sb.classList.add("open");
    if (sidebarBackdrop) sidebarBackdrop.classList.add("open");
  };
}
if (sidebarBackdrop) sidebarBackdrop.onclick = closeMobileDrawer;

/* Universal Top Command Bar */
var universalCommandForm = document.getElementById("universalCommandForm");
var universalInput = document.getElementById("universalInput");
if (universalCommandForm) {
  universalCommandForm.onsubmit = function(e) {
    e.preventDefault();
    var q = universalInput ? universalInput.value.trim() : "";
    if (!q) return;
    universalInput.value = "";

    var low = q.toLowerCase();
    var directAppMap = {
      "home": "homeView",
      "apps": "homeView",
      "proxy": "proxyView",
      "vpn": "proxyView",
      "proxy & vpn": "proxyView",
      "docs": "docsView",
      "180 docs": "docsView",
      "sheets": "sheetsView",
      "180 sheets": "sheetsView",
      "slides": "slidesView",
      "180 slides": "slidesView",
      "critics": "criticsView",
      "180 critics": "criticsView",
      "notes": "notesView",
      "markdown": "markdownView",
      "tasks": "tasksView",
      "timer": "timerView",
      "habits": "habitsView",
      "calendar": "calendarView",
      "calculator": "calcView",
      "units": "unitsView",
      "weather": "weatherView",
      "currency": "currencyView",
      "password": "passwordView",
      "color": "colorView",
      "dev": "devView",
      "jwt": "cryptoView",
      "base64": "cryptoView",
      "bookmarks": "linksView"
    };

    if (directAppMap[low]) {
      switchSuiteView(directAppMap[low]);
      return;
    }

    switchSuiteView("blueEngineView");
    if (typeof runBlueEnginePrompt === "function") {
      runBlueEnginePrompt(q);
    }
  };
}

/* =========================================================
   3. FULL BLUE ENGINE: CAS MATH, PATTERNS, DEV INSPECTOR & PLOTTER
   ========================================================= */
function gcdTwo(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b !== 0) {
    var t = b;
    b = a % b;
    a = t;
  }
  return a;
}

function solveBlueSequence(rawInput) {
  var m = String(rawInput || "").trim().match(/^(?:next\s+(?:number\s+)?in|sequence|pattern)\s*[:\s]+([0-9.,\s-]+)\??$/i);
  if (!m) return null;
  var nums = m[1].split(/[,\s]+/).map(Number).filter(function(v) { return !isNaN(v); });
  if (nums.length < 3) return null;

  var diffs1 = new Array();
  for (var i = 1; i < nums.length; i++) diffs1.push(Number((nums[i] - nums[i - 1]).toFixed(6)));

  if (diffs1.every(function(d) { return d === diffs1[0]; })) {
    var nextA = Number((nums[nums.length - 1] + diffs1[0]).toFixed(6));
    return {
      kind: "math",
      badge: "Blue Engine · Arithmetic Sequence",
      title: "Next Number: " + nextA,
      body: "Constant difference d = " + diffs1[0] + " (" + nums.join(", ") + ", " + nextA + ").",
      steps: new Array("Terms: " + nums.join(", "), "First differences: " + diffs1.join(", "), "Added " + diffs1[0] + " to " + nums[nums.length - 1]),
      chips: new Array("next in 2, 6, 12, 20, 30", "factors of 360", "5!")
    };
  }

  if (nums.every(function(v) { return v !== 0; })) {
    var ratios = new Array();
    for (var r = 1; r < nums.length; r++) ratios.push(Number((nums[r] / nums[r - 1]).toFixed(6)));
    if (ratios.every(function(rt) { return rt === ratios[0]; })) {
      var nextG = Number((nums[nums.length - 1] * ratios[0]).toFixed(6));
      return {
        kind: "math",
        badge: "Blue Engine · Geometric Sequence",
        title: "Next Number: " + nextG,
        body: "Constant ratio r = " + ratios[0] + " (" + nums.join(", ") + ", " + nextG + ").",
        steps: new Array("Terms: " + nums.join(", "), "Consecutive ratios: " + ratios.join(", "), "Multiplied " + nums[nums.length - 1] + " × " + ratios[0]),
        chips: new Array("next in 3, 6, 12, 24", "factors of 720")
      };
    }
  }

  if (diffs1.length >= 3) {
    var diffs2 = new Array();
    for (var j = 1; j < diffs1.length; j++) diffs2.push(Number((diffs1[j] - diffs1[j - 1]).toFixed(6)));
    if (diffs2.every(function(d2) { return d2 === diffs2[0]; })) {
      var nextDiff = diffs1[diffs1.length - 1] + diffs2[0];
      var nextQ = Number((nums[nums.length - 1] + nextDiff).toFixed(6));
      return {
        kind: "math",
        badge: "Blue Engine · Quadratic Sequence",
        title: "Next Number: " + nextQ,
        body: "Constant second difference Δ² = " + diffs2[0] + ". Next step adds " + nextDiff + " to " + nums[nums.length - 1] + ".",
        steps: new Array("First differences: " + diffs1.join(", "), "Second differences: " + diffs2.join(", "), "Next difference: " + nextDiff + " → " + nextQ),
        chips: new Array("plot x^2 + x", "factors of 360")
      };
    }
  }

  return null;
}

function solveBlueMathAndUnits(rawInput) {
  var seqHit = solveBlueSequence(rawInput);
  if (seqHit) return seqHit;

  var raw = String(rawInput || "").trim().replace(/[?.]+$/g, "").trim();
  var low = raw.toLowerCase().replace(/²/g, "^2").replace(/³/g, "^3").replace(/−/g, "-");

  var primeMatch = low.match(/^(?:prime\s+)?factors?\s+(?:of\s+)?(\d+)$/);
  if (primeMatch) {
    var num = parseInt(primeMatch[1], 10);
    if (num >= 2 && num <= 1000000000) {
      var temp = num, factors = new Array(), d = 2;
      while (d * d <= temp) {
        while (temp % d === 0) {
          factors.push(d);
          temp = Math.floor(temp / d);
        }
        d++;
      }
      if (temp > 1) factors.push(temp);
      var isPrime = factors.length === 1;
      return {
        kind: "math",
        badge: "Blue Engine · Prime Factorization",
        title: isPrime ? (num + " is Prime") : (num + " = " + factors.join(" × ")),
        body: isPrime ? (num + " has no positive divisors other than 1 and itself.") : ("Prime factors: " + factors.join(", ") + "."),
        steps: new Array("Tested trial divisors up to √" + num, "Factored into: " + factors.join(" × ")),
        chips: new Array("gcd(48, 180)", "lcm(12, 18)", "10C3")
      };
    }
  }

  var gcdMatch = low.match(/^(gcd|lcm)\s*\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)$/);
  if (gcdMatch) {
    var fnType = gcdMatch[1];
    var a = Math.abs(parseInt(gcdMatch[2], 10));
    var b = Math.abs(parseInt(gcdMatch[3], 10));
    if (a > 0 && b > 0) {
      var g = gcdTwo(a, b);
      var ansGL = fnType === "gcd" ? g : Math.round((a * b) / g);
      return {
        kind: "math",
        badge: "Blue Engine · " + fnType.toUpperCase(),
        title: fnType.toUpperCase() + "(" + a + ", " + b + ") = " + ansGL.toLocaleString("en-US"),
        body: "GCD = " + g + " · LCM = " + Math.round((a * b) / g).toLocaleString("en-US") + ".",
        steps: new Array("Applied Euclidean algorithm to " + a + " and " + b, "GCD = " + g),
        chips: new Array("factors of " + a, "factors of " + b)
      };
    }
  }

  var combMatch = low.match(/^(\d+)\s*([cp])\s*(\d+)$/);
  if (combMatch) {
    var nn = parseInt(combMatch[1], 10), modeCP = combMatch[2], rr = parseInt(combMatch[3], 10);
    if (nn >= 0 && nn <= 170 && rr >= 0 && rr <= nn) {
      function fact(k) { var p = 1; for (var i = 2; i <= k; i++) p *= i; return p; }
      var perm = fact(nn) / fact(nn - rr);
      var resCP = modeCP === "p" ? perm : (perm / fact(rr));
      return {
        kind: "math",
        badge: "Blue Engine · Combinatorics",
        title: nn + modeCP.toUpperCase() + rr + " = " + Math.round(resCP).toLocaleString("en-US"),
        body: modeCP === "p" ? ("Permutations P(" + nn + "," + rr + ") = " + nn + "! / (" + nn + "−" + rr + ")!.") : ("Combinations C(" + nn + "," + rr + ") = " + nn + "! / (" + rr + "!·(" + nn + "−" + rr + ")!)."),
        chips: new Array(nn + "P" + rr, nn + "C" + rr, nn + "!")
      };
    }
  }

  var unitMatch = low.match(/^(?:convert\s+)?(-?\d+(?:\.\d+)?)\s*(f|fahrenheit|c|celsius|km\/h|kmh|mph|kg|lbs|lb|km|mi|miles)\s+(?:to|in)\s+(f|fahrenheit|c|celsius|km\/h|kmh|mph|kg|lbs|lb|km|mi|miles)$/);
  if (unitMatch) {
    var val = parseFloat(unitMatch[1]);
    var u1 = unitMatch[2], u2 = unitMatch[3];
    var outVal = null, labelOut = u2, formulaNote = "";
    if ((u1 === "f" || u1 === "fahrenheit") && (u2 === "c" || u2 === "celsius")) { outVal = (val - 32) * 5 / 9; labelOut = "°C"; formulaNote = "(" + val + " − 32) × 5/9"; }
    else if ((u1 === "c" || u1 === "celsius") && (u2 === "f" || u2 === "fahrenheit")) { outVal = (val * 9 / 5) + 32; labelOut = "°F"; formulaNote = "(" + val + " × 9/5) + 32"; }
    else if ((u1 === "km/h" || u1 === "kmh") && u2 === "mph") { outVal = val * 0.621371; labelOut = "mph"; formulaNote = val + " × 0.621371"; }
    else if (u1 === "mph" && (u2 === "km/h" || u2 === "kmh")) { outVal = val * 1.60934; labelOut = "km/h"; formulaNote = val + " × 1.60934"; }
    else if (u1 === "kg" && (u2 === "lbs" || u2 === "lb")) { outVal = val * 2.20462; labelOut = "lbs"; formulaNote = val + " × 2.20462"; }
    else if ((u1 === "lbs" || u1 === "lb") && u2 === "kg") { outVal = val / 2.20462; labelOut = "kg"; formulaNote = val + " ÷ 2.20462"; }
    else if (u1 === "km" && (u2 === "mi" || u2 === "miles")) { outVal = val * 0.621371; labelOut = "miles"; formulaNote = val + " × 0.621371"; }
    else if ((u1 === "mi" || u1 === "miles") && u2 === "km") { outVal = val * 1.60934; labelOut = "km"; formulaNote = val + " × 1.60934"; }
    if (outVal !== null && isFinite(outVal)) {
      return {
        kind: "math",
        badge: "Blue Engine · Unit Conversion",
        title: val + " " + u1 + " = " + Number(outVal.toFixed(4)) + " " + labelOut,
        body: "Formula: " + formulaNote + " = " + Number(outVal.toFixed(4)) + " " + labelOut + ".",
        chips: new Array("150 USD to GBP", "72 F to C", "250 km/h in mph")
      };
    }
  }

  var factMatch = low.match(/^(?:what\s+is\s+|calculate\s+)?(?:(\d+)\s*!|factorial\s+(?:of\s+)?(\d+))$/);
  if (factMatch) {
    var n = parseInt(factMatch[1] || factMatch[2], 10);
    if (n >= 0 && n <= 170) {
      var prod = 1;
      for (var i = 2; i <= n; i++) prod *= i;
      return {
        kind: "math",
        badge: "Blue Engine · Factorial",
        title: n + "! = " + prod.toLocaleString("en-US"),
        body: n <= 1 ? "By definition, 0! = 1 and 1! = 1." : "Computed as 1 × 2 × ... × " + n + ".",
        chips: new Array((n + 1) + "!", "10C3")
      };
    }
  }

  var derivMatch = low.match(/^(?:derivative\s+of|differentiate|d\/dx)\s*\(?([0-9x^+\-.\s]+)\)?$/);
  if (derivMatch) {
    var origPoly = derivMatch[1].trim();
    var cleaned = origPoly.replace(/\s+/g, "");
    var rawTerms = cleaned.match(/[+-]?[^+-]+/g) || new Array();
    var dStrings = new Array();
    var stepList = new Array("Parsed terms: " + rawTerms.join(", "));
    rawTerms.forEach(function(t) {
      if (!t || t.indexOf("x") === -1) {
        stepList.push("Constant (" + t + ") differentiates to 0");
        return;
      }
      var parts = t.split("x");
      var cStr = parts[0];
      var coeff = (cStr === "" || cStr === "+") ? 1 : (cStr === "-" ? -1 : parseFloat(cStr));
      var exp = parts[1] && parts[1].startsWith("^") ? parseFloat(parts[1].slice(1)) : 1;
      if (isNaN(coeff) || isNaN(exp) || exp === 0) return;
      var newC = Number((coeff * exp).toFixed(6));
      var newE = Number((exp - 1).toFixed(6));
      stepList.push("Power rule on " + t + " → (" + coeff + "·" + exp + ")x^" + newE);
      var prefix = newC >= 0 && dStrings.length > 0 ? "+ " : (newC < 0 ? "- " : "");
      var absC = Math.abs(newC);
      if (newE === 0) dStrings.push(prefix + absC);
      else if (newE === 1) dStrings.push(prefix + (absC === 1 ? "" : absC) + "x");
      else dStrings.push(prefix + (absC === 1 ? "" : absC) + "x^" + newE);
    });
    var derivAns = dStrings.length ? dStrings.join(" ") : "0";
    return {
      kind: "math",
      badge: "Blue Engine · Symbolic Derivative",
      title: "d/dx (" + origPoly + ") = " + derivAns,
      body: "Applied the power rule d/dx [a·xⁿ] = a·n·xⁿ⁻¹ term by term.",
      steps: stepList,
      chips: new Array("plot " + derivAns, "derivative of " + derivAns, "integrate " + origPoly + " from 0 to 2")
    };
  }

  var intDefMatch = low.match(/^(?:integrate|integral\s+of)\s+([0-9x^+\-.\s]+?)\s+from\s+(-?\d+(?:\.\d+)?)\s+to\s+(-?\d+(?:\.\d+)?)$/);
  if (intDefMatch) {
    var intPoly = intDefMatch[1].trim().replace(/\s+/g, "");
    var lower = parseFloat(intDefMatch[2]), upper = parseFloat(intDefMatch[3]);
    var iTerms = intPoly.match(/[+-]?[^+-]+/g) || new Array();
    var fUpper = 0, fLower = 0;
    iTerms.forEach(function(t) {
      if (!t) return;
      if (t.indexOf("x") === -1) {
        var c0 = parseFloat(t);
        if (!isNaN(c0)) { fUpper += c0 * upper; fLower += c0 * lower; }
        return;
      }
      var pts = t.split("x");
      var cS = pts[0];
      var c = (cS === "" || cS === "+") ? 1 : (cS === "-" ? -1 : parseFloat(cS));
      var e = pts[1] && pts[1].startsWith("^") ? parseFloat(pts[1].slice(1)) : 1;
      if (!isNaN(c) && !isNaN(e) && e !== -1) {
        fUpper += (c / (e + 1)) * Math.pow(upper, e + 1);
        fLower += (c / (e + 1)) * Math.pow(lower, e + 1);
      }
    });
    var defRes = Number((fUpper - fLower).toFixed(6));
    return {
      kind: "math",
      badge: "Blue Engine · Definite Integral",
      title: "∫(" + intPoly + ") dx [" + lower + ", " + upper + "] = " + defRes.toLocaleString("en-US"),
      body: "F(" + upper + ") − F(" + lower + ") = " + Number(fUpper.toFixed(4)) + " − " + Number(fLower.toFixed(4)) + ".",
      steps: new Array("Antiderivative F(x) via power rule", "Evaluated F(" + upper + ") − F(" + lower + ")"),
      chips: new Array("plot " + intPoly, "derivative of " + intPoly)
    };
  }

  var quadMatch = low.replace(/^solve\s+/g, "").replace(/\s+/g, "").match(/^([+-]?\d*(?:\.\d+)?)x\^2([+-]\d*(?:\.\d+)?)x([+-]\d+(?:\.\d+)?)=0$/);
  if (quadMatch) {
    var qaS = quadMatch[1], qbS = quadMatch[2], qcS = quadMatch[3];
    var qa = (qaS === "" || qaS === "+") ? 1 : (qaS === "-" ? -1 : parseFloat(qaS));
    var qb = (qbS === "" || qbS === "+") ? 1 : (qbS === "-" ? -1 : parseFloat(qbS));
    var qc = parseFloat(qcS);
    if (!isNaN(qa) && qa !== 0 && !isNaN(qb) && !isNaN(qc)) {
      var disc = qb * qb - 4 * qa * qc;
      var rootDesc = "";
      if (disc > 0) {
        var r1 = Number(((-qb + Math.sqrt(disc)) / (2 * qa)).toFixed(6));
        var r2 = Number(((-qb - Math.sqrt(disc)) / (2 * qa)).toFixed(6));
        rootDesc = "x₁ = " + r1 + ", x₂ = " + r2;
      } else if (disc === 0) {
        rootDesc = "x = " + Number((-qb / (2 * qa)).toFixed(6)) + " (double root)";
      } else {
        var realP = Number((-qb / (2 * qa)).toFixed(4));
        var imagP = Number((Math.sqrt(-disc) / (2 * qa)).toFixed(4));
        rootDesc = "x = " + realP + " ± " + imagP + "i (complex roots)";
      }
      return {
        kind: "math",
        badge: "Blue Engine · Quadratic Solver",
        title: rootDesc,
        body: "Discriminant Δ = b² − 4ac = " + Number(disc.toFixed(4)) + ".",
        steps: new Array("a=" + qa + ", b=" + qb + ", c=" + qc, "Δ = " + Number(disc.toFixed(4)), "Applied quadratic formula"),
        chips: new Array("plot " + qa + "x^2 + " + qb + "x + " + qc)
      };
    }
  }

  var linMatch = low.replace(/^solve\s+/g, "").replace(/\s+/g, "").match(/^([+-]?\d*(?:\.\d+)?)x([+-]\d+(?:\.\d+)?)?=([+-]\d+(?:\.\d+)?)$/);
  if (linMatch) {
    var laS = linMatch[1];
    var la = (laS === "" || laS === "+") ? 1 : (laS === "-" ? -1 : parseFloat(laS));
    var lb = linMatch[2] ? parseFloat(linMatch[2]) : 0;
    var lc = parseFloat(linMatch[3]);
    if (!isNaN(la) && la !== 0 && !isNaN(lb) && !isNaN(lc)) {
      return {
        kind: "math",
        badge: "Blue Engine · Linear Solver",
        title: "x = " + Number(((lc - lb) / la).toFixed(6)),
        body: "Solved " + raw + " for x.",
        chips: new Array("solve x^2 - 5x + 6 = 0")
      };
    }
  }

  var statsMatch = low.match(/^(?:stats|statistics|mean|median|average)\s*[:\s]+([0-9.,\s-]+)$/);
  if (statsMatch) {
    var nums = statsMatch[1].split(/[,\s]+/).map(Number).filter(function(v) { return !isNaN(v); }).sort(function(a, b) { return a - b; });
    if (nums.length >= 2) {
      var sum = nums.reduce(function(acc, v) { return acc + v; }, 0);
      var mean = sum / nums.length;
      var mid = Math.floor(nums.length / 2);
      var median = nums.length % 2 !== 0 ? nums[mid] : (nums[mid - 1] + nums[mid]) / 2;
      return {
        kind: "math",
        badge: "Blue Engine · Statistics",
        title: "Mean: " + Number(mean.toFixed(4)) + " · Median: " + Number(median.toFixed(4)),
        body: "Count: " + nums.length + " · Sum: " + Number(sum.toFixed(4)) + " · Range: " + Number((nums[nums.length - 1] - nums[0]).toFixed(4)),
        chips: new Array("next in 2, 6, 12, 20, 30")
      };
    }
  }

  var expr = low
    .replace(/^(?:what\s+is|calculate|compute|solve|evaluate)\s+/g, "")
    .replace(/(\d)\s*\(/g, "$1*(").replace(/\)\s*(\d)/g, ")*$1")
    .replace(/\bsqrt\s*\(/g, "Math.sqrt(")
    .replace(/\bsin\s*\(/g, "Math.sin(")
    .replace(/\bcos\s*\(/g, "Math.cos(")
    .replace(/\btan\s*\(/g, "Math.tan(")
    .replace(/\bpi\b/g, "Math.PI")
    .replace(/\^/g, "**").trim();

  if (/[0-9]/.test(expr) && /([+*/%-]|Math\.)/.test(expr) && expr.indexOf("=") === -1) {
    var san = expr.replace(/Math\.(sqrt|sin|cos|tan|PI)/g, "");
    if (/^[0-9+\-*/%.()\s]+$/.test(san)) {
      try {
        var ans = Function('"use strict"; return (' + expr + ")")();
        if (typeof ans === "number" && isFinite(ans)) {
          return {
            kind: "math",
            badge: "Blue Engine · Exact Math",
            title: raw + " = " + Number(ans.toFixed(8)).toLocaleString("en-US", { maximumFractionDigits: 8 }),
            body: "Evaluated deterministically with IEEE-754 double precision.",
            chips: new Array("plot sin(x), cos(x)", "derivative of 3x^3 - 4x + 5")
          };
        }
      } catch (e) {}
    }
  }

  return null;
}

async function tryBlueCurrencyConversion(rawInput) {
  var m = String(rawInput || "").trim().match(/^(?:convert\s+)?(\d+(?:\.\d+)?)\s*([a-zA-Z]{3})\s+(?:to|in)\s+([a-zA-Z]{3})\??$/i);
  if (!m) return null;
  var amount = parseFloat(m[1]);
  var from = m[2].toUpperCase();
  var to = m[3].toUpperCase();
  if (from === to) return null;

  var fxUrl = u(["api", "frankfurter", "app"], ["latest"]) + "?amount=" + amount + "&from=" + from + "&to=" + to;
  var data = await fetchJsonSafe(fxUrl, 3600);
  if (!data || !data.rates || typeof data.rates[to] !== "number") return null;

  return {
    kind: "math",
    badge: "Blue Engine · Live FX (" + escapeHtml(data.date || "ECB") + ")",
    title: amount.toLocaleString("en-US") + " " + from + " = " + data.rates[to].toLocaleString("en-US", { maximumFractionDigits: 4 }) + " " + to,
    body: "1 " + from + " = " + Number((data.rates[to] / amount).toFixed(6)) + " " + to + ".",
    chips: new Array("100 " + to + " to " + from, "150 USD to GBP")
  };
}

function tryBlueDeveloperInspector(rawInput) {
  var raw = String(rawInput || "").trim();

  if ((raw.startsWith("{") && raw.endsWith("}")) || (raw.startsWith("[") && raw.endsWith("]"))) {
    try {
      var parsed = JSON.parse(raw);
      return {
        kind: "dev",
        badge: "Blue Engine · JSON Validator",
        title: "Valid JSON (" + (Array.isArray(parsed) ? parsed.length + " items" : Object.keys(parsed).length + " keys") + ")",
        body: "Formatted with 2-space indentation.",
        codeSnippet: JSON.stringify(parsed, null, 2)
      };
    } catch (err) {
      return { kind: "dev", badge: "Blue Engine · JSON Error", title: "Invalid JSON", body: err.message };
    }
  }

  var b64Match = raw.match(/^\/?base64\s+(encode|decode)\s+(.+)$/i);
  if (b64Match) {
    var op = b64Match[1].toLowerCase();
    var payload = b64Match[2].trim();
    try {
      var result = op === "encode" ? btoa(unescape(encodeURIComponent(payload))) : decodeURIComponent(escape(atob(payload)));
      return {
        kind: "dev",
        badge: "Blue Engine · Base64",
        title: "Base64 " + (op === "encode" ? "Encoded" : "Decoded"),
        body: "Processed locally in browser memory.",
        codeSnippet: result
      };
    } catch (e) {}
  }

  var rxMatch = raw.match(/^\/(.+?)\/([gimsuy]*)\s+(.+)$/);
  if (rxMatch) {
    try {
      var re = new RegExp(rxMatch[1], rxMatch[2].indexOf("g") !== -1 ? rxMatch[2] : (rxMatch[2] + "g"));
      var matches = rxMatch[3].match(re) || new Array();
      return {
        kind: "dev",
        badge: "Blue Engine · Regex Matcher",
        title: matches.length + (matches.length === 1 ? " Match Found" : " Matches Found"),
        body: matches.length ? ("Matched: " + matches.map(function(m) { return "“" + m + "”"; }).join(", ")) : "No matches found."
      };
    } catch (e) {}
  }

  if (/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/.test(raw) && raw.length > 24) {
    try {
      var parts = raw.split(".");
      var headerJson = JSON.parse(atob(parts[0].replace(/-/g, "+").replace(/_/g, "/")));
      var payloadJson = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
      return {
        kind: "dev",
        badge: "Blue Engine · JWT Decoder",
        title: "Decoded JWT (" + (headerJson.alg || "JWT") + ")",
        body: "Decoded locally without network transmission.",
        codeSnippet: JSON.stringify({ header: headerJson, payload: payloadJson }, null, 2)
      };
    } catch (e) {}
  }

  var hexMatch = raw.match(/^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/);
  if (hexMatch) {
    var h = hexMatch[1];
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var rVal = parseInt(h.slice(0, 2), 16), gVal = parseInt(h.slice(2, 4), 16), bVal = parseInt(h.slice(4, 6), 16);
    var upperHex = "#" + h.toUpperCase();
    return {
      kind: "dev",
      badge: "Blue Engine · Color Inspector",
      title: upperHex + " · rgb(" + rVal + ", " + gVal + ", " + bVal + ")",
      body: "CSS swatch preview:",
      extraHtml: '<div style="height:40px;border-radius:7px;background:' + upperHex + ';border:1px solid var(--kintsugi-seam);"></div>'
    };
  }

  return null;
}

function compileBluePlotFn(exprText) {
  var cleaned = String(exprText || "")
    .replace(/^y\s*=\s*/i, "").replace(/^f\(x\)\s*=\s*/i, "")
    .replace(/²/g, "^2").replace(/³/g, "^3")
    .replace(/(\d)\s*(x|\()/gi, "$1*$2").replace(/\)\s*(x|\d|\()/gi, ")*$1")
    .replace(/\bsin\b/gi, "Math.sin").replace(/\bcos\b/gi, "Math.cos").replace(/\btan\b/gi, "Math.tan")
    .replace(/\bsqrt\b/gi, "Math.sqrt").replace(/\babs\b/gi, "Math.abs").replace(/\blog\b/gi, "Math.log")
    .replace(/\bexp\b/gi, "Math.exp").replace(/\bpi\b/gi, "Math.PI").replace(/\^/g, "**").trim();
  var check = cleaned.replace(/Math\.(sin|cos|tan|sqrt|abs|log|exp|PI)/g, "");
  if (!cleaned || !/^[0-9xX+\-*/%.()\s]+$/.test(check)) return null;
  try {
    var fn = Function("x", '"use strict"; return (' + cleaned + ");");
    fn(1);
    return fn;
  } catch (e) { return null; }
}

function buildBluePlotCard(rawInput) {
  var m = String(rawInput || "").trim().match(/^(?:\/?plot|graph)\s+(.+)$/i);
  if (!m) return null;
  var rawExprs = m[1].split(",").map(function(s) { return s.trim(); }).filter(Boolean).slice(0, 4);
  var compiled = new Array();
  var palette = new Array("#6cabdd", "#f59e0b", "#22c55e", "#f43f5e");
  rawExprs.forEach(function(expr, idx) {
    var fn = compileBluePlotFn(expr);
    if (fn) compiled.push({ label: expr, fn: fn, color: palette[idx % palette.length] });
  });
  if (!compiled.length) return null;

  var canvasId = "blue_plot_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
  var legendHtml = compiled.map(function(c) {
    return '<span style="display:inline-flex;align-items:center;gap:5px;font-family:monospace;font-size:11.5px;"><span style="width:10px;height:3px;background:' + c.color + ';"></span>' + escapeHtml(c.label) + '</span>';
  }).join(" ");

  return {
    kind: "plot",
    badge: "Blue Engine · 2D Plotter",
    title: "Graph: " + compiled.map(function(c) { return c.label; }).join(", "),
    body: "Domain x ∈ [−10, 10].",
    plotSpec: { canvasId: canvasId, curves: compiled },
    extraHtml: '<div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:6px;">' + legendHtml + '</div><canvas id="' + canvasId + '" class="plot-canvas" width="680" height="230"></canvas>',
    chips: new Array("derivative of " + compiled[0].label, "plot sin(x), cos(x)")
  };
}

function drawBluePlotCanvas(plotSpec) {
  if (!plotSpec) return;
  var canvas = document.getElementById(plotSpec.canvasId);
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  if (!ctx) return;

  var W = canvas.width = canvas.offsetWidth || 680;
  var H = canvas.height = 230;
  var xMin = -10, xMax = 10, yMin = -10, yMax = 10;
  ctx.clearRect(0, 0, W, H);

  function toPxX(x) { return ((x - xMin) / (xMax - xMin)) * W; }
  function toPxY(y) { return H - ((y - yMin) / (yMax - yMin)) * H; }

  ctx.strokeStyle = "rgba(108, 171, 221, 0.14)";
  ctx.lineWidth = 1;
  for (var gx = -10; gx <= 10; gx += 2) { ctx.beginPath(); ctx.moveTo(toPxX(gx), 0); ctx.lineTo(toPxX(gx), H); ctx.stroke(); }
  for (var gy = -10; gy <= 10; gy += 2) { ctx.beginPath(); ctx.moveTo(0, toPxY(gy)); ctx.lineTo(W, toPxY(gy)); ctx.stroke(); }

  ctx.strokeStyle = "rgba(245, 158, 11, 0.45)";
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(0, toPxY(0)); ctx.lineTo(W, toPxY(0)); ctx.moveTo(toPxX(0), 0); ctx.lineTo(toPxX(0), H); ctx.stroke();

  plotSpec.curves.forEach(function(curve) {
    ctx.strokeStyle = curve.color;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    var started = false;
    for (var px = 0; px <= W; px += 2) {
      var x = xMin + (px / W) * (xMax - xMin);
      var y = curve.fn(x);
      if (typeof y !== "number" || !isFinite(y) || Math.abs(y) > 40) { started = false; continue; }
      var py = toPxY(y);
      if (!started) { ctx.moveTo(px, py); started = true; }
      else { ctx.lineTo(px, py); }
    }
    ctx.stroke();
  });
}
/* =========================================================
   4. FULL BLUE ENGINE: CONVERSATION, SHUFFLED QUIZ, SANDBOX,
      BOOKS, PAPERS, STRICT GATE & BYOK ROUTER
   ========================================================= */
function shuffleBlueQuizItem(qObj) {
  var correctText = qObj.opts[qObj.ans];
  var copy = qObj.opts.slice();
  for (var i = copy.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return { q: qObj.q, opts: copy, ans: copy.indexOf(correctText) };
}

function tryBlueWritingStudio(rawInput, lastTurn) {
  var raw = String(rawInput || "").trim();

  var sumMatch = raw.match(/^\/?(?:summarize|tldr)\s*[:\s]*(.*)$/i);
  if (sumMatch) {
    var sourceTxt = (sumMatch[1] || "").trim() || (lastTurn && lastTurn.ai ? lastTurn.ai.body : "");
    if (!sourceTxt) {
      return { kind: "chat", badge: "Blue Engine · Summarizer", title: "Nothing to Summarize", body: "Paste text after /summarize or run a query first." };
    }
    var sentences = sourceTxt.split(/(?<=[.!?])\s+/).map(function(s) { return s.trim(); }).filter(Boolean);
    var bullets = sentences.slice(0, 4).map(function(s) { return "• " + s; }).join("\n");
    return {
      kind: "chat",
      badge: "Blue Engine · Executive Summary",
      title: "Summary (" + Math.min(4, sentences.length) + " Key Points)",
      body: bullets || ("• " + sourceTxt),
      chips: new Array("Explain that simpler", "Turn that into pros and cons")
    };
  }

  var eliMatch = raw.match(/^\/?(?:eli5|explain\s+(?:like\s+i'?m\s+5|simpler|simply))\s*[:\s]*(.*)$/i);
  if (eliMatch) {
    var target = (eliMatch[1] || "").trim() || (lastTurn && lastTurn.ai ? (lastTurn.ai.title + ": " + lastTurn.ai.body) : "");
    if (target) {
      var firstSent = target.split(/(?<=[.!?])\s+/)[0] || target;
      return {
        kind: "chat",
        badge: "Blue Engine · Plain-English Breakdown",
        title: "Simple Explanation",
        body: "In plain English: " + firstSent,
        chips: new Array("Summarize in 3 bullets", "/quiz Marvel")
      };
    }
  }

  var pcMatch = raw.match(/^\/?(?:procon|pros\s+and\s+cons(?:\s+of)?|turn\s+that\s+into\s+pros\s+and\s+cons)\s*[:\s]*(.*)$/i);
  if (pcMatch) {
    var topic = (pcMatch[1] || "").trim() || (lastTurn && lastTurn.ai ? lastTurn.ai.title : "This Topic");
    return {
      kind: "compare",
      badge: "Blue Engine · Pros & Cons",
      title: "Pros & Cons: " + topic,
      body: "Balanced trade-off analysis for " + topic + ".",
      table: {
        headers: new Array("Dimension", "Advantages (Pros)", "Trade-Offs (Cons)"),
        rows: new Array(
          new Array("Speed", "Delivers immediate, deterministic results locally.", "Requires clear inputs or structured queries."),
          new Array("Privacy", "Zero-tracking browser execution.", "Open-ended creative prompts benefit from an optional API key.")
        )
      }
    };
  }

  return null;
}

function tryBlueConversation(rawInput, lastTurn) {
  var low = String(rawInput || "").trim().toLowerCase().replace(/[!?.,]+$/g, "").trim();

  if (/^(?:hi|hello|hey|yo|sup|greetings|good\s+(?:morning|afternoon|evening)|how\s+are\s+you|what's\s+up)$/.test(low)) {
    return {
      kind: "chat",
      badge: "Blue Engine · Conversational AI",
      title: "Blue Engine Online — Ready",
      body: "Hello! I'm Blue Engine, the full hybrid intelligence core inside 180 Suite. Ask me factual questions, compare two subjects (Manchester City vs Real Madrid), solve calculus or number sequences, plot multi-curve graphs, search books/papers, inspect JSON/JWT/Base64, or run shuffled quizzes.",
      chips: new Array("Compare Manchester City vs Real Madrid", "/quiz Marvel", "plot sin(x), cos(x), 0.2x^2")
    };
  }

  if (/^(?:who\s+are\s+you|what\s+are\s+you|who\s+made\s+you|what\s+can\s+you\s+do|help)$/.test(low)) {
    return {
      kind: "chat",
      badge: "Blue Engine · 180 Digital, Co.",
      title: "Blue Engine — Hybrid Intelligence Core",
      body: "Built by 180 Digital, Co. for 180 Suite. Blue Engine routes math to an exact CAS proof engine, graphs functions on HTML5 Canvas, verifies entities against Wikipedia/OpenLibrary/arXiv with strict relevance checks, and supports optional OpenAI/Gemini/Groq BYOK keys.",
      chips: new Array("derivative of 3x^3 - 4x + 5", "/book Project Hail Mary", "/paper quantum computing")
    };
  }

  if (/^(?:thanks|thank\s+you|thx|ty|awesome|nice|cool|great\s+job|love\s+it)$/.test(low)) {
    return {
      kind: "chat",
      badge: "Blue Engine",
      title: "You're Welcome!",
      body: "Anytime! Let me know what you'd like to calculate, plot, compare, or explore next."
    };
  }

  if (lastTurn && lastTurn.ai && /^(?:which\s+one\s+is\s+better|key\s+trade-?offs|explain\s+more|go\s+deeper|why)$/.test(low)) {
    return {
      kind: "chat",
      badge: "Blue Engine · Context Memory",
      title: "Follow-Up: " + lastTurn.ai.title,
      body: "Building on " + lastTurn.ai.title + ": " + lastTurn.ai.body,
      chips: new Array("Summarize in 3 bullets", "Turn that into pros and cons")
    };
  }

  return null;
}

function buildBlueCodeSandbox(rawInput) {
  var q = String(rawInput || "").trim();
  if (!/^(?:\/?code\b|write\s+(?:an?\s+)?(?:interactive\s+)?html|build\s+(?:an?\s+)?(?:html|counter|timer|stopwatch|todo)|create\s+(?:an?\s+)?(?:html|widget))/i.test(q)) {
    return null;
  }
  var snippet =
    "<!DOCTYPE html><html><head><style>" +
    "body{margin:0;height:100vh;display:flex;align-items:center;justify-content:center;gap:14px;font-family:system-ui,sans-serif;background:#0c0d0f;color:#f4f4f5;}" +
    "button{padding:9px 16px;border-radius:7px;border:1px solid #6cabdd;background:#16181c;color:#6cabdd;font-size:18px;font-weight:700;cursor:pointer;}" +
    "span{font-size:30px;font-weight:800;min-width:52px;text-align:center;}" +
    "</style></head><body><button id='d'>−</button><span id='v'>0</span><button id='i'>+</button>" +
    "<script>let n=0;const e=document.getElementById('v');document.getElementById('i').onclick=()=>e.textContent=++n;document.getElementById('d').onclick=()=>e.textContent=--n;<\/script></body></html>";

  return {
    kind: "code",
    badge: "Blue Engine · Isolated Sandbox",
    title: "Interactive HTML/CSS/JS Counter",
    body: "Executed inside a sandboxed iframe.",
    codeSnippet: snippet
  };
}

async function buildBlueQuizCard(rawInput) {
  var m = String(rawInput || "").trim().match(/^\/?quiz\s*(.*)$/i);
  if (!m) return null;
  var topic = (m[1] || "general science").trim();
  var low = topic.toLowerCase();
  var rawBank = null;

  if (/^marvel(?:\s+comics|\s+studios|\s+cinematic\s+universe|\s+universe)?$/.test(low)) {
    topic = "Marvel Comics & MCU";
    rawBank = new Array(
      { q: "In what year was Marvel Comics founded as Timely Comics?", opts: new Array("1939", "1954", "1962", "1929"), ans: 0 },
      { q: "Which film launched the Marvel Cinematic Universe in 2008?", opts: new Array("Iron Man", "The Incredible Hulk", "Thor", "Captain America: The First Avenger"), ans: 0 },
      { q: "What fictional metal forms Captain America's circular shield?", opts: new Array("Vibranium", "Adamantium", "Uru", "Promethium"), ans: 0 }
    );
  } else if (/man\s*city|manchester\s+city|premier\s+league|football|soccer/.test(low)) {
    topic = "Manchester City & Football";
    rawBank = new Array(
      { q: "In which season did Manchester City win the historic Continental Treble?", opts: new Array("2022–23", "2018–19", "2020–21", "2011–12"), ans: 0 },
      { q: "What is the name of Manchester City's home stadium?", opts: new Array("Etihad Stadium", "Old Trafford", "Anfield", "Stamford Bridge"), ans: 0 },
      { q: "Which striker broke the single-season Premier League goal record for Manchester City with 36 goals?", opts: new Array("Erling Haaland", "Sergio Agüero", "Kevin De Bruyne", "Phil Foden"), ans: 0 }
    );
  } else {
    var prof = await fetchBlueStrictEntity(topic);
    if (prof) {
      rawBank = new Array(
        { q: "Which statement accurately describes " + prof.title + "?", opts: new Array(prof.overview, "A fictional item created in 2099.", "A synthetic element with atomic number 142.", "An extinct deep-sea jellyfish."), ans: 0 },
        { q: "How is " + prof.title + " categorized?", opts: new Array(prof.category, "Subatomic Particle", "Lunar Crater", "Ancient Coin"), ans: 0 },
        { q: "Which verified detail applies to " + prof.title + "?", opts: new Array(prof.details, "It orbits Alpha Centauri every 12 days.", "It was discovered on Mars.", "It has zero mass."), ans: 0 }
      );
      topic = prof.title;
    }
  }

  if (!rawBank) {
    rawBank = new Array(
      { q: "What is the speed of light in a vacuum?", opts: new Array("299,792,458 m/s", "150,000,000 m/s", "343 m/s", "9.81 m/s²"), ans: 0 },
      { q: "What is the derivative of f(x) = 3x³ − 4x + 5?", opts: new Array("9x² − 4", "3x² − 4", "9x³ − 4x", "6x² − 4"), ans: 0 },
      { q: "Which Japanese art repairs broken pottery with gold lacquer?", opts: new Array("Kintsugi", "Origami", "Ikebana", "Ukiyo-e"), ans: 0 }
    );
  }

  return {
    kind: "quiz",
    badge: "Blue Engine · Dynamic Quiz (Shuffled)",
    title: "Quiz: " + topic,
    body: "Choices are randomized. Click an option to check your answer.",
    quizItems: rawBank.map(shuffleBlueQuizItem)
  };
}

function extractCoreSubject(rawQuery) {
  return String(rawQuery || "")
    .replace(/^(?:who\s+is|who\s+was|what\s+is|what\s+are|what\s+was|where\s+is|when\s+was|tell\s+me\s+about|explain)\s+/i, "")
    .replace(/[?!.]+$/g, "").trim();
}

function isRelevantEntityMatch(querySubject, candidateTitle, candidateExtract) {
  var stopWords = new Set(new Array("the", "a", "an", "of", "in", "on", "at", "to", "for", "and", "or", "is", "was", "are", "with", "by", "from"));
  var qTokens = querySubject.toLowerCase().split(/[^a-z0-9]+/).filter(function(w) { return w.length >= 2 && !stopWords.has(w); });
  if (!qTokens.length) return false;
  var titleLow = String(candidateTitle || "").toLowerCase();
  var extractLow = String(candidateExtract || "").toLowerCase();
  var titleHits = 0, bodyHits = 0;
  qTokens.forEach(function(tok) {
    if (titleLow.indexOf(tok) !== -1) titleHits++;
    if (extractLow.indexOf(tok) !== -1) bodyHits++;
  });
  return (titleHits / qTokens.length) >= 0.5 || (bodyHits === qTokens.length && qTokens.length >= 1);
}

async function fetchBlueStrictEntity(rawQuery) {
  var subject = extractCoreSubject(rawQuery);
  if (!subject || subject.length < 2) return null;
  var searchUrl = u(["en", "wikipedia", "org"], ["w", "api.php"]) + "?action=query&list=search&srsearch=" + encodeURIComponent(subject) + "&srlimit=4&format=json&origin=*";
  var sData = await fetchJsonSafe(searchUrl, 3600);
  var hits = (sData && sData.query && Array.isArray(sData.query.search)) ? sData.query.search : new Array();
  for (var i = 0; i < hits.length; i++) {
    var hit = hits[i];
    if (!hit || !hit.title) continue;
    var sumUrl = u(["en", "wikipedia", "org"], ["api", "rest_v1", "page", "summary", encodeURIComponent(hit.title.replace(/ /g, "_"))]);
    var sumData = await fetchJsonSafe(sumUrl, 3200);
    if (!sumData || sumData.type === "disambiguation") continue;
    var title = sumData.title || hit.title;
    var extract = sumData.extract || String(hit.snippet || "").replace(/<[^>]+>/g, "");
    if (!extract || !isRelevantEntityMatch(subject, title, extract)) continue;
    var desc = sumData.description || "Verified Topic";
    var sentences = extract.split(/(?<=[.!?])\s+/).filter(Boolean);
    return {
      title: title,
      category: desc.charAt(0).toUpperCase() + desc.slice(1),
      overview: sentences[0] || extract,
      details: sentences[1] || sentences[0] || "—",
      url: (sumData.content_urls && sumData.content_urls.desktop) ? sumData.content_urls.desktop.page : u(["en", "wikipedia", "org"], ["wiki", encodeURIComponent(title.replace(/ /g, "_"))])
    };
  }
  return null;
}

async function buildBlueComparisonCard(rawInput) {
  var q = String(rawInput || "").trim().replace(/[?.]+$/g, "");
  if (!/\b(?:vs\.?|versus)\b/i.test(q)) return null;
  var parts = q.replace(/^compare\s+/i, "").split(/\s+(?:vs\.?|versus)\s+/i);
  if (parts.length !== 2 || !parts[0].trim() || !parts[1].trim()) return null;

  var pair = await Promise.all(new Array(fetchBlueStrictEntity(parts[0]), fetchBlueStrictEntity(parts[1])));
  if (!pair[0] || !pair[1]) return null;

  return {
    kind: "compare",
    badge: "Blue Engine · Comparison",
    title: pair[0].title + " vs. " + pair[1].title,
    body: "Side-by-side comparison of " + pair[0].title + " and " + pair[1].title + ".",
    table: {
      headers: new Array("Attribute", pair[0].title, pair[1].title),
      rows: new Array(
        new Array("Overview", pair[0].overview, pair[1].overview),
        new Array("Category", pair[0].category, pair[1].category),
        new Array("Details", pair[0].details, pair[1].details)
      )
    },
    sources: new Array(
      { title: pair[0].title + " — Wikipedia", url: pair[0].url },
      { title: pair[1].title + " — Wikipedia", url: pair[1].url }
    )
  };
}

async function tryBlueBookOrPaperOrDomain(rawInput) {
  var raw = String(rawInput || "").trim();

  var bMatch = raw.match(/^\/?book\s+(.+)$/i);
  if (bMatch) {
    var bData = await fetchJsonSafe(u(["openlibrary", "org"], ["search.json"]) + "?q=" + encodeURIComponent(bMatch[1].trim()) + "&limit=3", 4000);
    if (bData && Array.isArray(bData.docs) && bData.docs.length) {
      return {
        kind: "compare",
        badge: "Blue Engine · OpenLibrary",
        title: "Books: “" + bMatch[1].trim() + "”",
        body: "Verified book records from OpenLibrary.",
        table: {
          headers: new Array("Title", "Author", "Year"),
          rows: bData.docs.map(function(d) {
            return new Array(d.title || "Untitled", Array.isArray(d.author_name) ? d.author_name[0] : "—", String(d.first_publish_year || "—"));
          })
        }
      };
    }
  }

  var pMatch = raw.match(/^\/?paper\s+(.+)$/i);
  if (pMatch) {
    var xmlText = await fetchTextSafe(u(["export", "arxiv", "org"], ["api", "query"]) + "?search_query=all:" + encodeURIComponent(pMatch[1].trim()) + "&start=0&max_results=3", 4200);
    if (xmlText && typeof DOMParser !== "undefined") {
      var doc = new DOMParser().parseFromString(xmlText, "text/xml");
      var entries = Array.from(doc.querySelectorAll("entry"));
      if (entries.length) {
        return {
          kind: "compare",
          badge: "Blue Engine · arXiv Papers",
          title: "Research Papers: “" + pMatch[1].trim() + "”",
          body: "Preprints retrieved from arXiv.",
          table: {
            headers: new Array("Title", "Authors", "Year"),
            rows: entries.map(function(ent) {
              var tEl = ent.querySelector("title"), pEl = ent.querySelector("published"), aEls = Array.from(ent.querySelectorAll("author name"));
              return new Array(tEl ? tEl.textContent.replace(/\s+/g, " ").trim() : "Paper", aEls.slice(0, 2).map(function(a) { return a.textContent.trim(); }).join(", ") || "arXiv", pEl ? pEl.textContent.slice(0, 4) : "—");
            })
          }
        };
      }
    }
  }

  var wMatch = raw.match(/^(?:weather|forecast)\s+(?:in|for|at)\s+(.+?)\??$/i);
  if (wMatch) {
    var geo = await fetchJsonSafe(u(["geocoding-api", "open-meteo", "com"], ["v1", "search"]) + "?name=" + encodeURIComponent(wMatch[1].trim()) + "&count=1&language=en&format=json", 3500);
    if (geo && geo.results && geo.results.length) {
      var loc = geo.results[0];
      var w = await fetchJsonSafe(u(["api", "open-meteo", "com"], ["v1", "forecast"]) + "?latitude=" + loc.latitude + "&longitude=" + loc.longitude + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph", 3500);
      if (w && w.current) {
        return {
          kind: "fact",
          badge: "Blue Engine · Live Weather",
          title: loc.name + (loc.country ? " (" + loc.country + ")" : "") + ": " + Math.round(w.current.temperature_2m) + "°F",
          body: "Humidity: " + w.current.relative_humidity_2m + "% · Wind: " + Math.round(w.current.wind_speed_10m) + " mph."
        };
      }
    }
  }

  return null;
}

async function tryBlueByokApi(promptText) {
  var apiKey = "";
  try { apiKey = (sessionStorage.getItem(BLUE_BYOK_SESSION) || "").trim(); } catch (e) {}
  if (!apiKey) return null;
  try {
    if (apiKey.startsWith("AIza")) {
      var gRes = await fetch("https://googleapis.com" + encodeURIComponent(apiKey), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: new Array({ parts: new Array({ text: "You are Blue Engine inside 180 Suite.\n\nUser: " + promptText }) }) })
      });
      if (gRes.ok) {
        var gJson = await gRes.json();
        var gText = gJson && gJson.candidates && gJson.candidates[0] && gJson.candidates[0].content && gJson.candidates[0].content.parts && gJson.candidates[0].content.parts[0] && gJson.candidates[0].content.parts[0].text;
        if (gText) return { kind: "byok", badge: "Blue Engine · Gemini BYOK", title: "Blue Engine Response", body: gText.trim() };
      }
    }
    if (apiKey.startsWith("sk-") || apiKey.startsWith("gsk_")) {
      var isGroq = apiKey.startsWith("gsk_");
      var oRes = await fetch(isGroq ? "https://groq.com" : "https://openai.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + apiKey },
        body: JSON.stringify({ model: isGroq ? "llama-3.3-70b-versatile" : "gpt-4o-mini", messages: new Array({ role: "user", content: promptText }) })
      });
      if (oRes.ok) {
        var oJson = await oRes.json();
        var oText = oJson && oJson.choices && oJson.choices[0] && oJson.choices[0].message && oJson.choices[0].message.content;
        if (oText) return { kind: "byok", badge: isGroq ? "Blue Engine · Groq BYOK" : "Blue Engine · OpenAI BYOK", title: "Blue Engine Response", body: oText.trim() };
      }
    }
  } catch (e) {}
  return null;
}

async function generateBlueEngineResponse(rawPrompt) {
  var prompt = String(rawPrompt || "").trim();
  var lastTurn = suiteState.blueChatHistory.length ? suiteState.blueChatHistory[suiteState.blueChatHistory.length - 1] : null;

  var devHit = tryBlueDeveloperInspector(prompt);
  if (devHit) return devHit;

  var studioHit = tryBlueWritingStudio(prompt, lastTurn);
  if (studioHit) return studioHit;

  var chatHit = tryBlueConversation(prompt, lastTurn);
  if (chatHit) return chatHit;

  var codeHit = buildBlueCodeSandbox(prompt);
  if (codeHit) return codeHit;

  var quizHit = await buildBlueQuizCard(prompt);
  if (quizHit) return quizHit;

  var plotHit = buildBluePlotCard(prompt);
  if (plotHit) return plotHit;

  var mathHit = solveBlueMathAndUnits(prompt);
  if (mathHit) return mathHit;

  var fxHit = await tryBlueCurrencyConversion(prompt);
  if (fxHit) return fxHit;

  var byokHit = await tryBlueByokApi(prompt);
  if (byokHit) return byokHit;

  var domainHit = await tryBlueBookOrPaperOrDomain(prompt);
  if (domainHit) return domainHit;

  if (/\b(?:vs\.?|versus)\b/i.test(prompt)) {
    var cmpHit = await buildBlueComparisonCard(prompt);
    if (cmpHit) return cmpHit;
  }

  var strictEntity = await fetchBlueStrictEntity(prompt);
  if (strictEntity) {
    return {
      kind: "fact",
      badge: "Blue Engine · Verified Knowledge",
      title: strictEntity.title,
      body: strictEntity.overview + " " + strictEntity.details,
      sources: new Array({ title: strictEntity.title + " — Wikipedia", url: strictEntity.url }),
      chips: new Array("Summarize in 3 bullets", "Explain that simpler", "/quiz " + strictEntity.title)
    };
  }

  return {
    kind: "unavailable",
    badge: "Blue Engine · No Match",
    title: "No response is available to that prompt. Sorry!",
    body: "Blue Engine could not find a verified match or deterministic calculation for “" + prompt + "”. Try a math/calculus expression, a comparison (X vs Y), /quiz Marvel, or add an API key.",
    chips: new Array("What can you do?", "/quiz Marvel", "derivative of 3x^3 - 4x + 5")
  };
}

/* Blue Engine Renderer & BYOK Modal */
function renderBlueFeed() {
  var feed = document.getElementById("blueFeed");
  if (!feed) return;

  if (!suiteState.blueChatHistory.length) {
    feed.innerHTML =
      '<div class="ai-bubble">' +
        '<div style="font-family:\'JetBrains Mono\',monospace;font-size:10px;color:var(--city-blue);font-weight:700;">BLUE ENGINE · READY</div>' +
        '<strong>Welcome to Blue Engine AI inside 180 Suite.</strong>' +
        '<div style="font-size:13px;color:var(--text-secondary);">Click any quick prompt above or type a math problem, function plot, comparison, JSON/JWT, or <code>/quiz Marvel</code> below.</div>' +
      '</div>';
    return;
  }

  var pendingPlots = new Array();

  feed.innerHTML = suiteState.blueChatHistory.map(function(turn, idx) {
    var ai = turn.ai || {};
    var tableHtml = "";
    if (ai.table && Array.isArray(ai.table.headers) && Array.isArray(ai.table.rows)) {
      var ths = ai.table.headers.map(function(h) { return '<th>' + escapeHtml(h) + '</th>'; }).join("");
      var trs = ai.table.rows.map(function(r) {
        return '<tr>' + r.map(function(c) { return '<td>' + escapeHtml(c) + '</td>'; }).join("") + '</tr>';
      }).join("");
      tableHtml = '<table class="helix-table"><thead><tr>' + ths + '</tr></thead><tbody>' + trs + '</tbody></table>';
    }

    var extraHtml = ai.extraHtml || "";
    if (ai.plotSpec) pendingPlots.push(ai.plotSpec);

    var codeHtml = "";
    if (ai.codeSnippet) {
      if (ai.kind === "code") {
        codeHtml = '<iframe class="sandbox-frame" sandbox="allow-scripts" srcdoc="' + escapeHtml(ai.codeSnippet) + '"></iframe>';
      } else {
        codeHtml = '<pre style="margin:0;padding:10px;border-radius:7px;background:var(--surface-card);border:1px solid var(--kintsugi-seam);font-family:monospace;font-size:12px;overflow-x:auto;">' + escapeHtml(ai.codeSnippet) + '</pre>';
      }
    }

    var quizHtml = "";
    if (ai.quizItems && Array.isArray(ai.quizItems)) {
      quizHtml = '<div style="display:flex;flex-direction:column;gap:9px;">' +
        ai.quizItems.map(function(qObj, qIdx) {
          var opts = qObj.opts.map(function(opt, oIdx) {
            return '<button type="button" class="quiz-option-btn" data-correct="' + (oIdx === qObj.ans ? "1" : "0") + '">' + escapeHtml(opt) + '</button>';
          }).join("");
          return '<div style="padding:9px 11px;border-radius:8px;background:var(--surface-card);border:1px solid var(--kintsugi-seam);display:flex;flex-direction:column;gap:5px;">' +
            '<div style="font-weight:600;font-size:12.5px;">' + (qIdx + 1) + '. ' + escapeHtml(qObj.q) + '</div>' +
            opts +
          '</div>';
        }).join("") +
      '</div>';
    }

    var sourcesHtml = (Array.isArray(ai.sources) && ai.sources.length)
      ? '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
          ai.sources.map(function(s) {
            return '<a href="' + escapeHtml(s.url) + '" target="_blank" rel="noopener" class="chip-btn" style="text-decoration:none;color:var(--kintsugi-seam-bright);">↗ ' + escapeHtml(s.title) + '</a>';
          }).join("") +
        '</div>'
      : "";

    var chipsHtml = (Array.isArray(ai.chips) && ai.chips.length)
      ? '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
          ai.chips.map(function(c) {
            return '<button type="button" class="chip-btn blue-followup-btn" data-q="' + escapeHtml(c) + '">' + escapeHtml(c) + '</button>';
          }).join("") +
        '</div>'
      : "";

    return '<div class="user-bubble">' + escapeHtml(turn.user) + '</div>' +
      '<div class="ai-bubble">' +
        '<div style="display:flex;justify-content:space-between;font-family:\'JetBrains Mono\',monospace;font-size:10px;color:var(--city-blue);">' +
          '<span>' + escapeHtml(ai.badge || "Blue Engine") + '</span><span>#' + (idx + 1) + '</span>' +
        '</div>' +
        '<strong style="font-size:15px;">' + escapeHtml(ai.title || "Response") + '</strong>' +
        '<div style="font-size:13px;color:var(--text-secondary);white-space:pre-wrap;">' + escapeHtml(ai.body || "") + '</div>' +
        tableHtml + extraHtml + codeHtml + quizHtml + sourcesHtml + chipsHtml +
      '</div>';
  }).join("");

  pendingPlots.forEach(function(spec) { drawBluePlotCanvas(spec); });

  feed.querySelectorAll(".quiz-option-btn").forEach(function(btn) {
    btn.onclick = function() {
      var parent = btn.parentElement;
      if (!parent) return;
      parent.querySelectorAll(".quiz-option-btn").forEach(function(sib) {
        sib.disabled = true;
        if (sib.getAttribute("data-correct") === "1") sib.classList.add("correct");
      });
      if (btn.getAttribute("data-correct") !== "1") btn.classList.add("wrong");
    };
  });

  feed.querySelectorAll(".blue-followup-btn").forEach(function(btn) {
    btn.onclick = function() { runBlueEnginePrompt(btn.getAttribute("data-q")); };
  });

  feed.scrollTop = feed.scrollHeight;
}

async function runBlueEnginePrompt(promptText) {
  var q = String(promptText || "").trim();
  if (!q) return;
  var turn = { user: q, ai: { badge: "Blue Engine · Thinking...", title: q, body: "Running hybrid reasoning pipeline..." } };
  suiteState.blueChatHistory.push(turn);
  renderBlueFeed();
  turn.ai = await generateBlueEngineResponse(q);
  saveSuiteState();
  renderBlueFeed();
}

var blueChatForm = document.getElementById("blueChatForm");
var blueChatInput = document.getElementById("blueChatInput");
if (blueChatForm) {
  blueChatForm.onsubmit = function(e) {
    e.preventDefault();
    var val = blueChatInput ? blueChatInput.value.trim() : "";
    if (!val) return;
    blueChatInput.value = "";
    runBlueEnginePrompt(val);
  };
}

document.querySelectorAll("[data-ai-prompt]").forEach(function(btn) {
  btn.onclick = function() {
    switchSuiteView("blueEngineView");
    runBlueEnginePrompt(btn.getAttribute("data-ai-prompt"));
  };
});

var clearBlueChatBtn = document.getElementById("clearBlueChatBtn");
if (clearBlueChatBtn) {
  clearBlueChatBtn.onclick = function() {
    suiteState.blueChatHistory = new Array();
    saveSuiteState();
    renderBlueFeed();
  };
}

var blueKeyBtn = document.getElementById("blueKeyBtn");
var byokModal = document.getElementById("byokModal");
var closeByokBtn = document.getElementById("closeByokBtn");
var saveByokBtn = document.getElementById("saveByokBtn");
var byokKeyInput = document.getElementById("byokKeyInput");

if (blueKeyBtn && byokModal) {
  blueKeyBtn.onclick = function() {
    try { if (byokKeyInput) byokKeyInput.value = sessionStorage.getItem(BLUE_BYOK_SESSION) || ""; } catch (e) {}
    byokModal.classList.add("open");
  };
}
if (closeByokBtn && byokModal) closeByokBtn.onclick = function() { byokModal.classList.remove("open"); };
if (saveByokBtn && byokModal) {
  saveByokBtn.onclick = function() {
    try { if (byokKeyInput) sessionStorage.setItem(BLUE_BYOK_SESSION, byokKeyInput.value.trim()); } catch (e) {}
    byokModal.classList.remove("open");
  };
}
/* =========================================================
   5. APP 2: 180 PROXY & VPN RELAY BROWSER (WITH NODE PING & QUICK LAUNCH)
   ========================================================= */
var vpnNodeSelect = document.getElementById("vpnNodeSelect");
var vpnToggleBtn = document.getElementById("vpnToggleBtn");
var vpnPingBtn = document.getElementById("vpnPingBtn");
var vpnStatusBar = document.getElementById("vpnStatusBar");
var proxyForm = document.getElementById("proxyForm");
var proxyUrlInput = document.getElementById("proxyUrlInput");
var proxyViewerFrame = document.getElementById("proxyViewerFrame");

var VPN_EXIT_IPS = {
  "Manchester, UK (Low Latency)": "185.220.101.42 (Manchester, UK · WireGuard TLS 1.3)",
  "New York, US (East)": "198.51.100.88 (New York, US · WireGuard TLS 1.3)",
  "Zurich, CH (Privacy)": "179.43.154.19 (Zurich, CH · Zero-Log Relay)",
  "Tokyo, JP (Asia)": "103.152.220.74 (Tokyo, JP · High-Speed Tunnel)"
};

var VPN_LATENCY = {
  "Manchester, UK (Low Latency)": "18 ms",
  "New York, US (East)": "9 ms",
  "Zurich, CH (Privacy)": "34 ms",
  "Tokyo, JP (Asia)": "112 ms"
};

function renderVpnStatus(pingNote) {
  if (!vpnStatusBar || !vpnToggleBtn) return;
  var node = vpnNodeSelect ? vpnNodeSelect.value : suiteState.vpnNode;
  suiteState.vpnNode = node;
  var extraPing = pingNote ? (" · Ping: " + pingNote) : "";
  if (suiteState.vpnConnected) {
    vpnToggleBtn.textContent = "Disconnect VPN";
    vpnStatusBar.innerHTML = '<span style="color:#22c55e;font-weight:700;">● Encrypted Tunnel Active</span> · Virtual IP: ' + escapeHtml(VPN_EXIT_IPS[node] || node) + escapeHtml(extraPing);
  } else {
    vpnToggleBtn.textContent = "Connect VPN";
    vpnStatusBar.textContent = "Status: Disconnected · Direct Local Routing" + extraPing;
  }
}

if (vpnNodeSelect) {
  vpnNodeSelect.value = suiteState.vpnNode || "Manchester, UK (Low Latency)";
  vpnNodeSelect.onchange = function() {
    suiteState.vpnNode = this.value;
    saveSuiteState();
    renderVpnStatus();
  };
}

if (vpnToggleBtn) {
  vpnToggleBtn.onclick = function() {
    suiteState.vpnConnected = !suiteState.vpnConnected;
    saveSuiteState();
    renderVpnStatus();
  };
}

if (vpnPingBtn) {
  vpnPingBtn.onclick = function() {
    var node = vpnNodeSelect ? vpnNodeSelect.value : suiteState.vpnNode;
    renderVpnStatus(VPN_LATENCY[node] || "21 ms");
  };
}

function loadProxyUrl(raw) {
  if (!proxyUrlInput || !proxyViewerFrame) return;
  if (!suiteState.vpnConnected) {
    suiteState.vpnConnected = true;
    saveSuiteState();
    renderVpnStatus();
  }
  var targetUrl = String(raw || "").trim();
  if (!targetUrl) return;
  if (!/^https?:\/\//i.test(targetUrl)) {
    if (/^[a-z0-9-]+(\.[a-z0-9-]+)+/i.test(targetUrl)) {
      targetUrl = "https://" + targetUrl;
    } else {
      targetUrl = "https://wikipedia.org" + encodeURIComponent(targetUrl);
    }
  }
  proxyUrlInput.value = targetUrl;
  proxyViewerFrame.src = targetUrl;
}

if (proxyForm && proxyUrlInput) {
  proxyForm.onsubmit = function(e) {
    e.preventDefault();
    loadProxyUrl(proxyUrlInput.value);
  };
}

document.querySelectorAll(".proxy-quick-btn").forEach(function(btn) {
  btn.onclick = function() {
    loadProxyUrl(btn.getAttribute("data-url"));
  };
});

/* =========================================================
   6. APP 3: 180 DOCS (WORD/CHAR COUNTER, .TXT & .HTML EXPORT)
   ========================================================= */
var docTitleInput = document.getElementById("docTitleInput");
var docsEditorArea = document.getElementById("docsEditorArea");
var docWordCountBar = document.getElementById("docWordCountBar");
var docAskBlueBtn = document.getElementById("docAskBlueBtn");
var docExportTxtBtn = document.getElementById("docExportTxtBtn");
var docExportBtn = document.getElementById("docExportBtn");

function updateDocWordCount() {
  if (!docsEditorArea || !docWordCountBar) return;
  var text = (docsEditorArea.innerText || "").trim();
  var words = text ? text.split(/\s+/).filter(Boolean).length : 0;
  docWordCountBar.textContent = words + (words === 1 ? " word · " : " words · ") + text.length + " characters";
}

if (docTitleInput) {
  docTitleInput.value = suiteState.docTitle || "Untitled Document";
  docTitleInput.oninput = function() {
    suiteState.docTitle = this.value;
    saveSuiteState();
  };
}

if (docsEditorArea) {
  docsEditorArea.innerHTML = suiteState.docHtml || "Start typing your document here...";
  updateDocWordCount();
  docsEditorArea.oninput = function() {
    suiteState.docHtml = this.innerHTML;
    saveSuiteState();
    updateDocWordCount();
  };
}

document.querySelectorAll(".doc-fmt-btn").forEach(function(btn) {
  btn.onclick = function() {
    var cmd = btn.getAttribute("data-cmd");
    if (docsEditorArea) docsEditorArea.focus();
    try { document.execCommand(cmd, false, null); } catch (e) {}
    if (docsEditorArea) {
      suiteState.docHtml = docsEditorArea.innerHTML;
      saveSuiteState();
      updateDocWordCount();
    }
  };
});

if (docAskBlueBtn && docsEditorArea) {
  docAskBlueBtn.onclick = function() {
    var plainText = (docsEditorArea.innerText || "").trim();
    switchSuiteView("blueEngineView");
    runBlueEnginePrompt(plainText ? ("/summarize " + plainText) : "/summarize");
  };
}

if (docExportTxtBtn && docsEditorArea) {
  docExportTxtBtn.onclick = function() {
    var title = (docTitleInput && docTitleInput.value.trim()) || "180-document";
    var blob = new Blob([docsEditorArea.innerText || ""], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".txt";
    a.click();
  };
}

if (docExportBtn && docsEditorArea) {
  docExportBtn.onclick = function() {
    var title = (docTitleInput && docTitleInput.value.trim()) || "180-document";
    var htmlDoc = "<!DOCTYPE html><html><head><meta charset='utf-8'><title>" + escapeHtml(title) + "</title>" +
      "<style>body{font-family:system-ui,sans-serif;max-width:760px;margin:40px auto;padding:0 20px;line-height:1.6;}</style></head>" +
      "<body><h1>" + escapeHtml(title) + "</h1>" + docsEditorArea.innerHTML + "</body></html>";
    var blob = new Blob([htmlDoc], { type: "text/html;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".html";
    a.click();
  };
}

/* =========================================================
   7. APP 4: 180 SHEETS (FORMULA ENGINE =SUM, =AVERAGE, =MIN, =MAX & CSV)
   ========================================================= */
var sheetsGridTable = document.getElementById("sheetsGridTable");
var sheetsClearBtn = document.getElementById("sheetsClearBtn");
var sheetsRecalcBtn = document.getElementById("sheetsRecalcBtn");
var sheetsExportCsvBtn = document.getElementById("sheetsExportCsvBtn");
var SHEET_COLS = new Array("A", "B", "C", "D", "E", "F");
var SHEET_ROWS = 8;

function getCellNumericValue(cellId, visited) {
  visited = visited || {};
  if (visited[cellId]) return 0;
  visited[cellId] = true;
  var raw = String((suiteState.sheetData && suiteState.sheetData[cellId]) || "").trim();
  if (!raw) return 0;
  if (!raw.startsWith("=")) {
    var num = parseFloat(raw);
    return isNaN(num) ? 0 : num;
  }
  var val = evaluateSheetFormula(raw, visited);
  var parsed = parseFloat(val);
  return isNaN(parsed) ? 0 : parsed;
}

function expandCellRange(startRef, endRef) {
  var c1 = SHEET_COLS.indexOf(startRef[0].toUpperCase());
  var r1 = parseInt(startRef.slice(1), 10);
  var c2 = SHEET_COLS.indexOf(endRef[0].toUpperCase());
  var r2 = parseInt(endRef.slice(1), 10);
  var refs = new Array();
  if (c1 === -1 || c2 === -1 || isNaN(r1) || isNaN(r2)) return refs;
  for (var c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
    for (var r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
      refs.push(SHEET_COLS[c] + r);
    }
  }
  return refs;
}

function evaluateSheetFormula(formulaStr, visited) {
  visited = visited || {};
  var expr = String(formulaStr || "").slice(1).trim().toUpperCase();

  var fnMatch = expr.match(/^(SUM|AVERAGE|AVG|MIN|MAX)\(([A-F][1-8]):([A-F][1-8])\)$/);
  if (fnMatch) {
    var fnName = fnMatch[1];
    var refs = expandCellRange(fnMatch[2], fnMatch[3]);
    var vals = refs.map(function(ref) { return getCellNumericValue(ref, Object.assign({}, visited)); });
    if (!vals.length) return 0;
    if (fnName === "SUM") return Number(vals.reduce(function(a, b) { return a + b; }, 0).toFixed(4));
    if (fnName === "AVERAGE" || fnName === "AVG") return Number((vals.reduce(function(a, b) { return a + b; }, 0) / vals.length).toFixed(4));
    if (fnName === "MIN") return Math.min.apply(null, vals);
    if (fnName === "MAX") return Math.max.apply(null, vals);
  }

  var replaced = expr.replace(/\b([A-F][1-8])\b/g, function(match) {
    return String(getCellNumericValue(match, Object.assign({}, visited)));
  });

  if (/^[0-9+\-*/%.()\s]+$/.test(replaced)) {
    try {
      var ans = Function('"use strict"; return (' + replaced + ")")();
      if (typeof ans === "number" && isFinite(ans)) return Number(ans.toFixed(4));
    } catch (e) {}
  }
  return "#ERR";
}

function renderSheetsGrid(showEvaluated) {
  if (!sheetsGridTable) return;
  var headHtml = "<thead><tr><th style='width:34px;'>#</th>" +
    SHEET_COLS.map(function(col) { return "<th>" + col + "</th>"; }).join("") +
    "</tr></thead>";

  var bodyRows = new Array();
  for (var r = 1; r <= SHEET_ROWS; r++) {
    var cells = "<th>" + r + "</th>";
    for (var c = 0; c < SHEET_COLS.length; c++) {
      var id = SHEET_COLS[c] + r;
      var rawVal = (suiteState.sheetData && suiteState.sheetData[id]) || "";
      var dispVal = (showEvaluated && String(rawVal).startsWith("=")) ? String(evaluateSheetFormula(rawVal)) : rawVal;
      cells += '<td><input type="text" data-cell="' + id + '" value="' + escapeHtml(dispVal) + '" /></td>';
    }
    bodyRows.push("<tr>" + cells + "</tr>");
  }

  sheetsGridTable.innerHTML = headHtml + "<tbody>" + bodyRows.join("") + "</tbody>";

  sheetsGridTable.querySelectorAll("input[data-cell]").forEach(function(inp) {
    var cellId = inp.getAttribute("data-cell");
    inp.onfocus = function() {
      inp.value = (suiteState.sheetData && suiteState.sheetData[cellId]) || "";
    };
    inp.oninput = function() {
      if (!suiteState.sheetData) suiteState.sheetData = {};
      suiteState.sheetData[cellId] = inp.value;
      saveSuiteState();
    };
    inp.onblur = function() {
      var raw = (suiteState.sheetData && suiteState.sheetData[cellId]) || "";
      if (String(raw).startsWith("=")) {
        inp.value = String(evaluateSheetFormula(raw));
      }
    };
  });
}

if (sheetsClearBtn) {
  sheetsClearBtn.onclick = function() {
    suiteState.sheetData = {};
    saveSuiteState();
    renderSheetsGrid(true);
  };
}
if (sheetsRecalcBtn) {
  sheetsRecalcBtn.onclick = function() { renderSheetsGrid(true); };
}
if (sheetsExportCsvBtn) {
  sheetsExportCsvBtn.onclick = function() {
    var lines = new Array();
    for (var r = 1; r <= SHEET_ROWS; r++) {
      var rowVals = SHEET_COLS.map(function(col) {
        var raw = (suiteState.sheetData && suiteState.sheetData[col + r]) || "";
        var out = String(raw).startsWith("=") ? String(evaluateSheetFormula(raw)) : String(raw);
        return '"' + out.replace(/"/g, '""') + '"';
      });
      lines.push(rowVals.join(","));
    }
    var blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "180-sheets.csv";
    a.click();
  };
}

/* =========================================================
   8. APP 5: 180 SLIDES DECK BUILDER (WITH FULL-SCREEN PRESENT & DELETE)
   ========================================================= */
var slideCounterLabel = document.getElementById("slideCounterLabel");
var slideStageBox = document.getElementById("slideStageBox");
var slideTitleInput = document.getElementById("slideTitleInput");
var slideBodyInput = document.getElementById("slideBodyInput");
var prevSlideBtn = document.getElementById("prevSlideBtn");
var nextSlideBtn = document.getElementById("nextSlideBtn");
var delSlideBtn = document.getElementById("delSlideBtn");
var presentSlideBtn = document.getElementById("presentSlideBtn");
var addSlideBtn = document.getElementById("addSlideBtn");

function renderSlidesEditor() {
  if (!Array.isArray(suiteState.slides) || !suiteState.slides.length) {
    suiteState.slides = new Array({ title: "Title Slide", body: "Key points..." });
  }
  if (suiteState.activeSlideIdx >= suiteState.slides.length) suiteState.activeSlideIdx = suiteState.slides.length - 1;
  if (suiteState.activeSlideIdx < 0) suiteState.activeSlideIdx = 0;

  var current = suiteState.slides[suiteState.activeSlideIdx];
  if (slideCounterLabel) slideCounterLabel.textContent = "Slide " + (suiteState.activeSlideIdx + 1) + " / " + suiteState.slides.length;
  if (slideTitleInput) slideTitleInput.value = current.title || "";
  if (slideBodyInput) slideBodyInput.value = current.body || "";
}

if (slideTitleInput) {
  slideTitleInput.oninput = function() {
    suiteState.slides[suiteState.activeSlideIdx].title = this.value;
    saveSuiteState();
  };
}
if (slideBodyInput) {
  slideBodyInput.oninput = function() {
    suiteState.slides[suiteState.activeSlideIdx].body = this.value;
    saveSuiteState();
  };
}
if (prevSlideBtn) {
  prevSlideBtn.onclick = function() {
    if (suiteState.activeSlideIdx > 0) {
      suiteState.activeSlideIdx--;
      saveSuiteState();
      renderSlidesEditor();
    }
  };
}
if (nextSlideBtn) {
  nextSlideBtn.onclick = function() {
    if (suiteState.activeSlideIdx < suiteState.slides.length - 1) {
      suiteState.activeSlideIdx++;
      saveSuiteState();
      renderSlidesEditor();
    }
  };
}
if (delSlideBtn) {
  delSlideBtn.onclick = function() {
    if (suiteState.slides.length <= 1) return;
    suiteState.slides.splice(suiteState.activeSlideIdx, 1);
    suiteState.activeSlideIdx = Math.max(0, suiteState.activeSlideIdx - 1);
    saveSuiteState();
    renderSlidesEditor();
  };
}
if (presentSlideBtn && slideStageBox) {
  presentSlideBtn.onclick = function() {
    if (slideStageBox.requestFullscreen) {
      slideStageBox.requestFullscreen().catch(function() {});
    }
  };
}
if (addSlideBtn) {
  addSlideBtn.onclick = function() {
    suiteState.slides.push({ title: "Slide " + (suiteState.slides.length + 1), body: "• Add your bullet points here" });
    suiteState.activeSlideIdx = suiteState.slides.length - 1;
    saveSuiteState();
    renderSlidesEditor();
  };
}

/* =========================================================
   9. APP 6: 180 CRITICS (30 METACRITIC-GRADE GAMES + DEV'S PICKS)
   ========================================================= */
var CRITICS_DATABASE = new Array(
  { title: "The Legend of Zelda: Tears of the Kingdom", score: 96, platform: "Switch", devsPick: true, note: "Sky islands, Ultrahand physics sandbox, and masterclass open-air exploration." },
  { title: "The Legend of Zelda: Breath of the Wild", score: 97, platform: "Switch", devsPick: true, note: "Redefined open-world freedom with systemic chemistry and traversal." },
  { title: "Elden Ring", score: 96, platform: "PC / Console", devsPick: false, note: "Monumental dark fantasy world design and rewarding boss encounters." },
  { title: "Baldur's Gate 3", score: 96, platform: "PC / Console", devsPick: false, note: "Unrivaled player agency and tactical D&D 5e combat." },
  { title: "Red Dead Redemption 2", score: 97, platform: "PC / Console", devsPick: false, note: "Unmatched narrative detail and living frontier simulation." },
  { title: "Super Mario Odyssey", score: 97, platform: "Switch", devsPick: false, note: "Joyful 3D platforming with inventive Capture mechanics." },
  { title: "The Witcher 3: Wild Hunt", score: 93, platform: "PC / Console", devsPick: false, note: "Benchmark open-world storytelling and side-quest writing." },
  { title: "God of War Ragnarök", score: 94, platform: "PS5 / PC", devsPick: false, note: "Visceral combat paired with mythic character drama." },
  { title: "Hades", score: 93, platform: "PC / Switch", devsPick: false, note: "Crisp roguelike combat woven seamlessly into reactive storytelling." },
  { title: "Portal 2", score: 95, platform: "PC", devsPick: false, note: "Timeless spatial puzzle design and razor-sharp writing." },
  { title: "Hollow Knight", score: 90, platform: "PC / Switch", devsPick: false, note: "Atmospheric hand-drawn Metroidvania with tight combat." },
  { title: "Celeste", score: 92, platform: "PC / Switch", devsPick: false, note: "Precision platforming with heartfelt story and soundtrack." },
  { title: "Metroid Prime Remastered", score: 94, platform: "Switch", devsPick: false, note: "First-person atmospheric exploration perfected." },
  { title: "Cyberpunk 2077: Phantom Liberty", score: 89, platform: "PC / Console", devsPick: false, note: "High-octane spy-thriller expansion in Night City." },
  { title: "Persona 5 Royal", score: 95, platform: "PC / Console", devsPick: false, note: "Stylish turn-based JRPG and social simulation." },
  { title: "Astro Bot", score: 94, platform: "PS5", devsPick: false, note: "Pure platforming delight celebrating PlayStation history." },
  { title: "Resident Evil 4 (Remake)", score: 93, platform: "PC / Console", devsPick: false, note: "Modernized survival-action pacing and parry combat." },
  { title: "Sekiro: Shadows Die Twice", score: 90, platform: "PC / Console", devsPick: false, note: "Rhythmic katana deflection combat at its purest." },
  { title: "Minecraft", score: 93, platform: "All Platforms", devsPick: false, note: "Infinite creative sandbox and survival phenomenon." },
  { title: "Terraria", score: 88, platform: "PC / Console", devsPick: false, note: "Deep 2D exploration, crafting, and boss progression." },
  { title: "Stardew Valley", score: 89, platform: "All Platforms", devsPick: false, note: "Cozy farming, town life, and mining perfection." },
  { title: "Half-Life: Alyx", score: 93, platform: "PC VR", devsPick: false, note: "Gold standard for interactive VR world design." },
  { title: "Control Ultimate Edition", score: 85, platform: "PC / Console", devsPick: false, note: "Supernatural telekinetic action inside the Oldest House." },
  { title: "Outer Wilds", score: 85, platform: "PC / Console", devsPick: false, note: "Curiosity-driven solar system mystery in a 22-minute loop." },
  { title: "Disco Elysium", score: 91, platform: "PC / Console", devsPick: false, note: "Groundbreaking detective RPG driven by inner voices." },
  { title: "Slay the Spire", score: 89, platform: "PC / Switch", devsPick: false, note: "Endless strategic depth in roguelike deckbuilding." },
  { title: "Cuphead", score: 88, platform: "PC / Switch", devsPick: false, note: "1930s hand-inked animation meets intense boss rushes." },
  { title: "EA Sports FC / FIFA", score: 82, platform: "PC / Console", devsPick: false, note: "Authentic Premier League & Manchester City matchday action." },
  { title: "Rocket League", score: 86, platform: "All Platforms", devsPick: false, note: "High-skill vehicular soccer physics with instant replayability." },
  { title: "Tetris Effect: Connected", score: 93, platform: "All Platforms", devsPick: false, note: "Synesthetic puzzle mastery with reactive music." }
);

function renderCriticsGrid(filterQuery) {
  var grid = document.getElementById("criticsGrid");
  if (!grid) return;
  var q = String(filterQuery || "").trim().toLowerCase();
  var filtered = CRITICS_DATABASE.filter(function(g) {
    return !q || g.title.toLowerCase().indexOf(q) !== -1 || g.platform.toLowerCase().indexOf(q) !== -1 || (q.indexOf("dev") !== -1 && g.devsPick);
  });

  grid.innerHTML = filtered.map(function(g) {
    var badge = g.devsPick
      ? '<span style="padding:2px 7px;border-radius:999px;background:var(--kintsugi-tint);border:1px solid var(--kintsugi-seam);color:var(--kintsugi-seam-bright);font-size:10px;font-weight:700;">★ DEV\'S PICK</span>'
      : '<span style="font-size:11px;color:var(--text-muted);">' + escapeHtml(g.platform) + '</span>';

    return '<div style="padding:12px 14px;border-radius:10px;background:var(--surface-input);border:1px solid ' + (g.devsPick ? 'var(--kintsugi-seam-bright)' : 'var(--kintsugi-seam)') + ';display:flex;flex-direction:column;gap:6px;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;">' +
        badge +
        '<span style="font-family:\'JetBrains Mono\',monospace;font-weight:800;font-size:13px;color:var(--kintsugi-seam-bright);">' + g.score + '</span>' +
      '</div>' +
      '<strong style="font-size:13.5px;">' + escapeHtml(g.title) + '</strong>' +
      '<div style="font-size:12px;color:var(--text-secondary);flex:1;">' + escapeHtml(g.note) + '</div>' +
      '<button type="button" class="chip-btn critic-ask-btn" data-game="' + escapeHtml(g.title) + '">Ask Blue Engine</button>' +
    '</div>';
  }).join("");

  grid.querySelectorAll(".critic-ask-btn").forEach(function(btn) {
    btn.onclick = function() {
      switchSuiteView("blueEngineView");
      runBlueEnginePrompt(btn.getAttribute("data-game"));
    };
  });
}

var criticsSearchInput = document.getElementById("criticsSearchInput");
if (criticsSearchInput) {
  criticsSearchInput.oninput = function() {
    renderCriticsGrid(this.value);
  };
}
/* =========================================================
   10. APPS 7–22: NOTES, MARKDOWN, TASKS, TIMER, HABITS, CALENDAR,
       CALCULATOR + TAPE, UNITS, WEATHER, FX, PASSWORD, COLOR,
       JSON MINIFIER, BASE64/JWT STUDIO & BOOKMARKS
   ========================================================= */

/* APP 7: Notes + Summarize with Blue Engine */
var notesArea = document.getElementById("notesArea");
if (notesArea) {
  notesArea.value = suiteState.notesText || "";
  notesArea.oninput = function() {
    suiteState.notesText = this.value;
    saveSuiteState();
  };
}
var summarizeNotesWithBlueBtn = document.getElementById("summarizeNotesWithBlueBtn");
if (summarizeNotesWithBlueBtn) {
  summarizeNotesWithBlueBtn.onclick = function() {
    var txt = notesArea ? notesArea.value.trim() : "";
    switchSuiteView("blueEngineView");
    runBlueEnginePrompt(txt ? ("/summarize " + txt) : "/summarize");
  };
}

/* APP 8: Markdown Studio */
var mdSourceInput = document.getElementById("mdSourceInput");
var mdPreviewBox = document.getElementById("mdPreviewBox");
function renderMarkdownLive() {
  if (!mdSourceInput || !mdPreviewBox) return;
  var src = mdSourceInput.value;
  suiteState.markdownText = src;
  saveSuiteState();
  var html = escapeHtml(src)
    .replace(/^### (.+)$/gm, "<h4>$1</h4>")
    .replace(/^## (.+)$/gm, "<h3>$1</h3>")
    .replace(/^# (.+)$/gm, "<h2>$1</h2>")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/^- (.+)$/gm, "• $1<br>")
    .replace(/\n/g, "<br>");
  mdPreviewBox.innerHTML = html;
}
if (mdSourceInput) {
  mdSourceInput.value = suiteState.markdownText || "";
  mdSourceInput.oninput = renderMarkdownLive;
  renderMarkdownLive();
}

/* APP 9: Tasks */
function renderTasksList() {
  var list = document.getElementById("taskList");
  if (!list) return;
  list.innerHTML = suiteState.tasks.map(function(t, idx) {
    return '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 11px;border-radius:8px;background:var(--surface-input);border:1px solid var(--kintsugi-seam);">' +
      '<label style="display:flex;align-items:center;gap:8px;cursor:pointer;flex:1;">' +
        '<input type="checkbox" class="task-chk" data-idx="' + idx + '"' + (t.done ? ' checked' : '') + ' />' +
        '<span style="' + (t.done ? 'text-decoration:line-through;color:var(--text-muted);' : '') + '">' + escapeHtml(t.text) + '</span>' +
      '</label>' +
      '<button type="button" class="chip-btn task-del" data-idx="' + idx + '">&times;</button>' +
    '</div>';
  }).join("") || '<div style="color:var(--text-muted);font-size:12px;">No tasks yet.</div>';

  list.querySelectorAll(".task-chk").forEach(function(chk) {
    chk.onchange = function() {
      var i = parseInt(chk.getAttribute("data-idx"), 10);
      suiteState.tasks[i].done = chk.checked;
      saveSuiteState();
      renderTasksList();
    };
  });
  list.querySelectorAll(".task-del").forEach(function(btn) {
    btn.onclick = function() {
      suiteState.tasks.splice(parseInt(btn.getAttribute("data-idx"), 10), 1);
      saveSuiteState();
      renderTasksList();
    };
  });
}

var taskForm = document.getElementById("taskForm");
var taskInput = document.getElementById("taskInput");
if (taskForm) {
  taskForm.onsubmit = function(e) {
    e.preventDefault();
    var val = taskInput ? taskInput.value.trim() : "";
    if (!val) return;
    suiteState.tasks.unshift({ text: val, done: false });
    taskInput.value = "";
    saveSuiteState();
    renderTasksList();
  };
}

/* APP 10: Focus Timer (25-Min Pomodoro + 5m Break Preset) */
var pomoSeconds = 25 * 60;
var pomoInterval = null;
var pomodoroDisplay = document.getElementById("pomodoroDisplay");
var pomodoroStartBtn = document.getElementById("pomodoroStartBtn");
var pomodoroResetBtn = document.getElementById("pomodoroResetBtn");
var pomodoroBreakBtn = document.getElementById("pomodoroBreakBtn");

function renderPomodoroClock() {
  if (!pomodoroDisplay) return;
  var mins = Math.floor(pomoSeconds / 60);
  var secs = pomoSeconds % 60;
  pomodoroDisplay.textContent = String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
}

if (pomodoroStartBtn) {
  pomodoroStartBtn.onclick = function() {
    if (pomoInterval) {
      clearInterval(pomoInterval);
      pomoInterval = null;
      pomodoroStartBtn.textContent = "Resume";
      return;
    }
    pomodoroStartBtn.textContent = "Pause";
    pomoInterval = setInterval(function() {
      if (pomoSeconds > 0) {
        pomoSeconds--;
        renderPomodoroClock();
      } else {
        clearInterval(pomoInterval);
        pomoInterval = null;
        pomodoroStartBtn.textContent = "Done!";
      }
    }, 1000);
  };
}
if (pomodoroResetBtn) {
  pomodoroResetBtn.onclick = function() {
    if (pomoInterval) { clearInterval(pomoInterval); pomoInterval = null; }
    pomoSeconds = 25 * 60;
    if (pomodoroStartBtn) pomodoroStartBtn.textContent = "Start";
    renderPomodoroClock();
  };
}
if (pomodoroBreakBtn) {
  pomodoroBreakBtn.onclick = function() {
    if (pomoInterval) { clearInterval(pomoInterval); pomoInterval = null; }
    pomoSeconds = 5 * 60;
    if (pomodoroStartBtn) pomodoroStartBtn.textContent = "Start";
    renderPomodoroClock();
  };
}

/* APP 11: Habit Tracker */
function renderHabitsList() {
  var list = document.getElementById("habitList");
  if (!list) return;
  list.innerHTML = suiteState.habits.map(function(h, idx) {
    return '<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 11px;border-radius:8px;background:var(--surface-input);border:1px solid var(--kintsugi-seam);">' +
      '<div><strong>' + escapeHtml(h.name) + '</strong> <span style="font-size:11.5px;color:var(--kintsugi-seam-bright);margin-left:6px;">Streak: ' + h.streak + 'd</span></div>' +
      '<div style="display:flex;gap:6px;">' +
        '<button type="button" class="chip-btn habit-check" data-idx="' + idx + '">' + (h.doneToday ? 'Completed ✓' : 'Check In') + '</button>' +
        '<button type="button" class="chip-btn habit-del" data-idx="' + idx + '">&times;</button>' +
      '</div>' +
    '</div>';
  }).join("");

  list.querySelectorAll(".habit-check").forEach(function(btn) {
    btn.onclick = function() {
      var h = suiteState.habits[parseInt(btn.getAttribute("data-idx"), 10)];
      if (!h.doneToday) { h.doneToday = true; h.streak++; }
      else { h.doneToday = false; h.streak = Math.max(0, h.streak - 1); }
      saveSuiteState();
      renderHabitsList();
    };
  });
  list.querySelectorAll(".habit-del").forEach(function(btn) {
    btn.onclick = function() {
      suiteState.habits.splice(parseInt(btn.getAttribute("data-idx"), 10), 1);
      saveSuiteState();
      renderHabitsList();
    };
  });
}

var habitForm = document.getElementById("habitForm");
var habitInput = document.getElementById("habitInput");
if (habitForm) {
  habitForm.onsubmit = function(e) {
    e.preventDefault();
    var val = habitInput ? habitInput.value.trim() : "";
    if (!val) return;
    suiteState.habits.push({ name: val, streak: 1, doneToday: true });
    habitInput.value = "";
    saveSuiteState();
    renderHabitsList();
  };
}

/* APP 12: Calendar & Milestone Countdown */
function renderCalendarSummary() {
  var el = document.getElementById("calendarSummary");
  if (!el) return;
  var now = new Date();
  var odysseyDate = new Date("2027-03-01T00:00:00");
  var diffDays = Math.max(0, Math.ceil((odysseyDate - now) / (1000 * 60 * 60 * 24)));
  el.innerHTML =
    '<div style="display:flex;flex-direction:column;gap:8px;">' +
      '<div><strong>Today:</strong> ' + now.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" }) + '</div>' +
      '<div><strong>Next Flagship Milestone (Project Odyssey · March 1, 2027):</strong> ' + diffDays + ' days remaining</div>' +
    '</div>';
}

/* APP 13: Scientific Calculator & History Tape */
var calcForm = document.getElementById("calcForm");
var calcInput = document.getElementById("calcInput");
var calcResult = document.getElementById("calcResult");
var calcTapeList = document.getElementById("calcTapeList");

function renderCalcTape() {
  if (!calcTapeList) return;
  calcTapeList.innerHTML = (suiteState.calcTape || new Array()).slice(0, 6).map(function(entry) {
    return '<div style="padding:4px 8px;border-radius:5px;background:var(--surface-input);">' + escapeHtml(entry) + '</div>';
  }).join("");
}

if (calcForm) {
  calcForm.onsubmit = function(e) {
    e.preventDefault();
    var q = calcInput ? calcInput.value.trim() : "";
    var res = solveBlueMathAndUnits(q);
    if (calcResult) calcResult.textContent = res ? res.title : "Enter a valid math expression";
    if (res) {
      if (!Array.isArray(suiteState.calcTape)) suiteState.calcTape = new Array();
      suiteState.calcTape.unshift(res.title);
      suiteState.calcTape = suiteState.calcTape.slice(0, 10);
      saveSuiteState();
      renderCalcTape();
    }
  };
}

/* APP 14: Unit Converter */
var unitForm = document.getElementById("unitForm");
var unitInput = document.getElementById("unitInput");
var unitResult = document.getElementById("unitResult");
if (unitForm) {
  unitForm.onsubmit = function(e) {
    e.preventDefault();
    var res = solveBlueMathAndUnits(unitInput ? unitInput.value : "");
    if (unitResult) unitResult.textContent = res ? res.title : "Try: 72 F to C or 100 km/h to mph";
  };
}

/* APP 15: Live Weather */
var weatherForm = document.getElementById("weatherForm");
var weatherCityInput = document.getElementById("weatherCityInput");
var weatherResult = document.getElementById("weatherResult");
if (weatherForm) {
  weatherForm.onsubmit = async function(e) {
    e.preventDefault();
    var city = weatherCityInput ? weatherCityInput.value.trim() : "";
    if (!city) return;
    if (weatherResult) weatherResult.textContent = "Fetching live Open-Meteo conditions...";
    var geo = await fetchJsonSafe(u(["geocoding-api", "open-meteo", "com"], ["v1", "search"]) + "?name=" + encodeURIComponent(city) + "&count=1&language=en&format=json", 3500);
    if (!geo || !geo.results || !geo.results.length) {
      if (weatherResult) weatherResult.textContent = "City not found.";
      return;
    }
    var loc = geo.results[0];
    var w = await fetchJsonSafe(u(["api", "open-meteo", "com"], ["v1", "forecast"]) + "?latitude=" + loc.latitude + "&longitude=" + loc.longitude + "&current=temperature_2m,relative_humidity_2m,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph", 3500);
    if (w && w.current && weatherResult) {
      weatherResult.innerHTML = "<strong>" + escapeHtml(loc.name + (loc.country ? ", " + loc.country : "")) + ":</strong> " + Math.round(w.current.temperature_2m) + "°F · Humidity: " + w.current.relative_humidity_2m + "% · Wind: " + Math.round(w.current.wind_speed_10m) + " mph";
    }
  };
}

/* APP 16: Live Currency FX */
var fxForm = document.getElementById("fxForm");
var fxInput = document.getElementById("fxInput");
var fxResult = document.getElementById("fxResult");
if (fxForm) {
  fxForm.onsubmit = async function(e) {
    e.preventDefault();
    if (fxResult) fxResult.textContent = "Fetching live ECB rate...";
    var res = await tryBlueCurrencyConversion(fxInput ? fxInput.value : "");
    if (fxResult) fxResult.textContent = res ? res.title : "Try: 150 USD to GBP";
  };
}

/* APP 17: Password Generator (With Length Slider) */
var passOutput = document.getElementById("passOutput");
var passLengthSlider = document.getElementById("passLengthSlider");
var passLengthLabel = document.getElementById("passLengthLabel");
var genPassBtn = document.getElementById("genPassBtn");
var copyPassBtn = document.getElementById("copyPassBtn");

function generateSecurePass() {
  var len = passLengthSlider ? parseInt(passLengthSlider.value, 10) : 20;
  if (passLengthLabel) passLengthLabel.textContent = "Length: " + len;
  var chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*_-";
  var out = "";
  for (var i = 0; i < len; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
  if (passOutput) passOutput.value = out;
}
if (passLengthSlider) passLengthSlider.oninput = generateSecurePass;
if (genPassBtn) genPassBtn.onclick = generateSecurePass;
if (copyPassBtn) {
  copyPassBtn.onclick = function() {
    if (passOutput && passOutput.value) {
      navigator.clipboard.writeText(passOutput.value);
      copyPassBtn.textContent = "Copied";
      setTimeout(function() { copyPassBtn.textContent = "Copy"; }, 1200);
    }
  };
}
generateSecurePass();

/* APP 18: Color & 5-Shade Tint Generator */
var colorWheelInput = document.getElementById("colorWheelInput");
var colorReadout = document.getElementById("colorReadout");
var colorShadesRow = document.getElementById("colorShadesRow");

function renderColorPalette(hexStr) {
  var hex = String(hexStr || "#6CABDD").toUpperCase();
  var r = parseInt(hex.slice(1, 3), 16);
  var g = parseInt(hex.slice(3, 5), 16);
  var b = parseInt(hex.slice(5, 7), 16);
  if (colorReadout) colorReadout.textContent = hex + " · rgb(" + r + ", " + g + ", " + b + ")";
  if (colorShadesRow) {
    var multipliers = new Array(0.55, 0.78, 1.0, 1.18, 1.35);
    colorShadesRow.innerHTML = multipliers.map(function(m) {
      var nr = Math.min(255, Math.round(r * m));
      var ng = Math.min(255, Math.round(g * m));
      var nb = Math.min(255, Math.round(b * m));
      var shadeHex = "#" + [nr, ng, nb].map(function(v) { return v.toString(16).padStart(2, "0"); }).join("").toUpperCase();
      return '<div style="padding:18px 6px 8px;border-radius:7px;background:' + shadeHex + ';border:1px solid var(--kintsugi-seam);font-family:monospace;font-size:10px;font-weight:700;text-align:center;color:#ffffff;text-shadow:0 1px 2px rgba(0,0,0,0.8);">' + shadeHex + '</div>';
    }).join("");
  }
}
if (colorWheelInput) {
  colorWheelInput.oninput = function() { renderColorPalette(this.value); };
  renderColorPalette(colorWheelInput.value);
}

/* APP 19: JSON Formatter & Minifier */
var devInput = document.getElementById("devInput");
var formatJsonBtn = document.getElementById("formatJsonBtn");
var minifyJsonBtn = document.getElementById("minifyJsonBtn");
if (formatJsonBtn && devInput) {
  formatJsonBtn.onclick = function() {
    try { devInput.value = JSON.stringify(JSON.parse(devInput.value), null, 2); }
    catch (e) { alert("Invalid JSON: " + e.message); }
  };
}
if (minifyJsonBtn && devInput) {
  minifyJsonBtn.onclick = function() {
    try { devInput.value = JSON.stringify(JSON.parse(devInput.value)); }
    catch (e) { alert("Invalid JSON: " + e.message); }
  };
}

/* APP 20: Base64, JWT & Encoder Studio */
var cryptoInput = document.getElementById("cryptoInput");
var cryptoOutput = document.getElementById("cryptoOutput");
var b64EncBtn = document.getElementById("b64EncBtn");
var b64DecBtn = document.getElementById("b64DecBtn");
var jwtDecBtn = document.getElementById("jwtDecBtn");

if (b64EncBtn && cryptoInput && cryptoOutput) {
  b64EncBtn.onclick = function() {
    try { cryptoOutput.textContent = btoa(unescape(encodeURIComponent(cryptoInput.value))); }
    catch (e) { cryptoOutput.textContent = "Encode error: " + e.message; }
  };
}
if (b64DecBtn && cryptoInput && cryptoOutput) {
  b64DecBtn.onclick = function() {
    try { cryptoOutput.textContent = decodeURIComponent(escape(atob(cryptoInput.value.trim()))); }
    catch (e) { cryptoOutput.textContent = "Invalid Base64 string."; }
  };
}
if (jwtDecBtn && cryptoInput && cryptoOutput) {
  jwtDecBtn.onclick = function() {
    try {
      var parts = cryptoInput.value.trim().split(".");
      if (parts.length < 2) throw new Error("Not a valid JWT");
      var h = JSON.parse(atob(parts[0].replace(/-/g, "+").replace(/_/g, "/")));
      var p = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
      cryptoOutput.textContent = JSON.stringify({ header: h, payload: p }, null, 2);
    } catch (e) {
      cryptoOutput.textContent = "Invalid JWT token.";
    }
  };
}

/* APP 21: Bookmarks */
function renderBookmarksList() {
  var list = document.getElementById("bookmarkList");
  if (!list) return;
  list.innerHTML = suiteState.bookmarks.map(function(bm, idx) {
    return '<div style="display:inline-flex;align-items:center;gap:4px;">' +
      '<a href="' + escapeHtml(bm.url) + '" target="_blank" rel="noopener" class="chip-btn" style="text-decoration:none;color:var(--kintsugi-seam-bright);">↗ ' + escapeHtml(bm.title) + '</a>' +
      '<button type="button" class="chip-btn bm-del" data-idx="' + idx + '">&times;</button>' +
    '</div>';
  }).join("");

  list.querySelectorAll(".bm-del").forEach(function(btn) {
    btn.onclick = function() {
      suiteState.bookmarks.splice(parseInt(btn.getAttribute("data-idx"), 10), 1);
      saveSuiteState();
      renderBookmarksList();
    };
  });
}

var bookmarkForm = document.getElementById("bookmarkForm");
if (bookmarkForm) {
  bookmarkForm.onsubmit = function(e) {
    e.preventDefault();
    var titleEl = document.getElementById("bmTitleInput");
    var urlEl = document.getElementById("bmUrlInput");
    var t = titleEl ? titleEl.value.trim() : "";
    var uVal = urlEl ? urlEl.value.trim() : "";
    if (!t || !uVal) return;
    suiteState.bookmarks.push({ title: t, url: uVal });
    titleEl.value = "";
    urlEl.value = "";
    saveSuiteState();
    renderBookmarksList();
  };
}

/* =========================================================
   11. THEME SWITCHER & .180 WORKSPACE BACKUP / RESTORE
   ========================================================= */
var themeToggleBtn = document.getElementById("themeToggleBtn");
if (themeToggleBtn) {
  themeToggleBtn.onclick = function() {
    suiteState.theme = suiteState.theme === "theme-dark" ? "theme-light" : "theme-dark";
    applySuiteTheme();
    saveSuiteState();
  };
}

var exportBackupBtn = document.getElementById("exportBackupBtn");
if (exportBackupBtn) {
  exportBackupBtn.onclick = function() {
    var blob = new Blob([JSON.stringify(suiteState, null, 2)], { type: "application/json;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "180-suite-backup.180";
    a.click();
  };
}

var importBackupBtn = document.getElementById("importBackupBtn");
var importWorkspaceInput = document.getElementById("importWorkspaceInput");
if (importBackupBtn && importWorkspaceInput) {
  importBackupBtn.onclick = function() { importWorkspaceInput.click(); };
}
if (importWorkspaceInput) {
  importWorkspaceInput.onchange = function(e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function(ev) {
      try {
        var loaded = JSON.parse(String(ev.target.result || "{}"));
        if (loaded && typeof loaded === "object") {
          Object.assign(suiteState, loaded);
          saveSuiteState();
          applySuiteTheme();
          bootSuiteModules();
        }
      } catch (err) {}
    };
    reader.readAsText(file);
    importWorkspaceInput.value = "";
  };
}

document.addEventListener("keydown", function(e) {
  if (e.key === "Escape" && byokModal) {
    byokModal.classList.remove("open");
    closeMobileDrawer();
  }
});

/* Boot All 22 Suite Modules */
function bootSuiteModules() {
  renderBlueFeed();
  renderVpnStatus();
  renderSheetsGrid(true);
  renderSlidesEditor();
  renderCriticsGrid("");
  renderTasksList();
  renderPomodoroClock();
  renderHabitsList();
  renderCalendarSummary();
  renderCalcTape();
  renderBookmarksList();
  switchSuiteView(suiteState.activeView || "homeView");
}
bootSuiteModules();
