import React from "react";
import facebook from "../../images/facebook.xaml.svg";
import linkedin from "../../images/linkedin.xaml.svg";
import github from "../../images/github.xaml.svg";
import instagram from "../../images/instagram.xaml.svg";

function Social() {
    return (
        <div className="social">
            <div className="ligne"></div>
            <img src={facebook} alt="Facebook" />
            <img src={linkedin} alt="Linkedin" />
            <img src={github} alt="Github" />
            <img src={instagram} alt="Instagram" />
            <div className="ligne"></div>
        </div>
    );
}

export default Social;