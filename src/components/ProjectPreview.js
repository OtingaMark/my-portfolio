import Cinematic from "./Cinematic";
import { useRef } from "react";
import { Maximize2, X } from "lucide-react";
import connect from "../assets/connectu.png";
import skill from "../assets/skillx.jpg";
import health from "../assets/healthaware.png";
import savings from "../assets/kifuko.png";
import iq from "../assets/commentiq-dashboard.jpg";

const previews = {
  CommentIQ: [
    iq,
    "Local walkthrough · synthetic comments",
    "CommentIQ dashboard showing the local feedback briefing for a synthetic sample.",
  ],
  "ConnectU-Full": [
    connect,
    "Matching logic",
    "PHP excerpt awarding ten points per shared interest.",
  ],
  skillx: [
    skill,
    "Interface design board",
    "SkillX mobile design board showing onboarding, lessons and skill discovery.",
  ],
  SemProject_MLEngine: [
    health,
    "Model evaluation",
    "CatBoost feature importance chart from the HealthAware notebook. Age ranks highest.",
  ],
  Kifuko: [
    savings,
    "Pocket validation",
    "C# excerpt rejecting blank or duplicate pocket names.",
  ],
};
export const isFeatured = (item) =>
  item.repo === "ChickenVillage-3D" || Object.hasOwn(previews, item.repo);

export default function ProjectPreview({ repo, name }) {
  const dialog = useRef(null);
  if (repo === "ChickenVillage-3D") return <Cinematic compact />;
  if (!previews[repo]) return null;
  const [src, caption, alt] = previews[repo];
  return (
    <>
      <button
        className="preview"
        onClick={() => dialog.current.showModal()}
        aria-label={"Enlarge " + name + " " + caption}
        aria-haspopup="dialog"
      >
        <img loading="lazy" decoding="async" src={src} alt="" />
        <span>
          {caption}
          <Maximize2 size={16} />
        </span>
      </button>
      <dialog ref={dialog} aria-label={name + " " + caption}>
        <div className="row">
          <strong>
            {name} / {caption}
          </strong>
          <button
            aria-label="Close preview"
            onClick={() => dialog.current.close()}
          >
            <X size={20} />
          </button>
        </div>
        <img src={src} loading="lazy" alt={alt} />
        <a href={src} target="_blank" rel="noreferrer">
          Open {name} image in a new tab ↗
        </a>
      </dialog>
    </>
  );
}
