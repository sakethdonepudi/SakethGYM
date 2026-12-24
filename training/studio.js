(() => {
  // web/mat.js
  var utc = (d) => /* @__PURE__ */ new Date(d + "T12:00:00Z");
  var plus = (d, n) => new Date(+utc(d) + 864e5 * n).toISOString().slice(0, 10);
  var span = (a, b) => Math.round((utc(a) - utc(b)) / 864e5);
  var format = (d, o = { weekday: "short", day: "numeric", month: "short" }) => utc(d).toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  var stages = [
    ["Control", "Set a repeatable range. Finish with two or three smooth repetitions left."],
    ["Build", "The extra two reps are included. If last week felt difficult, use the previous count."],
    ["Pause", "Use the original reps with the two-second pause shown for Pilates. Keep breathing."],
    ["Recovery", "One easy Pilates round, shorter holds and time to rest. Return to supported variations."]
  ];
  var move = (title, dose, cue) => ({ title, dose, cue });
  var exercises = {
    bridge: ["Pilates shoulder bridge", 12, "Keep feet hip-width apart. Exhale, press through both feet and roll up until your hips align with your thighs. Lower slowly. Keep weight off the neck.", false],
    split: ["Staggered bridge", 8, "Place one heel a little farther forward. Use the closer leg to lift, keeping both hip points level. For a lighter option, place the feet evenly."],
    clam: ["Side-lying clam", 12, "Bend knees with heels together. Open the top knee without rolling your waist back. Lower slowly."],
    lifts: ["Side-lying leg lift", 10, "Lengthen the upper leg and lift it a short way, toes pointing ahead. Keep your waist long and hips stacked."],
    kicks: ["Kneeling hip extension", 10, "On all fours, lift a bent thigh only until the pelvis wants to move. Keep ribs quiet. Use a standing support if wrists are sensitive."],
    curl: ["Pilates pelvic curl", 10, "With knees bent and feet planted, roll the pelvis up into a low bridge. Articulate slowly back down.", false],
    toe: ["Tabletop toe taps", 8, "From a supported tabletop, lower one toe at a time. Keep breathing and shorten the lever before your back arches. Try heel slides if needed."],
    slide: ["Pilates heel slides", 8, "Lie on your back with knees bent. Exhale while lengthening one leg along the mat. Keep the pelvis still and return."],
    side: ["Kneeling side kick", 8, "From a supported side kneel, extend the top leg. Sweep forward and back a short distance. Lie on your side if the supporting knee or wrist objects."],
    bird: ["Pilates four-point reach", 6, "Reach one leg back and the opposite arm forward. Avoid rotation. Begin with only the leg or practise upright against a wall."],
    swim: ["Pilates swimming prep", 8, "Lie face down, gaze at the mat. Reach one arm and opposite leg long, just clear of the floor. Keep your neck relaxed."],
    swan: ["Swan prep", 8, "Lie prone with elbows tucked. Lengthen through the crown as you lift the breastbone slightly. Use a small comfortable range.", false],
    arm: ["Supine arm arcs", 10, "Lie with knees bent. Reach both arms toward the ceiling, then overhead only as far as the ribs stay settled. Return slowly.", false],
    wall: ["Pilates push-up", 6, "Place hands on a wall or stable counter. Keep the body long, elbows close to the ribs, and push away with control. Once two clean rounds are comfortable, lower the support or try kneeling on a mat. Progress one thing at a time.", false],
    bend: ["Modified Pilates side bend", 6, "On a forearm with knees bent and elbow under shoulder, lift the waist gently and lower. Substitute a side-lying reach if uncomfortable."],
    stretch: ["Single-leg stretch", 8, "Head supported, draw one knee in as the other leg extends diagonally. Bring the leg higher if the back moves."],
    shell: ["Bent-knee opening", 8, "Lie with feet planted. Allow one knee to open to the side, keeping the opposite hip heavy. Return steadily."]
  };
  var yoga = {
    low: ["Low lunge", "Pad the rear knee and keep a short stance. Stay upright and use a chair for balance."],
    two: ["Warrior II", "Use a comfortable stance, knee following toes. Relax the shoulders and keep the front knee softly bent."],
    tree: ["Supported tree", "Use a wall. Rest the lifted foot at the ankle or calf, clear of the knee. Keep the toes down if needed."],
    chair: ["Chair pose", "Send hips back a little with feet grounded. Relax shoulders and shorten the bend as needed.", false],
    half: ["Supported Warrior III", "Hands on a chair, hinge gently forward. Reach one foot back, staying low enough to keep the hips level."],
    twist: ["Reclined twist", "Lie back and let bent knees settle to one side within an easy range. Support thighs on a cushion."],
    figure: ["Reclined figure four", "Cross one ankle above the opposite knee and gently draw the legs in. Keep the foot active."],
    ham: ["Reclined hamstring stretch", "Hold behind one thigh and straighten the knee gently. Keep the head supported and avoid tugging."],
    plank: ["Supported plank pose", "Use a wall or knees-down plank. Press the surface away, keep shoulders over hands and ribs quiet. If comfortable, add one natural breath next week. Use the wall for wrist discomfort.", false],
    puppy: ["Puppy pose at the wall", "Rest hands on a wall. Step back and fold gently at the hips. Keep the neck relaxed.", false],
    mountain: ["Mountain pose", "Stand evenly over both feet, knees soft. Let arms hang and lengthen through the crown.", false],
    thread: ["Thread the needle", "From hands and knees, slide one arm underneath, rotating the ribs gently. Try a seated twist if preferred."],
    cat: ["Cat\u2013cow", "On hands and knees or seated, move gently from rounding to lengthening the back with each breath.", false],
    bound: ["Supported butterfly", "Lie back and bring the soles together, with cushions under the thighs. Let the hips relax.", false],
    side: ["Seated side stretch", "Stay tall on both sitting bones and gently reach up and over to the side."]
  };
  var classes = {
    glutes: ["Glutes & hip control", "Glutes", "Keep your pelvis level as each leg works. Move slowly through the lowering phase.", 35, ["bridge", "clam", "kicks", "slide"], ["two", "chair", "figure", "ham"], "Feel the contact of the floor beneath you. On each exhale, soften your feet, hips and shoulders."],
    upper: ["Arms & upper back", "Arms", "Use controlled presses for the arms and shoulders, then practise steady trunk support.", 35, ["arm", "swan", "wall", "bird", "bend"], ["plank", "puppy", "thread", "twist"], "Notice the breath around the side ribs. When your mind wanders, return to the feeling of the next breath."],
    easy: ["Gentle mobility", "Restore", "Move at an easy pace. This is a recovery practice, with no strength target.", 30, ["shell", "slide", "arm"], ["cat", "low", "figure", "bound", "twist"], "Rest your hands comfortably. Notice three sounds, then let attention settle on natural breathing."],
    hips: ["Glutes & balance", "Balance", "Work one side at a time. Start on the less steady side and match the range on the other.", 40, ["split", "lifts", "side", "toe"], ["low", "half", "tree", "figure"], "Feel the weight settle through each side of your body. Let your breathing find its own pace."],
    core: ["Core & full body", "Full body", "Keep the trunk quiet while the limbs move. Release any unnecessary tension in the neck.", 35, ["stretch", "swim", "wall", "bend"], ["mountain", "plank", "puppy", "twist"], "Count ten comfortable exhales, then start again. If counting feels distracting, let it go."]
  };
  var schedule = ["glutes", "upper", "easy", null, "hips", "core", null];
  function practice(start2, d, reduced = false) {
    const week2 = Math.max(0, Math.floor(span(d, start2) / 7)), stage = week2 % 4, key = schedule[(utc(d).getUTCDay() + 6) % 7];
    const [phase, tip] = stages[stage], meta = { week: week2, phase, tip, stage, key, d };
    if (!key) return { ...meta, title: "Rest day", short: "Rest", minutes: 0, groups: [] };
    const [title, short, intent, length, moves, asanas, mind] = classes[key], light = stage === 3 || key === "easy" || reduced;
    const minutes = light ? 30 : length, rounds = light ? 1 : 2, workTime = light ? 8 : length === 40 ? 18 : 15;
    const first = [
      move("Pilates rib breathing", "5 breaths", "Sit tall or lie with knees bent. Let the ribs widen softly as you inhale. Exhale naturally without pulling the belly in hard."),
      move("Cat\u2013cow", "6 cycles", yoga.cat[1]),
      move("Pelvic clock", "5 each way", "Lie with feet planted. Trace a small clock with your pelvis and keep the shoulders relaxed.")
    ];
    const pilates = moves.map((id) => {
      if (light) id = { split: "bridge", side: "clam", toe: "slide", stretch: "slide", bend: "shell", swim: "bird" }[id] || id;
      const [name, n, hint, each = true] = exercises[id], hold = !light && stage === 2;
      const reps = light ? Math.ceil(n * 0.7) : stage === 1 ? n + 2 : n;
      return move(light && id === "wall" ? "Wall Pilates push-up" : name, reps + (each ? " / side" : " reps") + (hold ? " \xB7 2 s pause" : ""), hint + (light && id === "wall" ? " Keep the wall variation today." : "") + (hold ? " Pause at the most controlled point, then return slowly." : ""));
    });
    const flow = asanas.map((id) => {
      if (light) id = { half: "mountain", two: "side", chair: "bound", plank: "side" }[id] || id;
      const [name, hint, each = true] = yoga[id];
      return move(name, (light ? 3 : 5) + " breaths" + (each ? " / side" : ""), hint);
    });
    const groups = [
      ["Arrive", 5, "One warm-up round. Take your time between movements.", first],
      ["Mat Pilates", workTime, rounds + " round" + (rounds > 1 ? "s" : "") + " \xB7 Reps shown per round. Rest 30\u201360 seconds as needed.", pilates],
      ["Yoga", minutes - workTime - 10, light ? "One slow round with supported transitions. Rest as needed." : "Two unhurried rounds. Use a stable wall or chair as needed.", flow],
      ["Meditation", 5, "Finish seated or lying comfortably. No breath holds.", [move("Quiet meditation", "5 min", mind)]]
    ];
    return { ...meta, title, short, minutes, intent, light, groups, tip: reduced || key === "easy" ? "Practise gently. Keep each movement comfortable." : tip };
  }

  // web/studio.js
  var $ = (s) => document.querySelector(s);
  var modal = $("#modal");
  var app = $("#app");
  var e = (v) => String(v ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
  var btn = (action, txt, cl = "soft", attr = "") => '<button type="button" class="' + cl + '" data-go="' + action + '" ' + attr + ">" + txt + "</button>";
  var flower = '<svg viewBox="-155 -155 310 310" fill="none" aria-hidden="true" class="flower">' + Array.from({ length: 32 }, (_, i) => '<ellipse rx="55" ry="103" cy="-39" transform="rotate(' + i * 11.25 + ')" stroke="' + (i % 2 ? "#eccda2" : "#a0decd") + '" stroke-width=".9"/>').join("") + '<circle r="25" fill="#afdbca" opacity=".15"/></svg>';
  var clock = (sec) => String(Math.floor(sec / 60)).padStart(2, "0") + ":" + String(sec % 60).padStart(2, "0");
  var dayNow = () => new Intl.DateTimeFormat("sv-SE", { year: "numeric", month: "2-digit", day: "2-digit" }).format(/* @__PURE__ */ new Date());
  var db;
  var day;
  var today;
  var start;
  var page = "practice";
  var timer = null;
  var valid = (d) => /^\d{4}-\d\d-\d\d$/.test(d) && !isNaN(Date.parse(d)) && plus(d, 0) === d;
  var entry = (d) => db.logs[d] || {};
  var plan = (d) => practice(start, d, !!entry(d).gentle);
  var canChange = () => day <= today && day >= start && !!plan(day).key;
  var save = () => window.cloud.save(db);
  var dialog = (heading, body) => {
    modal.innerHTML = '<div class="row"><h2>' + heading + "</h2>" + btn("close", "\xD7", "mClose", 'aria-label="Close"') + "</div>" + body;
    modal.showModal();
  };
  var note = (s) => '<p class="mNote">' + s + "</p>";
  var nav = { practice: "Practice", calendar: "Calendar", history: "Journal", guide: "Guide" };
  var blockDate = (d) => plus(start, Math.max(0, Math.floor(span(d, start) / 7)) * 7);
  function week(d) {
    const from = blockDate(d), to = plus(from, 6), w = plan(from);
    const days = Array.from({ length: 7 }, (_, i) => plus(from, i)), done = days.filter((x) => entry(x).done).length;
    return '<div class="mWeek"><div class="row">' + btn("week:-1", "\u2039", "mArrow", 'aria-label="Previous week" ' + (from === start ? "disabled" : "")) + "<div><b>Week " + (w.week + 1) + " \xB7 " + w.phase + "</b><small>" + format(from, { month: "short", day: "numeric" }) + " \u2013 " + format(to, { month: "short", day: "numeric", year: "numeric" }) + " &nbsp; \xB7 &nbsp; " + done + "/5</small></div>" + btn("week:1", "\u203A", "mArrow", 'aria-label="Next week"') + '</div><div class="mDays">' + days.map((x) => {
      const p = plan(x), r = entry(x);
      return btn("date:" + x, "<small>" + format(x, { weekday: "short" }) + "</small><b>" + Number(x.slice(-2)) + "</b><span>" + (r.done ? "\u2713 " : r.items ? "\u2022 " : "") + p.short + "</span>", "mDay" + (x === day ? " active" : "") + (today === x ? " now" : ""), 'aria-pressed="' + (day === x) + '" aria-label="' + format(x) + " " + p.title + (r.done ? " completed" : "") + '"');
    }).join("") + "</div></div>";
  }
  function mast(p, r) {
    const title = r.done ? "Practice complete" : p.title;
    return '<section class="mHero">' + flower + '<div><div class="eyebrow">' + format(day, { weekday: "long", month: "long", day: "numeric" }) + "</div><h1>" + title + "</h1><p>" + (r.done ? e(r.title) + " \xB7 " + e(r.minutes) + " min" : p.key ? p.minutes + " min &nbsp; \xB7 &nbsp; Mat Pilates + yoga &nbsp; \xB7 &nbsp; 5 min meditation" : "Take the day off. Resume on your next practice day.") + "</p>" + (p.key ? btn("start", r.done ? "Review practice \u2193" : day > today ? "Preview practice \u2193" : "Begin practice \u2193", "primary") : btn("next", "Next practice \u2192", "primary")) + "</div></section>";
  }
  function card(g, i, r) {
    const [title, mins, desc, items] = g, logged = r.items || {}, can = canChange();
    return '<article class="card mBlock" id="seq' + i + '"><div class="row"><h2><span>0' + (i + 1) + "</span>" + title + "</h2><small>" + mins + " min</small></div>" + note(desc) + items.map((m, j) => {
      const id = i + "-" + j, marked = !!logged[id], text = marked ? "\u2713" : "";
      return '<div class="mMove' + (marked ? " checked" : "") + '">' + (can ? btn("check:" + id, text, "mCheck", 'aria-label="Mark ' + e(m.title) + '" aria-pressed="' + marked + '"') : "") + "<details><summary><b>" + e(m.title) + "</b><span>" + m.dose + "</span></summary>" + note(e(m.cue)) + "</details></div>";
    }).join("") + (i === 3 ? note(e(items[0].cue)) + (can ? btn("meditate", "Start 5-minute timer", "soft mWide") : "") : "") + "</article>";
  }
  function practicePage() {
    const p = plan(day), r = entry(day);
    if (!p.key) return week(day) + mast(p, r);
    const editable = canChange(), used = !!Object.keys(r.items || {}).length || !!r.done;
    return week(day) + mast(p, r) + '<section class="mLayout" id="sequence"><div class="mAside"><article class="card"><div class="eyebrow">Focus</div><h2>' + p.title + "</h2>" + note(p.intent) + note(p.tip) + (editable && p.stage !== 3 && p.key !== "easy" && !used ? btn("gentle", r.gentle ? "Return to full session" : "Take the gentle option", "link") : "") + '</article><div class="mHelp">Open any movement for cues. Check each once you finish its rounds. Reduce range if needed. Stop for pain or if you feel unwell.</div></div><div class="mList">' + p.groups.map((g, i) => card(g, i, r)).join("") + (editable ? '<div class="mEnd"><small id="mCount">' + Object.keys(r.items || {}).length + " / " + p.groups.flatMap((g) => g[3]).length + " checked</small>" + btn("finish", r.done ? "Edit log" : "Log practice", "primary") + "</div>" : "<p>Preview only. Logging opens on " + format(day) + ".</p>") + (r.done ? note(e(r.notes)) : "") + "</div></section>";
  }
  function calendar() {
    let anchor = blockDate(day);
    return "<h1>Practice calendar</h1>" + note("Four sessions and one gentle day each week. Two days off. Select a date to view the full practice.") + week(anchor) + '<div class="mSchedule">' + Array.from({ length: 7 }, (_, i) => {
      const d = plus(anchor, i), p = plan(d);
      return btn("date:" + d, "<span>" + format(d) + "</span><b>" + p.title + "</b><span>" + (entry(d).done ? "\u2713 Done" : p.minutes ? p.minutes + " min" : "Off") + "</span>", "mTile");
    }).join("") + "</div>";
  }
  function history() {
    const days = Object.keys(db.logs).filter(valid).sort().reverse().filter((d) => entry(d).done || Object.keys(entry(d).items || {}).length);
    return "<h1>Practice journal</h1>" + note(days.filter((d) => entry(d).done).length + " completed \xB7 " + days.reduce((n, d) => n + (Number(entry(d).minutes) || 0), 0) + " minutes recorded") + (days.length ? '<div class="mSchedule">' + days.map((d) => {
      const r = entry(d);
      return '<article class="card"><div class="row">' + btn("date:" + d, e(r.title || plan(d).title) + " \xB7 " + format(d), "link") + "<small>" + (r.done ? e(r.minutes) + " min" : "In progress") + "</small></div>" + note(Object.keys(r.items || {}).length + " movements checked" + (r.effort ? " \xB7 Effort " + e(r.effort) + "/10" : "") + (r.meditation != null ? " \xB7 Meditation " + Number(r.meditation) + " min" : "")) + (r.notes ? note(e(r.notes)) : "") + "</article>";
    }).join("") + "</div>" : note("Your first checked movement will appear here.")) + btn("export", "Download my backup", "soft");
  }
  function guide() {
    const focus = [
      ["Glutes & legs", "Two focused days pair bridges and side-lying work with supported standing poses. Prioritise a level pelvis and smooth lowering. When both rounds feel easy, progress an even bridge to a staggered stance."],
      ["Arms & upper back", "Twice weekly, use Pilates push-ups, supported side bends and plank. Move from a wall to a stable counter or knees only when both rounds are controlled. Add one breath or lower the support, one change at a time."],
      ["Core control", "Practise quiet breathing with heel slides and toe taps. Start with the heel supported if your back arches. Aim for even, comfortable movement."],
      ["Recovery", "Yoga and short meditations are part of every session. Skip movements that cause pain. Seek individual advice for injuries or medical restrictions."]
    ];
    return "<h1>Your practice guide</h1>" + note("Use a mat, a stable chair and a wall. Stay within a comfortable range and leave time between sides. The time blocks include rest. A completed round matters more than filling every minute.") + '<div class="mGrid">' + focus.map(([title, t]) => '<article class="card"><h2>' + title + "</h2>" + note(t) + "</article>").join("") + '</div><h2 class="mSpace">Four-week rhythm</h2>' + stages.map(([title, s], i) => '<div class="mGuide"><b>0' + (i + 1) + " \xB7 " + title + "</b>" + note(s) + "</div>").join("") + note("Repeat the cycle when ready. Compare controlled push-ups at the same support height, steady bridges, and comfortable balance on each side. Choose the gentle option before logging if you need more recovery.");
  }
  function render() {
    const r = plan(day);
    $("#nav").innerHTML = Object.entries(nav).map(([k, t]) => btn("nav:" + k, t, page === k ? "on" : "", 'aria-current="' + (page === k ? "page" : "false") + '"')).join("");
    $("#bar").innerHTML = '<div class="wrap row"><b>Mat studio</b>' + btn("sync", "Syncing\u2026", "", 'id="sync" aria-live="polite"') + '<div class="datebar">' + btn("today", "Today", "link") + btn("logout", "Sign out", "soft") + "</div></div>";
    $("#sideInfo").innerHTML = "<div><span>Practice cycle</span><strong>Week " + (r.week + 1) + "</strong><span>" + r.phase + "</span></div>";
    $("#settings").textContent = "\u2022\u2022\u2022";
    $(".avatar").textContent = "M";
    app.innerHTML = { practice: practicePage, calendar, history, guide }[page]() + "<footer><span>Kinetic / Mat studio</span>" + btn("settings", "My data", "link") + "</footer>";
    window.cloud.paint();
  }
  function navigate(next, d = day) {
    if (!valid(d) || d < start) return;
    day = d;
    page = next;
    render();
    scrollTo(0, 0);
  }
  function exportData() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(db, null, 2)], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "Mat-log-" + today + ".json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  function logPractice() {
    const r = entry(day), p = plan(day);
    const time = (key, title, max, value = "", min = 0) => "<label>" + title + '<input type="number" name="' + key + '" min="' + min + '" max="' + max + '" value="' + e(value) + '" ' + (key === "minutes" ? "required" : "") + "></label>";
    dialog("Log practice", note(format(day) + " \xB7 " + p.title) + '<form id="matLog"><div class="fields">' + time("minutes", "Total minutes", 300, r.minutes ?? "", 1) + time("meditation", "Meditation minutes", 60, r.meditation ?? "") + time("effort", "Effort / 10", 10, r.effort ?? "", 1) + '</div><label>Practice notes<textarea maxlength="900" name="notes" placeholder="Reps, holds, support used or how you felt">' + e(r.notes) + '</textarea></label><button class="primary mWide">Save practice</button></form>');
  }
  function edit() {
    return db.logs[day] ??= {};
  }
  function timerPaint() {
    if (!timer) return;
    const seconds = timer.end ? Math.max(0, Math.ceil((timer.end - Date.now()) / 1e3)) : timer.left;
    $("#medTime").textContent = clock(seconds);
    if (!seconds) {
      timer.end = 0;
      timer.left = 0;
      $("#pauseMed").hidden = true;
      $("#medMsg").textContent = "Gently bring your attention back. Open your eyes when ready.";
      $("#medDone").hidden = false;
    }
  }
  function meditate() {
    timer = { end: Date.now() + 3e5, left: 300 };
    dialog("Quiet meditation", '<div class="mTimer">' + flower + '<strong id="medTime" role="timer">05:00</strong></div><p id="medMsg">' + e(plan(day).groups[3][3][0].cue) + '</p><div class="row mSpace">' + btn("pause", "Pause", "soft", 'id="pauseMed"') + btn("medDone", "Log 5 minutes", "primary", 'id="medDone" hidden') + btn("close", "Close", "link") + "</div>");
    timerPaint();
  }
  modal.addEventListener("close", () => {
    timer = null;
  });
  setInterval(() => {
    if (timer && modal.open) timerPaint();
  }, 500);
  document.addEventListener("submit", (ev) => {
    if (ev.target.id !== "matLog" || !canChange()) return;
    ev.preventDefault();
    const f = new FormData(ev.target);
    if (+f.get("meditation") > +f.get("minutes")) {
      alert("Include meditation in the total minutes.");
      return;
    }
    Object.assign(edit(), { title: plan(day).title, done: true, minutes: +f.get("minutes"), effort: f.get("effort") ? +f.get("effort") : null, meditation: f.get("meditation") ? +f.get("meditation") : null, notes: f.get("notes").trim().slice(0, 900) });
    save();
    modal.close();
    render();
    scrollTo(0, 0);
  });
  document.addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-go]");
    if (!b) return;
    const [a, v] = b.dataset.go.split(":");
    if (a === "nav" && Object.hasOwn(nav, v)) return navigate(v);
    if (a === "dash" || a === "today") return navigate("practice", today < start ? start : today);
    if (a === "week") return navigate(page, plus(blockDate(day), Number(v) * 7));
    if (a === "date") return navigate("practice", v);
    if (a === "next") {
      let d = plus(day, 1);
      while (!plan(d).key) d = plus(d, 1);
      return navigate("practice", d);
    }
    if (a === "sync") return window.cloud.sync();
    if (a === "logout") return window.cloud.logout();
    if (a === "settings") return dialog("My data", note("Download your private log before switching devices if a save is pending. Keep your copy private.") + btn("export", "Download backup") + " " + btn("logout", "Sign out", "link"));
    if (a === "export") return exportData();
    if (a === "close") return modal.close();
    if (a === "start") return $("#sequence").scrollIntoView({ block: "start" });
    if (!canChange()) return;
    if (a === "gentle" && !entry(day).done && !Object.keys(entry(day).items || {}).length) {
      const r = edit();
      r.gentle = !r.gentle;
      save();
      render();
      return;
    }
    if (a === "finish") return logPractice();
    if (a === "meditate") return meditate();
    if (a === "pause" && timer) {
      if (timer.end) {
        timer.left = Math.max(0, Math.ceil((timer.end - Date.now()) / 1e3));
        timer.end = 0;
        b.textContent = "Resume";
      } else {
        timer.end = Date.now() + timer.left * 1e3;
        b.textContent = "Pause";
      }
      return timerPaint();
    }
    if (a === "medDone" && timer && !timer.left) {
      const r = edit();
      (r.items ??= {})["3-0"] = true;
      r.meditation = 5;
      modal.close();
      save();
      render();
      return;
    }
    if (a === "check" && /^\d-\d$/.test(v)) {
      const r = edit(), items = r.items ??= {};
      if (items[v]) delete items[v];
      else items[v] = true;
      b.textContent = items[v] ? "\u2713" : "";
      b.setAttribute("aria-pressed", String(!!items[v]));
      b.parentNode.classList.toggle("checked", !!items[v]);
      $("#mCount").textContent = Object.keys(items).length + " / " + plan(day).groups.flatMap((g2) => g2[3]).length + " checked";
      const g = $("[data-go=gentle]");
      if (g) g.disabled = !!Object.keys(items).length;
      save();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && !modal.open && today !== dayNow()) {
      if (day === today) day = dayNow();
      today = dayNow();
      if (day < start) day = start;
      render();
    }
  });
  window.canApplyCloud = () => !modal.open;
  window.applyCloud = (state) => {
    db = state;
    render();
  };
  window.mountTraining = (state) => {
    db = state;
    today = dayNow();
    start = valid(db.programStart) ? db.programStart : today;
    day = today < start ? start : today;
    document.title = "Kinetic \xB7 Mat studio";
    document.body.classList.add("mat");
    document.body.classList.remove("locked");
    $("#login").hidden = true;
    render();
  };
})();
