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
  var flower = '<svg viewBox="-155 -155 310 310" fill="none" aria-hidden="true" class="flower">' + Array.from({ length: 32 }, (_, i) => '<ellipse rx="55" ry="103" cy="-39" transform="rotate(' + i * 11.25 + ')" stroke="' + (i % 2 ? "var(--accent)" : "#c4c4ff") + '" stroke-width=".9"/>').join("") + '<circle r="25" fill="#afdbca" opacity=".15"/></svg>';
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
  var early = "";
  var list = (d) => plan(d).groups.flatMap((g, i) => g[3].map((m, j) => ({ ...m, id: i + "-" + j })));
  var countOf = (r) => Object.values(r.items || {}).filter(Boolean).length;
  var hasWork = (r) => !!(r.done || countOf(r) || Object.keys(r.movements || {}).length);
  var canChange = () => day >= start && !!plan(day).key && (day <= today || day === early || hasWork(entry(day)));
  var progress = (d) => countOf(entry(d)) + " / " + list(d).length;
  var labelOf = (x) => [x?.rounds ? x.rounds + " round" + (x.rounds === 1 ? "" : "s") : "", x?.actual, x?.note].filter(Boolean).map(e).join(" \xB7 ");
  function mark(r, id, yes) {
    const items = r.items ??= {};
    if (yes) items[id] = true;
    else delete items[id];
  }
  function resumeAt(id) {
    const before = document.getElementById(id)?.getBoundingClientRect().top;
    const open = Array.from(app.querySelectorAll(".mBlock details"), (d) => d.open);
    render();
    app.querySelectorAll(".mBlock details").forEach((d, i) => d.open = !!open[i]);
    app.querySelectorAll(".tiles,.mMove.checked").forEach((node) => {
      if (node.id !== id) node.getAnimations?.({ subtree: true }).forEach((anim) => {
        if (anim.effect?.getTiming().iterations === 1) anim.finish();
      });
    });
    const after = document.getElementById(id);
    if (after && before != null) scrollBy(0, after.getBoundingClientRect().top - before);
  }
  var save = () => window.cloud.save(db);
  var dialog = (heading, body) => {
    modal.innerHTML = '<div class="row"><h2>' + heading + "</h2>" + btn("close", "\xD7", "mClose", 'aria-label="Close"') + "</div>" + body;
    modal.showModal();
  };
  var note = (s) => '<p class="mNote">' + s + "</p>";
  var paths = {
    fork: "M3 3v6q0 3 3 3h2q3 0 3-3V3M7 3v18M20 21V3q-5 1-5 9h5",
    bin: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",
    cal: "M4 5h16v16H4zM8 3v4m8-4v4M4 10h16",
    chart: "M4 20v-8m5 8V5m6 15V9m5 11V3",
    eye: "M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0",
    book: "M12 6q-5-3-10-1v14q5-2 10 1q5-3 10-1V5q-5-2-10 1v14",
    close: "M6 6l12 12m0-12L6 18",
    tick: "M4.5 12l5 5L20 6.5",
    right: "M9 5l7 7-7 7",
    left: "M15 5l-7 7 7 7",
    down: "M5 9l7 7 7-7",
    play: "M6 4L20 12 6 20Z",
    pause: "M8 5v14m8-14v14",
    time: "M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M12 6v6l4 2",
    menu: "M4 6h7m5 0h4M4 18h4m5 0h7M16 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M13 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0",
    signal: "M5 20v-4m5 4v-8m5 8V8m5 12V4",
    arrow: "M4 12h16m-6-6 6 6-6 6",
    plus: "M5 12h14M12 5v14",
    pulse: "M2 12h5l3-8 5 16 3-8h4",
    target: "M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M17 12A5 5 0 1 1 7 12a5 5 0 1 1 10 0M12 12h.1",
    layers: "M2 8l10-5 10 5-10 5-10-5m0 5 10 5 10-5M2 17l10 5 10-5",
    save: "M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6",
    weight: "M6 6v12M3 9v6m3-3h12m0-6v12m3-9v6",
    note: "M15 5l4 4M4 20l5-1L21 7l-4-4L5 15Z",
    back: "M20 12H4m6-6-6 6 6 6",
    shield: "M12 2l8 3v7q-1 7-8 10-7-3-8-10V5zM8 12l3 3 5-6"
  };
  var ic = (k, z = 18) => '<svg aria-hidden="true" width="' + z + '" height="' + z + '" viewBox="0 0 24 24" fill="' + (k === "play" ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="' + paths[k] + '"/></svg>';
  function circle(r, amt, col, width = 9, offset = 0) {
    let c = 2 * r * Math.PI;
    return '<circle cx="80" cy="80" r="' + r + '" stroke="' + col + '" stroke-width="' + width + '" stroke-dasharray="' + amt * c + " " + c + '" stroke-dashoffset="' + -offset * c + '" stroke-linecap="' + (width < 14 ? "round" : "butt") + '" fill="none" transform="rotate(-90 80 80)"/>';
  }
  var statistic = (label, value, color) => '<div><small><i style="background:' + color + '"></i>' + label + "</small><b>" + value + "</b></div>";
  var palette = ["#b5f743", "#ff7364", "#ffad47", "#50e4f7", "#bf95ff", "#fa81d7"];
  var swatches = () => '<p>Accent colour</p><div class="swatches">' + palette.map((c, i) => btn("accent:" + i, (db.color ?? 5) === i ? ic("tick") : "", "color", 'aria-label="' + ["Lime", "Coral", "Amber", "Cyan", "Purple", "Pink"][i] + '" style="background:' + c + '"')).join("") + "</div>";
  var nav = { practice: "Dashboard", calendar: "Calendar", history: "Logbook", body: "Progress", guide: "Plan guide" };
  var symbols = { practice: "target", calendar: "cal", history: "note", body: "chart", guide: "book" };
  var blockDate = (d) => plus(start, Math.max(0, Math.floor(span(d, start) / 7)) * 7);
  function daysOf(d) {
    return Array.from({ length: 7 }, (_, i) => plus(blockDate(d), i));
  }
  function week(d) {
    const dates = daysOf(d), from = dates[0], to = dates[6], w = plan(from);
    return '<div class="heading row workoutHead"><div><div class="eyebrow accent"><span class="dash"></span>Week ' + (w.week + 1) + " &nbsp; / &nbsp; " + w.phase + '</div></div><div class="datebar">' + btn("today", "Today", "soft") + '<div class="picker">' + btn("week:-1", ic("left", 16), "icon", 'aria-label="Previous week" ' + (from === start ? "disabled" : "")) + "<b>" + format(from, { month: "short", day: "numeric" }) + " \u2013 " + format(to, { month: "short", day: "numeric", year: "numeric" }) + "</b>" + btn("week:1", ic("right", 16), "icon", 'aria-label="Next week"') + '</div></div></div><section class="days">' + dates.map((x) => {
      const p = plan(x), r = entry(x);
      return btn("date:" + x, '<span class="line"><span>' + format(x, { weekday: "short" }) + " <b>" + Number(x.slice(-2)) + "</b></span>" + (r.done ? '<i class="check">' + ic("tick", 13) + "</i>" : hasWork(r) ? '<i class="dot partial"></i>' : x === today ? '<i class="dot"></i>' : "") + "</span><strong>" + p.short + "</strong>", "day" + (x === day ? " chosen" : ""), 'aria-pressed="' + (day === x) + '" aria-label="' + format(x) + " " + p.title + (r.done ? " completed" : hasWork(r) ? " in progress" : "") + '"');
    }).join("") + "</section>";
  }
  function mast(p, r) {
    const days = daysOf(day), logged = days.filter((x) => entry(x).done), n = logged.length;
    const main = logged.filter((x) => plan(x).key !== "easy").length, quiet = days.filter((x) => Number(entry(x).meditation) > 0).length;
    const colors = ["var(--accent)", "var(--tone)", "var(--cool)"];
    const weekly = [n / 5, main / 4, quiet / 5].map((a, i) => circle(68 - i * 15, 1, "#ffffff12", 10) + (a ? circle(68 - i * 15, Math.min(a, 1), colors[i], 10) : "")).join("");
    const dial = (title, go, arcs2, number, labels, values) => '<section class="card dial"><div class="row"><h2>' + title + "</h2>" + btn(go, ic("right", 17), "icon", 'aria-label="Open ' + title + '"') + '</div><div class="disc"><svg viewBox="0 0 160 160" aria-hidden="true">' + arcs2 + "</svg><strong>" + number + '</strong></div><div class="triplet">' + labels.map((v, i) => statistic(v, values[i], colors[i])).join("") + "</div></section>";
    const times = p.key ? [p.groups[1][1], p.groups[2][1], 10] : [0, 0, 0];
    let offset = 0;
    const arcs = circle(60, 1, "#ffffff12", 19) + times.map((mins, i) => {
      if (!mins) return "";
      const arc = circle(60, mins / p.minutes, colors[i], 19, offset);
      offset += mins / p.minutes;
      return arc;
    }).join("");
    const count = countOf(r), total = p.groups.flatMap((g) => g[3]).length;
    const metric = (label, icon, value) => "<span>" + ic(icon, 16) + "<small>" + label + "</small><strong>" + value + "</strong></span>";
    return '<div class="tiles"><section class="hero banner mHero"><div class="runner"></div><div class="heroText"><div class="greet">' + (r.done ? "Completed" : hasWork(r) ? "In progress" : day === today ? "Today" : day > today ? "Upcoming" : "Practice") + " \xB7 " + format(day) + "</div><h1>" + p.title + '</h1><div class="info">' + (p.key ? r.done ? e(r.minutes) + " min logged" : p.minutes + " min &nbsp;\xB7&nbsp; " + (p.light ? "Gentle" : "Pilates + yoga") : "Rest & recovery") + '</div><div class="todayActions">' + (p.key ? btn("start", ic(r.done ? "book" : "play", 14) + (r.done ? "Review practice" : !canChange() ? "Preview practice" : hasWork(r) ? "Resume practice" : "Start practice"), "primary") : btn("next", "Next practice " + ic("arrow", 15), "primary")) + '</div><div class="vitals">' + metric("Week", "cal", p.week + 1) + metric("Moves", "layers", '<b id="mMoves">' + count + " / " + total + "</b>") + metric("Meditation", "time", (Number(r.meditation) || 0) + "<em> min</em>") + "</div></div></section>" + dial("Weekly activity", "nav:history", weekly, n * 20 + "%", ["All", "Main", "Medit."], [n + "/5", main + "/4", quiet + "/5"]) + dial("Session split", p.key ? "start" : "nav:calendar", arcs, p.key ? p.minutes + "<small>min</small>" : "Off", ["Pilates", "Yoga", "Other"], times.map((v) => v + "m")) + "</div>";
  }
  function card(g, i, r) {
    const [title, mins, desc, items] = g, logged = r.items || {}, can = canChange();
    return '<article class="card mBlock" id="seq' + i + '"><div class="row"><h2><span>0' + (i + 1) + "</span>" + title + "</h2><small>" + mins + ' min</small></div><details class="mHint"><summary>' + (i === 1 || i === 2 ? plan(day).light ? "1 round" : "2 rounds" : "Guidance") + "</summary>" + note(desc) + "</details>" + items.map((m, j) => {
      const id = i + "-" + j, marked = !!logged[id], record = r.movements?.[id], details = labelOf(record);
      return '<div id="move-' + id + '" class="mMove' + (marked ? " checked" : "") + '">' + (can ? btn("check:" + id, marked ? ic("tick", 16) : "", "mCheck", 'aria-label="Mark ' + e(m.title) + ' complete" aria-pressed="' + marked + '"') : "") + "<details><summary><b>" + e(m.title) + "</b><span>" + e(m.dose) + "</span></summary>" + note(e(m.cue)) + "</details>" + (can ? btn("move:" + id, ic("note", 15) + "<span>" + (record ? "Edit" : "Log") + "</span>", "mLog", 'aria-label="Log ' + e(m.title) + '"') : "") + (details ? '<div class="moveDetail">' + details + "</div>" : "") + "</div>";
    }).join("") + (i === 3 ? can ? btn("meditate", "Start 5-minute timer", "soft mWide") : "" : "") + "</article>";
  }
  function practicePage() {
    const p = plan(day), r = entry(day);
    if (!p.key) return mast(p, r) + window.bodyTracker.core(day, true, true, p.stage) + window.bodyTracker.summary() + week(day);
    const editable = canChange(), used = hasWork(r);
    return mast(p, r) + window.bodyTracker.summary() + week(day) + '<section class="mLayout" id="sequence"><div class="mList"><div class="row planHead"><h2>Exercises</h2><span class="count" id="mCount" aria-live="polite">' + progress(day) + "</span>" + (editable && p.stage !== 3 && p.key !== "easy" && !used ? btn("gentle", r.gentle ? "Full session" : "Gentle option", "link rangeAction") : "") + "</div>" + (!editable ? '<div class="mEarly">Preview \xB7 ' + format(day) + btn("early", "Log early", "soft") + "</div>" : day > today ? '<div class="mEarly">Logging for ' + format(day) + "</div>" : "") + p.groups.map((g, i) => card(g, i, r) + (i === 1 ? window.bodyTracker.core(day, true, p.light, p.stage) : "")).join("") + (editable ? btn("finish", r.done ? "Edit log" : "Log practice", "primary wide") : "") + (r.done ? note(e(r.notes)) : "") + '</div><aside class="mAside"><article class="card"><div class="eyebrow">Practice focus</div><h2>' + p.phase + "</h2>" + note(p.intent) + note(p.tip) + btn("nav:guide", "View plan " + ic("arrow", 15), "link") + '</article><div class="mHelp">Stop for pain or if you feel unwell.</div></aside></section>';
  }
  function calendar() {
    let anchor = blockDate(day);
    return "<h1>Practice calendar</h1>" + note("Four sessions \xB7 One gentle day \xB7 Two days off") + week(day) + '<div class="mSchedule">' + Array.from({ length: 7 }, (_, i) => {
      const d = plus(anchor, i), p = plan(d);
      return btn("date:" + d, "<span>" + format(d) + "</span><b>" + p.title + "</b><span>" + (entry(d).done ? "\u2713 Done" : hasWork(entry(d)) ? progress(d) + " done" : p.minutes ? p.minutes + " min" : "Off") + "</span>", "mTile");
    }).join("") + "</div>";
  }
  function history() {
    const days = Object.keys(db.logs).filter(valid).sort().reverse().filter((d) => hasWork(entry(d)));
    return "<h1>Practice journal</h1>" + note(days.filter((d) => entry(d).done).length + " completed \xB7 " + days.reduce((n, d) => n + (Number(entry(d).minutes) || 0), 0) + " minutes recorded") + (days.length ? '<div class="mSchedule">' + days.map((d) => {
      const r = entry(d);
      return '<article class="card"><div class="row">' + btn("date:" + d, e(r.title || plan(d).title) + " \xB7 " + format(d), "link") + "<small>" + (r.done ? e(r.minutes) + " min" : "In progress") + "</small></div>" + note(progress(d) + " movements checked" + (r.effort ? " \xB7 Effort " + e(r.effort) + "/10" : "") + (r.meditation != null ? " \xB7 Meditation " + Number(r.meditation) + " min" : "")) + list(d).filter((m) => r.items?.[m.id] || r.movements?.[m.id]).map((m) => {
        const record = r.movements?.[m.id], info = labelOf(record);
        return btn("review:" + d + ":" + m.id, '<span class="moveMark">' + (r.items?.[m.id] ? "\u2713" : "\u25CB") + "</span><span>" + e(record?.title || m.title) + (info ? "<small>" + info + "</small>" : "") + "</span>" + ic("right", 14), "mHistoryRow");
      }).join("") + (r.notes ? note(e(r.notes)) : "") + "</article>";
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
    window.bodyTracker.connect({ state: () => db, today: () => dayNow(), page: () => navigate("body"), save, render });
    const r = plan(day);
    document.documentElement.style.setProperty("--accent", palette[db.color] || palette[5]);
    $("#nav").innerHTML = Object.entries(nav).map(([k, t]) => btn("nav:" + k, ic(symbols[k], 17) + t, page === k ? "on" : "", 'aria-current="' + (page === k ? "page" : "false") + '"')).join("");
    $("#bar").innerHTML = '<div class="wrap row"><b>' + nav[page] + "</b>" + btn("sync", "Syncing\u2026", "", 'id="sync" aria-live="polite"') + '<div class="datebar"><span>' + ic("cal", 16) + format(today, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + "</span>" + (page === "practice" && canChange() ? btn("finish", ic("note", 17) + (entry(day).done ? "Edit log" : "Log practice"), "primary") : page === "practice" && r.key ? btn("early", "Log early", "primary") : btn("today", "Today", "primary")) + btn("settings", ic("menu"), "icon", 'aria-label="Appearance and backup"') + "</div></div>";
    const dates = daysOf(day);
    $("#sideInfo").innerHTML = "<div><span>" + ic("pulse", 17) + " This week</span><strong>" + dates.filter((x) => entry(x).done).length + ' <small>/ 5 sessions</small></strong><div class="minidays">' + dates.map((d) => btn("date:" + d, format(d, { weekday: "narrow" }), entry(d).done ? "ok" : "", 'aria-label="' + format(d) + '"')).join("") + "</div></div><span>MAT STUDIO</span>";
    $("#settings").innerHTML = ic("menu");
    $(".avatar").textContent = "KT";
    app.innerHTML = { practice: practicePage, calendar, history, body: () => window.bodyTracker.view(), guide }[page]() + "<footer><span>Kinetic / Mat studio</span>" + btn("settings", "My data", "link") + "</footer>";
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
  function movementLog(id) {
    const m = list(day).find((x) => x.id === id);
    if (!m) return;
    const r = entry(day), v = r.movements?.[id], checked = r.items?.[id];
    dialog(e(m.title), note(format(day) + " \xB7 " + e(m.dose)) + '<form id="movementLog" data-id="' + id + '"><div class="fields"><label>Rounds<input type="number" inputmode="numeric" name="rounds" min="1" max="99" value="' + e(v?.rounds ?? "") + '"></label><label>Reps or time<input name="actual" maxlength="60" placeholder="' + e(m.dose) + '" value="' + e(v?.actual ?? "") + '"></label></div><label>Notes<textarea name="note" maxlength="500" placeholder="How did it feel?">' + e(v?.note || "") + '</textarea></label><label class="mChoice"><input type="checkbox" name="complete" ' + (checked || !v ? "checked" : "") + '>Completed</label><button class="primary mWide">Save movement</button></form>');
  }
  function logPractice() {
    const r = entry(day), p = plan(day);
    const time = (key, title, max, value = "", min = 0) => "<label>" + title + '<input type="number" name="' + key + '" min="' + min + '" max="' + max + '" value="' + e(value) + '" ' + (key === "minutes" ? "required" : "") + "></label>";
    dialog("Log practice", note(format(day) + " \xB7 " + p.title) + '<form id="matLog"><div class="mLogHead"><b>Completed movements</b>' + btn("all", list(day).every((m) => r.items?.[m.id]) ? "Clear all" : "Select all", "link") + '</div><div class="mChecklist">' + list(day).map((m) => '<label class="mChoice"><input type="checkbox" name="moves" value="' + m.id + '" ' + (r.items?.[m.id] ? "checked" : "") + ">" + e(m.title) + "</label>").join("") + '</div><div class="fields">' + time("minutes", "Total minutes", 300, r.minutes ?? "", 1) + time("meditation", "Meditation minutes", 60, r.meditation ?? "") + time("effort", "Effort / 10", 10, r.effort ?? "", 1) + '</div><label>Practice notes<textarea maxlength="900" name="notes" placeholder="Reps, holds, support used or how you felt">' + e(r.notes) + '</textarea></label><button class="primary mWide">Save practice</button></form>');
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
  document.addEventListener("change", (ev) => {
    if (ev.target.matches("#matLog [name=moves]")) modal.querySelector("[data-go=all]").textContent = modal.querySelector("[name=moves]:not(:checked)") ? "Select all" : "Clear all";
  });
  document.addEventListener("submit", (ev) => {
    if (ev.target.id === "movementLog") {
      ev.preventDefault();
      if (!canChange()) return;
      const id = ev.target.dataset.id, m = list(day).find((x) => x.id === id);
      if (!m) return;
      const f2 = new FormData(ev.target), r = edit(), records = r.movements ??= {};
      const rounds = Number(f2.get("rounds")) || null, actual = f2.get("actual").trim().slice(0, 60), memo = f2.get("note").trim().slice(0, 500);
      if (rounds || actual || memo) records[id] = { title: m.title, rounds, actual, note: memo };
      else delete records[id];
      mark(r, id, f2.has("complete"));
      save();
      modal.close();
      resumeAt("move-" + id);
      return;
    }
    if (ev.target.id !== "matLog" || !canChange()) return;
    ev.preventDefault();
    const f = new FormData(ev.target);
    if (+f.get("meditation") > +f.get("minutes")) {
      alert("Include meditation in the total minutes.");
      return;
    }
    const selected = new Set(f.getAll("moves"));
    for (const m of list(day)) mark(edit(), m.id, selected.has(m.id));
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
    if (a === "nav" && Object.hasOwn(nav, v)) return navigate(v, v === "practice" ? today < start ? start : today : day);
    if (a === "dash" || a === "today") return navigate("practice", today < start ? start : today);
    if (a === "week") return navigate(page, plus(blockDate(day), Number(v) * 7));
    if (a === "date") return navigate("practice", v);
    if (a === "review" && valid(v) && v >= start) {
      navigate("practice", v);
      const id = b.dataset.go.split(":")[2];
      document.getElementById("move-" + id)?.scrollIntoView({ block: "center" });
      if (canChange()) movementLog(id);
      return;
    }
    if (a === "early" && day > today && plan(day).key) {
      early = day;
      render();
      $("#sequence").scrollIntoView({ block: "start" });
      return;
    }
    if (a === "next") {
      let d = plus(day, 1);
      while (!plan(d).key) d = plus(d, 1);
      return navigate("practice", d);
    }
    if (a === "sync") return window.cloud.sync();
    if (a === "logout") return window.cloud.logout();
    if (a === "accent" && /^[0-5]$/.test(v)) {
      db.color = Number(v);
      save();
      render();
      $(".swatches").outerHTML = swatches().slice(swatches().indexOf("<div"));
      return;
    }
    if (a === "settings") return dialog("My data", swatches() + note("Download your private log before switching devices if a save is pending. Keep your copy private.") + btn("export", "Download backup") + " " + btn("logout", "Sign out", "link"));
    if (a === "export") return exportData();
    if (a === "close") return modal.close();
    if (a === "start") return $("#sequence").scrollIntoView({ block: "start" });
    if (!canChange()) return;
    if (a === "move") return movementLog(v);
    if (a === "all") {
      const controls = [...modal.querySelectorAll("[name=moves]")];
      const set = controls.some((c) => !c.checked);
      controls.forEach((c) => c.checked = set);
      b.textContent = set ? "Clear all" : "Select all";
      return;
    }
    if (a === "gentle" && !hasWork(entry(day))) {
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
      const r = edit();
      mark(r, v, !r.items?.[v]);
      save();
      resumeAt("move-" + v);
      const control = document.getElementById("move-" + v)?.querySelector(".mCheck");
      if (control) control.focus({ preventScroll: true });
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
    db.logs ??= {};
    render();
  };
  window.mountTraining = (state) => {
    db = state;
    db.logs ??= {};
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
