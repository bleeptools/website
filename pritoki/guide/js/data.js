// pritoki guide: the whole content graph. This is the only file authors
// normally touch. See pritoki-guide.md for the model.
//
// Every id is unique across all types. In any body text, [[id]] or
// [[id|label]] links to another entry; links are also indexed backwards,
// so the target page lists where it is mentioned. Mode topics are addressed
// as control@mode, e.g. [[blend-pad@cross]].
//
// Sources: docs/manual (track-parameters, blending, sequencer, snapshots).
// The master row (Echo, Dist, Out) and the clock settings are not in the
// manual yet and come from the engine and UI specs (01, 04, 06).
// Recipes marked draft: true are built from the documented ranges, not
// from a tested factory sound. Each shows a "Draft" tag until checked.

window.GUIDE = {

  // Panel sections, in the order they are listed on the home page.
  sections: [
    { id: 'sec-tracks', label: 'Tracks', where: 'Pads A / B / C',
      summary: 'Pick the track you are editing.',
      controls: ['track-pads'] },
    { id: 'sec-pitch', label: 'Pitch fader', where: 'Right edge (iPad) · bottom of the track page (iPhone)',
      summary: 'Each track\'s pitch, octave, scale and pitch envelope.',
      controls: ['pitch', 'octave', 'pitch-scale', 'lock', 'pitch-env', 'pitch-env-steep'] },
    { id: 'sec-warp', label: 'Warp', where: 'Track panel',
      summary: 'Shapes the waveform: how the oscillators bend each other.',
      controls: ['ratio', 'ratio-integer', 'warp', 'warp-hard'] },
    { id: 'sec-tone', label: 'Tone', where: 'Track panel',
      summary: 'Filter, noise and saturation.',
      controls: ['fltr-hz', 'fltr-env', 'fltr-q', 'noise', 'drive'] },
    { id: 'sec-amp', label: 'Amp', where: 'Track panel',
      summary: 'Length and shape of each hit, and where it sits.',
      controls: ['env', 'env-sync', 'shape', 'pan', 'echo-send'] },
    { id: 'sec-voice', label: 'Voice', where: 'Next to the track pads (iPad) · master page (iPhone)',
      summary: 'One global knob that changes how the voice is built.',
      controls: ['model'] },
    { id: 'sec-ring', label: 'Sequencer ring', where: 'One ring per track',
      summary: 'When each track fires: generated and manual hits.',
      controls: ['length', 'onsets', 'offset', 'steps', 'step-pitch', 'skip', 'play-stop', 'bar-select'] },
    { id: 'sec-blend', label: 'Blend', where: 'Between the rings (iPad) · master page (iPhone)',
      summary: 'How the three tracks share the one voice.',
      controls: ['blend-pad', 'tone-blend', 'pitch-blend', 'tone-smooth', 'pitch-glide'] },
    { id: 'sec-snapshots', label: 'Snapshots', where: 'Left column (iPad) · edge or bottom row (iPhone)',
      summary: 'Four complete states of the instrument, and the morph between them.',
      controls: ['snapshot-pads', 'morph', 'copy'] },
    { id: 'sec-master', label: 'Echo · Dist · Out', where: 'Master row, right of the track panel',
      summary: 'Global effects and output, shared by all tracks.',
      controls: ['echo-time', 'echo-fb', 'dist-mode', 'dist-amount', 'stereo', 'volume'] },
    { id: 'sec-clock', label: 'Clock and MIDI', where: 'Top left · Settings',
      summary: 'Tempo, swing, sync and playing tracks from MIDI.',
      controls: ['run', 'bpm', 'swing', 'clock-source', 'midi-in'] }
  ],

  // The four blend modes. They apply to the controls listed in modal.
  modes: [
    { id: 'ctrl', letter: 'c', label: 'Ctrl', long: 'Control (priority)',
      summary: 'The track with the highest priority among those sounding owns the voice.',
      good: 'Tight, monophonic drum parts where hits never smear, such as a kick that always chokes the hats.' },
    { id: 'cross', letter: 'x', label: 'Cross', long: 'Crossfade',
      summary: 'The sounding tracks share the voice in proportion to the pad.',
      good: 'Textures, evolving hybrids, bass lines that bend between notes, morphing drums.' },
    { id: 'max', letter: 'm', label: 'Max', long: 'Weighted loudest',
      summary: 'The loudest track wins, after the pad has scaled the tracks\' levels.',
      good: 'The default drum-machine behaviour: everything is heard and the strongest hit leads.' },
    { id: 'last', letter: 'l', label: 'Last', long: 'Last triggered',
      summary: 'The most recently triggered track owns the voice.',
      good: 'Bass lines and leads spread over three tracks; interleaved patterns where every hit cuts the one before.' }
  ],

  // Controls with a different behaviour in each blend mode.
  modal: ['blend-pad', 'tone-blend', 'pitch-blend'],

  controls: [

    // ---------- Tracks ----------
    { id: 'track-pads', label: 'Track pads A / B / C',
      summary: 'Pick which track the panel and pitch fader edit.',
      body: `
<p>pritoki has three tracks. Tap <b>A</b>, <b>B</b> or <b>C</b> to choose one. The panel below then shows that track's [[sec-warp|Warp]], [[sec-tone|Tone]] and [[sec-amp|Amp]] controls. On iPhone, the track page shows the panel, the track's ring and a horizontal [[pitch|pitch fader]].</p>
<p>A track is a set of sound settings plus its own envelopes, which its [[sec-ring|ring]] triggers. The tracks are not three synths: all three play through [[one-voice|one shared voice]]. When tracks overlap, [[blending]] decides what you hear.</p>
<p>The three tracks behave identically. Everything in this guide applies to each of them.</p>` },

    // ---------- Pitch fader ----------
    { id: 'pitch', label: 'Pitch',
      summary: 'Base pitch of the track, from 0 to 1000 Hz.',
      body: `
<p>The fader bar sets the track's base pitch, from 0 to 1000 Hz (about B5). The low end of the travel is spread out so you can place bass notes precisely.</p>
<p>The readout shows the base pitch in Hz ("55 Hz"), or in kHz from 1000 Hz up ("1.0 K").</p>
<ul>
<li>With [[pitch-scale]] on, the bar is split into the notes of a scale instead.</li>
<li>[[octave|▲ / ▼]] shift it by an octave.</li>
<li>Single steps can have their own pitch: see [[step-pitch]].</li>
<li>A MIDI note also sets the pitch: see [[midi-in]].</li>
<li>Changes to the pitch slide over the [[pitch-glide]] time.</li>
</ul>
<p>Pitch also moves the [[noise]] band, which sits around 12 × the pitch. When tracks overlap, Pitch is combined by the [[pitch-blend]] mode.</p>
<p><b>Audition a muted track</b>: touch and hold its pitch fader. It plays while you hold and goes silent again when you let go.</p>` },

    { id: 'octave', label: 'Octave ▲ / ▼',
      summary: 'Shifts the pitch fader up or down by an octave.',
      body: `
<p>The arrows above the fader (at its ends on iPhone) move the track's pitch up or down by one octave. With [[pitch-scale]] on, they move between octaves and keep the note you picked.</p>
<p>The octave is stored in [[snapshot-pads|snapshots]] and switches instantly when you recall one; the fader position itself [[morph|morphs]].</p>` },

    { id: 'pitch-scale', label: 'Pitch Scale',
      summary: 'Locks the pitch fader to five notes of a scale.',
      body: `
<p>The button below the bar switches the fader between two modes:</p>
<ul>
<li><b>Off</b>: the fader is continuous, from 0 to 1000 Hz.</li>
<li><b>On</b>: the bar is split into the five notes of a scale, with note names. Tap or drag to pick one. [[octave|▲ / ▼]] move between octaves.</li>
</ul>
<p>Turning it on selects the octave of the current pitch and snaps to the nearest note.</p>
<p><b>Choosing the scale</b>: Settings › Scale. Pick a template, or set the root and the four steps above it. The default is C major pentatonic. The scale is saved with the preset.</p>
<p>Pitch Scale is stored in snapshots. It is an on/off choice, so it switches at the start of a [[morph]].</p>
<p>It is the quickest way into [[melodic]] parts: bass lines and melodies stay in key while you play the fader or set [[step-pitch|per-step pitches]].</p>` },

    { id: 'lock', label: 'Lock',
      summary: 'Stops the pitch fader from moving by accident.',
      body: `
<p>Lock disables the pitch fader, so a stray touch while you play can't change the pitch. Everything on the fader except the lock button itself stops responding.</p>
<p>Lock is not stored in [[snapshot-pads|snapshots]].</p>` },

    { id: 'pitch-env', label: 'Pitch Env',
      summary: 'Each hit starts higher and falls back to the base pitch.',
      body: `
<p>The "Env" readout below the fader sets the depth of the pitch envelope, 0–100. Tap it to open its editor. Each hit starts up to <b>4 octaves above</b> the base pitch and falls back to it over the track's [[env]] time.</p>
<p>The pitch envelope moves all the oscillators together, so the FM timbre stays the same while the pitch sweeps.</p>
<ul>
<li>High values with [[pitch-env-steep|Steep]] on: the "zap" of a [[kick]].</li>
<li>Low values (15–40): the snap of a [[snare]] or the body of a [[tom]].</li>
<li>0: a steady pitch, for [[melodic]] parts.</li>
</ul>
<p>When tracks overlap, Pitch Env depth is in the pitch group: see [[blend-groups]]. In [[pitch-blend@max|Max pitch mode]] it also shifts the modulators, which changes the FM colour.</p>` },

    { id: 'pitch-env-steep', label: 'Pitch Env Steep',
      summary: 'Makes the pitch drop fast, then settle slowly.',
      body: `
<p>The Steep button sits inside the [[pitch-env]] editor. With Steep on, the pitch falls very fast at first and then settles slowly. This is the "zap" of a [[kick]] drum. Off gives a straight, even fall, as in a [[kick-boom|long boomy kick]].</p>
<p>Steep is not blended between tracks: every track always runs its own envelope curve.</p>` },

    // ---------- Warp ----------
    { id: 'ratio', label: 'Ratio',
      summary: 'Frequency of the modulators against the pitch, 1.00 to 8.00.',
      body: `
<p>Ratio sets the frequency of the modulators relative to the carrier. The modulators run at Pitch × Ratio. See [[fm-chain]].</p>
<p><b>Whole numbers</b> give harmonic sounds, a clean note at the track's pitch:</p>
<ul>
<li><b>1</b> adds all harmonics: brassy, [[saw]]-like tones.</li>
<li><b>2</b> adds only odd harmonics: hollow, [[square]]-like tones.</li>
<li><b>3 and up</b>: brighter, more nasal and vocal tones, with the harmonics starting further up.</li>
</ul>
<p><b>In-between values</b> (such as 1.41, 2.6, 3.7) give inharmonic, clangorous sounds: [[bell|bells]], metal, [[cowbell|cowbells]], cymbals and hats. See [[metallic]].</p>
<p>Use [[ratio-integer]] to snap to whole numbers. How much the modulators bend the carrier is set by [[warp]].</p>
<p>With [[model]] at 1, Ratio picks which harmonic is added, like an organ drawbar.</p>` },

    { id: 'ratio-integer', label: 'Ratio Integer',
      summary: 'Snaps Ratio to whole numbers 1–8.',
      body: `
<p>The grid button next to the [[ratio]] fader snaps it to whole numbers 1–8.</p>
<ul>
<li><b>On</b> for basses, leads and tuned drums: everything stays in tune.</li>
<li><b>Off</b> for metal and bells: the in-between ratios are where the clang is.</li>
</ul>
<p>It is stored in snapshots. Being an on/off choice, it switches at the start of a [[morph]].</p>` },

    { id: 'warp', label: 'Warp',
      summary: 'Modulation depth, 0–100: from soft to bright to gnarly to chaos.',
      body: `
<p>Warp sets how hard the modulators bend the carrier. It does not grow steadily: as you move up, it walks through several FM setups.</p>
<table class="vtable">
<tr><th>Warp</th><th>What happens</th><th>Sound</th></tr>
<tr><td>0</td><td>No modulation</td><td>Soft triangle-like tone</td></tr>
<tr><td>1–5</td><td>The modulator next to the carrier starts to bend it</td><td>The waveform shapes: triangle → square (ratio 2), or → saw (ratio 1). Most waveform work happens here</td></tr>
<tr><td>5–20</td><td>That modulation gets deep</td><td>Bright, buzzy, brassy; bell-like at in-between ratios</td></tr>
<tr><td>20–50</td><td>Modulators further up the chain join in</td><td>Complex, gnarly, growly tones</td></tr>
<tr><td>60–100</td><td>The top of the chain feeds back on itself</td><td>Grit, noise and chaos. Snares, hats, industrial sounds</td></tr>
</table>
<p>The low values matter most, so the fader gives them more room: the lower half of the travel covers 0–15, the upper half 15–100.</p>
<ul>
<li>High Warp at high pitch or a high [[ratio]] gets harsh fast. Use it on low notes, or add a low-pass with [[fltr-hz]].</li>
<li>Because [[env-brightness|brightness follows the envelope]], more Warp also gives a stronger pluck at the start of each hit.</li>
</ul>
<p>With [[warp-hard]] on, Warp sets the pulse width instead. With [[model]] at 1, it only controls the feedback.</p>` },

    { id: 'warp-hard', label: 'Warp Hard',
      summary: 'Swaps smooth FM for a hard-edged, 8-bit square signal.',
      body: `
<p>The burst button ("Hard") replaces the smooth FM output with a square-wave signal that compares the carrier with the modulator next to it: high when they have different signs, low when they have the same sign. The modulators further up the chain are disconnected. The result is buzzy, digital and 8-bit, like ring modulation with square waves.</p>
<ul>
<li><b>Hard + Ratio 2</b>: a clean [[square]] wave at the track's pitch. It stays square whatever the Warp (up to about 8) and all through the decay.</li>
<li><b>Hard + Ratio 1</b>: a [[pulse]] wave, and [[warp]] sets the pulse width. About 5 is square; values on either side give thinner, nasal pulses. At Warp 0 it is silent apart from a thump. The width follows the envelope, so it sweeps as the note decays: a built-in PWM sweep.</li>
<li><b>Hard + higher whole ratios</b>: hollow, octave-jumping pulse tones.</li>
<li><b>Hard + in-between ratios</b>: metallic, ring-modulated clang. The classic way to build a [[cowbell]] or [[hat-metal|cymbal]] from square waves.</li>
</ul>
<p>Hard is a naive digital wave and aliases at high pitch. Put a low-pass after it ([[fltr-hz|LP 1.1 K – 3.5 K]]) for a cleaner tone.</p>
<p>Hard still works with [[model]]: the modulators are added on top of the Hard wave. [[noise|Noise]] does not go through Hard. In snapshots, Hard switches instantly.</p>` },

    // ---------- Tone ----------
    { id: 'fltr-hz', label: 'Fltr Hz',
      summary: 'One fader for both filters: centre off, down low-pass, up high-pass.',
      body: `
<p>A single fader drives two filters. The title and readout show what it is doing:</p>
<ul>
<li><b>Centre</b> ("Fltr Hz" / "--"): the filter is off.</li>
<li><b>Down</b> ("LP"): a low-pass, from 14 kHz just below the centre down to 40 Hz at the bottom.</li>
<li><b>Up</b> ("HP"): a high-pass, from 35 Hz just above the centre up to 5 kHz at the top.</li>
</ul>
<p>The readout shows the cutoff in Hz ("360 Hz") or kHz ("2.3 K"). Both filters slope at 24 dB/oct. The first part of the travel next to the centre moves fastest.</p>
<ul>
<li>A low-pass tames [[warp]], [[warp-hard|Hard]] and [[drive]]: see [[lead]] and [[bass]].</li>
<li>A high-pass thins out drums: [[snare]] (HP 220–360 Hz), [[hat-closed|hats]] (HP 550–920 Hz).</li>
</ul>
<p>[[fltr-env]] sweeps it with each hit, and [[fltr-q]] adds resonance. Both do nothing while the filter is off.</p>` },

    { id: 'fltr-env', label: 'Fltr Env',
      summary: 'Each hit opens the filter, which closes as the note decays.',
      body: `
<p>With the triangle button on, the track's envelope sweeps the filter. At the start of each hit the filter is fully open, and it closes to the [[fltr-hz]] position as the note decays.</p>
<ul>
<li>With a low-pass: a classic [[pluck]] or "wow", and the [[bass-acid|acid bass]] sound.</li>
<li>With a high-pass: the tail gets thinner as it decays.</li>
</ul>
<p>Fltr Env does nothing while the filter is off ("--"). The sweep follows [[env]] and [[shape]]. In snapshots it switches instantly.</p>` },

    { id: 'fltr-q', label: 'Fltr Q',
      summary: 'Filter resonance: a peak at the cutoff.',
      body: `
<p>Fltr Q adds a resonant peak at the [[fltr-hz]] cutoff, from none to strong. It never self-oscillates, so it can't take over as a tone of its own.</p>
<p>Q 0.3–0.5 under a low-pass is the sound of a squelchy [[bass]], especially with [[fltr-env]] on.</p>
<p>Fltr Q does nothing while the filter is off ("--").</p>` },

    { id: 'noise', label: 'Noise',
      summary: 'A noise layer, pitched with the track.',
      body: `
<p>Noise sets the level of a noise layer. The noise is band-passed <b>around 12 × the track's [[pitch]]</b> (at least 200 Hz), so raising Pitch makes the noise brighter. A [[snare]] at 200 Hz has its noise around 2.4 kHz; a [[hat-closed|hat]] at 400 Hz around 4.8 kHz.</p>
<p>The noise follows the track's envelope and goes through the filter and [[drive]], but not through [[warp-hard|Hard]] or [[model]].</p>
<p>Keep it below 0.5 and use it with a filter for a smooth top end.</p>` },

    { id: 'drive', label: 'Drive',
      summary: 'Soft saturation, with automatic level compensation.',
      body: `
<p>Low values add warmth and odd harmonics. High values squash the wave towards a [[square]].</p>
<p>Drive is applied before the amp envelope, so its character stays the same through the whole decay. That makes it the most stable way to shape a waveform: see [[triangle]] (Drive 0.10–0.15) and [[square]] (Drive 1.00).</p>
<ul>
<li>Punch on a [[kick]]: up to 0.45.</li>
<li>Weight on a [[tom]]: 0.1–0.2.</li>
<li>A fuller [[saw]]: about 0.3.</li>
</ul>
<p>For harder distortion of the whole voice, see [[dist-mode|Crush / Fold]].</p>` },

    // ---------- Amp ----------
    { id: 'env', label: 'Env',
      summary: 'Total length of each hit, 0.02 to 5 s.',
      body: `
<p>Env sets the whole length of the hit. The readout shows seconds. The bottom of the travel is spread out for short drums.</p>
<p>One envelope drives the whole track: the loudness, the depth of the modulation, the noise, the [[pitch-env|pitch envelope]] and the [[fltr-env|filter envelope]]. [[shape]] splits it into attack and decay. See [[env-brightness]].</p>
<ul>
<li>Hats: 0.03–0.06 s closed, 0.3–0.5 s open.</li>
<li>Snares and kicks: 0.15–0.4 s.</li>
<li>Waveforms and [[organ|organs]]: longer, so the shape holds.</li>
</ul>
<p>Env also decides how long a track takes part in [[blending]]: a track counts as [[sounding]] until its envelope has decayed. A long Env stays in the blend much longer.</p>
<p>[[env-sync]] snaps it to note lengths.</p>` },

    { id: 'env-sync', label: 'Env Sync',
      summary: 'Snaps Env to note lengths at the current tempo.',
      body: `
<p>With the metronome button on, [[env]] snaps to note lengths at the current tempo: 1/32, 1/16, 1/8T, 1/8, 1/4T, 1/8d, 1/4, 1/4d, 1/2 and 1 bar. Lengths over 5 s are capped.</p>
<p>Useful for [[bass]] lines (1/8 or 1/4) and for [[swell|swells]] that end on the beat. The tempo comes from [[bpm]], or from the host or external clock.</p>
<p>Env Sync and its note length are stored in snapshots; they switch at the start of a [[morph]].</p>` },

    { id: 'shape', label: 'Shape',
      summary: 'Splits the Env time between attack and decay.',
      body: `
<ul>
<li><b>0</b>: instant attack, long decay. Drums and [[pluck|plucks]].</li>
<li><b>0.5</b>: equal rise and fall.</li>
<li><b>1</b>: slow swell with a sudden end, a reverse-style [[swell]].</li>
</ul>
<p>Shape applies to everything in the track: loudness, modulation depth, noise, pitch envelope and filter envelope. With Shape near 1, the brightness swells in with the loudness too. See [[env-brightness]].</p>
<p>Shape is not blended: every track keeps its own envelope curve.</p>` },

    { id: 'pan', label: 'Pan',
      summary: 'Places the track left, centre or right.',
      body: `
<p>Pan places the track in the stereo field. Because tracks share [[one-voice|one voice]], Pan is blended like the other tone settings: when tracks overlap, the voice can sit between their positions, or glide from one to the other over the [[tone-smooth]] time.</p>
<p>For width within a single sound, see [[stereo]].</p>` },

    { id: 'echo-send', label: 'Echo',
      summary: 'How much of the track goes into the global echo.',
      body: `
<p>The Echo knob in the Amp section is the track's send to the global echo. The echo comes after the amp envelope, so its tails ring on after the hit has ended.</p>
<p>The echo itself is set in the master row: [[echo-time]] and [[echo-fb]].</p>
<ul>
<li>A little send with a short echo time thickens a [[clap]].</li>
<li>Raising the sends is a quick [[breakdown]] move.</li>
</ul>
<p>The send is blended like the other tone settings when tracks overlap.</p>` },

    // ---------- Voice ----------
    { id: 'model', label: 'Model',
      summary: 'Decides whether the modulators bend the sound or are heard.',
      body: `
<p>Model applies to all tracks at once and [[morph|morphs]] with snapshots.</p>
<table class="vtable">
<tr><th>Model</th><th>Character</th></tr>
<tr><td>0 (default)</td><td>Pure FM. Every modulator bends the oscillator below it</td></tr>
<tr><td>0 → 1</td><td>One by one, from the top of the chain, the modulators stop modulating and fade into the output. FM with added tones on top</td></tr>
<tr><td>1</td><td>All oscillators are added side by side: an additive [[organ]]. No FM, except the feedback at the top of the chain</td></tr>
</table>
<ul>
<li>As Model rises, the mixed-in modulators' ratios are pulled to the nearest whole number, so they stay in tune. Turning the knob on an in-between [[ratio]] slides that pitch over the [[pitch-glide]] time.</li>
<li>At 1, [[ratio]] picks which harmonic is added: 2 adds an octave, 3 the 12th, like an organ drawbar. [[warp]] then only controls the feedback, a little buzz on that harmonic.</li>
<li>The added modulators come in quieter than the carrier and follow the track's loudness, so Model never changes the envelope.</li>
<li>[[warp-hard|Hard]] still works: the modulators are added on top of the Hard wave.</li>
</ul>
<p>See [[fm-chain]] for how the modulators fit together.</p>` },

    // ---------- Ring ----------
    { id: 'length', label: 'Length',
      summary: 'Loop length of the track, 1–64 steps.',
      body: `
<p>The − + pair at the lower right of the ring sets how many sixteenth-note steps the track loops over: 1 to 64, up to four bars. Use the [[bar-select|bar selector]] to see steps beyond 16.</p>
<p>Give the tracks different lengths and they drift against each other: see [[polyrhythm|polyrhythms]].</p>
<ul>
<li>All loops count from the start of the song position, not from the moment you change something. Changing Length while playing jumps to a different point in the loop. The tracks stay in sync with each other.</li>
<li>[[steps|Manual steps]] beyond the length are kept (shown faded) and play again when you make the loop longer.</li>
</ul>
<p>Length switches instantly on a snapshot recall.</p>` },

    { id: 'onsets', label: 'Onsets',
      summary: 'How many generated hits to spread over the loop.',
      body: `
<p>The − + pair on the left of the ring sets the number of generated hits, from 0 up to the loop [[length]]. pritoki spaces them as evenly as possible: a [[euclid|Euclidean rhythm]]. The first hit is on step 1, then [[offset]] shifts the pattern.</p>
<p>0 means no generated hits, only [[steps|manual steps]].</p>
<p>Generated hits can't be removed by tapping. Change Onsets or Offset instead.</p>` },

    { id: 'offset', label: 'Offset',
      summary: 'Shifts all hits of the track one step earlier or later.',
      body: `
<p>⇤ and ⇥ at the top of the ring shift every hit of the track, generated and manual, one step earlier or later.</p>
<p>Offset turns the same [[euclid|Euclidean]] pattern into a different groove: 16 / 4 / 0 is four on the floor, 16 / 4 / 2 is off-beat hats, 16 / 2 / 4 a backbeat.</p>` },

    { id: 'steps', label: 'Manual steps',
      summary: 'Hits you place yourself by tapping the ring.',
      body: `
<p>The outer ring shows the 16 steps of the selected bar, step 1 at the top, running clockwise.</p>
<table class="vtable">
<tr><th>Gesture</th><th>Result</th></tr>
<tr><td>Tap an empty step</td><td>Adds a manual step (on touch)</td></tr>
<tr><td>Tap a manual step</td><td>Removes it (on release)</td></tr>
<tr><td>Tap a generated hit</td><td>Adds a manual step on top of it, for example to give it its own pitch</td></tr>
<tr><td>Hold a step, then tap others</td><td>Toggles the others on or off</td></tr>
</table>
<p><b>Reading the steps</b>: dim = empty; filled = manual step; thick outline = generated hit; small dark dot = own pitch; orange = playhead; faded = beyond the loop length.</p>
<p>A step plays if either source has a hit on it, and plays once if both do. Give a step its own pitch with [[step-pitch]].</p>` },

    { id: 'step-pitch', label: 'Per-step pitch',
      summary: 'Gives a single step its own pitch, for melodies on one track.',
      body: `
<ol>
<li><b>Hold</b> the step.</li>
<li>While holding it, <b>move the track's [[pitch|pitch fader]]</b> (with [[pitch-scale]] on, tap a note). The step takes that pitch and gets a dot.</li>
<li><b>Release</b> the step. The fader returns to where it was.</li>
</ol>
<ul>
<li>While you hold a step that already has a pitch, the fader shows it. Move the fader to change it.</li>
<li>Steps without their own pitch play at the fader's current value.</li>
<li>To remove a step's own pitch, remove the step and add it again.</li>
</ul>
<p>Per-step pitch turns one track into a [[melody]] or a tuned drum pattern. With the [[pitch-blend@last|Pitch arc on Last]], that melody cuts through the other tracks.</p>` },

    { id: 'skip', label: 'Skip',
      summary: 'Each hit has a 35 % chance of being skipped.',
      body: `
<p>The <b>?</b> segment at the lower left of the ring gives every hit a 35 % chance of being skipped. The groove gets looser and more human, and the loop never repeats exactly.</p>
<p>Skip keeps its setting while the track is stopped and applies it when you press play again. It is stored in snapshots and switches instantly.</p>
<p>See [[random-groove]] and [[chaotic]].</p>` },

    { id: 'play-stop', label: 'Play / stop',
      summary: 'Mutes or unmutes the track; the pattern keeps running.',
      body: `
<p>The centre of the ring (the track letter with a speaker) mutes and unmutes the track. A crossed-out speaker means muted. The pattern keeps running silently, so the track comes back in time. On the iPhone master page, the speaker buttons above the pitch faders do the same.</p>
<p>To hear a muted track for a moment, touch and hold its [[pitch|pitch fader]].</p>
<p>Play/stop is stored in snapshots and switches instantly: great for [[breakdown|breakdowns]] and fills.</p>` },

    { id: 'bar-select', label: 'Bar selector',
      summary: 'Shows bar 1, 2, 3 or 4 of loops longer than 16 steps.',
      body: `
<p>The outer ring shows one bar of 16 steps at a time. To see and edit the steps of a longer loop, pick <b>1st</b>, <b>2nd</b>, <b>3rd</b> or <b>4th</b> bar. It sits between rings A and B on iPad, and at the top left of the ring on iPhone.</p>
<p>The selector applies to all rings at once. The overview ring just inside the steps always shows the whole loop, so you can see where the playhead is.</p>
<p>See [[length]].</p>` },

    // ---------- Blend ----------
    { id: 'blend-pad', label: 'Blend pad',
      summary: 'Sets each track\'s priority or share of the voice.',
      body: `
<p>The disc between the three rings is a two-stage blend:</p>
<ul>
<li><b>Left ↔ right</b> chooses between track <b>A</b> (left) and track <b>B</b> (right).</li>
<li><b>Top ↔ bottom</b> chooses between the <b>A/B pair</b> (top) and track <b>C</b> (bottom).</li>
</ul>
<p>The layout follows the rings: ring A to the left, B to the upper right, C below. The pad is a disc, but it covers the whole square of values: the rim at 45° reaches the corners. The top-left rim is "only A"; the rim straight up is "A and B evenly, no C".</p>
<p><b>Gestures</b>: drag the thumb to move it (relative, so it doesn't jump). Tap elsewhere to jump there, then keep dragging. Tap near the centre to snap to it.</p>
<p>Each axis is an automatable parameter, <b>A+B</b> (0 = left) and <b>AB+C</b> (0 = top). Both are stored in snapshots and [[morph]], so recalling a snapshot can glide the blend.</p>
<p>How the position is read depends on the mode: in Ctrl and Last only the <i>side</i> of the centre matters; in Cross and Max the <i>distance</i> matters too. Pick a mode above.</p>` },

    { id: 'tone-blend', label: 'Tone Blend Mode',
      summary: 'How the loudness and sound of overlapping tracks combine.',
      body: `
<p>The arc at the bottom left of the pad, <b>c x m l</b>, sets how the tone group is combined when tracks overlap: loudness, [[noise]], [[warp]], [[warp-hard|Hard]], [[drive]], the filter, [[pan]] and the [[echo-send|echo send]]. See [[blend-groups]].</p>
<p>The default is <b>Max</b>. The arc is independent of the [[pitch-blend|pitch arc]]: see [[arc-pairs]] for useful pairs.</p>
<p>The Tone Blend Mode is stored in snapshots and switches at the start of a [[morph]]. Pick a mode above.</p>` },

    { id: 'pitch-blend', label: 'Pitch Blend Mode',
      summary: 'How the pitch of overlapping tracks combines.',
      body: `
<p>The arc on the right of the pad, <b>c x m l</b>, sets how the pitch group is combined when tracks overlap: [[pitch]], [[pitch-env|Pitch Env depth]] and [[ratio]]. See [[blend-groups]].</p>
<p>The default is <b>Ctrl</b>, so the pitch always comes from the priority track and stays in tune. The arc is independent of the [[tone-blend|tone arc]]: see [[arc-pairs]].</p>
<p>The Pitch Blend Mode is stored in snapshots and switches at the start of a [[morph]]. Pick a mode above.</p>` },

    { id: 'tone-smooth', label: 'Tone Smooth',
      summary: 'How fast the sound settings hand over between tracks.',
      body: `
<p>The knob labelled "Tone", beyond the tone arc. 3 ms (knob at 0, default) to 300 ms (at max).</p>
<ul>
<li>In <b>every</b> tone mode it smooths the handover of the tone settings ([[warp]], [[drive]], [[fltr-hz]], [[fltr-q]], [[pan]], [[echo-send|echo send]], [[warp-hard|Hard]]) when the source track changes. Short: the tone switches almost at once. Long: the filter, pan and drive sweep from the old track's setting to the new one.</li>
<li>In [[tone-blend@cross|Cross]] it also smooths the loudness shares, and the Cross pitch shares. The voice fades between tracks instead of switching, and a long Smooth softens each attack.</li>
<li>In [[tone-blend@ctrl|Ctrl]], [[tone-blend@max|Max]] and [[tone-blend@last|Last]] the loudness itself is not smoothed. A change of source still cuts or ducks at once; only the tone glides.</li>
</ul>
<p>Long settings are the core of [[textures]] and [[hybrid-drums|morphing drums]].</p>` },

    { id: 'pitch-glide', label: 'Pitch Glide',
      summary: 'How fast the pitch slides to a new value.',
      body: `
<p>The knob labelled "Pitch", beyond the pitch arc. 4 ms (knob at 0, default) to 300 ms (at max).</p>
<p>It applies in every pitch mode, to every change of the pitch target: a change of source track, a pitch-fader move, a [[step-pitch|per-step pitch]] or a [[midi-in|MIDI note]].</p>
<p>It glides the base pitch only. The [[pitch-env|pitch envelope]] of each hit is applied on top, unglided, so drums keep their punch while the base note slides.</p>
<p>With the [[pitch-blend@last|Pitch arc on Last]], Glide gives [[mono-synth|mono-synth slides]] between the tracks.</p>` },

    // ---------- Snapshots ----------
    { id: 'snapshot-pads', label: 'Snapshot pads I – IV',
      summary: 'Four complete states of the instrument. Tap to switch.',
      body: `
<p>A snapshot holds every track's sound, patterns and steps, the blend settings and the effects. There are four, <b>I – IV</b>. The active one doesn't show its numeral: its slot holds the orange [[copy]] button instead.</p>
<ul>
<li><b>No save button.</b> Everything you change belongs to the active snapshot, and is kept when you leave it. See [[snapshot-model]].</li>
<li><b>The pads react on touch-down</b>, so you can hit one in time with the music.</li>
<li><b>Recalls are not quantized.</b> They happen wherever the pattern is.</li>
</ul>
<p>What switches at once and what glides is listed in [[snapshot-contents]]. How long the glide takes is set by [[morph]].</p>
<p>Ideas: [[song-from-groove]], [[build-up]], [[breakdown]], [[timbre-melt]].</p>` },

    { id: 'morph', label: 'Morph',
      summary: 'How long the sound takes to glide into a recalled snapshot.',
      body: `
<p>Tap Morph (above or next to the pads) to pick:</p>
<table class="vtable">
<tr><th>Morph</th><th>Glide time</th></tr>
<tr><td>hop</td><td>Instant (a few ms, just enough to avoid clicks)</td></tr>
<tr><td>1/4</td><td>One beat</td></tr>
<tr><td>1/2</td><td>Two beats</td></tr>
<tr><td>bar</td><td>Four beats, one bar of 4/4</td></tr>
</table>
<ul>
<li>The time follows the tempo: at 120 BPM, bar is 2 seconds.</li>
<li>The glide is even (linear), for all morphing settings at once. The rhythm switches at once; the sound glides. See [[snapshot-contents]].</li>
<li><b>Recalling again during a morph</b> starts a new morph from wherever the sound is. Rock between two pads to scrub between two sounds.</li>
<li>Per-step pitches and MIDI notes that arrive mid-morph slide instead of jumping.</li>
<li>In the standalone app, tempo morphs too: snapshots with different BPMs give gradual speed-ups and slow-downs.</li>
<li>A hit triggered mid-morph uses the in-between envelope length.</li>
</ul>
<p>The Morph setting itself is not stored in snapshots.</p>` },

    { id: 'copy', label: 'Copy',
      summary: 'Copies the active snapshot to another pad.',
      body: `
<ol>
<li>Tap the orange copy button in the active snapshot's slot. It lights up and the other pads get an outline.</li>
<li>Tap the pad to copy to. The active snapshot, with your current edits, is copied there, and that pad becomes active.</li>
</ol>
<p>To cancel, tap the copy button again before choosing a pad. Copying replaces everything in the target, including its patterns and steps.</p>
<p>There is no undo in snapshots, so copy to a spare pad before you try something risky. See [[snapshot-model]].</p>` },

    // ---------- Master ----------
    { id: 'echo-time', label: 'Echo Time',
      summary: 'Delay time of the global echo, in note lengths.',
      body: `
<p>The echo is a tape-style delay shared by all tracks. Time is set in note lengths at the current tempo: 1/32, 1/16, 1/8T, 1/8 (default), 1/8., 1/4T, 1/4, 1/4. and 1/2.</p>
<p>Changing the time glides the delay over a short lag, so the repeats bend in pitch like tape.</p>
<p>Each track decides how much it sends with its [[echo-send|Echo]] knob. The echo comes after the amp envelope, so tails ring on after the hit. The echo is added on top of the dry sound.</p>
<p>Echo time switches instantly on a snapshot recall.</p>` },

    { id: 'echo-fb', label: 'Echo FB',
      summary: 'Echo feedback: how long the repeats go on.',
      body: `
<p>FB sets how much of the echo is fed back, so how many repeats you hear. The default is 0.4.</p>
<p>The feedback loop runs through a band-pass around 800 Hz and a soft clipper. Each repeat gets darker and more mid-focused, and high feedback saturates instead of blowing up.</p>
<p>High FB with a few sends is a quick route to [[textures]]. FB switches instantly on a snapshot recall.</p>` },

    { id: 'dist-mode', label: 'Crush / Fold',
      summary: 'Picks the distortion type: bitcrusher or wavefolder.',
      body: `
<p>The toggle in the Dist section picks one of two distortions for the whole voice. Both are driven by [[dist-amount|Amount]].</p>
<ul>
<li><b>Crush</b> (default): a decimator. It lowers the sample rate and the bit depth: grainy, aliased, lo-fi.</li>
<li><b>Fold</b>: a wavefolder. Peaks fold back on themselves, adding bright, metallic overtones.</li>
</ul>
<p>Switching crossfades between them. In snapshots the mode switches instantly, which makes a sudden change of texture: see [[timbre-melt]].</p>
<p>Fold on a hard [[kick]] is the [[kick-techno|techno kick]].</p>` },

    { id: 'dist-amount', label: 'Dist Amount',
      summary: 'How much Crush or Fold is applied.',
      body: `
<p>Amount drives the distortion picked with [[dist-mode|Crush / Fold]]. At 0 there is none.</p>
<p>The distortion sits after [[drive]] and before the amp envelope, so like Drive its character holds through the decay. It applies to the blended voice, so it affects all tracks.</p>
<p>See [[chaotic]] and [[industrial]].</p>` },

    { id: 'stereo', label: 'Stereo',
      summary: 'Stereo width of the voice.',
      body: `
<p>Stereo splits the carrier's modulation depth between left and right, so each side gets a slightly different FM colour. 0 is mono (apart from [[pan]]); the default is 0.62.</p>
<p>Because it works on the modulation, Stereo needs some [[warp]] to be heard. With Warp at 0 the two sides are the same.</p>` },

    { id: 'volume', label: 'Volume',
      summary: 'Output level.',
      body: `
<p>Volume sets the output level of the instrument. After it, a fixed high-pass removes rumble below 25 Hz and a limiter keeps the output from clipping.</p>
<p>Volume is stored in snapshots and switches instantly, so a recall with a different Volume can click.</p>` },

    // ---------- Clock ----------
    { id: 'run', label: 'Run',
      summary: 'Starts and stops the sequencer (standalone app).',
      body: `
<p>Run sits at the top left in the standalone app. Every start begins at step 1. In a host, Run is hidden and the host's transport drives the sequencer: see [[host-standalone]].</p>
<p>Run is not stored in snapshots.</p>` },

    { id: 'bpm', label: 'BPM',
      summary: 'Tempo, 40–240. Tap it for swing.',
      body: `
<p>BPM sets the tempo of the standalone app, 40–240. Tap it to open the tempo and [[swing]] controls.</p>
<p>In the standalone app the tempo is stored in snapshots and [[morph|morphs]], so snapshots with different tempos give gradual speed-ups and slow-downs. In a host, the host sets the tempo and BPM is hidden.</p>
<p>The tempo also sets the [[env-sync|synced envelope lengths]], the [[echo-time]] and the [[morph]] time.</p>` },

    { id: 'swing', label: 'Swing',
      summary: 'Delays every second sixteenth note.',
      body: `
<p>Revealed by tapping [[bpm]] (shown on its own in a host). 50 % is straight, about 67 % a triplet shuffle, 75 % the maximum. Swing applies to all tracks.</p>
<p>It is stored in snapshots and switches instantly.</p>` },

    { id: 'clock-source', label: 'Clock source',
      summary: 'Internal clock, MIDI clock or Link (Settings › MIDI).',
      body: `
<p>Without a host, Settings › MIDI › Clock picks what drives the sequencer:</p>
<ul>
<li><b>Internal</b>: [[run]] and [[bpm]].</li>
<li><b>MIDI</b>: incoming MIDI clock, with Start / Stop. Run stays; the tempo comes from the clock.</li>
<li><b>Link</b>: Ableton Link, in the standalone app on iPhone and iPad.</li>
</ul>
<p>The standalone app can also send clock and Start / Stop to other MIDI destinations (Settings › MIDI). In a host, the host's clock always wins: see [[host-standalone]].</p>` },

    { id: 'midi-in', label: 'MIDI input',
      summary: 'A MIDI note triggers a track and sets its pitch.',
      body: `
<p>By default, MIDI channel 1 plays track A, channel 2 track B and channel 3 track C.</p>
<ul>
<li>Note-offs, velocity and controllers are ignored. Each note plays the track's full envelope.</li>
<li>Notes above B5 all play at the top pitch.</li>
<li>MIDI adds to the sequencer: the patterns keep playing. To play a track only from MIDI, set its [[onsets]] to 0 and clear its [[steps|manual steps]].</li>
</ul>
<p>Pitch changes from MIDI slide over the [[pitch-glide]] time. With the pitch arc on [[pitch-blend@last|Last]], playing across the three channels gives a [[mono-synth]].</p>` }
  ],

  // Control × mode topics. Only the controls in `modal` have them.
  modeTopics: {

    'blend-pad@ctrl': `
<p>In Ctrl, only the quadrant of the thumb matters. It sets a priority order:</p>
<table class="vtable">
<tr><th>Thumb in…</th><th>Priority, highest first</th></tr>
<tr><td>Top left</td><td>A → B → C</td></tr>
<tr><td>Top right</td><td>B → A → C</td></tr>
<tr><td>Bottom left</td><td>C → A → B</td></tr>
<tr><td>Bottom right</td><td>C → B → A</td></tr>
</table>
<p>Near the centre lines there is a small dead zone (±2 % of the pad). The priority only flips once you clearly cross a line, so small moves or automation around the centre don't make it flicker.</p>`,

    'blend-pad@cross': `
<p>In Cross, the pad sets each track's share of the voice. The shares only matter while tracks overlap: a track sounding alone always gets the full voice.</p>
<table class="vtable">
<tr><th>Thumb at</th><th>A</th><th>B</th><th>C</th></tr>
<tr><td>Centre</td><td>25 %</td><td>25 %</td><td>50 %</td></tr>
<tr><td>Top centre (rim)</td><td>50 %</td><td>50 %</td><td>0 %</td></tr>
<tr><td>Left centre (rim)</td><td>50 %</td><td>0 %</td><td>50 %</td></tr>
<tr><td>Top-left corner</td><td>100 %</td><td>0 %</td><td>0 %</td></tr>
<tr><td>Bottom edge</td><td>0 %</td><td>0 %</td><td>100 %</td></tr>
<tr><td>Centre, one third down</td><td>33 %</td><td>33 %</td><td>33 %</td></tr>
</table>
<p><b>The centre is not an equal three-way split</b>: track C competes with the A/B pair, so it gets half. For three equal shares, move the thumb to about one third from the top.</p>`,

    'blend-pad@max': `
<p>In Max, the pad scales each track's level before the loudest one wins.</p>
<table class="vtable">
<tr><th>Thumb at</th><th>A</th><th>B</th><th>C</th></tr>
<tr><td>Centre</td><td>100 %</td><td>100 %</td><td>100 %</td></tr>
<tr><td>Halfway right</td><td>50 %</td><td>100 %</td><td>100 %</td></tr>
<tr><td>Right edge</td><td>0 %</td><td>100 %</td><td>100 %</td></tr>
<tr><td>Top edge</td><td>100 %</td><td>100 %</td><td>0 %</td></tr>
<tr><td>Bottom edge</td><td>0 %</td><td>0 %</td><td>100 %</td></tr>
</table>
<p>Moving away from the centre only turns <i>down</i> the tracks on the opposite side. It never boosts anything. At an edge, the far side is fully muted, so check the thumb first if a track goes silent.</p>`,

    'blend-pad@last': `
<p>In Last, the pad is only used when two or three tracks are triggered at exactly the same time, for example on the same step. Then the halves decide who counts as last:</p>
<ul>
<li>Left half: A beats B. Right half, including the exact centre: B beats A.</li>
<li>Top half: the A/B track beats C. Bottom half, including the exact centre: C beats the A/B track.</li>
</ul>
<p>The rest of the time the pad position makes no difference.</p>`,

    'tone-blend@ctrl': `
<p>Of the tracks that are [[sounding]], the one with the highest priority takes over the voice completely. The others are silent until it has decayed. The priority comes from the [[blend-pad@ctrl|pad quadrant]].</p>
<ul>
<li>A higher-priority hit <b>cuts</b> a lower-priority note that is still ringing, like a choke group.</li>
<li>A lower-priority hit during a higher-priority note is <b>not heard at first</b>. Its envelope still runs. When the higher one has died away, the lower one takes over mid-decay, so you hear its tail.</li>
</ul>
<p>Good for strict drum parts, such as a [[hat-choke]] where the closed hat always cuts the open one.</p>`,

    'tone-blend@cross': `
<p>The sounding tracks <b>share</b> the voice. Their envelopes and settings are averaged, weighted by the [[blend-pad@cross|pad]].</p>
<ul>
<li>Overlapping hits blend into one hybrid sound. [[warp]], [[drive]], [[fltr-hz]] and [[pan]] mix, so a hit can sit between two tracks' tones.</li>
<li>Each track is quieter while the others sound, because the shares add up to 100 %. The voice doesn't get louder when tracks stack.</li>
<li>[[tone-smooth]] sets how fast the shares move. A long Smooth fades the voice in, which softens the attack.</li>
</ul>
<p>The home of [[in-betweens]]: see [[hybrid-drums]] and [[kick-bass]].</p>`,

    'tone-blend@max': `
<p>The default. The [[blend-pad@max|pad scales]] each track's level, and then the <b>loudest</b> track wins, moment by moment. At the centre every track plays at full level.</p>
<ul>
<li>A new hit takes over as soon as it is louder than the decaying tail of the previous one. When it falls below the tail, the tail comes back. Overlapping hits <b>duck</b> each other rather than cut or mix.</li>
<li>For the loudness, the maximum is taken separately for the carrier and each modulator, so each can follow a different track. The tone settings follow the track whose carrier is loudest.</li>
<li>Moving the thumb off centre weakens the far side, until at the edge it is not heard at all.</li>
</ul>
<p>Good for [[drums]]: everything is heard, the strongest hit leads, and the pad works as a set of relative levels.</p>`,

    'tone-blend@last': `
<p>The most recently triggered track owns the voice completely, whatever its level. Each new hit cuts the previous one: classic monophonic "last note".</p>
<ul>
<li>Every hit is heard at its start, and ends at the next hit from any track.</li>
<li>The pad only breaks ties between [[blend-pad@last|simultaneous hits]].</li>
</ul>
<p>Good for [[mono-synth|bass lines and leads spread over three tracks]], and for a [[hat-choke]] where every new hat cuts the last.</p>`,

    'pitch-blend@ctrl': `
<p>The pitch comes from the highest-priority track that is [[sounding]], set by the [[blend-pad@ctrl|pad quadrant]]. Other tracks don't affect it, so the pitch always stays in tune with one track.</p>
<p>The default pitch mode. Paired with [[tone-blend@cross|Cross tone]], it gives blended timbres on a stable pitch: see [[kick-bass]].</p>`,

    'pitch-blend@cross': `
<p>The pitch is the weighted average of the sounding tracks' pitches, using the [[blend-pad@cross|pad shares]]. Two tracks a fifth apart give a note somewhere in between, out of tune with both.</p>
<p>This is intended: it produces slides, bends and inharmonic hybrids. See [[bend-hybrid]]. If you want hybrids that stay in tune, switch this arc to Ctrl or Last.</p>
<p>[[tone-smooth]] also smooths the Cross pitch shares; [[pitch-glide]] smooths the result.</p>`,

    'pitch-blend@max': `
<p>For each operator, the pitch comes from the track that is loudest on that operator.</p>
<ul>
<li>The carrier gets that track's pitch sweep, scaled by the [[blend-pad@max|pad]].</li>
<li>The modulators are instead shifted up by a fixed amount, set by that track's [[pitch-env|Pitch Env]] depth and the pad, without a sweep.</li>
</ul>
<p>So in Max, the FM colour depends on Pitch Env and the pad position: a way to change the timbre from the pad. Paired with [[tone-blend@max|Max tone]], drums duck naturally while their colour shifts.</p>`,

    'pitch-blend@last': `
<p>The pitch follows the most recent hit, from any track. With [[pitch-glide]] up, the pitch slides from note to note: [[mono-synth|mono-synth slides]] across the three tracks.</p>
<p>Paired with [[tone-blend@max|Max tone]], drums duck naturally but the pitch jumps to each new hit, which is good for melodic percussion. A [[melody]] on one track cuts through the others.</p>`
  },

  // Sound recipes. settings rows: [control id, value, note]. base: start
  // from that recipe and change only the rows listed.
  sounds: [

    // ---------- Drums ----------
    { id: 'kick', label: 'Kick', kinds: ['drums'],
      summary: 'A punchy bass drum with a fast pitch drop.',
      settings: [
        ['pitch', '45–55 Hz', 'F♯1–A1'],
        ['pitch-env', '60–90'],
        ['pitch-env-steep', 'On', 'the zap'],
        ['env', '0.2–0.4 s'],
        ['shape', '0'],
        ['ratio', '2'],
        ['warp', '0–2', 'a touch gives click and body'],
        ['drive', 'Up to 0.45', 'for punch'],
        ['fltr-hz', 'LP ≈ 5.5 K', 'if Drive or Pitch Env is high'],
        ['noise', '0']
      ],
      body: `<p>The kick is a low tone with a steep [[pitch-env|pitch envelope]]: each hit starts high and drops fast to the base pitch. A touch of [[warp]] adds a click, [[drive]] adds punch.</p>
<p>Use the [[euclid|Euclidean]] pattern 16 / 4 / 0 for four on the floor, or 16 / 3 / 0 for a sparse, broken kick.</p>`,
      see: ['kick-boom', 'kick-techno', 'tom', 'kick-bass'] },

    { id: 'kick-boom', label: 'Long boomy kick', kinds: ['drums'], base: 'kick',
      summary: 'A long, booming kick with an even pitch fall.',
      settings: [
        ['env', '0.8–1.5 s'],
        ['pitch-env', '30–50'],
        ['pitch-env-steep', 'Off']
      ],
      body: `<p>A longer [[env]] and a shallower, straight pitch fall. Keep in mind that a long Env keeps the track [[sounding]], so it stays in the blend longer and can cover other tracks.</p>` },

    { id: 'kick-techno', label: 'Hard techno kick', kinds: ['drums', 'chaotic'], base: 'kick',
      summary: 'A driven, distorted kick.',
      settings: [
        ['drive', '0.4–0.5'],
        ['pitch-env', '100'],
        ['dist-mode', 'Fold', 'on top'],
        ['dist-amount', 'To taste']
      ],
      body: `<p>Push [[drive]] and the pitch envelope to the top, then add the global [[dist-mode|Fold]]. Fold applies to the whole voice, so it affects the other tracks too.</p>` },

    { id: 'snare', label: 'Snare', kinds: ['drums'],
      summary: 'Body plus a noise layer, with a short snap.',
      settings: [
        ['pitch', '180–220 Hz', 'F♯3–A3. The noise then sits around 2–2.6 kHz'],
        ['pitch-env', '15–30'],
        ['pitch-env-steep', 'On', 'the snap'],
        ['env', '0.15–0.25 s'],
        ['shape', '0'],
        ['ratio', '1', 'fader at the bottom'],
        ['warp', '0', 'more gets tonal and metallic'],
        ['noise', '0.45–0.50'],
        ['fltr-hz', 'HP 220–360 Hz', 'thins out the body']
      ],
      body: `<p>Most of a snare is [[noise]]. The noise band follows the [[pitch]], so the pitch sets both the body and the brightness of the rattle.</p>
<p>For a backbeat, use 16 / 2 / 4 on the [[sec-ring|ring]]: snare on 2 and 4.</p>`,
      see: ['snare-gritty', 'clap'] },

    { id: 'snare-gritty', label: 'Gritty snare', kinds: ['drums', 'chaotic'], base: 'snare',
      summary: 'Feedback grit instead of noise.',
      settings: [
        ['warp', '65–75', 'feedback grit'],
        ['noise', '0', 'the grit replaces it']
      ],
      body: `<p>At high [[warp]], the top of the FM chain feeds back on itself and makes its own noise. Expect a more metallic tone than with a noise layer.</p>` },

    { id: 'clap', label: 'Clap', kinds: ['drums'], base: 'snare',
      summary: 'A short noise burst, thickened by the echo.',
      settings: [
        ['pitch-env', '0'],
        ['noise', '0.5'],
        ['env', 'Short'],
        ['fltr-hz', 'HP ≈ 360 Hz'],
        ['echo-send', 'A little'],
        ['echo-time', 'Short', 'e.g. 1/32']
      ],
      body: `<p>A clap is a snare without the pitch snap. A little [[echo-send|echo]] with a short [[echo-time]] smears it into the multiple hits of a real clap.</p>` },

    { id: 'hat-closed', label: 'Closed hat', kinds: ['drums'],
      summary: 'A short, bright tick of FM and noise.',
      settings: [
        ['pitch', '300–420 Hz', 'D4–G♯4. The noise then sits around 4–5 kHz'],
        ['env', '0.03–0.06 s'],
        ['shape', '0'],
        ['ratio', '3–4'],
        ['warp', '10–15'],
        ['noise', '0.35–0.45'],
        ['fltr-hz', 'HP 550–920 Hz']
      ],
      body: `<p>Avoid [[warp]] 80+ at ratios 6–7, which gets very harsh.</p>
<p>For off-beat hats, use 16 / 4 / 2; for dense hats, 16 / 11 / 0. [[skip]] makes them feel played.</p>`,
      see: ['hat-open', 'hat-metal', 'hat-choke'] },

    { id: 'hat-open', label: 'Open hat', kinds: ['drums'], base: 'hat-closed',
      summary: 'The closed hat, left to ring.',
      settings: [
        ['env', '0.3–0.5 s']
      ],
      body: `<p>Put it on a different track from the closed hat and let the blend choke one with the other: see [[hat-choke]].</p>` },

    { id: 'hat-metal', label: 'Metallic hat or cymbal', kinds: ['drums', 'metallic'], base: 'hat-closed',
      summary: 'Square-wave clang at an in-between ratio.',
      settings: [
        ['ratio-integer', 'Off'],
        ['ratio', '1.4–1.6 or 3.5–4.5'],
        ['warp-hard', 'On'],
        ['fltr-hz', 'HP ≈ 720 Hz']
      ],
      body: `<p>[[warp-hard|Hard]] at an in-between [[ratio]] gives ring-modulated clang, the classic way to build cymbals from square waves. Lengthen [[env]] for a cymbal.</p>` },

    { id: 'hat-choke', label: 'Hat choke', kinds: ['drums'], setup: true,
      summary: 'An open hat that is cut by the closed hat, across two tracks.',
      settings: [
        ['track-pads', 'A: closed hat · B: open hat'],
        ['tone-blend', 'Last', 'each new hat cuts the previous one'],
        ['blend-pad', 'Top left', 'only for the Ctrl variant: A has priority']
      ],
      body: `<p>Build a [[hat-closed|closed hat]] on one track and an [[hat-open|open hat]] on another.</p>
<ul>
<li>With the tone arc on [[tone-blend@last|Last]], each new hat cuts the previous one, like a real hi-hat.</li>
<li>With [[tone-blend@ctrl|Ctrl]] and the closed hat's track given priority (thumb top left when it is on A), the closed hat always cuts the open hat, but not the other way round.</li>
</ul>` },

    { id: 'tom', label: 'Tom', kinds: ['drums'],
      summary: 'A tuned drum with a gentle pitch fall.',
      settings: [
        ['pitch', '80–200 Hz', 'E2–G3'],
        ['pitch-env', '20–40'],
        ['pitch-env-steep', 'Off'],
        ['env', '0.3–0.5 s'],
        ['ratio', '1–2'],
        ['warp', '0–2'],
        ['drive', '0.1–0.2', 'adds weight']
      ],
      body: `<p>Toms are tuned, so they work well with [[step-pitch|per-step pitch]]: one track can play a whole tom fill.</p>` },

    { id: 'rim', label: 'Rim / clave', kinds: ['drums', 'metallic'],
      summary: 'A very short, woody click.',
      settings: [
        ['pitch', '400–800 Hz'],
        ['env', '0.02–0.05 s'],
        ['ratio-integer', 'Off'],
        ['ratio', '≈ 3.5'],
        ['warp', '≈ 10'],
        ['noise', '0']
      ],
      body: `<p>An in-between [[ratio]] at a very short [[env]]. Try the tresillo, 8 / 3 / 0, on the ring.</p>` },

    { id: 'cowbell', label: 'Cowbell', kinds: ['drums', 'metallic'],
      summary: 'Two square waves about a fifth apart.',
      settings: [
        ['warp-hard', 'On'],
        ['ratio-integer', 'Off'],
        ['ratio', '≈ 1.48'],
        ['pitch', '≈ 540 Hz', 'C♯5'],
        ['env', '0.1–0.2 s'],
        ['fltr-hz', 'LP ≈ 3.5 K']
      ],
      body: `<p>The classic recipe: [[warp-hard|Hard]] compares two square-like waves a ratio of about 1.48 apart, roughly a fifth. The low-pass takes the edge off the aliasing.</p>`,
      see: ['rim', 'hat-metal', 'bell'] },

    // ---------- Melodic ----------
    { id: 'bass', label: 'Bass', kinds: ['melodic'],
      summary: 'A filtered FM bass with room for grit.',
      settings: [
        ['pitch', 'Below 130 Hz'],
        ['shape', '0'],
        ['env', 'To taste', 'or Env Sync 1/8 or 1/4'],
        ['warp', 'Up to ~45'],
        ['drive', 'Up to 0.6'],
        ['fltr-hz', 'LP 400 Hz – 2.3 K'],
        ['fltr-q', '0.3–0.5']
      ],
      body: `<p>[[warp]] and [[drive]] add growl; the low-pass keeps it from getting harsh. Turn [[pitch-scale]] on and play the fader, or set [[step-pitch|per-step pitches]] for a bass line.</p>`,
      see: ['bass-acid', 'bass-square', 'kick-bass', 'mono-synth'] },

    { id: 'bass-acid', label: 'Acid bass', kinds: ['melodic'], base: 'bass',
      summary: 'The bass, with a filter sweep on every note.',
      settings: [
        ['fltr-env', 'On']
      ],
      body: `<p>[[fltr-env]] opens the filter fully at each hit and closes it as the note decays. Play with [[fltr-hz]], [[fltr-q]] and [[env]] while it runs. [[pitch-glide]] with the pitch arc on [[pitch-blend@last|Last]] adds slides.</p>` },

    { id: 'bass-square', label: 'Square bass', kinds: ['melodic', 'waveforms'], base: 'bass',
      summary: 'A clean square wave under the same low-pass.',
      settings: [
        ['warp-hard', 'On'],
        ['ratio', '2', 'Ratio Integer on'],
        ['warp', '0–5']
      ],
      body: `<p>[[warp-hard|Hard]] with [[ratio]] 2 is a clean [[square]] whatever the Warp, and it stays square all through the decay.</p>` },

    { id: 'lead', label: 'Smooth lead', kinds: ['melodic'],
      summary: 'Higher tones that stay smooth at the top.',
      settings: [
        ['pitch', 'Above 300 Hz'],
        ['ratio-integer', 'On'],
        ['ratio', '2–3'],
        ['warp', '5–12'],
        ['fltr-hz', 'LP 3.5 K – 5.5 K'],
        ['noise', 'Below 0.5', 'only with the filter']
      ],
      body: `<p>High [[warp]] at a high pitch gets harsh fast, so leads stay moderate and sit under a low-pass. [[warp-hard|Hard]] always sounds best with one.</p>` },

    { id: 'pluck', label: 'Pluck', kinds: ['melodic'], draft: true,
      summary: 'Bright at the start, purer as it decays.',
      settings: [
        ['shape', '0'],
        ['env', '0.3–0.8 s'],
        ['ratio', '1–2', 'Ratio Integer on'],
        ['warp', '5–10'],
        ['fltr-hz', 'LP 1.1–2.3 K'],
        ['fltr-env', 'On']
      ],
      body: `<p>Every track already plucks: [[env-brightness|the brightness follows the loudness]], so a hit starts bright and gets purer as it decays. More [[warp]] makes a stronger pluck; [[fltr-env]] adds the classic filter "wow".</p>` },

    { id: 'organ', label: 'Organ', kinds: ['melodic', 'waveforms'],
      summary: 'A fundamental plus one harmonic, added side by side.',
      settings: [
        ['model', '1'],
        ['ratio-integer', 'On'],
        ['ratio', '2 or 3', '2 adds the octave, 3 the 12th'],
        ['warp', '0', 'more adds feedback buzz'],
        ['env', 'Long', 'so it sustains'],
        ['shape', '≈ 0.5']
      ],
      body: `<p>At [[model]] 1 there is no FM: [[ratio]] works like an organ drawbar, picking which harmonic is added. Model is global, so all three tracks become organs. Morph Model between snapshots to slide between FM and organ.</p>` },

    { id: 'mono-synth', label: 'Mono synth across three tracks', kinds: ['melodic'], setup: true,
      summary: 'Three tracks played as one monophonic synth with slides.',
      settings: [
        ['tone-blend', 'Last'],
        ['pitch-blend', 'Last'],
        ['pitch-glide', 'Up', 'for slides']
      ],
      body: `<p>Give each track the same sound and spread a line over their rings, or play the three [[midi-in|MIDI channels]]. With both arcs on Last, every hit cuts the one before and takes over the pitch. [[pitch-glide]] slides between them, while each hit's [[pitch-env|pitch envelope]] stays unglided.</p>` },

    { id: 'melody', label: 'One-track melody', kinds: ['melodic'], setup: true,
      summary: 'A melody on one ring, with its own pitch per step.',
      settings: [
        ['pitch-scale', 'On'],
        ['step-pitch', 'Per step'],
        ['onsets', '0', 'only manual steps'],
        ['pitch-blend', 'Last', 'so it cuts through']
      ],
      body: `<p>Tap in [[steps|manual steps]], then hold each one and tap a note on the scale fader. With the pitch arc on [[pitch-blend@last|Last]], the melody cuts through the other tracks.</p>` },

    // ---------- Waveforms ----------
    { id: 'sine', label: 'Sine', kinds: ['waveforms'],
      summary: 'A very soft, almost pure tone.',
      settings: [
        ['warp', '0'],
        ['drive', '0'],
        ['fltr-hz', 'LP ≈ 2.3 K or lower', 'for an almost pure sine']
      ],
      body: `<p>The oscillators are not pure sines: each half of the wave is a parabola, which adds a faint touch of odd harmonics. With [[warp]] at 0 a track sounds like a very soft triangle. A low-pass takes the rest away.</p>`,
      waveform: true },

    { id: 'triangle', label: 'Triangle', kinds: ['waveforms'],
      summary: 'Closest match to a triangle\'s harmonics.',
      settings: [
        ['warp', '0'],
        ['drive', '0.10–0.15', 'stable through the decay']
      ],
      variants: [
        ['FM version', 'Ratio 2 (Integer), Warp 1. It gets softer as the note decays.']
      ],
      body: `<p>[[drive]] rounds the wave into a triangle and keeps that shape all through the decay.</p>`,
      waveform: true },

    { id: 'square', label: 'Square', kinds: ['waveforms'],
      summary: 'Almost an ideal square, buzzy and bright.',
      settings: [
        ['warp-hard', 'On'],
        ['ratio', '2', 'Ratio Integer on'],
        ['warp', '0–5'],
        ['fltr-hz', 'LP ≈ 2.3 K', 'to tame it']
      ],
      variants: [
        ['Rounded square', 'Warp 0, Drive 1.00. An overdriven sine with a softer top end.'],
        ['FM square', 'Ratio 2, Warp ≈ 4. Soft, shaped like a hollow clarinet.']
      ],
      body: `<p>[[warp-hard|Hard]] with [[ratio]] 2 stays square whatever the Warp and through the whole decay.</p>`,
      waveform: true },

    { id: 'pulse', label: 'Pulse / PWM', kinds: ['waveforms'],
      summary: 'A pulse whose width sweeps as the note decays.',
      settings: [
        ['warp-hard', 'On'],
        ['ratio', '1', 'Ratio Integer on'],
        ['warp', '3–10', 'sets the width; ≈ 5 is square']
      ],
      body: `<p>With [[warp-hard|Hard]] and [[ratio]] 1, [[warp]] sets the pulse width. The modulation follows the envelope, so the width sweeps as the note decays: a built-in PWM sweep. Start at Warp ≈ 10 to hear it pass through square. At Warp 0 it is silent.</p>`,
      waveform: true },

    { id: 'saw', label: 'Saw', kinds: ['waveforms'],
      summary: 'A soft, filtered-sounding saw.',
      settings: [
        ['ratio', '1', 'Ratio Integer on'],
        ['warp', '2–3']
      ],
      variants: [
        ['Fuller saw', 'Add Drive ≈ 0.3. It fills in the upper harmonics, closer to a real saw.'],
        ['Brassy saw', 'Ratio 1, Warp ≈ 10. Bright and brassy.']
      ],
      body: `<p>[[ratio]] 1 adds all harmonics. Being FM, the saw follows the envelope: it is most saw-like at the start of each hit.</p>`,
      waveform: true },

    // ---------- Metallic ----------
    { id: 'bell', label: 'Bell', kinds: ['metallic'], draft: true,
      summary: 'An inharmonic, ringing tone.',
      settings: [
        ['ratio-integer', 'Off'],
        ['ratio', '≈ 1.41 or ≈ 3.7'],
        ['warp', '5–20'],
        ['pitch', '300–800 Hz'],
        ['env', '1–3 s'],
        ['shape', '0'],
        ['fltr-hz', 'LP 3.5–5.5 K', 'if it gets harsh']
      ],
      body: `<p>In-between [[ratio|ratios]] give inharmonic partials, and [[warp]] 5–20 is the bell-like range. A long [[env]] lets it ring; because [[env-brightness|brightness follows loudness]], it starts as a bright strike and decays into a purer tone.</p>` },

    // ---------- Chaotic ----------
    { id: 'industrial', label: 'Feedback grit hit', kinds: ['chaotic'], draft: true,
      summary: 'A low, noisy, distorted hit.',
      settings: [
        ['pitch', '50–150 Hz', 'high Warp works best on low notes'],
        ['warp', '60–100', 'feedback'],
        ['env', '0.1–0.3 s'],
        ['shape', '0'],
        ['dist-mode', 'Crush or Fold'],
        ['dist-amount', 'To taste'],
        ['fltr-hz', 'LP', 'if it gets too harsh']
      ],
      body: `<p>At the top of its range, [[warp]] makes the FM chain feed back into grit and noise. It gets harsh fast at high pitch, so stay low, then add [[dist-mode|Crush or Fold]].</p>` },

    { id: 'random-groove', label: 'Never-repeating groove', kinds: ['chaotic', 'drums'], setup: true,
      summary: 'Loops of different lengths, with hits that drop out at random.',
      settings: [
        ['length', 'A 16 · B 12 · C 10'],
        ['skip', 'On', 'on one or more tracks']
      ],
      body: `<p>Different [[length|loop lengths]] drift against each other and only line up again after many bars: see [[polyrhythm|polyrhythms]]. [[skip]] then drops hits at random, so the groove never repeats exactly. Try [[tone-blend@cross|Cross]] for overlaps that change every time.</p>` },

    // ---------- Textures ----------
    { id: 'swell', label: 'Reverse swell', kinds: ['textures'], draft: true,
      summary: 'A slow rise that ends suddenly.',
      settings: [
        ['shape', '1'],
        ['env', '1–2 s', 'or Env Sync 1/2 or 1 bar'],
        ['warp', '2–10'],
        ['fltr-hz', 'LP 1.1–3.5 K'],
        ['echo-send', 'Some'],
        ['echo-fb', '0.5 or more']
      ],
      body: `<p>[[shape]] at 1 gives a slow swell with a sudden end. The brightness swells with it, because [[env-brightness|the modulation follows the envelope]]. The [[echo-send|echo]] carries the tail past the cut.</p>` },

    { id: 'hybrid-drums', label: 'Morphing drums', kinds: ['in-betweens', 'textures'], setup: true,
      summary: 'Overlapping drum hits that melt into one changing sound.',
      settings: [
        ['tone-blend', 'Cross'],
        ['pitch-blend', 'Cross'],
        ['tone-smooth', 'Long', 'slow morphs'],
        ['blend-pad', 'Move or automate it']
      ],
      body: `<p>Build three different drums and let them overlap. In [[tone-blend@cross|Cross]], tones and pitches merge: each hit sits somewhere between the tracks, depending on what else is sounding and on the [[blend-pad@cross|pad]]. A long [[tone-smooth]] makes the handovers sweep.</p>
<p>Store pad positions in [[snapshot-pads|snapshots]] and recall them with [[morph]] on bar for blends that change over a bar.</p>` },

    { id: 'kick-bass', label: 'Between a kick and a bass', kinds: ['in-betweens'], setup: true,
      summary: 'Blended timbres on a stable pitch.',
      settings: [
        ['track-pads', 'A: kick · B: bass'],
        ['tone-blend', 'Cross'],
        ['pitch-blend', 'Ctrl', 'pitch stays with the priority track'],
        ['blend-pad', 'Between A and B']
      ],
      body: `<p>A [[kick]] on one track and a [[bass]] on another. With [[tone-blend@cross|Cross tone]] their tones mix where they overlap, while [[pitch-blend@ctrl|Ctrl pitch]] keeps the note in tune. Slide the thumb between A and B to move the sound between the two.</p>` },

    { id: 'bend-hybrid', label: 'Bent in-betweens', kinds: ['in-betweens', 'chaotic'], setup: true,
      summary: 'Notes that land between two tracks\' pitches.',
      settings: [
        ['pitch-blend', 'Cross'],
        ['pitch', 'Tracks a fifth apart'],
        ['pitch-glide', 'Up', 'for slides']
      ],
      body: `<p>In [[pitch-blend@cross|Cross pitch]], overlapping tracks give the weighted average of their pitches: notes in between, out of tune with both. With [[pitch-glide]], every overlap becomes a slide or bend. Use it for bass lines that bend between notes.</p>` },

    { id: 'build-up', label: 'Filter build-up', kinds: ['textures'], setup: true,
      summary: 'A slow high-pass sweep between two snapshots.',
      settings: [
        ['snapshot-pads', 'III: high-pass on all tracks · IV: open'],
        ['fltr-hz', 'HP in III, off in IV'],
        ['morph', 'bar']
      ],
      body: `<p>Set a high-pass on every track in snapshot III, open the filters in IV, and recall IV with [[morph]] on bar. The rhythm stays; the sound sweeps open over a bar.</p>` },

    { id: 'breakdown', label: 'Breakdown', kinds: ['textures'], setup: true,
      summary: 'Drop the kick and let the echoes ring.',
      settings: [
        ['play-stop', 'Kick track stopped'],
        ['echo-send', 'Higher on the other tracks']
      ],
      body: `<p>Copy your groove to a spare snapshot with [[copy]], stop the kick track and raise the [[echo-send|echo sends]]. Play/stop switches at once on recall, while the sends glide over the [[morph]] time.</p>` },

    { id: 'timbre-melt', label: 'Waveform melt', kinds: ['textures', 'in-betweens'], setup: true,
      summary: 'The same pattern, melting from one timbre to another.',
      settings: [
        ['snapshot-pads', 'Same patterns, different sound'],
        ['ratio', 'Different per snapshot'],
        ['warp', 'Different per snapshot'],
        ['morph', 'bar']
      ],
      body: `<p>Keep the patterns and change [[ratio]], [[warp]] and [[warp-hard|Hard]] between two snapshots. With [[morph]] on bar you hear the waveform melt from one to the other. Ratio and Warp glide; Hard switches at the start.</p>
<p>For a sudden change instead, switch [[dist-mode|Crush ↔ Fold]] between snapshots: it switches instantly.</p>` }
  ],

  // Kinds of sound. controls: [control id, why it matters for this kind].
  kinds: [
    { id: 'drums', label: 'Drums and percussion',
      summary: 'Kicks, snares, hats, toms: short hits with a strong attack.',
      body: `<p>Drums are where pritoki starts. Every track has an envelope that drives its loudness and brightness at once, so short hits come out as natural FM drums: bright at the start, purer as they decay.</p>
<p>The [[sec-ring|rings]] generate grooves from a count of hits, and the default blend, [[tone-blend@max|Max]], lets overlapping hits duck each other like a drum machine.</p>`,
      controls: [
        ['env', 'Short: 0.02–0.5 s'],
        ['shape', '0: instant attack'],
        ['pitch-env', 'The pitch drop of kicks, snares, toms'],
        ['pitch-env-steep', 'The kick "zap"'],
        ['noise', 'The rattle of snares and hats'],
        ['fltr-hz', 'High-pass to thin snares and hats'],
        ['onsets', 'Euclidean patterns'],
        ['tone-blend', 'Max to duck, Ctrl or Last to choke']
      ],
      steps: `<ol>
<li>Start with a [[kick]] on A, a [[snare]] on B and a [[hat-closed|closed hat]] on C.</li>
<li>On the rings: A 16 / 4 / 0, B 16 / 2 / 4, C 16 / 4 / 2. See [[euclid]].</li>
<li>Try the tone arc on [[tone-blend@ctrl|Ctrl]] or [[tone-blend@last|Last]] if hits smear together.</li>
<li>Copy the groove to the other [[snapshot-pads|snapshots]] and vary it: see [[song-from-groove]].</li>
</ol>`,
      concepts: ['euclid', 'env-brightness', 'sounding'] },

    { id: 'melodic', label: 'Melodic: bass lines and leads',
      summary: 'Notes in key, slides, and lines spread over three tracks.',
      body: `<p>For melodic parts, keep the pitch in tune and decide how notes hand over. [[pitch-scale]] locks the fader to a scale, [[step-pitch|per-step pitch]] turns a ring into a melody, and the pitch arc decides which track's pitch you hear.</p>
<p>Whole-number [[ratio|ratios]] keep FM sounds harmonic. Keep [[pitch-env]] at 0 for a steady pitch.</p>`,
      controls: [
        ['pitch-scale', 'Keeps everything in key'],
        ['step-pitch', 'A melody on one ring'],
        ['ratio-integer', 'On, so the timbre stays harmonic'],
        ['pitch-blend', 'Ctrl to stay in tune, Last for mono lines'],
        ['pitch-glide', 'Slides between notes'],
        ['env-sync', 'Note lengths at the tempo'],
        ['fltr-hz', 'A low-pass shapes basses and leads'],
        ['midi-in', 'Play the tracks from a keyboard']
      ],
      steps: `<ol>
<li>Make a [[bass]] on one track and turn [[pitch-scale]] on.</li>
<li>Tap in steps and give them pitches: see [[melody]].</li>
<li>For a line across all three tracks, set both arcs to Last: see [[mono-synth]].</li>
<li>Add [[pitch-glide]] for slides, or [[fltr-env]] for an [[bass-acid|acid]] pluck.</li>
</ol>`,
      concepts: ['blend-groups', 'arc-pairs'] },

    { id: 'metallic', label: 'Metallic and bell-like',
      summary: 'Inharmonic tones: bells, cowbells, cymbals, clangs.',
      body: `<p>Metallic sounds come from in-between [[ratio|ratios]]: the modulators no longer sit on the harmonics of the note, so the partials clash. Turn [[ratio-integer]] off and look between the whole numbers.</p>
<p>[[warp-hard|Hard]] turns that clash into square-wave ring modulation, the classic way to build cowbells and cymbals.</p>`,
      controls: [
        ['ratio-integer', 'Off'],
        ['ratio', 'In-between values, e.g. 1.41, 1.48, 3.5, 3.7'],
        ['warp', '5–20 is the bell-like range'],
        ['warp-hard', 'Square-wave clang'],
        ['fltr-hz', 'A low-pass tames Hard\'s aliasing'],
        ['env', 'Short for clicks, long for bells']
      ],
      steps: `<ol>
<li>Turn [[ratio-integer]] off and set [[ratio]] to about 1.48.</li>
<li>Turn [[warp-hard|Hard]] on: a [[cowbell]].</li>
<li>Move Ratio slowly: every value is a different metal.</li>
<li>Lengthen [[env]] and turn Hard off for a [[bell]].</li>
</ol>`,
      concepts: ['fm-chain'] },

    { id: 'waveforms', label: 'Classic waveforms',
      summary: 'Sine, triangle, square, pulse and saw from the FM voice.',
      body: `<p>The voice can imitate the classic analogue waveforms. Most waveform work happens at low [[warp]] (1–5), where the modulator starts to bend the carrier.</p>
<p>FM shapes follow the envelope, so they are most like the target at the start of a hit. For a sustained waveform use a longer [[env]]. Shapes made only with [[drive]], or with [[warp-hard|Hard]] and Ratio 2, hold through the whole decay.</p>`,
      controls: [
        ['warp', '0–10: most shaping happens at 1–5'],
        ['ratio', '1 saw-like, 2 square-like'],
        ['warp-hard', 'Clean square and pulse'],
        ['drive', 'Triangle and rounded square, stable through the decay'],
        ['model', '1 for organ-style additive tones']
      ],
      steps: `<ol>
<li>Set [[fltr-hz]] off ("--") and [[model]] to 0.</li>
<li>Pick a target: [[sine]], [[triangle]], [[square]], [[pulse]] or [[saw]].</li>
<li>Lengthen [[env]] to hear the shape sustain.</li>
</ol>`,
      concepts: ['fm-chain', 'env-brightness'] },

    { id: 'chaotic', label: 'Noisy and chaotic',
      summary: 'Feedback, grit, distortion, randomness and drift.',
      body: `<p>pritoki gets wild in several directions: high [[warp]] feeds the FM chain back on itself, [[warp-hard|Hard]] adds digital edges, [[dist-mode|Crush and Fold]] wreck the whole voice. On the rhythm side, [[skip]] and [[polyrhythm|different loop lengths]] keep the pattern from repeating, and [[pitch-blend@cross|Cross pitch]] makes overlaps land out of tune.</p>`,
      controls: [
        ['warp', '60–100: feedback grit and noise'],
        ['warp-hard', 'Buzzy, 8-bit, ring-modulated'],
        ['dist-mode', 'Crush or Fold'],
        ['dist-amount', 'How much'],
        ['skip', 'Random dropouts'],
        ['length', 'Different lengths per track'],
        ['pitch-blend', 'Cross for out-of-tune hybrids']
      ],
      steps: `<ol>
<li>Push [[warp]] above 60 on a low note.</li>
<li>Add [[dist-mode|Crush]] and turn up [[dist-amount|Amount]].</li>
<li>Set the rings to different lengths and turn [[skip]] on: see [[random-groove]].</li>
<li>Hop between snapshots with [[morph]] on hop for sudden cuts.</li>
</ol>`,
      concepts: ['polyrhythm', 'blend-tips'] },

    { id: 'textures', label: 'Textures and evolving sounds',
      summary: 'Swells, washes, slow morphs and long transitions.',
      body: `<p>Textures come from things that move slowly: swelling envelopes, echoes that keep ringing, blends that fade instead of cut, and snapshots that morph over a bar.</p>`,
      controls: [
        ['shape', 'Towards 1: slow swells'],
        ['env', 'Long'],
        ['echo-send', 'Feed the echo'],
        ['echo-fb', 'Let it ring'],
        ['tone-smooth', 'Long, so tones sweep between tracks'],
        ['tone-blend', 'Cross: tracks fade into each other'],
        ['morph', '1/2 or bar'],
        ['model', 'Morph it between snapshots']
      ],
      steps: `<ol>
<li>Make a [[swell]] on one track and raise its [[echo-send|echo send]].</li>
<li>Set the tone arc to [[tone-blend@cross|Cross]] and turn [[tone-smooth]] up.</li>
<li>Copy to another snapshot, change [[ratio]], [[warp]] or [[model]], and morph over a bar: see [[timbre-melt]].</li>
</ol>`,
      concepts: ['snapshot-contents', 'polyrhythm'] },

    { id: 'in-betweens', label: 'In-betweens: hybrid sounds',
      summary: 'Sounds that live between the tracks.',
      body: `<p>This is what pritoki is built for. The three tracks share [[one-voice|one voice]], so where they overlap you hear a sound that belongs to none of them: between a kick and a bass, between two pitches, between two timbres.</p>
<p>The [[tone-blend@cross|Cross]] mode is the main door. The pad sets the mix, [[tone-smooth]] sets how fast it moves, and [[morph|snapshots]] move the pad for you.</p>`,
      controls: [
        ['blend-pad', 'Where between the tracks'],
        ['tone-blend', 'Cross mixes the tones'],
        ['pitch-blend', 'Cross bends, Ctrl keeps in tune'],
        ['tone-smooth', 'How fast the handover is'],
        ['env', 'Longer Env = more overlap'],
        ['morph', 'Glides the pad between snapshots']
      ],
      steps: `<ol>
<li>Put two different sounds on two tracks, with overlapping hits.</li>
<li>Set the tone arc to Cross and move the [[blend-pad@cross|pad]] between them.</li>
<li>Choose the pitch arc: Ctrl for [[kick-bass|stable pitch]], Cross for [[bend-hybrid|bends]].</li>
<li>Store pad positions in snapshots and morph between them.</li>
</ol>`,
      concepts: ['one-voice', 'blend-groups', 'sounding', 'arc-pairs'] }
  ],

  // Background ideas, referenced from many pages.
  concepts: [
    { id: 'one-voice', label: 'One voice, three tracks',
      summary: 'Why overlapping hits fight over, share or hand over the sound.',
      body: `<p>pritoki has <b>one</b> FM voice: one oscillator chain, one noise source, one filter and one effects chain. The three tracks are not three synths. Each track is a set of sound settings plus its own envelopes, which its pattern triggers.</p>
<p>When only one track is sounding, the voice plays that track's sound. When two or three overlap, the voice has to decide whose envelopes and settings to use: that is [[blending]]. Overlapping hits don't simply layer. The result is a single sound that changes from moment to moment.</p>` },

    { id: 'blending', label: 'Blending',
      summary: 'How the voice decides what to play when tracks overlap.',
      body: `<p>Blending is the core of the instrument. It is controlled by:</p>
<ul>
<li>the [[blend-pad]], which sets each track's priority or share;</li>
<li>the [[tone-blend|tone arc]] and [[pitch-blend|pitch arc]], each with four [[ctrl|modes]];</li>
<li>[[tone-smooth]] and [[pitch-glide]], which set how fast the changes happen.</li>
</ul>
<p>Blending only acts between tracks that are [[sounding]] at the same moment. The settings it combines fall into two groups: see [[blend-groups]].</p>
<p>On iPhone, the pad and its controls are on the master page.</p>` },

    { id: 'sounding', label: 'What "sounding" means',
      summary: 'A track takes part in the blend until its envelope has decayed.',
      body: `<p>A track counts as sounding while its amplitude envelope is above a very low threshold. It starts just after its trigger and stops when its envelope has almost fully decayed.</p>
<p>So a track with a long [[env]] stays in the blend much longer than a short one. The pad and the blend modes only arbitrate between tracks that are sounding at the same moment.</p>` },

    { id: 'blend-groups', label: 'What gets blended',
      summary: 'The tone group and the pitch group, each with its own arc.',
      body: `<table class="vtable">
<tr><th>Group</th><th>Settings</th><th>Arc</th></tr>
<tr><td>Tone</td><td>Loudness of the carrier and each modulator, [[noise]], [[warp]], [[warp-hard|Hard]], [[drive]], [[fltr-hz]], [[fltr-env]], [[fltr-q]], [[pan]], [[echo-send|echo send]]</td><td>[[tone-blend]]</td></tr>
<tr><td>Pitch</td><td>[[pitch]], [[pitch-env|Pitch Env]] depth, [[ratio]]</td><td>[[pitch-blend]]</td></tr>
</table>
<p>[[env]] time, [[shape]] and [[pitch-env-steep|Steep]] are not blended: every track runs its own envelopes. Blending decides how those running envelopes are combined.</p>
<p>Global settings ([[model]], the [[sec-master|Echo, Dist and Out]] sections) are shared and not affected by blending.</p>` },

    { id: 'arc-pairs', label: 'Combining the two arcs',
      summary: 'Useful pairs of tone and pitch modes.',
      body: `<table class="vtable">
<tr><th>Tone</th><th>Pitch</th><th>Character</th></tr>
<tr><td>[[tone-blend@max|m Max]]</td><td>[[pitch-blend@ctrl|c Ctrl]]</td><td>Default. Natural overlaps, pitch always from the priority track</td></tr>
<tr><td>[[tone-blend@ctrl|c Ctrl]]</td><td>[[pitch-blend@ctrl|c Ctrl]]</td><td>Strict choke groups, one track at a time</td></tr>
<tr><td>[[tone-blend@last|l Last]]</td><td>[[pitch-blend@last|l Last]]</td><td>A monophonic synth across three tracks. Add Pitch Glide: [[mono-synth]]</td></tr>
<tr><td>[[tone-blend@cross|x Cross]]</td><td>[[pitch-blend@cross|x Cross]]</td><td>Full hybrid. Set Tone Smooth long for slow morphs: [[hybrid-drums]]</td></tr>
<tr><td>[[tone-blend@cross|x Cross]]</td><td>[[pitch-blend@ctrl|c Ctrl]]</td><td>Blended timbres on a stable pitch: [[kick-bass]]</td></tr>
<tr><td>[[tone-blend@max|m Max]]</td><td>[[pitch-blend@last|l Last]]</td><td>Drums duck, pitch jumps to each new hit: melodic percussion</td></tr>
</table>` },

    { id: 'blend-tips', label: 'When blending surprises you',
      summary: 'Silent tracks, smeared hits, out-of-tune hybrids.',
      body: `<ul>
<li><b>Silent track?</b> In [[blend-pad@max|Max]], check that the thumb isn't on the edge opposite that track. In [[tone-blend@ctrl|Ctrl]], the track may be sounding underneath a higher-priority track with a long [[env]].</li>
<li><b>Hits smearing together?</b> Shorten the Env of the long track, or switch the tone arc to Ctrl or Last.</li>
<li><b>Out-of-tune hybrids?</b> That's [[pitch-blend@cross|Cross pitch]]. Switch the pitch arc to Ctrl or Last.</li>
<li><b>Three equal parts in Cross?</b> Put the thumb about a third down from the top, not at the centre: see [[blend-pad@cross]].</li>
<li><b>Blends that change over a bar?</b> Automate the pad, or [[morph]] between snapshots with different pad positions.</li>
</ul>` },

    { id: 'fm-chain', label: 'How a track makes sound',
      summary: 'Carrier, modulators, and what Ratio, Warp, Hard and Model do to them.',
      body: `<p>The voice is a chain of oscillators (operators):</p>
<p class="chain">modulators → carrier → (Hard) → + Noise → Filter → Drive → Amp</p>
<ul>
<li>The <b>carrier</b> is the oscillator you hear. It plays at the track's [[pitch]].</li>
<li>The <b>modulators</b> run at Pitch × [[ratio]]. Each one bends the shape of the wave of the oscillator below it. This is phase modulation, the classic "FM" sound.</li>
<li>[[warp]] sets how hard they bend it. [[warp-hard]] replaces the smooth output with a hard-edged digital one.</li>
<li>[[model]] (global) mixes the modulators straight into the output instead.</li>
</ul>
<p>The oscillators are not pure sines: each half of the wave is a parabola, adding a faint touch of odd harmonics. With Warp at 0 a track sounds like a very soft triangle.</p>
<p>After the track, the whole voice goes through the global stages: see [[signal-chain]].</p>` },

    { id: 'env-brightness', label: 'Brightness follows loudness',
      summary: 'One envelope drives loudness, modulation and noise together.',
      body: `<p>One envelope, set by [[env]] and [[shape]], drives the whole track: the loudness, the depth of the modulation and the noise. So the brightness follows the loudness. A hit starts bright and gets purer as it decays, like a plucked string. This is the classic FM drum and [[pluck]] character.</p>
<ul>
<li>More [[warp]] gives a stronger pluck at the start of each hit.</li>
<li>FM waveforms are most like their target at the start of a hit. For a steady shape, use a longer Env, or shape the wave with [[drive]] instead.</li>
<li>With Shape at 1, the brightness swells in with the loudness: see [[swell]].</li>
</ul>` },

    { id: 'signal-chain', label: 'The global signal chain',
      summary: 'What happens to the voice after the tracks are blended.',
      body: `<p class="chain">Blended voice → Drive → Crush / Fold → Amp envelope → Echo → Output</p>
<ul>
<li>[[drive]] and [[dist-mode|Crush / Fold]] come before the amp envelope, so their character holds through the decay.</li>
<li>The [[echo-send|echo]] comes after it, so tails ring on after the hit.</li>
<li>At the output, a fixed high-pass removes rumble below 25 Hz and a limiter keeps the level in check: see [[volume]].</li>
</ul>
<p>Width comes from [[stereo]] and [[pan]].</p>` },

    { id: 'euclid', label: 'Euclidean rhythms',
      summary: 'Spread a number of hits as evenly as possible over a loop.',
      body: `<p>You set how many hits ([[onsets]]) to spread over the loop ([[length]]), and pritoki spaces them as evenly as possible. The first hit is on step 1, then [[offset]] shifts the pattern.</p>
<table class="vtable mono">
<tr><th>L / O / Off</th><th>Pattern</th><th>Use</th></tr>
<tr><td>16 / 4 / 0</td><td>x...x...x...x...</td><td>Four on the floor</td></tr>
<tr><td>16 / 2 / 4</td><td>....x.......x...</td><td>Backbeat</td></tr>
<tr><td>16 / 4 / 2</td><td>..x...x...x...x.</td><td>Off-beat hats</td></tr>
<tr><td>16 / 8 / 1</td><td>.x.x.x.x.x.x.x.x</td><td>Off-beat 16ths</td></tr>
<tr><td>8 / 3 / 0</td><td>x..x..x.</td><td>Tresillo (3-3-2)</td></tr>
<tr><td>16 / 3 / 0</td><td>x.....x....x....</td><td>Sparse, broken kick</td></tr>
<tr><td>16 / 5 / 0</td><td>x...x..x..x..x..</td><td>Driving, syncopated</td></tr>
<tr><td>16 / 7 / 0</td><td>x..x.x.x..x.x.x.</td><td>Busy, Afro-Latin feel</td></tr>
<tr><td>12 / 5 / 0</td><td>x..x.x..x.x.</td><td>A 6/8 shuffle</td></tr>
<tr><td>16 / 11 / 0</td><td>x.xx.xx.xx.xx.xx</td><td>Dense hats</td></tr>
</table>
<p>Add [[steps|manual steps]] on top: a step plays if either source has a hit on it.</p>` },

    { id: 'polyrhythm', label: 'Polyrhythms',
      summary: 'Different loop lengths per track drift against each other.',
      body: `<p>Give the tracks different [[length|loop lengths]]. For example, A at 16, B at 12 and C at 10 steps drift against each other and line up again only after the least common multiple of the lengths. It is a simple way to get long, evolving grooves from short patterns.</p>
<p>All loops count from the start of the song position, so the tracks stay in sync with each other even when you change a length. See [[random-groove]].</p>` },

    { id: 'snapshot-model', label: 'How snapshots work',
      summary: 'No save button: edits always belong to the active snapshot.',
      body: `<ol>
<li>You are in a snapshot, say I, and edit the sound, the patterns, the blend.</li>
<li>You tap II. Your edits are kept in I, and II is recalled.</li>
<li>When you come back to I, it is exactly as you left it.</li>
</ol>
<ul>
<li><b>There is no revert.</b> To try something risky, [[copy]] the snapshot to a spare pad first.</li>
<li>On first start, or after a new preset, all four snapshots hold the same state and I is active.</li>
</ul>
<p>See [[snapshot-contents]] and [[presets]].</p>` },

    { id: 'snapshot-contents', label: 'What a snapshot stores',
      summary: 'The rhythm changes at once; the sound glides.',
      body: `<table class="vtable">
<tr><th>Switches instantly</th><th>Morphs</th></tr>
<tr><td>Patterns: [[length]], [[onsets]], [[offset]], [[play-stop|play/stop]], [[skip]]</td><td>[[pitch]] (the fader)</td></tr>
<tr><td>[[steps|Manual steps]] and [[step-pitch|per-step pitches]]</td><td>[[pitch-env]] and [[pitch-env-steep|Steep]]</td></tr>
<tr><td>[[octave]]</td><td>[[ratio]], [[warp]]</td></tr>
<tr><td>[[warp-hard|Warp Hard]], [[fltr-env]]</td><td>[[fltr-hz]], [[fltr-q]], [[noise]], [[drive]]</td></tr>
<tr><td>[[swing]]</td><td>[[env]], [[shape]], [[pan]], [[echo-send|Echo send]]</td></tr>
<tr><td>[[echo-time|Echo time]], [[echo-fb|feedback]]</td><td>[[blend-pad|Blend pad]] position</td></tr>
<tr><td>[[dist-mode|Crush / Fold]] and [[dist-amount|amount]]</td><td>[[model]]</td></tr>
<tr><td>[[stereo]], [[volume]]</td><td>Tempo (standalone only)</td></tr>
<tr><td>[[tone-smooth]], [[pitch-glide]]</td><td></td></tr>
</table>
<p>Switched at the start of a morph: the [[tone-blend|Tone]] and [[pitch-blend|Pitch Blend Modes]], [[ratio-integer]], [[pitch-scale]] and [[env-sync]].</p>
<p>Not stored: [[run|Run]], the MIDI channels, the [[morph]] setting itself and the pitch fader [[lock]].</p>` },

    { id: 'presets', label: 'Snapshots and presets',
      summary: 'A preset holds all four snapshots.',
      body: `<ul>
<li><b>Saving</b> a preset saves the four snapshots, with the active one as it is right now, and remembers which one was active.</li>
<li><b>Loading</b> a preset switches instantly, with no [[morph]].</li>
<li><b>New preset</b> resets the sound to a simple starting point and fills all four snapshots with it.</li>
</ul>
<p>The pitch fader scale ([[pitch-scale]]) is saved with the preset.</p>` },

    { id: 'song-from-groove', label: 'A song from one groove',
      summary: 'Build intro, verse, break and drop from four snapshots.',
      body: `<ol>
<li>Make the main groove in I.</li>
<li>[[copy|Copy]] I to II, III and IV.</li>
<li>Change each copy: stop a track for a [[breakdown]], add [[onsets]] or change the [[offset]] for a fill, open the filter for a [[build-up]], change the blend modes for a different feel.</li>
<li>Play through them with [[morph]] on 1/2 or bar.</li>
</ol>
<p><b>Performance tips</b></p>
<ul>
<li>Use hop for cuts in time with the beat. The pads fire on touch-down, so tap slightly ahead of the beat.</li>
<li>Recall a snapshot mid-morph to change direction. Rock between two pads to scrub between two sounds.</li>
<li>Before experimenting live, copy the current snapshot to a spare pad.</li>
</ul>` },

    { id: 'host-standalone', label: 'Standalone and in a host',
      summary: 'Who runs the clock, and what is hidden in a host.',
      body: `<p><b>Standalone</b> on iPhone, iPad and Mac, pritoki has its own clock: [[run]], [[bpm]] and [[swing]]. It can also follow MIDI clock or Link: see [[clock-source]].</p>
<p><b>In a host</b> (AUM, GarageBand, Logic…), the host's transport and tempo drive the sequencer. Run and BPM are hidden; only Swing is shown. The patterns follow the host's song position, so they stay in sync when you jump around the timeline. The host saves the sound, patterns and snapshots with your project.</p>
<p>Tracks can also be played from [[midi-in|MIDI]] in both cases.</p>` }
  ]
};
