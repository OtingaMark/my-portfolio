import { useState } from "react";

// Keyframes from src/scenes/CinematicController.cpp, storyTimeAt.
const beats = [
  [0, 0],
  [15, 7.5],
  [35, 15.5],
  [55, 19.6],
  [82, 25.5],
  [95, 30],
  [135, 45],
  [145, 51],
  [148, 56],
  [150, 60],
];
export function storyTime(seconds) {
  const i = beats.findIndex(([t]) => t >= seconds);
  if (i === 0) return 0;
  const [a, x] = beats[i - 1],
    [b, y] = beats[i];
  return x + ((seconds - a) / (b - a)) * (y - x);
}
export default function Cinematic({ compact = false }) {
  const [seconds, set] = useState(95);
  return (
    <div className="cinema">
      <small>OpenGL 3.3 / Cinematic controller</small>
      <div className="duration">
        02<em>:</em>30
      </div>
      <div className="track" aria-hidden="true">
        {beats.slice(1).map(([t], i) => (
          <span key={t} style={{ flex: t - beats[i][0] }} />
        ))}
      </div>
      <div className="row">
        <span>Village</span>
        <span>Hatch</span>
        <span>Race</span>
        <span>Finish</span>
      </div>
      {!compact && (
        <>
          <label>
            Explore the timeline
            <input
              type="range"
              min="0"
              max="150"
              value={seconds}
              onChange={(e) => set(Number(e.target.value))}
              aria-valuetext={seconds + " seconds"}
            />
          </label>
          <output>
            Playback {seconds}s → story clock {storyTime(seconds).toFixed(1)}s
          </output>
          <p>
            This diagram uses the controller’s timing table. Drag or use the
            arrow keys to see how the two clocks correspond.
          </p>
        </>
      )}
    </div>
  );
}
