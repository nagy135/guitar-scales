// Pitch classes run from C to B. Sharp and flat spellings share a row.
// Titles and creators from YouTube oEmbed. BPM comes from the title or description.
function track(bpm, videoId, title, artist) {
  return { bpm, videoId, title, artist };
}

const TRACKS = {
  major: [
    // C major
    [
      track(
        70,
        "BNVbWDIT4eo",
        "Rock Pop Backing Track C Major | 70 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        80,
        "3oOXBjAEnAQ",
        "Rock Pop Backing Track C Major | C G Dm F | 80 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        90,
        "eUu8178PYls",
        "C MAJOR BACKING TRACK | 90 BPM",
        "My Backing Track",
      ),
      track(
        100,
        "vQJEPT6Awvc",
        "Rock Backing Track C Major | 100 BPM | C G Am F | Guitar Backing Track",
        "TGuitar",
      ),
    ],
    // Db / C# major
    [
      track(
        70,
        "2VP7IRMWSUw",
        "Sentimental Rock Ballad Guitar Backing Track in Db Major | 70 BPM |",
        "JamTube",
      ),
      track(
        80,
        "NtIZG_vz8uE",
        "Rock Guitar Backing Track in Db Major 80 BPM, Vol. 1",
        "Sydney Backing Tracks - Topic",
      ),
      track(
        90,
        "PKK8-WzA1Uk",
        "Smooth Jazz Backing Track In Db Major | 90 bpm",
        "Pro Music Backing Tracks",
      ),
      track(
        100,
        "adA32CMGEoU",
        "Funk Guitar Backing Track in Db Major 100 BPM, Vol. 1",
        "Sydney Backing Tracks - Topic",
      ),
      track(
        120,
        "dl7GB7ch9jg",
        "Db Major - Medium Tempo Rock Backing Track (120bpm) I vi ii V",
        "Cliff Smith Backing Tracks",
      ),
    ],
    // D major
    [
      track(
        70,
        "FSV8TqR2fGc",
        "Ballad Guitar Backing Track | D Major (70 Bpm)",
        "Etienne de Loriol - Guitar Lessons",
      ),
      track(
        80,
        "HoR-wGfJU08",
        "Rock Pop Backing Track D Major | D A Em G | 80 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        90,
        "bboVHCF98E4",
        "Southern Rock BACKING TRACK in D Major | 90 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        100,
        "-kqqUlKMjEw",
        "Pop Rock BACKING TRACK D Major | D G D A | 100 BPM | Guitar Backing Track",
        "TGuitar",
      ),
    ],
    // Eb / D# major
    [
      track(
        70,
        "r0J92i-rNt8",
        "Easy Rock Guitar Backing Track in E Flat Major | 70 bpm | Eb Major Pentatonic | Jam Track",
        "Backing Track Corner",
      ),
      track(
        80,
        "4LOa-69J9EM",
        "Rock Guitar Backing Track in Eb Major 80 BPM, Vol. 1",
        "Sydney Backing Tracks - Topic",
      ),
      track(
        90,
        "4eDVD8xU_h4",
        "Acoustic Guitar Backing Track In Eb Major (90 BPM)",
        "MaruPiano",
      ),
      track(
        100,
        "q6Nc1wHX3Pc",
        "Ska / Reggae Jam Backing Track in Eb Major 100BPM with Guitar Diagrams",
        "Fretmeup",
      ),
    ],
    // E major
    [
      track(
        70,
        "a-u6Q4Vzhjg",
        "Rock Pop Backing Track E Major | 70 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        80,
        "hw-3zLZyLWg",
        "Rock Pop BACKING TRACK E Major | E B F#m A | 80 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        90,
        "l0O751y3yvc",
        "Beautiful Pop Backing Track in E Major (E-C#m-A-B) 90 bpm",
        "Guitar Backing Tracks - Topic",
      ),
      track(
        100,
        "y06qCn5b9p8",
        "Pop Rock | Backing Track | E Major | 100 BPM",
        "SCM Music",
      ),
    ],
    // F major
    [
      track(
        70,
        "wKbg6iDSXJQ",
        "Rock Pop Backing Track F Major | 70 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        80,
        "QLS1ATVj-18",
        "Pop Rock F Major - 80 BPM - Guitar Backing Track",
        "Frying Backingtrack",
      ),
      track(
        90,
        "2C4SKGv8wk0",
        "Rock Pop BACKING TRACK in F Major | 90 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        100,
        "Ye5ClxvzvNE",
        "F Major Guitar Backing Track | 100 Bpm",
        "My Backing Track",
      ),
    ],
    // F# / Gb major
    [
      track(
        70,
        "oIMcTAL777M",
        "F# Major Ambient Backing Track - 70 BPM",
        "JamRoomBackingTracks",
      ),
      track(
        71,
        "DLQjpOS9HrE",
        "Pop Rock Ballad Guitar Backing Track in F# Major | 71 BPM |",
        "JamTube",
      ),
      track(
        80,
        "HFPhgUKPTso",
        "Pop Rock Backing Track in F# Major | 80 BPM | F# C# G#m B",
        "Bright Note",
      ),
      track(
        90,
        "okgUnV7XTbI",
        "F# / Gb Major Punchy Rock Backing Track I - vi - IV - V 90BPM",
        "Fretboard Formulas",
      ),
      track(
        100,
        "TQkT01_aR2U",
        "Pop Rock | Backing Track | F# Major | 100 BPM",
        "SCM Music",
      ),
    ],
    // G major
    [
      track(
        70,
        "3stpZKNF_jQ",
        "Rock Pop Backing Track G Major | 70 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        80,
        "GQDhZAY8lCo",
        "Rock Pop BACKING TRACK G Major | G D Am C | 80 BPM | Guitar Backing Track | TGuitar",
        "TGuitar",
      ),
      track(
        90,
        "ogqdAohpGGk",
        "Pop Rock G Major Guitar Backing Track G D Em C 90 BPM Pentatonic",
        "BTB",
      ),
      track(
        100,
        "qHeauuh_A3A",
        "Guitar Backing Track G Major Rock 100bpm | G D Em C | TN Backing Track",
        "TN Backing Track",
      ),
    ],
    // Ab / G# major
    [
      track(
        70,
        "gRGwoMBPhLU",
        "Ab major Backing Track - A flat - 80s Arena Rock Ballad Guitar Jam Backtrack",
        "Tomas Sandanus",
      ),
      track(
        80,
        "fZfiBTTCHKc",
        "Rock Guitar Backing Track in Ab Major 80 BPM, Vol. 1",
        "Sydney Backing Tracks - Topic",
      ),
      track(
        90,
        "9yNyYq-jZZU",
        "Beautiful Pop Backing Track in Ab Major (Ab-Fm-Db-Eb) 90 bpm",
        "Guitar Backing Tracks - Topic",
      ),
      track(
        100,
        "hJm2g7ASzgk",
        "Funk Guitar Backing Track in Ab Major 100 BPM, Vol. 1",
        "Sydney Backing Tracks - Topic",
      ),
    ],
    // A major
    [
      track(
        70,
        "TwoPskf0uek",
        "Rock Pop Backing Track A Major | 70 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        80,
        "78-nA8U6Rj8",
        "Rock Pop Backing Track A Major | A E Bm D | 80 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        90,
        "jm23B5NgPLY",
        "A MAJOR BACKING TRACK | 90 Bpm |",
        "My Backing Track",
      ),
      track(
        100,
        "PMBEHT8kn4c",
        "Rock Pop BACKING TRACK A Major | A E F#m D | 100 BPM | Guitar Backing Track",
        "TGuitar",
      ),
    ],
    // Bb / A# major
    [
      track(
        70,
        "i4vK-x69AJ8",
        "Rock Pop Backing Track Bb Major | 70 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        80,
        "sscWlYj6JKk",
        "Soft Rock Guitar Backing Track in Bb Major (80 bpm)",
        "Sweet Jam Tracks",
      ),
      track(
        90,
        "rn3uwrA-_So",
        "Beautiful Pop Backing Track in Bb Major (Bb-Gm-Eb-F) 90 bpm",
        "Guitar Backing Tracks - Topic",
      ),
      track(
        100,
        "KVe4pRoVtxs",
        "Ska / Reggae Jam Backing Track in Bb Major 100BPM with Guitar Diagrams",
        "Fretmeup",
      ),
    ],
    // B major
    [
      track(
        70,
        "905TYaieg1I",
        "Strong Heartfelt Ballad Guitar Backing Track in B Major (70bpm)",
        "Gary England",
      ),
      track(
        80,
        "fmQP4LKO-pc",
        "B Major Acoustic Worship Backing Track | B – G#m – E – F# | 80 BPM | Intimate Acoustic Guitar",
        "Worship Backing Studio",
      ),
      track(
        90,
        "FTBdimPd-Hg",
        "Slow Rock Backing Track B Major | 90 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        100,
        "zr_qItB-sGc",
        "Rock Pop BACKING TRACK B Major | B F# G#m E | 100 BPM | Guitar Backing Track | TGuitar",
        "TGuitar",
      ),
    ],
  ],
  minor: [
    // C minor
    [
      track(
        70,
        "PkleAaAiNZE",
        "Sad Chill Out Guitar Backing Track in C Minor - 70 Bpm",
        "chusss Music",
      ),
      track(
        80,
        "BtesZHSydRs",
        "Epic Rock Ballad Guitar Backing Track in C Minor (80 bpm)",
        "Sweet Jam Tracks",
      ),
      track(
        90,
        "NgwP6S33eiQ",
        "C Minor Metal Guitar Backing Track (90 bpm)",
        "Sweet Jam Tracks",
      ),
      track(
        100,
        "qA0MymZgboc",
        "80's Heavy Rock Backing Track in C Minor - Guitar Jam 100 BPM",
        "Infinite Jam Backing Tracks",
      ),
    ],
    // Db / C# minor
    [
      track(
        70,
        "_OagZQlXaA0",
        "Walking to Work Groove Guitar Backing Track in C# Minor | C#m - A - B - G#m | 70 BPM",
        "Chord Crafter",
      ),
      track(
        80,
        "Ys2j7Zp3q6c",
        "Emotional Rock Pop BACKING TRACK C# Minor | C#m A E B | 80 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        90,
        "rMrPR-TYW4A",
        "Acoustic Guitar Backing Track in C# Minor | Pop Music 90 Bpm",
        "Nuson B-Track",
      ),
      track(
        100,
        "nI59Fv4tRXw",
        "Acoustic pop guitar backing track in C# minor | Last Train | 100 BPM",
        "Gigproof",
      ),
    ],
    // D minor
    [
      track(
        70,
        "1NHJyymtFX8",
        "Rock Pop BACKING TRACK D Minor | Dm Bb F C | 70 BPM | Guitar Backing Track | TGuitar",
        "TGuitar",
      ),
      track(
        80,
        "1dKlW8ixnw4",
        "Emotional Rock Pop BACKING TRACK D Minor | Dm Bb F C | 80 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        87,
        "mEQKPAvXZRI",
        "Rock Pop BACKING TRACK D Minor | Dm Bb F C | 87 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        90,
        "QIe3JvvQ0bA",
        "Rock Pop BACKING TRACK D Minor / Bb Lydian | 90 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        100,
        "moRfjDn1qss",
        "Hard Rock Guitar Backing Track in D Minor | 100 BPM |",
        "JamTube",
      ),
    ],
    // Eb / D# minor
    [
      track(
        70,
        "lMhvHWu5c9c",
        "LoFi Hip-Hop Chill Guitar Backing Track in Eb Minor 70bpm",
        "Killer Backing Tracks - Topic",
      ),
      track(
        80,
        "jeHwH2ws5CE",
        "Eb Minor Blues Rock | Old School Blues | 80 bpm | Guitar Backing Track",
        "Rock On Jam Tracks",
      ),
      track(
        90,
        "-2tRTumsXTs",
        "Guitar backing track/Jam track in Eb minor (Funk @90BPM)",
        "Boy Hapay",
      ),
      track(
        100,
        "dXChz9kEdig",
        "Eb Minor 100 BPM Dark Blues Jam Track | Full Band No Guitar | Drums Bass Brass Synth Piano",
        "Bluesy Studio Jam Tracks",
      ),
    ],
    // E minor
    [
      track(
        70,
        "0CdcBLMLN5c",
        "Rock Pop BACKING TRACK E Minor | Em C G D | 70 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        80,
        "wQ9G0JOstds",
        "Pop Rock BACKING TRACK E Minor | Em G D C | 80 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        90,
        "eI7Oicimvsg",
        "MELODIC BACKING TRACK IN E MINOR | 90 Bpm",
        "My Backing Track",
      ),
      track(
        100,
        "heT22XLJN04",
        "Hard Rock BACKING TRACK E Minor | 100 BPM | Guitar Backing Track",
        "TGuitar",
      ),
    ],
    // F minor
    [
      track(
        70,
        "Bh-QQrOGoyg",
        "Pop Rock Ballad Guitar Backing Track |  F Minor (70 bpm)",
        "Etienne de Loriol - Guitar Lessons",
      ),
      track(
        80,
        "K5sf4onqZrA",
        "F Minor Pentatonic Backing Track | 80 BPM | Blues Rock Guitar Jam (10 Minutes)",
        "Jamie Donnelly",
      ),
      track(
        90,
        "VdxOsP3F99o",
        "Midnight Horizons – 80s Melodic Rock Guitar Backing Track in F Minor  90 BPM",
        "The Track Shack",
      ),
      track(
        100,
        "t_xJrrANFTI",
        "Pop Rock BACKING TRACK F Minor | Fm Db Ab Eb | 100 BPM | Guitar Backing Track",
        "TGuitar",
      ),
    ],
    // F# / Gb minor
    [
      track(
        70,
        "CZHud96Rgys",
        "Rock Pop BACKING TRACK F# Minor | F#m D A E | 70 BPM | Guitar Backing Track | TGuitar",
        "TGuitar",
      ),
      track(
        80,
        "Yi3etZDUOt8",
        "Emotional Melodic Brit Pop Rock Backing Track in F# Minor | 80 BPM",
        "Backing Tracks By Tim",
      ),
      track(
        90,
        "3t8lS-e1DWc",
        "Backing Track in F# Minor - F#m D A E - Rock Ballad - 90 bpm",
        "Guitarphile",
      ),
      track(
        100,
        "Q4V6R60kJzg",
        "Acoustic Guitar Backing Track | F# Minor (100 bpm)",
        "Etienne de Loriol - Guitar Lessons",
      ),
    ],
    // G minor
    [
      track(
        70,
        "iHQc-Dx1bP8",
        "Rock Pop BACKING TRACK G Minor | Gm Eb Bb F | 70 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        80,
        "Jl5KGYDZx2Q",
        "G Minor Driving Rock Backing Track | 80 BPM Guitar Jam",
        "Guitar Lab Tracks",
      ),
      track(
        90,
        "Q_4B6FFQpL0",
        "🎸 G Minor Rock Ballad Guitar Backing Track | 90 BPM",
        "Play Along Guitar Tracks",
      ),
      track(
        100,
        "1NH4-z4SX6s",
        "G Minor Atmospheric Rock Guitar Backing Track (100 bpm)",
        "Sweet Jam Tracks",
      ),
    ],
    // Ab / G# minor
    [
      track(
        70,
        "NThvrvVA8hM",
        "G# Minor Rock Ballad Backing Track | Emotional Guitar Jam (70 Bpm)",
        "Backing Tracks Verse",
      ),
      track(
        80,
        "CEicpvKJ7sg",
        "G# Minor Pentatonic Backing Track | 80 BPM | Blues Rock Guitar Jam (10 Minutes)",
        "Jamie Donnelly",
      ),
      track(
        90,
        "HuwIolzjsEY",
        "Power Rock Ballad Guitar Backing Track in G# Minor | 90 BPM |",
        "JamTube",
      ),
      track(
        100,
        "suxD3I5ZfL0",
        "Marco Sfogli Style Melodic Rock Backing Track in G# Minor | 100 BPM",
        "Backing Tracks By Tim",
      ),
    ],
    // A minor
    [
      track(
        70,
        "nEEsfU-PC74",
        "Rock Pop BACKING TRACK A Minor | Am F C G | 70 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        80,
        "RCCA5Vuc-RY",
        "Piano Ballad Backing Track in A Minor | 80 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        90,
        "ZORIRCWRcS8",
        "A Minor Cinematic Rock Backing Track | 90 BPM",
        "Guitar Lab Tracks",
      ),
      track(
        100,
        "8oZRx0LSf2s",
        "Pop Rock BACKING TRACK A Minor | Am F C G | 100 BPM | Guitar Backing Track | TGuitar",
        "TGuitar",
      ),
    ],
    // Bb / A# minor
    [
      track(
        70,
        "fnS6L2sKI_g",
        "Bb Minor Backing Track (Bbm) 70bpm Epic Rock",
        "RAYNER GUITAR",
      ),
      track(
        80,
        "PMIXXefHIGs",
        "Crying Spirit Rock Ballad l Guitar Backing Track in Bb Minor | 80 BPM",
        "minimalist guitar",
      ),
      track(
        90,
        "KU2P7ifwz2U",
        "Bb/A# Minor | Power Ballad Guitar Backing Track | 90 BPM",
        "Riffs and Fish",
      ),
      track(
        100,
        "A3S2aPFlI1A",
        "Ballad Backing Track in Bb Minor, 100 BPM, Vol. 1",
        "Sydney Backing Tracks - Topic",
      ),
    ],
    // B minor
    [
      track(
        70,
        "jtGIVM3nz8g",
        "Rock Pop BACKING TRACK B Minor | Bm G D A | 70 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        80,
        "KTqvo9PjSUs",
        "Rock Pop Backing Track B Minor / G Lydian | 80 BPM | Guitar Backing Track",
        "TGuitar",
      ),
      track(
        90,
        "FlGpq4YsqrE",
        "Neo Soul R&B Guitar Backing Track in B Minor | Chill Groove – 90 BPM",
        "Guitar Practice Academy",
      ),
      track(
        100,
        "d9iTlGeK3G0",
        "Pop Rock BACKING TRACK B Minor | Bm G D A | 100 BPM | Guitar Backing Track",
        "TGuitar",
      ),
    ],
  ],
};

export function getBackingTracks(root, quality) {
  return TRACKS[quality][root];
}
