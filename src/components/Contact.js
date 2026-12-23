import { Link } from "react-router-dom";
import { Socials } from "./Home";
import "./Contact.css";
export const email = "otingamark@gmail.com";
export default function Contact() {
  return (
    <section>
      <small>Contact</small>
      <h1>Let’s talk.</h1>
      <p>
        Send me a question, suggest a project or tell me where you could use
        another pair of hands.
      </p>
      <a className="email" href={"mailto:" + email}>
        {email}
      </a>
      <Socials />
      <p>
        For a project enquiry, include a link to your work and tell me where you
        could use help. The form will prepare a draft for your email app.
      </p>
      <Link className="primary-button" to="/collaborate">
        Start a project inquiry →
      </Link>
    </section>
  );
}
