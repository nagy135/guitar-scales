import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/manrope";
import "./styles.css";
import {
  FLATS,
  SHARPS,
  STRINGS,
  getNotes,
  getPositions,
  parseKey,
  readSettings,
} from "./music.mjs";

function FretIcon({ small = false }) {
  return (
    <svg
      width={small ? 20 : 36}
      height={small ? 20 : 36}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="currentColor" />
      <path
        d="M9 11h18M9 18h18M9 25h18M13 7v22M23 7v22"
        stroke="white"
        strokeWidth="1"
        opacity=".55"
      />
      <circle cx="18" cy="18" r="4.5" fill="white" />
    </svg>
  );
}
function Segments({ label, values, value, onChange, disabled = false }) {
  return (
    <div className="segments" role="group" aria-label={label}>
      {values.map(([id, text]) => (
        <button
          key={id}
          type="button"
          disabled={disabled}
          aria-pressed={value === id}
          onClick={() => onChange(id)}
        >
          {text}
        </button>
      ))}
    </div>
  );
}
function Fretboard({ frets, positions, labels, selected, onSelect }) {
  const host = useRef(null),
    [width, setWidth] = useState(1200);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setWidth(entry.contentRect.width),
    );
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  const left = width < 600 ? 54 : 90,
    right = width - 12,
    cell = (right - left) / frets;
  const radius = Math.min(17, cell * 0.41),
    font = Math.min(13, cell * 0.45);
  const xFor = (fret) =>
    fret === 0 ? left - (width < 600 ? 15 : 26) : left + (fret - 0.5) * cell;
  return (
    <div className="fretboard" id="fretboard" ref={host}>
      <svg
        viewBox={`0 35 ${width} 310`}
        role="group"
        aria-label={`Standard guitar neck, open strings through fret ${frets}`}
      >
        <defs>
          <linearGradient id="maple" x2="0" y2="1">
            <stop stopColor="#e6cfa9" />
            <stop offset=".5" stopColor="#f0ddba" />
            <stop offset="1" stopColor="#e4c69b" />
          </linearGradient>
          <pattern
            id="grain"
            width="300"
            height="22"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 4C70 1 130 8 300 3M0 16C95 20 190 12 300 17"
              stroke="#97703f"
              strokeWidth=".5"
              fill="none"
              opacity=".17"
            />
          </pattern>
          <linearGradient id="metal">
            <stop stopColor="#8f969c" />
            <stop offset=".45" stopColor="#f5f6f2" />
            <stop offset="1" stopColor="#8d9498" />
          </linearGradient>
        </defs>
        <rect
          x={left}
          y="55"
          width={right - left}
          height="250"
          rx="3"
          fill="url(#maple)"
        />
        <rect
          x={left}
          y="55"
          width={right - left}
          height="250"
          rx="3"
          fill="url(#grain)"
        />
        {Array.from({ length: frets }, (_, i) => {
          const fret = i + 1,
            x = xFor(fret);
          return (
            <g key={fret}>
              {[3, 5, 7, 9, 15, 17, 19, 21].includes(fret) && (
                <circle
                  cx={x}
                  cy="180"
                  r={Math.min(6, cell * 0.13)}
                  fill="#af956f"
                  opacity=".65"
                />
              )}
              {[12, 24].includes(fret) &&
                [138, 222].map((y) => (
                  <circle
                    key={y}
                    cx={x}
                    cy={y}
                    r={Math.min(6, cell * 0.13)}
                    fill="#af956f"
                    opacity=".65"
                  />
                ))}
              <rect
                x={left + fret * cell - 1.5}
                y="55"
                width="3"
                height="250"
                fill="url(#metal)"
              />
              <text
                x={x}
                y="333"
                className="fret-number"
                fontSize={Math.min(12, cell * 0.5)}
                textAnchor="middle"
              >
                {fret}
              </text>
            </g>
          );
        })}
        <rect
          x={left - 4}
          y="55"
          width="7"
          height="250"
          rx="1"
          fill="#faf8ed"
          stroke="#b9b0a0"
          strokeWidth=".7"
        />
        <text
          x={xFor(0)}
          y="333"
          className="fret-number"
          fontSize="11"
          textAnchor="middle"
        >
          0
        </text>
        {STRINGS.map((string, i) => (
          <g key={string.number}>
            <text
              x={width < 600 ? 7 : 16}
              y={82 + i * 40}
              className="string-name"
            >
              {string.name}
            </text>
            {width >= 600 && (
              <text x="40" y={81 + i * 40} className="string-number">
                {string.number}
              </text>
            )}
            <line
              x1={left - (width < 600 ? 24 : 42)}
              y1={77 + i * 40}
              x2={right}
              y2={77 + i * 40}
              stroke="#342e23"
              strokeOpacity=".18"
              strokeWidth={2 + i * 0.35}
            />
            <line
              x1={left - (width < 600 ? 24 : 42)}
              y1={76 + i * 40}
              x2={right}
              y2={76 + i * 40}
              stroke={i < 3 ? "#949a9d" : "#8d826e"}
              strokeWidth={0.8 + i * 0.35}
            />
          </g>
        ))}
        {positions.map((position) => {
          const { fret, stringIndex, isRoot, name, interval, octave, string } =
              position,
            x = xFor(fret),
            y = 76 + stringIndex * 40;
          const active =
            selected &&
            (selected.fret !== undefined
              ? selected.fret === fret && selected.stringIndex === stringIndex
              : selected.pc === position.pc);
          const description = `${name}${octave}, string ${string.number} (${string.label}), ${fret === 0 ? "open string" : `fret ${fret}`}, ${position.intervalName.toLowerCase()}`;
          return (
            <g
              key={`${stringIndex}-${fret}`}
              className={`note-marker ${isRoot ? "is-root" : ""} ${active ? "is-selected" : ""}`}
              role="button"
              tabIndex="0"
              aria-label={description}
              aria-pressed={Boolean(active)}
              data-fret={fret}
              data-string={string.number}
              onClick={() => onSelect(position)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelect(position);
                }
              }}
            >
              <title>{description}</title>
              <circle
                className="marker-focus"
                cx={x}
                cy={y}
                r={radius + 3}
                fill="none"
              />
              <circle
                className="marker-body"
                cx={x}
                cy={y}
                r={isRoot ? radius : radius * 0.88}
              />
              <text
                x={x}
                y={y}
                dy=".35em"
                fontSize={
                  (labels === "intervals" ? interval : name).length > 2
                    ? font * 0.78
                    : font
                }
                textAnchor="middle"
              >
                {labels === "intervals" ? interval : name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
function App() {
  const [settings, setSettings] = useState(() =>
    readSettings(window.location.search),
  );
  const { root, quality, mode, frets, flats } = settings,
    rootName = (flats ? FLATS : SHARPS)[root];
  const [input, setInput] = useState(
      () => `${rootName}${quality === "minor" ? "m" : ""}`,
    ),
    [error, setError] = useState(""),
    [labels, setLabels] = useState("notes"),
    [selected, setSelected] = useState(null);
  const notes = getNotes(root, mode, quality, flats),
    positions = getPositions(notes, frets);
  const title =
    mode === "note"
      ? `${rootName} on every string`
      : `${rootName} ${quality}${mode === "pentatonic" ? " pentatonic" : " scale"}`;
  const update = (patch) => {
    setSettings((old) => ({ ...old, ...patch }));
    setSelected(null);
    setError("");
  };
  useEffect(() => {
    setInput(`${rootName}${mode !== "note" && quality === "minor" ? "m" : ""}`);
  }, [rootName, quality, mode]);
  useEffect(() => {
    const params = new URLSearchParams({
      key: rootName + (quality === "minor" ? "m" : ""),
      mode,
      frets: String(frets),
    });
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}?${params}`,
    );
    document.title = `${title} · Guitar scales`;
  }, [rootName, quality, mode, frets, title]);
  useEffect(() => {
    const restore = () => {
      setSettings(readSettings(window.location.search));
      setSelected(null);
      setError("");
    };
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  const submit = (event) => {
    event.preventDefault();
    const parsed = parseKey(input);
    if (!parsed) {
      setError("Try a note or key such as F#, B♭, Gm or G major.");
      return;
    }
    update({
      root: parsed.root,
      quality: parsed.quality,
      flats: parsed.flats,
      mode: parsed.explicitQuality && mode === "note" ? "pentatonic" : mode,
    });
    setInput(
      `${(parsed.flats ? FLATS : SHARPS)[parsed.root]}${((parsed.explicitQuality && mode === "note") || mode !== "note") && parsed.quality === "minor" ? "m" : ""}`,
    );
  };
  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Guitar scales home">
          <FretIcon />
          <span>Guitar scales</span>
        </a>
        <div className="header-end">
          <span className="tuning-badge">
            <span className="status-dot" />
            Standard tuning
          </span>
          <a
            className="source-link"
            href="https://github.com/nagy135/guitar-scales"
            target="_blank"
            rel="noreferrer"
            aria-label="Source on GitHub"
          >
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.76 10.76 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
            </svg>
          </a>
        </div>
      </header>
      <main>
        <section className="workbench" aria-label="Scale controls">
          <div className="intro-row">
            <div>
              <h1>Know your way around the neck.</h1>
              <p>
                One note, a pentatonic, or the whole scale. Every position, all
                at once.
              </p>
            </div>
            <form className="key-search" onSubmit={submit}>
              <label htmlFor="key-input">Jump to a note or key</label>
              <div className="search-field">
                <input
                  id="key-input"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  aria-invalid={Boolean(error)}
                  aria-describedby="input-error"
                  autoComplete="off"
                  spellCheck="false"
                  placeholder="Try Gm or F#"
                />
                <button type="submit" aria-label="Show note or key">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 10h12m-5-5 5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
              <p id="input-error" role="status" className="input-error">
                {error}
              </p>
            </form>
          </div>
          <div className="control-row">
            <div className="control-set">
              <span className="control-label">Explore</span>
              <Segments
                label="Explore"
                values={[
                  ["note", "Single note"],
                  ["pentatonic", "Pentatonic"],
                  ["scale", "Full scale"],
                ]}
                value={mode}
                onChange={(mode) => update({ mode })}
              />
            </div>
            <div className="control-set quality-control">
              <span className="control-label">Key</span>
              <Segments
                label="Key quality"
                values={[
                  ["major", "Major"],
                  ["minor", "Minor"],
                ]}
                value={quality}
                disabled={mode === "note"}
                onChange={(quality) => update({ quality })}
              />
            </div>
            <div className="control-set spelling-control">
              <label className="control-label" htmlFor="spelling">
                Key names
              </label>
              <select
                id="spelling"
                value={flats ? "flats" : "sharps"}
                onChange={(event) =>
                  update({ flats: event.target.value === "flats" })
                }
              >
                <option value="sharps">Sharps ♯</option>
                <option value="flats">Flats ♭</option>
              </select>
            </div>
          </div>
          <div className="root-keys" role="group" aria-label="Root note">
            {(flats ? FLATS : SHARPS).map((name, pc) => (
              <button
                key={pc}
                type="button"
                aria-label={`Root ${name}`}
                aria-pressed={pc === root}
                onClick={() => update({ root: pc })}
              >
                <span>{name}</span>
              </button>
            ))}
          </div>
        </section>
        <section className="neck-section" aria-labelledby="scale-title">
          <div className="scale-heading">
            <div className="scale-title">
              <span className="root-swatch" aria-hidden="true" />
              <h2 id="scale-title">{title}</h2>
            </div>
            <div className="neck-length">
              <span>{frets} frets</span>
              <button
                type="button"
                className="neck-toggle"
                aria-expanded={frets === 24}
                aria-controls="fretboard"
                onClick={() => update({ frets: frets === 24 ? 14 : 24 })}
              >
                {frets === 24 ? "Collapse to 14" : "Expand to 24"}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d={
                      frets === 24
                        ? "M1 8h5m-3-3 3 3-3 3m12-3h-5m3-3-3 3 3 3"
                        : "M6 8H1m3-3L1 8l3 3m6-3h5m-3-3 3 3-3 3"
                    }
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
          <div
            className="scale-formula"
            role="group"
            aria-label="Notes in this scale"
          >
            {notes.map((note) => (
              <button
                className={`formula-note ${note.isRoot ? "formula-root" : ""}`}
                key={note.pc}
                aria-pressed={selected?.pc === note.pc}
                onClick={() => setSelected(note)}
                aria-label={`${note.name}, ${note.intervalName.toLowerCase()}; highlight on neck`}
              >
                <strong>{note.name}</strong>
                <span>{note.isRoot ? "Root" : note.interval}</span>
              </button>
            ))}
          </div>
          <div className="neck-surface">
            <div className="neck-meta">
              <span>
                High E <span className="meta-direction">· thinnest string</span>
              </span>
              <span>0 = open string</span>
            </div>
            <Fretboard
              frets={frets}
              positions={positions}
              labels={labels}
              selected={selected}
              onSelect={setSelected}
            />
            <div className="neck-meta bottom-meta">
              <span>
                Low E <span className="meta-direction">· thickest string</span>
              </span>
              <span>All octaves shown</span>
            </div>
          </div>
          <div className="neck-toolbar">
            <div className="legend">
              <span>
                <i className="legend-dot root-dot" />
                Root note
              </span>
              {mode !== "note" && (
                <span>
                  <i className="legend-dot scale-dot" />
                  Scale note
                </span>
              )}
            </div>
            <div className="label-control">
              <span>Labels</span>
              <Segments
                label="Fretboard labels"
                values={[
                  ["notes", "Notes"],
                  ["intervals", "Intervals"],
                ]}
                value={labels}
                onChange={setLabels}
              />
            </div>
          </div>
        </section>
        <aside
          className={`note-inspector ${selected ? "has-selection" : ""}`}
          aria-live="polite"
        >
          <div className="inspector-icon">
            {selected ? (
              <span>
                {selected.name}
                <sub>{selected.octave ?? ""}</sub>
              </span>
            ) : (
              <svg
                width="26"
                height="26"
                viewBox="0 0 26 26"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="13"
                  cy="13"
                  r="9"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle cx="13" cy="13" r="3" fill="currentColor" />
              </svg>
            )}
          </div>
          <div className="inspector-copy">
            <strong>
              {selected
                ? selected.fret !== undefined
                  ? `String ${selected.string.number} (${selected.string.label}) · ${selected.fret === 0 ? "Open string" : `Fret ${selected.fret}`}`
                  : `${selected.name} · ${selected.intervalName.toLowerCase()}`
                : "A little context for every note."}
            </strong>
            <p>
              {selected
                ? selected.fret !== undefined
                  ? `${selected.intervalName} in ${rootName}${mode === "note" ? "" : ` ${quality}`}. ${selected.isRoot ? "Every filled blue marker is this root in another octave." : "The filled blue markers show the root note."}`
                  : `Every ${selected.name} is outlined on the neck. Select a position to see its string and octave.`
                : "Select a note on the neck for its string, fret and octave. Select a scale note above to find it everywhere."}
            </p>
          </div>
          <div className="position-total">
            <strong>{positions.length}</strong>
            <span>positions</span>
          </div>
        </aside>
      </main>
      <footer>
        <span>
          <FretIcon small />
          Made for the moments between songs.
        </span>
        <span>
          Tuning <b>E</b> <b>A</b> <b>D</b> <b>G</b> <b>B</b> <b>E</b>
        </span>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
