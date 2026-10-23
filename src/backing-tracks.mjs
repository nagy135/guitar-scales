// One track for each pitch class, C through B. Enharmonic keys share a track.
// Video titles and creators verified against YouTube oEmbed on 2026-10-23.
const TRACKS = {
  major: [
    {
      videoId: "BNVbWDIT4eo",
      title: "Rock Pop Backing Track C Major | 70 BPM | Guitar Backing Track",
      artist: "TGuitar",
    },
    {
      videoId: "dl7GB7ch9jg",
      title: "Db Major - Medium Tempo Rock Backing Track (120bpm) I vi ii V",
      artist: "Cliff Smith Backing Tracks",
    },
    {
      videoId: "HoR-wGfJU08",
      title:
        "Rock Pop Backing Track D Major | D A Em G | 80 BPM | Guitar Backing Track",
      artist: "TGuitar",
    },
    {
      videoId: "zL2RNliPrQw",
      title:
        "Eb Major Pop Rock Backing Track | Energetic Jam Track for Musicians",
      artist: "Backtrix Labs",
    },
    {
      videoId: "a-u6Q4Vzhjg",
      title: "Rock Pop Backing Track E Major | 70 BPM | Guitar Backing Track",
      artist: "TGuitar",
    },
    {
      videoId: "wKbg6iDSXJQ",
      title: "Rock Pop Backing Track F Major | 70 BPM | Guitar Backing Track",
      artist: "TGuitar",
    },
    {
      videoId: "DLQjpOS9HrE",
      title: "Pop Rock Ballad Guitar Backing Track in F# Major | 71 BPM |",
      artist: "JamTube",
    },
    {
      videoId: "3stpZKNF_jQ",
      title: "Rock Pop Backing Track G Major | 70 BPM | Guitar Backing Track",
      artist: "TGuitar",
    },
    {
      videoId: "gRGwoMBPhLU",
      title:
        "Ab major Backing Track - A flat - 80s Arena Rock Ballad Guitar Jam Backtrack",
      artist: "Tomas Sandanus",
    },
    {
      videoId: "78-nA8U6Rj8",
      title:
        "Rock Pop Backing Track A Major | A E Bm D | 80 BPM | Guitar Backing Track",
      artist: "TGuitar",
    },
    {
      videoId: "i4vK-x69AJ8",
      title: "Rock Pop Backing Track Bb Major | 70 BPM | Guitar Backing Track",
      artist: "TGuitar",
    },
    {
      videoId: "zr_qItB-sGc",
      title:
        "Rock Pop BACKING TRACK B Major | B F# G#m E | 100 BPM | Guitar Backing Track | TGuitar",
      artist: "TGuitar",
    },
  ],
  minor: [
    {
      videoId: "f33yc8f0oSw",
      title: "MINOR ROCK BALLAD Backing Track in C minor",
      artist: "Denny Banano",
    },
    {
      videoId: "qx7Z1lY47A4",
      title: "Rock Ballad Guitar Backing Track In Db Minor",
      artist: "Tom Bailey Backing Tracks",
    },
    {
      videoId: "mEQKPAvXZRI",
      title:
        "Rock Pop BACKING TRACK D Minor | Dm Bb F C | 87 BPM | Guitar Backing Track",
      artist: "TGuitar",
    },
    {
      videoId: "rYwzu09Q1uA",
      title: "Pop Rock Backing Track Eb minor",
      artist: "Gregory's Way",
    },
    {
      videoId: "0CdcBLMLN5c",
      title:
        "Rock Pop BACKING TRACK E Minor | Em C G D | 70 BPM | Guitar Backing Track",
      artist: "TGuitar",
    },
    {
      videoId: "t_xJrrANFTI",
      title:
        "Pop Rock BACKING TRACK F Minor | Fm Db Ab Eb | 100 BPM | Guitar Backing Track",
      artist: "TGuitar",
    },
    {
      videoId: "CZHud96Rgys",
      title:
        "Rock Pop BACKING TRACK F# Minor | F#m D A E | 70 BPM | Guitar Backing Track | TGuitar",
      artist: "TGuitar",
    },
    {
      videoId: "iHQc-Dx1bP8",
      title:
        "Rock Pop BACKING TRACK G Minor | Gm Eb Bb F | 70 BPM | Guitar Backing Track",
      artist: "TGuitar",
    },
    {
      videoId: "uGgIpFElxY4",
      title: "Rock Ballad Guitar Backing Track In Ab Minor",
      artist: "Tom Bailey Backing Tracks",
    },
    {
      videoId: "nEEsfU-PC74",
      title:
        "Rock Pop BACKING TRACK A Minor | Am F C G | 70 BPM | Guitar Backing Track",
      artist: "TGuitar",
    },
    {
      videoId: "hDu3JRL0oE8",
      title: "Pop Rock Guitar Backing Track Jam - Bb minor",
      artist: "NCTracks",
    },
    {
      videoId: "jtGIVM3nz8g",
      title:
        "Rock Pop BACKING TRACK B Minor | Bm G D A | 70 BPM | Guitar Backing Track",
      artist: "TGuitar",
    },
  ],
};

export function getBackingTrack(root, quality) {
  return TRACKS[quality][root];
}
