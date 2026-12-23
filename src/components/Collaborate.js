import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { email } from "./Contact";
const options = {
  "Existing project contribution":
    "Which feature or bug needs attention? Include a repository or issue link if you can.",
  "Technical partnership":
    "What are you building and what technical responsibilities would we share?",
  "Project proposal": "What would you like to build, and who would use it?",
  "Hackathon participation":
    "Which hackathon are you entering? Include the event link, dates and the role you’re looking to fill.",
  "Startup and innovation discussion":
    "What problem have you noticed, who faces it and what would you like to explore together?",
  "Technical collaboration":
    "Which part of your system could we work on together?",
  "Open-source contribution":
    "Share the repository and the issue or feature you have in mind.",
  Mentorship: "What are you learning, and what would you like to discuss?",
  Networking: "Introduce yourself and tell me what connects our interests.",
  Freelance: "Describe the deliverable and any constraints.",
  "Study group": "Which topic or course would you like to explore together?",
  Other: "How can we work together?",
};
const fields = [
  ["Full name", "name"],
  ["Email address", "email"],
  ["Organization or team", "organization", true],
  ["Project title"],
  [
    "Project category",
    [
      "Web development",
      "Mobile applications",
      "Backend systems",
      "AI and machine learning",
      "Data projects",
      "Open-source collaboration",
      "Other technical projects",
    ],
  ],
  ["Expected timeline", null, true],
  ["Repository or reference link", "url", true],
  ["Technologies involved", null, true],
  ["Budget range", null, true],
  ["Project description"],
];
export function prepareDraft(data) {
  const body = Object.entries(data)
    .filter(([, v]) => v.trim())
    .map(([key, value]) => key + ": " + value.trim())
    .join("\r\n");
  return {
    body,
    url:
      "mailto:" +
      email +
      "?subject=" +
      encodeURIComponent((data["Project title"] || data.Subject).trim()) +
      "&body=" +
      encodeURIComponent(body),
  };
}
export default function Collaborate() {
  const [params] = useSearchParams();
  const [draft, setDraft] = useState(null);
  const [status, setStatus] = useState("");
  const [kind, setKind] = useState("Project proposal");
  const personal = [
    "Mentorship",
    "Networking",
    "Study group",
    "Startup and innovation discussion",
  ].includes(kind);
  const version = useRef(0);
  const activeFields = personal
    ? fields.filter(
        ([key]) =>
          ![
            "Project category",
            "Expected timeline",
            "Technologies involved",
            "Budget range",
          ].includes(key),
      )
    : kind === "Hackathon participation"
      ? fields.filter(
          ([key]) => !["Budget range", "Project category"].includes(key),
        )
      : fields;
  function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (data.website) {
      setStatus("Unable to prepare this request.");
      return;
    }
    delete data.website;
    setDraft(prepareDraft(data));
    setStatus("Draft ready. Review and send it in your email app.");
  }
  async function copy() {
    const current = version.current;
    setStatus("Copying…");
    try {
      await navigator.clipboard.writeText(draft.body);
      if (version.current !== current) return;
      setStatus("Copied. Paste into an email to " + email);
    } catch {
      if (version.current !== current) return;
      setStatus("Select and copy the draft below manually.");
    }
  }
  return (
    <section>
      <small>Collaborate</small>
      <h1>Work with me.</h1>
      <p className="lead">
        Invite me to a hackathon, share a startup idea or suggest a project we
        could build together. I’m also open to technical discussions,
        open-source contributions and mentorship.
      </p>
      <p>
        This form prepares an email to <a href={"mailto:" + email}>{email}</a>.
        Nothing is sent or stored by this site. All fields are required unless
        marked optional.
      </p>
      <form
        method="post"
        onSubmit={submit}
        onChange={() => {
          version.current++;
          setDraft(null);
          setStatus("");
        }}
      >
        <input hidden name="website" autoComplete="off" tabIndex={-1} />
        <div className="inquiry-kind">
          <label>
            Preferred collaboration type
            <select
              name="Preferred collaboration type"
              value={kind}
              onChange={(e) => setKind(e.target.value)}
            >
              {Object.keys(options).map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <p aria-live="polite">{options[kind]}</p>
        </div>
        <div className="grid">
          {activeFields.map(([name, type, optional]) => {
            const label =
              personal && name === "Project title"
                ? "Subject"
                : personal && name === "Project description"
                  ? "Message"
                  : name;
            const props = {
              name: label,
              required: !optional,
              onInput: (e) => {
                const el = e.currentTarget;
                el.setCustomValidity(
                  el.value && !el.value.trim()
                    ? "Enter text other than spaces."
                    : "",
                );
              },
            };
            return (
              <label key={name}>
                {label}
                {optional ? " (optional)" : ""}
                {Array.isArray(type) ? (
                  <select {...props}>
                    <option value="">Choose one</option>
                    {type.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                ) : name === "Project description" ? (
                  <textarea {...props} rows={5} maxLength={1500} />
                ) : (
                  <input
                    {...props}
                    type={["email", "url"].includes(type) ? type : "text"}
                    pattern={
                      type === "url" ? "[Hh][Tt][Tt][Pp][Ss]?://.+" : undefined
                    }
                    title={
                      type === "url"
                        ? "Use a full link starting with https:// or http://"
                        : undefined
                    }
                    placeholder={type === "url" ? "https://" : undefined}
                    autoComplete={type || "off"}
                    maxLength={type === "url" ? 500 : 120}
                    defaultValue={
                      name === "Project title" &&
                      params.get("topic") === "TafutaWorks"
                        ? "TafutaWorks partnership"
                        : ""
                    }
                  />
                )}
              </label>
            );
          })}
        </div>
        <button className="primary-button">Prepare email</button>
        <p role="status">{status}</p>
        {draft && (
          <>
            <div className="actions">
              {draft.url.length < 1900 ? (
                <a href={draft.url}>Open email app →</a>
              ) : (
                <p>
                  Long draft. Copy it into your email app to avoid truncation.
                </p>
              )}
              <button
                type="button"
                disabled={status === "Copying…"}
                onClick={copy}
              >
                Copy draft
              </button>
            </div>
            <textarea
              aria-label="Email draft"
              readOnly
              rows={9}
              value={draft.body}
            />
          </>
        )}
      </form>
    </section>
  );
}
