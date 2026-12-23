import React from "react";
const LINKS=[["#skills","Skills"],["#work","Selected work"],["#experience","Experience"],["#apps","Sample apps"],["#contact","Contact"]];
export default function NavLinks(){return(<div className="nav-links">{LINKS.map(([href,label])=>(<a key={href} href={href}>{label}</a>))}</div>);}
