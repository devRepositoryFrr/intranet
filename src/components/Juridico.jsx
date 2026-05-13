import $, { each } from 'jquery';
import Accesibilidad from './Accesibilidad'
import GaleriaHeader from './GaleriaHeader'

import Axios from 'axios';
import Alerta from './Alerta';
import '../assets/css/scroll.css';
import '../assets/css/navbar.css';
import '../assets/css/modal.css';
import '../assets/css/content.css';
import '../assets/css/notificacion.css';
import '../assets/css/listas.css';
import '../assets/css/datepicker.css';
import '../assets/css/emergente.css';
import '../assets/js/jquery.serializeToJSON'
import Alerta_ from '../assets/js/Alerta.js';
import { getUserCredenciales } from '../utils/storage';

import { Redirect, Link, useHistory } from "react-router-dom";
import Inicio from './Inicio.jsx';
import React, { useState, useEffect } from 'react';

function Juridico(props) {

    const history = useHistory(); // <-- React Router v5
    const [user, setUser] = useState(null);

    useEffect(() => {
        const usr = getUserCredenciales();
        if (!usr) {
            history.push("/int/#/"); // Redirige si no hay usuario
        } else {
            setUser(usr);
        }
    }, [history]);

    useEffect(() => {
        if (!user) return; // Espera a que el usuario esté cargado

        let modulo = "Juridico";
        let val = 0;

      const scrollToElement = (id) => {
    try {
        let el = document.getElementById(id);
        el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
    } catch (e) { }
};


        const scrollTop = (id) => {
            try {
                let el = document.getElementById(id);
                el.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
            } catch (e) { }
        }

        const timeLine = () => {

            if (modulo == "Juridico") {
                if (val != 1) {

                    $('#to_top').hide(0);
                    $('#buscar').hide(0);

                    $(window).scroll(function () {
                        var windowHeight = $(window).scrollTop();
                        var contenido2 = $("#timeline").offset();
                        var contenido3 = $(".colofon").offset();

                        if (contenido2 && contenido3) {
                            contenido2 = contenido2.top;
                            contenido3 = contenido3.top;

                            if (windowHeight >= contenido2 && windowHeight <= contenido3 - 270) {
                                $('#to_top').fadeIn(500);
                                $('#buscar').fadeIn(500);
                            } else {
                                $('#to_top').fadeOut(500);
                                $('#buscar').fadeOut(500);
                            }
                        }
                    });

                }
                var current_year = "";
                var direction = "l";
                $.getJSON("https://sistemaintegral.conavi.gob.mx:81/api/JGjuridico", function (data) {
                    $.each(data, function (key, val) {

                        switch (direction) {
                            case "l": direction = "r"; break;
                            case "r": direction = "l"; break;
                        }

                        var element =
                            '<li id="element_time">' +
                            '<div id="' + val.fecha_acuerdo.toString().substring(0, 4) + '" class="direction-' + direction + '">' +
                            '<div class="flag-wrapper">' +
                            '<span class="hexa"></span>' +
                            '<span class="flag">' + val.sesion + '</span>' +
                            '<span class="time-wrapper">' +
                            '<span  class="time">' + val.fecha_acuerdo.toString().substring(0, 10) + '</span>' +
                            '</span>' +
                            '</div>' +
                            '<div style="text-align:left !important" class="desc">' + val.acuerdos +
                            '</div>' +
                            '</div>' +
                            '</li>';
                        $("#timeline").append(element)
                        if (val.fecha_acuerdo.toString().substring(0, 4) == current_year) {
                            current_year = val.fecha_acuerdo.toString().substring(0, 4);
                        } else {
                            current_year = val.fecha_acuerdo.toString().substring(0, 4);
                            <div id="fiscal" className="option-dropdown"></div>
                            $("#fiscal").append('<div class="option-dropdown anio" anio="' + val.fecha_acuerdo.toString().substring(0, 4) + '"><p>' + val.fecha_acuerdo.toString().substring(0, 4) + '</p></div>');
                        }
                    });

                });
                val = 1;

                $(document).on("click", ".anio", function (e) {
                    scrollTop($(this).attr("anio"));
                });
            }
        }

        const load = () => {
            timeLine();
            var refreshIntervalId = setInterval(() => {

                const script = document.createElement("script");
                script.id = "fmwk_gob";
                script.src = "https://framework-gb.cdn.gob.mx/gobmx.js";
                script.async = true;
                document.body.appendChild(script);

                $.each(user, function (key, val) {
                    $("#usr").text(val.nombre);
                });
                if ($('#navbarMainCollapse').length != 0) {
                    clearInterval(refreshIntervalId);
                    $("#fmwk_gob").remove();
                } else {
                    $("#fmwk_gob").remove();
                }
                $(".loading").addClass("hidden");
            }, 400);

            setInterval(() => {

            }, 1500);

            $("html, body").removeClass("gbColor");
            $("body").addClass("Inicio");
        }

        load();

    }, [user]);

    const out = () => {
        $(".navbar").remove();
        $(".main-footer").remove();

        $("#slideshow-container").remove();
        $("body").removeClass("Inicio");
        localStorage.clear();
        history.push("/int/#/");
    }

    const inicio = () => {
        history.push("/inicio");
    }

    if (!user) {
        return (<header></header>);
    }

    var is_restrict = "";
    var Permisos = [];
    var Modulos = [];
    $.each(user, function (key, val) {
        Permisos = val.permisos.split(",");
        Modulos = val.modulos.split(",");
    });

    return (
        <div className="Inicio">
            <header>

                <div className="loading">
                    <i className="gold fa fa-spin fa-bahai loading-icon"> </i>
                </div>

                <Accesibilidad />
                <Alerta />
                <GaleriaHeader />

                <div id="cont" className="container">
                    <p style={{ textAlign: "end" }}>
                        <span><i className="fas fa-user-alt gold"></i><strong style={{ paddingLeft: 8, paddingRight: 8 }} id="usr"></strong></span>
                        <span onClick={out} className="gold" style={{ cursor: "pointer" }}>/ Salir<i className="fas fa-sign-out-alt"></i></span>
                    </p>
                    <ol id="bread" className="breadcrumb">
                        <li><a href=""><i className="icon icon-home"></i></a></li>
                        <li className="enlace" onClick={inicio}>Inicio</li>
                        <li className="active">
                            <span className="nav-link">Jurídico</span>
                        </li>
                    </ol>

                    <h2 id="titulo">Línea del tiempo de juntas de gobierno</h2>
                    <hr className="red bottom-buffer"></hr>

                    <div id="to_top" className="flotante" style={{ right: 10, zIndex: 20 }}>
                        <div className="enlace bottom-buffer">
                           scroll("titulo");
                        </div>
                    </div>

                    <div id="buscar" className="flotante-a" style={{ right: 10, zIndex: 20 }}>
                        <div className="enlace bottom-buffer-x15  dropdown dropbtn" >
                            <i style={{ fontSize: 25 }} className="fas fa-plus-circle gold" ></i>
                            <div id="fiscal" className="dropdown-content">
                            </div>
                        </div>
                    </div>

                    <ul id="timeline" className="timeline">

                    </ul>

                </div>

                <div className="colofon red-text text-center">
                    <div className="row row-fixed">
                        <div className="col-lg-12 my-auto showcase-text">
                            <p className="lead mb-0">
                                Av.H.Escuela Naval Militar, Coapa, Presidentes Ejidales 1ª Sección, Ciudad de México.C.P.04470<br></br>Teléfono: 55.91.38.99.91<br></br>Opción 1<br></br>atencionciudadana @conavi.gob.mx
                            </p>
                        </div>
                    </div>
                </div>

            </header>
        </div>
    );
}

export default Juridico;
