import React from "react";
import TagList from "./TagList";
export default function WorkCard({when,title,org,body,tags}){return(<article className="card"><span className="when">{when}</span><h3>{title}</h3><p className="org">{org}</p><p>{body}</p><TagList tags={tags}/></article>);}
