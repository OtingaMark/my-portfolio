import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { email } from "./Contact";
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
  ["Expected timeline"],
  ["Technologies involved", null, true],
  ["Budget range", null, true],
  [
    "Preferred collaboration type",
    ["Project partnership", "Open source", "Freelance", "Study group", "Other"],
  ],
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
      encodeURIComponent(data["Project title"].trim()) +
      "&body=" +
      encodeURIComponent(body),
  };
}
export default function Collaborate() {
  const [params] = useSearchParams();
  const [draft, setDraft] = useState(null);
  const [status, setStatus] = useState("");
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
    setStatus("Copying…");
    try {
      await navigator.clipboard.writeText(draft.body);
      setStatus("Copied. Paste into an email to " + email);
    } catch {
      setStatus("Select and copy the draft below manually.");
    }
  }
  return (
    <section>
      <small>Collaborate</small>
      <h1>Work with me.</h1>
      <p>
        This form prepares an email to {email}. Nothing is sent or stored by
        this site. All fields are required unless marked optional.
      </p>
      <form
        onSubmit={submit}
        onChange={() => {
          setDraft(null);
          setStatus("");
        }}
      >
        <input hidden name="website" autoComplete="off" tabIndex={-1} />
        <div className="grid">
          {fields.map(([name, type, optional]) => {
            const props = {
              name,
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
                {name}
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
                    type={type === "email" ? "email" : "text"}
                    autoComplete={type || "off"}
                    maxLength={120}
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
              <button type="button" onClick={copy}>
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
