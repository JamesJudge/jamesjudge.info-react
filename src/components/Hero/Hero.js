import React from "react";
import HeroCard from "./HeroCard";
import HeroActions from "./HeroActions";
import Stats from "./Stats";
export default function Hero(){
    return(
        <>
            <header className="wrap hero" id="top">
                <div>
                    <p className="eyebrow">
                        Bloomfield, New Jersey · Remote-friendly · US citizen, no sponsorship needed
                    </p>
                    <h1>
                        James Judge 
                        <span className="thin">Linux Software Solutions Engineer — PHP or Python 
                        backend with modern React front end, built to last.</span>
                    </h1>
                    <p className="lede">
                        I design, build, and support web platforms end to end: 
                        <strong>application architecture, APIs, databases, and the Linux/AWS infrastructure underneath</strong>. 
                        Almost thirty years across eCommerce, healthcare, education, and finance — from Magento storefronts and 
                        Drupal Commerce to Node.js healthcare systems and React front ends.
                    </p>
                    <HeroActions/>
                </div>
                <HeroCard/>
            </header>
            <Stats/>
        </>
    );}
