import React from "react";
const FACTS=[
    ["Current role","James Judge Infotech, LLC"],
    ["Focus","PHP · Python · Linux"],
    ["Also","React · WordPress · Drupal · Magento"],
    ["Leadership","Code reviews · Mentoring · CI/CD"],
    ["Start date","Immediately available"],
];

function Fact({label,value}){
    return(
        <div className="fact">
            <dt>{label}</dt>
            <dd>{value}</dd>
        </div>
    );
}

export default function HeroCard(){
    return(
        <aside className="hero-card" aria-label="At a glance">
            <h2>At a glance</h2>
            <dl style={{margin:0}}>
                {FACTS.map(([l,v])=>(<Fact key={l} label={l} value={v}/>))}
            </dl>
        </aside>
    );
}
