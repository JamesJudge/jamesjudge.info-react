import React from "react";
export default function AppCard({status,title,body,link,github}){
    return(
        <article className="app">
            <span className="status">{status}</span>
            <h3>{title}</h3>
            <p>{body}</p>
            <div style={{display:"flex",flexDirection:"row",gap:"2rem"}}>
            {link && (
                <a href={link} target="_blank" rel="noopener noreferrer" style={{textDecoration:"none"}}>
                    View Live Preview
                </a>
            )}
            {github && (
                <a href={github} target="_blank" rel="noopener noreferrer" style={{textDecoration:"none"}}>
                    View Code
                </a>
            )}
            </div>
        </article>
    );
}
