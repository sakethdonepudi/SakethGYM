(() => {
  // <stdin>
  var launch;
  var first;
  function startCalendar(state, localDay) {
    const earliest = Object.keys(state.logs || {}).sort()[0] || Object.keys(state.measures || {}).sort()[0] || localDay;
    const anchor = state.programStart || earliest;
    first = add(anchor, -((date(anchor).getUTCDay() + 6) % 7));
    launch = add(first, 3);
    state.programStart = first;
  }
  var iso = (d) => d.toISOString().slice(0, 10);
  var date = (d) => /* @__PURE__ */ new Date(d + "T12:00:00Z");
  var add = (d, n) => iso(new Date(+date(d) + n * 864e5));
  var diff = (d, b = first) => Math.round((date(d) - date(b)) / 864e5);
  var fmt = (d, o = { day: "numeric", month: "short" }) => date(d).toLocaleDateString("en-GB", { ...o, timeZone: "UTC" });
  var week = (d) => Math.floor(diff(d) / 7);
  var trainingWeek = (d) => Math.floor(diff(d, launch) / 7);
  var phase = (d) => trainingWeek(d) < 0 ? 0 : trainingWeek(d) % 4 + 1;
  var blockIndex = (d) => Math.max(0, Math.floor(trainingWeek(d) / 4));
  var blockStart = (d) => add(launch, 28 * blockIndex(d));
  var tracks = [
    ["Opening peak", "Full-body mobility", "Rotate Push, Pull, Legs, Shoulders & Arms, then Mobility and Animal Flow. Sundays stay easy. Reduce the load in weeks 3 and 4."],
    ["Single-leg strength", "Hips & ankles", "Keep squats and add supported reverse lunges, low step-ups and balance work. Focus on heel contact and comfortable hip rotation."],
    ["Upper-body control", "Shoulders & upper back", "Combine incline pressing with one-arm rows and face pulls. Build range with wall slides and slow upper-back rotations."],
    ["Hinge & balance", "Hip hinge & hamstrings", "Add supported single-leg hinges, lateral steps and suitcase carries. Practise moving from the hips while keeping the trunk steady."],
    ["Strength review", "Full-body range", "Return to familiar presses, rows and split squats. Compare clean sets, ankle reach and overhead range at similar effort. Skip max attempts."]
  ];
  var trackIndex = (d) => blockIndex(d) === 0 ? 0 : 1 + (blockIndex(d) - 1) % 4;
  var track = (d) => tracks[trackIndex(d)];
  var peak = (d) => trainingWeek(d) >= 0 && (blockIndex(d) === 0 ? phase(d) <= 2 : phase(d) === 3);
  var phaseNames = (d) => blockIndex(d) === 0 ? ["History", "Peak 1", "Peak 2", "Steady", "Recovery"] : ["History", "Base", "Build", "Intense", "Recovery"];
  var phaseTips = (d) => {
    const opening = blockIndex(d) === 0;
    return [
      "Completed training before the first block. Keep your actual training log here.",
      opening ? "Leave 2 good reps in reserve on presses and main lifts. Finish accessory work with 1\u20132 clean reps left. Skip max attempts." : "Start the new movements with two sets. Use a comfortable range and leave 3 good reps in reserve.",
      opening ? "Keep main lifts at 2 reps in reserve. Repeat the same load. Add one rep on a familiar lift if recovered, or take the optional extra set on leg day. Leave 1\u20132 on accessories." : "Use three sets on the main lift. Leave 2 good reps in reserve. Hold the load steady as you add a set.",
      opening ? "Use two working sets on most lifts. Leave 3 good reps in reserve. Keep the range comfortable and the tempo controlled." : "Keep 2 clean reps in reserve on the main lift and 1\u20132 on accessories. Keep loads steady when sets increase. No max attempts.",
      "Use one easy set per lift. Leave 4 or more reps in reserve. Skip speed efforts and keep mobility gentle."
    ];
  };
  var dayTip = (d) => phaseTips(d)[phase(d)];
  var defaultVariant = (d) => trainingWeek(d) === 1 ? "A" : (phase(d) + ([2, 4].includes(trackIndex(d)) ? 1 : 0)) % 2 === 0 ? "B" : "A";
  var ex = (name, dose, cue, rest = 0, sets = 0) => ({ name, dose, cue, rest, sets });
  var block = (title, ...items) => ({ title, items });
  var prep = ex("Easy bike or walk", "5 min", "Start slowly, then build to an easy conversational pace. If you feel unusually short of breath, stop.");
  var ankles = ex("Knee-to-wall rocks", "8 / side", "Face the wall. Keep your heel down and guide the knee over the middle toes. Shorten the distance if the ankle pinches.");
  var hips = ex("90/90 hip switches", "6 / side", "Sit with both knees bent. Rotate them slowly from side to side, keeping your chest tall. Use your hands for support.");
  var book = ex("Open-book rotations", "6 / side", "Lie on your side with knees stacked. Rotate your chest and top arm away while your knees stay together. Keep the reach comfortable.");
  var slides = ex("Wall slides", "8 reps", "Slide your forearms up a wall. Keep your ribs down and stop before shrugging or discomfort. Stay below any painful range.");
  var march = ex("Marching drill", "10 m", "Stand tall, drive one knee up as the opposite arm comes forward, and step under your hips. March in place if space is limited.", 30);
  var bug = ex("Dead bug", "2 \xD7 6 / side", "Lie on your back with hips and knees bent. Exhale and extend one leg while keeping your back still. Add the opposite arm if comfortable.", 45, 2);
  var anti = ex("Pallof press", "2 \xD7 8 / side", "Stand side-on to a light cable or band. Press straight ahead without twisting. Pause for 2 seconds. No band? Use slow bird dogs.", 45, 2);
  var lower = block("Lower-body prep", prep, ankles, hips, ex("Supported squat", "6 slow reps", "Hold a stable rail. Sit down as far as you can control with heels down. Pause briefly and rise."));
  var upper = block("Upper-body prep", prep, book, slides, ex("Light band row", "12 reps", "Pull to your ribs with shoulders relaxed. A light cable works too."));
  var stretch = block(
    "Flexibility \xB7 5 min",
    ex("Calf stretch", "2 \xD7 20 s / side", "Place one foot behind you, heel down, and lean slightly into the wall. Hold gentle tension."),
    ex("Lying hamstring stretch", "2 \xD7 20 s / side", "Lie back with a strap around one foot. Raise the leg to a mild stretch with a soft knee. No bouncing."),
    ex("Half-kneeling hip flexor stretch", "2 \xD7 20 s / side", "Pad the back knee. Gently tuck the pelvis and squeeze the back glute. Shift slightly forward without arching.")
  );
  var relax = block("Easy finish", ex("Supported lat stretch", "2 \xD7 20 s", "Rest hands on a bench, move the hips back gently, and keep your ribs down. Skip if the shoulder hurts."), ex("Doorway chest stretch", "2 \xD7 20 s / side", "Set your forearm below shoulder level on the door frame and turn gently away. Keep the stretch mild."));
  var ride = (n) => ex("Conversational cardio", n + " min", "Cycle or walk at a pace that lets you speak in full sentences. Keep resistance low. Record minutes and distance in the log.");
  var primer = ex("Warm-up sets", "2\u20133 light sets", "Practise the first lift with light weights. Increase gradually, keeping plenty in reserve. These sets are separate from the listed working sets.", 60);
  var P = (title, short, focus, time, level, desc, blocks = []) => ({ title, short, focus, time, level, desc, blocks });
  var restday = () => P("Rest day", "Rest", "Recovery", 0, "Rest", "Take a full day off structured training. A gentle stroll is optional. Do not double up to catch missed sessions.");
  var drill = (name, dose, cue) => ({ ...ex(name, dose, cue), kind: "mobility" });
  var rocks = drill("Adductor rock-back", "8 / side", "On hands and knees extend one leg to the side, foot down. Sit the hips back slowly. Use a bench for support if needed.");
  var hinge = drill("Hip hinge to wall", "8 slow reps", "Stand a short step in front of a wall, facing away. Soften the knees and reach the hips back to tap the wall.");
  var sweep = drill("Hamstring sweeps", "6 / side", "Set one heel just ahead, knee soft. Hinge a little and sweep both hands toward the shin. Stand up between reps.");
  var bridge = drill("Glute bridge", "10 reps", "Lie with knees bent and feet flat. Press through the feet and raise the hips without arching. Pause briefly.");
  var reach = drill("Seated upper-back rotation", "6 / side", "Sit tall with feet planted and hands across your chest. Turn the ribs slowly while the hips stay forward.");
  var scap = drill("Wall scapular push-up", "10 reps", "Keep hands against a wall and arms straight. Let the shoulder blades glide together, then push gently away.");
  var hipCircles = drill("Supported hip circles", "5 each way / side", "Hold a post and make a small circle with one bent knee. Keep your pelvis still and the range easy.");
  var heel = drill("Bent-knee ankle rocks", "8 / side", "Face a wall with one foot behind you. Bend the back knee gently and keep the back heel down. Stop before pinching.");
  var rotation = drill("Band external rotation", "10 / side", "Keep your upper arm tucked against your side and rotate the forearm out with a very light band. Avoid pinching.");
  var fridayFlows = [
    [ankles, hips, book, slides],
    [heel, rocks, hips, ankles],
    [book, scap, reach, slides],
    [sweep, hips, rocks, book],
    [ankles, hips, book, slides]
  ];
  var flowNames = ["Full-body mobility", "Hips & ankles", "Shoulders & upper back", "Hips & spine", "Full-body range"];
  var studio = (d) => trackIndex(d) === 0 ? [0, 0, 2, 1, 0][phase(d)] : trackIndex(d);
  var runSpeed = 8.5;
  function runDose(d, easy = false) {
    const w = trainingWeek(d);
    if (easy || w < 0 || phase(d) === 4) return null;
    const progression = [[3, 2], [2, 3], [2, 2], null, [2, 3], [2, 3.5], [2, 4], null, [2, 3.5], [2, 4], [2, 4.5], null, [2, 4], [2, 4.5], [2, 5], null, [2, 4.5], [2, 5], [2, 5.5]];
    const [bouts, minutes] = progression[w] || [2, [0, 4.5, 5, 5.5][phase(d)]];
    const per = Number.isInteger(minutes) ? minutes + " min" : Math.floor(minutes) + " min 30 s";
    return { bouts, minutes, total: minutes * bouts, per, short: bouts + " \xD7 " + per };
  }
  var walk = (name, mins, how) => ({ ...ex(name, mins + " min", how), kind: "cardio" });
  function runBlock(d, easy, r = runDose(d, easy)) {
    if (!r) return block("Easy cardio", ride(12));
    const work = { ...ex(
      "Treadmill run",
      r.short + " \xB7 " + runSpeed + " km/h" + (r.bouts > 1 ? " \xB7 90 s walk" : " \xB7 easy"),
      "Use a flat treadmill. Run for " + r.per + " at " + runSpeed + " km/h or slower." + (r.bouts > 1 ? " Walk 90 seconds between runs." : "") + " Walk instead if needed.",
      90,
      r.bouts
    ), kind: "cardio", run: r };
    return block(
      "Treadmill \xB7 " + r.total + " min running",
      walk("Warm-up walk", 5, "Start easy, then gradually increase to a brisk walk. Clip on the safety key before starting."),
      work,
      walk("Cool-down walk", 5, "After the last run slow to a comfortable walk and allow breathing to settle.")
    );
  }
  function flowBlock(d, easy) {
    const w = trainingWeek(d);
    const wrists = drill("Wrist preparation", "30 s each way", "Open and close your hands, then make slow wrist circles with your arms supported. Keep the movement pain-free.");
    const rock = drill("Hands-and-knees rock-back", "6 slow reps", "Hands under shoulders, knees under hips. Keep knees down and gently shift the hips toward the heels. A wall or bench reduces load on the wrists.");
    const move = (name, dose, cue, n = 2) => ({ ...ex(name, dose, cue, 40, n), kind: "mobility" });
    const beast = (secs) => move("Static Beast", "2 \xD7 " + secs + " s", "From all fours, spread fingers and tuck toes. Brace gently, breathe and lift knees just off the floor. Lower before you shake. Use knees-down rock-backs if needed.");
    const load = move("Loaded Beast to Static Beast", "2 \xD7 3 reps", "From a small knee hover, shift your hips back toward your heels. Glide forward until shoulders are over hands. Lower your knees and reset each rep.");
    const travel = move("Forward Traveling Beast", "2 \xD7 4 slow steps", "Start in a low hover. Move one hand and the opposite foot a short step together. Alternate, keeping hips level. Rest with knees down between rounds.");
    const sequence = move("Beast flow", "2 gentle rounds", "Hover for five seconds. Shift into Loaded Beast, return to centre, then travel four small alternating steps. Rest on your knees and breathe. Repeat only with good control.");
    const [label, work] = easy ? ["Unloaded", [wrists, drill("Seated hip rock", "6 slow reps", "Sit on the front of a bench, feet flat. Rock gently forward from the hips then return tall. No weight on the hands.")]] : w === 0 ? ["Preparation", [wrists, rock]] : w === 1 ? ["First hover", [wrists, rock, beast(5)]] : w === 2 ? ["Control", [wrists, rock, beast(5)]] : w === 4 ? ["Static Beast", [wrists, rock, beast(8)]] : w === 5 ? ["Static Beast", [wrists, rock, beast(10)]] : w < 8 ? ["Loaded Beast", [wrists, beast(8), load]] : w < 12 ? ["Travel", [wrists, beast(8), travel]] : w < 16 ? ["Transitions", [wrists, load, travel]] : ["Short flow", [wrists, rock, sequence]];
    return { ...block("Animal Flow \xB7 " + label, ...work), label };
  }
  function friday(d, easy) {
    const k = studio(d), p = phase(d), flow = flowBlock(d, easy);
    const extras = [hipCircles, hipCircles, rotation, hipCircles, reach];
    const base = fridayFlows[k], list = p === 2 ? [...base.slice(0, 2), extras[k], base[3]] : base;
    const rounds = easy ? 1 : 2;
    const drills = list.map((a) => ({ ...a, kind: "mobility", sets: rounds, dose: rounds + " \xD7 " + a.dose, cue: a.cue + " Work in a comfortable range." }));
    const finish2 = k === 2 ? relax : k === 4 ? block("Gentle stretches", stretch.items[0], stretch.items[1], relax.items[1]) : stretch;
    return { ...P("Mobility & flow", "Mobility", flowNames[k], easy ? 30 : 45, "Easy", "", [
      block("Warm-up", prep),
      block("Conversational pace", ride(easy ? 10 : 17)),
      block(flowNames[k] + (easy ? " \xB7 1 round" : " \xB7 2 rounds"), ...drills),
      flow,
      finish2
    ]), flowLabel: flow.label };
  }
  function shoulderMix(k, b) {
    const arms = [
      null,
      [["Standing dumbbell hammer curl", "8\u201312", "Keep palms facing each other and avoid swinging."], ["Straight-bar cable pressdown", "10\u201312", "Hold the bar comfortably and extend with upper arms at your sides."]],
      [["Cable biceps curl", "10\u201312", "Use a low pulley. Keep your elbows near your sides and lower slowly."], ["Cross-body cable pressdown", "10\u201312 / side", "Use a high pulley and press toward the opposite pocket. Keep the shoulder quiet."]],
      [["Seated supinating curl", "8\u201312", "Sit tall and turn your palms up as you curl. Keep elbows still."], ["Band triceps pressdown", "12\u201315", "Use a securely anchored high band and straighten your elbows under control."]],
      [["Alternating dumbbell curl", "8\u201310 / side", "Keep your torso still, curl one arm at a time and match both sides."], ["Single-arm rope pressdown", "10\u201312 / side", "Hold one end of a rope on a high pulley. Keep the upper arm still and extend gently."]]
    ];
    if (!k) return null;
    const pair = arms[b ? 1 + k % 4 : k];
    const rear = k === 2 || k === 4 ? b ? ["Chest-supported reverse fly", "12\u201315", "Support your chest on a bench. Open light dumbbells out to the sides, stopping in line with your torso."] : ["Cable reverse fly", "12\u201315", "Use light crossed cables at chest height. Lead with soft elbows and stop in line with the torso."] : null;
    return { pair, rear };
  }
  var gymSlot = (d) => d < "2026-12-28" ? diff(d) % 7 : [1, 2, 3, 7, 4, 5, 6][diff(d) % 7];
  function saturdayPush(d, light) {
    const hard = peak(d) && !light;
    const lift = (name, sets, reps, cue, rest) => {
      const n = light ? 1 : sets;
      return ex(name, n + " \xD7 " + reps, cue, rest, n);
    };
    const incline = lift("Low-incline dumbbell press", hard ? 4 : phase(d) === 2 ? 3 : 2, "6\u20138", "Keep two reps in reserve. Log kg per hand.", 150);
    if (hard) incline.tag = "Focus lift \xB7 4 sets";
    const press = lift("Flat machine chest press", hard ? 3 : 2, "8\u201312", "Keep shoulder blades supported and lower slowly.", 120);
    const side = lift("Cable lateral raise", hard ? 3 : 2, "12\u201315 / side", "Raise slightly forward with soft elbows.", 60);
    const rope = lift("Rope triceps pressdown", 2, "10\u201315", "Keep upper arms still.", 60);
    const fly = lift("Low-to-high cable fly", 2, "12\u201315", "Sweep forward with soft elbows.", 75);
    const overhead = lift("Overhead rope triceps extension", 2, "10\u201312", "Use a comfortable range. Skip if shoulders hurt.", 75);
    const items = d === "2026-12-26" ? [primer, incline, rope, fly, press, side, overhead] : [primer, incline, press, fly, side, overhead, rope];
    return block("Chest, shoulders & triceps", ...light ? d === "2026-12-26" ? items.slice(0, 3) : items.slice(0, 4) : items);
  }
  function rotationSlot(d) {
    if (d < "2027-01-01") return gymSlot(d);
    if (date(d).getUTCDay() === 0) return 6;
    const elapsed = diff(d, "2027-01-01");
    return [4, 5, 1, 2, 3][(elapsed - Math.floor((elapsed + 4) / 7)) % 5];
  }
  function plan(d, forceLight = false, pick, moderate = false, assigned) {
    const p = basePlan(d, forceLight, pick, moderate, assigned);
    if (d <= "2026-12-26") return p;
    const slot = assigned ?? diff(d) % 7, light = phase(d) === 4 || forceLight;
    const buildRun = slot === (assigned == null ? 2 : 3) && !light && d >= "2027-01-06";
    const mins = light || [assigned == null ? 1 : 2, 4, 6].includes(slot) ? 1 : buildRun ? Math.min(6, 3 + Math.floor(diff(d, "2027-01-06") / 14)) : 2;
    const run = forceLight ? null : slot === 5 && !light ? p.run : { bouts: 1, minutes: mins, total: mins, per: mins + " min", short: mins + " min" };
    const cardio = runBlock(d, forceLight, run);
    if (slot === 6) return { ...P(run ? "Recovery jog" : "Easy walk", run ? "Jog" : "Walk", "Recovery & core", 15, "Easy", "Easy cardio and daily core.", [cardio]), run };
    if (slot === 4 && assigned != null) {
      const [warm, , mobility, flow] = p.blocks;
      return {
        ...p,
        title: "Mobility, stretch & Animal Flow",
        short: "Flow",
        focus: "Core & cardio",
        time: light ? 30 : 45,
        run,
        blocks: [warm, mobility, flow, cardio, stretch]
      };
    }
    if (slot === 4) {
      const control = basePlan(add(d, 1), forceLight).blocks[2].items.slice(0, 3);
      const [warm, , mobility, flow, finish2] = p.blocks;
      return {
        ...p,
        title: "Mobility, Animal Flow & leg control",
        short: "Flow + legs",
        time: light ? 40 : 55,
        run,
        blocks: [warm, mobility, flow, block("Leg control", ...control), cardio, finish2]
      };
    }
    if (slot === 5) {
      const push = saturdayPush(d, light);
      return {
        ...p,
        title: run ? "Push + core + running" : "Push + core + walk",
        short: "Push + core",
        focus: "Chest, shoulders & triceps",
        level: light ? "Easy" : peak(d) ? "Hard" : "Moderate",
        desc: dayTip(d),
        time: light ? 35 : peak(d) ? 85 : 70,
        run,
        blocks: [block("Warm-up", prep), push, block("Core", ...p.blocks[2].items.slice(3)), cardio]
      };
    }
    return { ...p, run, time: p.time + 12, blocks: [...p.blocks, cardio] };
  }
  function basePlan(d, forceLight = false, pick, moderate = false, assigned) {
    const dow = assigned ?? gymSlot(d), w = phase(d), p = forceLight ? 4 : w, recovery = p === 4;
    if (dow === 6) return restday();
    const hard = peak(d) && !recovery && !moderate, effort = recovery ? "Easy" : hard ? "Hard" : "Moderate";
    const main = (name, range2, cue2, rest = 135) => {
      let n = recovery ? 1 : hard || p === 2 ? 3 : 2;
      return ex(name, n + " \xD7 " + range2, cue2, rest, n);
    };
    const aux = (name, range2, cue2, rest = 75) => {
      let n = recovery ? 1 : 2;
      return ex(name, n + " \xD7 " + range2, cue2, rest, n);
    };
    const row = aux("Chest-supported row", "8\u201310", "Keep your chest on the pad. Pull to your ribs without shrugging. Use a seated cable row if needed.", 100);
    const neutral = main("Neutral-grip pulldown", "6\u20138", "Pull toward the upper chest. Keep your body still. Use an assisted pull-up as an alternative.");
    const carry = aux("Suitcase carry", "20 m / side", "Hold one dumbbell without leaning. Walk tall and swap sides. Use a 20-second hold if needed.", 60);
    const core = block("Core control", recovery ? ex("Dead bug", "1 \xD7 6 / side", bug.cue, 45, 1) : bug);
    const stable = block("Trunk control", recovery ? ex("Pallof press", "1 \xD7 8 / side", anti.cue, 45, 1) : anti);
    const time = recovery ? 35 : hard ? 65 : 50;
    const priorityLift = (item) => {
      if (!hard) return item;
      const sets = item.sets + 1;
      return { ...item, sets, dose: item.dose.replace(/^\d+ × /, sets + " \xD7 "), tag: "Focus lift \xB7 " + sets + " sets", cue: item.cue + " Keep the same load for the added set and leave two clean reps in reserve. If your range or control slips, skip that set." };
    };
    const keep = forceLight ? "Reduced session for fatigue. Stop early if the warm-up feels unusually difficult. " : recovery ? "Leave at least four clean reps in reserve. " : dayTip(d) + " ";
    if (w === 0 && dow < 3) return P(["Push", "Pull", "Legs"][dow], ["Push", "Pull", "Legs"][dow], "Training history", 0, "Logged", "Use Add exercise below to enter what you actually did. No loads or sets have been assumed.");
    const k = trackIndex(d);
    const upPrep = block("Upper-body prep", prep, [book, reach, book, reach, book][k], [slides, slides, scap, slides, scap][k], upper.items[3]);
    const legPrep = block("Lower-body prep", prep, [ankles, heel, ankles, hinge, ankles][k], [hips, rocks, hips, sweep, hipCircles][k], lower.items[3]);
    const dose = (list) => aux(...list[k]);
    const rounds = recovery ? 1 : 2;
    const bodyControl = (name, reps, cue2, sec = 45) => ({ ...ex(name, rounds + " \xD7 " + reps, cue2, sec, rounds), kind: "mobility" });
    const bird = bodyControl("Bird dog", "6 / side", "From hands and knees extend the opposite arm and leg. Keep hips level. Use legs only if needed.");
    const tap = bodyControl("Supine heel taps", "8 / side", "Lie on your back with hips and knees bent. Slowly tap one heel down at a time without arching.");
    const plank = bodyControl("Bent-knee side plank", "15\u201325 s / side", "Elbow under shoulder, knees bent. Lift the hips gently and breathe. Use dead bugs if your shoulder is uncomfortable.");
    const extra = (item, enabled) => enabled ? { ...item, sets: 3, dose: item.dose.replace(/^2 × /, "3 \xD7 "), cue: item.cue + " Add the third set only with good control and at least two clean reps left." } : item;
    const pressCore = [core.items[0], stable.items[0], tap, bird, core.items[0]][k];
    if (dow === 0) {
      const chest = dose([
        ["Machine chest press", "8\u201312", "Stop before your shoulders roll forward. Use incline push-ups if needed.", 100],
        ["Dumbbell floor press", "8\u201310", "Set up with light dumbbells. Lower until your upper arms gently touch the floor. Keep wrists above the elbows.", 100],
        ["Standing cable chest press", "10\u201312", "Use a staggered stance. Keep your ribs down and press both handles forward smoothly.", 90],
        ["Incline push-up", "8\u201312", "Use a stable high bench. Lower the chest as one unit with elbows angled slightly in.", 90],
        ["Flat dumbbell bench press", "8\u201310", "Keep your feet planted and use a comfortable elbow angle. Stop short of any shoulder discomfort.", 110]
      ]);
      const triceps = dose([
        ["Rope triceps pressdown", "10\u201315", "Keep your upper arms still and extend smoothly.", 60],
        ["Single-arm cable pressdown", "10\u201312 / side", "Use one handle. Keep the elbow tucked and match both sides.", 60],
        ["Rope triceps pressdown", "10\u201315", "Keep your upper arms quiet and let the rope ends separate gently.", 60],
        ["Straight-bar pressdown", "10\u201312", "Use a comfortable grip and keep elbows by the ribs.", 60],
        ["Rope triceps pressdown", "10\u201315", "Keep the shoulder still as you straighten the elbow.", 60]
      ]);
      return P("Push strength", "Push", "Chest & core", time, effort, keep + "Lead with the upper chest. Log dumbbell load per hand. Leave overhead work for Thursday.", [upPrep, block("Pressing strength", primer, priorityLift(main("Low-incline dumbbell press", "6\u20138", "Use a low incline and comfortable grip. Keep the elbows slightly in front of the shoulders.", 150)), extra(chest, hard), triceps), block("Core control", pressCore), relax]);
    }
    if (dow === 1) {
      const pulls = k === 0 ? row : dose([
        null,
        ["Seated cable row", "8\u201312", "Keep your torso still and pull toward the lower ribs.", 100],
        ["Bench-supported one-arm row", "8\u201310 / side", "Brace one hand on a bench. Pull the dumbbell to your hip without twisting.", 100],
        ["Chest-supported machine row", "8\u201312", "Keep your chest on the pad and allow a comfortable reach between pulls.", 100],
        ["Chest-supported row", "8\u201310", row.cue, 100]
      ]);
      const accessory = dose([
        ["Hammer curl", "8\u201312", "Keep wrists neutral and elbows still. Lower slowly."],
        ["Cable biceps curl", "10\u201312", "Stand tall by a low pulley and curl without rocking."],
        ["Rope face pull", "12\u201315", "Pull a light rope toward eye level, elbows comfortably out. Stop before pinching."],
        ["Cross-body hammer curl", "10\u201312 / side", "Curl one dumbbell toward the opposite side of your chest. Keep the torso still."],
        ["Hammer curl", "8\u201312", "Use a neutral grip and lower slowly."]
      ]);
      const grip = k === 1 || k === 3 ? aux("Farmer carry", "20 m", "Carry two equal weights, stay tall and breathe. Put the weights down before grip fails.", 60) : carry;
      const lat = ex("Single-arm cable pulldown", "2 \xD7 10\u201312 / side", "Brace with your free hand. Draw the elbow toward your hip without leaning. Match reps on both sides.", 75, 2);
      const rear = ex("Reverse pec deck", "2 \xD7 12\u201315", "Keep your chest supported and elbows soft. Open to shoulder level without shrugging.", 60, 2);
      const backRow = { ...pulls, cue: pulls.cue + " Pause for one second at the top." };
      const detail = recovery ? [] : hard || p === 2 || d >= "2027-01-04" ? [lat, rear] : [rear];
      return P(
        "Full back & biceps",
        "Pull",
        "Lats, mid-back & rear delts",
        recovery ? 35 : hard ? 70 : 55,
        effort,
        keep + "Keep two good reps in reserve on rows and pulldowns.",
        [
          block("Upper-body prep", prep, k === 2 ? scap : slides, k === 3 ? book : reach, upper.items[3]),
          block("Back strength", primer, priorityLift(neutral), extra(backRow, hard)),
          block("Lat & rear-delt focus", ...detail),
          block("Biceps & grip", k === 2 ? aux("Hammer curl", "8\u201312", "Keep elbows still and wrists neutral.") : accessory, grip),
          relax
        ]
      );
    }
    if (dow === 2) {
      const legWeek = trainingWeek(d), build = !recovery && d >= "2026-12-29";
      const curl = aux("Seated leg curl", build ? "12\u201315" : "10\u201312", "Line up the knee with the machine pivot and keep your hips against the seat. Curl smoothly and lower for two seconds. A lying leg curl is fine.", 75);
      const hingeWork = dose([
        ["Romanian deadlift", "6\u20138", "Hinge at the hips with weights near your legs and stop before your back rounds.", 135],
        ["Dumbbell Romanian deadlift", "8\u201310", "Hold the dumbbells close to your legs. Keep soft knees as your hips move back.", 120],
        ["Hip thrust", "8\u201310", "Use a stable bench or machine. Drive through the feet and stop when the hips are straight.", 120],
        ["Supported single-leg Romanian deadlift", "8 / side", "Hold a rail, hinge from one hip and keep both hips level. Start with body weight.", 120],
        ["Romanian deadlift", "6\u20138", "Use the same range as in the first block. Keep the load close to the legs.", 135]
      ]);
      const single = dose([
        ["Supported split squat", "8 / side", "Use a support. Keep the front foot flat and match both sides.", 90],
        ["Supported reverse lunge", "8 / side", "Hold a rail. Step back only as far as you can keep the front foot planted.", 90],
        ["Low step-up", "8 / side", "Choose a low platform and use a rail. Step down slowly.", 90],
        ["Leg press", "10\u201312", "Keep the feet planted and the back supported. Use a range you can control.", 100],
        ["Supported split squat", "8 / side", "Use the same stance as the first block and match both sides.", 90]
      ]);
      if (build) single.dose = single.dose.replace("8 / side", "8\u201310 / side");
      const calves = k === 1 || k === 3 ? aux("Seated calf raise", "12\u201315", "Move slowly through comfortable ankle range without bouncing.", 60) : aux("Standing calf raise", build ? "12\u201315" : "10\u201312", "Use a rail. Rise and lower slowly through a comfortable range.", 60);
      const squat = main("Squat", build ? "6\u20138" : "5\u20136", "Use your familiar squat or a goblet squat. Descend only as far as you can control with feet planted.", 165);
      const includeExtra = hard && legWeek > 0;
      const split = extra(single, includeExtra);
      if (includeExtra) split.dose = split.dose.replace("3 \xD7", "2 + 1 optional \xD7");
      const lifts = [squat, priorityLift(hingeWork), split, curl, calves];
      if (build) {
        const n = hard && legWeek > 0 ? 2 : 1;
        lifts.push(ex("Leg extension", n + " \xD7 12\u201315", "Keep hips down. Pause briefly, lower slowly and leave two reps in reserve.", 75, n));
      }
      const focus = legWeek === 0 ? "Start at the lower end of each range. Note load and clean reps on each side." : includeExtra ? "Keep the previous load. The third set on the third lift is optional. Skip it if fatigue affects your form." : recovery ? "Keep all sets easy." : legWeek === 4 ? "Start reverse lunges with support and a short step." : "Match range on both sides. Add a rep only with good control.";
      return { ...P("Leg strength", "Legs", "Squat & hinge", recovery ? 35 : hard ? 75 : 60, effort, keep + focus, [legPrep, block("Lower-body strength", primer, ...lifts), stretch]), legSets: lifts.reduce((n, x) => n + x.sets, 0), optional: includeExtra };
    }
    if (dow === 7) {
      const build = !recovery && d >= "2026-12-31";
      const thrust = extra(aux("Hip thrust", build ? "10\u201312" : "8\u201310", "Pause at the top without arching.", 120), build && (hard || p === 2));
      const curl = aux("Seated leg curl", build ? "12\u201315" : "10\u201312", "Lower slowly.", 75);
      const calf = aux(build ? "Seated calf raise" : "Standing calf raise", build ? "15\u201320" : "12\u201315", "Pause at the top and lower slowly.", 60);
      return P("Glutes & hamstrings", "Posterior", "Lower body", recovery ? 20 : 40, recovery ? "Easy" : "Moderate", "Leave three good reps in reserve.", [
        legPrep,
        block("Posterior chain", primer, thrust, curl, calf),
        stretch
      ]);
    }
    if (dow === 3) {
      const variant = pick === "A" || pick === "B" ? pick : defaultVariant(d);
      const dumbbell = d >= "2026-12-28" || trainingWeek(d) > 0;
      const moreShoulders = hard && dumbbell;
      const b = variant === "B", n = recovery ? 1 : hard ? 3 : 2, swap = shoulderMix(k, b);
      const effortText = recovery ? "Keep 3\u20134 good reps in reserve." : hard ? "Leave 2 good reps on presses and 1\u20132 on isolation sets. No grinding." : p === 2 ? "Keep 2 good reps in reserve." : "Finish with 3 good reps left.";
      const prescription = (name, reps, how, pause, tag, shoulder = false) => {
        const count2 = moreShoulders && shoulder ? 4 : tag === "Main press" && p === 2 ? 3 : n;
        return { ...ex(name, count2 + " \xD7 " + reps, how, pause, count2), tag };
      };
      const press = b ? prescription("Neutral-grip machine shoulder press", "8\u201310", "Use a backrest and palms facing each other. Keep your ribs down, elbows slightly forward and range pain-free. If overhead work pinches, skip it.", 120, "Main press", true) : dumbbell ? prescription("Seated dumbbell shoulder press", "8\u201310", "Record the weight of one dumbbell. Use a backrest and a neutral or semi-neutral grip. Keep elbows slightly forward, feet down and ribs relaxed. Start with a familiar pair. Use the smallest step up only if 10 clean reps leave more than 2 in reserve. Stop for pain.", 150, "Main press", true) : prescription("Half-kneeling landmine press", "6\u20138 / side", "Pad the knee on the pressing side. Brace, press forward and up, and avoid arching. Match both sides. Rest after both arms. Use a standing split stance if kneeling is uncomfortable.", 150, "Main press", true);
      const side = b ? prescription("Seated dumbbell lateral raise", "12\u201315", "Raise slightly forward of your sides. Keep your neck relaxed and lower over two seconds. Stop before shrugging.", 75, "Side and rear delts", true) : prescription("Cable lateral raise", moreShoulders ? "10\u201312 / side" : "12\u201315 / side", "Use the low pulley and a soft elbow. Lift slightly forward of your side, with no swing. Stop below any painful range. Rest after both arms.", 75, "Side and rear delts", true);
      const rear = swap?.rear ? prescription(...swap.rear, b ? 90 : 75, null, true) : b ? prescription("Chest-supported rear-delt row", "10\u201312", "Lie chest-down on an incline bench. Row toward the upper ribs with elbows comfortably out. Pause without shrugging.", 90, null, true) : prescription("Reverse pec deck", "12\u201315", "Keep the chest supported, elbows soft and shoulders relaxed. Open until the upper arms line up with your torso. Pause briefly.", 75, null, true);
      const curl = swap ? prescription(...swap.pair[0], 30, "Arm pair \xB7 alternate sets") : b ? prescription("Rope hammer curl", "10\u201312", "Use a low cable. Keep thumbs up and elbows still. Switch to the triceps movement after each set.", 30, "Arm pair \xB7 alternate sets") : prescription("Dumbbell biceps curl", "8\u201312", "Turn palms up smoothly. Lower without swinging. Log the load per hand. Move to the pressdown after each set.", 30, "Arm pair \xB7 alternate sets");
      const tri = swap ? prescription(...swap.pair[1], 90) : b ? prescription("Single-arm cable triceps pressdown", "10\u201312 / side", "Keep your upper arm at your side. Use a single handle and match both arms. Rest after both sides, then repeat the curl.", 90) : prescription("Rope triceps pressdown", "10\u201315", "Keep elbows close to the ribs. Extend without rocking, then return slowly. Rest before the next curl.", 90);
      const warm = ex("Light press rehearsal", recovery ? "1 \xD7 8" : "8 then 5 reps", "Rehearse the selected press. Use a very light first set" + (recovery ? "." : " and a slightly heavier second set. ") + (b || dumbbell ? "" : " Count reps per side.") + " These do not count as working sets. Stop if the shoulder pinches.", 60, recovery ? 1 : 2);
      const prepShoulder = block("Mobility & warm-up", prep, k === 2 || k === 4 ? reach : book, slides, k === 3 ? scap : upper.items[3], ex("Band external rotation", "10 / side", "Elbow tucked at your side. Rotate the forearm out through a comfortable range with a light band. Keep your shoulder relaxed."));
      const baseTrunk = b ? block(
        "Core \xB7 " + rounds + (rounds === 1 ? " round" : " rounds"),
        ex("Bird dog", rounds + " \xD7 6 / side", "From hands and knees extend opposite arm and leg. Pause for two seconds without twisting. Use legs only if the shoulder is uncomfortable.", 40, rounds),
        ex("Suitcase carry", rounds + " \xD7 20 m / side", "Walk slowly with one dumbbell. Keep your shoulders level and ribs over your hips. Breathe normally. Rest after switching sides.", 60, rounds)
      ) : block("Core \xB7 " + rounds + (rounds === 1 ? " round" : " rounds"), recovery ? core.items[0] : bug, recovery ? stable.items[0] : anti);
      const trunk = k === 0 || k === 4 ? baseTrunk : block("Core \xB7 " + rounds + (rounds === 1 ? " round" : " rounds"), ...b ? [null, [bird, stable.items[0]], [tap, carry], [bird, carry]][k] : [null, [tap, carry], [core.items[0], stable.items[0]], [plank, core.items[0]]][k]);
      const loadCue = moreShoulders ? b ? "Use the machine scale independently of dumbbell weights. " : "Log kg per hand. After warming up, test one small increase only if the familiar pair feels easy. Keep it only for smooth sets of 8\u201310. " : "";
      const desc = loadCue + (forceLight ? "Reduced session. " : "") + effortText + " Rest " + (b ? "2 min" : "2\xBD min") + " after the press, 75\u201390 s after raises and rear delts. Alternate one curl set with one triceps set. Allow 30 s to switch and 90 s after the pair. Stop any painful lift.";
      return { ...P("Shoulders & arms", "Delts & arms", "Variation " + variant + " + core", recovery ? 35 : moreShoulders ? 75 : hard ? 65 : 50, recovery ? "Easy" : hard ? "Hard" : "Moderate", desc, [prepShoulder, block("Shoulder & arm strength", warm, press, side, rear, curl, tri), trunk, relax]), variant, workSets: press.sets + side.sets + rear.sets + curl.sets + tri.sets, pressA: dumbbell ? "Dumbbell press" : "Landmine press", optionHints: swap?.rear ? ["Cable raises + fly", "DB raises + fly"] : ["Cable + pec deck", "Dumbbells + row"] };
    }
    if (dow === 4) return friday(d, recovery);
    const r = runDose(d, recovery), wk = trainingWeek(d);
    const volume = recovery ? 1 : 2;
    const skill = (name, range2, cue2) => ex(name, volume + " \xD7 " + range2, cue2, 75, volume);
    const addRep = !recovery && (wk === 1 || wk === 5 || wk > 5 && w === 2);
    const count = recovery ? 6 : addRep ? 9 : 8;
    const step = skill(k === 3 ? "Supported lateral step-up" : "Low step-up", count + " / side", "Choose a low stable step and use a rail. Plant the full foot and lower for two seconds. If the ankle hurts, stop.");
    const glutes = skill("Glute bridge", recovery ? "8" : addRep ? "11" : "10", bridge.cue + " Pause for two seconds at the top.");
    const balance = bodyControl("Supported single-leg balance", (recovery ? "10" : wk >= 4 ? "20" : "15") + " s / side", "Stand next to a rail, use fingertips as needed and lift one foot a little. Keep hips level and eyes open.");
    const coreWork = [core.items[0], tap, stable.items[0], bird, plank][k];
    const drills = block("Movement prep", ankles, k === 3 ? hinge : hips, k === 1 ? hipCircles : lower.items[3], march);
    const coreLoad = hard || !recovery && w === 2;
    const abs = ex("Kneeling cable crunch", "2 \xD7 10\u201312", "Use a light rope attachment at a high pulley. Hold it beside your head, keep hips still and curl the ribs toward your pelvis as you breathe out. Return slowly. After two sessions of 2 \xD7 12 with two reps left, add the smallest plate and restart at 10. Skip if kneeling or spinal flexion is uncomfortable.", 75, 2);
    const practice = block("Leg control & core", step, glutes, balance, coreWork, ...coreLoad ? [abs] : []);
    const cue = r ? "Use 0% incline. " + r.short + " at " + runSpeed + " km/h with 90 s walking between bouts. Keep it conversational. If tired, walk instead. Do the light leg work only while steady, keeping 3 good reps in reserve." : "Walk or cycle at an easy pace. Use one light set per movement or rest if tired. No running today.";
    if (d === "2026-12-26") {
      const push = saturdayPush(d, recovery);
      return { ...P(
        r ? "Push + core + running" : "Push + core + walk",
        "Push + core",
        "Chest, shoulders & triceps",
        recovery ? 35 : 85,
        effort,
        dayTip(d) + " " + (r ? "Flat treadmill \xB7 90 s walk between runs." : "Walk only."),
        [block("Warm-up", prep), push, block(""), block(""), runBlock(d, recovery)]
      ), run: r, coreLoad: false };
    }
    return { ...P(
      r ? "Run & leg control" : "Balance & mobility",
      "Athletic",
      r ? "Treadmill + legs" : "Recovery",
      coreLoad ? 50 : r ? 45 : 30,
      r ? "Moderate" : "Easy",
      cue,
      [drills, runBlock(d, recovery), practice, stretch]
    ), run: r, coreLoad };
  }
  var $ = (s) => document.querySelector(s);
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
  var esc = (v) => String(v ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
  var btn = (go2, label, c = "soft", att = "") => '<button type="button" class="' + c + '" data-go="' + go2 + '" ' + att + ">" + label + "</button>";
  var icon = (go2, sym, label) => btn(go2, ic(sym), "icon", 'aria-label="' + label + '" title="' + label + '"');
  var pages = { dash: ["target", "Dashboard"], home: ["weight", "Workouts"], food: ["fork", "Food log"], journal: ["note", "Logbook"], progress: ["chart", "Progress"], photos: ["eye", "Photo review"], guide: ["book", "Plan guide"] };
  var getToday = () => new Intl.DateTimeFormat("sv-SE", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Kolkata" }).format(/* @__PURE__ */ new Date());
  var today = getToday();
  var init = () => ({ v: 1, logs: {}, measures: {}, profile: {}, active: null });
  var db = init();
  var local = true;
  var page = "dash";
  var day = today;
  var selected = "weight";
  var restUntil = 0;
  var notice;
  function store() {
    window.cloud.save(db);
  }
  var log = (d) => db.logs[d] || {};
  var edit = (d) => db.logs[d] ??= {};
  var done = (d) => !!log(d).done;
  var weekDays = (d) => Array.from({ length: 7 }, (_, i) => add(first, 7 * week(d) + i));
  var paused = (d) => ["pain", "breath"].includes(log(d).ready);
  var override = (d) => db.scheduleOverrides?.[d] || {};
  var sourceDay = (d) => override(d).from || d;
  var slotFor = (d) => override(d).rest ? 6 : rotationSlot(sourceDay(d));
  var gymDay = (d) => slotFor(d) !== 6;
  var stepLabel = (d) => Number(override(d).steps).toLocaleString("en-US") + " steps";
  var actual = (d) => override(d).rest ? P("Active rest", "Rest", stepLabel(d), 0, "Easy", "Easy walking \xB7 " + stepLabel(d) + " goal") : plan(sourceDay(d), log(d).ready === "tired", log(d).variant, override(d).moderate, sourceDay(d) >= "2027-01-01" ? slotFor(d) : void 0);
  function dailyCard(d) {
    const src = sourceDay(d);
    if (!override(d).rest) return window.bodyTracker.core(d, false, phase(src) === 4, phase(src) - 1);
    return '<section class="card"><div class="row"><h2>Walking goal</h2>' + btn("measure:" + d, "Log steps", "primary") + "</div><p>" + Number(db.measures?.[d]?.steps || 0).toLocaleString("en-US") + " / " + stepLabel(d) + "</p></section>";
  }
  var status = (d) => done(d) ? "Completed" : paused(d) ? "On hold" : db.active?.day === d ? "In progress" : d === today ? "Today" : d < today ? "Past session" : "Planned";
  var labelDate = (d) => fmt(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  var range = (ds) => fmt(ds[0], { day: "numeric", ...ds[0].slice(0, 7) !== ds[6].slice(0, 7) ? { month: "short" } : {} }) + " \u2013 " + fmt(ds[6], { day: "numeric", month: "short", year: "numeric" });
  function toast(s) {
    $("#toast").textContent = s;
    $("#toast").className = "visible";
    clearTimeout(notice);
    notice = setTimeout(() => $("#toast").className = "", 3300);
  }
  function openModal(title, inner) {
    const m = $("#modal");
    m.innerHTML = '<div class="row"><h2>' + title + "</h2>" + icon("close", "close", "Close") + "</div>" + inner;
    m.showModal();
  }
  var close = () => $("#modal").close();
  var art = '<div class="runner"></div>';
  function render() {
    window.bodyTracker.connect({ state: () => db, today: () => today, page: () => go("progress"), save: store, render });
    $("#settings").innerHTML = ic("menu", 21);
    $("#nav").innerHTML = Object.entries(pages).map(([k, [sym, name]]) => btn(k, ic(sym, 17) + name, k === page ? "on" : "", 'aria-current="' + (k === page ? "page" : "false") + '"')).join("");
    chromeUI();
    $("#app").innerHTML = { dash, home, food, journal, progress, photos, guide }[page]() + "<footer><span>KINETIC &nbsp; / &nbsp; Training</span>" + btn("settings", local ? "Data & backup" : "Export data", "link") + "</footer>";
    showTimer();
    window.cloud.paint();
  }
  var intro = (title, txt) => '<div class="intro"><div class="eyebrow">KINETIC &nbsp; / &nbsp; ATHLETIC TRAINING</div><h1>' + title + "</h1><p>" + txt + "</p></div>";
  function home() {
    const p = actual(day), ds = weekDays(day), w = phase(sourceDay(day)), n = ds.filter(gymDay).filter(done).length, rec = log(day), blocker = paused(day);
    const completed = done(day), up = db.active?.day === day, history2 = day < launch;
    const right = day > today ? "Preview workout" : completed ? "View logged sets" : up ? "Resume session" : blocker ? "Review check-in" : "Start session";
    const sessions = ds.map((d, i) => {
      let a = actual(d);
      return btn("day:" + d, '<span class="line"><span>' + fmt(d, { weekday: "short" }) + " <b>" + fmt(d, { day: "numeric" }) + "</b></span>" + (done(d) ? '<i class="check">' + ic("tick", 13) + "</i>" : d === today ? '<i class="dot"></i>' : "") + "</span><strong>" + a.short + "</strong>", "day" + (d === day ? " chosen" : ""), 'aria-pressed="' + (d === day) + '"');
    }).join("");
    return '<div class="heading row workoutHead"><div><div class="eyebrow accent"><span class="dash"></span> ' + (w ? "Week " + (trainingWeek(sourceDay(day)) + 1) + " &nbsp; / &nbsp; " + phaseNames(day)[w] : "Training history") + '</div><h1>Workouts</h1></div><div class="datebar">' + btn("today", "Today", "soft") + '<div class="picker">' + btn("prev", ic("left", 16), "icon", 'aria-label="Previous week" ' + (!week(day) ? "disabled" : "")) + "<b>" + range(ds) + "</b>" + icon("next", "right", "Next week") + '</div></div></div><section class="days" aria-label="Weekly training">' + sessions + '</section><div class="grid gymSession"><div class="col"><section class="hero">' + art + '<div class="heroText"><div class="eyebrow"><span class="lightDot"></span> ' + fmt(day) + " &nbsp; / &nbsp; " + (rec.ready === "tired" ? "Reduced" : status(day)) + "</div><h2>" + p.title + '</h2><div class="meta">' + (completed && Object.keys(rec.records || {}).length ? "<span>" + historyStats(rec).text + "</span>" : p.time ? "<span>" + ic("time", 17) + p.time + " min</span><span>" + ic("signal", 17) + p.level + "</span>" : "<span>" + labelDate(day) + "</span>") + "</div>" + (p.blocks.length ? btn(completed ? "saved:" + day : blocker ? "checkin" : day > today || up ? "work" : "begin", ic(completed ? "note" : day > today ? "down" : "play", 16) + right, "primary") : history2 ? btn("finish", ic("note") + " Session log", "primary") : btn("nextday", "Next session " + ic("arrow"), "primary")) + "</div></section>" + dailyCard(day) + (completed ? sessionLog(day) + workout(p, rec, completed) : workout(p, rec, completed) + sessionLog(day)) + '</div><aside class="col"><section class="card weekly"><div class="row"><h2>Weekly progress</h2>' + ic("chart", 19) + '</div><div class="ringWrap"><div class="ring" style="--done:' + n * 60 + 'deg"><div><strong>' + n + '<small> / 6</small></strong><span>sessions</span></div></div><div><div class="big">' + Math.round(n / 6 * 100) + "%</div><b>Complete</b><p>" + (n === 6 ? "All sessions logged" : 6 - n + " session" + (n === 5 ? "" : "s") + " remaining") + '</p></div></div><div class="row rule"><span>' + phaseNames(day)[w] + "</span>" + btn("road:" + day, "View plan " + ic("arrow", 15), "link") + "</div></section>" + checkCard(p, rec, completed) + '<section class="card cycle"><div class="row"><h2>Training cycle</h2>' + ic("pulse", 20) + "</div>" + cyclePlot(day) + '</section><section class="card"><div class="row"><h2>Body metrics</h2>' + btn("progress", "View all " + ic("arrow", 14), "link") + "</div>" + ["weight", "waist", "chest", "fat"].map((k) => {
      let v = values(k).at(-1);
      return '<div class="row rule"><span>' + metrics[k][0] + "</span><b>" + (v ? v[1] + " " + metrics[k][1] : "\u2014") + "</b></div>";
    }).join("") + "</section></aside></div>";
  }
  function cyclePlot(d) {
    const start = blockStart(d), heights = blockIndex(d) === 0 ? [0, 94, 94, 65, 36] : [0, 58, 76, 94, 36];
    return '<div class="cyclePlot">' + [1, 2, 3, 4].map((i) => {
      const begin2 = add(start, (i - 1) * 7);
      return btn("day:" + begin2, '<span style="height:' + heights[i] + '%"></span>W' + (blockIndex(d) * 4 + i), phase(d) === i ? "current" : "", 'title="' + phaseNames(begin2)[i] + " \xB7 " + fmt(begin2) + '"');
    }).join("") + "</div><small>Planned effort \xB7 Weeks start Thursday</small>";
  }
  function lockedVariant(d) {
    const r = log(d);
    return done(d) || Object.keys(r.records || {}).some((id) => /^p[12]-/.test(id)) || Object.entries(r.items || {}).some(([id, val]) => /^[12]-/.test(id) && val.done);
  }
  function variationPicker(p) {
    if (!p.variant) return "";
    const locked = lockedVariant(day);
    return '<div class="variation"><div class="row"><b>Variation ' + p.variant + "</b><small>" + p.workSets + ' working sets + core</small></div><div class="vOptions">' + [["A", p.pressA, p.optionHints[0]], ["B", "Machine press", p.optionHints[1]]].map(([key, title, subtitle]) => btn("variant:" + key, "<i>" + key + "</i><span>" + title + "<small>" + subtitle + "</small></span>", key === p.variant ? "sel" : "", 'aria-pressed="' + (key === p.variant) + '" ' + (locked ? "disabled" : ""))).join("") + "</div></div>";
  }
  function peakCheck() {
    return '<p class="peakCheck">Train hard only if your last moderate session and the following 24 hours were symptom-free. Stop for pain, wheezing, chest discomfort or unusual breathlessness.</p>';
  }
  var checkOptions = [["normal", "Ready"], ["tired", "Fatigued"], ["pain", "Joint pain"], ["breath", "Breathing symptoms"]];
  var advice = { normal: "Proceed if the warm-up feels normal. Keep each rep controlled.", tired: "This day now uses a lighter plan. Take full rest if you still feel drained.", pain: "Stop any painful movement. Rest the area and seek assessment if pain worsens, limits movement or persists.", breath: "Stop training. Seek medical review for wheeze or unusual breathlessness. For severe breathing trouble or a tight or heavy chest now, seek emergency help." };
  function checkCard(p, r, c) {
    if (day > today || day < launch || c || !p.time) return "";
    return '<section class="card readiness"><div class="row"><h2>Readiness</h2>' + ic("pulse", 21) + '</div><div class="pills">' + checkOptions.map(([id, m]) => btn("ready:" + id, m, r.ready === id ? "sel" : "", 'aria-pressed="' + (r.ready === id) + '"')).join("") + "</div>" + (r.ready === "tired" ? "<p>Reduced session</p>" : "") + "</section>";
  }
  function effortGuide(p) {
    if (day < "2026-12-30" || paused(day) || !p.time) return "";
    const slot = slotFor(day);
    if (slot === 4 || slot === 6) return "";
    const hint = p.level === "Easy" ? "Recovery \xB7 3\u20134 reps left" : slot === 7 ? "Moderate \xB7 3 reps left" : "Compounds \xB7 2 reps left &nbsp; / &nbsp; Isolation \xB7 1\u20132";
    return '<p class="peakCheck">' + hint + "</p>";
  }
  var idFor = (a, b) => a + "-" + b;
  function workout(p, r, c) {
    if (!p.blocks.length) return '<section class="card plan"><h2>' + labelDate(day) + "</h2><p>" + p.desc + "</p>" + (r.notes ? "<p>" + esc(r.notes) + "</p>" : "") + "</section>";
    const all = p.blocks.flatMap((b) => b.items), check = Object.values(r.items || {}).filter((x) => x.done).length, can = day <= today && !paused(day);
    const rangeAction = can && p.flowLabel ? btn("range:" + day, "Log range", "link rangeAction") : "";
    return '<section class="card plan" id="work"><div class="row planHead"><h2>Exercises</h2><span class="count">' + (day > today ? all.length : check + " / " + all.length) + "</span>" + rangeAction + "</div>" + variationPicker(p) + effortGuide(p) + (paused(day) ? '<div class="warn">' + advice[r.ready] + "</div>" : !c && p.level === "Hard" ? peakCheck() : !c && p.run ? '<p class="peakCheck">Stop for wheezing, chest discomfort, unusual breathlessness or pain.</p>' : "") + p.blocks.map((b, i) => !b.items.length ? "" : '<div class="block"><h3><em>' + String(p.blocks.slice(0, i + 1).filter((x) => x.items.length).length).padStart(2, "0") + "</em>" + b.title + "</h3>" + b.items.map((e, j) => ({ e, j })).sort((a, b2) => day === "2026-12-26" && i === 1 ? [0, 1, 6, 3, 2, 4, 5][a.j] - [0, 1, 6, 3, 2, 4, 5][b2.j] : 0).map(({ e, j }) => {
      const id = idFor(i, j), v = r.items?.[id] || {}, checked = v.done;
      const rows = r.records?.["p" + id]?.rows;
      const quick = can && !c && rows?.length ? '<div class="repeatset">' + (rows.length > 1 ? btn("undoSet:" + id, "Undo last set", "link") : "") + btn("repeatSet:" + id, ic("plus", 15) + "Repeat last " + (["speed", "cardio"].includes(r.records["p" + id].kind) ? "interval" : "set"), "soft") + "</div>" : "";
      return (e.tag && !e.tag.startsWith("Focus lift") ? '<div class="liftTag">' + e.tag + "</div>" : "") + '<div class="exercise ' + (checked ? "checked" : "") + '"><div class="exrow">' + (can ? btn("tick:" + id, checked ? ic("tick", 16) : "", "box", 'aria-pressed="' + !!checked + '" aria-label="Check ' + e.name + '"') : "") + btn("more:" + id, "<span>" + e.name + (v.result ? " <small>" + esc(v.result) + "</small>" : "") + "</span><b>" + e.dose + "</b>" + ic("down", 16), "exname", 'aria-expanded="false" id="button' + id + '"') + (can ? btn("record:" + id, ic("note", 15) + "<span>" + (r.records?.["p" + id]?.rows?.length ? "Edit" : "Log") + "</span>", "tiny", 'aria-label="Log ' + e.name + '"') : "") + "</div>" + quick + '<div id="more' + id + '" class="more" hidden><p>' + e.cue + "</p>" + (!c && !paused(day) ? movementNotes(p, e, id) : "") + (can ? '<div class="entry">' + btn("record:" + id, ic("note", 15) + "Log sets", "primary") + (e.rest ? btn("clock:" + e.rest, ic("time", 16) + e.rest + "s rest", "soft") : "") + "</div>" : "") + "</div></div>";
    }).join("") + "</div>").join("") + (can ? btn("finish", ic("tick", 18) + (c ? "Edit completed session" : "Finish session"), "black wide") : "") + "</section>";
  }
  var metrics = {
    weight: ["Morning weight", "kg", "After waking and using the bathroom, before breakfast. Compare weekly averages."],
    waist: ["Waist", "in", "Repeat at the same point, midway between the bottom rib and hip, after a natural exhale."],
    chest: ["Relaxed chest", "in", "Tape level at mid-chest with arms relaxed. Use a normal exhale each time."],
    bmi: ["Reported BMI", "", "Manually reported BMI reading."],
    fat: ["Body fat estimate", "%", "Use the same device and conditions. This reading can be imprecise."],
    squat: ["Squat \xB7 5 reps", "kg", "Use the same squat variation for five controlled reps with two or more left in reserve."],
    press: ["Dumbbell press \xB7 5 reps", "kg / hand", "Weight in each hand for five comfortable flat bench reps with two or more in reserve."],
    bike: ["Bike cadence", "rpm", "Best smooth six-second effort at the same resistance on the same bike. Avoid max efforts."],
    run: ["10 m acceleration", "s", "Optional once accustomed to running. Compare the same surface, start, effort and timing method."],
    distance: ["20 min aerobic distance", "km", "Use the same bike and setting, or the same walking route, at a pace that allows conversation."],
    left: ["Ankle \xB7 left", "cm", "Farthest big-toe distance from a wall with knee touching the wall and heel down."],
    right: ["Ankle \xB7 right", "cm", "Repeat the knee-to-wall check with the right foot and the heel flat."],
    bend: ["Fingertip-to-floor gap", "cm", "Hinge forward comfortably with knees soft. Record 0 if the floor is reached."],
    reach: ["Overhead reach gap", "cm", "Back against a wall and ribs relaxed. Measure the larger wrist-to-wall gap with arms comfortably overhead. Stop at pain."],
    steps: ["Daily steps", "steps", "Record your final step count for the day."],
    core: ["Side plank \xB7 weaker side", "s", "Time both sides with a level trunk. Record the shorter clean hold. Stop at 60 seconds or earlier if the shoulder is uncomfortable."]
  };
  var values = (k) => Object.keys(db.measures).sort().filter((d) => Number.isFinite(db.measures[d][k])).map((d) => [d, db.measures[d][k]]);
  function graph(k) {
    const v = values(k).slice(-12);
    if (v.length < 2) return '<div class="empty">' + (v.length ? "Baseline logged on " + fmt(v[0][0]) + ". Add a second reading to see change." : "No reading yet. Add your first measurement when ready.") + "</div>";
    let max = Math.max(...v.map((a) => a[1])), min = Math.min(...v.map((a) => a[1])), pos = (i) => 12 + i * 476 / (v.length - 1), y = (a) => max === min ? 64 : 110 - 90 * (a - min) / (max - min);
    return '<svg viewBox="0 0 500 130" class="chart" role="img" aria-label="' + metrics[k][0] + ' trend"><path d="M8 20h484M8 65h484M8 110h484" stroke="#34353b"/><polyline points="' + v.map((a, i) => pos(i) + "," + y(a[1])).join(" ") + '" fill="none" stroke="var(--accent)" stroke-width="3"/>' + v.map((a, i) => '<circle cx="' + pos(i) + '" cy="' + y(a[1]) + '" r="4" fill="var(--accent)"><title>' + a[0] + " \xB7 " + a[1] + "</title></circle>").join("") + '</svg><div class="row muted"><span>' + fmt(v[0][0]) + "</span><span>" + fmt(v.at(-1)[0]) + "</span></div>";
  }
  function progress() {
    let dates = Object.keys(db.measures).sort().reverse(), logs = Object.keys(db.logs).filter((d) => done(d)).sort().reverse(), v = values(selected), last = v.at(-1), recent = values("weight").filter((a) => diff(today, a[0]) >= 0 && diff(today, a[0]) < 7), avg = recent.length ? (recent.reduce((a, b) => a + b[1], 0) / recent.length).toFixed(1) + " kg" : "\u2014";
    return window.bodyTracker.view() + intro("Training progress", "Strength, mobility and session history.") + '<div class="row toolbar">' + btn("measure", ic("plus") + "Add reading", "primary") + btn("settings", ic("save") + "Backup", "soft") + '</div><div class="stats">' + [["Sessions logged", logs.length], ["7-day weight mean", avg], ["Height", db.profile?.height ? esc(db.profile.height) + " cm" : "\u2014"], ["Training days", "6 / week"]].map(([k, val]) => '<div class="card"><small>' + k + "</small><h2>" + val + "</h2></div>").join("") + '</div><div class="grid equal"><div class="col"><section class="card"><div class="row"><h2>Trends</h2><select aria-label="Select metric" id="metric">' + Object.entries(metrics).map(([k, m]) => '<option value="' + k + '" ' + (k === selected ? "selected" : "") + ">" + m[0] + "</option>").join("") + "</select></div><p>" + metrics[selected][2] + '</p><div class="value">' + (last ? last[1] + " <small>" + metrics[selected][1] + "</small>" : "\u2014") + "</div>" + graph(selected) + v.slice(-5).reverse().map(([d, n]) => '<div class="row rule">' + fmt(d) + "<b>" + n + " " + metrics[selected][1] + "</b></div>").join("") + '</section><section class="card"><h2>Readings</h2>' + dates.map((d) => '<div class="history">' + btn("measure:" + d, fmt(d, { day: "numeric", month: "short", year: "numeric" }) + ic("note", 15), "link") + "<p>" + Object.entries(db.measures[d]).map(([k, n]) => metrics[k][0] + " " + n + " " + metrics[k][1]).join(" \xB7 ") + "</p></div>").join("") + '</section></div><section class="card logs"><h2>Session history</h2>' + logs.map((d) => {
      let l = log(d);
      return '<article class="history"><div class="row">' + btn("day:" + d, actual(d).title + ic("arrow", 15), "link") + "<small>" + fmt(d, { month: "short", day: "numeric", year: "numeric" }) + "</small></div><p>" + [l.time ? l.time + " min" : "", l.effort ? "Effort " + l.effort + "/10" : "", esc(l.notes)].filter(Boolean).join(" \xB7 ") + "</p>" + Object.entries(l.items || {}).map(([id, val]) => {
        let [i, j] = id.split("-");
        let name = actual(d).blocks[i]?.items[j]?.name;
        return name && val.result ? "<p>" + name + " \xB7 " + esc(val.result) + "</p>" : "";
      }).join("") + "</article>";
    }).join("") + "</section></div>";
  }
  function trainingPriorities() {
    const d = today < launch ? launch : today;
    const anchors = [["Upper chest", "Low-incline dumbbell press", 0], ["Back width", "Neutral-grip pulldown", 1], ["Leg strength", "Squat", 2], ["Shoulders", "Cable lateral raise", 3]];
    const records = savedSource().logs, dates = Object.keys(records).filter((x) => x <= today).sort().reverse();
    const links = anchors.map(([label, lift, i]) => {
      let next = d;
      for (let w = 0; w < 56 && !actual(next).blocks.some((b) => b.items.some((m) => m.name === lift)); w++) next = add(next, 1);
      const find = (x) => Object.values(records[x]?.records || {}).find((y) => y.name === lift && y.rows?.some((z) => +z.reps > 0 && +z.kg > 0 && z.type !== "Warm-up"));
      const prev = dates.find(find);
      const last = prev ? find(prev).rows.filter((z) => +z.reps > 0 && +z.kg > 0 && z.type !== "Warm-up").at(-1) : null;
      const detail = last ? "Last \xB7 " + fmt(prev) + " \xB7 " + Number(last.kg) + " kg \xD7 " + Number(last.reps) : "Record a comfortable baseline";
      return btn("day:" + next, "<small>" + label + " \xB7 " + fmt(next) + "</small><b>" + lift + "</b><span>" + detail + "</span>", "focusCell");
    }).join("");
    return '<section class="card lowerFocus"><div class="eyebrow accent">Athletic build</div><h2>What to track</h2><p>Compare the same lifts at similar effort and range. Main lifts and accessories may rotate. Use dead bugs and Pallof presses for control. Build abdominal strength with weighted cable crunches in peak, build and intense weeks. Compare single-leg control on leg days and track waist trends under similar conditions.</p><div class="focusDays priorities">' + links + "</div><p>Use ankle and hip work to support squats and steps. Keep upper-back and shoulder mobility easy the day after pressing. Photos alone cannot establish which side needs more work.</p>" + btn("progress", "View measurements " + ic("arrow", 14), "link") + "</section>";
  }
  function photos() {
    const reviews = (db.profile?.reviews || []).map((row) => row.map(esc));
    if (!reviews.length) return intro("Photo review", "Your private review will appear here after you import your starting file.") + btn("import", "Import starting file", "primary");
    return intro("Photo review", "These private observations guide movement checks. They cannot establish strength deficits, joint restrictions or body fat.") + trainingPriorities() + '<div class="review">' + reviews.map(([num, t, obs, lim, act]) => '<article class="card"><div class="eyebrow accent">Photo ' + num + "</div><h2>" + t + "</h2><p>" + obs + "</p><p>" + lim + '</p><div class="rule"><b>Training check</b><p>' + act + "</p></div></article>").join("") + '<article class="card dark"><div class="eyebrow">Starting point \xB7 ' + labelDate(launch) + "</div><h2>Measure what matters</h2><p>" + esc(db.profile.summary) + "</p><p>Use the same conditions each time. Review strength, control and endurance every two weeks. Photos stay outside this site.</p>" + btn("progress", "See benchmarks " + ic("arrow"), "primary") + "</article></div>";
  }
  var ref = (url, title) => '<a rel="noreferrer" target="_blank" href="' + url + '">' + title + " \u2197</a>";
  function guide() {
    let rows = [
      ["Athletic build \xB7 peak and intense weeks", "Push adds a fourth set to the low-incline dumbbell press. Pull adds a fourth set to the neutral-grip pulldown. Leg day adds a third set to the hip exercise after squats. Leave two good reps in reserve. Keep the load steady as you add sets, and skip the extra set if range or control suffers."],
      ["Push, core & running", "In peak, build and intense weeks, finish the core circuit with two sets of kneeling cable crunches, 10\u201312 reps each. Start light and stop with three reps left. Keep the treadmill speed unchanged. Skip the crunches if uncomfortable or tired."],
      ["Shoulders & arms \xB7 A or B", "After the opening session, A uses a seated dumbbell press and cable raises. Record each dumbbell separately by its per-hand weight. B uses a supported machine press and seated raises. Rear delts, arms and core rotate by block. The suggested starting press changes across blocks. Choose one comfortable option before logging. Do one biceps set, switch in about 30 seconds, do one triceps set and rest 90 seconds. Repeat for the listed number of sets."],
      ["After time off", "Before hard sessions, tolerate 10\u201320 minutes of moderate activity and check your response for 24 hours. If breathing symptoms or chest discomfort occur, stop and seek medical review. Resume with easy sessions and build up gradually."],
      ["Leg progression", "Leg day adds quad extensions. Squats, hinges and curls train glutes and hamstrings. Add reps before load. Keep two good reps in reserve. Use the optional set only when both sides feel controlled."],
      ["Animal Flow after shoulders", "Start with wrist preparation and knees-down practice. Progress to short Static Beast holds, then loaded shifts and slow travelling steps. Advance only if the previous stage felt comfortable during the session and the following day. Skip hand loading if shoulders or wrists hurt."],
      ["How the weeks fit together", "After the opening peak, each block goes from base to build to intense to recovery. Repeat Push, Pull, Legs, Shoulders & Arms, then Mobility. Pause for easy cardio and core on Sundays. After week 20, blocks 2\u20135 rotate again. Review your log first and reduce effort if recovery is poor."],
      ["Progress your lifts", "Compare the same incline press, neutral-grip pulldown and squat across blocks. Start unfamiliar movements light. Finish the set while the target number of good reps still feels possible. Once every set reaches the top of its range at that effort on two exposures, add the smallest available weight next time. Change one variable at a time."],
      ["When to take it easier", "One unusually tiring day? Choose Fatigued in Workouts. If your usual weights feel markedly harder twice and sleep or soreness is also worse, use lighter days early or rest. A fourth-week deload is a trial schedule. Skip painful movements. Missed workouts do not need doubling up."],
      ["Daily treadmill", "Start with a five-minute walk. Use the listed run intervals at 8.5 km/h on a flat belt with a 90-second walking break between runs. Finish with a five-minute walk. Slow down if you cannot talk comfortably. Only advance if breathing, joints and gait were normal through the following day. Repeat a shorter interval or walk if needed. Recovery weeks use short jogs."],
      ["Build mobility and core control", "Use active mobility before lifting and gentle holds after warming up. Breathe during holds. Start with the less comfortable side and match the other side. Add a slow rep or five seconds to controlled core work before increasing resistance. Stop before form breaks."],
      ["Every second week", "Compare mobility readings under similar conditions. Use the logbook to compare familiar lifts at similar effort and range. Keep the recovery week easy. Never double up missed sessions."],
      ["When to stop", "If wheezing, unusual breathlessness, dizziness or chest discomfort returns, stop training and seek medical assessment. Severe breathing trouble or a currently tight or heavy chest needs emergency care. Avoid loads that aggravate joint pain. Get persistent or worsening shoulder or ankle symptoms assessed."]
    ];
    return intro("Training plan", "Training weeks run Thursday to Wednesday. Your workout calendar shows Monday to Sunday. Tap a week below, then a day to open its exercises.") + (location.hash === "#focus" ? focusCalendar() : focusLink()) + roadmap() + rangeCheck() + '<div class="review">' + rows.map(([t, v]) => '<article class="card"><h2>' + t + "</h2><p>" + v + "</p></article>").join("") + '<section class="card"><h2>Training references</h2><p>Exercise choices and the four-week structure are coaching suggestions. These sources support the general principles.</p><div class="refs">' + [
      ["https://pubmed.ncbi.nlm.nih.gov/35438660/", "Exercise variation \xB7 Systematic review"],
      ["https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/stretching/art-20546848", "Mayo Clinic \xB7 Stretching"],
      ["https://pubmed.ncbi.nlm.nih.gov/39903375/", "Sports Medicine \xB7 Paired sets"],
      ["https://www.orthoinfo.org/bodypart/shoulder/rotator-cuff-and-shoulder-conditioning-program/", "AAOS \xB7 Shoulder exercises"],
      ["https://acsm.org/resistance-training-guidelines-update-2026/", "ACSM \xB7 Strength training"],
      ["https://link.springer.com/article/10.1186/s40798-023-00633-0", "Sports Medicine \u2013 Open \xB7 Deloading"],
      ["https://animalflow.com/what-is-animal-flow/", "Animal Flow \xB7 Movement components"],
      ["https://www.nhs.uk/better-health/get-active/get-running-with-couch-to-5k/couch-to-5k-running-plan/", "NHS \xB7 Run and walk intervals"],
      ["https://www.cdc.gov/physical-activity-basics/measuring/index.html", "CDC \xB7 Talk test"],
      ["https://www.cdc.gov/physical-activity-basics/guidelines/adults.html", "CDC \xB7 Activity guidelines"],
      ["https://www.heart.org/en/healthy-living/exercise-and-physical-activity/fitness-basics/flexibility-exercise-stretching/", "American Heart Association \xB7 Flexibility"],
      ["https://bjsm.bmj.com/content/56/19/1066", "IOC \xB7 Returning after respiratory illness"],
      ["https://www.nhs.uk/symptoms/shortness-of-breath/", "NHS \xB7 Breathing symptoms"]
    ].map((a) => ref(...a)).join("") + "</div></section></div>";
  }
  function readyModal() {
    openModal("Before you start", (actual(day).level === "Hard" ? peakCheck() : "") + '<div class="options">' + checkOptions.map(([id, m]) => btn("startReady:" + id, m + ic("right", 16), "soft")).join("") + "</div>");
  }
  var scrollWork = () => $("#work")?.scrollIntoView({ behavior: "smooth", block: "start" });
  function begin() {
    if (page !== "home") go("home", today);
    if (paused(day) || !actual(day).blocks.length || day > today) return;
    if (!log(day).ready) return readyModal();
    if (db.active && db.active.day !== day) {
      openModal("Another session is active", "<p>Starting here will close the timer for " + fmt(db.active.day) + ". Its results will stay in your log.</p>" + btn("switch", "Switch timer", "primary"));
      return;
    }
    db.active ??= { day, start: Date.now() };
    store();
    render();
    scrollWork();
  }
  function changeReady(id, start) {
    const r = edit(day);
    if (r.ready !== id && (id === "tired" || r.ready === "tired") && Object.keys(r.items || {}).length) {
      if (!confirm("Changing the plan clears its checkboxes. Saved sets stay in your logbook. Continue?")) return;
      r.items = {};
      for (const k of Object.keys(r.records || {})) if (k.startsWith("p")) {
        r.records["c" + Date.now() + k] = r.records[k];
        delete r.records[k];
      }
    }
    r.ready = id;
    if (paused(day) && db.active?.day === day) {
      db.active = null;
      restUntil = 0;
    }
    store();
    render();
    if (start && !paused(day)) begin();
    else if (paused(day)) openModal("Pause training", '<p class="danger">' + advice[id] + "</p>" + btn("close", "Close", "soft"));
  }
  var field = (key, title, value, min, max, placeholder = "Optional") => "<label>" + title + '<input type="number" min="' + min + '" max="' + max + '" step="any" inputmode="decimal" placeholder="' + placeholder + '" name="' + key + '" value="' + esc(value) + '"></label>';
  function finish() {
    const r = log(day);
    let minutes = r.time ?? (db.active?.day === day ? Math.max(1, Math.round((Date.now() - db.active.start) / 6e4)) : "");
    openModal(day < launch ? "Session log" : done(day) ? "Edit session" : "Finish session", "<p>" + actual(day).title + " \xB7 " + fmt(day) + '</p><form id="finish"><div class="fields">' + field("time", "Actual minutes", minutes, 1, 720) + field("effort", "Effort out of 10", r.effort, 1, 10) + wellFields(r) + '<label>Start time<input name="started" type="time" value="' + esc(r.started || startTime(day)) + '"></label><label>Gym or location<input name="location" maxlength="100" value="' + esc(r.location) + '"></label></div><label>Session notes<textarea name="notes" rows="3" maxlength="900" placeholder="Loads, energy, changes or anything to remember">' + esc(r.notes) + '</textarea></label><p>Only checked movements show as done. You can finish a modified session.</p><button class="primary wide">' + (done(day) ? "Save changes" : "Mark session complete") + "</button></form>" + (done(day) ? btn("undo", "Reopen session", "link sub") : ""));
  }
  function measure(d) {
    let dt = d || today, r = db.measures[dt] || {};
    openModal("Record progress", '<p>Fill only the readings you took. Clear a value to remove it. Select the same date later to edit.</p><form id="measure"><label>Date<input id="md" type="date" name="date" min="' + launch + '" max="' + today + '" required value="' + dt + '"></label><div id="readings"></div><button class="primary wide">Save readings</button></form>');
    showReadings(r);
  }
  function showReadings(r) {
    $("#readings").innerHTML = Object.entries(metrics).map(([k, [t, u]], i) => ([0, 5, 10, 14].includes(i) ? (i ? "</div>" : "") + "<h3>" + { 0: "Body metrics", 5: "Strength, speed & endurance", 10: "Mobility", 14: "Steps & core" }[i] + '</h3><div class="fields">' : "") + field(k, t + " (" + u + ")", r[k], 0, k === "fat" ? 100 : k === "steps" ? 2e5 : 5e3)).join("") + "</div>";
  }
  var pad = (n) => String(Math.floor(n)).padStart(2, "0");
  var stamp = (s) => pad(s / 60) + ":" + pad(s % 60);
  function showTimer() {
    const t = $("#timer"), r = db.active, sec = Math.ceil((restUntil - Date.now()) / 1e3);
    t.hidden = !r && sec <= 0;
    document.body.classList.toggle("timing", !t.hidden);
    if (t.hidden) {
      t.innerHTML = "";
      restUntil = 0;
      return;
    }
    if (sec <= 0) restUntil = 0;
    let tag = (r?.day || "") + (sec > 0 ? "rest" : "log") + day + page;
    if (tag !== t.dataset.tag || !t.innerHTML) {
      t.dataset.tag = tag;
      t.innerHTML = '<div class="wrap row">' + (sec > 0 ? "<b>Rest</b>" : btn("day:" + r.day, ic("pulse") + actual(r.day).title, "link")) + '<strong id="tick"></strong>' + (sec > 0 ? btn("stopRest", "Skip rest", "soft") : btn("endTimer", "Finish " + ic("tick", 15), "primary")) + "</div>";
    }
    $("#tick").textContent = stamp(sec > 0 ? sec : Math.max(0, (Date.now() - r.start) / 1e3));
  }
  function go(to, d) {
    detailDate = to === "journal" && d ? d : "";
    if (detailDate) history.replaceState(null, "", location.pathname + location.search + "#log/" + detailDate);
    else if (location.hash.startsWith("#log/")) history.replaceState(null, "", location.pathname + location.search);
    if (to === "food") foodDate = d || today;
    else if (d && !detailDate) day = d;
    if (location.hash === "#focus" && to !== "guide" || location.hash === "#plan" && to !== "guide" || location.hash === "#food" && to !== "food" || location.hash === "#workout" && to !== "home") history.replaceState(null, "", location.pathname + location.search);
    page = to;
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function toggle(id, b) {
    let r = edit(day);
    r.items ??= {};
    let v = r.items[id] ??= {};
    v.done = !v.done;
    const a = actual(day), n = Object.values(r.items).filter((x) => x.done).length;
    b.innerHTML = v.done ? ic("tick", 16) : "";
    b.setAttribute("aria-pressed", String(v.done));
    b.closest(".exercise").classList.toggle("checked", v.done);
    $(".count").textContent = n + " / " + a.blocks.flatMap((i) => i.items).length;
    store();
    if (a.variant && $(".variation")) $(".variation").outerHTML = variationPicker(a);
  }
  function settings() {
    openModal("Data & backup", swatches() + '<p>Check the sync status before switching devices. Your private import contains text observations only.</p><p>Export a copy before restoring data. Keep your backup private.</p><div class="options">' + btn("export", ic("save") + "Export backup", "black") + btn("csv", "Download training CSV", "soft") + btn("foodcsv", "Download food CSV", "soft") + btn("import", "Import or restore", "soft") + btn("logout", "Sign out", "soft") + "</div>");
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (!b) return;
    const [a, v] = b.dataset.go.split(":");
    if (a === "guide" && page !== "guide") focusWeek = Math.max(0, trainingWeek(page === "home" ? day : today));
    if (Object.hasOwn(pages, a)) return go(a, ["home", "dash", "food"].includes(a) ? today : null);
    switch (a) {
      case "focus":
        history.replaceState(null, "", location.pathname + location.search + "#focus");
        go("guide");
        break;
      case "saved":
        go("journal", v);
        break;
      case "day":
        go("home", v);
        break;
      case "variant": {
        if (!["A", "B"].includes(v) || lockedVariant(day) || !actual(day).variant || actual(day).variant === v) break;
        edit(day).variant = v;
        restUntil = 0;
        store();
        render();
        toast("Variation " + v + " selected for " + fmt(day));
        break;
      }
      case "prev":
      case "next":
      case "nextday":
      case "today":
        go("home", a === "today" ? today : add(day, a === "prev" ? -7 : a === "nextday" ? 1 : 7));
        break;
      case "close":
        close();
        break;
      case "ready":
        changeReady(v, false);
        break;
      case "startReady":
        close();
        changeReady(v, true);
        break;
      case "checkin":
        readyModal();
        break;
      case "begin":
        begin();
        break;
      case "switch":
        close();
        db.active = null;
        restUntil = 0;
        begin();
        break;
      case "work":
        scrollWork();
        break;
      case "finish":
        finish();
        break;
      case "endTimer":
        if (db.active) {
          go("home", db.active.day);
          finish();
        }
        break;
      case "undo":
        edit(day).done = false;
        close();
        store();
        render();
        break;
      case "tick":
        toggle(v, b);
        break;
      case "more": {
        let m = $("#more" + v);
        m.hidden = !m.hidden;
        b.setAttribute("aria-expanded", String(!m.hidden));
        break;
      }
      case "clock":
        restUntil = Date.now() + Number(v) * 1e3;
        showTimer();
        break;
      case "stopRest":
        restUntil = 0;
        showTimer();
        break;
      case "measure":
        measure(v);
        break;
      case "settings":
        settings();
        break;
      case "export": {
        let down = document.createElement("a");
        down.download = "Kinetic-" + today + ".json";
        down.href = URL.createObjectURL(new Blob([JSON.stringify({ ...db, active: null }, null, 2)], { type: "application/json" }));
        down.click();
        setTimeout(() => URL.revokeObjectURL(down.href), 5e3);
        break;
      }
      case "import":
        $("#import").click();
        break;
    }
  });
  document.addEventListener("change", async (e) => {
    let el = e.target;
    if (el.id === "metric") {
      selected = el.value;
      render();
    }
    if (el.id === "md") showReadings(db.measures[el.value] || {});
    if (el.id === "import" && el.files[0]) {
      try {
        let candidate = JSON.parse(await el.files[0].text()), validDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && d >= first && iso(date(d)) === d;
        if (candidate.v !== 1 || !candidate.measures || !candidate.logs) throw Error();
        let fresh = { v: 1, active: null, programStart: first, measures: {}, logs: {}, profile: db.profile || {} };
        for (let [d, r] of Object.entries(candidate.measures)) {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || iso(date(d)) !== d) throw Error();
          fresh.measures[d] = {};
          for (let [k, x] of Object.entries(r)) {
            if (!Object.hasOwn(metrics, k) || !Number.isFinite(x) || x < 0 || x > (k === "steps" ? 2e5 : 5e3)) throw Error();
            fresh.measures[d][k] = x;
          }
        }
        fresh.bodySettings = { ...db.bodySettings };
        for (const k of ["height", "targetWeight"]) if (Number.isFinite(candidate.bodySettings?.[k]) && candidate.bodySettings[k] > 0) fresh.bodySettings[k] = candidate.bodySettings[k];
        for (let [d, r] of Object.entries(candidate.logs)) {
          if (!validDate(d)) throw Error();
          let l = fresh.logs[d] = { variant: ["A", "B"].includes(r.variant) ? r.variant : void 0, done: !!r.done, items: {}, notes: String(r.notes || "").slice(0, 900), effort: +r.effort || null, time: +r.time || null, ready: checkOptions.find(([k]) => k === r.ready)?.[0] };
          for (let [id, x] of Object.entries(r.items || {})) {
            if (!/^\d+-\d+$/.test(id)) throw Error();
            l.items[id] = { done: !!x.done, result: String(x.result || "").slice(0, 120) };
          }
        }
        restoreExtra(fresh, candidate);
        fresh.nutrition = restoreFood(candidate.nutrition, validDate);
        if (candidate.profile?.reviews?.every((r) => Array.isArray(r) && r.length === 5)) fresh.profile = candidate.profile;
        if (candidate.startOnly) {
          if (!confirm("Import the baseline and review? Existing training entries will be kept.")) return;
          fresh = { ...db, profile: fresh.profile, logs: { ...fresh.logs, ...db.logs }, measures: { ...fresh.measures, ...db.measures } };
        }
        if (candidate.startOnly || confirm("Replace your workout logs, food entries, goals and measurements with the backup? Older backups without food data keep the current food log.")) {
          db = fresh;
          restUntil = 0;
          store();
          close();
          render();
          toast("Backup restored");
        }
      } catch {
        alert("Please select a valid Kinetic JSON backup. No data changed.");
      }
      el.value = "";
    }
  });
  document.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    if (!["measure", "finish"].includes(e.target.id)) return;
    if (e.target.id === "finish") {
      Object.assign(edit(day), { done: true, time: +f.time || null, effort: +f.effort || null, notes: f.notes, sleep: +f.sleep || null, energy: +f.energy || null, soreness: f.soreness === "" ? null : +f.soreness, pulse: +f.pulse || null, started: f.started, location: f.location });
      if (db.active?.day === day) db.active = null;
      restUntil = 0;
    } else if (e.target.id === "measure") {
      let rec = {};
      for (let k in metrics) if (f[k] !== "" && Number.isFinite(+f[k])) rec[k] = +f[k];
      if (!Object.keys(rec).length) {
        if (!db.measures[f.date]) return alert("Enter at least one reading.");
        if (!confirm("Remove all readings for this date?")) return;
        delete db.measures[f.date];
      } else {
        db.measures[f.date] = rec;
        if (!(selected in rec)) selected = Object.keys(rec)[0];
      }
    }
    close();
    store();
    render();
    window.scrollTo(0, 0);
    if (e.target.id === "finish") celebrate();
    toast("Updated \xB7 see sync status");
  });
  setInterval(() => {
    if (db.active || restUntil) showTimer();
    if ($("#stopwatch")) $("#stopwatch").textContent = restUntil > Date.now() ? stamp(Math.ceil((restUntil - Date.now()) / 1e3)) : "Rest";
  }, 500);
  var palette = ["#b5f743", "#ff7364", "#ffad47", "#50e4f7", "#bf95ff", "#fa81d7"];
  var swatches = () => '<p>Accent colour</p><div class="swatches">' + palette.map((c, i) => btn("accent:" + i, db.color === i || !db.color && !i ? ic("tick") : "", "color", 'aria-label="' + ["Lime", "Coral", "Amber", "Cyan", "Purple", "Pink"][i] + '" style="background:' + c + '"')).join("") + "</div>";
  var startTime = (d) => db.active?.day === d ? new Date(db.active.start).toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }) : "";
  var wellFields = (r) => field("sleep", "Sleep (h)", r.sleep, 0, 24) + field("energy", "Energy (1\u20135)", r.energy, 1, 5) + field("soreness", "Soreness (0\u201310)", r.soreness, 0, 10) + field("pulse", "Resting HR (bpm)", r.pulse, 1, 300);
  function chromeUI() {
    document.documentElement.style.setProperty("--accent", palette[db.color] || palette[0]);
    $("#bar").innerHTML = '<div class="row wrap"><b>' + pages[page][1] + '</b><button id="sync" data-go="sync" aria-live="polite">Connecting</button><div class="datebar"><span>' + ic("cal", 16) + labelDate(today) + "</span>" + (page === "food" ? btn("goals", ic("menu", 16) + "Targets", "soft") : btn("custom", ic("plus", 17) + "Log exercise", "primary")) + icon("settings", "menu", "Appearance and backup") + "</div></div>";
    const counted = (d) => !!savedSource().logs[d]?.done;
    let days = weekDays(today), n = days.filter(gymDay).filter(counted).length;
    $("#sideInfo").innerHTML = "<div><span>" + ic("pulse", 17) + " This week</span><strong>" + n + ' <small>/ 6 sessions</small></strong><div class="minidays">' + days.map((d) => btn("day:" + d, fmt(d, { weekday: "narrow" }), counted(d) ? "ok" : "", 'aria-label="' + fmt(d) + '"')).join("") + "</div></div><span>" + esc(db.profile?.name || "ATHLETE") + "</span>";
  }
  function circle(r, amt, col, width = 9, offset = 0) {
    let c = 2 * r * Math.PI;
    return '<circle cx="80" cy="80" r="' + r + '" stroke="' + col + '" stroke-width="' + width + '" stroke-dasharray="' + amt * c + " " + c + '" stroke-dashoffset="' + -offset * c + '" stroke-linecap="' + (width < 14 ? "round" : "butt") + '" fill="none" transform="rotate(-90 80 80)"/>';
  }
  var statistic = (label, value, color) => '<div><small><i style="background:' + color + '"></i>' + label + "</small><b>" + value + "</b></div>";
  var detailDate = "";
  function hasRecord(r) {
    return !!r && (r.done || Object.keys(r.records || {}).length > 0);
  }
  function savedSource() {
    const remote = window.cloud.conflictLogs?.();
    return remote ? { logs: remote, preview: true } : { logs: db.logs, preview: false };
  }
  function linkedDate() {
    const value = location.hash.match(/^#log\/(\d{4}-\d{2}-\d{2})$/)?.[1];
    return value && Number.isFinite(+date(value)) && iso(date(value)) === value ? value : "";
  }
  function historyStats(r) {
    const exercises = Object.values(r.records || {}), sets = exercises.reduce((n, x) => n + x.rows.length, 0);
    const timed = exercises.some((x) => ["cardio", "speed"].includes(x.kind));
    const parts = [r.time ? esc(r.time) + " min" : "", exercises.length + " exercise" + (exercises.length === 1 ? "" : "s"), sets + (timed ? " sets / intervals" : sets === 1 ? " set" : " sets")];
    return { exercises, sets, text: parts.filter(Boolean).join(" \xB7 ") };
  }
  function lastWorkout() {
    const { logs, preview } = savedSource();
    const d = Object.keys(logs).filter((x) => Object.keys(logs[x]?.records || {}).length).sort().at(-1);
    if (!d) return "";
    const r = logs[d], { exercises, text } = historyStats(r);
    return '<section class="card recentWorkout"><div class="row"><div><div class="eyebrow accent">' + (preview ? "Cloud copy" : r.done ? "Last completed workout" : "Latest workout") + " \xB7 " + fmt(d, { day: "numeric", month: "short", year: "numeric" }) + "</div><h2>" + actual(d).title + '</h2><div class="loggedStats">' + text + "</div></div>" + btn("saved:" + d, "View sets " + ic("arrow", 15), "primary") + '</div><div class="moveList">' + exercises.map((e) => "<span>" + esc(e.name) + " <b>\xD7 " + e.rows.length + "</b></span>").join("") + "</div></section>";
  }
  function savedWorkout(d) {
    const { logs, preview } = savedSource(), r = logs[d];
    const backlink = btn("journal", ic("left", 14) + "All workouts", "link");
    if (!hasRecord(r)) return '<div class="detailToolbar">' + backlink + "</div>" + intro("No workout on " + fmt(d, { day: "numeric", month: "short", year: "numeric" }), "Check the sync status and open the logbook for other dates.") + lastWorkout();
    const { exercises, text } = historyStats(r);
    const details = [r.started, r.effort ? "Effort " + r.effort + "/10" : "", r.location, r.notes].filter(Boolean).map(esc).join(" \xB7 ");
    return '<div class="detailToolbar">' + backlink + (!preview && d <= today ? btn("day:" + d, "Workout plan " + ic("arrow", 14), "link") : "") + '</div><section class="card savedHead"><div class="eyebrow accent">' + ic(r.done ? "tick" : "time", 16) + (r.done ? "Completed" : "In progress") + " \xB7 " + labelDate(d) + "</div><h1>" + actual(d).title + '</h1><div class="loggedStats">' + text + "</div>" + (details ? "<p>" + details + "</p>" : "") + (preview ? '<p class="warn">Showing your saved cloud workout. Your separate edits are still on this device. Tap the sync status to review them.</p>' : "") + "</section>" + (exercises.length ? '<div class="savedList">' + exerciseSummary(d, r, preview || d > today) + "</div>" : '<section class="card"><p>This session has a completion record only. No individual sets were logged.</p></section>') + (!preview && d <= today ? btn("add:" + d, ic("plus", 15) + "Add exercise", "soft sub") : "");
  }
  window.addEventListener("hashchange", () => {
    const d = linkedDate();
    if (location.hash === "#focus" && !document.body.classList.contains("locked") && !$("#modal").open) go("guide");
    if (d && !document.body.classList.contains("locked") && !$("#modal").open) go("journal", d);
  });
  function dash() {
    const source = savedSource().logs, counted = (x) => !!source[x]?.done;
    const d = today, w = phase(d), ds = weekDays(d), p = actual(d), r = source[d] || {}, n = ds.filter(gymDay).filter(counted).length;
    const moves = ds.filter((x, i) => slotFor(x) === 4 || x < "2026-12-26" && i === 5).filter(counted).length, str = n - moves;
    const skills = ds.filter((x) => slotFor(x) === 4).length;
    const triple = [n / 6, str / (6 - skills), moves / Math.max(1, skills)].map((a, i) => circle(68 - i * 15, 1, "#ffffff0e", 10) + (a ? circle(68 - i * 15, a, ["var(--accent)", "var(--tone)", "var(--cool)"][i], 10) : "")).join("");
    const past = Object.values(r.records || {}), logged = past.reduce((a, b) => a + b.rows.length, 0);
    const dist = p.variant ? [p.time - 20, 10, 10] : [0, 0, 0];
    if (!p.variant) for (let { title, items } of p.blocks) {
      const z = /Chest, shoulders|Posterior chain|Strength|lifts|Assistance|Core|speed practice|Back & arms|Trunk control|Full-body practice|Footwork/i.test(title) ? 1 : /pace|aerobic|steady finish|treadmill|easy cardio/i.test(title) ? 0 : 2;
      dist[z] += items.length;
    }
    const sum = dist.reduce((a, b) => a + b, 0) || 1, colors = ["var(--accent)", "var(--tone)", "var(--cool)"];
    const times = dist.map((v, i) => v ? circle(60, Math.max(0.01, v / sum - 0.017), colors[i], 19, dist.slice(0, i).reduce((a, b) => a + b, 0) / sum) : "").join("");
    const savedDay = source[d], complete = savedDay?.done;
    const ready = complete ? "View logged sets" : paused(d) ? "Check symptoms" : db.active?.day === today ? "Resume session" : !p.time ? "View rest day" : "Start session";
    const days = Array.from({ length: 7 }, (_, i) => add(today, i - 6));
    const records = Object.values(source).reduce((a, l) => a + Object.values(l.records || {}).reduce((a2, s) => a2 + s.rows.length, 0), 0);
    const box = (label, sym, metric, unit) => "<span>" + ic(sym, 16) + "<small>" + label + "</small><strong>" + metric + " <em>" + unit + "</em></strong></span>";
    const latest = (k) => values(k).at(-1)?.[1] ?? "\u2014";
    return (!db.profile?.name ? '<section class="card row onboarding"><span>Set up your training history</span>' + btn("import", "Import starting file", "primary") + "</section>" : "") + '<div class="tiles"><section class="hero banner"><div class="runner"></div><div class="heroText"><div class="greet">' + (complete ? "Completed \xB7 " + fmt(d, { day: "numeric", month: "long" }) : "Welcome back, " + esc(db.profile?.name || "athlete")) + "</div><h1>" + p.title + '</h1><div class="info">' + (complete ? historyStats(savedDay).text : p.time ? p.time + " min &nbsp;\xB7&nbsp; " + p.level + " &nbsp;\xB7&nbsp; " + (p.variant ? "Variation " + p.variant : p.blocks.length + " blocks") : override(d).rest ? stepLabel(d) : "Weekly rest") + '</div><div class="todayActions">' + btn(complete ? "saved:" + d : r.done || paused(d) || !p.time || db.active?.day === d ? "home" : "begin", ic(complete ? "book" : "play", 14) + ready, "primary") + (p.flowLabel && !complete && !paused(d) ? btn("range:" + d, "Log range", "link rangeAction") : "") + '</div><div class="vitals">' + box("Weight", "weight", latest("weight"), "kg") + box("Waist", "target", latest("waist"), "in") + box("Chest", "pulse", latest("chest"), "in") + '</div></div></section><section class="card dial"><div class="row"><h2>Weekly activity</h2>' + icon("home", "right", "Open weekly plan") + '</div><div class="disc"><svg viewBox="0 0 160 160">' + triple + "</svg><strong>" + Math.round(n / 6 * 100) + '%</strong></div><div class="triplet">' + statistic("All", n + "/6", colors[0]) + statistic("Lifting", str + "/" + (6 - skills), colors[1]) + statistic("Skills", moves + "/" + skills, colors[2]) + '</div></section><section class="card dial"><div class="row"><h2>Session split</h2>' + icon("home", "right", "View session split") + '</div><div class="disc"><svg viewBox="0 0 160 160">' + circle(60, 1, "#ffffff0e", 19) + times + "</svg><strong>" + (p.time ? p.time : "Off") + "<small>" + (p.time ? "min" : "") + '</small></strong></div><div class="triplet">' + (p.variant ? ["Lifting", "Core", "Mobility"] : ["Cardio", "Work", "Prep"]).map((name, i) => statistic(name, dist[i] + (p.variant ? "m" : " drills"), colors[i])).join("") + "</div></section></div>" + dailyCard(today) + window.bodyTracker.summary() + lastWorkout() + (diff(today, launch) <= 38 ? focusLink() : "") + foodStrip() + '<div class="tiles second"><section class="card chartBox"><div class="row"><h2>' + ic("pulse") + " Recovery</h2>" + btn("well", "Check in " + ic("plus", 14), "link") + '</div><p>Sleep \xB7 last 7 days</p><div class="reading">' + (r.sleep != null ? r.sleep + " h" : "\u2014") + " <small>" + (r.sleep != null ? "last night" : "No sleep entry today") + '</small></div><div class="slp">' + days.map((x) => '<div><i style="height:' + Math.min((log(x).sleep || 0) * 8 + 2, 100) + "%;" + (log(x).sleep ? "" : "background:#44454a") + '"></i>' + fmt(x, { weekday: "short" }) + "</div>").join("") + "</div><p>Energy " + (r.energy ?? "\u2014") + "/5 &nbsp;\xB7&nbsp; Soreness " + (r.soreness ?? "\u2014") + '/10</p></section><section class="card chartBox"><div class="row"><h2>Training cycle</h2>' + btn("road:" + d, "Plan " + ic("arrow", 14), "link") + "</div><p>Week " + (trainingWeek(d) + 1) + " \xB7 " + phaseNames(d)[w] + "</p>" + cyclePlot(d) + '<p class="extra">' + track(d)[0] + " \xB7 " + track(d)[1] + '</p></section><section class="card chartBox upcoming"><div class="row"><h2>Upcoming workouts</h2>' + btn("home", "All " + ic("arrow", 14), "link") + "</div>" + [1, 2, 3].map((i) => {
      let x = add(d, i), a = actual(x);
      return btn("day:" + x, "<i>" + ic(a.time ? a.level === "Easy" ? "pulse" : "weight" : "shield") + "</i><div>" + a.title + "<small>" + (a.time ? a.time + " min \xB7 " : "") + a.level + "</small></div><small>" + fmt(x, { weekday: "short" }) + "</small>", "up");
    }).join("") + '</section></div><section class="card last"><div class="row"><h2>Training log</h2>' + btn("journal", "Open logbook " + ic("arrow", 15), "link") + "</div><p>" + logged + " sets or intervals today &nbsp;\xB7&nbsp; " + records + ' across all sessions</p><div class="days">' + ds.map((x) => btn("day:" + x, '<span class="line">' + fmt(x, { weekday: "short", day: "numeric" }) + (counted(x) ? ic("tick", 14) : "") + "</span><strong>" + actual(x).short + "</strong>", "day" + (x === d ? " chosen" : ""))).join("") + "</div></section>";
  }
  var kinds = {
    lift: ["Strength", ["kg", "reps", "rir", "rest", "tempo"]],
    cardio: ["Cardio", ["min", "km", "kmh", "bpm", "rpm", "grade", "level", "kcal"]],
    speed: ["Speed", ["sec", "m", "rpm", "rest", "level"]],
    mobility: ["Mobility & core", ["reps", "sec", "cm", "kg", "rest"]],
    hold: ["Stretch & hold", ["sec", "cm", "rest"]],
    carry: ["Loaded carry", ["kg", "m", "sec", "rest"]]
  };
  var labels = { kg: "Load (kg)", reps: "Reps", rir: "Reps left", rest: "Rest (s)", tempo: "Tempo", min: "Time (min)", km: "Distance (km)", kmh: "Speed (km/h)", bpm: "Heart rate", rpm: "Cadence (rpm)", grade: "Incline (%)", level: "Resistance", kcal: "Energy (kcal)", sec: "Time (s)", m: "Distance (m)", cm: "Range (cm)", rpe: "Effort /10", side: "Side", type: "Set type", note: "Set note" };
  var keys = Object.keys(labels);
  var kindOf = (e) => e.kind ? e.kind : /bike accelerations|bike spin-ups/i.test(e.name) ? "speed" : /bike|cardio|walk/i.test(e.name) ? "cardio" : /carry/i.test(e.name) ? "carry" : /stretch/i.test(e.name) ? "hold" : /dead bug|bird dog|pallof|rotation|wall|switches|march|supported squat/i.test(e.name) ? "mobility" : "lift";
  var options = (values2, sel) => values2.map((t) => "<option " + (sel === t ? "selected" : "") + ">" + t + "</option>").join("");
  var draft;
  var idLog;
  var logDate;
  var prevSet;
  var getSummary = (r) => Object.entries(r).filter(([k, v]) => v !== "" && v != null && v !== "Both" && v !== "Working" && v !== "\u2014" && keys.includes(k)).map(([k, v]) => ({ kg: v + " kg", reps: v + " reps", rir: v + " RIR", rest: v + " s rest", min: v + " min", km: v + " km", kmh: v + " km/h", bpm: v + " bpm", rpm: v + " rpm", grade: v + "% incline", sec: v + " s", m: v + " m", cm: v + " cm", rpe: "RPE " + v, kcal: v + " kcal", tempo: "Tempo " + v, level: "Resistance " + v })[k] ?? v).join(" \xB7 ");
  var totals = (e) => e.rows.map(getSummary).join("  /  ");
  function exerciseSummary(d, record = log(d), readOnly = false) {
    let list = Object.entries(record.records || {});
    return list.map(([id, e]) => '<article class="history"><div class="row"><b>' + esc(e.name) + "</b>" + (readOnly ? "" : btn("editlog:" + d + ":" + id, ic("note", 15) + " Edit", "link")) + "</div><p>" + esc(e.gear || kinds[e.kind][0]) + " \xB7 " + e.rows.length + " " + (e.rows.length === 1 ? "entry" : "entries") + "</p>" + e.rows.map((row, i) => '<p class="setLine"><b>' + (i + 1) + "</b> " + esc(getSummary(row)) + "</p>").join("") + (e.note ? "<p>" + esc(e.note) + "</p>" : "") + "</article>").join("");
  }
  function sessionLog(d) {
    if (d > today) return "";
    return '<section class="card logcard"><div class="row"><h2>Exercise log</h2>' + btn("add:" + d, ic("plus", 16) + "Add exercise", "soft") + "</div>" + exerciseSummary(d) + (d < launch ? btn("finish", "Edit session details", "link sub") : "") + "</section>";
  }
  function journal() {
    if (detailDate) return savedWorkout(detailDate);
    const { logs: entries, preview } = savedSource();
    const logs = Object.keys(entries).sort().reverse().filter((d) => {
      const r = entries[d];
      return hasRecord(r) || r.sleep || r.energy || r.soreness != null || r.pulse;
    });
    return (preview ? '<div class="card syncNotice">Showing the saved cloud log. Your pending edits are still on this device. ' + btn("sync", "Review edits", "link") + "</div>" : "") + intro("Training logbook", "Add exercises to any date from " + labelDate(first) + ". Open the day to record session duration, effort, location and notes.") + '<div class="row tools"><input type="search" id="find" placeholder="Search by exercise, date or note" aria-label="Search logbook">' + (preview ? "" : btn("custom", ic("plus", 16) + "Log exercise", "primary") + btn("csv", ic("save", 16) + "CSV", "soft")) + '</div><div class="review journal">' + logs.map((d) => {
      let r = entries[d];
      return '<section class="card"><div class="row">' + btn((hasRecord(r) ? "saved:" : "day:") + d, fmt(d, { day: "numeric", month: "short", year: "numeric" }) + " \xB7 " + actual(d).title + ic("arrow", 15), "link") + (preview ? "" : btn("add:" + d, ic("plus", 14) + "Add", "soft")) + "</div><p>" + [r.done ? "Complete" : "Open", r.started, r.location, r.time ? r.time + " min" : "", r.effort ? "Effort " + r.effort + "/10" : "", r.ready ? checkOptions.find((x) => x[0] === r.ready)?.[1] : "", r.sleep != null ? r.sleep + " h sleep" : "", r.energy ? "Energy " + r.energy + "/5" : "", r.soreness != null ? "Soreness " + r.soreness + "/10" : "", r.pulse ? r.pulse + " bpm resting" : "", r.notes].filter(Boolean).map(esc).join(" \xB7 ") + "</p>" + exerciseSummary(d, r, preview) + "</section>";
    }).join("") + '</div><p id="noresults" hidden>No matching entries.</p>';
  }
  function beginRecord(d, id, exercise) {
    logDate = d;
    idLog = id || "c" + Date.now();
    let existing = log(d).records?.[idLog];
    draft = existing ? structuredClone(existing) : { kind: exercise ? kindOf(exercise) : "lift", name: exercise?.name || "", gear: "", note: "", rows: [{}] };
    let canDate = !existing && !exercise;
    if (!existing && exercise?.run) draft.rows = [{ kmh: String(runSpeed) }];
    openModal(existing ? "Edit exercise" : "Log exercise", '<form id="record"><div class="fields"><label>Training date<input ' + (canDate ? "" : "readonly") + ' type="date" id="logdate" min="' + first + '" max="' + today + '" required value="' + d + '"></label><label>Category<select id="kind">' + Object.keys(kinds).map((k) => '<option value="' + k + '" ' + (draft.kind === k ? "selected" : "") + ">" + kinds[k][0] + "</option>").join("") + '</select></label></div><label>Exercise<input id="liftname" required maxlength="100" placeholder="e.g. Goblet squat" list="names" value="' + esc(draft.name) + '"></label><datalist id="names">' + Array.from(new Set(Object.values(db.logs).flatMap((x) => Object.values(x.records || {}).map((y) => y.name)))).map((n2) => '<option value="' + esc(n2) + '"></option>').join("") + '</datalist><div id="prior"></div><label class="equipment">Equipment or variation<input id="gear" maxlength="120" placeholder="e.g. 15 kg per hand, neutral grip" value="' + esc(draft.gear) + '"></label>' + (exercise ? '<p class="prescription">Plan \xB7 ' + exercise.dose + (exercise.rest ? " \xB7 " + exercise.rest + " s rest" : "") + "</p>" : "") + '<div class="stopBar"><b id="stopwatch">Rest</b>' + [...new Set([45, 60, 90, 120, exercise?.rest].filter(Boolean))].sort((a, b) => a - b).map((t) => btn("clock:" + t, t + "s", "tiny")).join("") + btn("stopRest", "Clear", "link") + '</div><div id="sets"></div><div class="row">' + btn("addset", ic("plus", 14) + (exercise?.run ? "Add interval" : "Add set"), "soft") + btn("duplicate", exercise?.run ? "Copy interval" : "Copy last set", "link") + '</div><label class="equipment">Exercise notes<textarea id="exnote" maxlength="800" rows="2" placeholder="Form, range, substitutions or discomfort">' + esc(draft.note) + '</textarea></label><div class="savebar"><button class="primary wide">Save exercise</button></div>' + (existing ? btn("deleteRec", "Remove exercise", "link sub") : "") + "</form>");
    setRows();
    previous();
    const f = $("#record");
    if (exercise) {
      let conf = document.createElement("details");
      conf.innerHTML = "<summary>Change exercise or equipment</summary>";
      f.prepend(conf);
      conf.append(f.querySelector(".fields"), $("#liftname").parentNode, f.querySelector(".equipment"));
      let t = document.createElement("h3");
      t.textContent = draft.name;
      f.prepend(t);
    }
    let n = $("#exnote").parentNode, notes = document.createElement("details");
    notes.innerHTML = "<summary>Notes</summary>";
    n.before(notes);
    notes.append(n);
    $("#sets").querySelector("input")?.focus({ preventScroll: true });
    if (!exercise && !existing) $("#liftname").focus();
  }
  function previous() {
    const query = $("#liftname").value.trim().toLowerCase();
    let d = $("#logdate").value, old = Object.keys(db.logs).filter((x) => x < d).sort().reverse().flatMap((x) => Object.values(log(x).records || {}).map((y) => [x, y])).find(([x, y]) => y.name.toLowerCase() === query);
    $("#prior").innerHTML = old ? "<p>Last time \xB7 " + fmt(old[0]) + "<br>" + esc(totals(old[1])) + "</p>" + btn("reuse", "Use previous set", "link") : "";
    prevSet = old?.[1];
  }
  function setRows() {
    let r = draft;
    const treadmill = r.kind === "cardio" && /treadmill/i.test(r.name);
    const inputs = treadmill ? ["min", "kmh", "km", "grade", "bpm", "kcal", "level", "rpm"] : kinds[r.kind][1];
    $("#sets").innerHTML = r.rows.map((row, i) => '<div class="setbox"><div class="row"><b>' + (r.kind === "cardio" || r.kind === "speed" ? "Interval " : "Set ") + (i + 1) + "</b>" + (r.rows.length > 1 ? icon("remset:" + i, "close", "Remove set " + (i + 1)) : "") + '</div><div class="setgrid">' + [...inputs, "rpe", "side", "type", "note"].map((k) => {
      let choices = k === "side" ? ["Both", "Left", "Right", "Each side"] : k === "type" ? ["Working", "Warm-up", "Drop", "Back-off", "Test", "Recovery"] : null;
      let isText = ["tempo", "note", "level"].includes(k);
      let attr = 'data-idx="' + i + '" data-key="' + k + '"';
      return '<label class="f' + k + '">' + labels[k] + (choices ? "<select " + attr + ">" + options(choices, row[k]) + "</select>" : "<input " + attr + (isText ? ' maxlength="160"' : ' type="number" inputmode="decimal" min="0" max="' + (k === "rpe" ? 10 : 1e6) + '" step="any"') + ' value="' + esc(row[k]) + '" placeholder="\u2014">') + "</label>";
    }).join("") + "</div></div>").join("");
    for (const box of document.querySelectorAll(".setbox")) {
      let more = document.createElement("details");
      more.innerHTML = '<summary>Details</summary><div class="setgrid"></div>';
      let g = box.querySelector(".setgrid");
      g.after(more);
      more.querySelector("div").append(...[...g.children].slice(r.kind === "lift" ? 3 : 2));
      g.classList.add("quick");
      if (r.kind === "lift") g.classList.add("liftQuick");
    }
  }
  function saveEntry() {
    let d = $("#logdate").value;
    let rec = { kind: draft.kind, name: $("#liftname").value.trim(), gear: $("#gear").value.trim(), note: $("#exnote").value.trim(), rows: draft.rows.map((x) => Object.fromEntries(Object.entries(x).filter(([k, v]) => v !== "" && [...kinds[draft.kind][1], "rpe", "side", "type", "note"].includes(k)))).filter((x) => Object.keys(x).some((k) => !["side", "type"].includes(k))) };
    if (rec.kind === "cardio" && /treadmill/i.test(rec.name) && rec.rows.some((x) => x.kmh != null && !(Number(x.min) > 0))) {
      alert("Log the minutes run for each interval. Use 3.5 for three minutes and thirty seconds.");
      return;
    }
    if (!rec.name || !rec.rows.length) {
      alert("Enter the exercise name and at least one result or set note. Empty sets are skipped.");
      return;
    }
    const l = edit(d);
    (l.records ??= {})[idLog] = rec;
    if (idLog[0] === "p") {
      (l.items ??= {})[idLog.slice(1)] = { done: true, result: rec.rows.length + " logged \xB7 " + getSummary(rec.rows.at(-1)).slice(0, 105) };
    }
    store();
    close();
    if (page === "journal" && detailDate === d) render();
    else if (page !== "home" || day !== d) go("journal");
    else render();
    celebrate();
    toast("\u2713 Logged \xB7 " + rec.rows.length + (rec.rows.length === 1 ? " set" : " sets"));
  }
  function exportCSV() {
    const out = [["Date", "Session", "Complete", "Start", "Gym", "Minutes", "Session effort", "Readiness", "Sleep hours", "Energy", "Soreness", "Resting HR", "Session notes", "Exercise", "Category", "Equipment", "Exercise notes", "Set", ...Object.values(labels)]];
    for (let d of Object.keys(db.logs).sort()) {
      const r = log(d), base = [d, actual(d).title, !!r.done, r.started, r.location, r.time, r.effort, r.ready, r.sleep, r.energy, r.soreness, r.pulse, r.notes];
      const data = Object.values(r.records || {});
      if (!data.length) out.push([...base, ...Array(out[0].length - base.length).fill("")]);
      for (let e of data) e.rows.forEach((row, i) => out.push([...base, e.name, e.kind, e.gear, e.note, i + 1, ...keys.map((k) => row[k])]));
    }
    let a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\uFEFF" + out.map((row) => row.map((v) => {
      let x = String(v ?? "");
      if (/^[=+@\-\t\r]/.test(x)) x = "'" + x;
      return '"' + x.replaceAll('"', '""') + '"';
    }).join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" }));
    a.download = "Kinetic-sets-" + today + ".csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 6e3);
  }
  function restoreExtra(db2, src) {
    db2.color = Number.isInteger(src.color) && palette[src.color] ? src.color : 0;
    for (let [d, r] of Object.entries(src.logs)) {
      let target = db2.logs[d];
      target.started = String(r.started || "").slice(0, 5);
      target.location = String(r.location || "").slice(0, 100);
      for (let k of ["sleep", "soreness", "energy", "pulse"]) if (Number.isFinite(r[k])) target[k] = r[k];
      target.records = {};
      for (let [id, e] of Object.entries(r.records || {})) {
        if (!/^(p\d+-\d+|c[0-9p-]+)$/.test(id) || !Object.hasOwn(kinds, e.kind) || !Array.isArray(e.rows) || !e.rows.length) throw Error();
        target.records[id] = { name: String(e.name).slice(0, 100), gear: String(e.gear || "").slice(0, 120), note: String(e.note || "").slice(0, 800), kind: e.kind, rows: e.rows.map((r2) => Object.fromEntries(Object.entries(r2).filter(([k]) => keys.includes(k)).map(([k, v]) => [k, String(v).slice(0, 160)]))) };
      }
    }
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (!b) return;
    const [a, v, x] = b.dataset.go.split(":");
    switch (a) {
      case "repeatSet":
      case "undoSet": {
        const r = edit(day), rec = r.records?.["p" + v];
        if (!rec?.rows?.length || day > today || paused(day) || r.done) return;
        if (a === "repeatSet") rec.rows.push({ ...rec.rows.at(-1) });
        else if (rec.rows.length > 1) rec.rows.pop();
        const count = rec.rows.length;
        (r.items ??= {})[v] = { done: true, result: count + " logged \xB7 " + getSummary(rec.rows.at(-1)).slice(0, 105) };
        store();
        render();
        toast(count + (count === 1 ? " entry saved" : " entries saved"));
        if (a === "repeatSet") celebrate();
        break;
      }
      case "custom":
        beginRecord(page === "journal" && detailDate && detailDate <= today ? detailDate : page === "home" && day <= today ? day : today);
        break;
      case "add":
        beginRecord(v);
        break;
      case "editlog":
        beginRecord(v, x);
        break;
      case "record": {
        const [i, j] = v.split("-");
        beginRecord(day, "p" + v, actual(day).blocks[i].items[j]);
        break;
      }
      case "reuse":
        if (prevSet?.kind === draft.kind) {
          draft.rows[draft.rows.length - 1] = { ...prevSet.rows.at(-1) };
          setRows();
        } else toast("Choose the matching category first");
        break;
      case "addset":
      case "duplicate":
        draft.rows.push(a === "duplicate" ? { ...draft.rows.at(-1) } : draft.kind === "cardio" && /treadmill/i.test(draft.name) ? { kmh: draft.rows.at(-1)?.kmh || String(runSpeed) } : {});
        setRows();
        $("#sets").lastElementChild.scrollIntoView({ block: "nearest" });
        break;
      case "remset":
        draft.rows.splice(+v, 1);
        setRows();
        break;
      case "deleteRec":
        if (confirm("Remove this exercise and its entries?")) {
          let l = edit(logDate);
          delete l.records[idLog];
          if (idLog.startsWith("p") && l.items) delete l.items[idLog.slice(1)];
          store();
          close();
          render();
        }
        break;
      case "csv":
        exportCSV();
        break;
      case "well":
        openModal("Recovery check-in", "<p>" + labelDate(today) + '</p><form id="wellness"><div class="fields">' + wellFields(log(today)) + '</div><button class="primary wide">Save check-in</button></form>');
        break;
      case "accent":
        db.color = +v;
        store();
        render();
        $(".swatches").outerHTML = swatches().slice(swatches().indexOf("<div"));
        break;
    }
  });
  document.addEventListener("input", (e) => {
    let el = e.target;
    if (el.dataset.key) draft.rows[+el.dataset.idx][el.dataset.key] = el.value;
    if (el.id === "find") {
      let q = el.value.trim().toLowerCase(), count = 0;
      document.querySelectorAll(".journal section").forEach((a) => {
        a.hidden = !a.textContent.toLowerCase().includes(q);
        if (!a.hidden) count++;
      });
      $("#noresults").hidden = !!count;
    }
    if (el.id === "liftname" || el.id === "logdate") previous();
  });
  document.addEventListener("change", (e) => {
    if (e.target.dataset.key) draft.rows[+e.target.dataset.idx][e.target.dataset.key] = e.target.value;
    if (e.target.id === "kind") {
      draft.kind = e.target.value;
      setRows();
    }
  });
  document.addEventListener("submit", (e) => {
    if (e.target.id === "record") {
      e.preventDefault();
      saveEntry();
    }
    if (e.target.id === "wellness") {
      e.preventDefault();
      for (const [k, v] of new FormData(e.target)) edit(today)[k] = v === "" ? null : +v;
      store();
      close();
      render();
      toast("Recovery check-in saved");
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible" || $("#modal").open) return;
    let next = getToday();
    if (next !== today && next >= launch) {
      if (day === today && !db.active) day = next;
      if (foodDate === today) foodDate = next;
      today = next;
      render();
    }
  });
  function celebrate() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let sparkle = document.createElement("div");
    sparkle.className = "spark";
    sparkle.innerHTML = ic("tick", 35);
    document.body.append(sparkle);
    for (let i = 0; i < 15; i++) {
      const p = document.createElement("i");
      sparkle.append(p);
      const a = 2 * Math.PI * i / 15, rad = 58 + Math.random() * 65;
      p.animate([{ opacity: 0, transform: "translate(0,0)" }, { opacity: 1, offset: 0.26 }, { opacity: 0, transform: "translate(" + Math.cos(a) * rad + "px," + Math.sin(a) * rad + "px) rotate(270deg)" }], { duration: 680, easing: "cubic-bezier(.17,.68,.32,1)" });
    }
    setTimeout(() => sparkle.remove(), 900);
  }
  document.addEventListener("click", (e) => {
    let a = e.target.closest("[data-go]")?.dataset.go;
    if (a === "logout") window.cloud.logout();
    if (a === "sync") window.cloud.sync();
  });
  window.mountTraining = (state) => {
    db = state || init();
    startCalendar(db, today);
    if (linkedDate()) {
      detailDate = linkedDate();
      page = "journal";
    } else if (location.hash === "#food") page = "food";
    else if (location.hash === "#workout") page = "home";
    else if (["#plan", "#focus"].includes(location.hash)) page = "guide";
    document.body.classList.remove("locked");
    $("#login").hidden = true;
    render();
  };
  var focusWeek = null;
  var wStart = (i) => add(launch, 7 * i);
  var spanDates = (x, y) => fmt(x, x.slice(0, 4) !== y.slice(0, 4) ? { day: "numeric", month: "short", year: "numeric" } : { day: "numeric", month: "short" }) + " \u2013 " + fmt(y, { day: "numeric", month: "short", year: "numeric" });
  var reviewKeys = ["left", "right", "bend", "reach"];
  var testLabels = ["Left ankle", "Right ankle", "Floor gap", "Overhead gap"];
  var dueDate = (d) => {
    for (let i = 0; i < 35; i++) {
      const x = add(d, i), week2 = trainingWeek(x);
      if (slotFor(x) === 4 && (week2 === 0 || week2 % 2 === 1) && !reviewKeys.every((k) => Number.isFinite(db.measures?.[x]?.[k]))) return x;
    }
    return add(d, 14);
  };
  var weekIntensity = (d) => blockIndex(d) === 0 ? ["", "hard", "hard", "steady", "light"][phase(d)] : ["", "base", "steady", "hard", "light"][phase(d)];
  function roadmap() {
    const at = Math.max(0, trainingWeek(today)), w = focusWeek ?? at;
    const from = w < 20 ? 0 : 20 + 16 * Math.floor((w - 20) / 16);
    const weeks = from ? 16 : 20;
    const title = from ? "Next 16 weeks" : "20-week plan";
    const period = spanDates(wStart(from), add(wStart(from + weeks), -1));
    const panel = Array.from({ length: weeks / 4 }, (_, b) => {
      const index = from + b * 4, d = wStart(index);
      return '<div class="period"><div class="trackName"><i>' + String(index / 4 + 1).padStart(2, "0") + "</i><div><b>" + track(d)[0] + "</b><small>" + fmt(d) + " \u2013 " + fmt(add(d, 27)) + '</small></div></div><div class="phaseCells">' + Array.from({ length: 4 }, (_2, m) => {
        const i = index + m, s = wStart(i), nm = phaseNames(s)[m + 1];
        return btn("preview:" + i, "<small>" + (i === at ? "<i></i>" : "") + "W" + (i + 1) + "</small><b>" + nm + "</b>", "phaseCell " + weekIntensity(s), 'aria-label="Week ' + (i + 1) + " " + nm + ", " + fmt(s) + '" aria-pressed="' + (i === w) + '" title="' + fmt(s) + " \u2013 " + fmt(add(s, 6)) + '"');
      }).join("") + "</div></div>";
    }).join("");
    return '<section id="roadmap"><div class="card blockMap"><div class="row mapHead"><div><h2>' + title + "</h2><p>" + period + "</p></div>" + btn("preview:" + at, ic("cal", 14) + "This week", "soft") + '</div><div class="periods">' + panel + '</div><p class="legend"><span><i></i>Current week</span>Choose a week to see its sessions.</p></div>' + weekDetails(w) + "</section>";
  }
  function weekDetails(w) {
    const d = wStart(w), k = phase(d), names = phaseNames(d);
    const complete = Array.from({ length: 7 }, (_, i) => add(d, i)).filter((x) => done(x) && gymDay(x)).length;
    const rows = Array.from({ length: 7 }, (_, i) => {
      const x = add(d, i), p = actual(x), sets = p.blocks[1]?.items || [];
      const details = override(x).rest ? stepLabel(x) : [sets[1]?.name + " \xB7 " + sets[1]?.dose, sets[1]?.name + " \xB7 " + sets[1]?.dose, sets[2]?.name + " \xB7 " + sets[2]?.dose, p.variant ? "Variation " + p.variant + " \xB7 " + sets[4]?.name : "", "Animal Flow \xB7 " + p.flowLabel, p.run ? p.run.short + " \xB7 " + runSpeed + " km/h" : "Easy walk", p.run?.short || "Walk", "Hip thrust \xB7 " + sets[1]?.dose][slotFor(x)];
      return btn("day:" + x, '<span class="roadDate">' + fmt(x, { weekday: "short" }) + "<b>" + fmt(x, { day: "numeric" }) + '</b></span><span class="roadName"><b>' + p.title + "</b><small>" + details + '</small></span><span class="roadLevel ' + p.level + '">' + (done(x) ? "Done" : paused(x) ? "On hold" : p.level) + "</span>" + ic("right", 14), "roadDay" + (x === today ? " nowDay" : ""));
    }).join("");
    return '<section class="card weekPanel" id="weekPanel" aria-live="polite"><div class="row"><div class="eyebrow accent">Week ' + (w + 1) + " \xB7 " + names[k] + "</div><small>" + complete + "/6 done</small></div><h2>" + spanDates(d, add(d, 6)) + "</h2><p>" + dayTip(d) + '</p><div class="weekRows">' + rows + '</div><div class="trackNote"><b>' + track(d)[0] + "</b><p>" + track(d)[2] + "</p></div></section>";
  }
  function focusCalendar() {
    const stop = add(launch, 38);
    const notes = ["Keep loads steady for the new fourth set on incline presses and pulldowns and the third set on Romanian deadlifts.", "Keep the load steady. Add the extra split squat set only if both sides stay controlled.", "Keep the movement quality and ease back on volume.", "One easy set per movement. Keep runs short and wrists unloaded.", "Start supported reverse lunges and rebuild range.", "Add one step-up rep per side if steady. Keep Sunday easy."];
    const t = Array.from({ length: 6 }, (_, i) => {
      const from = wStart(i), to = i === 5 ? stop : add(from, 6);
      const days = Array.from({ length: diff(to, from) + 1 }, (_2, j) => {
        const d = add(from, j), p = actual(d), slot = slotFor(d), checked = !!savedSource().logs[d]?.done;
        const info = checked ? "Completed" + (savedSource().logs[d]?.time ? " \xB7 " + esc(savedSource().logs[d].time) + " min" : "") : slot === 3 ? (p.variant === "A" ? p.pressA : "Machine press") + " \xB7 " + p.workSets + " sets" : slot === 7 ? "Glutes & hamstrings" : slot === 4 ? p.flowLabel : slot === 5 ? p.run ? p.run.short + (p.coreLoad ? " + core" : "") : "Walk only" : slot === 2 ? p.legSets + " sets" + (p.optional ? " max" : "") : slot === 6 ? override(d).rest ? stepLabel(d) : p.run?.short || "Walk" : (slot === 0 ? "Incline press" : "Pulldown") + " \xB7 " + p.blocks[1].items[1].dose;
        return btn(
          "day:" + d,
          "<small>" + fmt(d, { weekday: "short", day: "numeric", month: "short" }) + (checked ? " \u2713" : "") + "</small><b>" + p.short + "</b><span>" + info + "</span>",
          "focusCell " + (slot === 2 || slot === 7 ? "legs " : slot === 4 ? "flow " : "") + (d === today ? "current" : "")
        );
      }).join("");
      return '<article class="focusWeek"><div class="row"><b>W' + (i + 1) + " \xB7 " + phaseNames(from)[phase(from)] + "</b><small>" + fmt(from) + " \u2013 " + fmt(to) + "</small></div><p>" + notes[i] + '</p><div class="focusDays">' + days + "</div></article>";
    }).join("");
    return '<section class="card lowerFocus"><div class="eyebrow accent">Athletic build \xB7 ' + spanDates(launch, stop) + "</div><h2>Strength, flow & running</h2><p>Open a date for exercises and targets. On hard weeks, focus on upper chest, back width and leg strength. After shoulders, take a mobility and Animal Flow day. Then combine Push and core with a flat treadmill run at " + runSpeed + " km/h. Walk 90 seconds between intervals. Repeat the last comfortable dose if recovery is slow.</p>" + t + "</section>";
  }
  function focusLink() {
    return btn("focus", ic("cal", 16) + "Training plan \xB7 through " + fmt(add(launch, 38)) + ic("arrow", 14), "focusLink");
  }
  function pressHistory(p) {
    const logs = savedSource().logs, target = p.blocks[1].items[1].name;
    const days = Object.keys(logs).filter((d) => d < day && slotFor(d) === 3).sort().reverse();
    const sameLift = days.find((d) => logs[d]?.records?.["p1-1"]?.name === target);
    const prior = sameLift || (p.variant === "A" && trainingWeek(day) === 1 ? launch : null);
    const rec = logs[prior]?.records?.["p1-1"];
    const rows = rec?.rows?.filter((r) => r.type !== "Warm-up" && Number(r.reps) > 0 && Number(r.kg) > 0);
    if (!rows?.length) return "";
    const last = rows.at(-1), uniform = rows.every((r) => +r.kg === +last.kg && +r.reps === +last.reps);
    const text = (uniform ? rows.length + " \xD7 " : "Last set \xB7 ") + Number(last.reps) + " reps at " + Number(last.kg) + " kg";
    const reminder = sameLift ? "Compare only the same equipment and range of motion." : "Use this weight as a reference only if you used dumbbells and recorded kg per hand. Landmine loads use a different scale.";
    return '<div class="runCue"><b>Previous press \xB7 ' + fmt(prior) + "</b><p>" + esc(rec.name) + " \xB7 " + text + "</p><small>" + reminder + " Log how many clean reps you could still do in \u201CReps left\u201D.</small></div>";
  }
  function focusTarget(p, d, logs, selected2) {
    const lift = selected2 || p.blocks[1]?.items.find((m) => m.tag?.startsWith("Focus lift"));
    if (!lift) return "";
    const limit = Number(lift.dose.match(/–(\d+)/)?.[1]);
    const sessions = [];
    for (const x of Object.keys(logs).sort().reverse()) {
      if (x >= d || diff(d, x) > 42 || !logs[x]?.done) continue;
      const prev = Object.values(logs[x].records || {}).find((m) => m.kind === "lift" && m.name === lift.name);
      if (!prev) continue;
      const rows = prev.rows.filter((r) => !r.type || r.type === "Working");
      sessions.push({ rows, x, gear: prev.gear || "" });
      if (sessions.length === 2) break;
    }
    const last = sessions[0], weight = Number(last?.rows[0]?.kg);
    const rir = (r) => r.rir != null && String(r.rir).trim() !== "" && Number.isFinite(+r.rir);
    const earned = sessions.length === 2 && weight > 0 && sessions.every((s) => s.gear === last.gear && s.rows.length === lift.sets && s.rows.every((r) => +r.kg === weight && +r.reps >= limit && rir(r) && +r.rir >= 2));
    let cue = "Use a familiar load. Keep two clean reps left. Skip the extra set if form slips.";
    if (last?.rows.some((r) => rir(r) && +r.rir < 2)) cue = "You finished a recent set close to your limit. Start lighter and skip the extra set if needed.";
    else if (earned && lift.name === "Low-incline dumbbell press") cue = "Two sessions at the top of the range. Try the smallest increase within 2.5\u20135% per hand. If the jump is larger, keep the weight. Leave two reps left.";
    else if (earned) cue = "Two sessions at the top of the range. If the equipment, range and form match, try the smallest increase. Keep two reps left.";
    else if (last && last.rows.length === lift.sets && last.rows.every((r) => +r.reps > 0 && rir(r) && +r.rir >= 2) && last.rows.some((r) => +r.reps < limit)) cue = "If the same load feels comfortable, add one rep to one set within the range. Leave two reps in reserve.";
    const info = last && last.rows.length ? "Last time \xB7 " + fmt(last.x) + " \xB7 " + last.rows.length + " working sets. " : "";
    return '<div class="runCue"><b>' + lift.name + " \xB7 " + lift.dose + "</b><p>" + info + cue + "</p><small>Log weight, reps and reps left. Record dumbbells per hand.</small></div>";
  }
  function movementNotes(p, e, id) {
    if (p.variant && id === "1-1") return pressHistory(p) + (day >= "2026-12-30" && p.level !== "Easy" ? "<p>After two sessions at the top of the range with two reps left, try the smallest load increase. Keep sets unchanged.</p>" : "");
    if (day >= "2026-12-30" && p.level !== "Easy" && e.name === "Low-incline dumbbell press" && !e.tag) return focusTarget(p, day, savedSource().logs, e);
    if (e.tag?.startsWith("Focus lift")) return focusTarget(p, day, savedSource().logs);
    if (p.legSets && id === "1-3") return "<p>Match sides. Count both legs as one set.</p>";
    if (p.flowLabel && id === "3-0") return "<p>Use seated hip mobility if your wrists or shoulders are sore.</p>";
    return "";
  }
  function rangeCheck() {
    const next = dueDate(today);
    const readings = reviewKeys.map((k, i) => {
      const v = values(k), now = v.at(-1)?.[1], delta = v.length > 1 ? Math.round((now - v[0][1]) * 10) / 10 : null;
      return "<div><small>" + testLabels[i] + "</small><strong>" + (now == null ? "\u2014" : now) + " <small>cm</small></strong><small>" + (delta === null ? now == null ? "No reading" : "Baseline" : (delta > 0 ? "+" : "") + delta + " cm since first") + "</small></div>";
    }).join("");
    return '<section class="card mobilityLog"><div class="row"><div><div class="eyebrow accent">Flow check \xB7 ' + fmt(next) + "</div><h2>Mobility progress</h2></div>" + btn("range:" + today, ic("plus", 15) + "Log range", "soft") + '</div><div class="rangeGrid">' + readings + "</div><p>Check after the same easy warm-up on your first flow day and in weeks 2, 4, 6 and so on. Look for longer ankle reach and smaller floor and overhead gaps. Keep the effort comfortable.</p></section>";
  }
  function rangeForm(d) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || d > today || d < launch) return;
    const rec = db.measures[d] || {};
    openModal("Mobility check", "<p>" + labelDate(d) + ' \xB7 Centimetres</p><form id="rangeForm" data-date="' + d + '"><p>Measure after warming up. Stop before discomfort.</p><div class="rangeFormRows">' + reviewKeys.map((k, i) => "<div>" + field(k, testLabels[i] + " (cm)", rec[k], 0, 300) + "<small>" + metrics[k][2] + "</small></div>").join("") + '</div><div class="savebar"><button class="primary wide">Save readings</button></div></form>');
  }
  document.addEventListener("submit", (e) => {
    if (e.target.id !== "rangeForm") return;
    e.preventDefault();
    const d = e.target.dataset.date;
    const f = new FormData(e.target), changes = {};
    for (const k of reviewKeys) {
      const v = f.get(k);
      if (v !== "" && v != null && Number.isFinite(+v) && +v >= 0 && +v <= 300) changes[k] = +v;
    }
    if (!Object.keys(changes).length) {
      alert("Enter a reading to save.");
      return;
    }
    db.measures[d] = { ...db.measures[d], ...changes };
    selected = Object.keys(changes)[0];
    close();
    store();
    render();
    toast("Mobility saved \xB7 " + fmt(d));
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (!b) return;
    const [a, v] = b.dataset.go.split(":");
    if (a === "range") rangeForm(v);
    if (a === "road") {
      focusWeek = Math.max(0, trainingWeek(v));
      go("guide");
    }
    if (a === "preview" && /^\d+$/.test(v)) {
      focusWeek = Number(v);
      const map = $("#roadmap");
      if (!map.querySelector('.phaseCell[data-go="preview:' + v + '"]')) map.outerHTML = roadmap();
      else {
        map.querySelectorAll(".phaseCell").forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.go === "preview:" + v)));
        $("#weekPanel").outerHTML = weekDetails(focusWeek);
      }
      if (matchMedia("(max-width:1000px)").matches) $("#weekPanel").scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth" });
    }
  });
  window.canApplyCloud = () => !$("#modal").open && !document.activeElement?.matches("input,select,textarea") && ![...document.querySelectorAll("#app form.foodForm input,#find")].some((el) => el.value !== "");
  window.applyCloud = (state) => {
    const oldDay = db.active?.day;
    db = state;
    startCalendar(db, today);
    if (oldDay !== state.active?.day) restUntil = 0;
    render();
  };
  var foodDate = today;
  var nutrition = () => db.nutrition || { target: null, maintenance: null, goal: null, stepGoal: null, days: {} };
  function ensureNutrition() {
    return db.nutrition ??= nutrition();
  }
  var foodDay = (d) => nutrition().days[d] || { items: [], target: nutrition().target, complete: false };
  var totalKcal = (d) => Math.round(foodDay(d).items.reduce((a, row) => a + row.kcal, 0) * 100) / 100;
  var showNum = (v) => v.toLocaleString("en-US", { maximumFractionDigits: 2 });
  var meanOf = (arr) => arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : null;
  var inBounds = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;
  function restoreFood(src, validDate) {
    if (src == null) return nutrition();
    const out = { days: {} };
    for (const k of ["target", "maintenance", "goal", "stepGoal"]) {
      const v = src[k];
      if (v == null) {
        out[k] = null;
        continue;
      }
      if (!inBounds(v, 1, k === "goal" ? 1e3 : k === "stepGoal" ? 2e5 : 5e4)) throw Error("Invalid target");
      out[k] = v;
    }
    if (!src.days || typeof src.days !== "object" || Array.isArray(src.days)) throw Error("Invalid days");
    for (const [d, day2] of Object.entries(src.days)) {
      if (!validDate(d) || !Array.isArray(day2.items) || day2.target != null && !inBounds(day2.target, 1, 5e4) || typeof day2.complete !== "boolean") throw Error("Invalid food day");
      const items = day2.items.map(({ name, grams, kcal }) => {
        if (typeof name !== "string" || !name.trim() || name.length > 100 || !inBounds(grams, 0.01, 1e5) || !inBounds(kcal, 0, 1e5)) throw Error("Invalid food");
        return { name: name.trim(), grams, kcal };
      });
      out.days[d] = { items, target: day2.target, complete: day2.complete && items.length > 0 };
    }
    return out;
  }
  function foodProgress(d) {
    const value = totalKcal(d), target = foodDay(d).target, delta = Math.round((target - value) * 100) / 100;
    if (!target) return '<div class="kProgress row"><strong>' + showNum(value) + " kcal</strong>" + btn("goals", "Set target", "link") + "</div>";
    return '<div class="kProgress" aria-live="polite"><div class="row"><strong>' + showNum(value) + " <small>/ " + showNum(target) + ' kcal</small></strong><b class="' + (delta < 0 ? "surplus" : "") + '">' + showNum(Math.abs(delta)) + (delta < 0 ? " over" : " left") + '</b></div><div class="track"><i class="' + (delta < 0 ? "over" : "") + '" style="width:' + Math.min(value / target * 100, 100) + '%"></i></div></div>';
  }
  function foodStrip() {
    return '<section class="card foodStrip">' + btn("food", ic("fork", 20) + "Food log " + ic("right", 15), "foodTitle") + foodProgress(today) + btn("quickFood", ic("plus", 16) + "Add food", "primary") + "</section>";
  }
  function recentFoods() {
    const seen = /* @__PURE__ */ new Set(), rows = [];
    for (const date2 of Object.keys(nutrition().days).sort().reverse()) {
      for (const entry of [...foodDay(date2).items].reverse()) {
        const key = entry.name.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        rows.push(entry);
        if (rows.length === 5) return rows;
      }
    }
    return rows;
  }
  function foodForm(d, index = -1) {
    const item = foodDay(d).items[index], recent = recentFoods();
    const recentUI = !item && recent.length ? '<div class="foodRecent"><small>Reuse</small>' + recent.map((r, i) => btn("prefillFood:" + i, esc(r.name), "recentChip", 'title="' + esc(r.name) + " \xB7 " + r.grams + " g \xB7 " + r.kcal + ' kcal"')).join("") + "</div>" : "";
    return '<form class="foodForm" data-date="' + d + '" data-index="' + index + '" autocomplete="off"><label class="itemLabel">Food item<input name="item" placeholder="e.g. Cooked rice" value="' + esc(item?.name) + '" required maxlength="100" pattern=".*[^\\s].*" enterkeyhint="next"></label><label>Grams<input name="grams" value="' + esc(item?.grams) + '" type="number" min="0.01" max="100000" step="0.01" inputmode="decimal" required placeholder="g" enterkeyhint="next"></label><label>Calories<input name="kcal" value="' + esc(item?.kcal) + '" type="number" min="0" max="100000" step="0.01" inputmode="decimal" required placeholder="kcal" enterkeyhint="done"></label><button type="submit" class="primary">' + ic(item ? "tick" : "plus", 16) + (item ? "Save changes" : "Add food") + "</button></form>" + recentUI;
  }
  function foodList(d) {
    const { items, complete } = foodDay(d);
    const controls = items.length ? btn("completeFood", ic("tick", 15) + (complete ? "Day complete \xB7 Reopen" : "Mark day complete"), complete ? "link" : "soft", 'aria-pressed="' + complete + '"') : "";
    return '<section class="card foods"><div class="row"><h2>Food entries</h2><small>' + items.length + (items.length === 1 ? " item" : " items") + "</small></div>" + (items.length ? '<div class="foodLine headerLine"><span>Item</span><span>Grams</span><span>kcal</span><span></span></div>' + items.map((x, i) => '<div class="foodLine"><b>' + esc(x.name) + "</b><span>" + showNum(x.grams) + "</span><strong>" + showNum(x.kcal) + "</strong><div>" + icon("editFood:" + i, "note", "Edit " + esc(x.name)) + icon("deleteFood:" + i, "bin", "Remove " + esc(x.name)) + "</div></div>").join("") + '<div class="row foodComplete"><small>Mark the day complete after your last meal to include it in your averages.</small>' + controls + "</div>" : '<div class="foodEmpty">' + ic("fork", 24) + "<p>No food logged for " + (d === today ? "today" : fmt(d)) + ".</p></div>") + "</section>";
  }
  function foodWeek(d) {
    const dates = Array.from({ length: 7 }, (_, i) => add(d, i - 6));
    const finished = dates.filter((x) => foodDay(x).complete);
    const mean = meanOf(finished.map(totalKcal));
    const high = Math.max(1, ...dates.map((x) => Math.max(totalKcal(x), foodDay(x).target)));
    return '<section class="card"><div class="row"><h2>Seven days</h2><small>' + fmt(dates[0]) + " \u2013 " + fmt(d) + '</small></div><div class="kWeek">' + dates.map((x) => {
      const day2 = foodDay(x), k = totalKcal(x);
      return btn("foodDate:" + x, "<small>" + (day2.items.length ? Math.round(k) : "\u2014") + '</small><span><i style="height:' + Math.min(100, k / high * 100) + '%"></i><em style="bottom:' + Math.min(99, day2.target / high * 100) + '%"></em></span><small>' + fmt(x, { weekday: "short" }) + "</small>", (day2.complete ? "full " : "") + (x === d ? "picked" : ""), 'aria-label="' + fmt(x) + " \xB7 " + (day2.items.length ? showNum(k) + " kcal" : "No entries") + '" ' + (x < first ? "disabled" : ""));
    }).join("") + '</div><div class="row kLegend"><small>Average \xB7 ' + finished.length + " complete " + (finished.length === 1 ? "day" : "days") + "</small><b>" + (mean === null ? "\u2014" : showNum(Math.round(mean)) + " kcal") + "</b></div></section>";
  }
  function maintenanceReview() {
    const end = foodDay(today).complete ? today : add(today, -1);
    const dates = Array.from({ length: 14 }, (_, i) => add(end, i - 13)), complete = dates.filter((d) => foodDay(d).complete);
    const weights = (ds) => ds.map((d) => db.measures[d]?.weight).filter((v) => Number.isFinite(v) && v > 0);
    const a = weights(dates.slice(0, 7)), b = weights(dates.slice(7));
    const enough = a.length >= 4 && b.length >= 4, delta = enough ? meanOf(b) - meanOf(a) : null;
    const avg = meanOf(complete.map(totalKcal));
    const steady = enough && Math.abs(delta) <= 0.200000001 && complete.length === 14;
    let detail = "Use 14 complete food days and at least four morning weights each week. Compare weekly averages under similar conditions.";
    if (enough && complete.length === 14) detail = steady ? "Your two weekly averages are within 0.2 kg. Your average intake is a rough maintenance estimate at this activity level." : "Your weekly weight averages are changing. Keep tracking before revising maintenance.";
    return '<section class="card reviewK"><div class="row"><h2>14-day review</h2>' + btn("measure", ic("plus", 15) + "Weight", "link") + "</div><p>" + fmt(dates[0]) + " \u2013 " + fmt(end) + " \xB7 " + complete.length + ' / 14 days complete</p><div class="row rule"><span>Average intake</span><b>' + (avg === null ? "\u2014" : showNum(Math.round(avg)) + " kcal") + '</b></div><div class="row rule"><span>' + (enough ? "Weekly weight change" : "Weigh-ins by week") + "</span><b>" + (enough ? (delta > 0 ? "+" : "") + delta.toFixed(2) + " kg" : a.length + " / 7 \xB7 " + b.length + " / 7") + "</b></div>" + (steady ? '<div class="row rule"><span>Observed maintenance</span><b>~' + showNum(Math.round(avg)) + " kcal</b></div>" : "") + "<p>" + detail + "</p></section>";
  }
  function foodGoals(d) {
    const { target, maintenance, goal, stepGoal } = nutrition(), weight = values("weight").at(-1)?.[1];
    const stat = (name, value) => "<div><small>" + name + "</small><strong>" + value + "</strong></div>";
    return '<section class="card dailyGoals"><div class="row"><h2>Daily targets</h2>' + btn("goals", "Edit " + ic("note", 15), "link") + '</div><div class="goalCells">' + stat("Calorie target", target ? showNum(target) + " kcal" : "\u2014") + stat("Est. maintenance", maintenance ? "~" + showNum(maintenance) + " kcal" : "\u2014") + stat("Weight goal", goal ? goal + " kg" : "\u2014") + stat("Step goal", override(d).steps ? stepLabel(d) : stepGoal ? showNum(stepGoal) : "\u2014") + (db.trainingGoals ? stat("Protein", Number(db.trainingGoals.proteinMin) + "\u2013" + Number(db.trainingGoals.proteinMax) + " g") + stat("Sleep", Number(db.trainingGoals.sleepMin) + "\u2013" + Number(db.trainingGoals.sleepMax) + " h") : "") + "</div><p>" + (weight ? "Latest weight \xB7 " + weight + " kg. " : "") + "Maintenance is a starting estimate. Your daily target stays fixed when you log workouts.</p></section>";
  }
  function food() {
    const d = foodDate;
    return '<div class="foodHead row"><h1>Food log</h1><div class="row">' + (d !== today ? btn("foodDate:" + today, "Today", "link") : "") + '<div class="picker">' + btn("foodDate:" + add(d, -1), ic("left", 16), "icon", 'aria-label="Previous day" ' + (d <= first ? "disabled" : "")) + '<input aria-label="Food date" type="date" id="foodDate" value="' + d + '" min="' + first + '" max="' + today + '">' + btn("foodDate:" + add(d, 1), ic("right", 16), "icon", 'aria-label="Next day" ' + (d >= today ? "disabled" : "")) + '</div></div></div><div class="foodLayout"><div><section class="card dailyFood"><div class="eyebrow accent">' + ic("fork", 15) + (d === today ? "Today" : fmt(d, { weekday: "long", day: "numeric", month: "short" })) + " \xB7 Calories</div>" + foodProgress(d) + "<p>Enter the total calories for the portion you weighed.</p>" + foodForm(d) + "</section>" + foodList(d) + foodWeek(d) + "</div><aside>" + foodGoals(d) + maintenanceReview() + '<div class="row">' + btn("foodcsv", ic("save", 15) + "Food CSV", "soft") + btn("measure:" + d, "Weight & steps " + ic("plus", 15), "link") + "</div></aside></div>";
  }
  function showGoals() {
    const { target, maintenance, goal, stepGoal } = nutrition();
    openModal("Your targets", '<form id="goalsForm"><p>Use your usual activity when estimating maintenance. Past food logs keep their original calorie targets.</p><div class="fields">' + field("target", "Daily calories (kcal)", target, 1, 5e4) + field("maintenance", "Est. maintenance (kcal)", maintenance, 1, 5e4) + field("goal", "Weight goal (kg)", goal, 1, 1e3) + field("stepGoal", "Step goal", stepGoal, 1, 2e5) + '</div><button type="submit" class="primary wide">Save targets</button></form>');
    $("#goalsForm [name=target]").required = true;
  }
  function foodCSV() {
    const rows = [["Date", "Food item", "Grams", "Calories (kcal)", "Day complete", "Target (kcal)"]];
    for (const d of Object.keys(nutrition().days).sort()) {
      const rec = foodDay(d);
      for (const { name, grams, kcal } of rec.items) rows.push([d, /^[=+@\-\t\r]/.test(name) ? "'" + name : name, grams, kcal, rec.complete, rec.target]);
    }
    const csv = rows.map((row) => row.map((v) => '"' + String(v).replaceAll('"', '""') + '"').join(",")).join("\r\n");
    const link = document.createElement("a");
    link.download = "Kinetic-food-" + today + ".csv";
    link.href = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5e3);
  }
  function refreshFood(message) {
    if ($("#modal").open) close();
    store();
    render();
    toast(message);
  }
  document.addEventListener("change", (e) => {
    if (e.target.id !== "foodDate") return;
    if (e.target.validity.valid && e.target.value) go("food", e.target.value);
    else e.target.value = foodDate;
  });
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-go]");
    if (!el) return;
    const [a, v] = el.dataset.go.split(":"), rec = foodDay(foodDate);
    switch (a) {
      case "goals":
        showGoals();
        break;
      case "foodcsv":
        foodCSV();
        break;
      case "foodDate":
        if (v >= first && v <= today) go("food", v);
        break;
      case "quickFood":
        openModal("Add food", "<p>Today \xB7 Enter calories for the full portion.</p>" + foodForm(today));
        $("#modal [name=item]").focus();
        break;
      case "editFood":
        if (rec.items[v]) openModal("Edit food", foodForm(foodDate, +v));
        break;
      case "prefillFood": {
        const f = el.closest("section, dialog").querySelector("form.foodForm"), row = recentFoods()[+v];
        if (!row || !f) return;
        f.elements.namedItem("item").value = row.name;
        f.elements.grams.value = row.grams;
        f.elements.kcal.value = row.kcal;
        f.elements.grams.focus();
        f.elements.grams.select();
        break;
      }
      case "deleteFood":
        if (rec.items[v] && confirm("Remove " + rec.items[v].name + " from " + fmt(foodDate) + "?")) {
          rec.items.splice(+v, 1);
          if (!rec.items.length) delete db.nutrition.days[foodDate];
          refreshFood("Food removed");
        }
        break;
      case "completeFood":
        if (rec.items.length) {
          rec.complete = !rec.complete;
          refreshFood(rec.complete ? "Day included in averages" : "Day reopened");
        }
        break;
    }
  });
  document.addEventListener("submit", (e) => {
    const f = e.target;
    if (!f.matches("form.foodForm,#goalsForm")) return;
    e.preventDefault();
    const data = Object.fromEntries(new FormData(f)), n = ensureNutrition();
    if (f.id === "goalsForm") {
      for (const k of ["target", "maintenance", "goal", "stepGoal"]) n[k] = data[k] === "" ? null : +data[k];
      if (n.days[today]) n.days[today].target = n.target;
      refreshFood("Targets saved");
      return;
    }
    const d = f.dataset.date, i = +f.dataset.index, item = { name: data.item.trim(), grams: +data.grams, kcal: +data.kcal };
    if (!item.name || !inBounds(item.grams, 0.01, 1e5) || !inBounds(item.kcal, 0, 1e5) || d > today || d < first) return;
    const rec = n.days[d] ??= { target: n.target, complete: false, items: [] };
    if (i === -1) rec.items.push(item);
    else if (rec.items[i]) rec.items[i] = item;
    else return;
    refreshFood((i === -1 ? "Added" : "Updated") + " \xB7 " + showNum(item.kcal) + " kcal");
    celebrate();
  });
  window.addEventListener("hashchange", () => {
    if (location.hash === "#food" && !document.body.classList.contains("locked") && !$("#modal").open) go("food", today);
  });
})();
