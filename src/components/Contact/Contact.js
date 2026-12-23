import React from "react";
import ContactForm from "./ContactForm";
import ContactSide from "./ContactSide";
export default function Contact(){return(<section className="contact" id="contact"><h2>Let's talk about your platform.</h2><p>I'm looking for my next PHP or Python role — backend engineering, platform work, or technical leadership — and I'm available to start immediately. Send a message and it comes straight to me.</p><div className="contact-grid"><ContactForm/><ContactSide/></div></section>);}
