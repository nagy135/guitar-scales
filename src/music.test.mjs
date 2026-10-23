import test from "node:test";
import assert from "node:assert/strict";
import {
  getNotes,
  getPositions,
  parseKey,
  readSettings,
  STRINGS,
} from "./music.mjs";

test("reference examples are major and minor pentatonic scales", () => {
  assert.deepEqual(
    getNotes(7, "pentatonic", "major").map((n) => n.name),
    ["G", "A", "B", "D", "E"],
  );
  assert.deepEqual(
    getNotes(7, "pentatonic", "minor").map((n) => n.name),
    ["G", "B♭", "C", "D", "F"],
  );
  assert.equal(getPositions(getNotes(7, "pentatonic", "major"), 24).length, 66);
  assert.equal(
    getPositions(getNotes(7, "pentatonic", "minor"), 24).filter((n) => n.isRoot)
      .length,
    13,
  );
});
test("full scales use correct diatonic spelling", () => {
  assert.deepEqual(
    getNotes(5, "scale", "major").map((n) => n.name),
    ["F", "G", "A", "B♭", "C", "D", "E"],
  );
  assert.deepEqual(
    getNotes(10, "scale", "minor", true).map((n) => n.name),
    ["B♭", "C", "D♭", "E♭", "F", "G♭", "A♭"],
  );
  assert.deepEqual(
    getNotes(6, "scale", "major").map((n) => n.name),
    ["F♯", "G♯", "A♯", "B", "C♯", "D♯", "E♯"],
  );
});
test("every pitch appears on exactly the correct frets for all roots and neck lengths", () => {
  for (const frets of [14, 24])
    for (let root = 0; root < 12; root++) {
      const positions = getPositions(getNotes(root, "note", "major"), frets);
      const actual = new Set(
        positions.map((n) => `${n.stringIndex}-${n.fret}`),
      );
      STRINGS.forEach((string, i) => {
        for (let fret = 0; fret <= frets; fret++)
          assert.equal(
            actual.has(`${i}-${fret}`),
            (string.midi + fret) % 12 === root,
          );
      });
      assert(positions.every((n) => n.isRoot && n.midi % 12 === root));
    }
});
test("major and natural minor contain the right intervals in every key", () => {
  for (let root = 0; root < 12; root++)
    for (const [quality, offsets] of [
      ["major", [0, 2, 4, 5, 7, 9, 11]],
      ["minor", [0, 2, 3, 5, 7, 8, 10]],
    ]) {
      const notes = getNotes(root, "scale", quality);
      assert.deepEqual(
        notes.map((n) => (n.pc - root + 12) % 12),
        offsets,
      );
      assert.equal(notes.filter((n) => n.isRoot).length, 1);
    }
});
test("input accepts key names and accidentals and rejects invalid text", () => {
  assert.equal(parseKey("Gm").quality, "minor");
  assert.equal(parseKey("G").quality, "major");
  assert.equal(parseKey("B♭ minor").root, 10);
  assert.equal(parseKey("F# major").root, 6);
  assert.equal(parseKey("C♭").root, 11);
  assert.equal(parseKey("B#").root, 0);
  for (const input of ["H", "<script>", "G dorian", "", "C##", "G7"])
    assert.equal(parseKey(input), null);
});
test("open E strings and their scientific octaves are correct", () => {
  const open = getPositions(getNotes(4, "note", "major"), 24).filter(
    (n) => n.fret === 0,
  );
  assert.deepEqual(
    open.map((n) => [n.string.number, n.octave]),
    [
      [1, 4],
      [6, 2],
    ],
  );
});
test("shared links restore keys and reject malformed settings", () => {
  assert.deepEqual(readSettings("?key=B♭m&mode=scale&frets=22"), {
    root: 10,
    quality: "minor",
    flats: true,
    mode: "scale",
    frets: 24,
  });
  assert.deepEqual(readSettings("?key=bad&mode=bad&frets=999"), {
    root: 7,
    quality: "major",
    flats: false,
    mode: "pentatonic",
    frets: 14,
  });
});
test("neck defaults to 14 frets and restores expanded and legacy links", () => {
  for (const search of ["", "?frets=14", "?frets=12", "?frets=0", "?frets=bad"])
    assert.equal(readSettings(search).frets, 14);
  for (const search of ["?frets=24", "?frets=22"])
    assert.equal(readSettings(search).frets, 24);
});
test("expanding adds upper frets without changing existing positions", () => {
  const notes = getNotes(7, "pentatonic", "major");
  const collapsed = getPositions(notes, 14);
  const expanded = getPositions(notes, 24);
  assert.deepEqual(
    expanded.filter((position) => position.fret <= 14),
    collapsed,
  );
  assert(expanded.some((position) => position.fret === 24));
  assert(collapsed.every((position) => position.fret <= 14));
});
