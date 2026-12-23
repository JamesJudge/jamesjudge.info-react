import React from "react";
export default function AppCard({status,title,body}){return(<article className="app"><span className="status">{status}</span><h3>{title}</h3><p>{body}</p></article>);}
