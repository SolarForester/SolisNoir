/* Solis Noir — Planets & Forces teaching content */
(function () {
  'use strict';

  const G = { Sun: '☉', Moon: '☽', Mercury: '☿', Venus: '♀', Mars: '♂', Jupiter: '♃', Saturn: '♄' };

  const PLANETS = [
    {
      n: 'Sun', g: '☉', day: 'Sunday', metal: 'Gold', color: 'Gold / amber', body: 'Heart, spine, vitality',
      essence: 'The part of you that can stand in the open and mean it. Not performance—presence. The Sun is the habit of knowing what you are aiming at.',
      classical: 'In the old order the Sun sits between Mars and Venus. Sunday is its day; the first hour after sunrise on Sunday belongs to it. Gold, the heart, noon light, and anything that needs to be seen without apology.',
      gifts: 'Clear aim. Steady attention. The courage to be visible. Work that would still matter if no one clapped.',
      shadows: 'Burning out to look bright. Pride that cannot hear a correction. Making every room orbit you.',
      practices: [
        'Say one priority out loud in the morning. Protect it from the smaller urgencies.',
        'Do one piece of work that would still count if it stayed anonymous.',
        'Get real daylight early. The body and the old solar day both start with light, not with the phone.'
      ],
      hour: 'Sun hours are for naming the aim and stepping into view—launches, reviews, the conversation that needs clean confidence.',
      dayNote: 'Sunday: restore who you are, or do the work that recenters you. Not frantic catch-up.'
    },
    {
      n: 'Moon', g: '☽', day: 'Monday', metal: 'Silver', color: 'Silver / pale blue', body: 'Stomach, fluids, sleep',
      essence: 'The near field—body, mood, memory, the tides under the will. The Moon does not argue. It carries and reflects.',
      classical: 'Last in the Chaldean sequence. Monday is its day. Silver, water, night travel, and the care of what is still young or recovering. Moon hours are the softest of the twelve.',
      gifts: 'Instinct. Accurate feeling. Real rest. Protecting a process before it is ready for an audience.',
      shadows: 'Letting mood run the whole day. Calling avoidance sensitivity. Clinging to what is already finished.',
      practices: [
        'Dim the screens and the overhead light in the last hour before sleep.',
        'Keep meals and water on a steady rhythm. The body notices chaos first.',
        'Name the feeling before you try to fix it.'
      ],
      hour: 'Moon hours suit rest, quiet review, the house, and anything that should stay off the stage.',
      dayNote: 'Monday: tend the baseline—sleep, food, soft edges—before you try to prove the week.'
    },
    {
      n: 'Mercury', g: '☿', day: 'Wednesday', metal: 'Quicksilver', color: 'Mixed / iridescent', body: 'Nerves, hands, speech, breath',
      essence: 'The messenger and the map. Mercury names, sorts, connects, and translates. Without it, heat has no route and feeling has no words.',
      classical: 'Between Venus and the Moon. Wednesday is its day. Writing, trade, roads, quick skill, medicine by proportion. Swift, double-sided, hard to pin—and useful for that.',
      gifts: 'Clean speech. Fast learning. Mediation. Tools used with care. Curiosity that actually listens.',
      shadows: 'Scatter. Cleverness without truth. Gossip. Apps and lists that multiply noise.',
      practices: [
        'Write the message once, read it once, send it—or delete it. Precision over volume.',
        'Three open loops maximum in an hour. Close one before you open four.',
        'Learn one route or definition thoroughly instead of skimming five.'
      ],
      hour: 'Mercury hours are for email, code, study, negotiation—anything that is mostly language or logistics.',
      dayNote: 'Wednesday: correspondence, errands that link places, the craft of the mind.'
    },
    {
      n: 'Venus', g: '♀', day: 'Friday', metal: 'Copper', color: 'Green / rose', body: 'Kidneys, skin, the senses of pleasure',
      essence: 'Harmony as something you practice. Not only romance—proportion, bond, beauty, the willingness to stay with what is already good.',
      classical: 'Between the Sun and Mercury. Friday is its day. Copper, gardens, music, reconciliation. Venus hours reward care more than conquest.',
      gifts: 'Taste. Alliance. Patience with process. The ability to soothe without lying.',
      shadows: 'People-pleasing. Comfort that dodges the hard talk. Holding on to ease when growth is asking.',
      practices: [
        'Improve one surface you touch every day—desk, sink, a single folder to zero.',
        'Answer one message with more kindness than efficiency requires.',
        'Make or mend something small with your hands.'
      ],
      hour: 'Venus hours suit design, diplomacy, hospitality, and mending a room or a relationship.',
      dayNote: 'Friday: close the week with connection and craft, not only with exhaustion.'
    },
    {
      n: 'Mars', g: '♂', day: 'Tuesday', metal: 'Iron', color: 'Red / rust', body: 'Muscles, blood, drive',
      essence: 'Heat with a direction. The capacity to cut, decide, and stay in friction without pouring that heat on the wrong person.',
      classical: 'After Jupiter, before the Sun. Tuesday is its day. Iron, trial, conflict, the athletic push. Mars hours run hot—use them on purpose.',
      gifts: 'Courage. A clean decision. A boundary that holds. Stamina when the work is hard.',
      shadows: 'Impulse. Fighting for sport. Contempt for rest. Force aimed at the wrong problem.',
      practices: [
        'Move the body before a big decision when the blood is up.',
        'Pick one obstacle and finish a real piece of it—no theater.',
        'Separate the person from the problem before you speak.'
      ],
      hour: 'Mars hours are for training, hard calls, clearing a blockage, work that needs heat more than polish.',
      dayNote: 'Tuesday: put force where it counts. Do not start a fight you cannot end by night.'
    },
    {
      n: 'Jupiter', g: '♃', day: 'Thursday', metal: 'Tin', color: 'Royal blue / purple', body: 'Liver, growth, expansion',
      essence: 'The wide view. Increase with meaning—teaching, generosity, law that protects life, the sense that the map is larger than today’s square.',
      classical: 'After Saturn, before Mars. Thursday is its day. Tin, education, long travel, the larger frame. Jupiter hours open space; they are poor for panicked detail.',
      gifts: 'Perspective. Mentorship. Weight without cruelty. Optimism that has done the reading. Patience with a long arc.',
      shadows: 'Overpromise. Moralizing. Excess. Skipping the detail because the vision felt enough.',
      practices: [
        'Read or listen outside your lane for twenty uninterrupted minutes.',
        'Give time or attention without tracking the return.',
        'Ask of a stuck problem: what would this look like in a year?'
      ],
      hour: 'Jupiter hours suit planning, teaching, counsel, travel, decisions that need a longer horizon.',
      dayNote: 'Thursday: enlarge the map—study, alliance, the big cut of the week.'
    },
    {
      n: 'Saturn', g: '♄', day: 'Saturday', metal: 'Lead', color: 'Black / deep grey', body: 'Bones, teeth, skin, the sense of time',
      essence: 'Limit as a tool. Structure, duration, consequence, the dignity of work that no one applauds until it holds.',
      classical: 'First in the Chaldean order—the slowest of the seven. Saturday is its day. Lead, foundations, age, the kept promise. Saturn hours are for depth, not display.',
      gifts: 'Discipline. Realism. Craft. Integrity under pressure. A promise you actually keep.',
      shadows: 'Rigidity. Fear dressed as prudence. Isolation. Withholding warmth as control.',
      practices: [
        'Time-block the unglamorous task and stay until the block ends.',
        'Repair the system behind a repeated mistake—not only the instance.',
        'Keep one promise to yourself that costs comfort and builds trust.'
      ],
      hour: 'Saturn hours favor deep work, budgets, boundaries, editing, anything that has to last.',
      dayNote: 'Saturday: structure the life you actually want. Earned rest still counts as structure.'
    }
  ];

  const RHYTHMS = [
    {
      t: 'Circadian light',
      s: 'Solar · about a day',
      b: 'Your body runs on light more than on the numbers on a clock. Morning outdoor light sets alertness; darkness lets sleep chemistry do its work. Planetary hours here are cut from local sunrise and sunset, so the “day” matches the light you actually get.',
      more: 'In winter at higher latitudes the day-hours shrink and the night-hours stretch. Summer flips it. That is geometry, not metaphor. Working with unequal hours is a way of agreeing with the sky you are under.',
      p: 'Get real daylight within an hour of waking when you can. Dim the house and the screens before bed. Treat darkness like something worth protecting.'
    },
    {
      t: 'Unequal planetary hours',
      s: 'Chaldean · twelve by day, twelve by night',
      b: 'From sunrise to sunset, daylight is split into twelve equal pieces for that day. From sunset to the next sunrise, night is split into twelve of its own. Each “hour” changes length with the season. The first hour after sunrise belongs to the weekday’s ruler; each hour after that steps one place along the Chaldean line: Saturn, Jupiter, Mars, Sun, Venus, Mercury, Moon—then around again.',
      more: 'The system is older than mechanical clocks. It does not say a planet forces your mood. It offers a repeating set of names for kinds of work—Mercury for messages, Saturn for foundations, Mars for heat, Moon for rest. Matching task to hour is optional discipline.',
      p: 'When you have room to choose, write in Mercury, go deep in Saturn, rest in the Moon. When life has other plans, drop the scheme. Rhythm is a tool, not a boss.'
    },
    {
      t: 'Lunar cadence',
      s: 'Synodic · about 29.5 days',
      b: 'From one new moon to the next is a little under thirty days. Waxing light favors beginnings and build. Full is bright, social, and often hard on sleep. Waning light favors edit, release, completion. The dark of the moon is a quiet reset—not an emergency.',
      more: 'Phase here is a mean synodic model—good enough to feel the month and to journal against. Treat it like weather for attention, not a judgment of your character.',
      p: 'Start under the thin crescent. Finish under the wane. Guard sleep near the full. At the new moon, fewer new commitments beat a dramatic reinvention.'
    },
    {
      t: 'Seasons and tilt',
      s: 'Tropical year',
      b: 'Earth’s axis leans about 23.4°. That lean—not distance from the Sun—makes the seasons and the changing length of day. Equinoxes balance light and dark; solstices mark the extremes. Longer light supports outward push; longer dark supports craft, repair, and going inward.',
      more: 'A Mars Tuesday in deep winter still sits inside short daylight. Season is the large container; day and hour are the local tools. The countdowns on Cosmos mark the hinges of the year.',
      p: 'Save the big outward pushes for the brighter half of the year when you can. Keep the darker months for systems and skill. Do not shame winter for not feeling like June.'
    },
    {
      t: 'The seven classical bodies',
      s: 'The visible wanderers',
      b: 'Before telescopes, seven wanderers ordered the practical and sacred sky: Moon, Mercury, Venus, Sun, Mars, Jupiter, Saturn. Ordered by apparent speed—slow Saturn to swift Moon—they became the Chaldean sequence still used for hours. Each took a weekday, a metal, and a domain of life.',
      more: 'The outer planets are real; this clock stays with the seven because day names, planetary hours, and the old “as above” language all grew from that visible set. The Planets tab is a field guide to that vocabulary.',
      p: 'Learn the seven glyphs and one gift and one shadow for each. That is enough literacy to use the rest of the observatory without superstition.'
    }
  ];

  const HERMETIC = [
    {
      n: 'I', t: 'Mentalism', q: 'The All is Mind; the Universe is Mental.',
      b: 'What you feed the mind—especially in the first hour of light and the last before sleep—shapes the day you actually live. This is not a slogan about wishing things into being. It is the plain fact that attention and priority decide which life you practice.',
      p: 'Guard the inputs. One written priority beats a crowded feed. Treat the last hour of the evening with the same care as the first hour of work.'
    },
    {
      n: 'II', t: 'Correspondence', q: 'As above, so below; as below, so above.',
      b: 'Patterns echo across scale. The sky is a slow clock; the desk is a fast one. A chaotic inbox and a chaotic week often share one neglected structure. Correspondence does not mean the planets write your calendar—it means you can read one level to understand another.',
      p: 'When stuck, change scale. Describe the year in one sentence, or the day as a single verb. Line the small up with the large.'
    },
    {
      n: 'III', t: 'Vibration', q: 'Nothing rests; everything moves.',
      b: 'Stagnation is motion trapped in a loop. The body often unsticks the mind before argument does. Planetary hours are one old way of naming different tempos—heat, message, structure, rest—so you are not using one gear on every road.',
      p: 'If thought loops, walk. If work stalls, change the medium: pen, voice, tools, silence.'
    },
    {
      n: 'IV', t: 'Polarity', q: 'Everything is dual; opposites are extremes of one thing.',
      b: 'Rest and drive, solitude and company, rigor and mercy sit on one line. Polarity asks you to notice where you are and take one step toward balance—not to swing to the other extreme in self-punishment.',
      p: 'Name the pole you are on. Then take the smallest honest step toward the middle that still keeps your aim.'
    },
    {
      n: 'V', t: 'Rhythm', q: 'Everything flows out and in; all things rise and fall.',
      b: 'Every push needs a return. Burnout is rhythm ignored until the body sends the invoice. Day and night, waxing and waning, effort and recovery are the same teaching at different speeds.',
      p: 'Schedule recovery before you need it. Sleep and the night hours are part of the work, not optional aftermath.'
    },
    {
      n: 'VI', t: 'Cause and Effect', q: 'Every cause has its effect; every effect has its cause.',
      b: 'Results compound from inputs. The journal is there so patterns can show themselves without drama. Counting moods against day-rulers is literacy—not proof that Jupiter made you generous.',
      p: 'Trace a problem one step upstream. Fix the habit or the structure, not only the embarrassing instance.'
    },
    {
      n: 'VII', t: 'Gender', q: 'Gender is in everything; active and receptive.',
      b: 'Execution and incubation need each other. Day and the solar symbols lean active; night and the lunar symbols lean receptive. Neither is lesser. Work fails when one pole tries to do both jobs.',
      p: 'Alternate cleanly: do the hard thing, then let silence, sleep, or slow craft work. Do not perform rest as another achievement.'
    }
  ];

  const METHOD = [
    {
      t: 'What this is',
      b: 'A local clock built from sunrise, sunset, the classical seven, and the synodic moon. It points attention toward timing and temperament. A companion for practice—not a boss.'
    },
    {
      t: 'How to use it',
      b: 'Set your location. Glance at the living summary on Cosmos. Match a task to the hour when you have the flexibility. Read Planets and Forces when you want the vocabulary, not only a prompt. Log a few notes across weeks and let patterns show up on their own.'
    },
    {
      t: 'The grain of salt',
      b: 'Tradition and sky-math are braided here on purpose. The language is meant to be usable. If a practice ever conflicts with health, safety, or what you owe other people, those win—every time.'
    }
  ];

  const DAY_TABLE = [
    { d: 'Sunday', r: 'Sun', note: 'Clarity, presence, restore identity' },
    { d: 'Monday', r: 'Moon', note: 'Body, mood, baseline care' },
    { d: 'Tuesday', r: 'Mars', note: 'Heat, decision, directed force' },
    { d: 'Wednesday', r: 'Mercury', note: 'Messages, routes, craft of mind' },
    { d: 'Thursday', r: 'Jupiter', note: 'Horizon, teaching, enlarge the map' },
    { d: 'Friday', r: 'Venus', note: 'Bond, beauty, reconciliation' },
    { d: 'Saturday', r: 'Saturn', note: 'Structure, limits, long work' }
  ];

  function esc(s) {
    return String(s).replace(/&/g, '&').replace(/</g, '<').replace(/>/g, '>');
  }

  function renderPlanets() {
    const root = document.getElementById('planets-list');
    if (!root) return;
    const intro = document.getElementById('planets-intro');
    if (intro) {
      intro.textContent = 'Seven wanderers, seven temperaments. Each entry is a small field guide—what it is, where it sits in the old order, what it gives, what it costs, and what you can actually try.';
    }
    root.innerHTML = PLANETS.map(p => {
      return (
        '<article class="lore-card planet-card">' +
          '<header class="lore-head">' +
            '<h3>' + p.g + ' ' + esc(p.n) + '</h3>' +
            '<p class="sub">' + esc(p.day) + ' · ' + esc(p.metal) + ' · ' + esc(p.color) + '</p>' +
          '</header>' +
          '<p class="lore-lead">' + esc(p.essence) + '</p>' +
          '<div class="lore-block"><h4>In the old order</h4><p>' + esc(p.classical) + '</p></div>' +
          '<div class="lore-grid">' +
            '<div class="lore-block gift"><h4>Gifts</h4><p>' + esc(p.gifts) + '</p></div>' +
            '<div class="lore-block shadow"><h4>Shadows</h4><p>' + esc(p.shadows) + '</p></div>' +
          '</div>' +
          '<div class="lore-block"><h4>Body</h4><p>' + esc(p.body) + '</p></div>' +
          '<div class="lore-block"><h4>Try this</h4><ul class="lore-list">' +
            p.practices.map(x => '<li>' + esc(x) + '</li>').join('') +
          '</ul></div>' +
          '<div class="lore-block practice"><h4>Hours & day</h4><p>' + esc(p.hour) + ' ' + esc(p.dayNote) + '</p></div>' +
        '</article>'
      );
    }).join('');
  }

  function renderForcesLive() {
    const el = document.getElementById('forces-live');
    if (!el || typeof schedule !== 'function') return;
    try {
      const now = new Date();
      const moon = moonInfo(now);
      const s = schedule(now, locationState.lat, locationState.lon);
      const isDay = now.getTime() >= s.cycleSunriseMs && now.getTime() < s.cycleSunsetMs;
      const light = isDay ? 'Daylight' : 'Night';
      el.innerHTML =
        '<p class="label label-brass">Active now</p>' +
        '<h3>' + G[s.dayRuler] + ' ' + s.dayRuler + ' day · ' + G[s.current.ruler] + ' ' + s.current.ruler + ' hour</h3>' +
        '<p style="font-size:13.5px;color:var(--text-secondary);line-height:1.55;font-family:var(--serif)">' + moon.name + ' · ' + light + '</p>' +
        '<div class="chips">' +
          '<span class="force-chip">Day · ' + s.dayRuler + '</span>' +
          '<span class="force-chip">Hour · ' + s.current.ruler + '</span>' +
          '<span class="force-chip">' + moon.name + '</span>' +
          '<span class="force-chip">' + light + '</span>' +
        '</div>' +
        '<p style="margin:0;font-size:13px;color:var(--brass-soft);line-height:1.55">Open ' + s.current.ruler + ' on the Planets tab if you want practices for this hour. The sky names a tempo; you pick the work.</p>';
    } catch (e) { /* app not ready */ }
  }

  function renderForces() {
    const root = document.getElementById('forces-list');
    if (!root) return;

    let dayName = 'Sun';
    let hourName = '';
    try {
      dayName = DAY_RULERS[new Date().getDay()];
      hourName = (typeof liveSnap !== 'undefined' && liveSnap.hour) ? liveSnap.hour : '';
    } catch (e) {}

    const chaldean = ['Saturn', 'Jupiter', 'Mars', 'Sun', 'Venus', 'Mercury', 'Moon']
      .map(p => '<span class="' + (p === dayName || p === hourName ? 'on' : '') + '">' + G[p] + '<br>' + p.slice(0, 2) + '</span>')
      .join('');

    let html = '';

    html += '<div class="force-section"><h3>Natural rhythms</h3>';
    RHYTHMS.forEach(r => {
      html +=
        '<article class="force-card lore-card">' +
          '<h4>' + esc(r.t) + '</h4>' +
          '<div class="sub">' + esc(r.s) + '</div>' +
          '<p>' + esc(r.b) + '</p>' +
          '<p class="lore-more">' + esc(r.more) + '</p>' +
          '<div class="practice">' + esc(r.p) + '</div>' +
        '</article>';
    });
    html += '</div>';

    html += '<div class="force-section"><h3>Weekday rulers</h3>';
    html += '<article class="force-card lore-card"><p>Each weekday carries a classical ruler. You can still hear it in the names—Saturday, Sunday, Monday. The ruler colors the first hour after sunrise and sets a default emphasis for the day.</p>';
    html += '<div class="day-table">';
    DAY_TABLE.forEach(row => {
      html +=
        '<div class="day-row' + (row.r === dayName ? ' on' : '') + '">' +
          '<span class="day-name">' + G[row.r] + ' ' + esc(row.d) + '</span>' +
          '<span class="day-ruler">' + esc(row.r) + '</span>' +
          '<span class="day-note">' + esc(row.note) + '</span>' +
        '</div>';
    });
    html += '</div></article></div>';

    html += '<div class="force-section"><h3>Chaldean order</h3>';
    html +=
      '<article class="force-card lore-card">' +
        '<p>Slow to fast in the traditional sequence: Saturn → Jupiter → Mars → Sun → Venus → Mercury → Moon. The day ruler starts the count at sunrise; each unequal hour steps one place forward. After the Moon, Saturn returns.</p>' +
        '<div class="chaldean-strip">' + chaldean + '</div>' +
        '<p class="sub" style="margin-top:8px;margin-bottom:0">Today’s ruler and the current hour are lit.</p>' +
      '</article></div>';

    html += '<div class="force-section"><h3>Seven Hermetic principles</h3>';
    html += '<p class="lore-section-lead">Old lenses for attention and practice—not physics lectures. Held lightly, they keep the observatory honest.</p>';
    HERMETIC.forEach(h => {
      html +=
        '<article class="force-card lore-card">' +
          '<div class="hermetic-num">' + h.n + ' · ' + esc(h.t) + '</div>' +
          '<h4 class="lore-quote">“' + esc(h.q) + '”</h4>' +
          '<p>' + esc(h.b) + '</p>' +
          '<div class="practice">' + esc(h.p) + '</div>' +
        '</article>';
    });
    html += '</div>';

    html += '<div class="force-section"><h3>How to hold this</h3>';
    METHOD.forEach(m => {
      html +=
        '<article class="force-card lore-card">' +
          '<h4>' + esc(m.t) + '</h4>' +
          '<p>' + esc(m.b) + '</p>' +
        '</article>';
    });
    html += '</div>';

    root.innerHTML = html;
    renderForcesLive();
  }

  window.SOLIS_LORE = {
    renderPlanets: renderPlanets,
    renderForces: renderForces,
    renderForcesLive: renderForcesLive,
    PLANETS: PLANETS
  };

  function boot() {
    renderPlanets();
    if (document.getElementById('forces-list')) renderForces();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 0); });
  } else {
    setTimeout(boot, 0);
  }
})();
