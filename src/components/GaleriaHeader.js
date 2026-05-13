import React from "react";
import '../assets/css/slideshow.css';
import '../assets/js/slideshow.js';

export default function GaleriaHeader() {
    return (
        <div>

            <div id="slideshow-container" className="slideshow-container">

                <div className="mySlides slider gal_1 gal-strech"></div>
                <div className="mySlides slider gal_2 gal-strech"></div>
                <div className="mySlides slider gal_3 gal-strech"></div>
                <div className="mySlides slider gal_4 gal-strech"></div>
                <div className="mySlides slider gal_5 gal-strech"></div>
                <div className="mySlides slider gal_6 gal-strech"></div>
                <div className="mySlides slider gal_7 gal-strech"></div>
                <div className="mySlides slider gal_8 gal-strech"></div>
                

            </div>
            <div className="dots-position">
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
                <span className="dot"></span>
                
            </div>
        </div>
    );
}