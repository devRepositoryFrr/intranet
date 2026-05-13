import React, { useEffect } from "react";
import '../assets/css/menuAccesibilidad.css';

export default function Accesibilidad() {
    
    useEffect(() => {
        // Importar dinámicamente el script
        import('../assets/js/funciones-accesibilidad.js')
            .then(() => {
               // console.log('Funciones de accesibilidad cargadas');
            })
            .catch(err => {
                //console.error('Error cargando accesibilidad:', err);
            });
    }, []);

    return (
        <div>
            <div>
                <div id="mascara-lectura-top">
                </div>
            </div>
            <div id="mascara-lectura">



            </div>
            <div>
                <div id="mascara-lectura-bottom">
                </div>
            </div>

            <div id="guia-lectura">
            </div>

            <div id="menu-accesibilidad" className="div-ttexto">
                <div className="">
                    <div className="row">
                        <button id="menu-alt-open" className="texto-accesibilidad texto-accesibilidad-plus">
                            <i className="fas fa-child" aria-hidden="true" />
                        </button>
                    </div>

                    <div id="accesibilidad-alt">
                        <div className="row">
                            <button id="btnDislexia" className="texto-accesibilidad texto-accesibilidad-plus tip">
                                <i className="fas fa-italic" aria-hidden="true" />
                                <span>Cambio de tipografia dislexia.</span><i className=""></i>
                            </button>
                        </div>

                        <div className="row">
                            <button id="btnEv" className="texto-accesibilidad texto-accesibilidad-plus tip">
                                <i className="fas fa-text-height" aria-hidden="true" />
                                <span>Espaciado vertical.</span><i className=""></i>
                            </button>
                        </div>

                        <div className="row">
                            <button id="btnEh" className="texto-accesibilidad texto-accesibilidad-plus tip">
                                <i className="fas fa-text-width" aria-hidden="true" />
                                <span>Espaciado Horizontal.</span><i className=""></i>
                            </button>
                        </div>
                        <div className="row" >
                            <button id="btn-increase" className="texto-accesibilidad texto-accesibilidad-plus tip">
                                <b>A+</b>
                                <span>Aumentar tamaño de fuente.</span>
                            </button>
                        </div>
                        <div className="row" >
                            <button id="btn-orig" className="texto-accesibilidad texto-accesibilidad-plus tip">
                                <b>A</b>
                                <span>Restaurar tamaño de fuente.</span>
                            </button>
                        </div>
                        <div className="row">
                            <button id="btn-decrease" className="texto-accesibilidad texto-accesibilidad-plus tip">
                                <b>Aa-</b>
                                <span>Reducir tamaño de fuente.</span>
                            </button>
                        </div>
                        <div className="row">
                            <button id="btnEgrises" className="texto-accesibilidad texto-accesibilidad-plus tip">
                                <i className="fas fa-adjust" aria-hidden="true" />
                                <span>Escala de grises.</span>
                            </button>
                        </div>
                        <div className="row">
                            <button id="btnLpantalla" className="texto-accesibilidad texto-accesibilidad-plus tip">
                                <i className="fas fa-assistive-listening-systems" aria-hidden="true" />
                                <span>Lector de pantalla.</span>
                            </button>
                        </div>
                        <div className="row">
                            <button id="btnApuntero" className="texto-accesibilidad texto-accesibilidad-plus tip">
                                <i className="fas fa-mouse-pointer" aria-hidden="true" />
                                <span>Aumentar tamaño de puntero.</span>
                            </button>
                        </div>
                        <div className="row">
                            <button id="btnCcontraste" className="texto-accesibilidad texto-accesibilidad-plus tip">
                                <i className="fas fa-palette InvertContrast" aria-hidden="true" />
                                <span>Invertir colores.</span>
                            </button>
                        </div>
                        <div className="row">
                            <button id="btnMlectura" className="texto-accesibilidad texto-accesibilidad-plus tip">
                                <i className="fas fa-grip-lines" aria-hidden="true" />
                                <span>Mascara de lectura.</span>
                            </button>
                        </div>
                        <div className="row">
                            <button id="btnGlectura" className="texto-accesibilidad texto-accesibilidad-plus tip">
                                <i className="fas fa-low-vision" aria-hidden="true" />
                                <span>Guía de lectura.</span>
                            </button>
                        </div>



                    </div>
                </div>
            </div>
        </div>
    );
}