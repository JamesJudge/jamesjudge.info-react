import React from "react";
export default function TimelineItem({when,role,org}){return(<div className="trow"><span className="when">{when}</span><div><b>{role}</b><span>{org}</span></div></div>);}
