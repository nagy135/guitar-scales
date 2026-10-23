import React from "react";
import { getBackingTrack } from "./backing-tracks.mjs";

export default function BackingTrack({ root, quality, rootName }) {
  const track = getBackingTrack(root, quality);
  const keyName = `${rootName} ${quality}`;
  const watchUrl = `https://www.youtube.com/watch?v=${track.videoId}`;

  return (
    <section className="backing-track" aria-labelledby="backing-title">
      <div className="backing-copy">
        <span className="backing-eyebrow">Backing track</span>
        <h2 id="backing-title">Play along in {keyName}.</h2>
        <p>Pick a key above, then press play and find your own melody.</p>
        <div className="track-credit" aria-live="polite">
          <strong>{track.title}</strong>
          <span>By {track.artist}</span>
        </div>
        <a href={watchUrl} target="_blank" rel="noreferrer">
          Open on YouTube <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="backing-player">
        <iframe
          key={track.videoId}
          src={`https://www.youtube.com/embed/${track.videoId}?rel=0&playsinline=1&loop=1&playlist=${track.videoId}`}
          title={`${keyName} backing track — ${track.title} by ${track.artist}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </section>
  );
}
