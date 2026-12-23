import React,{useState} from "react";
import FormField from "./FormField";
import FormStatus from "./FormStatus";
const FORMSPREE_ENDPOINT="https://formspree.io/f/xeakpvld";
export default function ContactForm(){
  const [formState,setFormState]=useState("idle"); // idle | sending | success | error
  const submitForm=async(e)=>{e.preventDefault();const form=e.currentTarget;setFormState("sending");
    try{const res=await fetch(FORMSPREE_ENDPOINT,{method:"POST",body:new FormData(form),headers:{Accept:"application/json"}});
      if(!res.ok)throw new Error("Formspree responded "+res.status);
      form.reset();setFormState("success");}catch(err){setFormState("error");}};
  return(<form className="contact-form" action={FORMSPREE_ENDPOINT} method="POST" onSubmit={submitForm}>
    <div className="field-row">
      <FormField label="Your name"><input type="text" name="name" autoComplete="name" placeholder="Jane Smith" required/></FormField>
      <FormField label="Your email"><input type="email" name="email" autoComplete="email" placeholder="jane@company.com" required/></FormField>
    </div>
    <FormField label="Message"><textarea name="message" rows="6" placeholder="Tell me about the role or project…" required></textarea></FormField>
    <input type="hidden" name="_subject" value="Portfolio contact — jamesjudge.info"/>
    <input type="text" name="_gotcha" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{display:"none"}}/>
    <div><button className="btn primary" type="submit" disabled={formState==="sending"}>{formState==="sending"?"Sending…":"Send message"}</button></div>
    <FormStatus state={formState}/>
  </form>);}
