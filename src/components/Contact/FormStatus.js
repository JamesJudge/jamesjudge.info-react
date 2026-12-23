import React from "react";
export default function FormStatus({state}){return(<div aria-live="polite">{state==="success"&&(<p className="form-status ok">Thanks — your message is on its way. I'll get back to you soon.</p>)}{state==="error"&&(<p className="form-status err">Something went wrong and your message didn't send. Please try again, or reach me on LinkedIn.</p>)}</div>);}
