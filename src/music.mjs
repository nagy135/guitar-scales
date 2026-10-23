export const SHARPS = [
  "C",
  "C♯",
  "D",
  "D♯",
  "E",
  "F",
  "F♯",
  "G",
  "G♯",
  "A",
  "A♯",
  "B",
];
export const FLATS = [
  "C",
  "D♭",
  "D",
  "E♭",
  "E",
  "F",
  "G♭",
  "G",
  "A♭",
  "A",
  "B♭",
  "B",
];
export const STRINGS = [
  { name: "E", label: "high E", number: 1, midi: 64 },
  { name: "B", label: "B", number: 2, midi: 59 },
  { name: "G", label: "G", number: 3, midi: 55 },
  { name: "D", label: "D", number: 4, midi: 50 },
  { name: "A", label: "A", number: 5, midi: 45 },
  { name: "E", label: "low E", number: 6, midi: 40 },
];
const SCALES = {
  pentatonic: { major: [0, 2, 4, 7, 9], minor: [0, 3, 5, 7, 10] },
  scale: { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10] },
};
const INTERVALS = [
  "1",
  "♭2",
  "2",
  "♭3",
  "3",
  "4",
  "♭5",
  "5",
  "♭6",
  "6",
  "♭7",
  "7",
];
export const INTERVAL_NAMES = [
  "Root",
  "Minor second",
  "Major second",
  "Minor third",
  "Major third",
  "Perfect fourth",
  "Tritone",
  "Perfect fifth",
  "Minor sixth",
  "Major sixth",
  "Minor seventh",
  "Major seventh",
];
export function parseKey(value) {
  const match = value
    .trim()
    .replaceAll("♯", "#")
    .replaceAll("♭", "b")
    .match(/^([a-g])([#b]?)(?:\s*(m|min|minor|maj|major))?$/i);
  if (!match) return null;
  const root =
    ({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[match[1].toUpperCase()] +
      (match[2] === "#" ? 1 : match[2] === "b" ? -1 : 0) +
      12) %
    12;
  return {
    root,
    quality: ["m", "min", "minor"].includes(match[3]?.toLowerCase())
      ? "minor"
      : "major",
    explicitQuality: Boolean(match[3]),
    flats: match[2] === "b",
  };
}
export function getNotes(root, mode, quality, flats = false) {
  const rootName = (flats ? FLATS : SHARPS)[root],
    offsets = mode === "note" ? [0] : SCALES[mode][quality];
  const letters = ["C", "D", "E", "F", "G", "A", "B"],
    natural = [0, 2, 4, 5, 7, 9, 11];
  const degrees =
    mode === "note"
      ? [0]
      : mode === "scale"
        ? [0, 1, 2, 3, 4, 5, 6]
        : quality === "major"
          ? [0, 1, 2, 4, 5]
          : [0, 2, 3, 4, 6];
  return offsets.map((offset, i) => {
    const pc = (root + offset) % 12,
      letter = (letters.indexOf(rootName[0]) + degrees[i]) % 7;
    let difference = (pc - natural[letter] + 12) % 12;
    if (difference > 6) difference -= 12;
    const accidental =
      difference > 0 ? "♯".repeat(difference) : "♭".repeat(-difference);
    return {
      pc,
      name: letters[letter] + accidental,
      offset,
      interval: INTERVALS[offset],
      intervalName: INTERVAL_NAMES[offset],
      isRoot: offset === 0,
    };
  });
}
export function getPositions(notes, frets) {
  const byPitch = new Map(notes.map((note) => [note.pc, note]));
  return STRINGS.flatMap((string, stringIndex) =>
    Array.from({ length: frets + 1 }, (_, fret) => {
      const midi = string.midi + fret,
        note = byPitch.get(midi % 12);
      return note
        ? {
            ...note,
            stringIndex,
            string,
            fret,
            midi,
            octave: Math.floor(midi / 12) - 1,
          }
        : null;
    }).filter(Boolean),
  );
}
export function readSettings(search = "") {
  const params = new URLSearchParams(search),
    parsed = parseKey(params.get("key") || "G");
  return {
    root: parsed?.root ?? 7,
    quality: parsed?.quality ?? "major",
    flats: parsed?.flats ?? false,
    mode: ["note", "pentatonic", "scale"].includes(params.get("mode"))
      ? params.get("mode")
      : "pentatonic",
    frets: [12, 22, 24].includes(Number(params.get("frets")))
      ? Number(params.get("frets"))
      : 24,
  };
}
