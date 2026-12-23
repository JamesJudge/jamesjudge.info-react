import React from "react";
export default function SkillCard({name,years,description}){return(<div className="skill"><b>{name}</b><span className="yrs">{years}</span><p>{description}</p></div>);}
