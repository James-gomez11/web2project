import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
export default function Contact() {
  const [sent,setSent]=useState(false);
  function submit(e){e.preventDefault();setSent(true);e.currentTarget.reset();}
  return <>
  <section className="page-hero"><div className="container"><span className="eyebrow">GET IN TOUCH</span><h1>We're here to <span>help.</span></h1><p>Have a question about appointments or services? Send us a message.</p></div></section>
  <section className="section">
    <div className="container contact-grid">
      <div><h2>Contact information</h2><p className="muted">These are sample contact details for the project. Replace them with the clinic's verified information.</p><div className="contact-item"><MapPin/><div><b>Visit us</b><span>Brikama, The Gambia</span></div></div>
      <div className="contact-item"><Phone/><div><b>Call us</b><span>+868 663 857</span></div></div>
      <div className="contact-item"><Mail/><div><b>Email us</b><span>jamesmgomez518@gmail.com</span></div></div>
      <div className="contact-item"><Clock/><div><b>Opening hours</b><span>Monday – Saturday, 8:00am – 6:00pm</span></div></div></div>
      <form className="form-card" onSubmit={submit}><h2>Send a message</h2>{sent&&<div className="alert success">Your demo message has been submitted.</div>}<label>Your name<input required placeholder="Full name"/></label><label>Email address<input type="email" required placeholder="you@example.com"/></label><label>Subject<input required placeholder="How can we help?"/></label><label>Message<textarea required rows="5" placeholder="Write your message..."/></label><button className="button button-primary" type="submit">Send message <Send size={16}/></button></form></div>
  </section>
  </>;
}
