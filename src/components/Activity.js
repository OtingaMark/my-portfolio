import { useState } from "react";

const profile = "https://github.com/OtingaMark";
let cached;
let pending;
async function loadPushes() {
  if (cached && Date.now() < cached.expires) return cached.items;
  if (pending) return pending;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  pending = fetch(
    "https://api.github.com/users/OtingaMark/events/public?per_page=50",
    { signal: controller.signal, credentials: "omit" },
  )
    .then((response) => {
      if (!response.ok) throw new Error("GitHub unavailable");
      return response.json();
    })
    .then((events) => {
      const items = events
        .filter(
          (e) =>
            e.type === "PushEvent" &&
            /^OtingaMark\/[\w.-]+$/i.test(e.repo?.name) &&
            /^[a-f0-9]{40}$/i.test(e.payload?.head) &&
            Number.isFinite(Date.parse(e.created_at)),
        )
        .slice(0, 6)
        .map((e) => ({
          repo: e.repo.name.split("/")[1],
          sha: e.payload.head,
          date: e.created_at.slice(0, 10),
          id: e.id,
        }));
      cached = { items, expires: Date.now() + 15 * 60 * 1000 };
      return items;
    })
    .finally(() => {
      clearTimeout(timer);
      pending = null;
    });
  return pending;
}
export default function Activity() {
  const [state, set] = useState("idle");
  const [items, show] = useState([]);
  async function check() {
    set("loading");
    try {
      show(await loadPushes());
      set("ready");
    } catch {
      set("error");
    }
  }
  return (
    <div className="activity">
      <h2>Public GitHub activity</h2>
      <p>
        Recent pushes from my public event feed. Each link opens the last commit
        in that push. GitHub can delay events.
      </p>
      <div className="actions">
        {state !== "ready" && (
          <button disabled={state === "loading"} onClick={check}>
            {state === "loading"
              ? "Checking GitHub…"
              : state === "error"
                ? "Retry"
                : "Load recent pushes"}
          </button>
        )}
        <a href={profile + "?tab=repositories"}>All repositories ↗</a>
        <a href={profile}>Contribution history ↗</a>
      </div>
      <div role="status">
        {state === "error"
          ? "The feed is unavailable. You can still browse the projects above."
          : state === "ready" && !items.length
            ? "No recent public pushes in this sample."
            : state === "ready"
              ? "Latest public pushes"
              : ""}
      </div>
      {items.map((item) => (
        <a
          className="push"
          key={item.id}
          href={profile + "/" + item.repo + "/commit/" + item.sha}
        >
          <time dateTime={item.date}>{item.date}</time>
          <strong>{item.repo}</strong>
          <code>{item.sha.slice(0, 7)} ↗</code>
        </a>
      ))}
    </div>
  );
}
