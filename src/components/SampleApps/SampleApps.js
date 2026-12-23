import React from "react";
import {APPS} from "../../data/apps";
import AppCard from "./AppCard";
export default function SampleApps(){return(<section id="apps"><div className="sec-head"><h2>Sample apps</h2></div><p className="sec-sub">Planned demos to showcase current programming work — structured to run on AWS free-tier services (S3 + CloudFront, Lambda, DynamoDB). This portfolio itself is the first piece: a React front end, statically hosted. The apps below are coming soon.</p><div className="apps">{APPS.map((a)=>(<AppCard key={a.title} {...a}/>))}</div></section>);}
