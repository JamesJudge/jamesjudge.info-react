import React from "react";
export default function TagList({tags}){return(<div className="tags">{tags.map((t)=>(<span className="tag" key={t}>{t}</span>))}</div>);}
