import $ from 'jquery';
import '../../assets/css/scroll.css';
import '../../assets/css/modal.css';
import '../../assets/css/content.css';
import '../../assets/css/listas.css';
import '../../assets/css/directorio.css';
import '../../assets/js/directorio.js';
import React, { useState, useEffect } from 'react';
import { getUserCredenciales } from '../../utils/storage';

export default function ModalDt() {

	useEffect(() => {
		const user = getUserCredenciales();
		if (!user) {
			window.location.href = "/int/#/";
			return;
		}

		// Función click original
		const handleClick = function() {
			var element = $(this).attr('id');

			if ($(".list-detail").css("display") == "none") {
				setTimeout(function() {
					$('#' + element).find(".list-detail").toggleClass('active-dt');
				}, 400);

				setTimeout(function() {
					$('#' + element).find(".list-detail").toggleClass('hidden');
				}, 100);
			} else {
				setTimeout(function() {
					$('#' + element).find(".list-detail").toggleClass('hidden');
				}, 400);

				setTimeout(function() {
					$('#' + element).find(".list-detail").toggleClass('active-dt');
				}, 100);
			}
		};

		// Función keyup original
		const handleKeyUp = function () {  
			var filter = $(this).val();
			$(".list-dt li").each(function () {  
				if ($(this).text().search(new RegExp(filter, "i")) < 0) {
					$(this).hide();
				} else {
					$(this).show()
				}
			});
		};

		// Asignar eventos
		$(document).on("click", ".list-item", handleClick);
		$("#txtBuscar-dt").on("keyup", handleKeyUp);

		// Cleanup: eliminar eventos al desmontar
		return () => {
			$(document).off("click", ".list-item", handleClick);
			$("#txtBuscar-dt").off("keyup", handleKeyUp);
		};
	}, []); // <- ejecuta solo una vez

	const limpiar = () => {
		$("#modal").css("display", "none");
		$("#content-dt").css("display", "none");
		$("#btnGuardar-dt").addClass('disabled');
		$("#btnGuardar-dt").prop('disabled', true);
		$('html').css("overflow", "");
		$("#txtBuscar-dt").val(''); // ✅ Limpia el campo de búsqueda
	}

	return (
		<div id='content-dt' className='modal-content' style={{ display: "none", overflow: "hidden" }}>

			<div className='modal-header'>
				<h4 id='titulo-modal' style={{ fontWeight: 300 }}>Directorio</h4>
			</div>

			<div className="row" >
				<div className="col-xs-4">
					<a className="directorio">
						<span><i className="fas fa-users" style={{ fontSize: 50 }}></i></span>
						<span className="badge-dt"><p id="dt-counter"></p></span>
					</a>
				</div>
				<div className="col-xs-8" style={{ paddingTop: 20, paddingRight: 40 }}>
					<input style={{marginBottom:0}} id="txtBuscar-dt" className="form-control" type="text" placeholder="Buscar usuario, puesto, etc..."></input>
				</div>
			</div>

			<div style={{ padding: 0 }} className='modal-body list-parent'>
				<div className="list-wrapper">
					<div className="user-parent">
						<ul className="list-dt">
							{/* Elementos de la lista se agregan con jQuery */}
						</ul>
					</div>
				</div>
			</div>

			<div style={{ padding: 40 }}>
				<button id="btnCerrar-dt" className='col-md-3 col-xs-12 btn-default bottom-buffer-x15'
					onClick={limpiar}>Salir</button>
			</div>

		</div>
	);
}
