import { Link } from "react-router-dom";
const profile = {
  "Mission and vision": null,
  "Projects and products": null,
  "Capabilities and current initiatives": null,
};
export default function TafutaWorks() {
  return (
    <section style={{ "--accent": "#66e3bd" }}>
      <small>Initiative / TW</small>
      <h1>
        Tafuta<span>Works</span>
      </h1>
      <div className="grid">
        {Object.entries(profile).map(([name, text]) => (
          <article key={name}>
            <h2>{name}</h2>
            <p>{text || "Awaiting an overview from TafutaWorks."}</p>
          </article>
        ))}
      </div>
      <h2>Interested in taking part?</h2>
      <p>
        Tell me what you would like to contribute or how you envision a
        partnership.
      </p>
      <div className="actions">
        <Link className="primary-button" to="/collaborate?topic=TafutaWorks">
          Propose a partnership
        </Link>
        <Link to="/contact">Contact Mark →</Link>
      </div>
    </section>
  );
}
