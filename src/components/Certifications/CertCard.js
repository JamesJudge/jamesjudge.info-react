import React from "react";
export default function CertCard({name,meta,url}){return(<div className="cert"><b>{name}</b><span>{meta}</span><a href={url} target="_blank" rel="noopener noreferrer">Verify credential ↗</a></div>);}
