import $, { each, valHooks } from 'jquery';
import Accesibilidad from './Accesibilidad.js'
import GaleriaHeader from './GaleriaHeader.js'
import { useEffect } from 'react';
import Axios from 'axios';
import Alerta from './Alerta.jsx';
import '../assets/css/scroll.css';
import '../assets/css/navbar.css';
import '../assets/css/modal.css';
import '../assets/css/content.css';
import '../assets/css/notificacion.css';
import '../assets/css/listas.css';
import '../assets/css/datepicker.css';
import '../assets/css/emergente.css';
import '../assets/js/soporte.js';
import '../assets/js/jquery.serializeToJSON.js'
import "datatables.net-dt/css/dataTables.dataTables.min.css"
import "datatables.net-dt/js/dataTables.dataTables"
import 'datatables.net-buttons-dt'
import Alerta_ from '../assets/js/Alerta.js';

import { Redirect, Link, useHistory } from "react-router-dom";
import Inicio from './Inicio.jsx';
import { getUserCredenciales } from '../utils/storage';
const FileDownload = require('js-file-download');
var xlsx = require("xlsx");
var user = '';
var api_cnfg = "https://sistemaintegral.conavi.gob.mx:81";
//var api_cnfg = "http://localhost:3001";
var dt = null;
var json;
var lang = {
	"sProcessing": "Procesando...",
	"sLengthMenu": "Mostrar _MENU_ registros",
	"sZeroRecords": "No se encontraron resultados",
	"sEmptyTable": "Ningún dato disponible en esta tabla",
	"sInfo": "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
	"sInfoEmpty": "Mostrando registros del 0 al 0 de un total de 0 registros",
	"sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
	"sInfoPostFix": "",
	"sSearch": "Buscar:",
	"sUrl": "",
	"sInfoThousands": ",",
	"sLoadingRecords": "Cargando...",
	"oPaginate": {
		"sFirst": "Primero",
		"sLast": "Último",
		"sNext": "Siguiente",
		"sPrevious": "Anterior"
	},
	"oAria": {
		"sSortAscending": ": Activar para ordenar la columna de manera ascendente",
		"sSortDescending": ": Activar para ordenar la columna de manera descendente"
	}
};

function tabla(json) {
	dt = $("#tblAVehiculo").DataTable({
		"destroy": true,
		"bDestroy": true,
		"colReorder": true,
		scrollCollapse: true,
		scrollY: '50vh',
		"paging": true, // disable paging
		pageLength: 5,
		"deferRender": true, // enable virtual scrolling
		"fixedHeader": true,
		"bInfo": false,

		data: json,
		columns: [
		//	{ data: 'Folio'},
			{ data: 'Fecha'},
			{ data: 'Email'},
			{ data: 'Nombre'},
		//	{ data: 'Cargo del solicitante'},
		//	{ data: 'Area_del_solicitante'},
			{ data: 'Telefono_del_solicitante'},
			{ data: 'Descripcion_de_la_ruta'},
		//	{ data: 'Numero_de_personas'},
		//	{ data: 'Personal_de_manejo'},
			{ data: 'Fecha_de_inicio'},
			{ data: 'Fecha_de_termino'},					
		//	{ data: 'Observaciones'}		
    		],
		    language: lang


	});
}

function getCtrlVehicular() {
	//var user = JSON.parse(localStorage.getItem('credenciales'));
	let mes = $("#cmbMes").val();
	//console.log("acceso")
	//console.log(mes)

	Axios.get(api_cnfg + "/api/CtrlVehicular").then((res) => {
		json = res.data[0];
		$.each(res.data, function (index, a) {
			//console.log(a[1])
			//json = a
		});
		console.log(json);
		tabla(json)



		

		
	});



}

const visita = (email) => {
	Axios.post('https://sistemaintegral.conavi.gob.mx:81/api/nueva_visita_ingsu', {

		email: email,

	}).then(
		(response) => {

		},

	).catch(
		(err) => {
			//console.log(err)
		});
}

const load = () => {
	var refreshIntervalId = setInterval(() => {

		const script = document.createElement("script");
		script.id = "fmwk_gob";
		script.src = "https://framework-gb.cdn.gob.mx/gobmx.js";
		script.async = true;
		document.body.appendChild(script);

		//user = JSON.parse(localStorage.getItem('credenciales'));
		//console.log(user);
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
	$("#btnExport").hide();
}

const out = () => {
	$(".navbar").remove();
	$(".main-footer").remove();

	$("#slideshow-container").remove();
	$("body").removeClass("Inicio");
	localStorage.clear();
	window.location.href = "/int/#/";

}

const inicio = () => {
	window.location.href = "/int/#/inicio";
}







function CtrlVehicular(props) {

	useEffect(() => {

		 const user = getUserCredenciales();
  		  if (!user) {
    	  window.location.href = "/int/#/";
    	  return;
  			  }
		//console.log("Entro")
		getCtrlVehicular();
		visita($("#usr").text());
		let el = document.getElementById("bread");
		el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });

	//	const isLogged = localStorage.getItem('credenciales');

		$.getJSON("https://sistemaintegral.conavi.gob.mx:81/api/ver_visitas_igsu", function (data) {

			var items = [];

			$.each(data, function (key, val) {
				var num = val.visitas;
				$("#visitas").text(Number(num).toLocaleString('en'));

			});

		});



		if (!user) {

			out();

		} else if (user) {
			load();

		}

	});
	const limpiar = () => {

		$("#content-asis").css("display", "none");
		$('html').css("overflow", "");
		$("#cmbMes option[value=0]").prop('selected', true);
		$('#tblAVehiculo').DataTable().clear().destroy();
	}

	
	const chMes = (id) => {
    const d = new Date();
	let month = d.getMonth() +1;
	let mes = $("#"+id). val();
	let jsonFilt;

	jsonFilt = $(json).filter(function(i, n){
		return n.mes==mes;
	});

	if(mes==0){
		tabla(json)
	}else{
		tabla(jsonFilt)
	}

	console.log(mes);
	//tabla(jsonFilt)

	}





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
					<p style={{ textAlign: "end" }}><span><i className="fas fa-user-alt gold"></i><strong style={{ paddingLeft: 8, paddingRight: 8 }} id="usr"></strong></span><span onClick={out} className="gold" style={{ cursor: "pointer" }}>/ Salir<i className="fas fa-sign-out-alt"></i></span></p>
					<ol id="bread" className="breadcrumb">
						<li><a href=""><i className="icon icon-home"></i></a></li>
						<li className="enlace" onClick={inicio}>Inicio</li>
						<li className="active"><Link className="nav-link">Control de Acceso vehicular</Link></li>
					</ol>

					<div className="flotante" style={{ right: 0, zIndex: 20 }}>
						<div className="stat">
							<span id="visitas" className="stat-count"><i className="fas fa-spinner fa-spin"></i></span>
							<p className="stat-detail">Visitantes</p>
						</div>
					</div>
					<div className="col-md-6">
						<div className="form-group">
							<label className="control-label" htmlFor="cmbMes">Mes:</label>
							<select className="input-sm form-control" id="cmbMes" onChange={(e) => chMes(e.target.id)}>
								<option value="0">--SELECCIONA--</option>
								<option value="1">Enero</option>
								<option value="2">Febrero</option>
								<option value="3">Marzo</option>
								<option value="4">Abril</option>
								<option value="5">Mayo</option>
								<option value="6">Junio</option>
								<option value="7">Julio</option>
								<option value="8">Agosto</option>
								<option value="9">Septiembre</option>
								<option value="10">Octubre</option>
								<option value="11">Noviembre</option>
								<option value="12">Diciembre</option>
							</select>

						</div>
					</div>

					<a href='https://sistemaintegral.conavi.gob.mx:81/api/rep_materiales/sp_get_Svehiculo' target={"_blank"} type='button' ><i className="fa fa-download btn btn-primary pull-right " aria-hidden="true" ></i></a>


					<table className="table-bordered table-detail  center " id="tblAVehiculo" style={{ width: "100%" }} >
						<thead>
							<tr className="">

							{/*<th>Folio</th>*/}
							<th>Fecha</th>
							<th>Email</th>
							<th>Nombre</th>
							{/*<th>Cargo del solicitante</th>*/}
							{/*<th>Area del solicitante</th>*/}
							<th>Telefono del solicitante</th>
							<th>Descripcion de la ruta</th>
							{/*<th>Numero de personas</th>*/}
							{/*<th>Personal de manejo</th>*/}
							<th>Fecha de inicio</th>
							<th>Fecha de termino</th>											
							{/*<th>Observaciones</th>*/}							
							</tr>
						</thead>
						<tbody></tbody>
					</table>
				</div>


				<div className="colofon red-text text-center">
					<div className="row row-fixed">
						<div className="col-lg-12 my-auto showcase-text">
							<p className="lead mb-0">
								Av. H. Escuela Naval Militar, Coapa, Presidentes Ejidales 1ª Sección, Ciudad de México. C.P. 04470<br></br>Teléfono: 55.91.38.99.91<br></br>Opción 1<br></br>atencionciudadana@conavi.gob.mx
							</p>
						</div>
					</div>
				</div>

			</header>
		</div>
	);
}

export default CtrlVehicular;