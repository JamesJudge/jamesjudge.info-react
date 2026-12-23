import React from "react";
import {CERTS} from "../../data/certifications";
import CertCard from "./CertCard";
export default function Certifications(){return(<section id="certs"><div className="sec-head"><h2>Certifications</h2></div><div className="certs">{CERTS.map(([name,meta,url])=>(<CertCard key={name} name={name} meta={meta} url={url}/>))}</div></section>);}
