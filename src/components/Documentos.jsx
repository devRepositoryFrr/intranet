import React, { useState, useEffect } from 'react';
import { useHistory } from "react-router-dom";
import Axios from 'axios';
import Accesibilidad from './Accesibilidad';
import GaleriaHeader from './GaleriaHeader';
import Alerta from './Alerta';
import ModalFile from '../components/modal/modalFile.jsx';
import { getUserCredenciales } from '../utils/storage';

import '../assets/css/scroll.css';
import '../assets/css/navbar.css';
import '../assets/css/modal.css';
import '../assets/css/content.css';
import '../assets/css/notificacion.css';
import '../assets/css/listas.css';
import '../assets/css/datepicker.css';
import '../assets/css/emergente.css';

function Documentos() {
    const history = useHistory();
    const [user, setUser] = useState(null);
    const [showMenu, setShowMenu] = useState(false);
    const [titulos, setTitulos] = useState([]);
    const [enlaces, setEnlaces] = useState([]);
    const [subtitulos, setSubtitulos] = useState([]);
    const [selectedBloque, setSelectedBloque] = useState({ value: "0", path: "", tabla: "", sub_bloque: "" });
    const [selectedSubtitulo, setSelectedSubtitulo] = useState({ value: "0", path: "", sub_bloque: "" });
    const [descripcion, setDescripcion] = useState("");
    const [file, setFile] = useState(null);
    const [showSubClasificacion, setShowSubClasificacion] = useState(false);
    const [errors, setErrors] = useState({});
    const [currentEnlace, setCurrentEnlace] = useState("");
    const [expandedTitles, setExpandedTitles] = useState({});

    useEffect(() => {
        const credentials = getUserCredenciales();
        
        if (!credentials) {
            history.push("/");
            return;
        }

        setUser(credentials);
        checkPermissions(credentials);
        loadFramework();
    }, [history]);

    const loadFramework = () => {
        const script = document.createElement("script");
        script.id = "fmwk_gob";
        script.src = "https://framework-gb.cdn.gob.mx/gobmx.js";
        script.async = true;
        document.body.appendChild(script);

        const htmlBody = document.querySelector("html, body");
        const body = document.querySelector("body");
        
        if (htmlBody) htmlBody.classList.remove("gbColor");
        if (body) body.classList.add("Inicio");

        return () => {
            const existingScript = document.getElementById("fmwk_gob");
            if (existingScript) {
                existingScript.remove();
            }
        };
    };

    const checkPermissions = (userData) => {
        const permisos = userData.permisos?.split(",") || [];
        const modulos = userData.modulos?.split(",") || [];
        
        let hasPermission = true;
        
        modulos.forEach(modulo => {
            if (!permisos.includes(modulo)) {
                if (modulo === "adms-doc") {
                    hasPermission = false;
                }
            }
        });
        
        if (!hasPermission) {
            handleLogout();
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = "/int/#/";
    };

    const handleInicio = () => {
        window.location.href = "/int/#/inicio";
    };

    const handleDocumentos = () => {
        window.location.href = "/int/#/Documentos";
    };

    const obtenerTitulos = async (enlace) => {
        setCurrentEnlace(enlace);
        setShowMenu(true);
        setTitulos([]);
        setEnlaces([]);
        
        try {
            const responseTitulos = await Axios.get(
                `https://sistemaintegral.conavi.gob.mx:81/api/${enlace}a/T`
            );
            setTitulos(responseTitulos.data);

            const responseEnlaces = await Axios.get(
                `https://sistemaintegral.conavi.gob.mx:81/api/${enlace}a/L`
            );
            setEnlaces(responseEnlaces.data);
        } catch (error) {
            console.error("Error al obtener títulos:", error);
        }
    };

    const obtenerSubtitulos = async (e) => {
        const selectedOption = e.target.selectedOptions[0];
        const value = selectedOption.value;
        const path = selectedOption.getAttribute('path');
        const tabla = selectedOption.getAttribute('tabla');
        const sub_bloque = selectedOption.getAttribute('sub_bloque');

        setSelectedBloque({ value, path, tabla, sub_bloque });

        if (path === "X") {
            setShowSubClasificacion(true);
            
            const tablaMap = {
                "titulos_nt": "int_normateca",
                "titulos_ce": "int_comite_etica",
                "titulos_pl": "int_programa_labores"
            };

            try {
                const response = await Axios.get(
                    `https://sistemaintegral.conavi.gob.mx:81/api/subtitulos/${tablaMap[tabla]}/${value}`
                );
                setSubtitulos(response.data);
            } catch (error) {
                console.error("Error al obtener subtítulos:", error);
            }
        } else {
            setShowSubClasificacion(false);
            setSubtitulos([]);
        }
    };

    const handleSubtituloChange = (e) => {
        const selectedOption = e.target.selectedOptions[0];
        const value = selectedOption.value;
        const path = selectedOption.getAttribute('path');
        const sub_bloque = selectedOption.getAttribute('sub_bloque');

        setSelectedSubtitulo({ value, path, sub_bloque });
    };

    const submitFile = async (path) => {
        const safeName = file.name.replace(/\s+/g, "_");
        const renamedFile = new File([file], safeName, { type: file.type });
        const formData = new FormData();
        formData.append("file", renamedFile);
        formData.append("path", path);

        console.log("[UPLOAD] enviando:", { path, fileName: safeName, size: renamedFile.size, type: renamedFile.type });

        try {
            const resp = await Axios.post(
                'https://sistemaintegral.conavi.gob.mx:81/api/upload',
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );
            console.log("[UPLOAD] respuesta:", resp.status, resp.data);
            return resp.status >= 200 && resp.status < 300;
        } catch (error) {
            console.error("[UPLOAD] status:", error.response && error.response.status);
            console.error("[UPLOAD] body raw:", error.response && error.response.data);
            console.error("[UPLOAD] body JSON:", JSON.stringify(error.response && error.response.data, Object.getOwnPropertyNames((error.response && error.response.data && error.response.data.message) || {}), 2));
            try {
                const m = error.response && error.response.data && error.response.data.message;
                if (m) {
                    console.error("[UPLOAD] message.code:", m.code);
                    console.error("[UPLOAD] message.errno:", m.errno);
                    console.error("[UPLOAD] message.syscall:", m.syscall);
                    console.error("[UPLOAD] message.path:", m.path);
                    console.error("[UPLOAD] message.message:", m.message);
                    console.error("[UPLOAD] message keys:", Object.keys(m));
                }
            } catch(e) {}
            return false;
        }
    };

    const submitInsert = async (tabla, id_bloque, descripcionVal, ubicacion, sub_bloque) => {
        try {
            const response = await Axios.post(
                'https://sistemaintegral.conavi.gob.mx:81/api/nuevo_documento',
                {
                    tabla,
                    id_bloque,
                    descripcion: descripcionVal,
                    ubicacion,
                    sub_bloque
                }
            );

            if (response.data !== "") {
                window.mostrarAlertaGlobal("¡Registraste un nuevo documento con éxito!", "alert-success");
                return true;
            } else {
                window.mostrarAlertaGlobal("Ocurrió un error al registrar este documento.", "alert-danger");
                return false;
            }
        } catch (error) {
            console.error("Error al insertar documento:", error);
            window.mostrarAlertaGlobal("Ocurrió un error al registrar este documento.", "alert-danger");
            return false;
        }
    };

    const submitBaja = async (tabla, id, stat) => {
        try {
            const response = await Axios.post(
                'https://sistemaintegral.conavi.gob.mx:81/api/ocultar_doc',
                { tabla, id, stat }
            );

            if (response.data !== "") {
                window.mostrarAlertaGlobal("¡Modificación exitosa!", "alert-success");
                return true;
            } else {
                window.mostrarAlertaGlobal("Ocurrió un error al realizar esta modificación.", "alert-danger");
                return false;
            }
        } catch (error) {
            console.error("Error al ocultar documento:", error);
            return false;
        }
    };

    const submitUpdate = async (tabla, id) => {
        try {
            const response = await Axios.post(
                'https://sistemaintegral.conavi.gob.mx:81/api/baja_doc',
                { tabla, id }
            );

            if (response.data !== "") {
                window.mostrarAlertaGlobal("¡Modificación exitosa!", "alert-success");
                setTimeout(() => window.location.reload(), 1500);
            } else {
                window.mostrarAlertaGlobal("Ocurrió un error al realizar esta modificación.", "alert-danger");
                return false;
            }
        } catch (error) {
            console.error("Error:", error);
            return false;
        }
    };

    const toggleVisibility = async (enlaceItem) => {
        const tablaMap = {
            "titulos_nt": "int_normateca",
            "titulos_ce": "int_comite_etica",
            "titulos_pl": "int_programa_labores"
        };

        const tabla = tablaMap[currentEnlace];
        const newStat = enlaceItem.cve_bajal === "A" ? "B" : "A";

        const success = await submitBaja(tabla, enlaceItem.id, newStat);
        
        if (success) {
            setEnlaces(prevEnlaces =>
                prevEnlaces.map(e =>
                    e.id === enlaceItem.id
                        ? { ...e, cve_bajal: newStat }
                        : e
                )
            );
        }
    };

    const handleHistory = async (enlaceItem) => {
        const tablaMap = {
            "titulos_nt": "int_normateca",
            "titulos_ce": "int_comite_etica",
            "titulos_pl": "int_programa_labores"
        };

        const tabla = tablaMap[currentEnlace];
        await submitUpdate(tabla, enlaceItem.id);
    };

    const validar = async () => {
        const newErrors = {};
        
        const tablaMap = {
            "titulos_nt": "int_normateca",
            "titulos_ce": "int_comite_etica",
            "titulos_pl": "int_programa_labores"
        };

        let dirPath = "";
        let sub_bloque_final = selectedBloque.sub_bloque;

        if (selectedBloque.path === "X") {
            if (!selectedSubtitulo.path) {
                newErrors.subClasificacion = true;
            } else {
                dirPath = selectedSubtitulo.path;
                sub_bloque_final = selectedSubtitulo.sub_bloque;
            }
        } else {
            if (!selectedBloque.path || selectedBloque.path === "") {
                newErrors.clasificacion = true;
            } else {
                dirPath = selectedBloque.path;
            }
        }

        if (!descripcion || descripcion === "") {
            newErrors.nombre = true;
        }

        if (!file) {
            newErrors.documento = true;
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            const tabla = tablaMap[selectedBloque.tabla];
            const safeFileName = file.name.replace(/\s+/g, "_");
            const dirOnly = dirPath.endsWith("/") ? dirPath.slice(0, -1) : dirPath;
            const fullPathForDb = dirOnly + "/" + safeFileName;

            const uploadSuccess = await submitFile(dirOnly);
            if (!uploadSuccess) {
                window.mostrarAlertaGlobal("No se pudo subir el archivo al servidor. Revisa la conexion o el nombre del archivo.", "alert-danger");
                return;
            }

            const insertSuccess = await submitInsert(
                tabla,
                selectedBloque.value,
                descripcion,
                fullPathForDb,
                sub_bloque_final
            );

            if (insertSuccess) {
                setDescripcion("");
                setFile(null);
                setSelectedBloque({ value: "0", path: "", tabla: "", sub_bloque: "" });
                setSelectedSubtitulo({ value: "0", path: "", sub_bloque: "" });
                setShowSubClasificacion(false);
                setErrors({});
                obtenerTitulos(currentEnlace);
            }
        }
    };

    const renderEnlaces = (id_bloque) => {
        return enlaces
            .filter(enlace => enlace.id_bloque === id_bloque)
            .map(enlace => {
                if (enlace.subtitulo === "X") {
                    return (
                        <li key={enlace.id} id={`nt-link-${enlace.id}`}>
                            <strong>{enlace.descripcion}</strong>
                        </li>
                    );
                }

                const isVisible = enlace.cve_bajal === "A";
                const isHidden = !isVisible;

                if (currentEnlace === "titulos_nt") {
                    return (
                        <li
                            key={enlace.id}
                            id={`li_${enlace.id}`}
                            className={isHidden ? "minus hidden-item" : "minus"}
                        >
                            {isVisible && (
                                <>
                                    <i
                                        id={`i_${enlace.id}`}
                                        tabla={currentEnlace}
                                        cve={enlace.id}
                                        className="enlace minus-item hst gold fas fa-history espacio-lateral"
                                        onClick={() => handleHistory(enlace)}
                                    />
                                    <i
                                        id={`i_${enlace.id}`}
                                        tabla={currentEnlace}
                                        cve={enlace.id}
                                        nombre={enlace.descripcion}
                                        path={enlace.ubicacion}
                                        className="enlace minus-item upd gold fas fa-sync espacio-lateral"
                                    />
                                </>
                            )}
                            {isHidden && (
                                <i
                                    id={`i_${enlace.id}`}
                                    tabla={currentEnlace}
                                    cve={enlace.id}
                                    className="enlace hdn minus-item gold fas fa-eye"
                                    onClick={() => toggleVisibility(enlace)}
                                />
                            )}
                            <a
                                id={`nt-link-${enlace.id}`}
                                className="enlace enlace-nt"
                                href={`../int/${enlace.ubicacion}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {enlace.descripcion}
                            </a>
                        </li>
                    );
                } else {
                    return (
                        <li
                            key={enlace.id}
                            id={`li_${enlace.id}`}
                            className={isHidden ? "minus hidden-item" : "minus"}
                        >
                            <i
                                id={`i_${enlace.id}`}
                                tabla={currentEnlace}
                                cve={enlace.id}
                                nombre={enlace.descripcion}
                                path={enlace.ubicacion}
                                className={`enlace minus-item gold ${isVisible ? 'hdn fas fa-eye-slash' : 'vbl fas fa-eye'} espacio-lateral`}
                                onClick={() => toggleVisibility(enlace)}
                            >
                                {isVisible ? 'Ocultar elemento' : 'Mostrar elemento'}
                            </i>
                            <a
                                id={`nt-link-${enlace.id}`}
                                className="enlace enlace-nt"
                                href={`../int/${enlace.ubicacion}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {enlace.descripcion}
                            </a>
                        </li>
                    );
                }
            });
    };

    if (!user) return null;

    return (
        <div className="Inicio">
            <header>
                <Accesibilidad />
                <Alerta />
                <GaleriaHeader />

                <div id="modal" className="modal">
                    <ModalFile />
                </div>

                <div id="cont" className="container">
                    <p style={{ textAlign: "end" }}>
                        <span>
                            <i className="fas fa-user-alt gold"></i>
                            <strong style={{ paddingLeft: 8, paddingRight: 8 }} id="usr">
                                {user.nombre}
                            </strong>
                        </span>
                        <span onClick={handleLogout} className="gold" style={{ cursor: "pointer" }}>
                            / Salir<i className="fas fa-sign-out-alt"></i>
                        </span>
                    </p>

                    <ol className="breadcrumb">
                        <li><a href=""><i className="icon icon-home"></i></a></li>
                        <li className="enlace" onClick={handleInicio}>Inicio</li>
                        <li className="enlace" onClick={handleDocumentos}>Carga de documentación</li>
                    </ol>

                    <div className="row">
                        <div
                            onClick={() => obtenerTitulos("titulos_nt")}
                            id="adms-doc-nt"
                            className="col-md-4 bottom-buffer"
                        >
                            <div className="card">
                                <img className="nt" />
                                <p className="card-tittle red">Normateca</p>
                            </div>
                        </div>

                        <div
                            onClick={() => obtenerTitulos("titulos_pl")}
                            id="adms-doc-pl"
                            className="col-md-4 bottom-buffer"
                        >
                            <div className="card">
                                <img className="pl" />
                                <p className="card-tittle red">Programa de labores</p>
                            </div>
                        </div>

                        <div
                            onClick={() => obtenerTitulos("titulos_ce")}
                            id="adms-doc-ce"
                            className="col-md-4 bottom-buffer"
                        >
                            <div className="card">
                                <img className="ce" />
                                <p className="card-tittle red">Comité de ética </p>
                            </div>
                        </div>
                    </div>

                    <ul
                        style={{ marginLeft: 25, marginRight: 25, marginTop: 15 }}
                        id="menu"
                        className={showMenu ? "menu" : "menu hidden"}
                    >
                        <div className="bottom-buffer-x15">
                            <i style={{ fontSize: 20 }} className="gold fas fa-plus-circle"></i>
                            {" "}<strong>Nuevo elemento</strong>
                        </div>

                        <div className="row bottom-buffer">
                            <div className="col-md-6">
                                <small>
                                    Clasificación <strong className={`clasificacion req ${errors.clasificacion ? 'error' : ''}`}>*</strong>
                                </small>
                                <select
                                    onChange={obtenerSubtitulos}
                                    className="form-control"
                                    id="id_bloque"
                                    name="frm.id_bloque"
                                    placeholder="Clasificación"
                                    value={selectedBloque.value}
                                >
                                    <option value="0" path="">--Seleccione clasificación--</option>
                                    {titulos.map((titulo, idx) => (
                                        <option
                                            key={titulo.id || `t-${titulo.id_bloque}-${idx}`}
                                            className="t-nt"
                                            sub_bloque={titulo.sub_bloque}
                                            tabla={currentEnlace}
                                            path={titulo.root}
                                            value={titulo.id_bloque}
                                        >
                                            {titulo.descripcion}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-6">
                                <small>
                                    Nombre de archivo <strong className={`nombre req ${errors.nombre ? 'error' : ''}`}>*</strong>
                                </small>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="descripcion"
                                    name="frm.descripcion"
                                    placeholder="Nombre de archivo"
                                    value={descripcion}
                                    onChange={(e) => setDescripcion(e.target.value)}
                                />
                            </div>

                            {showSubClasificacion && (
                                <div className="sub_ col-md-12">
                                    <small>
                                        Sub clasificación <strong className={`sub-clasificacion req ${errors.subClasificacion ? 'error' : ''}`}>*</strong>
                                    </small>
                                    <select
                                        className="form-control"
                                        id="subtitulo"
                                        name="frm.subtitulo"
                                        placeholder="Sub clasificación"
                                        value={selectedSubtitulo.value}
                                        onChange={handleSubtituloChange}
                                    >
                                        <option value="0" path="">--Seleccione sub clasificación--</option>
                                        {subtitulos.map((sub, idx) => (
                                            <option
                                                key={sub.id || `s-${sub.id_bloque}-${idx}`}
                                                className="sub-nt"
                                                sub_bloque={sub.sub_bloque}
                                                path={sub.root}
                                                value={sub.id_bloque}
                                            >
                                                {sub.descripcion}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            <div className="col-md-12">
                                <small>
                                    Documento <strong className={`documento req ${errors.documento ? 'error' : ''}`}>*</strong>
                                </small>
                                <input
                                    className="form-control"
                                    id="file"
                                    accept="application/pdf"
                                    type="file"
                                    name="file"
                                    onChange={(e) => setFile(e.target.files[0])}
                                />
                            </div>

                            <div className="col-md-4">
                                <div className="input-group">
                                    <button onClick={validar} className="btn-primary btn">
                                        Subir
                                    </button>
                                </div>
                            </div>
                        </div>

                        {titulos.map(titulo => (
                            <li key={titulo.id_bloque} className={`t-nt titulos-nt${titulo.id_bloque}`}>
                                <input
                                    type="checkbox"
                                    name="list"
                                    id={`nt-title-${titulo.id_bloque}`}
                                />
                                <label htmlFor={`nt-title-${titulo.id_bloque}`}>
                                    {titulo.descripcion}
                                </label>
                                <ul className={`interior interior${titulo.id_bloque}`}>
                                    {renderEnlaces(titulo.id_bloque)}
                                </ul>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="hdn"></div>
                <div className="vbl"></div>
                <div className="colofon red-text text-center">
                    <div className="row row-fixed">
                        <div className="col-lg-12 my-auto showcase-text">
                            <p className="lead mb-0">
                                Av. H. Escuela Naval Militar, Coapa, Presidentes Ejidales 1ª Sección, Ciudad de México. C.P. 04470<br />
                                Teléfono: 55.91.38.99.91<br />
                                Opción 1<br />
                                atencionciudadana@conavi.gob.mx
                            </p>
                        </div>
                    </div>
                </div>
            </header>
        </div>
    );
}

export default Documentos;