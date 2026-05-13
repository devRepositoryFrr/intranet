import React from "react";
import '../assets/css/slideshow.css';
import '../assets/js/slideshow.js';

export default function SystemsGalery() {
    return (
        <div>
            <div id="slideshow-container-systems" className="slideshow-container">
                <div className="mySlidesSystems slider sys-1 gal-strech"></div>
                <div className="mySlidesSystems slider sys-2 gal-strech"></div>
                <div className="mySlidesSystems slider sys-3 gal-strech"></div>
                <div className="mySlidesSystems slider sys-4 gal-strech"></div>
            </div>
            <div className="dots-position">
                <span className="dotSystem"></span>
                <span className="dotSystem"></span>
                <span className="dotSystem"></span>
                <span className="dotSystem"></span>
            </div>
        </div>
    );
}