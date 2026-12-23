import React from "react";
export default function SkillTabs({categories,active,onSelect}){return(<div className="tabs" role="tablist" aria-label="Skill categories">{categories.map((k)=>(<button key={k} className="tab" role="tab" aria-selected={active===k} onClick={()=>onSelect(k)}>{k}</button>))}</div>);}
