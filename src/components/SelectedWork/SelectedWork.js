import React from "react";
import {WORK} from "../../data/work";
import WorkCard from "./WorkCard";
export default function SelectedWork(){return(<section id="work"><div className="sec-head"><h2>Selected work</h2></div><p className="sec-sub">Representative engagements — commerce platforms, healthcare systems, university infrastructure, and hardware communications.</p><div className="cards">{WORK.map((w)=>(<WorkCard key={w.title} {...w}/>))}</div></section>);}
