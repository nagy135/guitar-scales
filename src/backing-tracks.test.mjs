import test from "node:test";
import assert from "node:assert/strict";
import { getBackingTracks } from "./backing-tracks.mjs";
import { SHARPS } from "./music.mjs";

test("every key has distinct, credited videos for the four standard tempos", () => {
  const videos = new Set();
  for (const quality of ["major", "minor"]) {
    for (const [root, name] of SHARPS.entries()) {
      const tracks = getBackingTracks(root, quality);
      const tempos = tracks.map(({ bpm }) => bpm);
      const key = `${name} ${quality}`;
      for (const bpm of [70, 80, 90, 100]) {
        assert(tempos.includes(bpm), `Missing ${key} at ${bpm} BPM`);
      }
      assert.deepEqual(
        tempos,
        [...new Set(tempos)].sort((a, b) => a - b),
        key,
      );
      for (const { videoId, title, artist } of tracks) {
        assert.match(videoId, /^[\w-]{11}$/, key);
        assert(!videos.has(videoId), `Duplicate video ${videoId}`);
        videos.add(videoId);
        assert(title.trim() && artist.trim(), key);
      }
    }
  }
});
