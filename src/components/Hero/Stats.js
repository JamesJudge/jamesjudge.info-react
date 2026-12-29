import React from "react";
const STATS=[
    ["~30","years building web applications"],
    ["20 yrs","SQL database administration"],
    ["17","roles across 6+ industries"],
    ["4","recent Meta & Microsoft certifications"],
];

function Stat({value,label}){
    return(
        <div className="stat"><b>{value}</b><span>{label}</span></div>
    );
}

export default function Stats(){
    return(
        <div className="wrap">
            <div className="stats">
                {STATS.map(([v,l])=>(<Stat key={l} value={v} label={l}/>))}
            </div>
        </div>
    );
}
