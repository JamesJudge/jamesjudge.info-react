import React from "react";
import "./App.css";
import Nav from "./components/Nav/Nav";
import Hero from "./components/Hero/Hero";
import Skills from "./components/Skills/Skills";
import SelectedWork from "./components/SelectedWork/SelectedWork";
import Experience from "./components/Experience/Experience";
import SampleApps from "./components/SampleApps/SampleApps";
import Certifications from "./components/Certifications/Certifications";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
export default function App(){return(<div><Nav/><Hero/><main className="wrap"><Skills/><SelectedWork/><Experience/><SampleApps/><Certifications/><Contact/></main><Footer/></div>);}
