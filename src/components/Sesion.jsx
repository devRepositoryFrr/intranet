import React, { useState, useEffect } from 'react';
import $, { each } from 'jquery';
import { Redirect, Link, useHistory } from "react-router-dom";
import Axios from 'axios';
import '../assets/js/jquery.serializeToJSON'
import '../assets/css/sesion.css';
import logo from "../assets/img/Nuevo-Logo-Conavi.png";

const isLogged = localStorage.getItem('credenciales');

const visita = (email) => {
    Axios.post('https://sistemaintegral.conavi.gob.mx:81/api/nueva_visita', {
        email: email,
    }).then(
        (response) => {
            // Success
        },
    ).catch(
        (err) => {
            console.error('Error en visita:', err);
        });
}

const color = '#a2ccb6';

// ✅ Función Alerta mejorada
const Alerta = (mensaje, clase) => {
    // Crear o actualizar el elemento de alerta
    let alertaDiv = document.getElementById('alertaOp');
    if (!alertaDiv) {
        alertaDiv = document.createElement('div');
        alertaDiv.id = 'alertaOp';
        alertaDiv.style.position = 'fixed';
        alertaDiv.style.top = '20px';
        alertaDiv.style.right = '20px';
        alertaDiv.style.zIndex = '9999';
        alertaDiv.style.maxWidth = '400px';
        alertaDiv.style.padding = '15px';
        alertaDiv.style.borderRadius = '8px';
        document.body.appendChild(alertaDiv);
    }
    
    alertaDiv.className = clase;
    alertaDiv.innerHTML = mensaje;
    alertaDiv.style.display = 'block';
    
    // Auto-ocultar después de 5 segundos
    setTimeout(() => {
        if (alertaDiv) {
            alertaDiv.style.display = 'none';
        }
    }, 5000);
};

const isesion = () => {
    // ✅ Captura directa de valores más confiable
    const usr = $("#txtUsr").val().trim();
    const pwd = $("#txtPwd").val();

    // ✅ Validaciones básicas
    if (!usr || !pwd) {
        Alerta("<p style='text-align: justify'><strong>Por favor completa todos los campos.</strong></p>", "alert alert-warning");
        return;
    }

    //console.log('Usuario:', usr);
    //console.log('Contraseña length:', pwd.length); // solo muestra la longitud
    //console.log('Payload enviado:', { usr, pwd: '*****' }); // oculta la contraseña

    var url = "https://sistemaintegral.conavi.gob.mx:81/api/sesion";
    //var url = "http://localhost:3001/api/sesion";

    const payload = {
        usr: usr,
        psw: pwd
    };

    Axios.post(url, payload).then(
        (response) => {
            if (response.data && response.data.length > 0) {
                const user = response.data[0];
                
                if (user.nombre === "INEXISTENTE") {
                    Alerta("<p style='text-align: justify'><strong>El nombre de usuario o la contraseña son incorrectos.</strong> Comprueba que no esté activada la tecla Bloq Mayús y vuelve a introducir el nombre de usuario y contraseña.</p>", "alert alert-warning");
                } else {
                    visita(usr);
                    
                    localStorage.setItem('credenciales', JSON.stringify(response.data));
                    if (pwd === "1ntr@n3t.cnv") {
                        localStorage.setItem('flag', "[{\"cambio\":\"0\"}]");
                    } else {
                        localStorage.setItem('flag', "[{\"cambio\":\"1\"}]");
                    }

                    window.location.href = "/int/#/Inicio";
                }
            } else {
                Alerta("<p style='text-align: justify'><strong>Respuesta inválida del servidor.</strong></p>", "alert alert-danger");
            }
        },
    ).catch(
        (err) => {
            console.error('Error en la petición:', err);
            Alerta("<p style='text-align: justify'><strong>Error de conexión.</strong> Por favor intenta de nuevo.</p>", "alert alert-danger");
        });
}

function Sesion(props) {
    useEffect(() => {
        // ✅ Limpiar clases anteriores y aplicar específicas
        $("html, body").removeClass("gbColor Inicio");
        $("html, body").addClass("sesion-page");

        // ✅ Recargar o insertar el script del framework gobmx cada vez que entres a Sesion
        const existingScript = document.getElementById("fmwk_gob");
        if (existingScript) {
            existingScript.remove(); // borra el viejo
        }

        const script = document.createElement("script");
        script.id = "fmwk_gob";
        script.src = "https://framework-gb.cdn.gob.mx/gobmx.js";
        script.async = false;
        script.onload = () => {
           // console.log("✅ gobmx.js cargado en Sesion.jsx");
        };
        document.body.appendChild(script);
        
        // ✅ Cleanup al desmontar
        return () => {
            $("html, body").removeClass("sesion-page");
        };
    }, []);

    return (
        <div className="sesion-container">
            <div className="container">
                <div className="sesion-main-layout">
                    <div className="sesion-wallpaper"></div>
                    <div className="sesion-login">
                        <form id="frm-sesion">
                            <div className="text-center mb-3">
                                <img
                                    src={logo}
                                    alt="Comisión Nacional de Vivienda"
                                    className="img-fluid mb-2"
                                    style={{ 
                                        maxWidth: "200px",
                                        height: "auto" 
                                    }}
                                />
                            </div>
                            
                            <div className="text-center mb-3">
                                <p style={{ fontSize: "18px", marginBottom: "10px" }}>
                                    <strong>Intranet de la Comisión Nacional de Vivienda</strong>
                                </p>
                                <p style={{ fontSize: "16px", marginBottom: "20px" }}>
                                    <strong>Inicio de sesión</strong>
                                </p>
                            </div>

                            <div style={{ textAlign: "left", marginBottom: "10px" }}>
                                <p style={{ margin: "0 0 5px 0", fontWeight: "500" }}>Usuario</p>
                                <input
                                    type="text"
                                    id="txtUsr"
                                    name="login.txtUsr"
                                    className="form-control"
                                    placeholder="Ingresa tu usuario"
                                    autoComplete="username"
                                />
                            </div>

                            <div style={{ textAlign: "left", marginBottom: "20px" }}>
                                <p style={{ margin: "0 0 5px 0", fontWeight: "500" }}>Contraseña</p>
                                <input
                                    type="password"
                                    id="txtPwd"
                                    name="login.txtPwd"
                                    className="form-control"
                                    placeholder="Ingresa tu contraseña"
                                    autoComplete="current-password"
                                />
                            </div>
                        </form>

                        <button
                            onClick={isesion}
                            id="btnLogin"
                            className="sesion-btn-gold"
                            type="button"
                        >
                            Iniciar sesión
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Sesion;
