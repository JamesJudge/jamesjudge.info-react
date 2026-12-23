import React,{useState} from "react";
import {SKILLS} from "../../data/skills";
import SkillTabs from "./SkillTabs";
import SkillCard from "./SkillCard";
export default function Skills(){const [tab,setTab]=useState("Backend");return(<section id="skills"><div className="sec-head"><h2>Skills</h2></div><p className="sec-sub">Backend-first, full-stack capable. Pick a discipline — years shown are hands-on production experience.</p><SkillTabs categories={Object.keys(SKILLS)} active={tab} onSelect={setTab}/><div className="skill-grid">{SKILLS[tab].map(([name,yrs,desc])=>(<SkillCard key={name} name={name} years={yrs} description={desc}/>))}</div></section>);}
