import $, { each } from 'jquery';
import Accesibilidad from './Accesibilidad';
import GaleriaHeader from './GaleriaHeader';
import { Link } from "react-router-dom";
import Axios from 'axios';
import Alerta from './Alerta';
import Alerta_ from '../assets/js/Alerta';
import { useEffect, useState } from 'react';
import '../assets/css/checks.css';
import https from 'https';
import { getUserCredenciales } from '../utils/storage';

const user = getUserCredenciales();
var email = "";
var is_restrict = "";
Axios.defaults.httpsAgent = new https.Agent({ rejectUnauthorized: false });

const out = () => {
	localStorage.clear();
	window.location.href = "/int/#/";
}

const inicio = () => window.location.href = "/int/#/inicio";
const cursos = () => window.location.href = "/int/#/Reportescursos";

const load = () => {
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

	$("html, body").removeClass("gbColor");
	$("body").addClass("Inicio");
}

function btn(xaction) {
	switch (xaction) {
		case "1":
			$("#cursoSelect").prop("disabled", true);
			$("#btnConsultar").text("");
			$("#btnConsultar").append('<i id="iConsultar" class="fad fa-spinner fa-pulse"></i>');
			$("#btnConsultar").prop("disabled", true);
			break;
		case "2":
			$("#btnConsultar").text("");
			$("#btnConsultar").append('Consultar');
			$("#btnConsultar").prop("disabled", false);
			$("#cursoSelect").prop("disabled", false);
			break;
	}
}

function consulta() {
	const curso = $("#cursoSelect").val();
	if (!curso) {
		Alerta_("Selecciona un curso antes de continuar", "alertaOp alert alert-warning alert-dismissible");
		return;
	}

	const usr = JSON.parse(localStorage.getItem('credenciales'));
	const user = usr[0].email;

	btn("1");

	const agent = new https.Agent({ rejectUnauthorized: false });

	Axios.post(
        `https://sistemaintegral.conavi.gob.mx:81/api/reporte_cursos`,
        //`http://localhost:3001/api/reporte_cursos`,  
		{ curso, user },
		{ responseType: 'blob', httpsAgent: agent }
	).then(response => {
		if (response.data) {
			Alerta_("El reporte se generó con <strong>éxito</strong>", "alertaOp alert alert-success alert-dismissible");

			const url = window.URL.createObjectURL(new Blob([response.data]));
			const link = document.createElement('a');
			link.href = url;
			link.setAttribute('download', `Reporte_${curso}.xlsx`);
			document.body.appendChild(link);
			link.click();
		} else {
			Alerta_("<strong>Ocurrió un error</strong> al generar el reporte.", "alertaOp alert alert-danger alert-dismissible");
		}
		btn("2");
	}).catch(err => {
		btn("2");
		Alerta_("<strong>Error de conexión</strong> al generar el reporte.", "alertaOp alert alert-danger alert-dismissible");
	});
}

function Reportescursos() {
	const [selectedCurso, setSelectedCurso] = useState("");

	useEffect(() => {
		const user = getUserCredenciales();
		if (!user) {
			window.location.href = "/int/#/";
			return;
		}

		var Permisos = [];
		var Modulos = [];
		$.each(user, function (key, val) {
			Permisos = val.permisos.split(",");
			Modulos = val.modulos.split(",");
		});

		for (var i = 0; i < Modulos.length; i++) {
    // Si el usuario NO tiene permiso para el módulo actual
    if (!Permisos.toString().match(Modulos[i])) {
        $("." + Modulos[i]).remove(); // oculta elementos de ese módulo

        // Redirige si es el módulo de Reporte de Cursos
        if (Modulos[i] === "rep-cursos") {
            inicio();
        }
    }
}

if (is_restrict === "SI") out();
else load();
	}, []);

	return (
		<div className="Inicio">
			<header>
				<div id="loading" className="loading">
					<i className="gold fa fa-spin fa-bahai loading-icon"></i>
				</div>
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
						<li className="enlace" onClick={cursos}>Reporte de cursos</li>
					</ol>

					<h3>Reportes de Cursos</h3>
					<hr className="red" />

					<div className="form-group">
						<label htmlFor="cursoSelect">Selecciona un curso:</label>
						<select id="cursoSelect" className="form-control" onChange={(e) => setSelectedCurso(e.target.value)}>
							<option value="">-- Selecciona --</option>
							<option value="Curso Básico de Adquisiciones">Curso Básico de Adquisiciones</option>
							{/* Aquí podrás agregar más cursos después */}
						</select>
					</div>

					<button id="btnConsultar" onClick={consulta} className="btn btn-primary">Consultar</button>
				</div>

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

export default Reportescursos;
