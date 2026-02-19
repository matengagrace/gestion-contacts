import React from "react";
import './About.css';
import about_me from "../../images/about.png";
import Presentation from "./Presentation";
import Social from "./Social";

function About(){

    return(
        <div className="about" id="about">
            <div className="about_content">
                <div className="about_me">
                    <img src={about_me} alt="A propos de mois" />
                </div>
                <Presentation/>
                <Social/>
            </div>
        </div>
    );
}

export default About;