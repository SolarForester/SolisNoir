/* Solis Noir — expanded teaching content for Planets & Forces */
(function () {
  'use strict';

  const G = { Sun: '☉', Moon: '☽', Mercury: '☿', Venus: '♀', Mars: '♂', Jupiter: '♃', Saturn: '♄' };

  const PLANETS = [
    {
      n: 'Sun', g: '☉', day: 'Sunday', metal: 'Gold', color: 'Gold / amber', body: 'Heart, spine, vitality',
      essence: 'The center that makes life visible. Not ego as vanity—ego as the capacity to stand in one’s own light and act from a clear aim.',
      classical: 'In the Chaldean order the Sun sits between Mars and Venus. It rules Sunday and the hour that begins at sunrise on that day. Classical texts link it to gold, the heart, kingship, and the open sky of noon.',
      gifts: 'Clarity, leadership without force, sustained attention, the courage to be seen, coherent purpose.',
      shadows: 'Burnout from constant performance, pride that cannot hear correction, scorched relationships when everything must orbit you.',
      practices: [
        'Name one priority for the day out loud. Protect it from the smaller urgencies.',
        'Do one piece of work that would still matter if no one applauded.',
        'Step into daylight early—the body clock and the classical “solar” day both begin with real light.'
      ],
      hour: 'Sun hours favor stating the aim, public work, and decisions that need to be visible. Prefer them for launches, reviews, and anything that requires clean confidence.',
      dayNote: 'Sunday traditionally belongs to the Sun: rest that restores identity, or work that re-centers purpose—not frantic catch-up.'
    },
    {
      n: 'Moon', g: '☽', day: 'Monday', metal: 'Silver', color: 'Silver / pale blue', body: 'Stomach, fluids, sleep cycles',
      essence: 'The near field: body, mood, memory, and the tides that move under conscious will. The Moon does not argue; it reflects and carries.',
      classical: 'The Moon closes the Chaldean sequence. It rules Monday. Associated with silver, water, travel by night, and the care of what is young or recovering. Planetary hours of the Moon are the softest of the twelve.',
      gifts: 'Instinct, empathy, restorative rest, accurate feeling, protection of private process.',
      shadows: 'Mood as weather that runs the day, avoidance dressed as sensitivity, clinging to what has already finished.',
      practices: [
        'Dim screens and overhead light in the last hour before sleep.',
        'Eat and drink on a steady rhythm; the “lunar” body notices irregularity first.',
        'Journal the feeling before solving it—name precedes fix.'
      ],
      hour: 'Moon hours suit rest, gentle review, domestic care, and anything that should stay off the public stage.',
      dayNote: 'Monday belongs to the Moon: begin the week by tending baseline needs, not by proving ambition.'
    },
    {
      n: 'Mercury', g: '☿', day: 'Wednesday', metal: 'Quicksilver', color: 'Mixed / iridescent', body: 'Nerves, hands, speech, breath',
      essence: 'The messenger and the mapmaker. Mercury connects, names, sorts, and translates. Without it, force has no route and feeling has no words.',
      classical: 'Mercury sits between Venus and the Moon in the Chaldean order. It rules Wednesday. Linked to writing, trade, roads, cunning, and medicine that works by proportion. Swift, dual, hard to pin down—and useful for that reason.',
      gifts: 'Clear speech, learning speed, mediation, technical skill, honest curiosity.',
      shadows: 'Scattered attention, cleverness without truth, gossip, tools that multiply noise.',
      practices: [
        'Write the message once, read it once, send it—or delete it. Prefer precision to volume.',
        'Keep a short list: three open loops maximum for the hour.',
        'Learn one definition or route thoroughly rather than skimming five.'
      ],
      hour: 'Mercury hours favor email, code, study, negotiation, and any work that is mostly language or logistics.',
      dayNote: 'Wednesday is Mercury’s day: good for correspondence, errands that connect places, and mental craft.'
    },
    {
      n: 'Venus', g: '♀', day: 'Friday', metal: 'Copper', color: 'Green / rose', body: 'Kidneys, skin, senses of pleasure',
      essence: 'Harmony as a practical art. Venus is not only romance; it is the skill of making life fit together—beauty, bond, proportion, and the willingness to stay with what is already good.',
      classical: 'Venus stands between the Sun and Mercury. She rules Friday. Copper, gardens, music, and reconciliation belong to her traditional sphere. Planetary hours of Venus reward care over conquest.',
      gifts: 'Aesthetic judgment, alliance, patience with process, the ability to soothe without lying.',
      shadows: 'People-pleasing, indulgence that avoids the hard conversation, attachment to comfort over growth.',
      practices: [
        'Improve one surface you touch daily—desk, sink, inbox zero for a single folder.',
        'Answer one message with more kindness than efficiency requires.',
        'Make or mend something small with your hands.'
      ],
      hour: 'Venus hours suit design, diplomacy, hospitality, and restoring a relationship or a room.',
      dayNote: 'Friday belongs to Venus: close the week with connection and craft, not only with exhaustion.'
    },
    {
      n: 'Mars', g: '♂', day: 'Tuesday', metal: 'Iron', color: 'Red / rust', body: 'Muscles, blood, adrenal drive',
      essence: 'Heat with a direction. Mars is the capacity to cut, decide, and endure friction without turning that heat on the wrong target.',
      classical: 'Mars follows Jupiter in the Chaldean order and precedes the Sun. He rules Tuesday. Iron, surgery, conflict, and athletic trial are classical associations. Mars hours are short fuses—best used deliberately.',
      gifts: 'Courage, decisive action, boundary enforcement, stamina under pressure.',
      shadows: 'Impulse, unnecessary conflict, contempt for rest, force applied to the wrong problem.',
      practices: [
        'Move the body before major decisions when agitation is high.',
        'Choose one obstacle and finish a real piece of it—no performative busywork.',
        'Separate the person from the problem before you speak.'
      ],
      hour: 'Mars hours favor training, hard decisions, clearing blockages, and work that needs heat rather than finesse.',
      dayNote: 'Tuesday is Mars’s day: put force where it counts; avoid starting wars you cannot end by night.'
    },
    {
      n: 'Jupiter', g: '♃', day: 'Thursday', metal: 'Tin', color: 'Royal blue / purple', body: 'Liver, growth, expansion',
      essence: 'The wide view. Jupiter is increase with meaning—generosity, teaching, law that protects life, and the sense that the map is larger than today’s square.',
      classical: 'Jupiter follows Saturn and precedes Mars. He rules Thursday. Tin, priesthood, education, and long voyages belong to his sphere. Jupiter hours open space; they are poor for panicked micromanagement.',
      gifts: 'Perspective, mentorship, ethical weight, optimism with substance, strategic patience.',
      shadows: 'Overpromise, moralizing, excess, avoiding detail because the vision feels enough.',
      practices: [
        'Read or listen outside your usual lane for twenty uninterrupted minutes.',
        'Give time or attention without tracking the return.',
        'Ask of a stuck problem: what would this look like in a year?'
      ],
      hour: 'Jupiter hours suit planning, teaching, counsel, travel arrangements, and decisions that need a longer horizon.',
      dayNote: 'Thursday belongs to Jupiter: expand wisely—study, alliance, and the big-picture cut of the week.'
    },
    {
      n: 'Saturn', g: '♄', day: 'Saturday', metal: 'Lead', color: 'Black / deep grey', body: 'Bones, teeth, skin boundary, time sense',
      essence: 'Limit as a tool. Saturn is structure, duration, consequence, and the dignity of work that no one applauds until it holds.',
      classical: 'Saturn begins the Chaldean order—the slowest of the seven classical “planets.” He rules Saturday. Lead, agriculture, old age, and foundations are traditional links. Saturn hours are for depth, not display.',
      gifts: 'Discipline, realism, craftsmanship, integrity under pressure, the kept promise.',
      shadows: 'Rigidity, fear disguised as prudence, isolation, withholding warmth as control.',
      practices: [
        'Time-block the unglamorous task and stay until the block ends.',
        'Repair the system behind a repeated mistake—not only the instance.',
        'Keep one promise to yourself that costs comfort and builds trust.'
      ],
      hour: 'Saturn hours favor deep work, budgets, boundaries, editing, and anything that must last.',
      dayNote: 'Saturday belongs to Saturn: structure the life you actually want; rest that is earned still counts as structure.'
    }
  ];

  const RHYTHMS = [
    {
      t: 'Circadian light',
      s: 'Solar · ~24 hours',
      b: 'Your body runs a roughly 24-hour clock set primarily by light. Morning outdoor light advances alertness and anchors night-time melatonin; evening brightness delays sleep. The observatory times planetary hours from local sunrise and sunset so the “day” you work with is the day your eyes and glands already know—not only the numbers on a civil clock.',
      more: 'At higher latitudes in winter, daylight is short and planetary day-hours compress; night-hours lengthen. In summer the reverse occurs. That is not symbolism—it is geometry of the Earth’s rotation and your latitude. Using those unequal hours is a way of agreeing with the light you actually have.',
      p: 'Get real daylight within an hour of waking when you can. Dim overhead light and screens in the last hour before sleep. Protect darkness as carefully as you schedule meetings.'
    },
    {
      t: 'Unequal planetary hours',
      s: 'Chaldean · 12 day + 12 night',
      b: 'From sunrise to sunset the daylight span is divided into twelve equal parts for that day. From sunset to the next sunrise the night span is divided into twelve equal parts of its own. Each “hour” therefore changes length with the season. The first hour of the day belongs to the ruler of that weekday; each following hour steps one place forward in the Chaldean order: Saturn → Jupiter → Mars → Sun → Venus → Mercury → Moon → and repeat.',
      more: 'This system is older than mechanical clocks. It does not claim that a planet “causes” your mood in the hour. It offers a repeating vocabulary for kinds of work: Mercury for messages, Saturn for foundations, Mars for decisive heat, Moon for rest. Matching task to hour is optional discipline, not fate.',
      p: 'When you have flexibility, assign writing to Mercury, deep focus to Saturn, difficult conversations to Venus or Jupiter, and recovery to the Moon. Ignore the scheme when life requires something else—rhythm serves you, not the reverse.'
    },
    {
      t: 'Lunar cadence',
      s: 'Synodic · ~29.53 days',
      b: 'The synodic month is the time from one new moon to the next as seen from Earth—about 29.5 days. Waxing light (new toward full) traditionally favors beginnings and building. The full moon is bright, social, and often sleep-disruptive. Waning light (full toward new) favors editing, release, and completion. The dark of the moon is a quiet reset.',
      more: 'This app uses a mean synodic model for phase and illumination—not a high-precision lunar ephemeris. It is accurate enough for personal rhythm and journaling; it is not for navigation or eclipse prediction. Treat phase as weather for attention, not as a verdict on your character.',
      p: 'Start under the thin crescent. Push completion under the wane. Protect sleep near the full. At the new moon, prefer fewer new commitments over dramatic reinvention.'
    },
    {
      t: 'Seasons and axial tilt',
      s: 'Tropical year · ~365.24 days',
      b: 'Earth’s axis is tilted about 23.4° relative to its orbit. That tilt—not distance from the Sun—creates the seasons and the changing length of day. Equinoxes balance light and dark; solstices mark the extremes. Longer light supports outward, high-energy work; longer dark supports consolidation, craft, and repair.',
      more: 'Classical planetary day-rulers do not replace the season. A Mars Tuesday in deep winter still sits inside short daylight. Use the season as the large container and the day/hour as the local tool. The countdowns on the Cosmos tab mark approximate tropical hinges for orientation.',
      p: 'Plan ambitious outward pushes for the brighter half of your year when possible. Keep the darker months for systems, skill, and recovery. Do not shame winter for not feeling like June.'
    },
    {
      t: 'The seven classical bodies',
      s: 'Visible sky · traditional hierarchy',
      b: 'Before telescopes, seven “planets” (wanderers) defined the sacred and practical sky: Moon, Mercury, Venus, Sun, Mars, Jupiter, Saturn. Their order by apparent speed—slow Saturn to swift Moon—became the Chaldean sequence used for hours. Each received a weekday, metals, and domains of life in Hellenistic and later European tradition.',
      more: 'Uranus, Neptune, and Pluto are real planets in modern astronomy but sit outside this classical clock. Solis Noir stays with the seven because the hour system, day names in many European languages, and the hermetic “as above” language all grew from that visible set. The Planets tab teaches that set as a practical vocabulary.',
      p: 'Learn the seven glyphs and one gift/shadow pair each. That small literacy is enough to use the rest of the observatory without superstition.'
    }
  ];

  const HERMETIC = [
    {
      n: 'I', t: 'Mentalism', q: 'The All is Mind; the Universe is Mental.',
      b: 'Hermetic teaching begins with attention and image. The day you inhabit is shaped by what you feed the mind—especially in the first hour of light and the last hour before sleep. This is not “thoughts create reality” as a slogan; it is the observation that perception and priority decide which reality you practice.',
      p: 'Guard inputs. One written priority beats a crowded feed. Review the last hour of the evening as carefully as the first hour of work.'
    },
    {
      n: 'II', t: 'Correspondence', q: 'As above, so below; as below, so above.',
      b: 'Patterns repeat across scale. The sky is a large, slow clock; the desk is a small fast one. A chaotic inbox and a chaotic week often share a single neglected structure. Correspondence does not mean the planets force your calendar—it means you can read one level to understand another.',
      p: 'When stuck, change scale: describe the year in one sentence, or the day as a single verb. Align the small with the large.'
    },
    {
      n: 'III', t: 'Vibration', q: 'Nothing rests; everything moves.',
      b: 'Stagnation is motion held in a closed loop. The body often unsticks the mind before argument does. Planetary hours are one traditional way of naming different tempos of work—heat, message, structure, rest—so you are not using one gear for every road.',
      p: 'If thought loops, walk. If work stalls, change medium: pen, voice, tools, silence.'
    },
    {
      n: 'IV', t: 'Polarity', q: 'Everything is dual; opposites are extremes of one thing.',
      b: 'Rest and drive, solitude and company, rigor and mercy sit on continua. Polarity asks you to locate where you are and take one step toward balance—not to swing to the opposite pole in self-punishment.',
      p: 'Name the pole you are on. Then choose the smallest honest move toward the middle that still keeps your aim.'
    },
    {
      n: 'V', t: 'Rhythm', q: 'Everything flows out and in; all things rise and fall.',
      b: 'Every push needs a return. Burnout is rhythm ignored until the body invoices you with interest. Day and night, waxing and waning, effort and recovery are the same teaching at different speeds.',
      p: 'Schedule recovery before you need it. Treat sleep and the night hours as part of the work, not as optional aftermath.'
    },
    {
      n: 'VI', t: 'Cause and Effect', q: 'Every cause has its effect; every effect has its cause.',
      b: 'Results compound from inputs. The journal exists so patterns can become visible without drama or superstition. Counting moods against day-rulers is pattern literacy—not proof that Jupiter “made” you generous.',
      p: 'Trace a problem one step upstream. Fix the habit or structure, not only the embarrassing instance.'
    },
    {
      n: 'VII', t: 'Gender', q: 'Gender is in everything; active and receptive.',
      b: 'Execution and incubation need each other. Daylight and the solar symbols lean active; night and the lunar symbols lean receptive. Neither is lesser. Creative and practical work both fail when one pole tries to do the job of both.',
      p: 'Alternate cleanly: do the hard thing, then let silence, sleep, or slow craft work. Do not perform rest as another achievement.'
    }
  ];

  const METHOD = [
    {
      t: 'What this observatory is',
      b: 'A local clock built from sunrise, sunset, the classical seven, and a mean synodic moon. It orients attention toward timing and temperament. It is a companion for practice—not an authority over your choices.'
    },
    {
      t: 'What it is not',
      b: 'Not a navigational ephemeris. Retrograde markers use simplified mean elements. Moon phase is synodic mean, not topocentric precision. Planetary hours are traditional unequal hours, not claims of physical causation. Times are only as good as the location you set.'
    },
    {
      t: 'How to use it',
      b: 'Set your location. Glance at the living summary on Cosmos. Match one task to the hour when flexibility allows. Read Planets and Forces when you want literacy, not only prompts. Log a few journal notes across weeks and let patterns appear without forcing a story onto them.'
    },
    {
      t: 'Method honesty',
      b: 'Tradition and astronomy are braided here on purpose. Where the code approximates, the interface says so. Where the language is poetic, it is still meant to be usable. If a practice conflicts with medical, safety, or ethical needs, those needs win—every time.'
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
      intro.innerHTML = 'The seven classical wanderers—Moon through Saturn—are the vocabulary of day-rulers and planetary hours. Each entry below is a small field guide: essence, classical place, gifts, shadows, and practices you can actually try.';
    }
    root.innerHTML = PLANETS.map(p => {
      return (
        '<article class="lore-card planet-card">' +
          '<header class="lore-head">' +
            '<h3>' + p.g + ' ' + esc(p.n) + '</h3>' +
            '<p class="sub">' + esc(p.day) + ' · ' + esc(p.metal) + ' · ' + esc(p.color) + '</p>' +
          '</header>' +
          '<p class="lore-lead">' + esc(p.essence) + '</p>' +
          '<div class="lore-block"><h4>Classical place</h4><p>' + esc(p.classical) + '</p></div>' +
          '<div class="lore-grid">' +
            '<div class="lore-block"><h4>Gifts</h4><p>' + esc(p.gifts) + '</p></div>' +
            '<div class="lore-block"><h4>Shadows</h4><p>' + esc(p.shadows) + '</p></div>' +
          '</div>' +
          '<div class="lore-block"><h4>Body & correspondence</h4><p>' + esc(p.body) + '</p></div>' +
          '<div class="lore-block"><h4>Practices</h4><ul class="lore-list">' +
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
        '<p style="font-size:13px;color:var(--text-secondary);line-height:1.55">' + moon.name + ' · ' + light + '</p>' +
        '<div class="chips">' +
          '<span class="force-chip">Day · ' + s.dayRuler + '</span>' +
          '<span class="force-chip">Hour · ' + s.current.ruler + '</span>' +
          '<span class="force-chip">' + moon.name + '</span>' +
          '<span class="force-chip">' + light + '</span>' +
        '</div>' +
        '<p style="margin:0;font-size:12.5px;color:var(--brass-soft);line-height:1.55">Read the ' + s.current.ruler + ' entry on Planets for practices that fit this hour. The sky names a tempo; you choose the work.</p>';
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
    html += '<article class="force-card lore-card"><p>Each civil weekday carries a classical planetary ruler. Languages still echo this: Saturday/Saturn, Sunday/Sun, Monday/Moon. The ruler sets the tone of the first planetary hour after sunrise and colors the day\'s default emphasis.</p>';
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
        '<p>The classical sequence by decreasing orbital period (slow to fast as seen from Earth in traditional ordering): Saturn → Jupiter → Mars → Sun → Venus → Mercury → Moon. The day ruler starts the count at sunrise; each unequal hour advances one step. After the Moon comes Saturn again.</p>' +
        '<div class="chaldean-strip">' + chaldean + '</div>' +
        '<p class="honesty" style="margin-top:8px">Highlighted for today\'s weekday ruler and, when known, the current hour ruler.</p>' +
      '</article></div>';

    html += '<div class="force-section"><h3>Seven Hermetic principles</h3>';
    html += '<p class="lore-section-lead">These principles, transmitted through Hermetic literature, are lenses—not laws of physics. Used lightly, they keep the observatory practical and psychologically honest.</p>';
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

    html += '<div class="force-section"><h3>Method</h3>';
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
    document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 0));
  } else {
    setTimeout(boot, 0);
  }
})();
