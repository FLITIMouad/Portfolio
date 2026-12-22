import { lazy, useEffect, useRef, useState } from "react";
import { SectionWrapper } from "@hooks";
import { contactInfo } from "@constants";
import { SocialLinks } from "./Hero";
import Icon from "./Icon";
import Scene from "./Scene";

const Earth = lazy(() => import("./canvas/Earth"));
const env = import.meta.env;
const configured = env.VITE_APP_EMAILJS_SERVICE_ID && env.VITE_APP_EMAILJS_TEMPLATEID && env.VITE_APP_EMAILJS_PUBLIC_KEY;

function MessageForm() {
  const [status, setStatus] = useState("");
  async function send(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (status === "sending") return;
    if (!values.name.trim() || !values.message.trim()) {
      setStatus("Please enter your name and message.");
      return;
    }
    setStatus("sending");
    try {
      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(env.VITE_APP_EMAILJS_SERVICE_ID, env.VITE_APP_EMAILJS_TEMPLATEID, {
        from_name: values.name.trim(), from_email: values.email, message: values.message.trim(),
        to_name: env.VITE_APP_EMAILJS_RECEIVERID || "Mouad Fliti",
        to_email: env.VITE_APP_EMAILJS_USER_ID || contactInfo.email,
      }, env.VITE_APP_EMAILJS_PUBLIC_KEY);
      setStatus("Thanks! Your message has been sent.");
      form.reset();
    } catch {
      setStatus("Your message couldn’t be sent. Please email me directly.");
    }
  }
  return (
    <form onSubmit={send}>
      <label>Name<input name="name" autoComplete="name" required/></label>
      <label>Email<input name="email" type="email" autoComplete="email" required/></label>
      <label>Message<textarea rows="4" name="message" required/></label>
      <button className="btn primary" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
      <p role="status">{status !== "sending" && status}</p>
    </form>
  );
}

function Contact() {
  const globe = useRef(null);
  const [visible, setVisible] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  useEffect(() => {
    if (navigator.connection?.saveData || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "200px" });
    observer.observe(globe.current.parentElement);
    return () => observer.disconnect();
  }, []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopyStatus("Email copied");
    } catch {
      setCopyStatus("Select the email address to copy it.");
    }
  };

  return (
    <>
      <div>
        <p className="eyebrow">Contact</p>
        <h2>Let’s talk</h2>
        <p>Have a project or a role in mind? Get in touch.</p>
        <div className="email-row">
          <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
          <button onClick={copy} aria-label="Copy email address"><Icon name="copy" size={18}/></button>
          <small role="status">{copyStatus}</small>
        </div>
        <a href={`tel:${contactInfo.phone.replace(/\s/g,"")}`}>{contactInfo.phone}</a>
        <SocialLinks/>
        {configured && <MessageForm/>}
      </div>
      <div ref={globe} className="globe" aria-hidden="true">
        {visible && <Scene><Earth/></Scene>}
      </div>
    </>
  );
}
export default SectionWrapper(Contact, "contact");
