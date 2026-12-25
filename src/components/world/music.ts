const STEP = 60 / 76 / 2;
const STEPS_PER_BAR = 8;
const LOOKAHEAD = 0.3;
const VOLUME = 0.9;

// An original tune, one row per bar. Numbers are MIDI notes, 0 is a rest.
const CHORDS = [
  [48, 55, 60, 64], [47, 55, 59, 62], [45, 52, 57, 60], [40, 52, 55, 59],
  [41, 53, 57, 60], [48, 55, 60, 64], [38, 50, 57, 65], [43, 55, 59, 62],
];
const MELODY = [
  [76, 0, 79, 0, 0, 76, 74, 0], [74, 0, 0, 71, 0, 74, 0, 0], [72, 0, 76, 0, 0, 81, 79, 0], [76, 0, 0, 0, 74, 0, 71, 0],
  [69, 0, 72, 0, 0, 77, 76, 0], [76, 0, 74, 72, 0, 67, 0, 0], [74, 0, 77, 0, 0, 81, 79, 77], [74, 0, 0, 0, 0, 0, 0, 0],
];
const PICKING = [0, 2, 1, 3, 2, 3, 1, 2];

const frequency = (note: number) => 440 * 2 ** ((note - 69) / 12);

/** A quiet music box played live with Web Audio, so there is no file to download. Must be started from a click. */
export function startMusic(context = new AudioContext()) {
  const master = context.createGain();
  master.gain.setValueAtTime(0.0001, context.currentTime);
  master.gain.exponentialRampToValueAtTime(VOLUME, context.currentTime + 1.5);
  const warmth = context.createBiquadFilter();
  warmth.type = "lowpass";
  warmth.frequency.value = 3200;
  const echo = context.createDelay(1);
  echo.delayTime.value = STEP * 1.5;
  const echoLevel = context.createGain();
  echoLevel.gain.value = 0.28;
  warmth.connect(master).connect(context.destination);
  warmth.connect(echo).connect(echoLevel).connect(echo);
  echoLevel.connect(master);

  function play(note: number, at: number, length: number, volume: number, type: OscillatorType, attack = 0.005) {
    const oscillator = context.createOscillator();
    oscillator.type = type;
    oscillator.frequency.value = frequency(note);
    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0.0001, at);
    envelope.gain.exponentialRampToValueAtTime(volume, at + attack);
    envelope.gain.exponentialRampToValueAtTime(0.0001, at + length);
    oscillator.connect(envelope).connect(warmth);
    oscillator.start(at);
    oscillator.stop(at + length + 0.05);
  }

  function playStep(step: number, at: number) {
    const bar = Math.floor(step / STEPS_PER_BAR);
    const beat = step % STEPS_PER_BAR;
    const chord = CHORDS[bar % CHORDS.length];
    if (beat === 0) {
      play(chord[0], at, STEP * 7, 0.2, "sine", 0.02);
      chord.slice(1).forEach((note) => play(note, at, STEP * 9, 0.035, "triangle", STEP * 2));
    }
    play(chord[PICKING[beat]] + 12, at, 0.9, 0.06, "triangle");
    // The melody sits out every third round, so the loop does not wear thin.
    const round = Math.floor(bar / MELODY.length) % 3;
    const note = round === 2 ? 0 : MELODY[bar % MELODY.length][beat];
    if (note) {
      play(note, at, 1.6, 0.13, "sine");
      play(note + 12, at, 0.5, 0.025, "sine");
    }
  }

  let step = 0;
  let next = context.currentTime + 0.1;
  function schedule() {
    while (next < context.currentTime + LOOKAHEAD) {
      playStep(step++, next);
      next += STEP;
    }
  }
  schedule();
  const timer = setInterval(schedule, 100);
  const onVisibility = () => void (document.hidden ? context.suspend() : context.resume());
  document.addEventListener("visibilitychange", onVisibility);

  return function stop() {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", onVisibility);
    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setTargetAtTime(0, context.currentTime, 0.15);
    setTimeout(() => void context.close(), 800);
  };
}
